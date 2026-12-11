"""にしおさんぽGO の 写真ドット：地図と ドット絵帳は 小さい 絵（photodots-s）を 読む（2026-12-03 設計の 見直し 1番）。

- もとの 絵は 1枚 平均 1.4MB。小さい 絵は 長い 辺 480px の WebP。
- 小さい 絵が 無い・読めない ときは、1回 だけ もとの 絵に 切りかえる（あとから 足された 写真が 出なく ならない ように）。
  もとの 絵も 読めない ときに、小さい 絵と もとの 絵を 行ったり来たり しない。
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
EDITION = ROOT / "nishio-go"

NODE = r"""
const fs = require('fs'), vm = require('vm');
const win = { addEventListener() {} };
const doc = { readyState: 'loading', addEventListener() {}, getElementById: () => null, querySelector: () => null };
const ctx = vm.createContext({ window: win, document: doc, fetch: () => new Promise(() => {}), console, setTimeout, requestAnimationFrame() {} });
try { vm.runInContext(fs.readFileSync(process.argv[1], 'utf8'), ctx); } catch (e) { if (!win.nishioPhotoDotsMap) throw e; }
const M = win.nishioPhotoDotsMap;
const img = () => { const L = []; const o = { set: [], addEventListener(t, f) { if (t === 'error') L.push(f); }, fail() { for (const f of L) f(); } };
  Object.defineProperty(o, 'src', { set(v) { o.set.push(v); }, get() { return o.set[o.set.length - 1]; } }); return o; };
const a = img(); M.loadLight(a, '吉良_港-1_dot.png'); const first = a.set.slice();
a.fail(); const afterOne = a.set.slice();
a.fail(); a.fail(); const afterMore = a.set.slice();
const b = img(); M.loadLight(b, 'a.b.c_dot.png');
process.stdout.write(JSON.stringify({ first, afterOne, afterMore, dotted: b.set, small: M.smallURL('x_dot.png'), full: M.fullURL('x_dot.png') }));
"""


def run_node():
    done = subprocess.run(["node", "-e", NODE, str(EDITION / "photodots.js")], capture_output=True, text=True)
    assert done.returncode == 0, done.stderr
    return json.loads(done.stdout)


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_map_reads_small_image_first_and_falls_back_once():
    out = run_node()
    assert out["small"] == "nishio-go/photodots-s/x_dot.webp" and out["full"] == "nishio-go/photodots/x_dot.png"
    assert out["first"] == ["nishio-go/photodots-s/吉良_港-1_dot.webp"]            # まず 小さい 絵
    assert out["afterOne"] == out["first"] + ["nishio-go/photodots/吉良_港-1_dot.png"]   # 読めなければ もとの 絵
    assert out["afterMore"] == out["afterOne"]                                      # もとの 絵も だめでも くり返さない
    assert out["dotted"] == ["nishio-go/photodots-s/a.b.c_dot.webp"]               # 名前の とちゅうの 点は そのまま


def test_game_no_longer_reads_full_images_directly():
    code = (EDITION / "photodots.js").read_text(encoding="utf-8")
    assert "img.src = 'nishio-go/photodots/' + it.file" not in code and "im.src = 'nishio-go/photodots/' + p.file" not in code
    assert code.count("loadLight(") >= 3   # 定義・ドット絵帳・地図


def test_small_images_belong_to_registered_photos_and_are_small():
    from PIL import Image
    files = [row["file"] for row in json.loads((EDITION / "photodots.json").read_text(encoding="utf-8"))]
    want = {name.rsplit(".", 1)[0] + ".webp" for name in files}
    have = {path.name for path in (EDITION / "photodots-s").iterdir() if path.is_file() and not path.name.startswith(".")}
    assert not (have - want), "台帳に 無い 写真の 小さい 絵が ある"
    # 足りない 分は 落とさない（ゲームは もとの 絵を 読む）。ただし 半分より 多く 欠けたら、入れ忘れ・消しすぎ と みて 落とす
    assert len(have) * 2 >= len(want), f"小さい 絵が 少なすぎる（{len(have)}/{len(want)}）"
    sample = sorted(have)[:: max(1, len(have) // 60)]
    for name in sample:
        with Image.open(EDITION / "photodots-s" / name) as image:
            assert max(image.size) <= 480 and image.format == "WEBP", name
        assert (EDITION / "photodots-s" / name).stat().st_size < 200_000, name
    done = subprocess.run([sys.executable, str(ROOT / "tools" / "make-photodot-small.py"), "--check"], capture_output=True, text=True)
    assert done.returncode == 0, done.stderr or done.stdout
