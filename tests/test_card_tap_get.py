"""タップで 取る（店主 2026-12-10「ゲーム初心者が できるだけ 簡単に できる ゲーム。地元の カードが 簡単に ゲットできる ゲーム。」）。

直す 前：画面に 見えて いる カードを タップしても、お米が そこまで 行けず 14回の うち 12回は 8秒 たっても 取れなかった。
直した あと：見えて いる カード（小さな 印・大きな カード）を タップしたら、つぎの こまで その 1枚を 取る。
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


def test_tap_on_a_small_mark_picks_it_with_a_finger_sized_target():
    # 小さな 印：はば 22px・高さ 29px（390×844 で 1マス 14.6px の とき）。指の 大きさ（44px）まで 広げて 当てる
    r = _run("""(() => { const B = [{ file: 'a', box: [100, 200, 122, 229] }, { file: 'b', box: [300, 400, 322, 429] }]; return {
      mid: G.tapPick(B, 111, 214), edge: G.tapPick(B, 85, 214), pad: G.tapPick(B, 139, 214), out: G.tapPick(B, 142, 214),
      up: G.tapPick(B, 111, 187), far: G.tapPick(B, 200, 300), other: G.tapPick(B, 311, 414), min: G.TAP_MIN, p: G.TAP_PAD }; })()""")
    assert r['mid'] == 'a' and r['edge'] == 'a' and r['pad'] == 'a' and r['up'] == 'a' and r['other'] == 'b'
    assert r['out'] == '' and r['far'] == ''                      # はなれた 所 では 取らない（地図を タップして 歩く のは 前の まま）
    assert r['min'] >= 44 and 0 < r['p'] <= 12


def test_tap_between_two_marks_takes_the_nearer_one_and_bad_input_takes_nothing():
    r = _run("""(() => { const B = [{ file: 'a', box: [100, 200, 122, 229] }, { file: 'b', box: [130, 200, 152, 229] }]; return {
      left: G.tapPick(B, 118, 214), right: G.tapPick(B, 134, 214),
      none: G.tapPick(null, 1, 1), nan: G.tapPick(B, NaN, 1), str: G.tapPick(B, '111', 214),
      bad: G.tapPick([{ file: 'x', box: [0, 0, NaN, 10] }, { file: '', box: [0, 0, 10, 10] }, { file: 'y', box: [10, 0, 0, 10] }, null], 5, 5) }; })()""")
    assert r['left'] == 'a' and r['right'] == 'b'
    assert r['none'] == '' and r['nan'] == '' and r['str'] == '' and r['bad'] == ''


def test_tap_listener_only_watches_and_skips_buttons_second_fingers_and_right_clicks():
    i = JS.index('let tapBoxes = [], tapFile = ')
    body = JS[i:JS.index('window.nishioGotouchiCards.tapBoxes =', i)]
    assert "document.addEventListener('pointerdown'" in body and '{ capture: true, passive: true }' in body   # 見る だけ：タップの 流れ（お米が 動く・傾きの 許可）は 変えない
    assert 'preventDefault' not in body and 'stopPropagation' not in body
    assert "e.isPrimary === false || (e.pointerType === 'mouse' && e.button !== 0)" in body
    assert "t.closest('button,a,select,input,label,header,nav,[role=\"dialog\"]')" in body
    assert 'if (f && !gotSet.has(f)) { tapFile = f;' in body


def test_tapped_card_is_taken_in_the_next_frame_and_boxes_are_the_marks_on_screen():
    assert "if (tapFile) { const f = tapFile; tapFile = ''; if (!gotSet.has(f)) collect(P, f); }" in JS
    # 印の 四角は 地図に 置いた リッチカードの 四角（運営者 2026-12-16「こういうリッチカードをそのまま配置」）
    assert "tb.push({ file: c.file, box: [r.left + x0, r.top + y0, r.left + x0 + wc, r.top + y0 + hc] });" in JS
    k = JS.index('tb.push({ file: c.file')
    assert JS.rindex('if (x0 + wc < 0 || x0 > r.width || y0 + hc < 0 || y0 > r.height) continue;', 0, k) > JS.rindex('for (const [, c, star] of marks)', 0, k)   # 画面の 外の 印は 入れない
    assert 'if (spot && !spot.hidden && spotFile && !gotSet.has(spotFile)) { const sr = spot.getBoundingClientRect();' in JS   # 大きな カードも
    assert JS.index('drawShows(P, T, kx, ky, r);') < JS.index('tapBoxes = tb;')   # 取った ときの 絵の 順は 変えない（tests/test_card_get_pop.py）


def test_card_tap_does_not_open_the_world_map_through_the_edge_arrow():
    # 店主 2026-12-10「せかいちずに 切りかわる 所も 直して」：カードが 縁の 矢印の そばに ある とき、カードを タップすると せかいちずに 切りかわり、カードが 画面から 消えた
    r = _run("""({ same: G.cardTapped({ x: 100, y: 200, t: 1000 }, 104, 203, 1100), late: G.cardTapped({ x: 100, y: 200, t: 1000 }, 100, 200, 1000 + G.TAP_SAME_MS + 1),
      far: G.cardTapped({ x: 100, y: 200, t: 1000 }, 100 + G.TAP_SAME_PX + 1, 200, 1100), none: G.cardTapped(null, 1, 1, 1), bad: G.cardTapped({ x: 1, y: 1, t: NaN }, 1, 1, 1),
      before: G.cardTapped({ x: 1, y: 1, t: 500 }, 1, 1, 400), ms: G.TAP_SAME_MS, px: G.TAP_SAME_PX })""")
    assert r['same'] is True
    assert r['late'] is False and r['far'] is False and r['none'] is False and r['bad'] is False and r['before'] is False
    assert 300 <= r['ms'] <= 1500 and 10 <= r['px'] <= 44
    assert 'if (f && !gotSet.has(f)) { tapFile = f; tapAt = { x: e.clientX, y: e.clientY, t: performance.now() }; }' in JS
    assert 'window.nsgCardTapped = (x, y) => cardTapped(tapAt, x, y, performance.now());' in JS
    px = (ROOT / 'nishio-go' / 'pixel.js').read_text(encoding='utf-8')
    # 矢印の 絵を ねらった タップ（カードで ない 所）は 前と 同じく せかいちずを 開く（運営者の 決めた うごき）
    # 矢印の 絵 そのもの（まん中から 半径 pin[2]）の 上の タップは、カードが 重なって いても せかいちずを 開く。カードが 勝つ のは 矢印の まわりの 余白 だけ
    assert 'if (inR(mzMap.arrow) && !arrowYields(px, py) && !(window.nsgCardTapped && window.nsgCardTapped(e.clientX, e.clientY) && !(pin && dPin <= pin[2]))) { if (!mzMap.tapped)' in px
    assert px.count('mzGoalWorld(); return; }') >= 1
