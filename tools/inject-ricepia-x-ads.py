#!/usr/bin/env python3
"""ricepia.jp の HTML の <head> に X広告の計測タグを1回だけ入れる。

  python3 tools/inject-ricepia-x-ads.py [HTML ...]
  （省略時は ricepia-jp/ 以下の、<head> がある HTML）

すでに同じ印があるときは入れ直さない。お知らせ欄の部品など <head> が無いファイルは飛ばす。
"""
import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SITE = os.path.join(ROOT, 'ricepia-jp')
SNIPPET_PATH = os.path.join(SITE, 'x-ads-snippet.html')
START = '<!-- X conversion tracking base code -->'
END = '<!-- End X conversion click events -->'


def snippet():
    text = open(SNIPPET_PATH, encoding='utf-8').read().strip('\n')
    if START not in text or END not in text:
        sys.exit('x-ads-snippet.html の印が足りません')
    return text


def inject(html, block):
    if START in html:
        # すでに入っているときは、古い塊を新しい塊に置きかえて1つだけにする
        start = html.index(START)
        end = html.find(END, start)
        if end < 0:
            sys.exit('X広告タグの終わりの印がありません')
        end += len(END)
        html = html[:start] + block + html[end:]
        # 重複があれば後ろを消す
        while html.count(START) > 1:
            second = html.index(START, html.index(START) + len(START))
            second_end = html.find(END, second)
            if second_end < 0:
                break
            second_end += len(END)
            html = html[:second] + html[second_end:]
        return html
    lower = html.lower()
    idx = lower.rfind('</head>')
    if idx < 0:
        return None
    insert = block + '\n'
    # </head> の直前が改行でなければ改行を足す
    prefix = html[:idx]
    if prefix and not prefix.endswith('\n'):
        insert = '\n' + insert
    return prefix + insert + html[idx:]


def iter_default_files():
    for dirpath, dirnames, filenames in os.walk(SITE):
        dirnames[:] = [d for d in dirnames if d not in ('.git', 'products')]
        for name in filenames:
            if name.endswith('.html') and name != 'x-ads-snippet.html':
                yield os.path.join(dirpath, name)


def main(argv):
    block = snippet()
    paths = argv[1:] or list(iter_default_files())
    changed = 0
    skipped = 0
    for path in paths:
        html = open(path, encoding='utf-8', newline='').read()
        new = inject(html, block)
        if new is None:
            skipped += 1
            print(f'skip (no <head>): {os.path.relpath(path, ROOT)}')
            continue
        if new != html:
            with open(path, 'w', encoding='utf-8', newline='') as f:
                f.write(new)
            changed += 1
            print(f'updated: {os.path.relpath(path, ROOT)}')
        else:
            print(f'unchanged: {os.path.relpath(path, ROOT)}')
    print(f'changed={changed} skipped={skipped}')


if __name__ == '__main__':
    main(sys.argv)
