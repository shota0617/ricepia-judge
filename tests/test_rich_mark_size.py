"""地図の上の リッチカードを 大きく（店主 2026-12-15「リッチカードが小さすぎるので、そこを拡大するのを最優先して」。場面は「地図の上のカード」）。

ふつうの 印は 1.5マス の まま。リッチカードは 3マス（ふつうの 2倍）。道を おおわない よう 画面の 16%・104px まで。
描く 大きさ・お米が さわる 四角・タップの 四角 は 同じ はば を 使う。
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


def test_rich_marks_are_twice_the_normal_size_on_a_phone():
    # スマホ（375×700 の 地図・1マス 16px）：ふつう 1.5マス＝24px、リッチ 3マス＝48px（上限 60px の 内）
    r = _run("""[G.markTiles(false, false, false, 16, 375, 700), G.markTiles(true, false, false, 16, 375, 700),
      G.markTiles(false, true, false, 16, 375, 700), G.markTiles(false, true, true, 16, 375, 700), G.MARK_RICH]""")
    assert r[0] == 1.5 and r[2] == 1.9 and r[3] == 2.6      # ふつう・きょうの 3枚・向かって いる カード は 前の まま
    assert r[1] == 3 and r[4] == 3


def test_rich_marks_stay_within_the_screen_limit_but_never_shrink():
    # PC（1024×768・1マス 40px）：3マス＝120px は 104px を こえるので 104px（2.6マス）に おさえる
    r = _run("""[G.markTiles(true, false, false, 40, 1024, 768), G.markTiles(true, false, false, 80, 300, 300),
      G.markTiles(true, true, true, 16, 375, 700), G.markTiles(true, false, false, NaN, 375, 700)]""")
    assert abs(r[0] - 2.6) < 1e-9
    assert r[1] == 1.5               # 上限が ふつうの 大きさ より 小さく なっても、ふつう より 小さく しない
    assert abs(r[2] - 3.6) < 1e-9    # 向かって いる リッチカード は 1.2倍（上限 60px＝3.75マス の 内）
    assert r[3] == 3                 # 数で ない 値 で こわれない


def test_draw_touch_and_tap_use_the_same_rich_width():
    assert 'const rich = premiumOf(c), wt = markTiles(rich, star, goal, T, r.width, r.height);' in JS
    assert 'const w = T * wt * kx, h = w * 1.32;' in JS
    assert 'touching(markBox(c.tile.x + c.dx, c.tile.y + c.dy, wt), roll.x, roll.y)' in JS
    assert 'else if (rich) tb[tb.length - 1].big = true;' in JS   # 大きく 上に 描いた リッチカード：絵の 中を 押したら それを 取る
    assert "goal ? 2.6 : star ? 1.9 : 1.5) * kx" not in JS        # 前の 決め打ち は 残って いない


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
