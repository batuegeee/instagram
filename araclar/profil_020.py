#!/usr/bin/env python3
"""Instagram profil fotoğrafı: Pixar görseldeki spinner'ların yerine gerçek topları
(top_kes.py kesitleri, birebir) koyar ve '3dmafyalari' yazısını ekler. Daire kırpmaya uygun."""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

K = Path("bolumler/020-duru-kerem")
BALOO = "araclar/cizgi/varliklar/font/Baloo2-ExtraBold.ttf"
# kullanım: profil_020.py [v2]
V2 = len(sys.argv) > 1 and sys.argv[1] == "v2"
img = Image.open(K / ("ai/13_profil_v2.png" if V2 else "ai/12_profil.png")).convert("RGB")
W = img.width


def top(ad):
    t = Image.open(K / f"top_kesit/{ad}.png").convert("RGBA")
    return t.crop(t.getbbox())


# (kesit, merkez x, merkez y, çap): parmak ucunun hemen üstü
TOPLAR = ([("top2_pembe", 105, 484, 122), ("top3_yesil", 916, 491, 122)] if V2
          else [("top2_pembe", 140, 515, 200), ("top3_yesil", 887, 468, 190)])
for ad, cx, cy, cap in TOPLAR:
    t = top(ad)
    o = cap / max(t.size)
    t = t.resize((round(t.width * o), round(t.height * o)), Image.LANCZOS)
    # spinner'ı tamamen örtmek için arkasına hafif parlak hale
    hale = None if V2 else Image.new("L", img.size, 0)
    if hale is None:
        img.paste(t, (round(cx - t.width / 2), round(cy - t.height / 2)), t)
        continue
    ImageDraw.Draw(hale).ellipse((cx - cap * 0.62, cy - cap * 0.62, cx + cap * 0.62, cy + cap * 0.62), fill=70)
    img.paste((255, 240, 250), mask=hale.filter(ImageFilter.GaussianBlur(22)))
    img.paste(t, (round(cx - t.width / 2), round(cy - t.height / 2)), t)

# yazı: daire içinde kalacak koyu mor hap + beyaz yazı
d = ImageDraw.Draw(img)
f = ImageFont.truetype(BALOO, 100 if V2 else 112)
metin = "3dmafyalari"
w = d.textlength(metin, font=f)
cy = 905 if V2 else 868
px, ph = (40, 66) if V2 else (46, 76)
golge = Image.new("L", img.size, 0)
ImageDraw.Draw(golge).rounded_rectangle((W / 2 - w / 2 - px, cy - ph + 14, W / 2 + w / 2 + px, cy + ph + 14), radius=ph, fill=170)
img.paste((30, 0, 40), mask=golge.filter(ImageFilter.GaussianBlur(14)))
d.rounded_rectangle((W / 2 - w / 2 - px, cy - ph, W / 2 + w / 2 + px, cy + ph), radius=ph,
                    fill=(10, 60, 90) if V2 else (74, 20, 110), outline=(255, 255, 255), width=6)
d.text((W / 2, cy + 6), metin, font=f, fill=(255, 255, 255), anchor="mm")

img = img.resize((1080, 1080), Image.LANCZOS)
ek = "_v2" if V2 else ""
img.save(K / f"cikti/profil{ek}.png")
# daire önizleme (Instagram'da görüneceği gibi)
m = Image.new("L", img.size, 0)
ImageDraw.Draw(m).ellipse((0, 0, 1079, 1079), fill=255)
o = Image.new("RGB", img.size, (255, 255, 255))
o.paste(img, mask=m)
o.save(K / f"cikti/profil{ek}_daire_onizleme.jpg", quality=92)
print("ok")
