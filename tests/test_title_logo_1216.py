"""タイトルロゴの ご当地感（店主 2026-12-16「タイトルロゴにご当地感をだして」「ご当地人なら誰でもわかるタイトルロゴ」）。

7つの 版の タイトルロゴに、まちの しるし（左）と まちの 色の かなを 入れた。
西尾＝抹茶・岡崎＝お城（金のしゃちほこ色）・安城＝七夕の 笹かざり（短冊の 5色）・碧南＝にんじん・蒲郡＝竹島（海の 青）・
高浜＝鬼瓦（いぶし瓦の 銀）・幸田＝筆柿（柿色）。作るのは tools/make-logo-city.py。
"""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOWNS = {
    'nishio': ('にしおさんぽGO', 'area-nishio.png', 'matcha'),
    'okazaki': ('おかざきさんぽGO', 'area-okazaki.png', None),
    'anjo': ('あんじょうさんぽGO', '七夕の 笹かざり', 'tanzaku'),
    'hekinan': ('へきなんさんぽGO', 'area-hekinan.png', 'carrot'),
    'gamagori': ('がまごおりさんぽGO', 'area-gamagori.png', 'sea'),
    'takahama': ('たかはまさんぽGO', 'area-takahama.png', 'kawara'),
    'kota': ('こうたさんぽGO', 'area-kota.png', 'kaki'),
}


class TitleLogoLocal(unittest.TestCase):
    def test_each_logo_has_its_town_mark_and_color(self):
        colors = set()
        for town, (label, mark, color) in TOWNS.items():
            svg = (ROOT / f'{town}-go' / 'logo-title.svg').read_text(encoding='utf-8')
            self.assertIn(f'aria-label="{label}"', svg, town)
            self.assertIn(mark, svg, town)                      # まちの しるし
            if color:
                self.assertIn(f'かなの 色は {color}', svg, town)  # まちの 色
            colors.add(color)
        self.assertEqual(len(colors), len(TOWNS))               # 7つ とも ちがう 色

    def test_each_page_shows_its_logo_with_a_fresh_url(self):
        for town, (label, _, _) in TOWNS.items():
            html = (ROOT / f'{town}-go.html').read_text(encoding='utf-8')
            # 名前が 同じ まま 中身を 変えたので、古い 絵が 残らない よう ?v= を つける
            m = re.search(rf'<img src="{town}-go/logo-title\.svg\?v=1216" alt="{label}" width="(\d+)" height="(\d+)"', html)
            self.assertIsNotNone(m, town)
            vb = re.search(r'viewBox="0 0 (\d+) (\d+)"', (ROOT / f'{town}-go' / 'logo-title.svg').read_text(encoding='utf-8'))
            w, h = int(m.group(1)), int(m.group(2))
            self.assertAlmostEqual(w / h, int(vb.group(1)) / int(vb.group(2)), delta=0.05, msg=town)   # 縦横の 比が 絵と 同じ

    def test_town_pages_with_logo_hide_the_diamond(self):
        css = (ROOT / 'nishio-go' / 'town.css').read_text(encoding='utf-8')
        self.assertIn('.bar h1.brand:has(img)::before { content:none }', css)
        for town in ('gamagori', 'takahama', 'kota'):
            html = (ROOT / f'{town}-go.html').read_text(encoding='utf-8')
            self.assertIn('nishio-go/town.css', html)
            self.assertIn(f'<h1 class="brand"><img src="{town}-go/logo-title.svg?v=1216"', html)

    def test_shared_nishio_logo_is_unchanged(self):
        # ricepia.jp・OGP・宣伝の 画像は 272×40 の nishio-go/logo.svg を 読む。これは 変えない
        svg = (ROOT / 'nishio-go' / 'logo.svg').read_text(encoding='utf-8')
        self.assertIn('viewBox="0 0 272 40"', svg)
        self.assertNotIn('area-nishio', svg)


if __name__ == '__main__':
    unittest.main()
