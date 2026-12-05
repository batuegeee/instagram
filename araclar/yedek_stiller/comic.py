import math
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance, ImageChops
K = "/home/user/instagram/bolumler/010-verimli-olamiyorum/cikti/parcalar/kareler/"
BAN = ImageFont.truetype("font/Bangers-Regular.ttf", 10)
def f(n): return ImageFont.truetype("font/Bangers-Regular.ttf", n)

def comiclestir(img):
    img = img.convert("RGB").filter(ImageFilter.MedianFilter(5))
    img = ImageEnhance.Color(img).enhance(1.45); img = ImageEnhance.Contrast(img).enhance(1.15)
    duz = img.quantize(colors=14, method=Image.Quantize.MEDIANCUT).convert("RGB")
    gri = duz.convert("L")
    ken = gri.filter(ImageFilter.FIND_EDGES).point(lambda v: 255 if v > 18 else 0).filter(ImageFilter.MaxFilter(5))
    # yarım ton noktaları (koyu bölgelerde)
    W, H = duz.size; nokta = Image.new("L", (W, H), 255); d = ImageDraw.Draw(nokta); a = 14
    for y in range(0, H, a):
        for x in range((y // a % 2) * a // 2, W, a):
            v = gri.getpixel((min(x, W - 1), min(y, H - 1))) / 255
            r = (1 - v) * a * 0.55
            if r > 1.2: d.ellipse([x - r, y - r, x + r, y + r], fill=150)
    sonuc = ImageChops.multiply(duz, Image.merge("RGB", [nokta] * 3))
    sonuc = Image.composite(Image.new("RGB", (W, H), (20, 14, 20)), sonuc, ken)
    return sonuc

def kare(no, kutu, olcek):
    im = Image.open(K + f"{no:05d}.jpg").crop(kutu)
    im = im.resize((int(im.width * olcek), int(im.height * olcek)), Image.LANCZOS)
    return comiclestir(im)

def balon(d, x, y, w, h, metin, kuyruk, boy=56, renk="white"):
    cx, cy = x + w / 2, y + h / 2; tx, ty = kuyruk; b = w * .11
    d.polygon([(cx - b, cy), (cx + b, cy), (tx, ty)], fill=renk, outline="black", width=6)
    d.ellipse([x, y, x + w, y + h], fill=renk, outline="black", width=6)
    k = 9 / max(1, ((tx - cx) ** 2 + (ty - cy) ** 2) ** .5)
    d.polygon([(cx - b + 6, cy), (cx + b - 6, cy), (tx - (tx - cx) * k * 2, ty - (ty - cy) * k * 2)], fill=renk)
    d.multiline_text((cx, cy), metin, font=f(boy), fill="black", anchor="mm", align="center", spacing=4)

def patlama(d, cx, cy, R, r, metin, boy):
    pts = [(cx + (R if i % 2 == 0 else r) * math.cos(i * math.pi / 9), cy + (R if i % 2 == 0 else r) * math.sin(i * math.pi / 9) * .8) for i in range(18)]
    d.polygon(pts, fill="#ffd400", outline="black", width=7)
    d.text((cx + 5, cy + 5), metin, font=f(boy), fill="black", anchor="mm")
    d.text((cx, cy), metin, font=f(boy), fill="#e3242b", anchor="mm", stroke_width=4, stroke_fill="black")

def kutucuk(d, x, y, metin, boy=40):
    w = d.textlength(metin, font=f(boy)) + 36
    d.rectangle([x, y, x + w, y + boy + 26], fill="#ffe14a", outline="black", width=5)
    d.text((x + 18, y + 13), metin, font=f(boy), fill="black")

W, H, G = 1080, 1920, 22
sayfa = Image.new("RGB", (W, H), "#f6f0e0")
U = (H - 150 - 100 - G) // 2
X1, X2 = W // 2 - G // 2, W // 2 + G // 2
pan = [((G, 150, X1, 150 + U), 585, (150, 230, 850, 1320)),
       ((X2, 150, W - G, 150 + U), 650, (250, 190, 950, 1280)),
       ((G, 150 + U + G, X1, 150 + 2 * U + G), 2050, (90, 270, 790, 1360)),
       ((X2, 150 + U + G, W - G, 150 + 2 * U + G), 2240, (210, 230, 910, 1320))]
d = ImageDraw.Draw(sayfa)
for (x0, y0, x1, y1), no, kr in pan:
    pw, ph = x1 - x0, y1 - y0
    im = Image.open(K + f"{no:05d}.jpg").crop(kr)
    o = max(pw / im.width, ph / im.height)
    im = im.resize((math.ceil(im.width * o), math.ceil(im.height * o)), Image.LANCZOS)
    im = im.crop(((im.width - pw) // 2, (im.height - ph) // 2, (im.width - pw) // 2 + pw, (im.height - ph) // 2 + ph))
    sayfa.paste(comiclestir(im), (x0, y0))
    d.rectangle([x0, y0, x1, y1], outline="black", width=8)
# başlık
d.text((W // 2 + 5, 80), "TİPLER SAHADA", font=f(104), fill="black", anchor="mm")
d.text((W // 2, 75), "TİPLER SAHADA", font=f(104), fill="#e1ad01", anchor="mm", stroke_width=5, stroke_fill="black")
kutucuk(d, G + 14, 164, "KIŞLA. SABAH İÇTİMASI...", 34)
balon(d, G + 20, 150 + 520, 470, 190, "MARUZATI\nOLAN VAR MI?", (G + 250, 150 + 420), 56)
balon(d, X2 + 30, 150 + 540, 440, 170, "VAR\nKOMUTAN!", (X2 + 260, 150 + 400), 64)
y3 = 150 + U + G
patlama(d, X1 - 90, y3 + 95, 95, 62, "?!", 64)
balon(d, G + 14, y3 + 520, 480, 200, "MEDİKAL BİR\nSIKINTI MI\nOLUYOR?!", (G + 230, y3 + 420), 48)
kutucuk(d, X2 + 14, y3 + 14, "VE O CEVAP...", 34)
balon(d, X2 + 20, y3 + 520, 470, 210, "VERİMLİ\nOLAMIYORUM\nKOMUTANIM.", (X2 + 240, y3 + 410), 50)
d.text((W - 40, H - 55), "DEVAMI SAYFAYI ÇEVİRİNCE »", font=f(44), fill="black", anchor="rm")
sayfa.save("ornek_comic.jpg", quality=92)
