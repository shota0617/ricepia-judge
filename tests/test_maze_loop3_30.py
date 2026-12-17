"""第3弾サイクル30：見える範囲の光の輪（DQウォーク）。"""
from maze_frame import maze_layers
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PIXEL = (ROOT / "nishio-go/pixel.js").read_text(encoding="utf-8")


def body(name):
    i = PIXEL.index(f"function {name}(")
    return PIXEL[i:PIXEL.index("\n}\n", i)]


class SightRing(unittest.TestCase):
    def test_defined_and_called_after_veil(self):
        self.assertIn("function drawMzSightRing(ox, oy, T, now)", PIXEL)
        line = maze_layers(PIXEL)
        self.assertLess(line.index("drawMzFogVeil("), line.index("drawMzSightRing("))

    def test_radius_uses_sight_and_torch(self):
        t = body("drawMzSightRing")
        self.assertIn("MZ_FOG[Math.min(4, Math.max(1, Math.round(mzScale)))]", t)
        self.assertIn("typeof mzTorchBonus === 'function' ? mzTorchBonus() : 0", t)
        self.assertIn("sight * MZ_K * T", t)

    def test_guards(self):
        t = body("drawMzSightRing")
        self.assertIn("mzViewClear(now)", t)
        self.assertIn("if (!sight) return", t)
        self.assertIn("rp.x === null", t)

    def test_center_is_hero(self):
        t = body("drawMzSightRing")
        self.assertIn("mzOn(rp.x, rp.y)", t)

    def test_no_new_labels_or_points(self):
        diff = subprocess.run(["git", "diff", "--word-diff=porcelain", "origin/main", "--", "nishio-go/pixel.js"], cwd=ROOT, check=True,
                              capture_output=True, text=True, encoding="utf-8").stdout
        added = "\n".join(l for l in diff.splitlines() if l.startswith("+") and not l.startswith("+++") and "//c17" not in l and "びゅーん💨" not in l and "//y1216" not in l)   # //y1216：ぴょーん・ぽよん花・かくれ星（店主 2026-12-16「Add all three」）の 文・保存の 行は のぞく
        self.assertNotRegex(added, r"fillText(?!\(QUEST_TOOLS\[i\]\.emoji, X, Y\))|G\.\w+\(|gainPoints|localStorage|floatText|riceSay|drawMz\w*Tag")
        self.assertNotIn("ぼく", added)
        self.assertNotIn("だに", added)
        self.assertNotRegex(added, r"約\s*20\s*[%％]")


if __name__ == "__main__":
    unittest.main()
