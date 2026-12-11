# 第2周・共通: カード裏の所在地は版の市名で組み立てる（A2-3）／アルバム詳細の「読む面」（問題1）
# 直す前のファイルでは、他3版の所在地が「愛知県西尾市」になり、readFaceHTML が無いため落ちる。
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ADDON = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')
STYLE = (ROOT / 'nishio-go' / 'style.css').read_text(encoding='utf-8')
STUB = '''
const window = { addEventListener() {}, matchMedia: () => ({ matches: false }), NSG_EDITION: %s }, document = { readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, getElementById: () => null, querySelector: () => null };
const localStorage = { getItem: () => null, setItem() {} }, requestAnimationFrame = () => 0, fetch = () => new Promise(() => {});
'''


def node_run(code):
    import os, tempfile
    fd, tmp = tempfile.mkstemp(suffix='.js')
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as fh:
            fh.write(code)
        return subprocess.run(['node', tmp], capture_output=True, text=True, check=True)
    finally:
        os.unlink(tmp)


def run(expr, ed='undefined'):
    code = (STUB % ed) + ADDON + '\nconst G = window.nishioGotouchiCards;\nconsole.log(JSON.stringify(%s));' % expr
    return json.loads(node_run(code).stdout)


CARD = "{ name: 'テスト名所', theme: 'castle', caption: 'ひとこと文', subject: 'まめちしき文', desc: 'みどころ文' }"


def city_of(ed):
    rows = run('G.cardBackFields(%s, 0)' % CARD, ed)
    return dict(rows)['所在地']


class CardCity(unittest.TestCase):
    def test_nishio_unchanged_byte_for_byte(self):
        self.assertEqual(city_of('undefined'), '愛知県西尾市', '西尾版は従来どおり')
        rows = run("G.cardBackFields({ name: '米津', theme: 'castle', caption: '', subject: '', area: '米津町' }, 0)")
        self.assertEqual(dict(rows)['所在地'], '愛知県西尾市（米津町）', 'area 付きも従来どおり')

    def test_other_cities_use_their_own_name(self):
        self.assertEqual(city_of('{ id: "anjo" }'), '愛知県安城市')
        self.assertEqual(city_of('{ id: "hekinan" }'), '愛知県碧南市')
        self.assertEqual(city_of('{ id: "okazaki" }'), '愛知県岡崎市')


class ReadFace(unittest.TestCase):
    def test_read_face_uses_existing_text(self):
        html = run('G.readFaceHTML(%s)' % CARD)
        self.assertIn('gd-read', html)
        self.assertIn('テスト名所', html)
        self.assertIn('みどころ文', html, 'desc を優先する')
        self.assertNotIn('ひとこと文', html, 'desc があるときは caption でなく desc')
        self.assertIn('まめちしき文', html, 'subject も出す')

    def test_read_face_falls_back_to_caption(self):
        html = run("G.readFaceHTML({ name: 'x', theme: 'castle', caption: 'キャプション文', subject: '' })")
        self.assertIn('キャプション文', html)

    def test_read_face_empty_when_no_text(self):
        self.assertEqual(run("G.readFaceHTML({ name: 'x', theme: 'castle', caption: '', subject: '' })"), '')

    def test_read_face_only_on_back_of_collected_card(self):
        self.assertIn('${has && detailBack ? readFaceHTML(c) : \'\'}', ADDON,
                      '詳細描画では裏向き＋収集済みのときだけ出す')

    def test_read_face_is_15px(self):
        self.assertIn('#gcDex .gd-read{', ADDON)
        rule = ADDON.split('#gcDex .gd-read{', 1)[1].split('}', 1)[0]
        self.assertIn('font-size:15px', rule)
        self.assertIn('line-height:1.75', rule)

    def test_machinote_list_is_15px(self):
        self.assertIn('#factList li .main small{color:var(--ink);font-size:15px;line-height:1.7}', STYLE,
                      'まちメモ一覧は13px→15px')


if __name__ == '__main__':
    unittest.main()
