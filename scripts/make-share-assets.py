#!/usr/bin/env python3
"""Rasterize Torhann favicons and a 1200×630 Open Graph card from brand assets."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path("/home/steven/Documentos/StudioRosso/LandingTJ/landing-th")
PUBLIC = ROOT / "public"
NAVY = (13, 27, 42, 255)
NAVY_RGB = (13, 27, 42)
CREAM = (250, 249, 246, 255)
CYAN = (0, 119, 182)


def cover(img: Image.Image, w: int, h: int) -> Image.Image:
    src = img.convert("RGB")
    ratio = max(w / src.width, h / src.height)
    nw, nh = int(src.width * ratio), int(src.height * ratio)
    src = src.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - w) // 2
    top = (nh - h) // 2
    return src.crop((left, top, left + w, top + h))


def fit_logo(logo: Image.Image, box: int) -> Image.Image:
    mark = logo.convert("RGBA")
    mark.thumbnail((box, box), Image.Resampling.LANCZOS)
    return mark


def make_icon(logo: Image.Image, size: int, pad_ratio: float = 0.16, bg=CREAM) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), bg)
    inner = int(size * (1 - pad_ratio * 2))
    mark = fit_logo(logo, inner)
    x = (size - mark.width) // 2
    y = (size - mark.height) // 2
    canvas.alpha_composite(mark, (x, y))
    return canvas


def save_png(img: Image.Image, path: Path) -> None:
    img.save(path, "PNG", optimize=True)


def main() -> None:
    logo = Image.open(PUBLIC / "logo.png")
    wordmark = Image.open(PUBLIC / "logotC.png").convert("RGBA")
    photo = Image.open(PUBLIC / "puente.jpeg")

    icon512 = make_icon(logo, 512)
    save_png(icon512, PUBLIC / "android-chrome-512x512.png")
    save_png(make_icon(logo, 192), PUBLIC / "android-chrome-192x192.png")
    save_png(make_icon(logo, 192), PUBLIC / "icon-192x192.png")
    save_png(make_icon(logo, 180), PUBLIC / "apple-touch-icon.png")
    save_png(make_icon(logo, 150), PUBLIC / "mstile-150x150.png")
    save_png(make_icon(logo, 32), PUBLIC / "favicon-32x32.png")
    save_png(make_icon(logo, 16), PUBLIC / "favicon-16x16.png")

    ico = make_icon(logo, 48)
    ico.save(PUBLIC / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    ico.save(ROOT / "app" / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    save_png(icon512, ROOT / "app" / "icon.png")

    w, h = 1200, 630
    base = cover(photo, w, h).filter(ImageFilter.GaussianBlur(0.6))
    overlay = Image.new("RGB", (w, h), NAVY_RGB)
    card = Image.blend(base, overlay, 0.72)

    mark = fit_logo(wordmark, 520)
    # wordmark is wide; place left with padding
    wx = 72
    wy = (h - mark.height) // 2 - 28
    card_rgba = card.convert("RGBA")
    card_rgba.alpha_composite(mark, (wx, wy))

    draw = ImageDraw.Draw(card_rgba)
    font_path = "/usr/share/fonts/truetype/noto/NotoSansDisplay-CondensedBold.ttf"
    font_small_path = "/usr/share/fonts/truetype/noto/NotoSansDisplay-Condensed.ttf"
    try:
        font = ImageFont.truetype(font_path, 22)
        font_sm = ImageFont.truetype(font_small_path, 20)
    except OSError:
        font = ImageFont.load_default()
        font_sm = font

    line_y = wy + mark.height + 28
    draw.rectangle((wx, line_y, wx + 48, line_y + 2), fill=CYAN)
    draw.text(
        (wx, line_y + 16),
        "Ingeniería civil, ambiental y agroindustrial  ·  Colombia",
        font=font_sm,
        fill=(250, 249, 246, 230),
    )

    rgb = card_rgba.convert("RGB")
    rgb.save(PUBLIC / "og-image.jpg", "JPEG", quality=88, optimize=True, progressive=True)
    print("Wrote favicons + og-image.jpg")


if __name__ == "__main__":
    main()
