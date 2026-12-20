"""Phase 3 Round 2：アプリ同梱・セーフエリア・省電力・読み上げ。

iOS（nsgapp://）と Android（appassets）は、ページからの相対パスで 10機能を読む。
ノッチとホームバー、背面、視差を減らす設定、モーダルの読み上げを確かめる。
"""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
AI = [
    "ai-narabe", "ai-mekubase", "ai-sakimawari", "ai-kotoba", "ai-kotoba-btn",
    "ai-kangaeru", "ai-aizuchi", "ai-sanpocho", "ai-kirehashi", "ai-otetsudai", "ai-shiori",
]
PAUSE = ["ai-mekubase", "ai-sakimawari", "ai-aizuchi", "ai-otetsudai"]
BUBBLES = ["ai-mekubase", "ai-sakimawari", "ai-aizuchi"]


def rel_luminance(hex_color):
    h = hex_color.lstrip("#")
    chans = []
    for i in range(3):
        c = int(h[i * 2:i * 2 + 2], 16) / 255
        chans.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * chans[0] + 0.7152 * chans[1] + 0.0722 * chans[2]


def contrast(fg, bg):
    a, b = rel_luminance(fg), rel_luminance(bg)
    light, dark = max(a, b), min(a, b)
    return (light + 0.05) / (dark + 0.05)


class AiQaRound2Tests(unittest.TestCase):
    def test_bundle_uses_relative_paths_only(self):
        names = re.findall(r'"([a-z0-9-]+)"', re.search(r"var files = \[([^\]]*)\]", HTML).group(1))
        for name in AI:
            self.assertIn(name, names)
            path = ROOT / "nishio-go" / (name + ".js")
            self.assertTrue(path.is_file(), name)
            src = path.read_text(encoding="utf-8")
            self.assertNotIn("https://", src, name)
            self.assertNotIn("http://", src, name)
            self.assertIsNone(re.search(r"""(?:src|href)\s*=\s*['"]/""", src), name)
            self.assertIsNone(re.search(r"""['"]/(?:nishio-go|shared)/""", src), name)
        self.assertIn("nishio-go/logo-title.svg", (ROOT / "nishio-go" / "ai-kirehashi.js").read_text(encoding="utf-8"))
        self.assertTrue((ROOT / "nishio-go" / "logo-title.svg").is_file())
        stage = (ROOT / "ios-nishio-go" / "scripts" / "stage-web.sh").read_text(encoding="utf-8")
        self.assertIn('"$ROOT/nishio-go/"', stage)
        sync = (ROOT / "android-nishio-go" / "scripts" / "sync-assets.js").read_text(encoding="utf-8")
        self.assertIn("nishio-go", sync)
        self.assertNotIn("ai-narabe", sync)  # 名前で 除かない。フォルダごと コピーする
        ios = (ROOT / "ios-nishio-go" / "NishioGo" / "GameWebView.swift").read_text(encoding="utf-8")
        self.assertIn("nsgapp://localhost/nishio-go.html", ios)
        android = (ROOT / "android-nishio-go" / "app" / "src" / "main" / "java" / "jp" / "ricepia" / "nishiogo" / "MainActivity.kt").read_text(encoding="utf-8")
        self.assertIn("https://appassets.androidplatform.net/assets/www/nishio-go.html", android)

    def test_safe_area_touch_and_reduced_motion(self):
        kire = (ROOT / "nishio-go" / "ai-kirehashi.js").read_text(encoding="utf-8")
        self.assertIn("env(safe-area-inset-top,0px)", kire)
        self.assertIn("env(safe-area-inset-bottom,0px)", kire)
        self.assertIn("env(safe-area-inset-left,0px)", kire)
        self.assertIn("env(safe-area-inset-right,0px)", kire)
        saki = (ROOT / "nishio-go" / "ai-sakimawari.js").read_text(encoding="utf-8")
        self.assertIn("env(safe-area-inset-left,0px)", saki)
        self.assertIn("env(safe-area-inset-right,0px)", saki)
        btn = (ROOT / "nishio-go" / "ai-kotoba-btn.js").read_text(encoding="utf-8")
        self.assertIn("env(safe-area-inset-left,0px)", btn)
        meku = (ROOT / "nishio-go" / "ai-mekubase.js").read_text(encoding="utf-8")
        self.assertIn("env(safe-area-inset-left,0px)", meku)
        self.assertIn("env(safe-area-inset-right,0px)", meku)
        for name in AI:
            src = (ROOT / "nishio-go" / (name + ".js")).read_text(encoding="utf-8")
            self.assertIn("prefers-reduced-motion", src, name)
            if "button" in src:
                self.assertIn("touch-action:manipulation", src.replace(" ", ""), name)
                self.assertIn("-webkit-tap-highlight-color:transparent", src.replace(" ", ""), name)

    def test_background_pauses_and_dialogs_stay_quiet(self):
        for name in PAUSE:
            src = (ROOT / "nishio-go" / (name + ".js")).read_text(encoding="utf-8")
            self.assertIn("pagehide", src, name)
            self.assertIn("visibilitychange", src, name)
        for name in BUBBLES:
            src = (ROOT / "nishio-go" / (name + ".js")).read_text(encoding="utf-8")
            self.assertNotIn("aria-live", src, name)
        kire = (ROOT / "nishio-go" / "ai-kirehashi.js").read_text(encoding="utf-8")
        self.assertIn('aria-modal', kire)
        self.assertIn("role', 'dialog'", kire)
        self.assertIn("aria-label', 'とじる'", kire)
        self.assertIn("Escape", kire)
        self.assertGreaterEqual(contrast("#ffffff", "#2f5d3a"), 4.5)
        self.assertGreaterEqual(contrast("#3d3426", "#fffdf6"), 4.5)
        self.assertGreaterEqual(contrast("#1f2a22", "#f6f4ec"), 4.5)
        self.assertGreaterEqual(contrast("#5d6b60", "#ffffff"), 4.5)


if __name__ == "__main__":
    unittest.main()
