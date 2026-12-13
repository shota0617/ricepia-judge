"""まちの 版（岡崎・安城・碧南）：500件の 通し遊びの 指摘 #009・#027（2026-12-12）。
#027 町名の 表（world.json 417KB）を、町名を 出す 所が 無い まちの 版でも 開く たびに 取って いた → まちの 版では 取らない（西尾は これまでどおり）。
     街並みの 目印（landmarks.json）は まちの 版でも 地図に 建物として かいて いる ので、そのまま 読む。
#009 めぐり帳の 数（カードの ある 名所 だけ：岡崎 15・安城 16・碧南 17）が 行き先の 数（18・27・24）と 合わず、ぜんぶ 着いても「2/15」だった
     → まちの 版の めぐり帳は 行き先の 表と 同じ 名所。着いた か カードを 取った 名所に 印。西尾の 数え方（placeBook・albumView）は 変えない。
どれも node で 関数を 動かして 確かめる（ブラウザは 使わない）。直す 前の ファイルでは ふるまいで 落ちる。"""
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PIX = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
MIN = (ROOT / "nishio-go" / "min" / "pixel.js").read_text(encoding="utf-8")
CARDS = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
CITIES = {"okazaki": 20, "anjo": 28, "hekinan": 24}   # 2026-12-13：岡崎 18→20・安城 27→28（名所を 足した。tests/test_okazaki_spots_1213.py・tests/test_anjo_spots_1213.py）


def fn(src, name):
    m = re.search(r"function %s\(" % re.escape(name), src)
    assert m, name
    return src[m.start():src.index("\n}\n", m.start()) + 2]


def line(src, start):
    i = src.index(start)
    return src[i:src.index("\n", i) + 1]


def node(js):
    fd, tmp = tempfile.mkstemp(suffix=".js")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            fh.write(js)
        r = subprocess.run(["node", tmp], capture_output=True, text=True, timeout=120)
    finally:
        os.unlink(tmp)
    assert r.returncode == 0, r.stderr[-2000:]
    return json.loads(r.stdout.strip().splitlines()[-1])


# ---- #027：町名の 表（world.json）----
def towns_fetches(src, edition):
    """loadTowns を 1回 呼んで、world.json を 取りに いった 回数を 返す。"""
    js = """
const window = { NSG_EDITION: %s };
let fetched = 0, dirty = false;
const worldLabels = [], G = { cityAt: () => null };
const worldJson = () => { fetched++; return Promise.resolve({ l: [] }); };
const wToLL = () => ({ lat: 0, lng: 0 }), toTile = () => ({ x: 0, y: 0 });
let towns = [], townsLoad = null, townsRetry = 0;
%s
%s
%s
loadTowns();
console.log(JSON.stringify(fetched));
""" % (edition, line(src, "const CITY_EDS = "), fn(src, "cityEd"), fn(src, "loadTowns"))
    return node(js)


def test_city_editions_do_not_fetch_the_town_table():
    for src in (PIX, MIN):
        for city in CITIES:
            assert towns_fetches(src, "{ id: '%s' }" % city) == 0, city


def test_nishio_still_fetches_the_town_table_once():
    for src in (PIX, MIN):
        for ed in ("undefined", "{ id: 'shop' }", "{ id: 'city' }"):
            assert towns_fetches(src, ed) == 1, ed


def test_load_towns_alone_does_not_stop_without_the_city_helper():
    # 関数 だけ を 切りだした 所（cityEd も window も 無い）でも 止まらず、これまでどおり 取りに いく
    js = """
let fetched = 0, dirty = false;
const worldLabels = [], G = { cityAt: () => null };
const worldJson = () => { fetched++; return Promise.resolve({ l: [] }); };
let towns = [], townsLoad = null, townsRetry = 0;
%s
loadTowns();
console.log(JSON.stringify(fetched));
""" % fn(PIX, "loadTowns")
    assert node(js) == 1


def test_landmarks_are_still_read_because_city_maps_draw_them():
    # 街並みの 目印は まちの 版の 中にも ある（建物の 絵として かく）ので、読みこみは 止めない
    assert "afterLoad(() => fetch('nishio-go/landmarks.json')" in PIX
    region = (ROOT / "nishio-go" / "region.js").read_text(encoding="utf-8")
    cities = json.loads(region[region.index("{"):region.rindex("}") + 1])["cities"]
    items = json.loads((ROOT / "nishio-go" / "landmarks.json").read_text(encoding="utf-8"))["items"]
    for c in cities:
        if c["id"] not in CITIES:
            continue
        (s, w), (n, e) = c["bbox"]
        assert sum(1 for x in items if s <= x[0] <= n and w <= x[1] <= e) > 100, c["id"]


# ---- #009：めぐり帳 ----
HEAD = """
const window = { addEventListener() {}, matchMedia: () => ({ matches: false }), NSG_EDITION: %s }, document = { readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, getElementById: () => null, querySelector: () => null };
const localStorage = { getItem: () => null, setItem() {} }, requestAnimationFrame = () => 0, fetch = () => new Promise(() => {});
"""


def book(city, body):
    js = (HEAD % ("{ id: '%s' }" % city if city else "undefined")) + CARDS + """
const fs = require('fs'), G = window.nishioGotouchiCards;
const dir = %s;
const list = JSON.parse(fs.readFileSync(dir + 'photodots.json', 'utf8')), spotsJ = JSON.parse(fs.readFileSync(dir + 'spots.json', 'utf8'));
const cards = G.buildCards(list, [], spotsJ);
const spots = spotsJ.spots.map(s => ({ id: 'f-' + s.id, name: s.name }));
%s
""" % (json.dumps(str(ROOT / ((city or "nishio") + "-go")) + "/"), body)
    return node(js)


def test_city_book_lists_the_same_places_as_the_destination_list():
    for city, n in CITIES.items():
        r = book(city, """
const none = G.cityBook(cards, [], spots, () => false), all = G.cityBook(cards, [], spots, () => true);
const three = G.cityBook(cards, [], spots, s => spots.indexOf(s) < 3);
console.log(JSON.stringify({ spots: spots.length, n: none.n, on0: none.onN, onAll: all.onN, on3: three.onN, arrived3: three.arrivedN,
  names: none.rows.map(r => r.place), spotNames: spots.map(s => s.name), old: G.albumView(cards, [], {}).placeN, noCard: none.noCardN,
  noCardRows: none.rows.filter(r => !r.total).every(r => r.file === '' && r.got === 0 && r.done === false) }));""")
        assert r["spots"] == n and r["n"] == n, city                 # 行き先の 数と 同じ
        assert r["names"] == r["spotNames"], city                    # 同じ 名所・同じ 順
        assert r["on0"] == 0 and r["on3"] == 3 and r["arrived3"] == 3, city
        assert r["onAll"] == n, city                                  # ぜんぶ 着いたら ぜんぶ に 印（前は カードの 数の まま）
        assert r["old"] < n and r["noCard"] == n - r["old"], city    # カードの ある 名所 だけ の 数は 行き先より 少ない（ずれの もと）
        assert r["noCardRows"] is True, city


def test_city_book_marks_a_place_by_card_or_by_arrival_and_keeps_card_counts():
    r = book("anjo", """
const c = cards.find(x => x.meisho && x.place), i = spots.findIndex(s => s.name === c.place), other = spots[(i + 1) % spots.length];
const b = G.cityBook(cards, [c.file], spots, s => s === other);
const row = b.rows[i], orow = b.rows[(i + 1) % spots.length], pb = G.placeBook(cards, [c.file]).find(x => x.place === c.place);
console.log(JSON.stringify({ onN: b.onN, arrivedN: b.arrivedN, row, pb, orow: { arrived: orow.arrived, on: orow.on, got: orow.got },
  labels: [G.cityBookLabel({ arrived: true, total: 0, got: 0 }), G.cityBookLabel({ arrived: false, total: 0, got: 0 }), G.cityBookLabel({ arrived: true, total: 9, got: 0 }),
    G.cityBookLabel({ arrived: false, total: 9, got: 2 }), G.cityBookLabel({ arrived: true, total: 2, got: 2, done: true })],
  bad: [G.cityBook(null, null, null, null).n, G.cityBook(cards, [], [null, {}, { name: 'x' }, { name: 'x' }], () => { throw new Error('x'); }).rows.filter(r => r.place === 'x').length] }));""")
    assert r["onN"] == 2 and r["arrivedN"] == 1
    assert r["row"]["got"] == r["pb"]["got"] == 1 and r["row"]["total"] == r["pb"]["total"] and r["row"]["file"] == r["pb"]["file"]   # カードの 数え方は placeBook と 同じ
    assert r["row"]["on"] is True and r["row"]["arrived"] is False
    assert r["orow"] == {"arrived": True, "on": True, "got": 0}
    assert r["labels"] == ["🏁 カードは まだ", "カードは まだ", "🏁 0/9枚", "✓ 2/9枚", "🏁 🏅 2/2枚"]
    assert r["bad"] == [0, 1]                                         # こわれた 入力でも 止まらない・同じ 名前は 1ます


def test_nishio_place_counts_are_unchanged():
    r = book("", """
const v = G.albumView(cards, [], {}), pb = G.placeBook(cards, []);
console.log(JSON.stringify({ placeN: v.placeN, rows: pb.length, edition: G.edition }));""")
    assert r["edition"] == "" and r["placeN"] == r["rows"] > 0
    # 画面の 組み立て：まちの 版 だけ 新しい 数え方を 使う（西尾の 行は そのまま のこす）
    assert "const G0 = ED.id && typeof window !== 'undefined' ? window.nishioGo : null;" in CARDS
    assert "t.dataset.tab === 'book' ? `めぐり帳 ${v.placeGot}/${v.placeN}`" in CARDS


def test_city_header_says_the_badge_counts_cards():
    # まちの 版：左の「名所 N/M」は 着いた 名所も 数える。となりの 認定は カードの 数 なので「カード」と 書く（西尾は 前と 同じ 字）
    src = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert "`　🏅${cb ? 'カード ' : ''}${certOf(v.placeGot).step}か所 認定`" in src
    assert "const part = cb && cb.n ? cb.onN / cb.n :" in src
