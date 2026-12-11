"""倍の 細かさの 名所の 絵（運営者 2026-12-02「さらに 鮮明に」）：96×96 で 描いた 絵を、地図の 上では 48×48 と 同じ 3マスで 置く。"""
import json
import re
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
FINE = ["atsuikeHachiman", "tomboloHigata", "takakuraTengu", "terabeBeach", "bentenSalon", "ikimonoSato", "nakahataOmanto",
        "nishioCastle", "iwaseBunko", "konoeTei", "nishioStation", "konrenji", "cityhall", "sakanaHiroba", "kiraYoshida", "daibutsu", "kurokabe", "ohirune", "kamome",
        "chaen", "shokoso", "ibunJinja", "wakuwaku", "glassMuseum", "michinoeki", "isshikiSuwa", "isshikiPort",
        "kodomoTrain", "tojoJo", "myozenji", "shioNoSato", "waikiki", "okazakiCastle", "misoBarrel", "denpark",
        "hekinanAquarium", "kawaraMuseum", "jissoji", "kumakuJinja", "choenji", "yojuji", "kojuin", "isshikiManabi",
        "sakushimaPort", "ouraBeach", "koganeZutsumi", "ozakiShiro",
        "hekinanAoiPark", "hekinanSaihoji", "nishioShiryokan", "seiganji", "futaiin", "jokenji", "saifukujiShoro", "ebisuBeach"]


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


STUB = """
globalThis.document = { createElement: () => { let n = 0; const c = { width: 0, height: 0, getContext: () => ({ fillRect() {}, getImageData: () => ({ data: new Uint8ClampedArray(c.width * c.height * 4) }), putImageData() {} }) }; return c; } };
"""


class FineSprites(unittest.TestCase):
    def test_fine_sprite_is_placed_at_three_tiles(self):
        out = node(STUB + fn_src(PIX, "shopCanvas") + fn_src(PIX, "shopCanvasNow") + "\n".join(line_of(PIX, k) for k in ["const sprW = ", "const dotSize = ", "const hiCanvas = ", "const fineCanvas = "]) + """
const f = fineCanvas(() => {}), hi = hiCanvas(() => {}), lo = shopCanvas(() => {});
console.log(JSON.stringify({ fine: [f.size, sprW(f), f[0].width, f[0].fine, f[1].fine, dotSize(f[0], 16), dotSize(f[1], 64)],
  hi: [hi.size, hi[0].width, dotSize(hi[0], 16)], lo: [lo.size, dotSize(lo[0], 16)], big: dotSize({ width: 96 }, 16) }))""")
        self.assertEqual(out["fine"], [48, 48, 96, 2, 2, 48, 192])   # 点は 96×96、置く 大きさは 3マス（灰色の 絵も）
        self.assertEqual(out["hi"], [48, 48, 48])   # 今までの 48×48 は そのまま
        self.assertEqual(out["lo"], [32, 32])
        self.assertEqual(out["big"], 96)   # 細かさの 印が 無い 96×96（特大の 絵）は 今までどおり 6マス

    def test_fine_outline_is_two_dots(self):
        # 細かい 絵の ふちどりは 2点（48×48 の 1点と 同じ 太さ）
        out = node("""
const N = 96; let px = new Uint8ClampedArray(N * N * 4);
const ctx = { fillStyle: '', fillRect(x, y, w, h) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < N && j < N) px[(j * N + i) * 4 + 3] = this.fillStyle === '#000' ? 254 : 255; }, getImageData: () => ({ data: px.slice() }), putImageData() {} };
let first = true;
globalThis.document = { createElement: () => { const c = { width: 0, height: 0, getContext: () => first ? (first = false, ctx) : { getImageData: () => ({ data: new Uint8ClampedArray(N * N * 4) }), putImageData() {} } }; return c; } };
""" + fn_src(PIX, "shopCanvasNow") + """
shopCanvasNow(r => r(40, 40, 10, 10, '#fff'), true, 96, 2);
const a = (x, y) => px[(y * N + x) * 4 + 3];
console.log(JSON.stringify([a(39, 45), a(38, 45), a(37, 45), a(45, 51), a(45, 52)]))""")
        self.assertEqual(out, [254, 254, 0, 254, 0])

    def test_redrawn_sprites_use_fine_canvas(self):
        for k in FINE:
            self.assertRegex(PIX, r"\nspotSprites\.%s = fineCanvas\(" % k, k)
        self.assertIn("'f-nakahata-hachiman': 'nakahataOmanto'", PIX)

    def test_min_copy_matches(self):
        self.assertEqual(subprocess.run(["node", str(ROOT / "tools" / "strip-nishio.js"), "--check"], capture_output=True).returncode, 0)


if __name__ == "__main__":
    unittest.main()
