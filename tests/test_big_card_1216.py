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

    def test_shown_in_the_maze_too_and_not_shut_by_the_maze(self):
        body = ADDON.split('function popCards(P, list0) {', 1)[1].split('\n    }\n', 1)[0]
        self.assertNotIn('if (onMaze()) return;', body)                                  # めいろでも 出す
        frame = ADDON.split('    function frame() {', 1)[1][:600]
        self.assertNotIn('popShut()', frame)                                              # めいろの 毎こまで とじない
        self.assertIn('const place = getBigPlace(vw, topEdge, bottomEdge, n);'.replace('const', 'let'), ADDON)
        self.assertIn('<div class="gg-dim"></div>', ADDON)                               # うしろを 少し 暗く
        self.assertIn('#gcGet.on .gg-dim{animation:ggFade', ADDON)

    def test_tapping_the_big_card_in_the_maze_only_closes_it(self):
        i = ADDON.index("if (cardTapped(pt, e.clientX, e.clientY, performance.now())) { e.stopPropagation();")
        self.assertLess(i, ADDON.index("else if (onMaze()) return;", i))                 # めいろの「何も しない」より 先に とじる
        pd = ADDON.index("if (popHit(e.clientX, e.clientY)) { popTap = ")
        self.assertLess(pd, ADDON.index("window.nsgMazePuzzle?.hit?.(", pd - 2000))      # 大きな カードは めいろの ピースより 先に 見る


if __name__ == '__main__':
    unittest.main()
