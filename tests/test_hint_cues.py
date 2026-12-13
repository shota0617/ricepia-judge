import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

# 名所の そばの 合図（音・香り・景色）：代表の 名所に 近づいたら 小さな 浮き文字で そっと 出す。
# 窓・モーダルは 出さない／着いた 判定と 収集の しくみは 変えない／文は 短く・数なし・「ぼく」なし。
EXPECTED = {
    'nishio': ['inariyama-chaen', 'konoe-tei', 'wakuwaku', 'nishio-castle', 'isshiki-port',
               'kira-waikiki', 'hirabara-taki', 'yatsuomote', 'kondo-beikoku', 'tombolo'],
    'okazaki': ['okazaki-sugo-jinja', 'okazaki-castle', 'okazaki-sakuranoshiro-bashi',
                'okazaki-kakukyu', 'okazaki-ieyasukan'],
    'anjo': ['anjo-denpark', 'anjo-jozanen', 'anjo-castle', 'anjo-horiuchi-park'],
    'hekinan': ['hekinan-rinkai-park', 'hekinan-aquarium', 'hekinan-kokonoe-mirin', 'hekinan-aoi-park'],
}


class HintCueTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.px = (ROOT / 'nishio-go/pixel.js').read_text()
        cls.px_min = (ROOT / 'nishio-go/min/pixel.js').read_text()
        cls.gj = (ROOT / 'nishio-go/game.js').read_text()

    def test_mechanism_in_pixel(self):
        self.assertIn('function hintStep()', self.px)
        self.assertIn('const HINT_R = 120, HINT_GAP_MS = 20000;', self.px)
        self.assertIn('floatText(best.hint);', self.px)
        # 1歩ごとの 2か所（スティック歩きと 転がし）から 呼ばれる
        self.assertEqual(self.px.count('hintStep();'), 2)
        self.assertEqual(self.px.count('critterStep(nx, ny); hintStep();'), 1)
        self.assertEqual(self.px.count('critterStep(tx, ty); hintStep();'), 1)
        # min（ゲームが 実際に 読む コピー）にも 入って いる
        self.assertIn('function hintStep()', self.px_min)
        self.assertEqual(self.px_min.count('hintStep();'), 2)

    def test_no_window_no_blocking(self):
        body = self.px[self.px.index('function hintStep()'):self.px.index('function critterStep')]
        for bad in ('openNpc', 'howtoEl', 'alert(', 'mzBanner', 'checkinSpot('):
            self.assertNotIn(bad, body)
        # 進みを 止めない：窓が 開いて いる・見晴らし中・運転中は 出さない
        for guard in ('mapCovered()', 'sightBusy()', 'driving'):
            self.assertIn(guard, body)
        # 着いた 近さ（reach）では 出さない＝到着の 知らせと 取りあわない
        self.assertIn('if (bestD <= reach) return;', body)

    def test_nishio_game_passes_hint(self):
        self.assertIn("hint: c.hint ? String(c.hint) : '',", self.gj)
        gj_min = (ROOT / 'nishio-go/min/game.js').read_text()
        self.assertIn('hint', gj_min)

    def test_spot_hints(self):
        for city, ids in EXPECTED.items():
            data = json.loads((ROOT / f'{city}-go/spots.json').read_text())
            by_id = {s['id']: s for s in data['spots']}
            for sid in ids:
                self.assertIn(sid, by_id, f'{city}:{sid}')
                self.assertTrue(by_id[sid].get('hint'), f'{city}:{sid} に hint が 無い')
            for s in data['spots']:
                h = s.get('hint')
                if not h:
                    continue
                self.assertLessEqual(len(h), 22, f'{city}:{s["id"]} 長すぎる: {h}')
                self.assertNotIn('ぼく', h, f'{city}:{s["id"]}')
                self.assertIsNone(re.search(r'[0-9０-９]', h), f'{city}:{s["id"]} 数が ある: {h}')
                for bad in ('!', '！', 'ランキング', 'タイマー', '位'):
                    self.assertNotIn(bad, h, f'{city}:{s["id"]}: {h}')


if __name__ == '__main__':
    unittest.main()
