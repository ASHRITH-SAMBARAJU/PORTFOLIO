"""Generate the portrait crop, Open Graph card and app icons used by the site.

Run from the project root:  python scripts/make-images.py
Re-run it whenever public/profile.jpeg changes.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
FONTS = Path("C:/Windows/Fonts")

BG = (7, 8, 10)
LINE = (255, 255, 255, 14)
ACCENT = (190, 242, 100)
TEXT = (244, 244, 245)
MUTED = (161, 161, 170)

# Upper-body crop (4:5) out of the full-length photo.
CROP = (165, 720, 585, 1245)


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / name), size)


def portrait() -> Image.Image:
    src = Image.open(PUBLIC / "profile.jpeg").convert("RGB")
    img = src.crop(CROP)
    img = ImageOps.grayscale(img).convert("RGB")
    img = ImageEnhance.Contrast(img).enhance(1.12)
    img = ImageEnhance.Brightness(img).enhance(0.96)
    return img


def grid(draw: ImageDraw.ImageDraw, w: int, h: int, step: int = 40) -> None:
    for x in range(0, w, step):
        draw.line([(x, 0), (x, h)], fill=LINE)
    for y in range(0, h, step):
        draw.line([(0, y), (w, y)], fill=LINE)


def corner_box(draw, box, color, length=18, width=3):
    x0, y0, x1, y1 = box
    for (x, y, dx, dy) in [(x0, y0, 1, 1), (x1, y0, -1, 1), (x0, y1, 1, -1), (x1, y1, -1, -1)]:
        draw.line([(x, y), (x + dx * length, y)], fill=color, width=width)
        draw.line([(x, y), (x, y + dy * length)], fill=color, width=width)


def og_image(photo: Image.Image) -> None:
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), BG)
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    grid(ImageDraw.Draw(overlay), w, h)
    img.paste(overlay, (0, 0), overlay)
    d = ImageDraw.Draw(img)

    # Photo panel on the right.
    pw, ph = 380, 475
    px, py = w - pw - 70, (h - ph) // 2
    img.paste(photo.resize((pw, ph), Image.LANCZOS), (px, py))
    d.rectangle([px, py, px + pw, py + ph], outline=(255, 255, 255, 40), width=1)
    # Face detection box (same proportions as the site's overlay).
    fx0, fy0 = px + int(pw * 0.40), py + int(ph * 0.055)
    fx1, fy1 = px + int(pw * 0.61), py + int(ph * 0.245)
    corner_box(d, (fx0, fy0, fx1, fy1), ACCENT)
    label = "ml_engineer · 0.98"
    lf = font("consolab.ttf", 16)
    tw = d.textlength(label, font=lf)
    d.rectangle([fx0, fy0 - 26, fx0 + tw + 14, fy0 - 2], fill=ACCENT)
    d.text((fx0 + 7, fy0 - 24), label, font=lf, fill=BG)

    # Text column.
    x = 70
    d.text((x, 92), "// AI / ML ENGINEER  ·  HYDERABAD", font=font("consola.ttf", 22), fill=ACCENT)
    d.text((x, 140), "Ashrith", font=font("segoeuib.ttf", 92), fill=TEXT)
    d.text((x, 240), "Sambaraju", font=font("segoeuib.ttf", 92), fill=TEXT)
    d.text(
        (x, 365),
        "Computer vision · MLOps · Production ML on AWS",
        font=font("segoeui.ttf", 28),
        fill=MUTED,
    )

    stats = [("25M+", "consumers / month"), ("~200", "meter classes"), ("94%", "accuracy")]
    sx = x
    for value, cap in stats:
        d.text((sx, 440), value, font=font("segoeuib.ttf", 44), fill=TEXT)
        d.text((sx, 500), cap, font=font("consola.ttf", 18), fill=MUTED)
        sx += 205

    d.rectangle([0, h - 6, w, h], fill=ACCENT)
    img.save(PUBLIC / "og-image.png", optimize=True)


def icons() -> None:
    for size, name in [(180, "apple-touch-icon.png"), (512, "icon-512.png"), (192, "icon-192.png")]:
        img = Image.new("RGB", (size, size), BG)
        d = ImageDraw.Draw(img)
        f = font("segoeuib.ttf", int(size * 0.46))
        text = "AS"
        bbox = d.textbbox((0, 0), text, font=f)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        d.text(((size - tw) / 2 - bbox[0], (size - th) / 2 - bbox[1] - size * 0.03), text, font=f, fill=TEXT)
        d.rectangle([size * 0.3, size * 0.76, size * 0.7, size * 0.8], fill=ACCENT)
        img.save(PUBLIC / name, optimize=True)


def main() -> None:
    photo = portrait()
    photo.save(PUBLIC / "profile-portrait.jpg", quality=86, optimize=True, progressive=True)
    photo.save(PUBLIC / "profile-portrait.webp", quality=82, method=6)
    og_image(photo)
    icons()
    print("portrait", photo.size)


if __name__ == "__main__":
    main()
