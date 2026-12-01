# 市民の声（Instagram収集）で優先指定した場所の写真ドット登録・配置の確認。
# 対象: 三河工芸ガラス美術館（新規）・愛知こどもの国（追加）・三河鳥羽駅（追加）
import json
import os
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

EXPECTED = {
    "Mikawakougei-glass-art-museum_dot.png": [34.853231, 137.024261],
    "Nishio_20221103145930_52653164376__dot.png": [34.788807, 137.155816],
    "Nishio_20221103153443_52653598990__dot.png": [34.788807, 137.155816],
    "Mini-Car-Aichi-Kodomo-no-kuni-001_dot.png": [34.788807, 137.155816],
    "Nishio_20221103143108_52652672607__dot.png": [34.788807, 137.155816],
    "MT-Mikawa_Toba_Station-Platform_2_dot.png": [34.793347, 137.105182],
}


class TestCitizenVoiceDots(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with open(os.path.join(ROOT, "nishio-go", "photodots.json"), encoding="utf-8") as fh:
            cls.photos = {p["file"]: p for p in json.load(fh)}
        with open(os.path.join(ROOT, "tests", "nishio_photodot_pins.json"), encoding="utf-8") as fh:
            cls.pins = json.load(fh)
        with open(os.path.join(ROOT, "nishio-go", "photodots.html"), encoding="utf-8") as fh:
            cls.html = fh.read()

    def test_files_exist(self):
        for name in EXPECTED:
            path = os.path.join(ROOT, "nishio-go", "photodots", name)
            self.assertTrue(os.path.isfile(path), name)
            self.assertGreater(os.path.getsize(path), 1000, name)

    def test_entries_have_credit(self):
        for name in EXPECTED:
            self.assertIn(name, self.photos)
            entry = self.photos[name]
            for key in ("name", "license", "artist", "source"):
                self.assertTrue(entry.get(key), f"{name}: {key}")

    def test_pins(self):
        for name, pin in EXPECTED.items():
            self.assertEqual(self.pins.get(name), pin, name)

    def test_html_lists_them(self):
        for name in EXPECTED:
            self.assertIn(f"photodots/{name}", self.html, name)


if __name__ == "__main__":
    unittest.main()
