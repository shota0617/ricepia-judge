"""追加の ご当地カード（接頭辞-R）。枚数・座標・絵・既存の 番号と 保存キー。"""
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CITIES = ["nishio", "okazaki", "anjo", "hekinan", "gamagori", "takahama", "kota"]
EXPECT = {
    "okazaki": 41, "nishio": 36, "hekinan": 35, "takahama": 32,
    "kota": 31, "anjo": 30, "gamagori": 25,
}
EXPECT_REINFORCE = {
    "anjo": 19, "nishio": 11, "gamagori": 10, "takahama": 8,
    "kota": 4, "okazaki": 1, "hekinan": 0,
}
OLD_COUNTS = {
    "nishio": 128, "okazaki": 580, "anjo": 562, "hekinan": 226,
    "gamagori": 208, "takahama": 583, "kota": 57,
}
SKIPPED = {"TKH-R007", "TKH-R023"}
BANNED_NAMES = ["殉国七士廟", "衣浦観音", "上条弁財天", "水分神社", "水神社", "坂崎城", "きーぼー", "キーボー"]
BANNED_TEXT = ["日本一", "最大", "最古", "最安", "No.1", "随一", "屈指", "唯一", "有数"]


def _packs():
    return {city: json.loads((ROOT / f"{city}-go" / "cards.json").read_text(encoding="utf-8")) for city in CITIES}


def _manifest():
    return json.loads((ROOT / "tests" / "fixtures" / "gotouchi_r_manifest.json").read_text(encoding="utf-8"))


def _fresh(pack):
    return [c for c in pack["cards"] if "-R" in str(c["no"])]


def test_r_cards_match_manifest_counts_coords_and_images():
    man = _manifest()
    packs = _packs()
    by_no = {c["no"]: c for c in man["cards"]}
    assert len(by_no) == 230
    assert {s["no"] for s in man["skipped"]} == SKIPPED
    placed = []
    for city, pack in packs.items():
        fresh = _fresh(pack)
        assert len(fresh) == EXPECT[city]
        assert sum(1 for c in fresh if c.get("reinforce")) == EXPECT_REINFORCE[city]
        for c in fresh:
            src = by_no[c["no"]]
            assert src["city"] == city
            assert c["id"] == c["no"]
            assert c["data"]["lat"] == src["lat"] and c["data"]["lng"] == src["lng"]
            assert c["name"] == src["name"]
            assert c["art"]["kind"] == "photo"
            img = ROOT / c["art"]["src"]
            assert img.is_file(), c["no"]
            head = img.read_bytes()[:12]
            assert head[:4] == b"RIFF" and head[8:12] == b"WEBP"
            assert img.stat().st_size > 1000
            placed.append(c["no"])
    assert set(placed) == set(by_no)
    for no in SKIPPED:
        assert no not in placed


def test_existing_card_numbers_and_save_keys_stay():
    man = _manifest()
    packs = _packs()
    identity = []
    names = []
    for city, pack in packs.items():
        old = [c for c in pack["cards"] if "-R" not in str(c["no"])]
        assert len(old) == OLD_COUNTS[city]
        assert len(pack["upgrade"]) == {
            "nishio": 227, "okazaki": 19, "anjo": 14, "hekinan": 15,
            "gamagori": 3, "takahama": 8, "kota": 10,
        }[city]
        for c in old:
            d = c.get("data") or {}
            identity.append((city, c["id"], c["no"], c["name"], d.get("lat"), d.get("lng")))
            names.append(c["name"])
        for c in pack["cards"]:
            names.append(c["name"])
    blob = json.dumps(identity, ensure_ascii=False, separators=(",", ":"))
    assert hashlib.sha256(blob.encode()).hexdigest() == man["identity_sha256"]
    text = "\n".join(names)
    for banned in BANNED_NAMES:
        assert banned not in text
    assert not any(n.replace(" ", "").replace("　", "") == "観音寺" for n in names)
    assert not any(c["name"] == "大山緑地" for c in _fresh(packs["takahama"]))
    cards_js = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    boot = (ROOT / "shared" / "card-boot.js").read_text(encoding="utf-8")
    assert "key: 'nsg_gotouchi'" in cards_js
    assert "key: id + '-go:nsg_gotouchi'" in cards_js
    for src in (cards_js, boot, (ROOT / "shared" / "card-album.js").read_text(encoding="utf-8")):
        assert "nsg_puzzle_v1" not in src
        assert "nsg_landmark_v1" not in src
    assert "const COLLECT_R2 = 1.7 * 1.7" in cards_js
    assert "photoFace && c.artSrc" in cards_js
    assert "if (!window.nsgCardsOn) return;" in boot
    xl = (ROOT / "nishio-go" / "card-xl.js").read_text(encoding="utf-8")
    assert "const STILL_MS = 2500" in xl
    assert "reason === 'still' && (walking() || mazeOn())" in xl
    assert "非公式・らいすぴあ制作" in xl
    for field in ("trivia", "address", "access", "source_url", "photo_license"):
        assert field in xl


def test_placed_cards_have_no_superlatives():
    """置いた 230枚の 文に、最上級の ことばが ない。"""
    n = 0
    for pack in _packs().values():
        for c in _fresh(pack):
            n += 1
            blob = json.dumps(c, ensure_ascii=False)
            for w in BANNED_TEXT:
                assert w not in blob, (c["no"], w)
    assert n == 230
