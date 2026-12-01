# さんぽGO 各市版の OGP 画像（1200×630）を作る：python3 tools/make-ogp-city.py --logo logo.png --shot shot.png --city 岡崎 --bg1 '#382751' --bg2 '#5a4083' --out okazaki-go/ogp.png
# 作りは にしお版 ogp.png と同じ：左にタイトルロゴ＋ひとこと＋特徴チップ＋店の名前、右にプレイ画像を入れたスマホ。
# 背景はプレイ画像を暗く敷く。ロゴ PNG は tools/make-logo-city.py --png で作ったものを使う。
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

args = sys.argv[1:]
def opt(name):
    return args[args.index(name) + 1]
LOGO, SHOT, CITY, OUT = opt('--logo'), opt('--shot'), opt('--city'), opt('--out')
BG1, BG2 = opt('--bg1'), opt('--bg2')

W, H = 1200, 630
FONT = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
def font(size):
    return ImageFont.truetype(FONT, size)

def hx(c):
    c = c.lstrip('#')
    return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4))

# 背景：縦グラデーション＋プレイ画像を暗く敷く
bg = Image.new('RGB', (W, H))
top, bot = hx(BG1), hx(BG2)
for y in range(H):
    t = y / H
    ImageDraw.Draw(bg).line([(0, y), (W, y)], fill=tuple(int(top[i] + (bot[i] - top[i]) * t) for i in range(3)))
shot = Image.open(SHOT).convert('RGB')
# 背景に敷く分は、画面上の見出し帯（ロゴが二重に見える）を除いて使う
shot_bg = shot.crop((0, int(shot.height * 0.09), shot.width, shot.height))
sw, sh = shot_bg.size
scale = max(W / sw, H / sh)
shot_big = shot_bg.resize((int(sw * scale) + 1, int(sh * scale) + 1)).filter(ImageFilter.GaussianBlur(3))
shot_dark = shot_big.point(lambda v: int(v * 0.28))
bg.paste(shot_dark, (0, 0))
img = bg.convert('RGBA')
d = ImageDraw.Draw(img, 'RGBA')

# タイトルロゴ（左上）。プレビュー PNG の地色（四隅の色）を透明にする
logo = Image.open(LOGO).convert('RGBA')
key = logo.getpixel((0, 0))[:3]
px = logo.load()
for yy in range(logo.height):
    for xx in range(logo.width):
        if px[xx, yy][:3] == key:
            px[xx, yy] = (0, 0, 0, 0)
lw = 660
logo = logo.resize((lw, int(logo.height * lw / logo.width)), Image.LANCZOS)
img.alpha_composite(logo, (44, 56))

# ひとこと
d.text((48, 218), 'スマホを傾けると、', font=font(54), fill=(255, 255, 255, 255))
d.text((48, 288), f'お米がころころ{CITY}のめいろ', font=font(54), fill=(255, 217, 120, 255))

# 特徴チップ
chips = ['本物の道の めいろ', f'ゴールは {CITY}の名所', '無料・登録なし']
cf = font(27)
cx, cy = 48, 392
for label in chips:
    tw = d.textlength(label, font=cf)
    wch = int(tw) + 44
    if cx + wch > 700:
        cx, cy = 48, cy + 64
    d.rounded_rectangle([cx, cy, cx + wch, cy + 50], radius=25, fill=(0, 0, 0, 90), outline=(255, 255, 255, 190), width=2)
    d.text((cx + 22, cy + 9), label, font=cf, fill=(255, 255, 255, 255))
    cx += wch + 14

# 店の名前
d.text((48, 566), '西尾のお米屋さん らいすぴあ・近藤米穀店 がお届け', font=font(25), fill=(255, 255, 255, 200))

# 右：スマホ（プレイ画像入り）
phone_h = 600
phone_w = int(phone_h * shot.width / shot.height)
frame = Image.new('RGBA', (phone_w + 24, phone_h + 24), (0, 0, 0, 0))
fd = ImageDraw.Draw(frame)
fd.rounded_rectangle([0, 0, phone_w + 23, phone_h + 23], radius=46, fill=(12, 12, 12, 255))
inner = shot.resize((phone_w, phone_h), Image.LANCZOS).convert('RGBA')
mask = Image.new('L', (phone_w, phone_h), 0)
ImageDraw.Draw(mask).rounded_rectangle([0, 0, phone_w - 1, phone_h - 1], radius=36, fill=255)
frame.paste(inner, (12, 12), mask)
frame = frame.rotate(4, expand=True, resample=Image.BICUBIC)
img.alpha_composite(frame, (W - frame.width - 28, 26))

# 赤いバッジ
badge = Image.new('RGBA', (330, 84), (0, 0, 0, 0))
bd = ImageDraw.Draw(badge)
bd.rounded_rectangle([2, 2, 327, 81], radius=16, fill=(230, 0, 18, 255))
bt = '無料・スマホで'
bf = font(38)
bd.text(((330 - bd.textlength(bt, font=bf)) / 2, 18), bt, font=bf, fill=(255, 255, 255, 255))
badge = badge.rotate(5, expand=True, resample=Image.BICUBIC)
img.alpha_composite(badge, (W - frame.width - 66, H - 108))

img.convert('RGB').save(OUT)
print(f'{OUT}: 1200x630')
