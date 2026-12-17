"""特大ご当地カード（7市）。枚数・除外・最上級・禁じる名前・JSON。"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CITIES = ["nishio", "okazaki", "anjo", "hekinan", "gamagori", "takahama", "kota"]
EXPECT_NEW = {
    "nishio": 167, "okazaki": 624, "anjo": 595, "hekinan": 264,
    "gamagori": 236, "takahama": 618, "kota": 91,
}
# 出典の 文に もとから ある 最上級。意味は 変えず、報告に 出す。これ以外の 文では 落とす。
ALLOW_SOURCE = {
    "NSO-R040", "ANJ-R004", "ANJ-R014", "HKN-R029", "HKN-R034",
    "TKH-R001", "TKH-R006", "TKH-R009", "TKH-R038",
}
EXPECT_UP = {
    "nishio": 227, "okazaki": 19, "anjo": 14, "hekinan": 15,
    "gamagori": 3, "takahama": 8, "kota": 10,
}
BANNED_TEXT = ["日本一", "最大", "最古", "最安", "No.1", "随一", "屈指", "唯一", "有数"]
BANNED_NAMES = ["カービィ", "Kirby", "任天堂", "Nintendo", "デデデ", "星のカービィ", "ワープスター"]
NEW_FILES = [
    "nishio-go/card-xl.js", "shared/card-album.js", "shared/card-boot.js", "nishio-go/kakomi.js",
    "nishio-go/extras-mech.js", "nishio-go/card-album.css",
]


def _packs():
    return {city: json.loads((ROOT / f"{city}-go" / "cards.json").read_text(encoding="utf-8")) for city in CITIES}


def _strings(obj):
    if isinstance(obj, str):
        yield obj
    elif isinstance(obj, dict):
        for v in obj.values():
            yield from _strings(v)
    elif isinstance(obj, list):
        for v in obj:
            yield from _strings(v)


def test_json_counts_ids_and_needs_art():
    packs = _packs()
    needs = 0
    for city, pack in packs.items():
        assert pack["city"] == city
        cards = pack["cards"]
        assert len(cards) == EXPECT_NEW[city]
        assert len(pack["upgrade"]) == EXPECT_UP[city]
        ids = [c["id"] for c in cards]
        assert len(ids) == len(set(ids))
        assert all(c["no"] for c in cards)
        needs += sum(1 for c in cards if c["art"].get("needsArt") is True)
        for c in cards:
            fresh = "-R" in str(c["no"])
            if c["rarity"] == "N" and not fresh:
                assert c["art"]["kind"] == "emblem"
                assert c["art"]["src"].endswith(".svg")
            if fresh:
                assert c["art"]["kind"] == "photo"
                assert str(c["art"]["src"]).endswith(".webp")
                assert isinstance(c["data"]["lat"], (int, float))
            if c["source"]["kind"] == "special":
                assert c["data"]["lat"] is None and c["data"]["lng"] is None
    assert needs == 65


def test_exclusions_have_no_cards():
    packs = _packs()
    names = [c["name"] for pack in packs.values() for c in pack["cards"]]
    names += [u["name"] for pack in packs.values() for u in pack["upgrade"]]
    blob = "\n".join(names)
    assert "殉国七士廟" not in blob
    assert "衣浦観音" not in blob
    assert "上条弁財天" not in blob
    assert "水分神社" not in blob
    assert "坂崎城" not in blob
    assert not any(n.replace(" ", "").replace("　", "") == "観音寺" for n in names)
    assert not any("南吉" in n and re.search(r"[『「]牛[』」]", n) and "大力" not in n and "牛鍋" not in n for n in names)
    src = (ROOT / "shared" / "card-boot.js").read_text(encoding="utf-8")
    assert "18_230941_103997_dot.png" in src
    assert "殉国七士廟前の広場" in src


def test_no_superlatives_or_banned_names_in_new_text():
    packs = _packs()
    for pack in packs.values():
        rest = {k: v for k, v in pack.items() if k != "cards"}
        for s in _strings(rest):
            for w in BANNED_TEXT + BANNED_NAMES:
                assert w not in s, s[:80]
        for c in pack["cards"]:
            for s in _strings(c):
                for w in BANNED_NAMES:
                    assert w not in s, (c.get("no"), s[:80])
            if c.get("no") in ALLOW_SOURCE:
                continue
            for s in _strings(c):
                for w in BANNED_TEXT:
                    assert w not in s, (c.get("no"), s[:80])
    for rel in NEW_FILES:
        text = (ROOT / rel).read_text(encoding="utf-8")
        for w in BANNED_NAMES:
            assert w not in text
    mech = (ROOT / "nishio-go" / "extras-mech.js").read_text(encoding="utf-8")
    assert mech.count("name:") >= 27
    for name in ["ぴょん", "タイムさんぽ", "つやつや", "もう一周", "米ぬか シャボン", "風船つつき", "あぜ道 ハードル", "田植え おどり", "玉入れ", "ふって 精米", "のぼり旗", "ワープの 門", "たからばこ", "かくれる 金網"]:
        assert name in mech


def test_pages_lazy_load_one_city_and_link_the_album():
    nishio = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
    warm = next(line for line in nishio.splitlines() if "photodots.json" in line and "forEach" in line)
    assert "cards.json" not in warm
    assert 'var first = ["photodots", "gotouchi-cards"]' in nishio
    assert "nishio-go/cards.html" in nishio
    boot = (ROOT / "shared" / "card-boot.js").read_text(encoding="utf-8")
    for name in ["card-xl.js", "kakomi.js", "extras-mech.js", "photoquiz.js"]:
        assert name in boot
    for name in ["card-puzzle.js", "landmark-puzzle.js"]:
        assert name not in boot
    assert "shared/card-boot.js" in (ROOT / "nishio-go" / "adventure.js").read_text(encoding="utf-8")
    for city in CITIES:
        page = (ROOT / f"{city}-go.html").read_text(encoding="utf-8") if city != "nishio" else nishio
        album = (ROOT / f"{city}-go" / "cards.html").read_text(encoding="utf-8")
        assert "nishio-go/card-puzzle.js" not in page
        assert "nishio-go/landmark-puzzle.js" not in page
        assert "shared/card-album.js" in album
        assert "cards.json" not in album
        assert "非公式" in album and "らいすぴあ" in album
        if city != "nishio":
            assert f'href="{city}-go/cards.html"' in page
