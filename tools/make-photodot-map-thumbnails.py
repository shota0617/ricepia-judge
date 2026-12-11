"""写真ドット配置マップ用の縮小画像をまとめる。uv run --with pillow python tools/make-photodot-map-thumbnails.py"""
import hashlib
import json
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SIZE = 48
COLUMNS = 32


def build(directory):
    photos = json.loads((directory / "photodots.json").read_text())
    files = [row["file"] for row in photos]
    rows = max(1, (len(files) + COLUMNS - 1) // COLUMNS)
    sheet = Image.new("RGB", (COLUMNS * SIZE, rows * SIZE), "#fff9ed")
    for i, name in enumerate(files):
        with Image.open(directory / "photodots" / name) as image:
            tile = ImageOps.fit(image.convert("RGBA"), (SIZE, SIZE), method=Image.Resampling.LANCZOS)
            sheet.paste(tile, (i % COLUMNS * SIZE, i // COLUMNS * SIZE), tile)
    output = directory / "photodots-map.webp"
    sheet.save(output, quality=78, method=4)
    manifest = dict(size=SIZE, columns=COLUMNS, rows=rows, files=files,
                    version=hashlib.sha256(output.read_bytes()).hexdigest()[:16])
    (directory / "photodots-map-thumbnails.json").write_text(json.dumps(manifest, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    for city in ("nishio-go", "okazaki-go", "anjo-go", "hekinan-go"):
        build(ROOT / city)
