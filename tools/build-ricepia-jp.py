# ricepia.jp のトップページの「らいすぴあのゲーム」の欄に、あんじょうさんぽGO・へきなんさんぽGO のカードを入れる
#   python3 tools/build-ricepia-jp.py [もとの index.html] [出力先]
#   （省略時は ricepia-jp/current.html → ricepia-jp/index.html）
# いまのトップページは、ゲームの紹介が「games-compact」の欄（にしおさんぽGO のカード1枚。2026-11-29 店主決定）になっている。
# その欄の中の、にしおさんぽGO のカードのすぐ下に ricepia-jp/games-city.html を入れる。ほかの所は 1文字も変えない。
# すでに入っているときは、いったん取り除いてから入れ直す（何度実行しても1つずつだけになる）。
# 前の大きなお知らせ欄（game-section.html・tractor-section.html）は、もう入れない（2026-11-29 に紹介から外したため）。
# games-compact の欄が見つからない・形が変わっているときは、何も書かずに止まる。
import os, re, sys

ROOT = os.path.join(os.path.dirname(__file__), '..', 'ricepia-jp')
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'current.html')
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, 'index.html')
END = '  </div>\n</section>\n<!-- games-compact:end -->'

html = open(src, encoding='utf-8', newline='').read()
cards = open(os.path.join(ROOT, 'games-city.html'), encoding='utf-8').read().strip('\n')
html = re.sub(r'<!-- games-city:start.*?<!-- games-city:end -->\n', '', html, flags=re.S)
if html.count('<!-- games-compact:start') != 1 or html.count(END) != 1:
    sys.exit('「らいすぴあのゲーム」の欄（games-compact）が 1か所 見つかりません。ページの作りが変わったので、入れる場所を見直してください')
block = html[html.index('<!-- games-compact:start'):html.index(END)]
if block.count('<article class="rp-games__card"') != 1 or 'にしおさんぽGO' not in block or not block.rstrip().endswith('</article>'):
    sys.exit('games-compact の欄の中が、にしおさんぽGO のカード1枚ではありません。ページの作りが変わったので、見直してください')
# にしおさんぽGO のカード（欄の 1枚め）は、ricepia-jp/games-nishio.html に まるごと 置きかえる（名前をタイトルロゴに、
# カードの右がわを メインカラーの緑で ぬる。2026-12-01 店主「西尾散歩もタイトルロゴを。それぞれメインカラーを」「メインカラーはっきりつける」）。
# 絵と「あそぶ」の行き先が 知って いる 形の ときだけ 置きかえる
nishio = ''.join(l for l in open(os.path.join(ROOT, 'games-nishio.html'), encoding='utf-8').read().splitlines(True) if not l.startswith('<!--')).rstrip('\n')
a, b = block.index('    <article class="rp-games__card"'), block.rindex('</article>') + len('</article>')
old = block[a:b]
# 2026-12-08 店主「西尾版の絵も変更して」：絵を go.ricepia.jp の nishio-go/shots/play.webp（カードGET の 画面）に した。
# いまの カードの 絵は、前の games_nishio_play.webp か、新しい 絵の どちらか で ある こと
PLAY_OLD, PLAY_NEW = '<img src="games_nishio_play.webp"', '<img src="https://go.ricepia.jp/nishio-go/shots/play.webp"'
LINK = 'href="https://go.ricepia.jp/?utm_source=ricepia.jp&amp;utm_medium=referral&amp;utm_campaign=homepage"'
if (PLAY_OLD not in old and PLAY_NEW not in old) or PLAY_NEW not in nishio or LINK not in old or LINK not in nishio:
    sys.exit('にしおさんぽGO のカードの形が変わっています。見直してください')
html = html.replace(block, block[:a] + nishio + block[b:])
html = html.replace(END, cards + '\n' + END)
# 商品紹介欄（ricepia-jp/products-section.html）を、のし餅の欄のすぐ下（「夢しずくとあきたこまち」欄のすぐ上）に入れる
PRODUCTS_ANCHOR = '<section id="rice-outline-compare"'
products = open(os.path.join(ROOT, 'products-section.html'), encoding='utf-8').read().strip()
html = re.sub(r'<!-- products:start -->.*?<!-- products:end -->\n?', '', html, flags=re.S)
if html.count(PRODUCTS_ANCHOR) != 1:
    sys.exit(f'「{PRODUCTS_ANCHOR}」が {html.count(PRODUCTS_ANCHOR)} か所あります（1か所のはず）。ページの作りが変わったので、入れる場所を見直してください')
html = html.replace(PRODUCTS_ANCHOR, products + '\n' + PRODUCTS_ANCHOR)

# 売り出しチラシ（ricepia-jp/flyer-section.html）を、ページの一番上（<body> のすぐ下）に入れる
flyer = open(os.path.join(ROOT, 'flyer-section.html'), encoding='utf-8').read().strip()
html = re.sub(r'<!-- flyer:start -->.*?<!-- flyer:end -->\n?', '', html, flags=re.S)
if html.count('<body>') != 1:
    sys.exit('「<body>」が 1 か所ではありません。ページの作りが変わったので、入れる場所を見直してください')
html = html.replace('<body>', '<body>\n' + flyer, 1)
with open(out, 'w', encoding='utf-8', newline='') as f:
    f.write(html)
print(f'{out}: {len(html.encode())} bytes')
