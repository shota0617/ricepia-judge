"""タップで 取る の 当たりの 直し（2026-12-10 の 検証で 再現した 5つ）。

直す 前：
- 「とくてん」などの 画面・名所の 説明の 窓の 上を タップ すると、下に かくれた カードが 取れた（7回中 7回）。
- せかいちずに 大きな カードが のこり、そこを タップ して 歩く 地図に もどると 見えない カードが 取れた（2回中 2回）。
- カードの 札（#gcDone・30秒）の 下の 地図は タップ しても 歩けなかった（6回中 6回）。
- 大きな カードを 押した のに、下に かくれた 小さな 印の カードが 取れた（2回中 2回）。
- 名所の 絵に 重なった カードを タップ すると、カードと 説明の 窓が 同時に 出た（5回）。
"""
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JS = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')
PX = (ROOT / 'nishio-go' / 'pixel.js').read_text(encoding='utf-8')


def _run(expr):
    code = """
global.window = { localStorage: { getItem() { return null; }, setItem() {} }, addEventListener() {} };
global.document = { addEventListener() {}, readyState: 'loading', querySelector() { return null; }, getElementById() { return null; } };
try { require(process.argv[1]); } catch (e) { /* 画面の 部分は 動かさない */ }
const G = window.nishioGotouchiCards;
console.log(JSON.stringify(%s));
""" % expr
    out = subprocess.run(['node', '-e', code, str(ROOT / 'nishio-go' / 'gotouchi-cards.js')], capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-400:]
    return json.loads(out.stdout.strip().splitlines()[-1])


def test_only_a_tap_on_the_map_itself_may_take_a_card():
    r = _run("""({ map: G.tapAllowed(true, false, null, 100, 300), panel: G.tapAllowed(false, false, null, 100, 300),
      world: G.tapAllowed(true, true, null, 100, 300),
      under: G.tapAllowed(true, false, [16, 60, 374, 303], 100, 200), beside: G.tapAllowed(true, false, [16, 60, 374, 303], 100, 400),
      bad: G.tapAllowed(true, false, [16, 60, NaN, 303], 100, 200) })""")
    assert r['map'] is True and r['beside'] is True and r['bad'] is True
    assert r['panel'] is False       # 「とくてん」などの 画面・説明の 窓の 上
    assert r['world'] is False       # せかいちずの 間
    assert r['under'] is False       # 札の 四角の 中（下の カードは 見えて いない）


def test_the_tap_listener_uses_the_guard_with_the_real_target():
    m = re.search(r"window\.nsgCardTapped = .*?\{ capture: true, passive: true \}\);", JS, re.S)
    assert m
    body = m.group(0)
    assert 'tapAllowed(t === base' in body and 'worldMode' in body and "getElementById('gcDone')" in body
    assert body.index('tapAllowed(') < body.index('tapPick(')


def test_world_map_hides_the_big_card_and_forgets_tap_targets():
    m = re.search(r"if \(P\.worldMode \|\| !roll[^\n]*", JS)
    assert m
    line = m.group(0)
    assert 'tapBoxes = []' in line and "tapFile = ''" in line and 'spot.hidden = true' in line


def test_the_notice_lets_taps_reach_the_map_but_keeps_its_buttons():
    assert '#gcDone{pointer-events:none}' in JS
    assert '#gcDone .gn-btns>*{pointer-events:auto}' in JS
    assert 'DONE_MS = 30000;' in JS                     # 見せる 長さは 変えない


def test_a_tap_inside_the_big_card_takes_the_big_card_not_a_mark_under_it():
    # 大きな カード 136×191px。下半分に 小さな 印（まん中が 近い）が かくれて いる
    r = _run("""(() => { const B = [{ file: 'small', box: [150, 370, 172, 399] }, { file: 'big', big: true, box: [100, 200, 236, 391] }]; return {
      low: G.tapPick(B, 160, 380), mid: G.tapPick(B, 168, 295), out: G.tapPick(B, 160, 400),
      noflag: G.tapPick([B[0], { file: 'big', box: B[1].box }], 160, 380) }; })()""")
    assert r['low'] == 'big' and r['mid'] == 'big'
    assert r['out'] == 'small'           # 大きな カードの 外（印の 当たりの 中）は 印
    assert r['noflag'] == 'small'        # しるしの 無い 四角は 前の まま（まん中が 近い ほう）
    assert re.search(r"tb\.push\(\{ file: spotFile, big: true,", JS)


def test_a_card_tap_does_not_open_the_spot_window():
    m = re.search(r"const h = ([^\n]*)fieldHit\(x, y\);", PX)
    assert m and 'nsgCardTapped(e.clientX, e.clientY) ? null :' in m.group(1)
    mn = (ROOT / 'nishio-go' / 'min' / 'pixel.js').read_text(encoding='utf-8')
    assert 'nsgCardTapped(e.clientX, e.clientY) ? null :' in mn or 'nsgCardTapped(e.clientX,e.clientY)?null:' in mn


def test_done_card_tap_does_not_open_window_behind():
    # 札ごしの タップで 下の 名所・人の 窓を 開かない（札の うしろで 窓が 開いて いた。確かめ 2回中 2回）
    m = re.search(r"const h = ([^\n]*)fieldHit\(x, y\);", PX)
    assert m and m.group(1).startswith('window.nsgCardCover && window.nsgCardCover(e.clientX, e.clientY) ? null :')
    assert "window.nsgCardCover = (x, y) => !tapAllowed(true, false, doneRect(), x, y);" in JS
