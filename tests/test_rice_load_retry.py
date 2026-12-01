# 主人公のお米の絵（art/rice.png）が読み込みに失敗したとき、1回だけ読み直すこと。
# 2026-12-01 店主の実機で、読み込み失敗のまま再試行が無く、その回ずっと主人公が人型の仮の姿になった。
# 修正前は onerror が即 failed を立てるだけなので、このテストは失敗する。
import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent


class TestRiceLoadRetry(unittest.TestCase):
    def check_file(self, rel):
        src = (ROOT / rel).read_text(encoding='utf-8')
        anchor = src.index("img.src = 'nishio-go/art/rice.png';")
        handler = src[max(0, anchor - 700):anchor]
        self.assertIn('img.onerror', handler, f'{rel}: rice.png の onerror が見つからない')
        self.assertIn('retried', handler, f'{rel}: 1回だけ読み直すための印が無い')
        self.assertIn("art/rice.png?retry=1", handler, f'{rel}: 読み直し先（キャッシュ回避つき）が無い')
        self.assertIn('riceSprites.failed = true', handler, f'{rel}: 2回失敗したら前からの絵で進む受け止めが無い')
        # 読み直しは failed を立てるより前に来ること（先に failed を立てると再試行の意味がない）
        self.assertLess(handler.index('retried'), handler.index('riceSprites.failed = true'),
                        f'{rel}: 読み直しが failed より前に無い')

    def test_pixel_js_retries_once(self):
        self.check_file('nishio-go/pixel.js')

    def test_min_pixel_js_retries_once(self):
        self.check_file('nishio-go/min/pixel.js')


if __name__ == '__main__':
    unittest.main()
