"""'Başa saralım' etiketini üretir: üstte, küçük, yarı saydam koyu hap içinde hardal çift üçgen + yazı.
Kullanım: python3 etiket_yap.py  →  etiket.png (1080x1920, saydam)"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

BURASI = Path(__file__).resolve().parent
HARDAL = (225, 173, 1, 255)
img = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0))
d = ImageDraw.Draw(img)
yazi = ImageFont.truetype(str(BURASI.parent / "font" / "Baloo2-ExtraBold.ttf"), 46)
metin = "BAŞA SARALIM"
gx = d.textlength(metin, font=yazi)
ikon, bosluk, ic = 44, 16, 30
w = int(ic + ikon + bosluk + gx + ic)
h = 78
x0, y0 = (1080 - w) // 2, 250            # Instagram'ın üst düğmelerinin hemen altında
d.rounded_rectangle([x0, y0, x0 + w, y0 + h], radius=h // 2, fill=(20, 16, 12, 185), outline=HARDAL, width=3)
cy = y0 + h / 2
ix = x0 + ic
for dx in (0, ikon / 2):                 # geri sarma simgesi: sola bakan iki dolu üçgen
    d.polygon([(ix + dx, cy), (ix + dx + ikon / 2, cy - 17), (ix + dx + ikon / 2, cy + 17)], fill=HARDAL)
d.text((ix + ikon + bosluk, cy + 2), metin, font=yazi, fill=HARDAL, anchor="lm")
img.save(BURASI / "etiket.png")
print("etiket.png", w, "x", h)
