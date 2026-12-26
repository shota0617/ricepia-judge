"""取った カードを 大きく 出す（店主 2026-12-16「ゲームにインパクトを加える。カードが大きく表示され」）。

前は お米の そばに 小さな 札（はば 132px まで）、めいろの 中 では 札を 出さず 小さな 字の 知らせ だけ だった。
今は 地図の まん中に 大きく（はば 240px まで）・うしろを 少し 暗く・めいろでも 出す。押せない・2秒・押すと とじる は そのまま。
"""
import unittest

from test_card_get_pop import ADDON, SIZES, run


class BigCard(unittest.TestCase):
    def test_big_and_centred_on_every_screen(self):
        for vw, vh, top, bottom, rx, ry in SIZES:
            for n in (1, 2, 3):
                p = run('G.getBigPlace(%d, %d, %d, %d)' % (vw, top, bottom, n))
                self.assertLessEqual(p['w'], 240)
                self.assertGreaterEqual(p['left'], 8, (vw, n, p))
                self.assertLessEqual(p['left'] + p['fanW'], vw - 8, (vw, n, p))          # 画面に 入る
                self.assertAlmostEqual(p['left'] + p['fanW'] / 2, vw / 2, delta=1)     # よこは まん中
                self.assertGreaterEqual(p['top'], top)
                self.assertLessEqual(p['top'] + p['h'], bottom + 1, (vw, vh, n, p))     # 地図の 中
        phone = run('G.getBigPlace(390, 52, 720, 1)')
        self.assertEqual(phone['w'], 240)                                               # スマホ たて：前の 132px の 約1.8倍
        old = run('G.getPopPlace(390, 52, 720, { x: 195, y: 400 }, 1)')
        self.assertGreater(phone['w'], old['w'] * 1.7)

    def test_get_feedback_without_central_card_overlay(self):
        body = ADDON.split('function popCards(P, list0) {', 1)[1].split('\n    }\n', 1)[0]
        self.assertIn("pop.hidden = true", body)
        self.assertIn("pop.classList.add('on')", body)
        self.assertIn("getSound(list0.length)", body)
        self.assertIn("popLand(tab, landN)", body)
        self.assertNotIn('<div class="gg-dim"></div>', body)
        self.assertIn("announceCard('🎴 GET！ '", ADDON)

    def test_automatic_get_does_not_swallow_maze_taps(self):
        self.assertNotIn("popHit(e.clientX, e.clientY)", ADDON)
        self.assertNotIn("popTap", ADDON)
        self.assertIn("window.nsgMazePuzzle?.hit?.(", ADDON)
        self.assertIn("if (cardTapped(st, e.clientX, e.clientY, performance.now())) e.stopPropagation();", ADDON)


if __name__ == '__main__':
    unittest.main()
