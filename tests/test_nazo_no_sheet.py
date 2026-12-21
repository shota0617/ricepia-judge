"""なぞの 窓が ゲームを 止めない（運営者の声「この白いカードのようなもの自体を削除して、ゲームが止まる」2026-12-21）。
地図の 上の role="dialog" は pixel.js の mapCovered で ゲームを 止めるので、なぞの 窓は dialog に しない。ひとりでに 開かない。白い 窓に しない。"""
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAZO = (ROOT / "nishio-go" / "nazotoki.js").read_text(encoding="utf-8")
PIXEL = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")


class NazoNoSheet(unittest.TestCase):
    def test_not_a_dialog(self):
        self.assertIn('[role="dialog"]:not([hidden])', PIXEL[PIXEL.index("function mapCovered("):][:600])
        self.assertIn("win.setAttribute('role', 'region');", NAZO)
        self.assertNotIn("win.setAttribute('role', 'dialog')", NAZO)
        self.assertNotIn("aria-modal", NAZO[NAZO.index("const win = document.createElement('div');"):][:400])

    def test_never_opens_by_itself(self):
        self.assertNotIn("open(id); }, 1200)", NAZO)
        self.assertNotIn("pending", NAZO)

    def test_no_white_sheet_no_dim(self):
        css = NAZO[NAZO.index("/* 白い 窓を やめる"):]
        self.assertIn(".nazo-win{background:transparent;pointer-events:none;", css)
        self.assertIn(".nazo-win .nazo-box{pointer-events:auto;background:rgba(20,16,8,.8);color:#fff;", css)


if __name__ == "__main__":
    unittest.main()
