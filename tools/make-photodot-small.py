"""写真ドットの 小さい 絵（地図と ドット絵帳 用）を 作る。

  python3 tools/make-photodot-small.py           … nishio-go/photodots/ の 絵から、まだ 無い 分の nishio-go/photodots-s/<名前>.webp を 作る
  python3 tools/make-photodot-small.py --check   … 足りない 絵・台帳に 無い 絵・大きすぎる 絵を 数える（足りない だけ なら 0 で 終わる。ゲームは 無い ときは もとの 絵を 読む）

もとの 絵は 1枚 平均 1.4MB（1448×1086 など）。地図に 出る 大きさは 画面の はば 45% まで なので、長い 辺 480px の WebP で 足りる。
絵は 作りなおさない（縮める だけ）。もとの 絵は 一覧（photodots.html）で そのまま 使う。
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
# 版：何も 書かなければ 西尾。`--edition okazaki` で 岡崎（1枚 平均 250KB・302枚で 93MB あり、通信量が ほかの 市の 6倍 だった。実プレイ検証 #061）
EDITIONS = {"nishio", "okazaki"}
_ed = sys.argv[sys.argv.index("--edition") + 1] if "--edition" in sys.argv else "nishio"
if _ed not in EDITIONS:
    raise SystemExit(f"版は {sorted(EDITIONS)} の どれか")
EDITION = ROOT / f"{_ed}-go"
SRC, DST = EDITION / "photodots", EDITION / "photodots-s"
LONG = 480


def small_name(file):
    return file.rsplit(".", 1)[0] + ".webp"


def main():
    rows = json.loads((EDITION / "photodots.json").read_text(encoding="utf-8"))
    files = [row["file"] for row in (rows["photos"] if isinstance(rows, dict) else rows)]
    want = {small_name(f): f for f in files}
    have = {p.name for p in DST.iterdir() if p.is_file() and not p.name.startswith(".")} if DST.is_dir() else set()
    if "--check" in sys.argv:
        from PIL import Image
        extra = sorted(have - set(want))
        big = [n for n in sorted(have & set(want)) if max(Image.open(DST / n).size) > LONG]
        missing = sorted(set(want) - have)
        print(f"小さい 絵 {len(have)} 枚／足りない {len(missing)}／台帳に 無い {len(extra)}／大きすぎる {len(big)}")
        if extra or big:
            raise SystemExit(f"台帳に 無い {extra[:5]}／大きすぎる {big[:5]}")
        return
    from PIL import Image
    DST.mkdir(exist_ok=True)
    made = 0
    for name, file in sorted(want.items()):
        if name in have:
            continue
        with Image.open(SRC / file) as image:
            image = image.convert("RGB")
            image.thumbnail((LONG, LONG), Image.Resampling.LANCZOS)
            image.save(DST / name, "WEBP", quality=80, method=6)
        made += 1
    for name in sorted(have - set(want)):   # 台帳から 消えた 写真の 小さい 絵は 片づける
        (DST / name).unlink()
    print(f"{made} 枚 作った（ぜんぶで {len(want)} 枚）")


if __name__ == "__main__":
    main()
