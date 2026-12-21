# カードと アルバムの 見た目を リッチに（運営者の声 2026-12-21「画像をもっとリッチに」「カードもリッチに」）。docs/card-rich-1221.md
# 見る こと：部品が ある・ページが defer で 読む・遅延読み込みの 並びは 変えない・動く もの を 足さない・保存を さわらない・
#   紺の トレカ の 形を 変える 指定（大きさ・はば・ふちの 太さ）を 入れて いない・特大カード と 地図の カード と アルバム の 3つ に 効く
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS = (ROOT / "nishio-go" / "card-rich.js").read_text(encoding="utf-8")
HTML = (ROOT / "nishio-go.html").read_text(encoding="utf-8")


def test_module_is_loaded_with_defer_and_lazy_list_is_untouched():
    assert '<script defer src="nishio-go/card-rich.js"></script>' in HTML, "ページが defer で 読む"
    assert HTML.count('nishio-go/card-rich.js') == 1
    lazy = re.search(r"var files = \[(.*?)\];", HTML, re.S)
    assert lazy and '"card-rich"' not in lazy.group(1), "遅延読み込みの 並びには 足さない（並びを 見る テストが ある）"
    assert 'var first = ["photodots", "gotouchi-cards"];' in HTML


def test_module_only_adds_one_style_and_touches_no_storage():
    assert "document.createElement('style')" in JS and "nsgCardRichCss" in JS
    assert JS.count("createElement(") == 1, "<style> を 1枚 足す だけ"
    for bad in ("localStorage", "sessionStorage", "fetch(", "XMLHttpRequest", "addEventListener", "setInterval", "setTimeout", "requestAnimationFrame"):
        assert bad not in JS, bad
    assert "if (document.getElementById('nsgCardRichCss')) return;" in JS, "2回 読まれても 1枚"


def test_no_motion_and_no_heavy_effects():
    for bad in ("@keyframes", "animation", "transition", "backdrop-filter", "filter:"):
        assert bad not in JS, bad + " は 足さない（動きを へらす 設定でも 同じ 見た目・軽さ）"


def test_card_shape_and_hit_area_are_kept():
    # ふちの 太さ・大きさ・はば・余白を 変える 指定が ない（特大カードの 絵の 余白 だけ は 額の ため に 変える）
    body = JS.split("const css = `", 1)[1]
    rules = re.findall(r"\{([^{}]*)\}", body)
    for r in rules:
        assert not re.search(r"(?<![a-z-])(width|height|padding|border-width|border(?!-color|-image|-top-color|-bottom-color|-radius)|transform|inset)\s*:", r.replace("::before", "").replace("::after", "")) or "content:" in r or "margin:14px" in r or "margin:12px" in r or "border:3px solid transparent" in r, r[:120]
    assert "pointer-events:none" in JS, "かざりは さわれない"
    assert "border-color:transparent" in JS and "border-box" in JS, "ふちの 太さは そのまま、色を 透明に して 下に 金を しく"


def test_covers_map_album_and_xl_with_stronger_selectors():
    for sel in ("html .gc-mm.gc-gum .gr-card", "html #gcSpot .gc-mm .gr-card", "html .gc-card:not(.gc-back)",
                "html #gcDex .gd-grid", "html #gcDex .gd-cell", "html #gcDex .gd-rich-face .gr-card:not(.gr-back)",
                "html #gcDex .gd-rich-face .gr-back", "html #gcXl .xl-sheet", "html #gcXl .xl-back"):
        assert sel in JS, sel
    assert "#183758" in JS and "#14304e" in JS, "紺の 3色は gotouchi-cards.js と 同じ"


def test_no_model_names_in_new_files():
    for p in (ROOT / "nishio-go" / "card-rich.js", ROOT / "docs" / "card-rich-1221.md", Path(__file__)):
        t = p.read_text(encoding="utf-8")
        assert not re.search(r"(?i)(claude|gpt|gemini|grok)[- ]?\d", t), p.name
