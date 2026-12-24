#!/usr/bin/env python3
"""公開中の ricepia.jp の HTML を ricepia-jp/ に写し、X広告タグを入れる。

トップ（/）は既存の current.html / index.html を使うので上書きしない。
Cloudflare が端で足す beacon は元のファイルに無いので除く。
本番へは上げない。
"""
import os
import re
import ssl
import sys
import urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SITE = os.path.join(ROOT, 'ricepia-jp')
UA = {'User-Agent': 'Mozilla/5.0 (ricepia-jp x-ads sync)'}
CF_BEACON = re.compile(
    r'\s*<script type="module" src="https://static\.cloudflareinsights\.com/beacon\.min\.js/[^"]+"[^>]*></script>',
    re.I,
)

# sitemap.xml（2026-12-24）と、サイトマップに無い公開HTML
PAGES = [
    'https://ricepia.jp/shomai/',
    'https://ricepia.jp/pt/',
    'https://ricepia.jp/vn/',
    'https://ricepia.jp/id/',
    'https://ricepia.jp/area/',
    'https://ricepia.jp/area/nishio.html',
    'https://ricepia.jp/area/hekinan.html',
    'https://ricepia.jp/area/anjo.html',
    'https://ricepia.jp/area/takahama.html',
    'https://ricepia.jp/area/okazaki.html',
    'https://ricepia.jp/area/kariya.html',
    'https://ricepia.jp/area/chiryu.html',
    'https://ricepia.jp/area/kota.html',
    'https://ricepia.jp/pt/area/nishio.html',
    'https://ricepia.jp/pt/area/hekinan.html',
    'https://ricepia.jp/pt/area/takahama.html',
    'https://ricepia.jp/pt/area/chiryu.html',
    'https://ricepia.jp/pt/area/anjo.html',
    'https://ricepia.jp/vn/area/nishio.html',
    'https://ricepia.jp/vn/area/hekinan.html',
    'https://ricepia.jp/vn/area/takahama.html',
    'https://ricepia.jp/vn/area/chiryu.html',
    'https://ricepia.jp/vn/area/anjo.html',
    'https://ricepia.jp/id/area/nishio.html',
    'https://ricepia.jp/id/area/hekinan.html',
    'https://ricepia.jp/id/area/takahama.html',
    'https://ricepia.jp/id/area/chiryu.html',
    'https://ricepia.jp/id/area/anjo.html',
    'https://ricepia.jp/column/',
    'https://ricepia.jp/column/shinmai-itsu-2026.html',
    'https://ricepia.jp/column/aichi-koshihikari.html',
    'https://ricepia.jp/column/musenmai-oishii.html',
    'https://ricepia.jp/column/kome-30kg-hokan.html',
    'https://ricepia.jp/column/kome-doko-de-kau.html',
    'https://ricepia.jp/column/shinmai-mizukagen.html',
    'https://ricepia.jp/column/genmai-bukazuki.html',
    'https://ricepia.jp/column/kome-mushi-taisaku.html',
    'https://ricepia.jp/column/kome-kilo-nedan.html',
    'https://ricepia.jp/column/drive-thru-komeya.html',
    'https://ricepia.jp/column/okome-gift.html',
    'https://ricepia.jp/column/kome-kau-hindo.html',
    'https://ricepia.jp/gyomu/',
    'https://ricepia.jp/seimai/',
    'https://ricepia.jp/pt/seimai/',
    'https://ricepia.jp/vn/seimai/',
    'https://ricepia.jp/id/seimai/',
    'https://ricepia.jp/drivethru/',
    'https://ricepia.jp/pt/drivethru/',
    'https://ricepia.jp/vn/drivethru/',
    'https://ricepia.jp/id/drivethru/',
    'https://ricepia.jp/about.html',
    'https://ricepia.jp/yukiwakamaru.html',
    'https://ricepia.jp/map/',
    'https://ricepia.jp/pt/map/',
    'https://ricepia.jp/vn/map/',
    'https://ricepia.jp/id/map/',
    'https://ricepia.jp/kakaku/',
    'https://ricepia.jp/404.html',
]


def dest_for(url):
    path = url.split('https://ricepia.jp', 1)[1]
    if path.endswith('/'):
        path = path + 'index.html'
    return os.path.join(SITE, path.lstrip('/'))


def fetch(url):
    req = urllib.request.Request(url, headers=UA)
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, context=ctx, timeout=30) as r:
        if r.status != 200:
            sys.exit(f'{url}: HTTP {r.status}')
        ctype = r.headers.get('content-type', '')
        if 'html' not in ctype:
            sys.exit(f'{url}: HTML ではない ({ctype})')
        return r.read().decode('utf-8')


def main():
    for url in PAGES:
        html = fetch(url)
        html = CF_BEACON.sub('', html)
        if '</head>' not in html.lower() and '</HEAD>' not in html:
            sys.exit(f'{url}: <head> がありません')
        dest = dest_for(url)
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        with open(dest, 'w', encoding='utf-8', newline='') as f:
            f.write(html)
        print(f'wrote {os.path.relpath(dest, ROOT)} ({len(html.encode())} bytes)')
    print(f'{len(PAGES)} pages')


if __name__ == '__main__':
    main()
