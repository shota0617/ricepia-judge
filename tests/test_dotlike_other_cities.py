# -*- coding: utf-8 -*-
"""岡崎・安城・碧南の写真ドット一覧にも ♡いいねボタン（dotlike）が付いていること。

西尾（nishio-go）には PR #1274 で入ったが、他3市の一覧ページには
dotlike.js の読み込みが無く、ボタンが出なかった。
"""
import os
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

CITIES = {
    "okazaki-go": "okzDotLikes",
    "anjo-go": "anjDotLikes",
    "hekinan-go": "hekDotLikes",
}


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


class TestDotlikeOtherCities(unittest.TestCase):
    def test_each_city_loads_dotlike_on_photodots_page(self):
        for city in CITIES:
            html = read(city, "photodots.html")
            self.assertIn('<script defer src="dotlike.js"></script>', html,
                          f"{city}/photodots.html が dotlike.js を読み込んでいない")

    def test_each_city_has_dotlike_js_posting_dotlike(self):
        for city in CITIES:
            js = read(city, "dotlike.js")
            self.assertIn("kind: 'dotlike', file", js,
                          f"{city}/dotlike.js が dotlike を送っていない")

    def test_each_city_uses_its_own_storage_key(self):
        for city, key in CITIES.items():
            js = read(city, "dotlike.js")
            self.assertIn(f"const KEY = '{key}';", js,
                          f"{city}/dotlike.js の保存キーが市別になっていない")
            self.assertNotIn("nsgDotLikes", js,
                             f"{city}/dotlike.js に西尾の保存キーが残っている")


if __name__ == "__main__":
    unittest.main()
