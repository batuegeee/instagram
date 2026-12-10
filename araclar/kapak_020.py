#!/usr/bin/env python3
"""020 Duru & Kerem kapak fotoğrafı (1080x1920; yazılar 3:4 profil kırpmasında da görünür)."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

K = Path("bolumler/020-duru-kerem")
BALOO = "araclar/cizgi/varliklar/font/Baloo2-ExtraBold.ttf"
kare = int(sys.argv[1]) if len(sys.argv) > 1 else 36
W, H = 1080, 1920

img = Image.open(K / f"video/hepsi/{kare:03d}.jpg").convert("RGB").resize((W, H), Image.LANCZOS)
# üstte ve altta yazı için yumuşak karartma
arr = np.asarray(img).astype(np.float32)
y = np.linspace(0, 1, H)[:, None, None]
kar = np.clip(1 - y / 0.30, 0, 1) * 0.55 + np.clip((y - 0.70) / 0.30, 0, 1) * 0.6
img = Image.fromarray((arr * (1 - kar)).astype(np.uint8))


def yazi(img, metin, cy, boyut, renk, kontur=10):
    f = ImageFont.truetype(BALOO, boyut)
    d = ImageDraw.Draw(img)
    w = d.textlength(metin, font=f)
    x = (W - w) / 2
    # gölge
    g = Image.new("L", img.size, 0)
    ImageDraw.Draw(g).text((x + 6, cy + 10), metin, font=f, fill=200, anchor="lm",
                           stroke_width=kontur, stroke_fill=200)
    img.paste((0, 0, 0), mask=g.filter(ImageFilter.GaussianBlur(10)))
    d.text((x, cy), metin, font=f, fill=renk, anchor="lm", stroke_width=kontur, stroke_fill=(40, 20, 60))


yazi(img, "HEPSİ BENİM!", 330, 165, (255, 214, 64), 12)
yazi(img, "Duru mu haklı, Kerem mi?", 470, 74, (255, 255, 255), 8)

# altta: gerçek toplar (fotoğraftan birebir kesit) + 1-2-3
kesit = sorted((K / "top_kesit").glob("top*.png"))
boy = 200
xs = [W / 2 - 300, W / 2, W / 2 + 300]
alt_y = 1560
d = ImageDraw.Draw(img)
fn = ImageFont.truetype(BALOO, 60)
for n, (p, cx) in enumerate(zip(kesit, xs), 1):
    t = Image.open(p).convert("RGBA")
    t = t.crop(t.getbbox())
    o = boy / max(t.size)
    t = t.resize((round(t.width * o), round(t.height * o)), Image.LANCZOS)
    gol = Image.new("L", img.size, 0)
    ImageDraw.Draw(gol).ellipse((cx - boy * 0.45, alt_y + boy / 2 - 18, cx + boy * 0.5, alt_y + boy / 2 + 22), fill=170)
    img.paste((0, 0, 0), mask=gol.filter(ImageFilter.GaussianBlur(12)))
    img.paste(t, (round(cx - t.width / 2), round(alt_y - t.height / 2)), t)
    r = 40
    by = alt_y - boy / 2 - 55
    d.ellipse((cx - r, by - r, cx + r, by + r), fill="white", outline=(184, 243, 90), width=6)
    d.text((cx, by + 4), str(n), font=fn, fill=(40, 20, 60), anchor="mm")
yazi(img, "Sen hangisini seçerdin?", 1720, 64, (255, 255, 255), 7)

cikti = K / "cikti/kapak.jpg"
img.save(cikti, quality=95)
print(cikti)
