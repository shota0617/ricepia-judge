#!/usr/bin/env python3
# お米の 変身（かぶりもの）の 絵を 作る。8つの テーマ × 32×24 点 を よこに ならべた 1枚（nishio-go/rice-henshin.png）。
# 手で 決めた 形と 色 だけ（写真・ほかの 作品の 絵は 使わない。字・ロゴは 入れない）。何回 動かしても 同じ 絵に なる。
#   python3 tools/make-rice-henshin.py            → nishio-go/rice-henshin.png
#   python3 tools/make-rice-henshin.py preview.png → 8倍に のばした 見本も 書く
import sys
from pathlib import Path
from PIL import Image, ImageDraw

W, H = 32, 24
ORDER = ['castle', 'matcha', 'sea', 'jinja', 'station', 'shop', 'food', 'machi']
K = (38, 30, 46, 255)   # ふち


def outline(im):   # 絵の まわりに 1点の 濃い ふち
    src = im.load(); out = im.copy(); o = out.load()
    for y in range(H):
        for x in range(W):
            if src[x, y][3]:
                continue
            if any(0 <= x + dx < W and 0 <= y + dy < H and src[x + dx, y + dy][3] for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                o[x, y] = K
    return out


def castle(d):   # かぶと：紺の はち・金の くわがた・赤い しころ
    d.ellipse([8, 8, 23, 25], fill=(40, 52, 96, 255)); d.rectangle([8, 18, 23, 23], fill=(0, 0, 0, 0))
    d.rectangle([6, 17, 25, 19], fill=(178, 44, 44, 255)); d.rectangle([5, 20, 9, 22], fill=(178, 44, 44, 255)); d.rectangle([22, 20, 26, 22], fill=(178, 44, 44, 255))
    d.line([15, 16, 9, 4], fill=(245, 200, 30, 255), width=2); d.line([16, 16, 22, 4], fill=(245, 200, 30, 255), width=2)
    d.rectangle([14, 12, 17, 16], fill=(245, 200, 30, 255)); d.point([(12, 11), (19, 11)], fill=(90, 104, 150, 255))


def matcha(d):   # お茶の 葉：2まいの 若葉と しん
    d.polygon([(15, 21), (4, 12), (6, 5), (13, 9)], fill=(92, 158, 62, 255)); d.polygon([(16, 21), (27, 12), (25, 5), (18, 9)], fill=(70, 134, 50, 255))
    d.line([15, 20, 7, 8], fill=(180, 214, 120, 255)); d.line([16, 20, 24, 8], fill=(150, 196, 104, 255))
    d.polygon([(15, 20), (14, 6), (16, 2), (17, 6), (16, 20)], fill=(140, 196, 84, 255)); d.rectangle([13, 20, 18, 22], fill=(96, 124, 44, 255))


def sea(d):   # 船の ぼうし：白い 山・紺の おび・金の ぼたん
    d.ellipse([6, 6, 25, 20], fill=(250, 250, 246, 255)); d.rectangle([6, 15, 25, 20], fill=(0, 0, 0, 0))
    d.rectangle([7, 14, 24, 18], fill=(30, 58, 120, 255)); d.rectangle([4, 19, 27, 21], fill=(24, 40, 84, 255))
    d.rectangle([15, 15, 16, 17], fill=(245, 200, 30, 255)); d.line([9, 9, 13, 7], fill=(224, 228, 234, 255))


def jinja(d):   # えぼし：黒く 高い ぼうし・白い ひも
    d.polygon([(10, 21), (11, 6), (15, 2), (20, 4), (21, 21)], fill=(34, 34, 40, 255))
    d.line([13, 6, 13, 18], fill=(70, 70, 82, 255)); d.rectangle([9, 18, 22, 19], fill=(246, 246, 240, 255)); d.rectangle([22, 19, 23, 22], fill=(246, 246, 240, 255)); d.rectangle([8, 19, 9, 22], fill=(246, 246, 240, 255))


def station(d):   # 駅の 人の ぼうし：紺・金の おび・赤い 線・つば
    d.polygon([(6, 12), (9, 6), (22, 6), (25, 12), (24, 18), (7, 18)], fill=(28, 44, 92, 255))
    d.rectangle([8, 8, 23, 9], fill=(196, 48, 48, 255)); d.rectangle([7, 15, 24, 17], fill=(245, 200, 30, 255))
    d.rectangle([14, 11, 17, 13], fill=(245, 200, 30, 255)); d.polygon([(6, 19), (25, 19), (27, 22), (4, 22)], fill=(20, 24, 40, 255))


def shop(d):   # ねじり はちまき：白と 青・よこの むすび目
    for i, x in enumerate(range(5, 25, 4)):
        d.rectangle([x, 16, x + 3, 20], fill=(250, 250, 246, 255) if i % 2 == 0 else (52, 96, 190, 255))
    d.polygon([(25, 17), (30, 11), (31, 15), (27, 19)], fill=(250, 250, 246, 255)); d.polygon([(25, 19), (30, 22), (27, 23)], fill=(52, 96, 190, 255))


def food(d):   # コックの ぼうし：白い ふくらみ・おび
    for box in ([6, 4, 15, 13], [12, 2, 21, 12], [17, 4, 26, 13]):
        d.ellipse(box, fill=(252, 252, 250, 255))
    d.rectangle([9, 11, 22, 21], fill=(252, 252, 250, 255)); d.rectangle([9, 18, 22, 21], fill=(226, 228, 234, 255))
    d.line([13, 12, 13, 17], fill=(226, 228, 234, 255)); d.line([18, 12, 18, 17], fill=(226, 228, 234, 255))


def machi(d):   # さんぽの ぼうし：黄色・つば・白い 線
    d.ellipse([8, 5, 23, 23], fill=(250, 208, 44, 255)); d.rectangle([8, 17, 23, 23], fill=(0, 0, 0, 0))
    d.rectangle([8, 14, 23, 16], fill=(255, 250, 230, 255)); d.polygon([(5, 17), (26, 17), (29, 21), (2, 21)], fill=(236, 178, 28, 255))
    d.rectangle([15, 4, 16, 5], fill=(236, 178, 28, 255)); d.line([11, 9, 14, 7], fill=(255, 236, 140, 255))


DRAW = dict(castle=castle, matcha=matcha, sea=sea, jinja=jinja, station=station, shop=shop, food=food, machi=machi)


def main():
    root = Path(__file__).resolve().parents[1]
    sheet = Image.new('RGBA', (W * len(ORDER), H), (0, 0, 0, 0))
    for i, k in enumerate(ORDER):
        im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im); d.fontmode = '1'
        DRAW[k](d)
        sheet.paste(outline(im), (i * W, 0))
    out = root / 'nishio-go' / 'rice-henshin.png'
    sheet.save(out, optimize=True)
    print(out, sheet.size)
    if len(sys.argv) > 1:
        big = Image.new('RGBA', (sheet.width * 8, sheet.height * 8), (120, 150, 110, 255))
        big.alpha_composite(sheet.resize(big.size, Image.NEAREST)); big.save(sys.argv[1])


if __name__ == '__main__':
    main()
