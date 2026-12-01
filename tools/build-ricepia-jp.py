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
# にしおさんぽGO のカードも、名前をタイトルロゴに、上の線と「あそぶ」を メインカラー（緑）にする（2026-12-01 店主「西尾散歩もタイトルロゴを。それぞれメインカラーを」）。
# 変えるのは games-compact の欄の中の 3か所だけ。もう変えてあれば そのまま（何度実行しても同じ）
NISHIO = '#2f5d3a'
LOGO = ('<img src="https://go.ricepia.jp/nishio-go/logo.svg" alt="にしおさんぽGO" width="272" height="40" loading="lazy" '
        'style="width:auto;max-width:100%;height:40px;aspect-ratio:auto;object-fit:contain;image-rendering:pixelated;display:block">')
new = block
new = new.replace('<article class="rp-games__card">', f'<article class="rp-games__card" style="border-top:4px solid {NISHIO}">', 1)
new = new.replace('<h3 class="rp-games__name">にしおさんぽGO</h3>', f'<h3 class="rp-games__name">{LOGO}</h3>', 1)
new = new.replace('<a class="rp-games__play" href="https://go.ricepia.jp/?', f'<a class="rp-games__play" style="background:{NISHIO}" href="https://go.ricepia.jp/?', 1)
for must in (f'style="border-top:4px solid {NISHIO}"', LOGO, f'<a class="rp-games__play" style="background:{NISHIO}"'):
    if new.count(must) != 1:
        sys.exit('にしおさんぽGO のカードの形が変わっています。見直してください')
html = html.replace(block, new)
html = html.replace(END, cards + '\n' + END)
with open(out, 'w', encoding='utf-8', newline='') as f:
    f.write(html)
print(f'{out}: {len(html.encode())} bytes')
