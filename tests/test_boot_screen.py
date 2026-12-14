"""開いてから遊べるまでの間、画面を切り替えない（遅い回線で 8〜14秒 かかるときの見え方）。"""
import json
import pathlib
import subprocess
import re
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]


class TestTractorProgress(unittest.TestCase):
    def setUp(self):
        self.src = (ROOT / 'tractor.html').read_text(encoding='utf8')

    def progress(self, season):
        js = self.src[self.src.index('const LOADP ='):self.src.index('function load(url, key)')]
        script = """
const bar = {style:{}}, window = {}, $ = id => id === 'lwBar' ? bar : null;
const season = process.argv[1], IMPL_ID = 'rotary', IS_HARROW = false;
""" + js + """
const widths = [];
function receive(key, loaded, total) {
    LOADP.on(key, {loaded, total, lengthComputable: total !== undefined});
    widths.push(parseFloat(bar.style.width));
}
receive('t', 400000);
receive('t', 200000, 0);
receive('t', 523000, 523000);
receive('f', LOADP.size.f);
receive('h', LOADP.size.h);
console.log(JSON.stringify({widths, size: LOADP.size}));
"""
        return json.loads(subprocess.check_output(['node', '-e', script, season], text=True))

    def test_bar_moves_without_total(self):
        a, b, c, d, e = self.progress('haru')['widths']
        self.assertGreater(a, 3)
        self.assertEqual(a, b)
        self.assertLess(b, c)
        self.assertLess(c, d)
        self.assertLess(d, e)
        self.assertEqual(e, 97)

    def test_sizes_are_near_the_files(self):
        for season, suffix in [('haru', ''), ('aki', '_aki'), ('shirokaki', '_shirokaki')]:
            with self.subTest(season=season):
                size = self.progress(season)['size']
                for key, file in [('t', 'tractor_yt.glb'), ('f', f'field_tanbo{suffix}.glb')]:
                    real = (ROOT / 'tools/tractor' / file).stat().st_size
                    self.assertLess(abs(size[key] - real) / real, 0.2)


class TestTractorAutoQuiet(unittest.TestCase):
    def test_no_coach_bubble_while_auto(self):
        src = (ROOT / 'tractor.html').read_text(encoding='utf8')
        self.assertIn("function coach(x) { if (autoQuiet) x = '';", src)


class TestNishioCover(unittest.TestCase):
    def setUp(self):
        self.html = (ROOT / 'nishio-go.html').read_text(encoding='utf8')

    def test_cover_opens_on_dom_ready(self):
        head = self.html[self.html.index('<body>'):self.html.index('id="intro"')]
        self.assertIn("c.id = 'bootCover'", head)
        self.assertIn("addEventListener('DOMContentLoaded'", head)

    def test_hidden_shots_do_not_load_during_boot(self):
        css = (ROOT / 'nishio-go/style.css').read_text(encoding='utf8')
        self.assertIn('#bootCover~#intro .intro-shots{display:none}', css)

    def test_cover_comes_from_script_only(self):
        self.assertNotIn('id="bootCover"', self.html)


if __name__ == '__main__':
    unittest.main()
