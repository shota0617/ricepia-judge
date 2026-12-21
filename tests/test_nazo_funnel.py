"""なぞときの 段階ごとの 人数：はじめた → ヒント3つ → 合言葉 → お店 → 裏 → 図鑑4町 を、1人 1段階 1回 nsgAB.kpi に のせる。"""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAZO = (ROOT / "nishio-go" / "nazotoki.js").read_text(encoding="utf-8")
AB = (ROOT / "nishio-go" / "ab.js").read_text(encoding="utf-8")


class NazoFunnel(unittest.TestCase):
    def test_steps_in_order_and_valid_names(self):
        i = NAZO.index("const FUNNEL = [")
        steps = re.findall(r"\['(nazo_[a-z0-9_]+)'", NAZO[i:NAZO.index("];", i)])
        self.assertEqual(steps, ["nazo_start", "nazo_hint3", "nazo_word", "nazo_shop", "nazo_ura", "nazo_zukan4"])
        ev = re.search(r"const EV = (/.+?/);", AB).group(1)
        self.assertEqual(ev, "/^[a-z0-9_]{1,32}$/")
        for s in steps:
            self.assertRegex(s, r"^[a-z0-9_]{1,32}$")

    def test_once_per_player_and_no_burst(self):
        i = NAZO.index("function funnel()")
        body = NAZO[i:NAZO.index("\n  }\n", i)]
        self.assertIn("if (S.fun[step] || !reached()) continue;", body)
        self.assertIn("S.fun[step] = first ? -1 : Date.now();", body)
        self.assertIn("if (!first) { try { window.nsgAB && window.nsgAB.kpi(step); } catch (e) {} }", body)
        self.assertIn("if (!G() || !G().state) return;", body)

    def test_called_where_progress_happens(self):
        self.assertIn("nearCheck(); funnel();", NAZO)
        self.assertGreaterEqual(NAZO.count("funnel();"), 5)
        self.assertIn("['nazo_shop', () => shopOn && canAnswer(SHOP_Q)]", NAZO)

    def test_sends_no_answers_or_place(self):
        i = NAZO.index("function funnel()")
        body = NAZO[i:NAZO.index("\n  }\n", i)]
        self.assertNotIn("lat", body)
        self.assertNotIn("value", body)


if __name__ == "__main__":
    unittest.main()
