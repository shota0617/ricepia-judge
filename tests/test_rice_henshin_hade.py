"""派手な 変身（運営者の声 2026-12-21「もうちょっと派手な演出と」「動画で流すのではなく、プレイ中にそういう演出を入れる」「変身の演出はそれで実装して」）。"""
import json, subprocess, unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "nishio-go" / "gotouchi-cards.js"
ADDON = SRC.read_text(encoding="utf-8")


def run(expr):
    code = r"""
global.window = { localStorage: { getItem() { return null; }, setItem() {} }, addEventListener() {} };
global.document = { addEventListener() {}, readyState: 'loading', querySelector() { return null; }, getElementById() { return null; } };
try { require(process.argv[1]); } catch (e) {}
const G = window.nishioGotouchiCards;
console.log(JSON.stringify(%s));
""" % expr
    r = subprocess.run(["node", "-e", code, str(SRC)], capture_output=True, text=True, timeout=60)
    assert r.returncode == 0, r.stderr[-400:]
    return json.loads(r.stdout.strip().splitlines()[-1])


class Hade(unittest.TestCase):
    def test_timeline(self):
        r = run("[G.HADE_MS, G.hadeFx(0, false), G.hadeFx(500, false), G.hadeFx(2199, false), G.hadeFx(2200, false), G.hadeFx(100, true), G.hadeFx(-1, false)]")
        self.assertEqual(r[0], 2200)
        a, m, z = r[1], r[2], r[3]
        self.assertEqual(a['flash'], 1); self.assertEqual(a['rays'], 1); self.assertEqual(a['burst'], 0)
        self.assertEqual(m['flash'], 0); self.assertEqual(m['shake'], 0); self.assertTrue(0 < m['rays'] < 1 and 0 < m['burst'] < 1)
        self.assertTrue(z['rays'] == 0 and z['fade'] < 0.01 and z['spark'] < 0.01, '終わり ぎわ は ほぼ 消えて いる')
        self.assertEqual(r[4:], [None, None, None], '終わったら・動きを へらす 設定・始まる 前 は 出さない')

    def test_pieces_are_stable(self):
        self.assertEqual(run("[G.hadePiece(3), G.hadePiece(3)]")[0], run("G.hadePiece(3)"))

    def test_wired_into_henshin_and_does_not_pause(self):
        j = ADDON.index('    function drawHenshin(P) {')
        d = ADDON[j:ADDON.index('    let shatter = null', j)]
        self.assertIn('drawHade(b, performance.now() - formAt);', d)
        self.assertIn("if (form === 'tanabata') {   // 七夕：画面の 上から 短冊が ふる", d)
        self.assertNotIn('role', d)
        self.assertNotIn('mapCovered', d)


if __name__ == "__main__":
    unittest.main()
