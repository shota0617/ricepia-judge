"""駅 ごとの 制覇（店主 2026-12-09「西尾の 駅 ごとの 制覇を 作って。」）。

駅の まわり 300m の カードを ぜんぶ あつめたら、その 駅を 制覇。置き場・取り方は 変えない（数える だけ）。
"""
import json
import math
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JS = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')


def _run(expr, edition=''):
    code = """
global.window = { localStorage: { getItem() { return null; }, setItem() {} }, addEventListener() {}%s };
global.document = { addEventListener() {}, readyState: 'loading', querySelector() { return null; }, getElementById() { return null; } };
try { require(process.argv[1]); } catch (e) { /* 画面の 部分は 動かさない */ }
const G = window.nishioGotouchiCards;
console.log(JSON.stringify(%s));
""" % (", NSG_EDITION: { id: '%s' }" % edition if edition else '', expr)
    out = subprocess.run(['node', '-e', code, str(ROOT / 'nishio-go' / 'gotouchi-cards.js')], capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-400:]
    return json.loads(out.stdout.strip().splitlines()[-1])


def test_eleven_stations_of_nishio_from_north_to_south_east():
    e = _run('G.EKI')
    assert [x['name'] for x in e] == ['米津', '桜町前', '西尾口', '西尾', '福地', '上横須賀', '吉良吉田', '三河鳥羽', '西幡豆', '東幡豆', 'こどもの国']
    assert len({x['id'] for x in e}) == 11 and all(34.7 < x['lat'] < 34.95 and 137.0 < x['lng'] < 137.2 for x in e)
    # 駅の 場所は、前から 駅の カードを 置いて いる 所（新しい 場所を 作らない）
    pins = {tuple(v) for v in json.loads((ROOT / 'tests' / 'nishio_photodot_pins.json').read_text(encoding='utf-8')).values()}
    spots = {(s['lat'], s['lng']) for s in json.loads((ROOT / 'nishio-go' / 'spots.json').read_text(encoding='utf-8'))['spots']}
    near = lambda x: any(math.hypot((x['lat'] - a) * 110940, (x['lng'] - b) * 91290) < 60 for a, b in pins | spots)
    assert all(near(x) for x in e)


def test_every_station_has_cards_and_a_card_belongs_to_one_station_only():
    pins = str(ROOT / 'tests' / 'nishio_photodot_pins.json')   # 置いて ある カードの 場所（ファイル名 → 緯度・経度）
    r = _run('(() => { const cs = Object.entries(require(%s)).map(([file, at]) => ({ file, lat: at[0], lng: at[1] })); const v = G.ekiView(cs, []); return { v, m: G.EKI_M, eki: cs.filter(c => c.eki).length }; })()' % json.dumps(pins))
    assert r['m'] == 300 and r['v']['n'] == 11 and r['v']['doneN'] == 0
    assert all(5 <= x['total'] <= 80 for x in r['v']['list']), r['v']['list']   # 駅 ごと に 7〜65枚（2千枚 では ない 小さな 目当て）
    assert sum(x['total'] for x in r['v']['list']) == r['eki']                  # 1枚は 1つの 駅 だけ


def test_done_only_when_all_cards_around_the_station_are_collected():
    r = _run("""(() => { const L = [{ id: 'a', name: 'あ', lat: 34.8, lng: 137.0 }, { id: 'b', name: 'い', lat: 34.9, lng: 137.0 }];
      const cs = [{ file: '1', lat: 34.8, lng: 137.0 }, { file: '2', lat: 34.8005, lng: 137.0 }, { file: '3', lat: 34.9, lng: 137.001 }, { file: '4', lat: 34.85, lng: 137.0 }, { file: '5' }];
      const v0 = G.ekiView(cs, ['1'], L), v1 = G.ekiView(cs, ['1', '2', '4'], L), v2 = G.ekiView(cs, ['1', '2', '3'], L);
      return { v0, v1, v2, x01: G.ekiCrossed(v0, v1), x11: G.ekiCrossed(v1, v1), x12: G.ekiCrossed(v1, v2), far: G.ekiOf(34.85, 137.0, L), bad: G.ekiOf(null, 1, L),
        cert: G.ekiCertView(v1, 'a', ['2', '1'], ['x', 'y'], 'https://example.com/'), none: G.ekiCertView(v1, 'b', [], [], ''), all: G.ekiCertView(v2, 'b', [], [], 'https://example.com/') }; })()""")
    assert [(x['id'], x['got'], x['total'], x['done']) for x in r['v0']['list']] == [('a', 1, 2, False), ('b', 0, 1, False)]
    assert r['v1']['doneN'] == 1 and r['x01'] == ['a'] and r['x11'] == [] and r['x12'] == ['b']   # そろった 回 だけ 知らせる
    assert r['far'] == '' and r['bad'] == ''                                   # 300m より 遠い カード・場所の 無い カードは どの 駅 でも ない
    assert r['cert']['title'] == '🚉 あ駅 制覇' and r['cert']['sub'] == '2駅の うち 1駅' and r['cert']['line'].startswith('https://social-plugins.line.me/')
    assert r['none'] is None and 'ぜんぶ 制覇' in r['all']['sub']


def test_only_nishio_and_album_has_the_station_tab():
    assert _run('G.EKI.length', edition='anjo') == 0                          # まちの 版には まだ 入れない
    assert 'data-tab="eki" hidden' in JS and "t.textContent = ev ? `駅 ${ev.doneN}/${ev.n}` : ''" in JS
    r = _run("""(() => { const cs = [{ file: '1', eki: 'a' }, { file: '2', eki: 'a' }, { file: '3', eki: '' }];
      return { on: G.albumView(cs, ['1'], { tab: 'eki', ekiOn: true, eki: 'a' }), list: G.albumView(cs, ['1'], { tab: 'eki', ekiOn: true, eki: '' }), off: G.albumView(cs, ['1'], { tab: 'eki' }) }; })()""")
    assert r['on']['tab'] == 'eki' and [c['file'] for c in r['on']['items']] == ['1', '2']   # まだの カードも ならぶ
    assert r['list']['items'] == [] and r['off']['tab'] == 'got'


def test_collect_tells_only_newly_finished_stations_and_changes_nothing_else():
    i = JS.index('function collect(P, take, gift) {')
    body = JS[i:i + 2600]
    assert 'ek0 = EKI.length ? ekiView(cards, [...gotSet]) : null' in body
    assert 'for (const id of ekiCrossed(ek0, ek1)) setTimeout(() => ekiShow(id), DONE_DELAY + 160)' in body
    j = JS.index('function ekiShow(id) {')
    assert 'if (doneEl && !doneEl.hidden) { if (!ekiWait.includes(id)) ekiWait.push(id); return false; }' in JS[j:j + 400]   # ほかの 札に かぶせない
