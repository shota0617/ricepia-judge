# ricepia.jp のトップページに「お米のマインドマップ」（ricepia-jp/mindmap-section.html）を入れる
#   python3 tools/build-ricepia-jp.py [もとの index.html] [出力先]
# 2026-12-17 店主「のし餅セクションのすぐ下に追加して」：のし餅の欄（<section ... id="noshi-yoyaku" ...> 〜 </section>）の すぐ下に入れる。
# ほかの所は 1文字も変えない（このブランチでは、ゲームのカード・チラシ・商品欄は 入れ直さない）。
# すでに入っているときは、いったん取り除いてから入れ直す（何度実行しても1つだけになる）。
# のし餅の欄が 1か所 見つからない・閉じタグが見つからないときは、何も書かずに止まる。
import os, re, sys

ROOT = os.path.join(os.path.dirname(__file__), '..', 'ricepia-jp')
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'current.html')
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, 'index.html')

html = open(src, encoding='utf-8', newline='').read()
mm = open(os.path.join(ROOT, 'mindmap-section.html'), encoding='utf-8').read().strip('\n')
html = re.sub(r'<!-- kome-mindmap:start.*?<!-- kome-mindmap:end -->\n?', '', html, flags=re.S)
starts = [m.start() for m in re.finditer(r'<section\b[^>]*\bid="noshi-yoyaku"', html)]
if len(starts) != 1:
    sys.exit(f'のし餅の欄（id="noshi-yoyaku"）が {len(starts)} か所あります（1か所のはず）。ページの作りが変わったので、入れる場所を見直してください')
# のし餅の欄の 閉じタグを、入れ子の <section> を数えて さがす
pos, depth = starts[0], 0
for m in re.finditer(r'<section\b|</section>', html[pos:]):
    depth += 1 if m.group() != '</section>' else -1
    if depth == 0:
        end = pos + m.end()
        break
else:
    sys.exit('のし餅の欄の 閉じタグ（</section>）が 見つかりません')
html = html[:end] + '\n' + mm + html[end:]
with open(out, 'w', encoding='utf-8', newline='') as f:
    f.write(html)
print(f'{out}: {len(html.encode())} bytes')
