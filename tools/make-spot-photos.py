# にしおさんぽGO：名所の 絵を、実物の 写真から そのまま 作る（運営者 2026-12-02「ドット絵は 実物写真に 忠実に」）
#   python3 tools/make-spot-photos.py <もとの 写真の フォルダ>      … <フォルダ>/<key>.jpg を 読んで nishio-go/art/spot/<key>.png を 作る
#   台帳に dot（nishio-go/photodots/ の 写真ドット）が ある 絵は、その 写真ドットを 小さく して 作る（写真ドットは 実物の 写真を 変えた もの）
#   python3 tools/make-spot-photos.py --check                      … 台帳（sources.json）と 絵の ファイルが そろって いるか だけ 見る
# 作り方：台帳の crop で 切りぬく → 96×96 の 点に 落とす → 色と くっきりさを 少し 上げる → 色を 32色に まとめる → まわりに 2点の こい ふち。
# 描き足さない・消さない（写真に 無い 物は 出ない）。もとの 写真は リポジトリに 入れない（出典は sources.json と docs/landmark-photos.md）
import json, os, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
DIR = os.path.join(ROOT, 'nishio-go', 'art', 'spot')
SIZE, COLORS, EDGE = 96, 32, (28, 28, 32)
spots = json.load(open(os.path.join(DIR, 'sources.json'), encoding='utf-8'))['spots']

def convert(src, dst, crop, dot=False):
    from PIL import Image, ImageEnhance, ImageFilter
    im = Image.open(src).convert('RGB'); W, H = im.size
    box = (round(crop[0] * W), round(crop[1] * H), round(crop[2] * W), round(crop[3] * H))
    w, h = box[2] - box[0], box[3] - box[1]
    if abs(w - h) > max(w, h) * 0.02: raise SystemExit(f'切りぬきが 正方形で ない：{src}（{w}×{h}）')
    if dot:   # すでに ドット絵に 変えて ある 写真ドット（nishio-go/photodots/）：色は そのまま、小さく する だけ
        im = ImageEnhance.Sharpness(im.crop(box).resize((SIZE, SIZE), Image.LANCZOS)).enhance(1.3)
    else:
        im = im.crop(box).filter(ImageFilter.UnsharpMask(radius=3, percent=80, threshold=2)).resize((SIZE, SIZE), Image.LANCZOS)
        im = ImageEnhance.Sharpness(ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.35)).enhance(1.18)).enhance(1.6)
    im = im.quantize(colors=COLORS, method=Image.MEDIANCUT, dither=Image.NONE).convert('RGB')
    px = im.load()
    for i in range(SIZE):
        for k in (0, 1, SIZE - 2, SIZE - 1): px[i, k] = EDGE; px[k, i] = EDGE
    im.quantize(colors=COLORS + 1, method=Image.MEDIANCUT, dither=Image.NONE).save(dst, optimize=True)   # 色の 表つきの PNG（小さい）

if len(sys.argv) > 1 and sys.argv[1] == '--check':
    bad = [s['key'] for s in spots if not os.path.exists(os.path.join(DIR, s['key'] + '.png'))]
    extra = [f for f in os.listdir(DIR) if f.endswith('.png') and f[:-4] not in {s['key'] for s in spots}]
    if bad or extra: raise SystemExit(f'そろって いない：絵が 無い {bad}／台帳に 無い {extra}')
    print(f'ok：名所の 写真の 絵 {len(spots)} 枚')
else:
    if len(sys.argv) < 2: raise SystemExit(__doc__ or 'もとの 写真の フォルダを 渡して ください')
    n = 0
    for s in spots:
        src = os.path.join(ROOT, s['dot']) if s.get('dot') else os.path.join(sys.argv[1], s['key'] + '.jpg')   # dot：リポジトリの 写真ドットから 作る（もとの 写真は いらない）
        if not os.path.exists(src): print('写真が 無い（とばす）：', s['key']); continue
        convert(src, os.path.join(DIR, s['key'] + '.png'), s['crop'], bool(s.get('dot'))); n += 1
    print(f'{n} 枚 作った')
