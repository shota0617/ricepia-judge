#!/usr/bin/env python3
"""写真ドットの 変換バッチ（タグ付け ずみの 写真の zip）が、決まった 形に なって いるかを 受け取る 前に 確かめる。

  python3 tools/check-photodot-batch.py --edition anjo <バッチの zip か フォルダ> [...]

形の 決まりは docs/photodot-batch.md。台帳（<版>-go/photodots.json）も 絵も 書きかえない（読む だけ）。
写真 1枚ごとに「登録できる」「保留」「登録ずみ」「形が ちがう」に 分けて、数を 出す。
終了コード：形が ちがう ものが 1つでも あれば 1。保留・登録ずみ だけなら 0。
"""
import argparse
import json
import sys
import zipfile
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
EDITIONS = ("nishio", "okazaki", "anjo", "hekinan")
MAX_ZIP = 10 * 1000 * 1000   # ドライブの 連携は 10MB を こえる ファイルを 落とせない
NEED = ("file", "landmark", "subject", "category", "caption", "source", "artist", "license")
IMAGE = (".jpg", ".jpeg", ".png", ".webp", ".gif")


def source_key(url):
    """出典の URL を 比べる 形に する（%28 と ( の ような 書き方の ちがいを そろえる）"""
    return unquote(str(url)).strip().replace(" ", "_").rstrip("/")


def read_batch(path):
    """(中の ファイル名の 集まり, タグの 行の 表, 形の 問題の 表) を 返す"""
    path = Path(path)
    problems = []
    if path.is_dir():
        names = {p.name for p in path.iterdir() if p.is_file()}
        read = lambda name: (path / name).read_text(encoding="utf-8")
    elif path.is_file() and zipfile.is_zipfile(path):
        if path.stat().st_size > MAX_ZIP:
            problems.append(f"zip が {path.stat().st_size / 1e6:.1f}MB（10MB まで。分けて ください）")
        archive = zipfile.ZipFile(path)
        inside = [n for n in archive.namelist() if not n.endswith("/") and not Path(n).name.startswith(".") and "__MACOSX" not in n]
        names = {Path(n).name for n in inside}
        by_name = {Path(n).name: n for n in inside}
        read = lambda name: archive.read(by_name[name]).decode("utf-8")
    else:
        return set(), [], [f"{path}：zip でも フォルダでも ない"]
    tags = sorted(n for n in names if n.startswith("tags_") and n.endswith(".jsonl"))
    if len(tags) != 1:
        problems.append(f"tags_….jsonl が {len(tags)}こ（ちょうど 1こ 入れる）")
        return names, [], problems
    rows = []
    for number, line in enumerate(read(tags[0]).splitlines(), 1):
        if not line.strip():
            continue
        try:
            row = json.loads(line)
        except ValueError:
            problems.append(f"{tags[0]} の {number}行め：JSON と して 読めない")
            continue
        if not isinstance(row, dict):
            problems.append(f"{tags[0]} の {number}行め：{{…}} の 形で ない")
            continue
        rows.append(row)
    return names, rows, problems


def check(path, edition, root=ROOT):
    names, rows, problems = read_batch(path)
    spots = json.loads((root / f"{edition}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]
    spot_names = [spot["name"] for spot in spots]
    ledger = json.loads((root / f"{edition}-go" / "photodots.json").read_text(encoding="utf-8"))
    registered = {source_key(row.get("source", "")) for row in ledger}
    result = {"ok": [], "hold": [], "registered": [], "bad": list(problems)}
    seen = set()
    for row in rows:
        name = row.get("file")
        if isinstance(name, str) and name in seen:
            result["bad"].append(f"{name}：同じ 写真が 2行 ある")
            continue
        seen.add(name)   # 欄が 足りない 行も「タグの 行は ある」と 数える（下の「タグの 行が 無い」に 二重に 出さない）
        missing = [key for key in NEED if not isinstance(row.get(key), str) or not row[key].strip()]
        if missing:
            result["bad"].append(f"{name}：欄が 無い・空（{'・'.join(missing)}）")
            continue
        if name not in names:
            result["bad"].append(f"{name}：タグは あるが 写真の ファイルが 無い")
            continue
        if not row["source"].startswith("https://"):
            result["bad"].append(f"{name}：出典が https:// で 始まらない")
            continue
        if source_key(row["source"]) in registered:
            result["registered"].append(name)
            continue
        if row.get("hold"):
            result["hold"].append(f"{name}：{row['hold']}")
            continue
        # 置き場は 名所の 名前と ぴったり 同じ とき だけ（部分一致では 広げない）。座標（lat・lng）が あれば 名所で なくても 置ける
        at = row.get("lat"), row.get("lng")
        if spot_names.count(row["landmark"]) != 1 and not all(isinstance(v, (int, float)) and not isinstance(v, bool) for v in at):
            result["hold"].append(f"{name}：「{row['landmark']}」が 名所 ちょうど 1つに 当たらない（座標も 無い）")
            continue
        result["ok"].append(name)
    for extra in sorted(n for n in names if n.lower().endswith(IMAGE) and n not in seen):
        result["bad"].append(f"{extra}：写真は あるが タグの 行が 無い")
    return result


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--edition", required=True, choices=EDITIONS)
    parser.add_argument("batches", nargs="+")
    args = parser.parse_args(argv)
    bad = 0
    for batch in args.batches:
        result = check(batch, args.edition)
        print(f"{batch}：登録できる {len(result['ok'])}枚・保留 {len(result['hold'])}枚・登録ずみ {len(result['registered'])}枚・形が ちがう {len(result['bad'])}件")
        for label, key in (("形が ちがう", "bad"), ("保留", "hold"), ("登録ずみ", "registered")):
            for item in result[key]:
                print(f"  [{label}] {item}")
        bad += len(result["bad"])
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
