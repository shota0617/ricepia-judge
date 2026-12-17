"""画面を シンプルに（店主 2026-12-10「順番に 改善して」）。

1. 大きな カードが 傾きの ボタン（#pxTilt）に 重なる 間は 出さない（小さな 印は そのまま）。
2. 同時に 出す カードの 印は 6枚 まで（前は 10枚）。カードの 枚数・配置は 変えない。
"""
import json
import re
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


def test_big_card_over_the_tilt_button_counts_as_overlap():
    # 実機の 大きさ（390×844）：傾きの ボタン [10, 62, 188, 104]・大きな カード [150, 52, 296, 258]
    r = _run("""({ hit: G.boxesHit([150, 52, 296, 258], [10, 62, 188, 104], G.SPOT_GAP),
      near: G.boxesHit([192, 52, 338, 258], [10, 62, 188, 104], G.SPOT_GAP), nearNoGap: G.boxesHit([192, 52, 338, 258], [10, 62, 188, 104], 0),
      far: G.boxesHit([220, 300, 366, 506], [10, 62, 188, 104], G.SPOT_GAP), below: G.boxesHit([20, 120, 166, 326], [10, 62, 188, 104], G.SPOT_GAP),
      bad: G.boxesHit([NaN, 0, 10, 10], [0, 0, 10, 10], 0), none: G.boxesHit(null, [0, 0, 10, 10], 0), flat: G.boxesHit([0, 0, 0, 10], [0, 0, 10, 10], 0), gap: G.SPOT_GAP })""")
    assert r['hit'] and r['near'] and not r['nearNoGap']          # すきま 6px より 近い ときも 重なり あつかい
    assert not r['far'] and not r['below']
    assert r['bad'] is False and r['none'] is False and r['flat'] is False
    assert 4 <= r['gap'] <= 12


def test_big_card_is_hidden_while_it_covers_the_tilt_button_and_marks_stay():
    body = JS[JS.index('function drawSpot('):JS.index('window.nishioGotouchiCards.spot =')]
    hide = body.index("getElementById('pxTilt')")
    assert '!tb.hidden' in body                                   # ボタンが 出て いる 間 だけ（小さく なった あと・無い 版 では いつも どおり）
    assert re.search(r"boxesHit\(\[sx, sy, sx \+ wc, sy \+ wc \* 1\.4\], \[tr\.left, tr\.top, tr\.right, tr\.bottom\], SPOT_GAP\)\) \{ if \(!spot\.hidden\) spot\.hidden = true; return; \}", body)
    assert hide < body.index('spot.hidden = false') < body.index('spotBox = touchBox(')   # かくす ときは さわる 四角も 作らない（印の 四角で 取れる）
    assert 'pointer-events:none' in JS[JS.index('#gcSpot{'):JS.index('#gcSpot{') + 120]


def test_marks_shown_at_once_are_sixteen_and_todays_cards_are_not_counted():
    assert _run('G.MARK_MAX') == 16   # 店主 2026-12-16「ご当地カードはたくさん配置」：6 → 16（めいろでも 同じ）
    assert 'near.filter(m => !m[2]).slice(0, MARK_MAX).concat(near.filter(m => m[2]))' in JS   # きょうの 3枚は 上限に 数えない（前と 同じ）
    assert 'const MARK_TILES = 40;' in JS                         # 出す 距離も 26 → 40 マス


def test_album_tabs_wrap_three_in_a_row_on_phones():
    # 5つの 切りかえ：前は 2つ ずつ（3段）。3つ ずつ（2段）に して 一覧を 早く 見せる。切りかえ は 消さない
    assert '@media (max-width:520px){#gcDex .gd-tabs{flex-wrap:wrap}#gcDex .gd-tabs .gd-btn{flex:1 1 30%}}' in JS
    for t in ('got', 'meisho', 'book', 'eki', 'all'):
        assert 'data-tab="%s"' % t in JS


def test_photo_layer_does_not_draw_a_second_picture_while_card_marks_are_on():
    # 山を ほぐした あと、写真の 層（もとの 置き場）と カード（ほぐした 置き場）が べつべつに「いちばん 近い 1枚」を 出して いた
    assert re.search(r"if \(!spreadDone\) \{ spreadDone = true; window\.nsgCardsOn = true;", JS)
    for name, pick in (('photodots.js', 'const pick = nearestPin(ready, roll.x, roll.y);'), ('edition-photodots.js', 'const pin = nearestPin(ready, roll.x, roll.y);')):
        src = (ROOT / 'nishio-go' / name).read_text(encoding='utf-8')
        assert src.count('if (window.nsgCardsOn) return;') == 1, name
        assert src.index('if (window.nsgCardsOn) return;') < src.index(pick), name     # えらぶ 前に やめる（何も 描かない）
        assert src.index('ctx.clearRect' if name == 'photodots.js' else 'clearRect') < src.index('if (window.nsgCardsOn) return;'), name   # 前の 絵は 消して から
