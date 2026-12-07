# キラ：メジャーな 場所の カードに 金の ふちと 光の すじ（店主 2026-12-07「それで進めて」）
import re
import unittest
from pathlib import Path

ADDON = (Path(__file__).resolve().parents[1] / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')


class Kira(unittest.TestCase):
    def test_only_major_and_only_collected(self):
        self.assertIn("const kiraClass = c => (c && c.major ? ' gc-kira' : '');", ADDON)
        i = ADDON.index('function cardFrontHTML(')
        body = ADDON[i:ADDON.index('\n  }\n', i)]
        locked = body[:body.index('const furi')]
        self.assertNotIn('kira', locked, 'まだの カード（？？？）には 付けない')
        self.assertIn('<div class="gc-card${kiraClass(c)}">', body)

    def test_overlay_cannot_be_touched_and_changes_no_size(self):
        m = re.search(r'\.gc-card\.gc-kira::after\{([^}]*)\}', ADDON)
        self.assertTrue(m)
        css = m.group(1)
        self.assertIn('pointer-events:none', css)
        self.assertIn('position:absolute;inset:0', css)
        rule = re.search(r'\n\.gc-card\.gc-kira\{([^}]*)\}', ADDON).group(1)
        self.assertEqual([p.split(':')[0] for p in rule.split(';') if p], ['box-shadow'], '大きさ・場所は 変えない（ふちの かげ だけ）')

    def test_reduced_motion_keeps_the_shine_but_stops_moving(self):
        m = re.search(r'@media \(prefers-reduced-motion:reduce\)\{[^\n]*\.gc-card\.gc-kira::after\{animation:none;background-position:38% 0\}', ADDON)
        self.assertTrue(m, '動きを へらす 設定：光の すじは 止めて 見せる（消さない）')
        self.assertIn('#gcDex .gd-cell .gc-kira::after{animation:none;background-position:38% 0}', ADDON, '一覧の 小さな カードは 動かさない（たくさん 並ぶ）')


if __name__ == '__main__':
    unittest.main()
