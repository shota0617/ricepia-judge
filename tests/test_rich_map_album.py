"""地図のリッチカードと、アルバムの大きな格子。名所パズルは出さない。

直す前の gotouchi-cards.js には richMarkPlan が無く、この確かめは落ちる。
取る範囲（COLLECT_R2）と、歩いているあいだ全画面を開かない決まりは変えない。
"""
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
XL = (ROOT / "nishio-go" / "card-xl.js").read_text(encoding="utf-8")
ALBUM_CSS = (ROOT / "nishio-go" / "card-album.css").read_text(encoding="utf-8")
BOOT = (ROOT / "shared" / "card-boot.js").read_text(encoding="utf-8")
CITIES = ["nishio", "okazaki", "anjo", "hekinan", "gamagori", "takahama", "kota"]


def _plan(items, view):
    code = r"""
global.window = { localStorage: { getItem() { return null; }, setItem() {} }, addEventListener() {} };
global.document = { addEventListener() {}, readyState: 'loading', querySelector() { return null; }, getElementById() { return null; } };
try { require(process.argv[1]); } catch (e) {}
const out = window.nishioGotouchiCards.richMarkPlan(...JSON.parse(process.argv[2]));
console.log(JSON.stringify(out.map(p => ({ file: p.file, w: p.w, h: p.h, box: p.box }))));
"""
    out = subprocess.run(
        ["node", "-e", code, str(ROOT / "nishio-go" / "gotouchi-cards.js"), __import__("json").dumps([items, view])],
        capture_output=True, text=True, timeout=60,
    )
    assert out.returncode == 0, out.stderr[-500:]
    return __import__("json").loads(out.stdout.strip().splitlines()[-1])


def test_nearer_cards_are_larger_and_capped_and_overlaps_keep_the_front_one():
    view = {"w": 390, "h": 844, "riceX": 20, "riceY": 700}
    near = {"d2": 0.2, "file": "near", "cx": 200, "cy": 400}
    far = {"d2": 20 * 20, "file": "far", "cx": 80, "cy": 200}
    same = {"d2": 4, "file": "behind", "cx": 200, "cy": 400}
    laid = _plan([far, same, near], view)
    by = {p["file"]: p for p in laid}
    assert "near" in by and "far" in by and "behind" not in by
    assert by["near"]["w"] > by["far"]["w"]
    assert by["near"]["w"] <= 390 * 0.32 + 0.01
    assert by["near"]["h"] <= 844 * 0.34 + 0.01
    rice = _plan([{"d2": 0, "file": "on", "cx": 180, "cy": 420}], {"w": 390, "h": 844, "riceX": 180, "riceY": 420})
    assert rice[0]["w"] < by["near"]["w"]
    assert "const COLLECT_R2 = 1.7 * 1.7" in JS
    assert "{ reason: 'tap' }" in JS
    assert "minmax(104px" not in JS.split("#gcDex .gd-grid{")[1][:240]


def test_fullscreen_stays_behind_a_stop_and_above_the_album():
    assert "const STILL_MS = 2500" in XL
    assert "reason === 'still' && (walking() || mazeOn())" in XL
    assert "z-index:3600" in XL
    assert "#183758" not in XL and "#ffd85a" not in XL and "#1f2a5a" not in XL
    assert "minmax(0,1fr)" in ALBUM_CSS
    assert "minmax(104px" not in ALBUM_CSS
    assert ".ca-card" in ALBUM_CSS and "#c4a15a" in ALBUM_CSS and "#f7f1df" in ALBUM_CSS
    assert "@media (min-width:360px)" in ALBUM_CSS


def test_puzzle_is_not_on_the_seven_pages():
    assert "card-puzzle.js" not in BOOT and "landmark-puzzle.js" not in BOOT
    assert "名所パズル" not in BOOT
    assert "s.async = false" in (ROOT / "nishio-go" / "adventure.js").read_text(encoding="utf-8")
    for city in CITIES:
        page = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
        album = (ROOT / f"{city}-go" / "cards.html").read_text(encoding="utf-8")
        assert "landmark-puzzle" not in page and "名所パズル" not in page
        assert "card-puzzle.js" not in album and "名所パズル" not in (ROOT / "shared" / "card-album.js").read_text(encoding="utf-8")
        assert "nishio-go/card-xl.js" in album
