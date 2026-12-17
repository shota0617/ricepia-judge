"""迷路でも 近くの リッチカードを 大きな 読める カードで 出す。

地図の 印の 大きさは #1681 の richMarkPlan が きめる（tests/test_rich_map_album.py）。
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


def test_maze_shows_the_nearest_rich_card_as_a_big_readable_card():
    # 店主 2026-12-15「小さすぎるので、絵柄と文字とカードの詳細がわかるくらいまで大きく」：
    # 迷路でも、近くの まだ 取って いない リッチカード 1枚 だけ は 大きな カード（絵・名前・番号）で 見せる
    r = _run('[G.RICH_SPOT_NEAR, G.RICH_SPOT_MIN, G.RICH_SPOT_MAX]')
    assert r == [14, 110, 220]
    assert 'onMaze() ? richNear(roll) : M.nearestPin(cards, roll.x, roll.y);' in JS
    assert "if (!c.tile || gotSet.has(c.file) || !premiumOf(c) || blocked(c)) continue;" in JS
    # 入りきらない ときは かくさず ちぢめる。読めない はば なら 出さない
    assert 'const fit = onMaze() && premiumOf(c);' in JS
    assert 'if (!(wc >= RICH_SPOT_MIN)) { if (!spot.hidden) spot.hidden = true; return; }' in JS
    assert 'fit ? wc / 1.1 / T : w / (T * kx)' in JS
    # 左上の 傾きの ボタンに かかる ときは ボタンの 下 まで に おさめる（岡崎の 松應寺で かくれて いた。2026-12-15）
    assert "const tl = document.getElementById('pxTilt')" in JS and 'wc = Math.min(wc, (foot - roof(wc)) / 1.4);' in JS
