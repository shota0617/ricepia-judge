# 安城・碧南・岡崎の 版 でも ご当地カードを あつめる（店主 2026-12-08「安城・岡崎・碧南 なども 名所カードを 充実させる」）
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ADDON = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')
EDP = (ROOT / 'nishio-go' / 'edition-photodots.js').read_text(encoding='utf-8')
STUB = '''
const window = { addEventListener() {}, matchMedia: () => ({ matches: false }), NSG_EDITION: %s }, document = { readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, getElementById: () => null, querySelector: () => null };
const localStorage = { getItem: () => null, setItem() {} }, requestAnimationFrame = () => 0, fetch = () => new Promise(() => {});
'''
IDS = ['anjo', 'hekinan', 'okazaki']


def node_run(code):
    # gotouchi-cards.js が 大きく なり、node -e の 引数の 上限（128KB）に 当たる ことが ある ので、ファイルに 書いて 読ませる（中身と 確かめる ことは 同じ）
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


class EditionCards(unittest.TestCase):
    def test_edition_settings(self):
        r = run('[G.editionOf(""), G.editionOf("anjo"), G.editionOf("okazaki"), G.editionOf("__proto__"), G.editionOf("shop"), G.edition]')
        self.assertEqual(r[0]['dir'], 'nishio-go/'); self.assertEqual(r[0]['key'], 'nsg_gotouchi', '西尾は これまでどおり')
        self.assertEqual(r[1], {'id': 'anjo', 'dir': 'anjo-go/', 'key': 'anjo-go:nsg_gotouchi', 'app': 'あんじょうさんぽGO', 'city': '安城', 'url': 'https://go.ricepia.jp/anjo-go.html', 'credit': 'anjo-go/photodots.html'})
        self.assertEqual(r[2]['key'], 'okazaki-go:nsg_gotouchi', '版 ごとに 別の 記録')
        self.assertEqual(r[3], r[0]); self.assertEqual(r[4], r[0], '知らない 名前は 西尾の あつかい'); self.assertEqual(r[5], '')

    def test_city_name_is_not_a_castle_in_anjo(self):
        r = run('[G.edition, G.themeOf("安城駅", ""), G.themeOf("安祥城址", ""), G.certView(5, [], []).text]', '{ id: "anjo" }')
        self.assertEqual(r[0], 'anjo'); self.assertEqual(r[1], 'station', '安城駅 は 駅'); self.assertEqual(r[2], 'castle')
        self.assertIn('あんじょうさんぽGO', r[3]); self.assertIn('安城の 名所', r[3])
        self.assertEqual(run('G.themeOf("安城駅", "")'), 'castle', '西尾の カードの 区分と 番号は 変えない')

    def test_every_registered_photo_and_page(self):
        for i in IDS:
            html = (ROOT / (i + '-go.html')).read_text(encoding='utf-8')
            a, b = html.index(i + '-go/photodots.js'), html.index('nishio-go/gotouchi-cards.js')
            self.assertLess(a, b, i + '：写真ドットの あとに 読む')
            self.assertLess(html.index('nishio-go/edition-photodots.js'), a)
            data = json.loads((ROOT / (i + '-go') / 'photodots.json').read_text(encoding='utf-8'))
            self.assertGreaterEqual(len(data), 200, i)
            for it in data:
                self.assertTrue((ROOT / (i + '-go') / 'photodots' / it['file']).is_file(), it['file'])

    def test_all_option_keeps_map_photos_as_before(self):
        self.assertIn("if (options.all === true) return [...groups.values()].flat().map(g => ({ file: g.file, lat: g.lat, lng: g.lng, name: g.name, dx: 0, dy: 0 }));", EDP)
        self.assertIn("pins.push({ file, lat, lng, dx: (index % 2) * 3.0, dy: -Math.floor(index / 2) * 3.2 });", EDP, '地図に 出す 写真は 変えない')
        self.assertIn("window.nsgEditionPhotoDots.config = { id, directory, citySuffix };", EDP)

    def test_images_and_storage_in_editions(self):
        self.assertIn("const edImg = html => (ED.id ? String(html).replace(", ADDON)
        self.assertIn("    return edImg(`<div class=\"gc-card${kiraClass(c)}\">", ADDON)
        self.assertIn("    doneEl.innerHTML = edImg(`<div class=\"gn-head\">", ADDON)
        self.assertIn("JSON.parse(LS.getItem(KEY) || '{}')", ADDON); self.assertIn("LS.setItem(KEY, JSON.stringify(", ADDON)
        self.assertIn("if (ED.id && !document.getElementById('cardsOpen')) {", ADDON, '版には アルバムの ボタンを 足す')


if __name__ == '__main__':
    unittest.main()


def test_city_forms_and_city_sound():
    """店主 2026-12-08「ゆかりのあるBGMとゆかりのある変身も追加」：まちの 版 だけの 変身（絵 6つ）と、曲に 重ねる まちの 音。"""
    import json, subprocess
    from PIL import Image
    root = Path(__file__).resolve().parents[1]
    src = (root / "nishio-go/gotouchi-cards.js").read_text()
    js = """
const window = { addEventListener() {}, matchMedia: () => ({ matches: false }) }, document = { readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, getElementById: () => null, querySelector: () => null };
const localStorage = { getItem: () => null, setItem() {} }, requestAnimationFrame = () => 0, fetch = () => new Promise(() => {});
""" + src + """
const G = window.nishioGotouchiCards, f = (n, t, e) => G.henshinOf({ name: n, theme: t }, e);
console.log(JSON.stringify([G.HENSHIN_CITY, f('八丁味噌の蔵（カクキュー）', 'food', 'okazaki'), f('藤川宿', 'machi', 'okazaki'), f('安城駅', 'station', 'anjo'), f('三河安城駅', 'station', 'anjo'),
  f('デンパーク', 'machi', 'anjo'), f('碧南海浜水族館・碧南市青少年海の科学館', 'sea', 'hekinan'), f('九重味淋', 'shop', 'hekinan'), f('八丁味噌の蔵', 'food', ''), f('岡崎城', 'castle', 'okazaki'), G.FORMS.length]));
"""
    # gotouchi-cards.js が 大きく なり、node -e の 引数の 上限（128KB）に 当たる ように なった ので、ファイルに 書いて 読ませる（中身と 確かめる ことは 同じ）
    import tempfile, os
    fd, tmp = tempfile.mkstemp(suffix=".js")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            fh.write(js)
        r = json.loads(subprocess.run(["node", tmp], capture_output=True, text=True, check=True).stdout)
    finally:
        os.unlink(tmp)
    assert r == [["miso", "kasa", "tanabata", "fusha", "sakana", "mirin"], "miso", "kasa", "tanabata", "station", "fusha", "sakana", "mirin", "food", "castle", 14]
    im = Image.open(root / "nishio-go/rice-henshin-city.png").convert("RGBA")
    assert im.size == (32 * 6, 24)
    for i in range(6):
        assert sum(1 for v in im.crop((i * 32, 0, i * 32 + 32, 24)).getchannel("A").tobytes() if v) > 60
    m = (root / "nishio-go/edition-matsuri.js").read_text()
    for e, k in [("anjo", "hoshi"), ("hekinan", "nami"), ("okazaki", "hanabi")]:
        assert "iro: { kind: '%s'" % k in (root / (e + "-go/matsuri.js")).read_text()
        assert "event.voice === '%s'" % k in m
    assert "out.push({ voice: tune.iro.kind, fest: false })" in m


def test_got_card_dot_art_leaves_the_map():
    """店主 2026-12-08「カードをゲットしたら、ドット絵は消える」：取った ファイルは 写真を かく 側が とばす（西尾・まちの 版）。"""
    root = Path(__file__).resolve().parents[1]
    assert "window.nsgCardGot = file => gotSet.has(file);" in (root / "nishio-go/gotouchi-cards.js").read_text()
    for f, line in [("nishio-go/photodots.js", "if (window.nsgCardGot && window.nsgCardGot(p.file)) continue;"), ("nishio-go/edition-photodots.js", "if (window.nsgCardGot && window.nsgCardGot(pin.file)) continue;")]:
        src = (root / f).read_text()
        assert line in src and src.index(line) < src.index("nearestPin(ready"), f


def test_edition_premium_pictures_exist_and_fall_back():
    """店主 2026-12-08「岡崎、安城、碧南にもプレミアムの絵を追加して」：表に ある 絵は ファイルが あり、読めない ときは ドット絵に もどる。"""
    import re
    root = Path(__file__).resolve().parents[1]
    src = (root / "nishio-go/gotouchi-cards.js").read_text()
    block = src[src.index("const PREMIUM_ED = {"):src.index("const premiumOf")]
    found = 0
    for ed in ("okazaki", "anjo", "hekinan"):
        row = re.search(ed + r": \{([^}]*)\}", block).group(1)
        if ed == "hekinan":   # 運営者 2026-12-08「もっと有名なところをリッチカードを追加」
            assert len(re.findall(r"'([^']+)': 1", row)) >= 4
        names = {p["file"] for p in __import__("json").loads((root / f"{ed}-go/photodots.json").read_text())}
        for f in re.findall(r"'([^']+)': 1", row):
            found += 1
            assert f in names, f
            jpg = root / f"{ed}-go/premium" / (re.sub(r"[^A-Za-z0-9]+", "_", re.sub(r"\.[^.]+$", "", f)) + ".jpg")
            assert jpg.is_file() and jpg.stat().st_size < 400_000, jpg
    assert found >= 2
    assert "const premiumOf = c => !!(c && (ED.id ? PREMIUM_ED[ED.id] || {} : PREMIUM)[c.file]);" in src
    assert "onerror=\"this.onerror=null;this.src='${esc(ED.dir)}photodots/${esc(encodeURIComponent(c.file))}'\"" in src
