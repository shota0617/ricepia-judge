# プレミアム：一部の 名所の カードは 実写を 整えた 絵で 見せる（店主 2026-12-08「カードこの感じで作成配置」）
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ADDON = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')


def premium_files():
    m = re.search(r'const PREMIUM = \{([^}]*)\};', ADDON)
    assert m, 'PREMIUM の 表が ある'
    return re.findall(r"'([^']+)': 1", m.group(1))


class Premium(unittest.TestCase):
    def test_every_premium_file_has_an_image(self):
        files = premium_files()
        self.assertEqual(len(files), 49)   # 37 → 49：第1バッチの 実写補正版を 組み込み（米津駅・こどもの国駅・苅宿の大仏・一色大提灯・鳥羽の火祭り・ヴェルサウォーク西尾・うなみ・西尾市立図書館・平原の滝・正法寺古墳・佐久島しおさい学校・井桁屋ポストの 12枚）／ 26 → 37：同じ 声の 2回め（筒島弁財天・沖島 ほか 11枚）／ 16 → 26：店主 2026-12-10「リッチカードを どんどん 追加して。」（岩瀬文庫 旧書庫 ほか 10枚）／ 13 → 16：店主 2026-12-10「西尾の リッチカードを ふやして。」（鍮石門・華蔵寺・丑寅櫓）／ 7 → 9：運営者 2026-12-09「4地域の、おなじみの場所をリッチカードで追加」（西尾駅・稲荷山茶園公園）／ 9 → 11：第2バッチ（金蓮寺弥陀堂・幡頭神社）／ 11 → 13：店主 2026-12-09「西尾の リッチカードを ふやして。」（一色さかな広場・こどもの国の 蒸気機関車）
        for f in files:
            base = re.sub(r'\.[^.]+$', '', f)
            safe = re.sub(r'[^A-Za-z0-9]+', '_', base)
            p = ROOT / 'nishio-go' / 'premium' / f'{safe}.jpg'
            self.assertTrue(p.is_file(), f'絵が ある: {p.name}')
            self.assertLess(p.stat().st_size, 400_000, '重すぎない')

    def test_only_in_photo_html_and_not_locked(self):
        i = ADDON.index('function cardFrontHTML(')
        body = ADDON[i:ADDON.index('\n  }\n', i)]
        locked = body[:body.index('const furi')]
        self.assertNotIn('prem', locked, 'まだの カード（？？？）には 付けない')
        self.assertIn('${photoHTML(c)}', body)
        j = ADDON.index('function photoHTML(')
        pbody = ADDON[j:ADDON.index('\n  }\n', j)]
        self.assertIn("if (!premiumOf(c)) return", pbody, 'プレミアムで ない カードは いままで どおり')
        self.assertIn('photodots-s/', pbody, '読めない ときは ドット絵に もどる')
        self.assertIn('gc-prem-tag', pbody)

    def test_premium_photo_is_not_pixelated(self):
        m = re.search(r'\.gc-card \.gc-photo\.gc-prem img\{([^}]*)\}', ADDON)
        self.assertTrue(m)
        self.assertIn('image-rendering:auto', m.group(1), '実写の 絵に ドットの ぎざぎざは 付けない')
        tag = re.search(r'\.gc-card \.gc-photo \.gc-prem-tag\{([^}]*)\}', ADDON)
        self.assertTrue(tag)
        self.assertIn('pointer-events:none', tag.group(1), '印は さわれない（押す 所を 変えない）')


if __name__ == '__main__':
    unittest.main()
