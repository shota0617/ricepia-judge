"""実プレイ検証 #015・#068・#091：まちの 版の カードの 区分（西尾は 変えない）。"""
import json
import os
import pathlib
import subprocess
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')
HEAD = """
const window = { addEventListener() {}, matchMedia: () => ({ matches: false }), NSG_EDITION: %s }, document = { readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, getElementById: () => null, querySelector: () => null };
const localStorage = { getItem: () => null, setItem() {} }, requestAnimationFrame = () => 0, fetch = () => new Promise(() => {});
"""


def themes(names, edition):
    js = HEAD % edition + SRC + "\nconst G = window.nishioGotouchiCards; console.log(JSON.stringify(%s.map(n => G.themeOf(n, ''))));" % json.dumps(names, ensure_ascii=False)
    fd, tmp = tempfile.mkstemp(suffix='.js')
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as fh:
            fh.write(js)
        out = subprocess.run(['node', tmp], capture_output=True, text=True, timeout=60)
    finally:
        os.unlink(tmp)
    assert out.returncode == 0, out.stderr[-600:]
    return json.loads(out.stdout)


NAMES_MORE = ['八幡橋', 'ショッピングセンター', '岡崎城資料館', '東岡崎駅前センター']
NAMES = ['龍城神社', '龍城神社と岡崎城', '桜城橋', '九重味淋', '碧南市藤井達吉現代美術館', '岡崎市美術博物館', '碧南市民図書館', '岡崎中央総合公園体育館',
         '三河武士のやかた家康館', '中山神明社', '大浜熊野大神社', '碧南海浜水族館・碧南市青少年海の科学館', '岡崎城', '碧南駅', '岡崎市内の店舗', '八丁味噌の蔵（カクキュー）']


def test_city_editions_sort_these_names_sensibly():
    got = themes(NAMES, "{ id: 'okazaki' }")
    assert got == ['jinja', 'jinja', 'machi', 'food', 'machi', 'machi', 'machi', 'machi',
                   'machi', 'jinja', 'jinja', 'sea', 'castle', 'station', 'shop', 'food']


def test_city_rules_do_not_swallow_other_themes():
    assert themes(NAMES_MORE, "{ id: 'okazaki' }") == ['machi', 'machi', 'castle', 'station']   # 橋は まち・城と 駅は 先に 決まる


def test_nishio_themes_stay_as_they_were():
    got = themes(NAMES, 'undefined')
    assert got[0] == 'castle' and got[2] == 'castle'          # 西尾の 区分は 変えない（番号が ずれる ため）
    assert got[4] == 'shop' and got[6] == 'shop' and got[12] == 'castle'


def test_real_city_cards_have_no_public_building_under_shop():
    for city in ('hekinan', 'anjo', 'okazaki'):
        data = json.loads((ROOT / f'{city}-go' / 'photodots.json').read_text(encoding='utf-8'))
        items = data if isinstance(data, list) else next(v for v in data.values() if isinstance(v, list))
        names = sorted({x.get('name', '') for x in items if isinstance(x, dict) and x.get('name')})
        got = dict(zip(names, themes(names, "{ id: '%s' }" % city)))
        bad = [n for n, t in got.items() if t == 'shop' and any(k in n for k in ('美術館', '博物館', '図書館', '体育館', '市役所'))]
        assert not bad, (city, bad)
        assert not [n for n, t in got.items() if t == 'castle' and '神社' in n], city


def test_one_card_per_place_per_pickup_in_city_editions():
    js = HEAD % "{ id: 'anjo' }" + SRC + """
const G = window.nishioGotouchiCards, c = (f, n) => ({ file: f, name: n });
const hits = [[9, c('a2', '安城駅')], [1, c('a1', '安城駅')], [4, c('b1', '本證寺')], [16, c('a3', '安城駅')], [25, c('t', '安城駅')]];
const r = G.onePerPlace(hits, f => f === 't'), r2 = G.onePerPlace(hits.slice(0, 4), () => false);
console.log(JSON.stringify({ keep: r.keep.map(h => h[1].file), rest: r.rest.map(h => h[1].file), keep2: r2.keep.map(h => h[1].file), same: hits.length }));"""
    fd, tmp = tempfile.mkstemp(suffix='.js')
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as fh:
            fh.write(js)
        out = subprocess.run(['node', tmp], capture_output=True, text=True, timeout=60)
    finally:
        os.unlink(tmp)
    assert out.returncode == 0, out.stderr[-600:]
    r = json.loads(out.stdout)
    assert r['keep'] == ['t', 'b1'] and r['rest'] == ['a1', 'a2', 'a3']   # 行き先の カードが ある 名所は その 1枚 だけ（近い ふつうの カードを まぜない）
    assert r['keep2'] == ['a1', 'b1'] and r['same'] == 5                  # ふつうは 近い 1枚・もとの 列は 変えない


def test_only_city_editions_pick_one_per_place_and_nothing_gets_stuck():
    i = SRC.index('function collect(P, take, gift) {')
    blk = SRC[i:SRC.index('const stepUp = certCrossed', i)]
    assert 'if (ED.id) hits = onePerPlace(hits, first).keep;' in blk
    assert blk.index('onePerPlace(hits, first)') < blk.index('hits = collectPick(all, COLLECT_MAX, first);')
    assert 'samePlace' not in SRC   # のこした 同じ 名所の カードを「はなれる まで 取れない」に 入れない（もどって も 取れない カードが 出た）


def test_next_goal_after_arrival_skips_only_the_spot_inside_the_arrival_circle():
    import sys
    sys.path.insert(0, str(ROOT / 'tests'))
    from test_edition_batch2_1211 import VM
    # 出発点（1,1）から 北へ：A 200m・B は A の 37m 先・C は A の 120m 先・D は 400m 先（緯度 1度 ≒ 111km）
    m = 1 / 111195
    spots = {'spots': [{'id': 'a', 'name': 'A', 'lat': 1 + 200 * m, 'lng': 1}, {'id': 'b', 'name': 'B', 'lat': 1 + 237 * m, 'lng': 1},
                       {'id': 'c', 'name': 'C', 'lat': 1 + 320 * m, 'lng': 1}, {'id': 'd', 'name': 'D', 'lat': 1 + 600 * m, 'lng': 1}]}
    for city, lines in (('hekinan', 'HEKINAN_LINES'), ('anjo', 'ANJO_LINES'), ('okazaki', 'OKAZAKI_LINES')):
        out = subprocess.run(['node', '-e', VM, city, lines], cwd=ROOT, capture_output=True, text=True, timeout=30, env=dict(os.environ, CITY_SPOTS=json.dumps(spots)))
        assert out.returncode == 0, out.stderr[-600:]
        r = json.loads(out.stdout)
        assert r['first'] == 'f-a' and r['arrived'] is True, (city, r)
        assert r['next'] == 'f-c', (city, r)   # 37m の B は とばす。120m の C へ（150m より 遠い D まで は 行かせない）


def test_city_editions_give_the_engine_every_list_it_loops_over():
    """pixel.js は 名所の 印を かく たびに G.glowNear を 回す。まちの 版に 無いと「G.glowNear is not iterable」が 毎こま 出て 絵が 止まった（碧南で 45秒に 1000回 以上）。"""
    import re
    pix = (ROOT / 'nishio-go' / 'pixel.js').read_text(encoding='utf-8')
    looped = sorted(set(re.findall(r'for \(const \w+ of G\.(\w+)\)', pix)))
    assert 'glowNear' in looped
    for city in ('hekinan', 'anjo', 'okazaki'):
        js = (ROOT / f'{city}-go' / 'game.js').read_text(encoding='utf-8')
        code = '\n'.join(line.split('//')[0] for line in js.split('\n'))   # コメントの 中の 名前は 数えない
        for name in looped:
            assert re.search(r'\b(get )?' + name + r'\b\s*(\(\)|:)', code), (city, name)
