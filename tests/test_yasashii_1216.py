"""やさしい 地図（店主 2026-12-16「バツ印だとか何か四角い要素などは削除。優しい世界。ドット絵の優しい世界にマップを修正。ご当地カードはたくさん配置」）。

- 行き止まりの ✕ を 出さない・淡い 四角の 米つぶを 描かない・四角い びゅんパネルを 置かない
- 門の 柱・ごはんつぶ・めぐった 印・パズルの 印・道の コインは 黒い 四角では なく まるく やわらかい 色で
- 地図の カードは 近い 順に 16枚まで（前は 6枚・めいろでは 3枚）、40マス 先まで
"""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PX = (ROOT / 'nishio-go' / 'pixel.js').read_text(encoding='utf-8')
GC = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')
PZ = (ROOT / 'nishio-go' / 'path-puzzle.js').read_text(encoding='utf-8')
ADV = (ROOT / 'nishio-go' / 'adventure.js').read_text(encoding='utf-8')
MIN = (ROOT / 'nishio-go' / 'min' / 'pixel.js').read_text(encoding='utf-8')


def code(src):   # 注釈を のぞいた コード
    return re.sub(r'//[^\n]*', '', re.sub(r'/\*.*?\*/', '', src, flags=re.S))


def body(src, head):
    i = src.index(head)
    j = src.index('\n}\n', i)
    return src[i:j]


class GentleMap(unittest.TestCase):
    def test_no_cross_no_pale_squares_no_square_panels(self):
        frame = code(PX[PX.index('  if (mazeOn()) {\n    drawMzFogTint('):][:3000])
        self.assertNotIn('drawMzDeadEnds(', frame)
        self.assertNotIn('drawMzPebs(', frame)
        self.assertIn('const MZ_PADS_ON = false;', PX)
        self.assertIn('if (!MZ_PADS_ON) return (a.pads = new Map());', body(PX, 'function mzPadSet(a) {'))
        for src in (PX, MIN):
            self.assertIn('MZ_PADS_ON', src)                      # ゲームが 読む コピーも 同じ

    def test_round_soft_marks_instead_of_black_squares(self):
        for head in ('function drawMzDots(', 'function drawMzGates(', 'function drawCollectedMark(', 'function softBadge('):
            b = code(body(PX, head))
            self.assertNotIn("'#1a1a1a'", b, head)
            self.assertNotIn("'#000'", b, head)
            self.assertNotIn('✓', b, head)
            self.assertIn('arc(', b.replace('ellipse(', 'arc('), head)
        self.assertNotIn("ctx.fillText('✓'", code(PX))                      # めぐった 印は 花の バッジ
        paint = code(PZ[PZ.index('function paint('):PZ.index('const coinChest')])
        self.assertNotIn("box('#563519'", paint)                              # 四すみの かぎ
        self.assertNotIn("box('#14233c'", paint)                              # 濃紺の 四角い ふち
        coin = code(ADV[ADV.index('function coin('):ADV.index('function checkDay(')])
        self.assertNotIn('fillRect', coin)

    def test_many_cards_on_the_map(self):
        self.assertIn('const MARK_MAX = 16;', GC)
        self.assertIn('const MARK_TILES = 40;', GC)
        self.assertIn('near.filter(m => !m[2]).slice(0, MARK_MAX)', GC)       # めいろでも 3枚に しぼらない
        self.assertNotIn('onMaze() ? 3 : MARK_MAX', GC)


if __name__ == '__main__':
    unittest.main()
