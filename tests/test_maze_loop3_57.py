"""第3弾サイクル57：道しるべの点が「ルートの矢印（シェブロン）の流れ」になる。"""
from maze_frame import cycle_files
import json
import math
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PIXEL = (ROOT / "nishio-go/pixel.js").read_text(encoding="utf-8")


def func_body(head):
    i = PIXEL.index(head)
    return PIXEL[i:PIXEL.index("\n}\n", i)]


def git(*a):
    out = subprocess.run(["git", *a], cwd=ROOT, capture_output=True, text=True, check=True).stdout   # //y1216：ぴょーん・ぽよん花・かくれ星（店主 2026-12-16「Add all three」）の 文・保存の 行は のぞく
    return "\n".join(l for l in out.split("\n") if "//y1216" not in l)


HINT = func_body("function drawMzHint(")
SECOND = HINT[HINT.index("if (now >= mzRt.showUntil) return;"):]
HELP = HINT[:HINT.index("if (now >= mzRt.showUntil) return;")]
ADDED = [l[1:] for l in git("diff", "-U0", "origin/main", "--", "nishio-go/pixel.js").splitlines() if l.startswith("+") and not l.startswith("+++") and "//c17" not in l and "!G.demo" not in l and "//c82" not in l and "//c163" not in l]


class Angle(unittest.TestCase):
    def test_defined_once(self):
        self.assertEqual(PIXEL.count("function mzRouteChevAngle("), 1)

    def test_values(self):
        i = PIXEL.index("function mzRouteChevAngle(")
        fn = PIXEL[i:PIXEL.index("\n", i)]
        js = fn + "\nconsole.log(JSON.stringify([[1,0],[0,1],[-1,0],[0,-1],[0,0],['a',1],[null,undefined],[NaN,1]].map(a=>mzRouteChevAngle(...a))));"
        r = json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout)
        for got, want in zip(r, [0, math.pi / 2, math.pi, -math.pi / 2, 0, 0, 0, 0]):
            self.assertAlmostEqual(got, want)


class Draw(unittest.TestCase):
    def test_chevron(self):
        self.assertIn("mzRouteChevAngle(", SECOND)
        self.assertIn("ctx.rotate(", SECOND)
        self.assertIn("ctx.save()", SECOND)
        self.assertIn("#ffd54f", SECOND)
        self.assertIn("pts = mzRt.path.slice(1, 9)", SECOND)
        self.assertNotIn("ctx.arc(", SECOND)
        self.assertNotIn("mzHelp.dots", SECOND)

    def test_help_unchanged(self):
        self.assertIn("mzHelpOn()", HELP)
        self.assertIn("#7fe0ff", HELP)
        self.assertIn("Math.floor(now / 120) % 8", SECOND)

    def test_outgoing_and_real_end(self):
        # 続きがある点は次の次のマスへの向き、終点扱いは本当の最終マスのときだけ
        self.assertIn("P[i + 1]", SECOND)
        self.assertIn("end = i === P.length - 1", SECOND)
        # 1つだけのときも入ってきた向き（path[0]→path[1]）を使う
        self.assertIn("cx - P[i - 1][0]", SECOND)


class Safety(unittest.TestCase):
    def test_no_state_or_text(self):
        for l in ADDED:
            self.assertNotIn("G.", l)
            self.assertNotIn("fillText", l)
            for w in ("ぼく", "だに", "約20%"):
                self.assertNotIn(w, l)

    def test_files_allowed(self):
        files = set(cycle_files(__file__))
        self.assertTrue(all(f.startswith("tests/") or f in ("nishio-go/pixel.js", "nishio-go/game.js", "nishio-go/style.css", "nishio-go/postcard.js", "nishio-go/photoquiz.js", "nishio-go/daystamp.js", "nishio-go/picross.js", "nishio-go/shopmap.js", "nishio-go/bingo.js", "nishio-go/memory.js", "nishio-go/slidepuzzle.js", "nishio-go/janken.js", "nishio-go/rollsync.js", "nishio-go/landscape.js", "nishio-go/biglandmark.js", "nishio-go/rolltrail.js", "nishio-go/meiro.js", "nishio-go/share.js", "nishio-go/shomai.js", "nishio-go/art/shomai-cute.png", "nishio-go/art/rice-dot.png", "nishio-go/art/poi.png", "nishio-go/art/spots.png", "nishio-go/art/people.png", "nishio-go/art/cat-art.png", "nishio-go/art/cat-beach.png", "nishio-go/art/cat-castle.png", "nishio-go/art/cat-historic.png", "nishio-go/art/cat-library.png", "nishio-go/art/cat-museum.png", "nishio-go/art/cat-park.png", "nishio-go/art/cat-shrine.png", "nishio-go/art/cat-sight.png", "nishio-go/art/cat-station.png", "nishio-go/art/cat-temple.png", "nishio-go/art/cat-townhall.png", "nishio-go/art/cat-view.png", "nishio-go/art/cat-worship.png", "nishio-go/art/giant/nishio-castle.png", "nishio-go/art/giant/okazaki-castle.png", "nishio-go/art/giant/iwase-bunko.png", "nishio-go/art/giant/konrenji.png", "nishio-go/art/giant/nishio-station.png", "nishio-go/art/giant/daibutsu.png", "nishio-go/art/giant/ohirune.png", "nishio-go/art/giant/kurokabe.png", "nishio-go/art/giant/chaen.png", "nishio-go/art/giant/ricepia.png", "nishio-go/art/giant/kondo.png", "nishio-go/dankyu.js", "nishio-go/harvest.js", "nishio-go/hiryoyama.js", "nishio-go/idlecard.js", "nishio-go.html") for f in files), files)


if __name__ == "__main__":
    unittest.main()
