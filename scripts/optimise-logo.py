"""Rebuild web logo assets from the master file in Assets/Logo.png.

Run after replacing the master logo:  python scripts/optimise-logo.py
Requires Pillow (pip install pillow).
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "Assets" / "Logo.png"
OUT = ROOT / "public" / "brand"
BG = (244, 239, 232, 255)  # --color-calce token (src/styles/tokens.css), used where a solid background is required

OUT.mkdir(parents=True, exist_ok=True)
im = Image.open(SRC).convert("RGBA")
solid = im.getchannel("A").point(lambda v: 255 if v > 40 else 0)
mark = im.crop(solid.getbbox())
w, h = mark.size
side = max(w, h) + 16
square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
square.paste(mark, ((side - w) // 2, (side - h) // 2))


def save(img, name, size, webp=True):
    out = img.resize((size, size), Image.LANCZOS)
    out.save(OUT / f"{name}.png", optimize=True)
    if webp:
        out.save(OUT / f"{name}.webp", quality=90, method=6)


for px in (56, 112, 168):  # header shows 56 CSS px; 2x/3x for dense screens
    save(square, f"logo-{px}", px)

for px in (16, 32):  # checked at 8x zoom: arch + pediment still read at 16px
    save(square, f"favicon-{px}", px, webp=False)

touch = Image.new("RGBA", (180, 180), BG)
touch.alpha_composite(square.resize((148, 148), Image.LANCZOS), (16, 16))
touch.convert("RGB").save(OUT / "apple-touch-icon.png", optimize=True)
print("written to", OUT)

