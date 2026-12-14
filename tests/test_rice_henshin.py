# お米の 変身（店主 2026-12-08「ご当地カードを ゲットすると、それに 応じて 米粒が 変身する…画像を 作成し 実装する」）
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ADDON = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')
STUB = '''
const window = { addEventListener() {}, matchMedia: () => ({ matches: false }) }, document = { readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, getElementById: () => null, querySelector: () => null };
const localStorage = { getItem: () => null, setItem() {} }, requestAnimationFrame = () => 0, fetch = () => new Promise(() => {});
'''


def run(expr):
    code = STUB + ADDON + '\nconst G = window.nishioGotouchiCards;\nconsole.log(JSON.stringify(%s));' % expr
    return json.loads(subprocess.run(['node', '-'], input=code, capture_output=True, text=True, check=True).stdout)


class RiceHenshin(unittest.TestCase):
    def test_one_form_per_theme_and_picture_matches(self):
        r = run('[G.HENSHIN, G.THEMES.map(t => t.key), G.henshinOf({ theme: "station" }), G.henshinOf({ theme: "x" }), G.henshinOf(null)]')
        self.assertEqual(sorted(r[0]), sorted(r[1]), '区分 ごとに 1つ')
        self.assertEqual(r[2:], ['station', '', ''])
        im = Image.open(ROOT / 'nishio-go' / 'rice-henshin.png').convert('RGBA')
        self.assertEqual(im.size, (32 * len(r[0]), 24))
        for i in range(len(r[0])):   # どの こま にも 絵が ある・こまの はしに はみ出さない
            cell = im.crop((i * 32, 0, i * 32 + 32, 24)); a = cell.getchannel('A')
            self.assertGreater(sum(1 for v in a.getdata() if v), 60, r[0][i])
            self.assertEqual(max(a.crop((0, 0, 1, 24)).getdata()), 0, r[0][i])

    def test_sits_on_the_head_and_follows_the_rice(self):
        r = run('[G.henshinBox([100, 200, 160, 270], 0), G.henshinBox([100, 200, 160, 270], 6), G.henshinBox(null, 0), G.henshinBox([5, 5, 5, 9], 0)]')
        x, y, w, h = r[0]
        self.assertAlmostEqual(x + w / 2, 130); self.assertAlmostEqual(w, 72); self.assertAlmostEqual(h, 54)
        self.assertAlmostEqual(y + h, 221, msg='下の はしは お米の 上から 3わり')
        self.assertAlmostEqual(r[1][1], y - 6, msg='タップで のびた 分 上がる')
        self.assertEqual(r[2:], [None, None])

    def test_change_effect_ends_and_reduced_motion_has_none(self):
        r = run('[G.HENSHIN_MS, G.henshinFx(0, false), G.henshinFx(350, false), G.henshinFx(700, false), G.henshinFx(100, true), G.henshinFx(-1, false)]')
        # 店主 2026-12-08「米粒の変身をインパクトあるものに」で 書きかえた（前は 0.7秒・1.6倍）：1.2秒・2.6倍から 落ちて はずむ・光の 玉・すじ・輪 2つ
        r[3] = run('G.henshinFx(1200, false)')
        self.assertEqual(r[0], 1200)
        self.assertEqual(r[1]['scale'], 2.6); self.assertEqual(r[1]['drop'], 1); self.assertEqual(r[1]['flash'], 1)
        self.assertTrue(1 < r[2]['scale'] < 2.6 and 0 < r[2]['alpha'] < 1 and 0 < r[2]['drop'] < 1)
        late = run('G.henshinFx(1000, false)')
        self.assertTrue(abs(late['scale'] - 1) < 0.05 and late['drop'] == 0 and late['flash'] == 0 and late['rays'] == 0, '終わり ぎわ は ふつうの 大きさ')
        self.assertEqual(r[3:], [None, None, None])

    def test_wiring_overlay_only_and_saved(self):
        i = ADDON.index('    function collect(P, take, gift) {')   # はじめての 1枚（運営者 2026-12-08）で 引数が 1つ ふえた。たしかめる 中身は 同じ
        body = ADDON[i:ADDON.index('saveState();', i)]
        self.assertIn('const nf = henshinOf(hits[0][1]);', body)
        # 店主 2026-12-08「変身はカードをゲットするたびに変わる」で 書きかえた（前は 区分が 変わった とき だけ）
        self.assertIn('form = henshinNext(nf, form); formAt = at; henshinSound();', body)
        r = run("[G.henshinNext('sea', 'castle'), G.henshinNext('castle', 'castle'), G.henshinNext('', 'machi'), G.henshinNext('miso', 'miso'), G.henshinNext('', '')]")
        self.assertEqual(r, ['sea', 'matcha', 'castle', 'castle', 'castle'])
        for cur in ['castle', 'matcha', 'sea', 'jinja', 'station', 'shop', 'food', 'machi', 'miso', '']:
            for nf in ['castle', 'machi', 'miso', '']:
                self.assertNotEqual(run("G.henshinNext('%s', '%s')" % (nf, cur)), cur, 'かならず 変わる')
        self.assertIn("form: FORMS.includes(v.form) ? v.form : ''", ADDON, '保存が こわれて いても 止まらない')
        self.assertIn("form ? { form } : {}", ADDON)
        j = ADDON.index('    function drawHenshin(P) {')
        d = ADDON[j:ADDON.index('    let spot = null', j)]
        self.assertNotIn('fillText', d); self.assertNotIn('addEventListener', d); self.assertNotIn('createElement', d)
        self.assertIn('        drawHenshin(P);\n        drawSpot(P, T, kx, ky, r);', ADDON)
        # 取った ドット絵が くだけて 消える（店主 2026-12-08）：0.7秒・16 かけら・動きを へらす 設定 では 出さない・遊びを 止めない（絵 だけ）
        r = run('[G.SHATTER_N, G.SHATTER_MS, G.shatterPiece(0, 0, false), G.shatterPiece(15, 350, false), G.shatterPiece(0, 700, false), G.shatterPiece(0, 100, true), G.shatterPiece(16, 100, false)]')
        self.assertEqual(r[:2], [4, 700]); self.assertEqual(r[2]['alpha'], 1); self.assertEqual([r[2]['dx'], r[2]['dy']], [0, 0])
        self.assertTrue(r[3]['dx'] > 0 and 0 < r[3]['alpha'] < 1 and r[3]['scale'] < 1); self.assertEqual(r[4:], [None, None, None])
        k = ADDON.index('    function drawShatter(P, T, kx, ky, r) {'); sd = ADDON[k:ADDON.index('    let spot = null', k)]
        self.assertNotIn('addEventListener', sd); self.assertNotIn('createElement', sd)

    def test_picture_is_reproducible(self):
        # 圧縮ライブラリによる差を除き、透過を含む全画素と再生成の再現性を検査する。
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            (folder / 'tools').mkdir()
            (folder / 'nishio-go').mkdir()
            script = folder / 'tools/make-rice-henshin.py'
            shutil.copyfile(ROOT / 'tools/make-rice-henshin.py', script)
            first = {}
            for run in range(2):
                subprocess.run([sys.executable, str(script)], check=True, capture_output=True)
                for filename in ('rice-henshin.png', 'rice-henshin-city.png'):
                    path = Path('nishio-go') / filename
                    output = folder / path
                    with Image.open(ROOT / path) as expected, Image.open(output) as actual:
                        self.assertEqual(actual.size, expected.size)
                        self.assertEqual(actual.convert('RGBA').tobytes(), expected.convert('RGBA').tobytes())
                    data = output.read_bytes()
                    if run == 0:
                        first[path] = data
                    else:
                        self.assertEqual(data, first[path])


if __name__ == '__main__':
    unittest.main()
