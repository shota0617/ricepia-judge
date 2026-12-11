"""名所の 専用の 絵（コードで 描いた ドット絵）は nishio-go/landmark-art.js に 分けて ある（2026-12-03 設計の 見直し 6番）。

- pixel.js は 絵を 持たず、もと 絵が あった 所で nsgLandmarkArt(…) を 1回 呼ぶ（描く 順は 分ける 前と 同じ）
- 絵の ファイルは 関数 1つ だけ。読んだ だけ では 何も しない。pixel.js から 受けとる 部品と 渡す 部品は 同じ
- 4つの ページは コメントぬきの コピー（min/）を pixel.js より 前に 読む
- 絵の ファイルが 読めなくても ゲームは 止まらない（絵が 無い 名所は たからばこ の 絵）
"""
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PIX = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
ART = (ROOT / "nishio-go" / "landmark-art.js").read_text(encoding="utf-8")
CALL = "if (typeof nsgLandmarkArt === 'function') nsgLandmarkArt("


class LandmarkArtSplit(unittest.TestCase):
    def test_pixel_js_calls_the_art_once_where_it_used_to_be(self):
        self.assertEqual(PIX.count("nsgLandmarkArt("), 1)
        at = PIX.index(CALL)
        self.assertLess(PIX.index("\nconst PINE = "), at)          # 絵が 使う 部品の あと
        self.assertLess(at, PIX.index("\nconst PHOTO_BASE = "))    # 写真の 絵に 差しかえる 前
        self.assertLess(at, PIX.index("\nfor (const k of PHOTO_ART) spotSprites[k] = "))
        # 名所の 絵 そのものは pixel.js に のこさない（お店の 絵 2つ と、表から 作る 絵は のこる）
        left = re.findall(r"^spotSprites\.(\w+) = (?:fineCanvas|hiCanvas)\(", PIX, re.M)
        self.assertEqual(left, [])
        self.assertLess(PIX.count("\n"), 12500, "pixel.js が また 大きく なった")

    def test_art_file_is_one_function_and_does_nothing_by_itself(self):
        body_start = ART.index("function nsgLandmarkArt(")
        before = [l for l in ART[:body_start].splitlines() if l.strip() and not l.startswith("//")]
        self.assertEqual(before, ["'use strict';"])
        self.assertTrue(ART.rstrip().endswith("\n}"))
        self.assertEqual(len(re.findall(r"^function nsgLandmarkArt\(", ART, re.M)), 1)
        self.assertGreater(len(re.findall(r"^spotSprites\.\w+ = ", ART, re.M)), 250)
        for word in ("window.", "document.", "localStorage", "fetch(", "addEventListener", "requestAnimationFrame"):
            self.assertNotIn(word, ART, word)

    def test_parts_passed_and_received_are_the_same(self):
        got = re.search(r"^function nsgLandmarkArt\(\{ ([^}]+) \}\) \{$", ART, re.M).group(1)
        sent = re.search(re.escape(CALL) + r"\{ ([^}]+) \}\);", PIX).group(1)
        self.assertEqual(got, sent)
        self.assertEqual(got.split(", "), ["spotSprites", "fineCanvas", "hiCanvas", "pix", "fineKit", "tileRoof", "spanRows", "PINE"])

    def test_pages_read_the_stripped_copy_before_pixel_js(self):
        for page, attr in (("nishio-go.html", ""), ("anjo-go.html", "defer "), ("hekinan-go.html", "defer "), ("okazaki-go.html", "defer ")):
            html = (ROOT / page).read_text(encoding="utf-8")
            art = '<script %ssrc="nishio-go/min/landmark-art.js"></script>' % attr
            self.assertEqual(html.count("landmark-art.js"), 1, page)
            self.assertLess(html.index(art), html.index('<script %ssrc="nishio-go/min/pixel.js"></script>' % attr), page)
        r = subprocess.run(["node", str(ROOT / "tools" / "strip-nishio.js"), "--check"], cwd=ROOT, capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stderr)
        out = (ROOT / "nishio-go" / "min" / "landmark-art.js").read_text(encoding="utf-8")
        self.assertEqual(out.count("\n"), ART.count("\n"))   # 行番号が 元と そろう
        self.assertFalse([l for l in out.split("\n") if l.lstrip().startswith("//")])
        broken = out.replace("spotSprites.nishioCastle", "spotSprites.nishioCastleX", 1)
        self.assertNotEqual(broken, out)

    def test_game_survives_without_the_art_file(self):
        guard = "for (const k of new Set(Object.values(LANDMARK_ART))) if (!spotSprites[k]) spotSprites[k] = spotSprites.chest;"
        self.assertIn(guard, PIX)
        self.assertLess(PIX.index("\nfor (const k of PHOTO_ART) spotSprites[k] = "), PIX.index(guard))   # 写真の 絵・種類の 絵が 先
        code = (
            "const fs=require('fs');const src=fs.readFileSync(%r,'utf8');"
            "const a=src.indexOf('\\nconst LANDMARK_ART = {');const table=src.slice(a,src.indexOf('\\n};',a)+3);"
            "const spotSprites={chest:['chest'],station:['st']};"
            "const PHOTO_ART=['hekinanKorinji'];const PHOTO_BASE={hekinanKorinji:'station'};const photoSprite=(k,b)=>typeof b==='function'?b():b;"
            "const LANDMARK_ART=eval(table+%r+%r+';LANDMARK_ART');"
            "const vals=[...new Set(Object.values(LANDMARK_ART))];"
            "console.log(JSON.stringify({n:vals.length,missing:vals.filter(k=>!spotSprites[k]).length,photo:spotSprites.hekinanKorinji[0],other:spotSprites[vals.find(k=>k!=='hekinanKorinji')][0]}));"
        ) % (str(ROOT / "nishio-go" / "pixel.js"),
             "\nfor (const k of PHOTO_ART) spotSprites[k] = spotSprites[k] ? photoSprite(k, spotSprites[k]) : photoSprite(k, () => spotSprites[PHOTO_BASE[k]] || spotSprites.chest);\n", guard)
        r = subprocess.run(["node", "-e", code], capture_output=True, text=True, timeout=30)
        self.assertEqual(r.returncode, 0, r.stderr)
        import json
        got = json.loads(r.stdout)
        self.assertGreater(got["n"], 60)
        self.assertEqual((got["missing"], got["photo"], got["other"]), (0, "st", "chest"))


if __name__ == "__main__":
    unittest.main()
