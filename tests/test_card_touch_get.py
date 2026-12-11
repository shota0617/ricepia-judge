"""さわったら すぐ 取る（店主 2026-12-09「カードに触れたらすぐにゲットするように修正。」実機の 画面つき）。

地図に 大きく 出て いる カード・小さな 印に お米が かさなったら、その カードを 取る。
"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JS = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')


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


def test_rice_on_the_big_card_touches_it_even_far_from_its_foot():
    # 写真の はば 8.5マス の カード：はば 9.35・高さ 13.1マス。置き場（下の まん中）は (100, 100)
    r = _run("""(() => { const b = G.touchBox(100, 100, 8.5); return {
      b, mid: G.touching(b, 99.5, 93), top: G.touching(b, 99.5, 87.5), side: G.touching(b, 104, 95), foot: G.touching(b, 99.5, 100),
      away: G.touching(b, 106, 95), above: G.touching(b, 99.5, 85), below: G.touching(b, 99.5, 102) }; })()""")
    assert r['mid'] and r['top'] and r['side'] and r['foot']      # 前は 下の まん中 から 1.7マス 以内 だけ（mid・top・side は 取れなかった）
    assert not r['away'] and not r['above'] and not r['below']    # さわって いない 所 では 取らない
    assert 9 < r['b'][2] - r['b'][0] < 11 and 13 < r['b'][3] - r['b'][1] < 15


def test_small_mark_touch_and_bad_numbers():
    r = _run("""({ on: G.touching(G.markBox(10, 10, 1.5), 9.5, 8), off: G.touching(G.markBox(10, 10, 1.5), 9.5, 6.5),
      bad: G.touchBox(1, NaN, 8), zero: G.touchBox(1, 1, 0), none: G.touching(null, 1, 1), step: G.TOUCH_STEP })""")
    assert r['on'] and not r['off']                               # 印の 上の はし（置き場 から 2マス 上）でも 取れる
    assert r['bad'] is None and r['zero'] is None and r['none'] is False
    assert 1 <= r['step'] <= 4


def test_the_frame_takes_the_touched_card_and_not_while_standing_still():
    i = JS.index('// さわったら すぐ 取る：大きく 出て いる カード、または 小さな 印に')
    block = JS[i:i + 700]
    assert 'touching(spotBox, roll.x, roll.y) ? spotFile : touchHit' in block
    assert 'Math.hypot(roll.x - touchAt.x, roll.y - touchAt.y) >= TOUCH_STEP' in block   # 立った まま つぎつぎ 取らない
    assert 'collect(P, touchFile)' in block
    assert '!gotSet.has(spotFile)' in block
