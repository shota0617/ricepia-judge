"""Phase 5 Round 9：差分の 禁則。デバッグ出力・外への 通信・nsg_state の 書きこみを 見ない。"""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
AI = sorted((ROOT / "nishio-go").glob("ai-*.js"))
BANNED = ["最安", "No.1", "日本一", "最大級", "唯一", "有数", "任天堂", "カービィ", "Kirby", "Nintendo"]


class AiQaRound9Tests(unittest.TestCase):
    def test_ai_files_stay_inside_the_rules(self):
        self.assertGreaterEqual(len(AI), 11)
        html = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
        for path in AI:
            src = path.read_text(encoding="utf-8")
            self.assertNotIn("console.log", src, path.name)
            self.assertNotIn("console.debug", src, path.name)
            self.assertNotIn("debugger", src, path.name)
            self.assertNotIn("innerHTML", src, path.name)
            self.assertNotIn("fetch(", src, path.name)
            self.assertNotIn("XMLHttpRequest", src, path.name)
            self.assertNotIn("https://", src, path.name)
            self.assertNotIn("http://", src, path.name)
            self.assertNotIn("setItem('nsg_state'", src, path.name)
            self.assertNotIn('setItem("nsg_state"', src, path.name)
            for word in BANNED:
                self.assertNotIn(word, src, path.name + " " + word)
        self.assertIn('"ai-shiori"', html)
        self.assertNotIn("いちばん", html[html.find("var files ="):html.find("function warm")])
        names = re.findall(r'"([\w-]+)"', re.search(r"var files = \[([^\]]*)\]", html).group(1))
        self.assertEqual(names[-1], "ai-shiori")
        self.assertEqual(names.count("ai-shiori"), 1)
