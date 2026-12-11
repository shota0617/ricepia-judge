"""写真ドットへの いいね（♡）の受け口と、画面側の配線。"""
import os
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with open(os.path.join(ROOT, "api", "feedback.js"), encoding="utf-8") as f:
    API = f.read()
with open(os.path.join(ROOT, "nishio-go", "dotlike.js"), encoding="utf-8") as f:
    CLIENT = f.read()
with open(os.path.join(ROOT, "nishio-go.html"), encoding="utf-8") as f:
    GAME_HTML = f.read()
with open(os.path.join(ROOT, "nishio-go", "photodots.html"), encoding="utf-8") as f:
    LIST_HTML = f.read()


class TestDotlikeApi(unittest.TestCase):
    def test_only_safe_png_filename_is_stored(self):
        fn = API[API.index("function parseDotlike(b) {"):API.index("const dotlikeIssue")]
        self.assertIn("return { file: b.file };", fn)
        self.assertIn(r"/^[^/\\\u0000-\u001f\u007f]+\.png$/", fn)  # パス区切り・制御文字は受けない
        self.assertIn("module.exports.parseDotlike = parseDotlike;", API)

    def test_rate_limited_and_daily_issue(self):
        self.assertIn("rateOk(ip, Date.now(), 'd', DOTLIKE_PER_IP)", API)
        self.assertIn("labels=dot-likes", API)
        self.assertIn("[ドットいいね] ${d}", API)

    def test_kind_routed_before_general_parse(self):
        self.assertIn("b.kind === 'dotlike'", API)
        self.assertLess(API.index("if (isDotlike) {"), API.index("const f = parse(b);"))


class TestDotlikeClient(unittest.TestCase):
    def test_client_sends_only_filename(self):
        self.assertIn("kind: 'dotlike', file", CLIENT)
        self.assertIn("localStorage", CLIENT)
        self.assertNotIn("localStorage.setItem(KEY, JSON.stringify([...liked]))\n      fetch", CLIENT)

    def test_wired_into_both_surfaces(self):
        # ゲームのドット絵帳（遅延読み込み一覧）と 写真ドット一覧ページの両方で読まれる
        self.assertIn('"photodots", "dotlike"', GAME_HTML)
        self.assertIn('<script defer src="dotlike.js"></script>', LIST_HTML)

    def test_only_photodot_figures_get_buttons(self):
        self.assertIn(r"/photodots\/([^/?#]+)$/", CLIENT)


if __name__ == "__main__":
    unittest.main()
