#!/usr/bin/env python3
"""岡崎の変換済み画像とUTF-8のJSON配列を取り込む（Python 3.9以降、標準ライブラリのみ）。

  python3 tools/import-okazaki-photodots.py metadata.json converted/

入力は全件分。各行の例
  {"file":"岡崎城 天守.png","title":"岡崎城の天守","name":"岡崎城","license":"CC BY 4.0",
   "artist":"撮影者名","source":"https://example.org/photo"}

file は画像フォルダー直下のファイル名。name は省略すると title を使う。地図に載せる場合は
name に spots.json の名所名を指定する。subject と caption は元タイトル、category は
「その他」が初期値。西尾版と同じ8項目の行も受け付ける。画像を photodots/ にコピーし、
photodots.json を全件再生成する。既存画像と内容が異なる差し替えは別名で取り込む。
"""
import argparse
import filecmp
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
from tempfile import TemporaryDirectory
import unicodedata
from urllib.parse import urlsplit


EDITION = Path(__file__).resolve().parents[1] / "okazaki-go"
EXTENSIONS = {".png", ".webp", ".jpg", ".jpeg", ".gif"}
GAME_FILENAME = re.compile(r"[a-zA-Z0-9_-][a-zA-Z0-9_.-]*")


def field(row, key, default=None):
    value = row.get(key, default)
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{key} に文字列が必要です")
    return value.strip()


def entry(row):
    if not isinstance(row, dict):
        raise ValueError("各行はオブジェクトで指定してください")
    filename = unicodedata.normalize("NFC", field(row, "file"))
    suffix = Path(filename).suffix.lower()
    if "/" in filename or "\\" in filename or suffix not in EXTENSIONS:
        raise ValueError(f"対応する形式の画像ファイル名を指定してください: {filename}")
    output_name = filename
    if not GAME_FILENAME.fullmatch(filename):
        digest = hashlib.sha256(filename.encode("utf-8")).hexdigest()[:24]
        output_name = f"photo-{digest}{suffix}"

    title = field(row, "title", row.get("name"))
    source = field(row, "source")
    url = urlsplit(source)
    if url.scheme not in ("http", "https") or not url.hostname:
        raise ValueError("source に写真の出典URLが必要です")
    return filename, {
        "file": output_name, "name": field(row, "name", title),
        "subject": field(row, "subject", title), "category": field(row, "category", "その他"),
        "caption": field(row, "caption", title), "license": field(row, "license"),
        "artist": field(row, "artist"), "source": source,
    }


def build(metadata, images, output):
    rows = json.loads(metadata.read_text(encoding="utf-8-sig"))
    if not isinstance(rows, list) or not rows:
        raise ValueError("全件分のメタデータを空でない配列で指定してください")
    files = {}
    for path in images.iterdir():
        if path.is_file() and path.suffix.lower() in EXTENSIONS:
            key = unicodedata.normalize("NFC", path.name)
            if key in files:
                raise ValueError(f"同じ表記の画像が複数あります: {key}")
            files[key] = path

    entries = []
    copies = []
    names = set()
    for index, row in enumerate(rows, 1):
        try:
            filename, photo = entry(row)
            key = photo["file"].casefold()
            if key in names:
                raise ValueError(f"画像名が重複しています: {filename}")
            source = files.pop(filename, None)
            if source is None or source.stat().st_size == 0:
                raise ValueError(f"画像が見つからないか空です: {filename}")
        except ValueError as error:
            raise ValueError(f"メタデータ {index} 件目: {error}") from error
        names.add(key)
        entries.append(photo)
        copies.append((source, output / "photodots" / photo["file"]))
    if files:
        raise ValueError("メタデータのない画像: " + ", ".join(sorted(files)))

    (output / "photodots").mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=output) as tmp:
        stage = Path(tmp)
        # 完成した画像だけを設置し、全件そろってから一覧を切り替える。
        pending = []
        for source, target in copies:
            if target.exists():
                if not filecmp.cmp(source, target, shallow=False):
                    raise ValueError(f"既存の画像と内容が異なります: {target.name}")
                continue
            staged = stage / target.name
            shutil.copyfile(source, staged)
            pending.append((staged, target))
        for staged, target in pending:
            try:
                os.link(staged, target)
            except FileExistsError:
                if not filecmp.cmp(staged, target, shallow=False):
                    raise ValueError(f"同じ名前の画像が同時に追加されました: {target.name}")
        entries.sort(key=lambda photo: photo["file"])
        manifest = stage / "photodots.json"
        manifest.write_text(json.dumps(entries, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        manifest.replace(output / manifest.name)
    return len(entries)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("metadata", type=Path)
    parser.add_argument("images", type=Path)
    parser.add_argument("--output", type=Path, default=EDITION, help="出力先の版ディレクトリ")
    args = parser.parse_args()
    try:
        count = build(args.metadata, args.images, args.output)
    except (ValueError, OSError) as error:
        parser.exit(1, f"{error}\n")
    print(f"{args.output / 'photodots.json'} に {count} 件を登録しました")
