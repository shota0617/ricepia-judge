"""岡崎の 写真ドット：地図と カードは 小さい 絵（okazaki-go/photodots-s）を 先に 読む。実プレイ検証 #061。

もとの 絵は 302枚で 93MB（1枚 平均 250KB・長い 辺 1000〜1700px。PNG は 1枚 2.3MB）。安城・碧南は 128px・1枚 23KB。
小さい 絵は 長い 辺 480px の WebP（302枚で 14MB・1枚 平均 46KB）。読めない ときは もとの 絵に もどる。
"""
import json
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
ED = ROOT / "okazaki-go"

JS = r"""
const fs = require('fs'), vm = require('vm');
const read = f => fs.readFileSync(f, 'utf8');
function load(file, extra = {}) {
  const win = { ...extra };
  const ctx = vm.createContext({ window: win, document: { getElementById: () => null, createElement: () => ({}) }, console, Date, Math, Map, Set, JSON, fetch: undefined, Image: function () {} });
  try { vm.runInContext(read(file), ctx); } catch (e) { if (!Object.keys(win).length) throw e; }
  return win;
}
const shared = load('nishio-go/edition-photodots.js').nsgEditionPhotoDots;
const out = { small: shared.smallURL('okazaki-go/', 'Keep_tower_of_Okazaki_Castle_dot.png'), dotted: shared.smallURL('okazaki-go/', 'a.b.c_dot.webp'),
  odd: shared.smallURL('okazaki-go/', 'Anjō 駅.png'), full: shared.fileURL('okazaki-go/', 'x_dot.png'), cfg: {} };
for (const id of ['okazaki', 'anjo', 'hekinan']) { let c = null; load(id + '-go/photodots.js', { NSG_EDITION: { id }, nsgEditionPhotoDots: { start: x => { c = x; } } }); out.cfg[id] = c && c.small === true; }
// カードの 絵の 入れかえ（gotouchi-cards.js の edSmall・edImg を そのまま 動かす）
const src = read('nishio-go/gotouchi-cards.js');
const a = src.indexOf('  const edSmall = () =>'), b = src.indexOf('\n', src.indexOf(": html);", a));
const html = `<img alt="" src="nishio-go/photodots-s/x_dot.webp" onerror="this.onerror=null;this.src='nishio-go/photodots/x_dot.png'"/>`;
const run = (id, small) => vm.runInNewContext(src.slice(a, b) + '\nedImg(html)', { ED: id ? { id, dir: id + '-go/' } : { id: '', dir: 'nishio-go/' }, html, window: { nsgEditionPhotoDots: { small } } });
out.img = { okazaki: run('okazaki', true), anjo: run('anjo', false), nishio: run('', false) };
console.log(JSON.stringify(out));
"""


@pytest.fixture(scope="module")
def out():
    return json.loads(subprocess.run(["node", "-e", JS], cwd=ROOT, capture_output=True, text=True, check=True).stdout)


def test_only_okazaki_asks_for_small_pictures(out):
    assert out["cfg"] == {"okazaki": True, "anjo": False, "hekinan": False}
    assert out["small"] == "okazaki-go/photodots-s/Keep_tower_of_Okazaki_Castle_dot.webp"
    assert out["dotted"] == "okazaki-go/photodots-s/a.b.c_dot.webp"
    assert out["odd"] == "okazaki-go/photodots-s/Anj%C5%8D%20%E9%A7%85.webp"
    assert out["full"] == "okazaki-go/photodots/x_dot.png"


def test_cards_read_small_first_and_fall_back_to_original(out):
    assert out["img"]["okazaki"] == ("<img alt=\"\" src=\"okazaki-go/photodots-s/x_dot.webp\" "
                                     "onerror=\"this.onerror=null;this.src='okazaki-go/photodots/x_dot.png'\"/>")
    # 小さい 絵の 無い 版は 前と 同じ（もとの 絵）。西尾は さわらない
    assert out["img"]["anjo"] == '<img alt="" src="anjo-go/photodots/x_dot.png"/>'
    assert "nishio-go/photodots-s/x_dot.webp" in out["img"]["nishio"]


def test_map_reads_small_first_and_falls_back():
    s = (ROOT / "nishio-go/edition-photodots.js").read_text(encoding="utf-8")
    line = next(l for l in s.splitlines() if "img.src = smallURL(directory, pin.file)" in l)
    assert line.strip().startswith("if (small)") and "img.onerror = () => { img.onerror = null; img.src = full; }" in line
    assert line.index("img.onerror") < line.index("img.src = smallURL")   # 先に もどり先を 決めて から 読む
    assert "else pin.image.src = fileURL(directory, pin.file);" in s


def test_every_ledger_picture_has_a_small_one():
    from PIL import Image
    files = [row["file"] for row in json.loads((ED / "photodots.json").read_text(encoding="utf-8"))]
    want = {f.rsplit(".", 1)[0] + ".webp" for f in files}
    have = {p.name for p in (ED / "photodots-s").iterdir() if p.is_file() and not p.name.startswith(".")}
    assert want == have and len(have) == len(files)
    total = 0
    for name in sorted(have):
        size = (ED / "photodots-s" / name).stat().st_size
        total += size
        assert size < 200_000, name
    for name in sorted(have)[::15]:
        with Image.open(ED / "photodots-s" / name) as image:
            assert image.format == "WEBP" and max(image.size) <= 480, name
    original = sum((ED / "photodots" / f).stat().st_size for f in files)
    assert total * 5 < original     # 5分の1 より 小さい（はかった 数：14MB / 93MB）
    done = subprocess.run([sys.executable, str(ROOT / "tools" / "make-photodot-small.py"), "--edition", "okazaki", "--check"], capture_output=True, text=True, cwd=ROOT)
    assert done.returncode == 0, done.stdout + done.stderr


def test_small_pictures_are_cached_for_a_day():
    rules = json.loads((ROOT / "vercel.json").read_text(encoding="utf-8"))["headers"]
    rule = next(r for r in rules if r["source"] == "/okazaki-go/photodots-s/(.*)")
    assert rule["headers"] == [{"key": "Cache-Control", "value": "public, max-age=86400, stale-while-revalidate=604800"}]


def test_card_marks_on_the_map_read_small_first():
    # 地図の 上の カードの 印（gotouchi-cards.js の mapApi().loadLight）。前は ここが もとの 絵（PNG 2.3MB を ふくむ）を 読んで いた
    js = r"""
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync('nishio-go/gotouchi-cards.js', 'utf8');
const a = src.indexOf('  const edSmall = () =>'), a2 = src.indexOf('\n', a);
const b = src.indexOf('  function mapApi() {'), b2 = src.indexOf('\n  }\n', b) + 5;
const run = small => { const E = { matchPhotos() {}, config: {}, small, fileURL: (d, f) => d + 'photodots/' + f, smallURL: (d, f) => d + 'photodots-s/' + f.replace(/\.[^.]+$/, '') + '.webp' };
  const im = { set: [], set src(v) { this.set.push(v); } };
  vm.runInNewContext(src.slice(a, a2) + src.slice(b, b2) + '\nmapApi().loadLight(im, "x_dot.png")', { ED: { id: 'okazaki', dir: 'okazaki-go/' }, im, window: { nsgEditionPhotoDots: E, nishioGo: { inPlay() {} } } });
  const first = im.set.slice(); if (im.onerror) im.onerror(); return { first, after: im.set.slice(), cleared: im.onerror === null }; };
console.log(JSON.stringify({ small: run(true), plain: run(false) }));
"""
    got = json.loads(subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    assert got["small"]["first"] == ["okazaki-go/photodots-s/x_dot.webp"]
    assert got["small"]["after"] == ["okazaki-go/photodots-s/x_dot.webp", "okazaki-go/photodots/x_dot.png"] and got["small"]["cleared"]
    assert got["plain"]["first"] == ["okazaki-go/photodots/x_dot.png"] and got["plain"]["after"] == got["plain"]["first"]


def test_rich_card_failure_goes_small_then_original():
    # リッチカードの 絵が 読めない とき：小さい 絵 → もとの 絵 の 順（もとの 絵への 道を なくさない）
    src = (ROOT / "nishio-go/gotouchi-cards.js").read_text(encoding="utf-8")
    js = r"""
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync('nishio-go/gotouchi-cards.js', 'utf8');
const a = src.indexOf('  function photoHTML(c) {'), b = src.indexOf('\n  }\n', a) + 5;
const run = small => vm.runInNewContext(src.slice(a, b) + '\nphotoHTML({ file: "x_dot.png" })', { ED: { id: 'okazaki', dir: 'okazaki-go/' }, esc: s => String(s), premiumOf: () => true, premiumSrc: () => 'okazaki-go/premium/x.jpg', edSmall: () => small });
console.log(JSON.stringify({ small: run(true), plain: run(false) }));
"""
    got = json.loads(subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    assert ("onerror=\"this.onerror=function(){this.onerror=null;this.src='okazaki-go/photodots/x_dot.png'};"
            "this.src='okazaki-go/photodots-s/x_dot.webp'\"") in got["small"]
    assert "onerror=\"this.onerror=null;this.src='okazaki-go/photodots/x_dot.png'\"" in got["plain"] and "photodots-s" not in got["plain"]
    assert "data-fallback2=" in src and "else if(this.dataset.fallback2)" in src
