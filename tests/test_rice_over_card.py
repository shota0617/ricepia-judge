"""米粒は カードの 上を 通る（運営者 2026-12-08「米粒が上でいい」）。"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JS = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')


def _box(*a):
    code = """
global.window = { localStorage: { getItem() { return null; }, setItem() {} }, addEventListener() {} };
global.document = { addEventListener() {}, readyState: 'loading', querySelector() { return null; }, getElementById() { return null; } };
try { require(process.argv[1]); } catch (e) { /* 画面の 部分は 動かさない */ }
console.log(JSON.stringify(window.nishioGotouchiCards.riceTopBox(...JSON.parse(process.argv[2]))));
"""
    out = subprocess.run(['node', '-e', code, str(ROOT / 'nishio-go' / 'gotouchi-cards.js'), json.dumps(a)], capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-400:]
    return json.loads(out.stdout.strip().splitlines()[-1])


def test_box_covers_the_rice_and_its_tap_stretch():
    x, y, w, h = _box([100, 100, 150, 140], 6, 400, 800)
    assert x <= 100 and y <= 94 and x + w >= 150 and y + h >= 140
    assert w <= 60 and h <= 56                     # 広げ すぎない（まわりの カードを 消さない）


def test_box_stays_inside_the_screen_and_no_rice_no_box():
    assert _box([-10, -10, 20, 20], 0, 400, 800)[:2] == [0, 0]
    x, y, w, h = _box([380, 780, 420, 820], 0, 400, 800)
    assert x + w <= 400 and y + h <= 800
    assert _box(None, 0, 400, 800) is None and _box([5, 5, 5, 9], 0, 400, 800) is None


def test_rice_is_copied_after_the_card_marks_and_before_the_hat():
    i = JS.index('        drawRiceTop(P);\n        drawShatter(P, T, kx, ky, r);\n        drawHenshin(P);')
    assert JS.rindex('placeMarks(placed);', 0, i) > 0      # カードの 印（リッチカード）を 置いた あと
    assert JS.index('cv.before(markLayer);') > 0          # 印の 層は カンバスの 下（お米は カンバスに うつす ので カードの 上を 通る）
    body = JS[JS.index('    function drawRiceTop(P) {'):JS.index('    function drawHenshin(P) {')]
    assert 'ctx.clip();' in body and 'ctx.drawImage(base, b[0], b[1], b[2], b[3], b[0], b[1], b[2], b[3]);' in body
    assert 'ctx.restore();' in body
    assert "nx.after(cv)" in body                   # 写真ドットの 重ね描き より 上
