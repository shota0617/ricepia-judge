"""実物の 写真から 作った 名所の 絵（運営者 2026-12-02「ドット絵は 実物写真に 忠実に」）：台帳・絵の ファイル・読みこみの 仕組み。"""
import json
import struct
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
def _with_landmark_art(pixel):
    """名所の 絵は nishio-go/landmark-art.js に 分けた（2026-12-03）。pixel.js が nsgLandmarkArt(…) を 呼ぶ 行に 絵の 中身を もどした 形で 読む（絵は もとの 場所に ある もの と して 確かめる）"""
    art = (ROOT / "nishio-go" / "landmark-art.js").read_text(encoding="utf-8")
    head = art.index("\n", art.index("function nsgLandmarkArt(")) + 1
    body = art[head:art.rindex("\n}\n")]
    call = pixel.index("if (typeof nsgLandmarkArt === 'function') nsgLandmarkArt(")
    assert pixel.count("nsgLandmarkArt(") == 1, "呼ぶ のは 1回 だけ"
    return pixel[:call] + body + pixel[pixel.index("\n", call):]


PIX = _with_landmark_art((ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8"))
DIR = ROOT / "nishio-go" / "art" / "spot"
SRC = json.loads((DIR / "sources.json").read_text(encoding="utf-8"))["spots"]
DOC = (ROOT / "docs" / "landmark-photos.md").read_text(encoding="utf-8")
CREDITS = (ROOT / "nishio-go" / "photo-credits.html").read_text(encoding="utf-8")


def line_of(src, head):
    i = src.index(head)
    return src[i:src.index("\n", i)]


def fn_src(src, name):
    i = src.index("function %s(" % name)
    return src[i:src.index("\n}\n", i) + 3]


def node(code):
    r = subprocess.run(["node", "-e", code], capture_output=True, text=True, timeout=30)
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout)


class SpotPhotos(unittest.TestCase):
    def test_ledger_and_files_match(self):
        keys = [s["key"] for s in SRC]
        self.assertEqual(len(keys), len(set(keys)))
        listed = json.loads(line_of(PIX, "const PHOTO_ART = ").split("=", 1)[1].split(";")[0].replace("'", '"'))
        self.assertEqual(sorted(listed), sorted(keys))   # 読みこむ 名前と 台帳が 同じ
        for s in SRC:
            b = (DIR / (s["key"] + ".png")).read_bytes()
            self.assertEqual(b[:8], b"\x89PNG\r\n\x1a\n", s["key"])
            self.assertEqual(struct.unpack(">II", b[16:24]), (96, 96), s["key"])   # 96×96
            self.assertLess(len(b), 20000, s["key"])
            if s.get("base"):   # あとから 足した 名所：読めない ときは 種類の 絵（PHOTO_BASE）
                self.assertIn("%s: '%s'" % (s["key"], s["base"]), line_of(PIX, "const PHOTO_BASE = "), s["key"])
                self.assertIn(s["base"], ["station", "temple", "torii", "townhall", "library", "castle", "sight", "park0"])
            else:
                self.assertRegex(PIX, r"\nspotSprites\.%s = " % s["key"])   # 読めない ときの コードの 絵が ある
        self.assertEqual(subprocess.run(["python3", str(ROOT / "tools" / "make-spot-photos.py"), "--check"], capture_output=True).returncode, 0)

    def test_sources_are_credited(self):
        for s in SRC:
            self.assertIn(s["url"], DOC, s["key"])   # 出典台帳に ある 写真 だけ
            self.assertIn(s["url"], CREDITS, s["key"])   # 遊ぶ 人が 見られる 出典ページにも
            self.assertIn(s["license"], ["CC BY 4.0", "CC BY-SA 4.0", "CC BY-SA 3.0", "CC BY 3.0", "CC BY 2.0", "CC0", "Public domain"])
            self.assertTrue(s["artist"])
            l, t, r, b = s["crop"]
            self.assertTrue(0 <= l < r <= 1 and 0 <= t < b <= 1, s["key"])
        self.assertIn("写真を もとに", CREDITS)   # 写真を 変えて 使って いる ことを 書く

    def test_photo_sprite_falls_back_then_swaps(self):
        out = node("""
const imgs = [];
globalThis.Image = function () { imgs.push(this); };
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ({ drawImage() {}, getImageData: () => ({ data: new Uint8ClampedArray(96 * 96 * 4) }), putImageData() {} }) }) };
""" + fn_src(PIX, "photoSprite") + """
const base = [{ width: 96, fine: 2, id: 'code0' }, { width: 96, fine: 2, id: 'code1' }]; base.made = true;
const s = photoSprite('bentenSalon', base);
const r = { size: s.size, len: s.length, asked0: imgs.length, first: s[0].id, grey: s[1].id, asked1: imgs.length, src: imgs[0].src, ready0: s.photoReady };
imgs[0].naturalWidth = 48; imgs[0].naturalHeight = 48; imgs[0].onload();
r.wrongSize = [s.photoReady, s[0].id];
imgs[0].naturalWidth = 96; imgs[0].naturalHeight = 96; imgs[0].onload();
r.after = [s.photoReady, s[0].width, s[0].fine, s[1].fine, s[0] === s[0], s[0] !== s[1], imgs.length, s.made];
const t = photoSprite('x', base); t[0];
r.never = [t.photoReady, t[0].id, t[1].id];   // 読みこみが 来ない まま でも コードの 絵が 出る
let late = null; const u = photoSprite('y', () => late); const u0 = u[0]; late = base; r.lazyBase = [u0 === null, u[0].id, u.made];   // 種類の 絵が あとから 読めても 出る
console.log(JSON.stringify(r))""")
        self.assertEqual([out["size"], out["len"], out["asked0"]], [48, 2, 0])   # 使うまで 読みに 行かない
        self.assertEqual([out["first"], out["grey"], out["asked1"], out["ready0"]], ["code0", "code1", 1, False])   # 読めるまでは コードの 絵・読みに 行くのは 1回
        self.assertEqual(out["src"], "nishio-go/art/spot/bentenSalon.png")
        self.assertEqual(out["wrongSize"], [False, "code0"])   # 大きさの ちがう 絵は 使わない
        self.assertEqual(out["after"], [True, 96, 2, 2, True, True, 1, True])   # 読めたら 写真の 絵（点は 96×96、置く 大きさは 3マス）
        self.assertEqual(out["never"], [False, "code0", "code1"])
        self.assertEqual(out["lazyBase"], [True, "code0", True])

    def test_swap_happens_after_code_sprites(self):
        i = PIX.index("for (const k of PHOTO_ART) spotSprites[k] = spotSprites[k] ? photoSprite(k, spotSprites[k]) : photoSprite(k, () => spotSprites[PHOTO_BASE[k]] || spotSprites.chest);")
        for s in SRC:
            if not s.get("base"):
                self.assertLess(PIX.index("\nspotSprites.%s = " % s["key"]), i, s["key"])


if __name__ == "__main__":
    unittest.main()
