"""なぞときの 窓の 文字を 削った（運営者の声「文字は削れるだけ削って」2026-12-21）。長い 説明の 文が もどって こない こと。"""
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAZO = (ROOT / "nishio-go" / "nazotoki.js").read_text(encoding="utf-8")


class NazoLessText(unittest.TestCase):
    def test_long_phrases_are_gone(self):
        body = NAZO[NAZO.index("function questHtml"):]
        for gone in ["に 着くと ヒントが 見つかる", "こたえが 書ける</small>", "4つの 文字を ならべかえて、合言葉は？", "なにか なぞが ありそう",
                     "なぞの ヒントを みつけた", "ここで なぞの こたえが 書ける", "なぞの ひとことを みつけた", "もう一度 見て みりん",
                     ">とじる<", ">こたえる<", "<span>🌙 裏の なぞ</span>", "📝 あつめた ひとこと", "出典："]:
            self.assertNotIn(gone, body, gone)

    def test_screen_readers_keep_the_words(self):
        self.assertIn('aria-label="とじる">✕</button>', NAZO)
        self.assertIn('aria-label="こたえる">OK</button>', NAZO)
        self.assertIn('aria-label="合言葉には ${esc(q.rule)}"', NAZO)
        self.assertIn('aria-label="${esc(Z.name)} なぞとき証"', NAZO)

    def test_sources_still_shown(self):
        self.assertIn('<p class="nazo-src">📚 ', NAZO)


if __name__ == "__main__":
    unittest.main()


class NazoNoNamesNoBlanks(unittest.TestCase):
    """運営者の声「安城駅…などの文字は削除」「このハテナのある白いカードのような画面は削除」2026-12-21。"""

    def test_place_names_and_preview_purpose_visible(self):
        self.assertIn("""aria-label="${esc(kind + 'の場所 ' + name + 'を地図で見る')}" """.strip(), NAZO)
        self.assertIn('<b>${esc(name)}</b><small>${esc(kind)}の場所を地図で見る</small>', NAZO)
        self.assertIn('<span class="nazo-lock" data-q="${q.id}">${goBtn(q.from)}</span>', NAZO)
        self.assertIn('<span>🔎 ${esc(Z.name)}のなぞとき ${got.length}/${part1().length}</span>', NAZO)
        self.assertIn('最後に地図で表示：', NAZO)
        self.assertIn("toast(`🔎 ${placeIcon(q.from)}？`);", NAZO)

    def test_no_question_mark_boxes(self):
        self.assertNotIn("got.includes(c) ? esc(c) : '？'", NAZO)
        self.assertIn('if (letters) h += `<div class="nazo-word"', NAZO)
