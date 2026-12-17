"""場所の ない 店の 特別カードを、7市町の アルバムから 外す。

当店の お米・循環式 精米機・田んぼを たがやす 農家さんは、座標が 無く、
アルバムに だけ 載る 架空の カード。番号は 振り直さない。
古い 保存に その ID が 残って いても、読みこみで 落ちず、枚数には 数えない。
"""
import json
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CITIES = ["nishio", "okazaki", "anjo", "hekinan", "gamagori", "takahama", "kota"]
REMOVED = {
    "ricepia-okome": "当店の お米",
    "ricepia-seimaiki": "循環式 精米機",
    "ricepia-nouka": "田んぼを たがやす 農家さん",
}
EXPECT = {
    "nishio": 164, "okazaki": 621, "anjo": 592, "hekinan": 261,
    "gamagori": 233, "takahama": 615, "kota": 88,
}
# 特別カードの 直前。番号を 詰めない ことの 目印
ANCHOR = {
    "nishio": ("NSO-3366", "w554592146", "変なホテル ラグーナテンボス"),
    "okazaki": ("OKZ-0883", "w837374515", "行福寺"),
    "anjo": ("ANJ-0797", "r17903403", "駒場道"),
    "hekinan": ("HKN-0474", "r18289412", "里中ポケットパークA"),
    "gamagori": ("GMG-0211", "r8620217", "ラグーナテンボス"),
    "takahama": ("TKH-0592", "r16399017", "日本福音ルーテル知多教会"),
    "kota": ("KOT-0067", "w1459982568", "正源寺"),
}
REMOVED_NOS = {
    "nishio": ["NSO-3367", "NSO-3368", "NSO-3369"],
    "okazaki": ["OKZ-0884", "OKZ-0885", "OKZ-0886"],
    "anjo": ["ANJ-0798", "ANJ-0799", "ANJ-0800"],
    "hekinan": ["HKN-0475", "HKN-0476", "HKN-0477"],
    "gamagori": ["GMG-0212", "GMG-0213", "GMG-0214"],
    "takahama": ["TKH-0593", "TKH-0594", "TKH-0595"],
    "kota": ["KOT-0068", "KOT-0069", "KOT-0070"],
}


def _norm(name):
    return str(name or "").replace(" ", "").replace("　", "")


def _packs():
    return {city: json.loads((ROOT / f"{city}-go" / "cards.json").read_text(encoding="utf-8")) for city in CITIES}


def test_removed_promo_cards_are_absent_and_counts_match():
    removed_names = {_norm(n) for n in REMOVED.values()}
    for city, pack in _packs().items():
        cards = pack["cards"]
        assert len(cards) == EXPECT[city]
        ids = [c["id"] for c in cards]
        nos = [c["no"] for c in cards]
        assert len(ids) == len(set(ids))
        assert len(nos) == len(set(nos))
        for rid, name in REMOVED.items():
            assert rid not in ids
            assert _norm(name) not in {_norm(c["name"]) for c in cards}
        for c in cards:
            assert c["source"]["kind"] != "special"
            assert c["category"] != "らいすぴあ"
        for no in REMOVED_NOS[city]:
            assert no not in nos
        anchor_no, anchor_id, anchor_name = ANCHOR[city]
        hit = next(c for c in cards if c["id"] == anchor_id)
        assert (hit["no"], hit["id"], hit["name"]) == (anchor_no, anchor_id, anchor_name)
        # 実在の 店（らいすぴあ秀幸）は 西尾に 残す。特別カードとは 別
        if city == "nishio":
            shop = next(c for c in cards if c["id"] == "ricepia")
            assert shop["no"] == "NSO-3239"
            assert shop["name"] == "らいすぴあ秀幸（永吉）"
            assert isinstance(shop["data"]["lat"], float)


def test_special_art_is_unused():
    for name in ("okome.svg", "seimaiki.svg", "nouka.svg"):
        assert not (ROOT / "nishio-go" / "art" / "card-special" / name).exists()
    blob = ""
    for city in CITIES:
        blob += (ROOT / f"{city}-go" / "cards.json").read_text(encoding="utf-8")
    assert "card-special/" not in blob
    for rel in ("nishio-go/gotouchi-cards.js", "shared/card-album.js", "shared/card-boot.js"):
        text = (ROOT / rel).read_text(encoding="utf-8")
        assert "card-special/" not in text
        for rid in REMOVED:
            assert rid not in text


def test_old_save_with_removed_ids_does_not_throw_and_is_not_counted():
    """保存の キーは そのまま。知らない ID は 枚数に 入れず、記録からも 消さない。"""
    src = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert "key: 'nsg_gotouchi'" in src
    assert "key: id + '-go:nsg_gotouchi'" in src
    boot = (ROOT / "shared" / "card-boot.js").read_text(encoding="utf-8")
    album = (ROOT / "shared" / "card-album.js").read_text(encoding="utf-8")
    assert "nsg_gotouchi" in album
    assert "removeItem" not in boot
    saved = json.dumps({
        "got": ["ricepia-okome", "ricepia-seimaiki", "ricepia-nouka", "real-a", 1, None],
        "when": {"ricepia-okome": 20794, "real-a": 20795},
        "cert": 5,
    })
    stub = """
const window = { addEventListener() {}, matchMedia: () => ({ matches: false }) };
const document = { readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, getElementById: () => null, querySelector: () => null };
const localStorage = { getItem: () => %s, setItem() {} };
const requestAnimationFrame = () => 0, fetch = () => new Promise(() => {});
""" % json.dumps(saved)
    expr = """(() => {
const cards = [
  { file: 'real-a', name: '西尾城', disp: '西尾城', meisho: true, place: '西尾城', theme: 'castle' },
  { file: 'real-b', name: '佐久島', disp: '佐久島', meisho: false, place: '', theme: 'sea' },
];
const got = ['ricepia-okome', 'ricepia-seimaiki', 'ricepia-nouka', 'real-a', 'not-a-card'];
const view = G.albumView(cards, got, { tab: 'all' });
const st = G.state();
return { gotN: view.gotN, total: view.total, items: view.items.map(c => c.file), stateGot: st.got, when: st.when };
})()"""
    code = stub + src + "\nconst G = window.nishioGotouchiCards;\nconsole.log(JSON.stringify(%s));" % expr
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as fh:
        fh.write(code)
        tmp = fh.name
    try:
        done = subprocess.run(["node", tmp], capture_output=True, text=True, check=True, timeout=60)
    finally:
        Path(tmp).unlink(missing_ok=True)
    out = json.loads(done.stdout)
    assert out["gotN"] == 1
    assert out["total"] == 2
    assert out["items"] == ["real-a", "real-b"]
    assert "ricepia-okome" in out["stateGot"]
    assert "real-a" in out["stateGot"]
    assert out["when"]["ricepia-okome"] == 20794
    assert out["when"]["real-a"] == 20795
