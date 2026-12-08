"""Make the website images for /n5-kanji-workbook from site-shots/*.png (run site_images.js first)."""
import os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
SHOTS = os.path.join(HERE, "site-shots")
OUT = os.path.join(HERE, "..", "..", "n5-kanji-workbook")
os.makedirs(OUT, exist_ok=True)


def im(name):
    return Image.open(os.path.join(SHOTS, name + ".png")).convert("RGB")


def scaled(img, width):
    return img.resize((width, round(width * img.height / img.width)), Image.LANCZOS)


def spread(a, b, name):
    left, right = im(a), im(b)
    gap = 24
    canvas = Image.new("RGB", (left.width + right.width + gap * 3, left.height + gap * 2), (238, 233, 224))
    canvas.paste(left, (gap, gap))
    canvas.paste(right, (left.width + gap * 2, gap))
    canvas = scaled(canvas, 1400)
    canvas.save(os.path.join(OUT, name), quality=82)
    print(name, canvas.size)


cover = im("cover")
scaled(cover, 800).save(os.path.join(OUT, "cover.jpg"), quality=86)
scaled(cover, 400).save(os.path.join(OUT, "cover.webp"), quality=85)
print("cover.webp", scaled(cover, 400).size)
spread("k1", "k2", "inside-1.webp")
spread("k3", "k4", "inside-2.webp")
contents = scaled(im("contents"), 900)
contents.save(os.path.join(OUT, "contents.webp"), quality=82)
print("contents.webp", contents.size)
