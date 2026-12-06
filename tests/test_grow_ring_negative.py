# 芽が 育つ ときの 金の 輪：重い こま でも 半径が マイナスに ならない（運営者 2026-12-06「直して」）
# pixel.js の 実コード（growStep の pt の 行と、輪を かく 行）を 切り出して Node で 動かす
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PIXEL = (ROOT / 'nishio-go' / 'pixel.js').read_text(encoding='utf-8')
MIN = (ROOT / 'nishio-go' / 'min' / 'pixel.js').read_text(encoding='utf-8')


def ring(src, now, pop):
    i = src.index('function growStep(')
    body = src[i:src.index('\n}\n', i)]
    pt_line = re.search(r"^  const st = grow\.stage, pt = [^\n]*$", body, re.M).group(0)
    arc = re.search(r"ctx\.arc\(hx, by, ([^,]+), 0, Math\.PI \* 2\)", body).group(1)
    alpha = re.search(r"ctx\.globalAlpha = ga \* ([^;]+);", body).group(1)
    code = "const grow = { stage: 1, popT: %s }, now = %s, u = 1.5;\n%s\nconsole.log(JSON.stringify({ pt, r: %s, a: %s }));" % (pop, now, pt_line, arc, alpha)
    return json.loads(subprocess.run(['node', '-e', code], capture_output=True, text=True, check=True).stdout)


class GrowRing(unittest.TestCase):
    def test_radius_is_never_negative_when_the_frame_is_late(self):
        for src in (PIXEL, MIN):
            for late in (1, 200, 945, 1000, 3000, 60000):   # こまの 始まりが 育った 時刻 より late ms 前
                r = ring(src, 10000 - late, 10000)
                self.assertGreaterEqual(r['r'], 0, late)
                self.assertGreaterEqual(r['pt'], 0, late)
                self.assertLessEqual(r['a'], 0.7 + 1e-9, late)   # こさ も いつもの はんい

    def test_normal_timing_is_unchanged(self):
        for src in (PIXEL, MIN):
            self.assertEqual(ring(src, 10000, 10000), {'pt': 0, 'r': 19.5, 'a': 0.7})
            r = ring(src, 10400, 10000)
            self.assertAlmostEqual(r['pt'], 0.5); self.assertAlmostEqual(r['r'], 27.75); self.assertAlmostEqual(r['a'], 0.35)
            self.assertEqual(ring(src, 10800, 10000)['pt'], 1)
            self.assertEqual(ring(src, 5000, 0)['pt'], 1)   # まだ 育って いない


if __name__ == '__main__':
    unittest.main()
