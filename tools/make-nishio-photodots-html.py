#!/usr/bin/env python3
"""にしおさんぽGO：写真ドットの一覧ページを photodots.json から作りなおす（標準ライブラリのみ）。

  python3 tools/make-nishio-photodots-html.py          # nishio-go/photodots.html を書きなおす
  python3 tools/make-nishio-photodots-html.py --check  # 書きなおさず、いまのページと合っているかだけ見る

photodots.json の名前・分類・説明を直したら、これでページを作りなおす。並びは photodots.json の順。
"""
import html
import json
import re
import sys
from pathlib import Path

EDITION = Path(__file__).resolve().parents[1] / "nishio-go"

HEAD = """<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>写真ドット一覧｜にしおさんぽGO</title>
<style>body{font-family:sans-serif;margin:16px;background:#f7f3ea;color:#333}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
figure{margin:0;background:#fff;border-radius:8px;padding:8px}
img{width:100%;height:auto;border-radius:4px}figcaption{font-size:12px;margin-top:4px}</style>
</head><body>
<h1>📷 写真ドット一覧（{count}枚）</h1>
<p>西尾の写真から作ったドット絵。にしおさんぽGOの「西尾ドット絵帳」で見られます。各写真の作者とライセンスは「原写真」から確認できます。</p>
<p><a href="photodots-map.html">写真ドット配置マップを開く</a></p>
<div class="grid">
"""
# dotlike.js：写真ドットの いいね（♡）。一覧を 作りなおしても ボタンが 付いた ままに なる ように、ここで 読みこむ
TAIL = "</div>\n<script defer src=\"dotlike.js\"></script>\n</body></html>\n"


def render(photos):
    e = html.escape
    rows = []
    for p in photos:
        credit = ""
        source = p.get("source", "")
        if source.startswith(("https://", "http://")):
            parts = [f'<a href="{e(source)}">{"もとの 絵" if p.get("category") == "3DCG" else "原写真"}</a>']
            if p.get("artist"):
                parts.append(e(p["artist"]))
            license_name = p.get("license", "")
            cc = re.fullmatch(r"CC (BY(?:-SA)?) (2\.0|3\.0|4\.0)", license_name)
            if cc:
                url = f"https://creativecommons.org/licenses/{cc[1].lower()}/{cc[2]}/"
                parts.append(f'<a href="{url}">{e(license_name)}</a>')
            elif license_name == "CC0":
                parts.append('<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>')
            elif license_name:
                parts.append(e(license_name))
            credit = "<br><small>" + " · ".join(parts) + "</small>"
        rows.append(
            f'<figure><img src="photodots/{e(p["file"])}" alt="{e(p["name"])}" loading="lazy">'
            f'<figcaption><b>{e(p["name"])}</b><br>{e(p["category"])}<br>'
            f'<small>{e(p["caption"])}</small>{credit}</figcaption></figure>\n'
        )
    return HEAD.replace("{count}", str(len(photos))) + "".join(rows) + TAIL


if __name__ == "__main__":
    photos = json.loads((EDITION / "photodots.json").read_text(encoding="utf-8"))
    page = render(photos)
    target = EDITION / "photodots.html"
    if "--check" in sys.argv[1:]:
        if target.read_text(encoding="utf-8") != page:
            sys.exit("photodots.html が photodots.json と合っていません。tools/make-nishio-photodots-html.py で作りなおしてください")
        print(f"photodots.html は photodots.json（{len(photos)}枚）と合っています")
    else:
        target.write_text(page, encoding="utf-8")
        print(f"{target} を {len(photos)} 枚で作りなおしました")
