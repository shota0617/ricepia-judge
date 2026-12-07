# にしおさんぽGO：ご当地カード（写真ドット）の もとの 写真の 作者・ライセンスの 一覧を、遊ぶ 人が 見られる ページに する
#   python3 tools/make-photodot-credits.py        （--check：今の ページが 台帳と 合って いるか だけ 見る）
# もと：nishio-go/photodots.json（台帳）　出力：nishio-go/photodot-credits.html（せっていの 出典・カードの 下から リンク）
# CC BY・CC BY-SA の 写真は、作者と ライセンスを 見える 所に 出す のが 使う 条件。CC BY-SA は 加工した もの（ドット絵）も 同じ ライセンス。
# 安全：台帳の 文字は ぜんぶ html.escape。リンクは https で 決まった サイトの とき だけ（ほかは 文字の まま）。ライセンスが 無い 写真は 載せず、数 だけ 書く。
import html, json, os, re, sys

ROOT = os.path.join(os.path.dirname(__file__), '..')
SRC = os.path.join(ROOT, 'nishio-go', 'photodots.json')
OUT = os.path.join(ROOT, 'nishio-go', 'photodot-credits.html')
HOSTS = {'commons.wikimedia.org', 'cyberjapandata.gsi.go.jp', 'openphoto.app', 'www.flickr.com', 'www.cbr.mlit.go.jp', 'dl.ndl.go.jp', 'www.mikawa.pa.cbr.mlit.go.jp',
         'www.inaturalist.org', 'panoramax.osm.tw', 'chubu.env.go.jp', 'www.kaiho.mlit.go.jp', 'nlftp.mlit.go.jp', 'www.mlit.go.jp'}
LICENSE_URL = {
    'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/deed.ja', 'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/deed.ja',
    'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/deed.ja', 'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/deed.ja',
    'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/deed.ja', 'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/deed.ja',
    'CC0': 'https://creativecommons.org/publicdomain/zero/1.0/deed.ja',
}
e = html.escape


def clean(v):
    return re.sub(r'\s+', ' ', re.sub(r'[\x00-\x1f\x7f\xa0]+', ' ', str(v or ''))).strip()


def safe_source(u):
    if not isinstance(u, str) or len(u) > 600 or re.search(r'[\s<>"\'`\\]', u):
        return ''
    m = re.match(r'^https://([a-z0-9.-]+)/\S*$', u)
    return u if m and m.group(1) in HOSTS else ''


def build():
    items = json.load(open(SRC, encoding='utf-8'))
    rows, held, n = {}, 0, 0
    for it in items:
        lic = clean(it.get('license'))[:40]
        if not lic:
            held += 1
            continue
        href = safe_source(it.get('source'))
        who = clean(it.get('artist'))[:60] or ('もとの ページに 記載' if href else '作者 不明')
        name = e(clean(it.get('name'))[:60])
        name_h = f'<a href="{e(href)}" target="_blank" rel="noopener noreferrer">{name}</a>' if href else name
        rows.setdefault(lic, []).append(f'<li>{name_h} — {e(who)}（{e(lic)}）</li>')
        n += 1
    order = sorted(rows, key=lambda k: (-len(rows[k]), k))
    def head(k):   # ライセンスの 説明の ページは 見出しに 1回 だけ
        lu = LICENSE_URL.get(k)
        return f'<a href="{e(lu)}" target="_blank" rel="noopener">{e(k)}</a>' if lu else e(k)
    body = ''.join(f'<h2>{head(k)}（{len(rows[k])}枚）</h2>\n<ul>\n' + '\n'.join(rows[k]) + '\n</ul>\n' for k in order)
    return f'''<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>ご当地カードの もとの 写真｜にしおさんぽGO</title>
<meta name="description" content="お散歩ゲーム「にしおさんぽGO」（運営：近藤米穀店 らいすぴあ）の、ご当地カード（ドット絵）の もとに した 写真の 作者と ライセンスの 一覧です。"/>
<meta name="theme-color" content="#2f5d3a"/>
<!-- このページは tools/make-photodot-credits.py が nishio-go/photodots.json から 作ります。直接は 直さない -->
<style>
  :root {{ --green: #2f5d3a; --ink: #1f2a22; --sub: #5d6b60; --bg: #f6f4ec; }}
  * {{ box-sizing: border-box; }}
  body {{ margin: 0; background: var(--bg); color: var(--ink); font-family: system-ui, -apple-system, "Hiragino Sans", "Noto Sans JP", sans-serif; line-height: 1.8; }}
  header {{ background: var(--green); color: #fff; padding: 14px 16px; }}
  header a {{ color: #fff; }}
  main {{ max-width: 760px; margin: 0 auto; padding: 16px 16px 48px; }}
  h1 {{ font-size: 22px; margin: 8px 0 4px; }}
  h2 {{ font-size: 16px; margin: 24px 0 6px; padding-left: 10px; border-left: 4px solid var(--green); }}
  p, li {{ font-size: 14px; }}
  ul {{ padding-left: 1.2em; margin: 0; }}
  .date {{ color: var(--sub); font-size: 13px; margin: 0 0 16px; }}
  a {{ color: #1d5fb8; overflow-wrap: anywhere; }}
</style>
</head>
<body>
<header><a href="../nishio-go.html">← にしおさんぽGO にもどる</a></header>
<main>
  <h1>ご当地カードの もとの 写真</h1>
  <p class="date">対象：お散歩ゲーム「にしおさんぽGO」／運営：近藤米穀店 らいすぴあ／写真 {n} 枚</p>
  <p>ご当地カードの 絵は、下の 写真を ドット絵に 加工した もの です（色と 形を 変えて います）。名前を 押すと もとの 写真の ページが 開きます。</p>
  <p>CC BY-SA の 写真から 作った ドット絵は、もとの 写真と 同じ ライセンス（CC BY-SA）で 使えます。国土地理院・国土交通省 などの 写真は、それぞれの 機関の 資料を 加工して 作成 しました。</p>
{body}</main>
</body>
</html>
''', n, held


if __name__ == '__main__':
    page, n, held = build()
    if '--check' in sys.argv:
        ok = os.path.exists(OUT) and open(OUT, encoding='utf-8').read() == page
        print('ok' if ok else 'ちがう：python3 tools/make-photodot-credits.py で 作りなおす')
        sys.exit(0 if ok else 1)
    open(OUT, 'w', encoding='utf-8').write(page)
    print(f'{OUT}：{n} 枚（ライセンスが 無くて 載せない {held} 枚）')
