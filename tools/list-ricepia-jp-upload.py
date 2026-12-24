#!/usr/bin/env python3
"""本番へ上げる ricepia-jp のファイル一覧。トップ本体は公開中ページを土台にするので含めない。"""
import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SITE = os.path.join(ROOT, "ricepia-jp")
SKIP_NAMES = {
    "index.html",
    "current.html",
    "current.headers.txt",
    "deploy.txt",
    "README.md",
    "x-ads-snippet.html",
    "game-section.html",
    "tractor-section.html",
    "games-city.html",
    "games-nishio.html",
    "flyer-section.html",
    "products-section.html",
}
SKIP_DIRS = {"products", "kome365"}


def main():
    paths = []
    for dirpath, dirnames, filenames in os.walk(SITE):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for name in filenames:
            full = os.path.join(dirpath, name)
            rel = os.path.relpath(full, SITE)
            # ルートの index.html だけ飛ばす。drivethru/index.html などは上げる
            if rel in SKIP_NAMES or name in SKIP_NAMES - {"index.html"}:
                continue
            if name.endswith((".html", ".txt", ".xml")):
                paths.append(rel)
    for rel in sorted(paths):
        print(rel)


if __name__ == "__main__":
    main()
