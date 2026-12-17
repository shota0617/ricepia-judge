# さんぽGO 各市版のタイトルロゴ（ドット絵の SVG）を作る：python3 tools/make-logo-city.py --kana おかざきさんぽ --label おかざきさんぽGO --out okazaki-go/logo-title.svg [--png preview.png]
# 作りは にしお版（tools/make-logo.py）とまったく同じ：太い丸ゴシック M PLUS Rounded 1c Black（SIL OFL。tools/fonts/m-plus-rounded-1c/）を
# ぼかさずにドットで描き、黒ふち・深い緑の影をつける。かなは お米の白 → 稲穂の金色、1文字ごとに上下にずらす。
# GO の O は 主人公のお米（nishio-go/art/rice-logo.png。どの市版も主人公は同じ あいちのかおりの米粒）で、頭から芽が出ている。
# 横幅は文字数に合わせて自動（高さは にしお版と同じ40）。違うのは市の名前だけ。
# --icon：左に まちの しるし（nishio-go/art/area-<id>.png。ゲームの 地区の 絵と 同じ Blender の ドット絵）を 黒ふち・影つきで 置く（2026-12-16 店主「タイトルロゴにご当地感をだして」）。
#   西尾＝抹茶・岡崎＝お城・碧南＝にんじん・蒲郡＝竹島・高浜＝鬼瓦・幸田＝筆柿（tools/blender/pixel-art.py の area_*）
#   安城＝七夕の 笹かざり（--icon tanabata。この ファイルの 中で ドットを 描く。安城七夕まつり：anjo-go/matsuri.js の 出典）
# --color：かなの 色を まちの 色に（店主 2026-12-16「ご当地人なら誰でもわかるタイトルロゴ」）。
#   matcha＝抹茶の 緑・gold＝金のしゃちほこ・tanzaku＝短冊の 5色（1文字ずつ）・carrot＝にんじん・sea＝海の 青・kawara＝いぶし瓦の 銀・kaki＝柿
import os
import sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(__file__)
FONTS = os.path.join(HERE, 'fonts', 'm-plus-rounded-1c')
KANA_FONT = ImageFont.truetype(os.path.join(FONTS, 'm-plus-rounded-1c-119-900-normal.woff'), 34)
LATIN_FONT = ImageFont.truetype(os.path.join(FONTS, 'm-plus-rounded-1c-latin-900-normal.woff'), 42)
RICE = os.path.join(HERE, '..', 'nishio-go', 'art', 'rice-logo.png')

args = sys.argv[1:]
def opt(name, default=None):
    return args[args.index(name) + 1] if name in args else default
KANA_TEXT = opt('--kana')
LABEL = opt('--label')
OUT = opt('--out')
PNG = opt('--png')
ICON = opt('--icon')
COLOR = opt('--color', 'gold')
# かなの 色（上 → 下の 4だん）。gold は もとの お米の白 → 稲穂の金色
PALETTES = {
    'gold': ['#ffffff', '#fff4d6', '#ffd978', '#f2b23a'],
    'matcha': ['#f4ffe6', '#cfeaa0', '#94c95a', '#5f9a32'],
    'carrot': ['#fff3e2', '#ffc98a', '#ff9a3c', '#e8701a'],
    'sea': ['#f2fbff', '#b9e6ff', '#5fb8f0', '#2a86cf'],
    'kawara': ['#ffffff', '#dfe4ea', '#aeb7c2', '#7d8896'],
    'kaki': ['#fff1e6', '#ffb98a', '#f57d3a', '#d4561c'],
}
TANZAKU = [['#fff0f0', '#ff9a9a', '#f0504a', '#c8322e'], ['#fffbe0', '#ffe98a', '#ffd23a', '#e8a91a'],
           ['#eef6ff', '#a8d0ff', '#4f97f0', '#2d68c8'], ['#effff0', '#a9e8a0', '#56c25a', '#2f913a'],
           ['#f7efff', '#d2b2ff', '#a073e8', '#7448c2']]   # 赤・黄・青・緑・むらさき（五色の 短冊）

# 七夕の 笹かざり（ドットで 描く。笹の 葉の かさ・まっすぐな 幹・左右に 2本ずつ 下がる 太い 短冊（赤・黄・青・むらさき）と 吹き流し）
def tanabata():
    c = {}
    def put(x, y, col):
        c[(x, y)] = col
    def rect(x0, y0, w, h, col, edge='#000000'):
        for x in range(x0, x0 + w):
            for y in range(y0, y0 + h):
                put(x, y, edge if x in (x0, x0 + w - 1) or y in (y0, y0 + h - 1) else col)
    # 葉の かさ（上の 三角）
    for y in range(0, 12):
        half = 2 + y
        for x in range(15 - half, 15 + half + 1):
            edge = x in (15 - half, 15 + half) or y == 11
            put(x, y, '#000000' if edge else ('#9be07a' if (x + y) % 5 == 0 else '#3f9a3e' if (x * 3 + y) % 7 < 2 else '#56b84a'))
    # 幹
    for y in range(12, 38):
        put(14, y, '#000000'); put(15, y, '#7cc35a'); put(16, y, '#3f8f3a'); put(17, y, '#000000')
    put(15, 37, '#000000'); put(16, 37, '#000000')
    # 短冊（5×13。ひもは 1マス）
    for x0, y0, col, hi in ((1, 13, '#f0504a', '#ff9a9a'), (8, 16, '#ffd23a', '#ffe98a'), (19, 15, '#4f97f0', '#a8d0ff'), (25, 12, '#a073e8', '#d2b2ff')):
        rect(x0, y0, 5, 13, col)
        for y in range(y0 + 1, y0 + 12):
            put(x0 + 1, y, hi)
        put(x0 + 2, y0 - 1, '#000000')
    # 吹き流し（白と 赤の しま）
    rect(9, 30, 4, 7, '#ffffff')
    for y in (32, 34):
        put(10, y, '#f0504a'); put(11, y, '#f0504a')
    return c

assert KANA_TEXT and LABEL and OUT, 'usage: --kana <かな> --label <表示名> --out <出力svg> [--png <プレビューpng>]'


def glyph(ch, font):
    img = Image.new('1', (80, 80), 0)
    d = ImageDraw.Draw(img)
    d.fontmode = '1'
    d.text((10, 10), ch, font=font, fill=1)
    px = img.load()
    cells = {(x, y) for x in range(80) for y in range(80) if px[x, y]}
    return shift(cells, -min(x for x, _ in cells), -min(y for _, y in cells))


def shift(cells, dx, dy):
    return {(x + dx, y + dy) for x, y in cells}


def dilate(cells, r=1):
    return {(x + i, y + j) for x, y in cells for i in range(-r, r + 1) for j in range(-r, r + 1) if abs(i) + abs(j) <= r + (r > 1)}


def bbox(cells):
    xs, ys = [c[0] for c in cells], [c[1] for c in cells]
    return min(xs), min(ys), max(xs), max(ys)


canvas = {}


def paint(cells, color):
    for c in cells:
        canvas[c] = color


# 0) まちの しるし（あれば）：絵の 中身だけ 切りだし、下を 文字の 線に そろえて 左に 置く
BASE = 37
x = 3
icon_cells = {}
if ICON == 'tanabata':
    icon_cells = tanabata()
elif ICON:
    im = Image.open(os.path.join(HERE, '..', 'nishio-go', 'art', 'area-' + ICON + '.png')).convert('RGBA')
    ipx = im.load()
    icon_cells = {(i, j): '#%02x%02x%02x' % ipx[i, j][:3] for i in range(im.width) for j in range(im.height) if ipx[i, j][3] > 128}
if icon_cells:
    ix0, iy0, ix1, iy1 = bbox(set(icon_cells))
    icon_cells = {(i - ix0 + x, j - iy1 + BASE + 1): c for (i, j), c in icon_cells.items()}
    x = bbox(set(icon_cells))[2] + 5

# 1) かな：1文字ずつ並べ、上下に 2マスずつ ずらす
kana_cells = []
for i, ch in enumerate(KANA_TEXT):
    g = glyph(ch, KANA_FONT)
    gx0, gy0, gx1, gy1 = bbox(g)
    g = shift(g, x, BASE - gy1 + (0 if i % 2 == 0 else -2))
    kana_cells.append(g)
    x = bbox(g)[2] + 3
kana = set().union(*kana_cells)

# 2) GO の G（大きめ・抹茶の緑）
G = glyph('G', LATIN_FONT)
gx0, gy0, gx1, gy1 = bbox(G)
G = shift(G, x + 2, BASE - gy1)
x = bbox(G)[2] + 3

# 3) 影（深い緑）→ 黒ふち（2マス）→ 文字の色
letters = kana | G
outline = dilate(letters, 2)
paint(shift(outline, 2, 2) | shift(outline, 1, 1), '#1f4d2b')
paint(outline, '#000000')
for n, cells in enumerate(kana_cells):
    pal = TANZAKU[n % len(TANZAKU)] if COLOR == 'tanzaku' else PALETTES[COLOR]
    y0, y1 = bbox(cells)[1], bbox(cells)[3]
    for cx, cy in cells:
        t = (cy - y0) / max(1, y1 - y0)
        canvas[(cx, cy)] = pal[0] if t < 0.28 else pal[1] if t < 0.55 else pal[2] if t < 0.8 else pal[3]
y0, y1 = bbox(G)[1], bbox(G)[3]
for cx, cy in G:
    t = (cy - y0) / max(1, y1 - y0)
    canvas[(cx, cy)] = '#e9ffd6' if t < 0.2 else '#9bdc6b' if t < 0.5 else '#5cb043' if t < 0.8 else '#2f8a3a'

# 3b) まちの しるし：お米と 同じく 1マスの 黒ふち と 深い緑の 影
if icon_cells:
    iset = set(icon_cells)
    ioutline = dilate(iset, 1)
    paint(shift(ioutline, 2, 2) | shift(ioutline, 1, 1), '#1f4d2b')
    paint(ioutline - iset, '#000000')
    for c, col in icon_cells.items():
        canvas[c] = col

# 4) O：主人公のお米（rice-logo.png の 2行め1コマめ、32×32）
rice = Image.open(RICE).convert('RGBA').crop((0, 32, 32, 64))
rpx = rice.load()
rcells = {(i, j): '#%02x%02x%02x' % rpx[i, j][:3] for i in range(32) for j in range(32) if rpx[i, j][3] > 128}
rx0, ry0, rx1, ry1 = bbox(set(rcells))
ox, oy = x - rx0, BASE + 1 - ry1
rset = shift(set(rcells), ox, oy)
routline = dilate(rset, 1)
paint(shift(routline, 2, 2) | shift(routline, 1, 1), '#1f4d2b')
paint(routline - rset, '#000000')
for (i, j), c in rcells.items():
    canvas[(i + ox, j + oy)] = c

# 5) 芽（ふた葉）
SPROUT = ['.kk...kk.', 'kllk.kLLk', 'klllkLLLk', '.kllkLLk.', '..kkskk..', '....s....', '....s....']
top = bbox(rset)[1]
sx = (bbox(rset)[0] + bbox(rset)[2]) // 2 - 4 + 2
for j, row in enumerate(SPROUT):
    for i, ch in enumerate(row):
        if ch != '.':
            canvas[(sx + i, top - len(SPROUT) + 1 + j)] = {'k': '#000000', 'l': '#9bdc6b', 'L': '#4fa83d', 's': '#2f7a34'}[ch]

# 6) 中身に合わせて幅を決め（高さは40固定）、まん中に置いて SVG に書き出す
mx, my, Mx, My = bbox(set(canvas))
W, H = (Mx - mx + 1) + 12, max(40, My - my + 1 + 2)   # しるしが 高い ときだけ 少し 高く
dx, dy = (W - (Mx - mx + 1)) // 2 - mx, (H - (My - my + 1)) // 2 - my
paths = {}
for y in range(my, My + 1):
    x = mx
    while x <= Mx:
        c = canvas.get((x, y))
        if not c:
            x += 1
            continue
        s = x
        while x + 1 <= Mx and canvas.get((x + 1, y)) == c:
            x += 1
        paths.setdefault(c, []).append(f'M{s + dx} {y + dy}h{x - s + 1}v1h-{x - s + 1}z')
        x += 1
body = '\n'.join(f'<path fill="{c}" d="{"".join(d)}"/>' for c, d in paths.items())
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W * 2}" height="{H * 2}" '
       f'shape-rendering="crispEdges" role="img" aria-label="{LABEL}">\n'
       f'<!-- {LABEL} タイトルロゴ（tools/make-logo-city.py で生成。文字は M PLUS Rounded 1c（SIL OFL）、O は 主人公のお米 nishio-go/art/rice-logo.png'
       + (('、左の しるしは 七夕の 笹かざり（この ツールで ドットを 描く）' if ICON == 'tanabata' else f'、左の しるしは nishio-go/art/area-{ICON}.png') if ICON else '')
       + (f'、かなの 色は {COLOR}' if COLOR != 'gold' else '') + '） -->\n'
       + body + '\n</svg>\n')
out_path = os.path.join(HERE, '..', OUT)
with open(out_path, 'w') as f:
    f.write(svg)
print(f'{OUT}: content {Mx - mx + 1}x{My - my + 1} px in {W}x{H}, {len(paths)} colors, {len(svg)} bytes')

if PNG:
    scale = 4
    img = Image.new('RGB', (W * scale, H * scale), (247, 243, 234))
    dr = ImageDraw.Draw(img)
    for (cx, cy), c in canvas.items():
        X, Y = (cx + dx) * scale, (cy + dy) * scale
        dr.rectangle([X, Y, X + scale - 1, Y + scale - 1], fill=c)
    img.save(PNG)
    print(f'preview: {PNG}')
