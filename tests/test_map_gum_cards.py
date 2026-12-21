"""地図の カードを ガムの おまけカード風に（運営者の声 2026-12-21「緑の枠をやめて、ガムカードのように文字を小さく入れる」
「画像を写真を大きくして、数が多すぎるので、カードの数は減らす」「文字は読み取れる大きさで」「1画面にカードは3枚くらいまで」
「ゲームのカードの大きさを画面の4分の1ぐらいの大きさに変更」）。"""
import json, subprocess, unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CARDS = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
JS = r"""
global.window = { localStorage: { getItem() { return null; }, setItem() {} }, addEventListener() {} };
global.document = { addEventListener() {}, readyState: 'loading', querySelector() { return null; }, getElementById() { return null; } };
try { require(process.argv[1]); } catch (e) {}
const G = window.nishioGotouchiCards;
const items = []; for (let i = 0; i < 12; i++) items.push({ d2: i * i, file: 'f' + i, cx: 30 + (i % 4) * 110, cy: 220 + Math.floor(i / 4) * 230 });
const out = G.richMarkPlan(items, { w: 390, h: 700, gum: true });
console.log(JSON.stringify({ n: out.length, w: out.map(p => Math.round(p.w)), N: G.RICH_MARK_GUM_N }));
"""


class MapGumCards(unittest.TestCase):
    def test_at_most_three_quarter_screen_cards(self):
        r = subprocess.run(["node", "-e", JS, str(ROOT / "nishio-go" / "gotouchi-cards.js")], capture_output=True, text=True, timeout=60)
        o = json.loads(r.stdout.strip().splitlines()[-1])
        self.assertEqual(o["N"], 3)
        self.assertTrue(1 <= o["n"] <= 3, o)
        quarter = (390 * 700 * 0.25 / 1.42) ** 0.5
        self.assertAlmostEqual(o["w"][0], round(min(390 * 0.5, quarter)), delta=1)

    def test_map_uses_gum_look_with_readable_name(self):
        self.assertIn("avoid, plain: plainMarks, gum: true });", CARDS)
        self.assertIn("el.classList.add('gc-gum');", CARDS)
        self.assertIn(".gc-mm.gc-gum .gr-card,#gcSpot .gc-mm .gr-card{", CARDS)
        i = CARDS.index(".gc-mm.gc-gum .gr-card,#gcSpot")
        css = CARDS[i:CARDS.index("#gcDex", i)]
        self.assertNotIn("var(--gr)", css)   # 緑の 枠 なし
        self.assertIn("font-size:min(24px,", css)   # 名前は 読める 大きさ


if __name__ == "__main__":
    unittest.main()
