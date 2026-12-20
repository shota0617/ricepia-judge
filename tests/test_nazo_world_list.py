"""なぞとき一覧：俯瞰では閉じない。せまい画面では下のボタンが切れない。ポイント札の読み上げは大きな増え方だけ。"""
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAZO = (ROOT / "nishio-go" / "nazotoki.js").read_text(encoding="utf-8")
GAME = (ROOT / "nishio-go" / "game.js").read_text(encoding="utf-8")
HTML = (ROOT / "nishio-go.html").read_text(encoding="utf-8")


def fn(src, name):
    i = src.index("function %s(" % name)
    # ファイル先頭の関数は「}」だけ。IIFE の中は字下げがある。
    for end in ("\n}\n", "\n  }\n"):
        j = src.find(end, i)
        if j >= 0:
            return src[i:j + len(end)]
    raise AssertionError("end of %s not found" % name)


class NazoWorldList(unittest.TestCase):
    def test_syntax(self):
        for f in ["nishio-go/nazotoki.js", "nishio-go/game.js"]:
            self.assertEqual(subprocess.run(["node", "--check", str(ROOT / f)]).returncode, 0, f)

    def test_world_mode_does_not_close_the_list(self):
        """0.35秒の見回りは、俯瞰（worldMode）だけでは一覧を閉じない。ほかの窓が地図を覆ったときだけ閉じる。"""
        cover = fn(NAZO, "watchCover")
        self.assertNotIn("worldMode", cover)
        self.assertIn("if (win.hidden || coverAtOpen) return;", cover)
        self.assertIn("if (otherCover()) close();", cover)
        self.assertIn("setInterval(watchCover, 350);", NAZO)
        sel = NAZO[NAZO.index("const otherCover"):NAZO.index("function watchCover")]
        self.assertNotIn("worldMode", sel)
        self.assertIn(".panel:not([hidden])", sel)
        self.assertIn(":not(#nazoWin)", sel)
        self.assertIn("coverAtOpen = otherCover();", fn(NAZO, "open"))

    def test_small_screen_list_scrolls(self):
        """320×568 でも一覧の高さが画面に収まり、中がスクロールし、下のボタンが切れない。"""
        self.assertIn("min-height:0", NAZO)
        self.assertIn("overflow-y:auto", NAZO)
        self.assertIn("-webkit-overflow-scrolling:touch", NAZO)
        self.assertIn("@media (max-width:360px),(max-height:640px)", NAZO)
        self.assertIn("100svh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px) - 12px", NAZO)
        self.assertIn(".nazo-win .nazo-box .btn{min-height:44px", NAZO)
        self.assertIn("nazo-go", NAZO)
        self.assertIn("showOnWorld", (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8"))
        self.assertIn("nazo-pad", NAZO)
        self.assertIn("overflow:hidden", NAZO[NAZO.index(".nazo-win{"):NAZO.index(".nazo-win[hidden]")])

    def test_points_live_region_stays_in_html_and_quiets_small_gains(self):
        """HTML の aria-live=polite は残す。実行時は 5pt 未満を off にして、連続読み上げを止める。"""
        self.assertIn(
            '<div class="pts" hidden aria-live="polite"><i data-pi="coin" data-art="stat-coin"></i><b id="ptsNum">0</b><small class="tx">pt</small></div>',
            HTML,
        )
        h = fn(GAME, "renderHeader")
        self.assertIn("const gained = renderHeader.gained; renderHeader.gained = 0;", h)
        self.assertIn("ptsEl.hidden = !(S.points > 0)", h)
        self.assertIn("if (ptsEl && gained >= PTS_POP_MIN) ptsPop(ptsEl);", h)
        self.assertIn("const live = gained >= PTS_POP_MIN ? 'polite' : 'off';", h)
        self.assertLess(h.index("setAttribute('aria-live', live)"), h.index("ptsNum').textContent = ptsText"))


if __name__ == "__main__":
    unittest.main()
