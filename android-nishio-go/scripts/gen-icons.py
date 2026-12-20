#!/usr/bin/env python3
"""ゲームの icon-512.png から、Play 用とランチャー用のアイコンを作る。外の絵は使わない。"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "nishio-go" / "icon-512.png"
APP = ROOT / "android-nishio-go"
RES = APP / "app" / "src" / "main" / "res"
STORE = APP / "store"
GREEN = (0x2F, 0x5D, 0x3A, 255)
FONT = "/usr/share/fonts/truetype/wqy/wqy-microhei.ttc"

LAUNCHER = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}
FOREGROUND = {
    "mipmap-mdpi": 108,
    "mipmap-hdpi": 162,
    "mipmap-xhdpi": 216,
    "mipmap-xxhdpi": 324,
    "mipmap-xxxhdpi": 432,
}


def flatten(im: Image.Image) -> Image.Image:
    base = Image.new("RGBA", im.size, GREEN)
    base.alpha_composite(im.convert("RGBA"))
    return base.convert("RGB")


def fit(im: Image.Image, size: int, scale: float) -> Image.Image:
    canvas = Image.new("RGB", (size, size), GREEN[:3])
    inner = max(1, int(size * scale))
    icon = im.resize((inner, inner), Image.Resampling.NEAREST)
    canvas.paste(icon, ((size - inner) // 2, (size - inner) // 2))
    return canvas


def monochrome(im: Image.Image, size: int) -> Image.Image:
    src = im.resize((size, size), Image.Resampling.NEAREST).convert("RGBA")
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    pix = src.load()
    dest = out.load()
    for y in range(size):
        for x in range(size):
            r, g, b, a = pix[x, y]
            if a < 16:
                continue
            # 緑の地は抜く。お米の形だけ白く残す。
            if abs(r - 0x2F) < 28 and abs(g - 0x5D) < 28 and abs(b - 0x3A) < 28:
                continue
            dest[x, y] = (255, 255, 255, 255)
    return out


def feature(icon: Image.Image) -> Image.Image:
    canvas = Image.new("RGB", (1024, 500), GREEN[:3])
    art = icon.resize((360, 360), Image.Resampling.NEAREST)
    canvas.paste(art, (56, 70))
    draw = ImageDraw.Draw(canvas)
    title = ImageFont.truetype(FONT, 72)
    sub = ImageFont.truetype(FONT, 32)
    draw.text((450, 170), "にしおさんぽGO", font=title, fill=(255, 253, 245))
    draw.text((450, 270), "近藤米穀店らいすぴあ制作・非公式", font=sub, fill=(231, 240, 228))
    return canvas


def main() -> None:
    src = Image.open(SRC)
    if src.size != (512, 512):
        raise SystemExit(f"icon-512.png は 512x512 である必要があります（いま {src.size}）")
    flat = flatten(src)
    STORE.mkdir(parents=True, exist_ok=True)
    flat.save(STORE / "play-icon-512.png", "PNG")
    feature(flat).save(STORE / "feature-graphic-1024x500.png", "PNG")
    for folder, size in LAUNCHER.items():
        out = RES / folder
        out.mkdir(parents=True, exist_ok=True)
        fit(flat, size, 1).save(out / "ic_launcher.png", "PNG")
        fit(flat, size, 1).save(out / "ic_launcher_round.png", "PNG")
    for folder, size in FOREGROUND.items():
        out = RES / folder
        out.mkdir(parents=True, exist_ok=True)
        # 円形マスクで芽が欠けないよう、安全域（約 66%）に収める
        fit(flat, size, 0.64).save(out / "ic_launcher_foreground.png", "PNG")
    mono_dir = RES / "drawable-nodpi"
    mono_dir.mkdir(parents=True, exist_ok=True)
    monochrome(flat, 432).save(mono_dir / "ic_launcher_monochrome.png", "PNG")
    print("icons ok", STORE / "play-icon-512.png")


if __name__ == "__main__":
    main()
