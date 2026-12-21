"""なぞときの おみやげ図鑑：4町の 合言葉で 町の 名物が 図鑑に 入り、4つ そろうと 完成。文字は 町の 名前だけ。"""
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAZO = (ROOT / "nishio-go" / "nazotoki.js").read_text(encoding="utf-8")

# なぞの 版が ない（none）ときも、町の なぞと 図鑑の 中身は window に 出る
PROBE = r"""
const fs = require('fs');
const win = { NSG_EDITION: { id: 'none' } };
new Function('window', fs.readFileSync(process.argv[1], 'utf8'))(win);
console.log(JSON.stringify({ towns: Object.keys(win.NSG_NAZO_TOWNS || {}), zukan: win.NSG_NAZO_ZUKAN || null, src: Object.keys(win.NSG_NAZO_SRC || {}) }));
"""


class NazoZukan(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        out = subprocess.run(["node", "-e", PROBE, str(ROOT / "nishio-go" / "nazotoki.js")], capture_output=True, text=True, check=True).stdout
        cls.d = json.loads(out)

    def test_same_towns_same_order(self):
        self.assertIsNotNone(self.d["zukan"])
        self.assertEqual([z["town"] for z in self.d["zukan"]], self.d["towns"])
        self.assertEqual(self.d["towns"], ["nishio", "anjo", "okazaki", "hekinan"])

    def test_sources_pages_and_pixels(self):
        for z in self.d["zukan"]:
            self.assertTrue(z["src"] and all(k in self.d["src"] for k in z["src"]), z["town"])
            self.assertTrue((ROOT / z["page"]).exists(), z["page"])
            self.assertEqual(len(z["px"]), 12, z["town"])
            for row in z["px"]:
                self.assertEqual(len(row), 12, z["town"])
                self.assertTrue(all(ch == "." or ch in z["pal"] for ch in row), z["town"])
        self.assertEqual([k for z in self.d["zukan"] for k in z["keys"] if k in ("shop", "city")], ["shop", "city"])

    def test_reads_existing_records_only(self):
        """新しい 記録を 作らず、町ごとの nsg_nazo_<版> の 合言葉だけを 読む。こわれた 記録でも 止まらない。"""
        i = NAZO.index("const zukanHas")
        has = NAZO[i:NAZO.index("\n  });", i)]
        self.assertIn("localStorage.getItem('nsg_nazo_' + k)", has)
        self.assertIn("try {", has)
        self.assertNotIn("setItem", has)

    def test_little_text_and_calm_motion(self):
        """見える 文字は 町の 名前だけ（名物の 名前は 読み上げだけ）。動きを へらす 設定では ぽんと 出さない。景品の 文なし。"""
        i = NAZO.index("function zukanHtml()")
        body = NAZO[i:NAZO.index("\n  }\n", i)]
        self.assertIn("aria-label", body)
        self.assertNotIn("<b>${esc(nm)}</b>", body)   # 2026-12-21 町の 名前も 出さない（読み上げだけ）
        self.assertNotIn("<b>${esc(z.thing)}", body)
        self.assertIn("@media (prefers-reduced-motion:reduce){.nazo-zk.new{animation:none}}", NAZO)
        self.assertIn("h += zukanHtml();", NAZO)
        self.assertNotIn("景品", body)


if __name__ == "__main__":
    unittest.main()


class NazoZukanClassName(unittest.TestCase):
    def test_no_bare_me_class(self):
        """ゲームの style.css の .me（いまいる 所の 青い 丸）と ぶつからない（本番で 西尾・安城の 札に 青い 丸が 出た 2026-12-21）。"""
        self.assertNotIn("' me'", NAZO)
        self.assertNotIn(".nazo-zk.me", NAZO)
        self.assertIn(".nazo-zk.zk-me{", NAZO)
