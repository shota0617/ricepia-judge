"""最後の なぞは お米屋さんの 中：お店の版（西尾）だけ、合言葉の あと、お店に 着くと こたえが 書ける。西尾市版・ほかの 町では 出ない。"""
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAZO = (ROOT / "nishio-go" / "nazotoki.js").read_text(encoding="utf-8")
SPOTS = json.loads((ROOT / "nishio-go" / "spots.json").read_text(encoding="utf-8"))["spots"]

PROBE = r"""
const fs = require('fs');
const win = { NSG_EDITION: { id: 'none' } };
new Function('window', fs.readFileSync(process.argv[1], 'utf8'))(win);
console.log(JSON.stringify({ shop: win.NSG_NAZO_SHOP || null, src: Object.keys(win.NSG_NAZO_SRC || {}), towns: win.NSG_NAZO_TOWNS }));
"""


class NazoShopFinal(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        out = subprocess.run(["node", "-e", PROBE, str(ROOT / "nishio-go" / "nazotoki.js")], capture_output=True, text=True, check=True).stdout
        cls.d = json.loads(out)

    def test_answer_place_is_the_shop(self):
        q = self.d["shop"]
        self.assertIsNotNone(q)
        shops = {s["id"] for s in SPOTS if s.get("shop")}
        self.assertTrue(q["to"] and set(q["to"]) <= shops, q["to"])
        self.assertTrue(all(k in self.d["src"] for k in q["src"]))
        self.assertNotIn("from", q)

    def test_not_mixed_into_town_quests(self):
        for z in self.d["towns"].values():
            self.assertFalse(any(x["id"] == self.d["shop"]["id"] for x in z["quests"]))

    def test_only_shop_edition_after_word(self):
        self.assertIn("const shopOn = !!(ED.shops && townId === 'nishio');", NAZO)
        self.assertIn("q.part === 1 || !!S.word && (q.part !== 3 || shopOn)", NAZO)
        self.assertIn("if (S.word && shopOn) h += questHtml(SHOP_Q);", NAZO)

    def test_word_solve_does_not_reopen(self):
        """合言葉を といた とき、窓に 見えて いる 札を 新しい 札として 知らせ直さない（とじた あと 勝手に 開かない）。"""
        i = NAZO.index("if (v === norm(Z.word)) {")
        self.assertIn("markSeen();", NAZO[i:i + 300])


if __name__ == "__main__":
    unittest.main()
