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


NAMES = ['龍城神社', '龍城神社と岡崎城', '桜城橋', '九重味淋', '碧南市藤井達吉現代美術館', '安城市歴史博物館', '碧南市民図書館', '安城市体育館',
         '三河武士のやかた家康館', '中山神明社', '大浜熊野大神社', '碧南海浜水族館・碧南市青少年海の科学館', '岡崎城', '碧南駅', '岡崎市内の店舗', '八丁味噌の蔵（カクキュー）']


def test_city_editions_sort_these_names_sensibly():
    got = themes(NAMES, "{ id: 'okazaki' }")
    assert got == ['jinja', 'jinja', 'machi', 'food', 'machi', 'machi', 'machi', 'machi',
                   'machi', 'jinja', 'jinja', 'sea', 'castle', 'station', 'shop', 'food']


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
const r = G.onePerPlace(hits, f => f === 't');
console.log(JSON.stringify({ keep: r.keep.map(h => h[1].file), rest: r.rest.map(h => h[1].file), same: hits.length }));"""
    fd, tmp = tempfile.mkstemp(suffix='.js')
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as fh:
            fh.write(js)
        out = subprocess.run(['node', tmp], capture_output=True, text=True, timeout=60)
    finally:
        os.unlink(tmp)
    assert out.returncode == 0, out.stderr[-600:]
    r = json.loads(out.stdout)
    assert r['keep'] == ['a1', 'b1', 't'] and r['rest'] == ['a2', 'a3'] and r['same'] == 5   # 近い 1枚・行き先の カードは のこす・もとの 列は 変えない


def test_only_city_editions_hold_back_same_place_cards():
    i = SRC.index('function collect(P, take, gift) {')
    blk = SRC[i:SRC.index('const stepUp = certCrossed', i)]
    assert 'if (ED.id) { const r = onePerPlace(hits, first); hits = r.keep; samePlace = r.rest; }' in blk
    assert blk.index('onePerPlace(hits, first)') < blk.index('hits = collectPick(all, COLLECT_MAX, first);')
    assert 'if (samePlace.length) held = { x: roll.x, y: roll.y, files: new Set([...(held ? held.files : []), ...samePlace.map(h => h[1].file)]) };' in blk


def test_next_goal_after_arrival_is_not_the_spot_next_door():
    for city in ('hekinan', 'anjo', 'okazaki'):
        js = (ROOT / f'{city}-go' / 'game.js').read_text(encoding='utf-8')
        assert 'selectGoal(WALK ? WALK.firstGoal(spots, position, dist, state.visits) : next?.id);' in js, city
    walk = (ROOT / 'nishio-go' / 'edition-walk.js').read_text(encoding='utf-8')
    out = subprocess.run(['node', '-e', 'const window = {};' + walk + """;const W = window.nsgEditionWalk;
const spots = [{ id: 'castle', x: 0 }, { id: 'shrine', x: 37 }, { id: 'park', x: 350 }, { id: 'far', x: 900 }], dist = (m, s) => Math.abs(s.x - m.x);
console.log(JSON.stringify([W.firstGoal(spots, { x: 0 }, dist, { castle: { t: 1 } }), W.firstGoal(spots, { x: 0 }, dist, { castle: { t: 1 }, park: { t: 1 }, far: { t: 1 } })]));"""], capture_output=True, text=True, timeout=30)
    assert json.loads(out.stdout) == ['park', 'shrine']   # 37m の となり では なく 350m 先へ。のこりが となり だけ なら そこへ


def test_city_editions_give_the_engine_every_list_it_loops_over():
    """pixel.js は 名所の 印を かく たびに G.glowNear を 回す。まちの 版に 無いと「G.glowNear is not iterable」が 毎こま 出て 絵が 止まった（碧南で 45秒に 1000回 以上）。"""
    import re
    pix = (ROOT / 'nishio-go' / 'pixel.js').read_text(encoding='utf-8')
    looped = sorted(set(re.findall(r'for \(const \w+ of G\.(\w+)\)', pix)))
    assert 'glowNear' in looped
    for city in ('hekinan', 'anjo', 'okazaki'):
        js = (ROOT / f'{city}-go' / 'game.js').read_text(encoding='utf-8')
        for name in looped:
            assert re.search(r'\b(get )?' + name + r'\b\s*(\(\)|:)', js), (city, name)
