"""021 · Kişiye özel kalemlik — hikâye kitabı tarzı kısa film (~53 sn).

Anne-baba 3dmafyalari'ndan kalemlik sipariş eder, kargo gelir, Batı ile Defne'ye
hediye edilir, okulda arkadaşları kıskanır; sonda gerçek ürün fotoğraflarıyla reklam.
Görüntünün tamamı ciz_ek içinde çizilir (kukla motoru), sinematik_reel ses ve kaydı yapar.
"""
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

KLASOR = Path(__file__).resolve().parent
sys.path.insert(0, str(KLASOR.parent.parent / "araclar"))
sys.path.insert(0, str(KLASOR))
import karakterler as KR  # noqa: E402
import kukla  # noqa: E402
from kukla import kamera, kamera_yolu, konus, nefes, salla, topla, zipla  # noqa: E402

W, H = 1080, 1920
SURE = 53.2
BANT = 0
GREN = 0
VINYET = 0.0
DUCK = 0.55
EFEKT_SES = 0.5
BALOO = str(KLASOR.parent.parent / "araclar/cizgi/varliklar/font/Baloo2-ExtraBold.ttf")
INTER = "/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"

# tek boş plan: her şeyi ciz_ek çizer
PLANLAR = [dict(foto="bos.png", tur="yok", bas=0.0, son=SURE + 1, a=(540, 960, 1080), b=(540, 960, 1080))]
GECISLER = []
YAZILAR = []

# ---------------------------------------------------------------- ses
# (dosya, kaynak başla, kaynak bitir, videodaki yer)
CUMLELER = [
    ("ses/anne.mp3", 0.00, 3.15, 0.20),        # Yarın okul başlıyor...
    ("ses/baba.mp3", 0.00, 5.36, 3.45),        # Buldum! ...
    ("ses/baba.mp3", 5.36, 6.72, 10.75),       # Kargo geldiii!
    ("ses/anne.mp3", 5.95, 7.28, 12.50),       # Sürpriiiz!
    ("ses/zuu.mp3", 0.10, 3.80, 13.90),        # Batı: Vaaay!
    ("ses/defne_y.wav", 0.05, 3.30, 17.70),    # Defne: Benimkinde de...
    ("ses/mustafa.wav", 11.60, 14.65, 21.40),  # Mustafa: Batı! O kocaman kalem...
    ("ses/bati_kalem.wav", 0.0, 3.82, 24.55),  # Batı: Kalem değil o, kalemlik! Bak adım bile yazıyor!
    ("ses/mustafa_iste.wav", 0.0, 2.06, 28.55),  # Mustafa: Vaaay! Ben de istiyorum!
    ("ses/ela.mp3", 0.10, 3.85, 30.80),        # Ela: Defne, seninki çok tatlı!
    ("ses/defne_y.wav", 5.17, 10.00, 34.65),   # Defne: Üç De Mafyaları'ndan!
    ("ses/koro.wav", 0.00, 1.63, 39.55),       # Hepsi: Biz de istiyoruuuz!
    ("ses/reklam.mp3", 2.30, 5.12, 41.55),     # Kişiye özel kalemlikler...
    ("ses/reklam.mp3", 5.38, 7.33, 44.55),     # İster isimli, ister isimsiz!
    ("ses/reklam.mp3", 7.58, 12.72, 46.80),    # Sipariş için Instagram'dan DM...
]

SESLER = [
    ("dosya", 0.0, "ses/muzik_u.wav", 0.85, 0.0, 1.2),
    ("whoosh", 3.4, 0.35, 0.35),
    ("pop", 3.6, 700.0, 0.4),
    *[("tik", 5.3 + i * 0.16, 0.35) for i in range(4)],
    *[("tik", 6.5 + i * 0.16, 0.35) for i in range(5)],
    ("pop", 8.95, 1000.0, 0.6),
    ("nota", 9.2, 1046.5, 0.45), ("nota", 9.32, 1318.5, 0.45), ("nota", 9.44, 1568.0, 0.45),
    ("nota", 10.05, 659.3, 0.9), ("nota", 10.4, 523.3, 0.9),          # ding-dong
    ("pop", 10.95, 900.0, 0.4),                                         # paket uzatılır
    ("whoosh", 12.4, 0.35, 0.4),
    ("nota", 12.55, 1568.0, 0.3), ("nota", 12.7, 2093.0, 0.3),          # parıltı
    ("whoosh", 13.95, 0.25, 0.3), ("whoosh", 17.7, 0.25, 0.3),
    ("whoosh", 21.1, 0.35, 0.45),
    ("whoosh", 21.4, 0.25, 0.3), ("whoosh", 24.55, 0.25, 0.3),
    ("whoosh", 30.7, 0.35, 0.45), ("whoosh", 34.65, 0.25, 0.3), ("whoosh", 39.5, 0.25, 0.35),
    ("pop", 39.6, 800.0, 0.5), ("pop", 39.75, 1000.0, 0.5), ("pop", 39.9, 1200.0, 0.5),
    ("whoosh", 41.4, 0.4, 0.5), ("whoosh", 44.5, 0.3, 0.4), ("whoosh", 46.7, 0.35, 0.45),
    ("pop", 47.0, 700.0, 0.5), ("pop", 47.5, 950.0, 0.5), ("pop", 48.3, 1200.0, 0.45),
    ("pop", 49.0, 1000.0, 0.4),
]

# ---------------------------------------------------------------- altyazılar
ANNE, BABA, BATI, DEFNE = (255, 196, 70), (120, 200, 255), (255, 150, 90), (255, 130, 175)
MUSTAFA, ELA, HEPSI = (150, 225, 110), (255, 220, 90), (184, 243, 90)
ALTYAZI = [  # (bas, son, metin, renk)
    (0.2, 3.35, "*Anne:* Yarın okul başlıyor... Çocuklara güzel bir sürpriz yapalım mı?", ANNE),
    (3.45, 8.85, "*Baba:* Buldum! 3dmafyalari'nda kişiye özel kalemlik var. Üstüne isimlerini bile yazıyorlar!", BABA),
    (10.75, 12.2, "*Baba:* Kargo geldiii!", BABA),
    (12.5, 13.85, "*Anne & Baba:* Sürpriiiz!", ANNE),
    (13.9, 17.6, "*Batı:* Vaaay! Üstünde benim adım yazıyor!", BATI),
    (17.7, 20.95, "*Defne:* Benimkinde de DEFNE yazıyor! Teşekkürler anneciğim!", DEFNE),
    (21.4, 24.45, "*Mustafa:* Batı! O kocaman kalem ne öyle?", MUSTAFA),
    (24.55, 28.4, "*Batı:* Kalem değil o, kalemlik! Bak, adım bile yazıyor!", BATI),
    (28.55, 30.6, "*Mustafa:* Vaaay! Ben de istiyorum!", MUSTAFA),
    (30.8, 34.55, "*Ela:* Defne, seninki çok tatlı! Nereden aldınız?", ELA),
    (34.65, 39.45, "*Defne:* 3dmafyalari'ndan! Annem sipariş verdi, kargoyla kapımıza geldi!", DEFNE),
    (39.55, 41.3, "*Hepsi:* Biz de istiyoruuuz!", HEPSI),
]

# ---------------------------------------------------------------- varlıklar
F = KLASOR / "foto"
_S = {}


def sahne(ad):
    if ad not in _S:
        yol, kar, sira = {
            "r1": (F / "r1_okul_bahce_duz.png", KR.R1, None),
            "r2": (F / "r2_sinif_duz.png", KR.R2, ["sari", "orgu", "ela", "mustafa", "defne", "bati"]),
            "r3": (F / "r3_hediye.jpg", KR.R3, ["anne", "baba", "bati", "defne"]),
            "r4": (F / "r4_aile.jpg", KR.R4, ["anne", "baba", "bati", "defne"]),
        }[ad]
        _S[ad] = kukla.Sahne(yol, kar, KLASOR / "kukla", sira)
    return _S[ad]


_F = {}


def fnt(boyut, yol=BALOO):
    if (yol, boyut) not in _F:
        _F[(yol, boyut)] = ImageFont.truetype(yol, boyut)
    return _F[(yol, boyut)]


_G = {}


def gorsel(ad):
    if ad not in _G:
        _G[ad] = Image.open(F / ad).convert("RGB")
    return _G[ad]


def yum(u):
    return kukla.yumusak(u)


def aralik(t, a, b):
    return a <= t < b


def sicra(u):
    """0→1 arası 'pop' ölçeği (biraz taşıp oturur)."""
    u = min(max(u, 0), 1)
    return 1 + 0.25 * math.sin(u * math.pi) * (1 - u) if u < 1 else 1.0


# ---------------------------------------------------------------- süsler
def yildiz(d, x, y, r, renk, alfa=255):
    p = []
    for i in range(8):
        a = math.pi / 4 * i - math.pi / 2
        rr = r if i % 2 == 0 else r * 0.32
        p.append((x + rr * math.cos(a), y + rr * math.sin(a)))
    d.polygon(p, fill=renk + (alfa,))


def kalp(d, x, y, r, renk, alfa=255):
    d.ellipse((x - r, y - r * 0.6, x, y + r * 0.4), fill=renk + (alfa,))
    d.ellipse((x, y - r * 0.6, x + r, y + r * 0.4), fill=renk + (alfa,))
    d.polygon([(x - r * 0.97, y), (x + r * 0.97, y), (x, y + r * 1.15)], fill=renk + (alfa,))


def pariltilar(img, t, noktalar, renk=(255, 214, 64), seed=1):
    """Çizim koordinatında noktalar etrafında yanıp sönen yıldızlar."""
    d = ImageDraw.Draw(img, "RGBA")
    rng = np.random.default_rng(seed)
    for (x, y) in noktalar:
        for k in range(5):
            ox, oy = rng.uniform(-70, 70), rng.uniform(-80, 60)
            faz = rng.uniform(0, 6.28)
            s = max(0.0, math.sin(t * 3.2 + faz))
            if s > 0.05:
                yildiz(d, x + ox, y + oy, 6 + 10 * s, renk, int(255 * s))


def kalpler(img, t, t0, x, y, seed=2):
    d = ImageDraw.Draw(img, "RGBA")
    rng = np.random.default_rng(seed)
    for k in range(7):
        bas = t0 + k * 0.35
        u = (t - bas) / 1.6
        if 0 <= u < 1:
            xx = x + rng.uniform(-60, 60) + 18 * math.sin(u * 6 + k)
            yy = y - 220 * u
            kalp(d, xx, yy, 12 + 6 * rng.random(), (255, 110, 150), int(255 * (1 - u)))


def konfeti(img, t, t0, seed=4, sure=2.2):
    u = t - t0
    if not (0 <= u < sure):
        return
    d = ImageDraw.Draw(img, "RGBA")
    rng = np.random.default_rng(seed)
    renkler = [(255, 90, 90), (255, 200, 60), (90, 200, 255), (140, 220, 110), (255, 130, 200)]
    for k in range(90):
        x0 = rng.uniform(0, W)
        vy = rng.uniform(380, 900)
        vx = rng.uniform(-120, 120)
        x = x0 + vx * u + 30 * math.sin(u * 5 + k)
        y = -40 + vy * u
        a = u * 8 + k
        s = rng.uniform(9, 16)
        c = renkler[k % 5]
        alfa = int(255 * min(1, (sure - u) * 2))
        p = [(x + s * math.cos(a + q), y + s * 0.6 * math.sin(a + q)) for q in (0, 1.6, 3.14, 4.7)]
        d.polygon(p, fill=c + (alfa,))


def baslik(img, metin, y, boyut, renk, u_ic, u_dis=0.0, kontur=(60, 30, 20)):
    a = yum(u_ic) * (1 - yum(u_dis))
    if a <= 0:
        return
    s = sicra(u_ic)
    f = fnt(int(boyut * s))
    k = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(k)
    d.text((W / 2 + 4, y + 7), metin, font=f, fill=(0, 0, 0, 120), anchor="mm", stroke_width=boyut // 9,
           stroke_fill=(0, 0, 0, 120))
    d.text((W / 2, y), metin, font=f, fill=renk + (255,), anchor="mm", stroke_width=boyut // 9,
           stroke_fill=kontur + (255,))
    if a < 1:
        k.putalpha(k.getchannel("A").point(lambda p: int(p * a)))
    img.alpha_composite(k)


# ---------------------------------------------------------------- yüzler: ağız oynatma + göz kırpma
# (gözler [(x, y, rx, ry)], ağız (cx, cy, genişlik, yükseklik)) — çizim koordinatı
YUZ = {
    "r4": dict(
        anne=([(308, 408, 18, 18), (387, 400, 21, 20)], (343, 463, 55, 35)),
        baba=([(775, 321, 22, 21), (846, 334, 24, 21)], (810, 397, 84, 35)),
        bati=([(527, 660, 8, 8), (600, 636, 8, 8)], (570, 688, 56, 22)),
        defne=([(982, 704, 8, 8), (1043, 730, 8, 8)], (1008, 752, 55, 17))),
    "r3": dict(
        anne=([(289, 355, 14, 16), (347, 363, 14, 16)], (306, 404, 44, 32)),
        baba=([(657, 307, 17, 20), (713, 290, 19, 18)], (702, 347, 50, 28)),
        bati=([(438, 632, 11, 11), (492, 617, 12, 12)], (469, 663, 42, 25)),
        defne=([(615, 658, 10, 10), (665, 672, 10, 10)], (640, 700, 44, 26))),
    "r1": dict(
        ela=([(212, 607, 9, 9), (255, 598, 9, 9)], (237, 632, 30, 16)),
        bati=([(348, 593, 9, 9), (395, 586, 9, 9)], (375, 619, 31, 17)),
        defne=([], (522, 651, 33, 16)),
        mustafa=([(647, 586, 7, 8), (691, 593, 8, 8)], (667, 617, 30, 15)),
        ibrahim=([], (808, 621, 36, 17))),
    "r2": dict(
        sari=([(159, 558, 8, 8), (207, 551, 8, 8)], (184, 582, 35, 10)),
        bati=([(283, 658, 11, 11), (340, 645, 11, 11)], (313, 690, 37, 22)),
        ela=([(427, 523, 10, 10), (475, 513, 10, 10)], (458, 548, 40, 20)),
        orgu=([], (698, 509, 37, 18)),
        mustafa=([(600, 632, 9, 9), (653, 625, 9, 9)], (626, 661, 38, 22)),
        defne=([(770, 602, 9, 9), (817, 607, 9, 9)], (797, 634, 39, 18))),
}
KOCUKLAR = ["bati", "ela", "mustafa", "defne", "sari", "orgu"]
# CUMLELER sırasıyla: kim konuşuyor
KONUSANLAR = [["anne"], ["baba"], [], ["anne", "baba"], ["bati"], ["defne"], ["mustafa"], ["bati"],
              ["mustafa"], ["ela"], ["defne"], KOCUKLAR, [], [], []]
FPS_Z = 60
_ZARF = {}


def _zarflar():
    """Her konuşmacı için sesten ağız açıklığı zarfı (0..1), 60 adım/sn."""
    if _ZARF:
        return _ZARF
    import subprocess
    for (dosya, k0, k1, yer), kimler in zip(CUMLELER, KONUSANLAR):
        if not kimler:
            continue
        r = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(k0), "-t", str(k1 - k0), "-i", str(KLASOR / dosya),
                            "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
        x = np.frombuffer(r, np.float32)
        n = 16000 // FPS_Z
        m = len(x) // n
        rms = np.sqrt((x[:m * n].reshape(m, n) ** 2).mean(axis=1))
        ref = np.percentile(rms, 90) + 1e-6
        z = np.clip((rms / ref - 0.12) / 0.8, 0, 1)
        z = np.convolve(z, np.ones(3) / 3, mode="same")
        for kim in kimler:
            _ZARF.setdefault(kim, []).append((yer, z))
    return _ZARF


def acik(kim, t):
    for yer, z in _zarflar().get(kim, []):
        i = int((t - yer) * FPS_Z)
        if 0 <= i < len(z):
            return float(z[i])
    return 0.0


def kirpiyor(kim, t, ek=0.0):
    per = 3.1 + (sum(map(ord, kim)) % 7) * 0.23
    faz = (sum(map(ord, kim)) * 0.37 + ek) % per
    return (t + faz) % per < 0.13


def yuzler(sahne_ad, t):
    out = {}
    for kim, (gozler, agiz) in YUZ[sahne_ad].items():
        out[kim] = dict(gozler=gozler, agiz=agiz, kirp=kirpiyor(kim, t, len(sahne_ad)), acik=acik(kim, t))
    return out


# ---------------------------------------------------------------- sahne 1-3: aile, telefon, kargo
def kutu_ciz(art, t):
    """Kargo kutusu: 10.4'te yukarıdan düşer, sekip oturur (çizim koordinatı r4)."""
    if t < 10.4:
        return
    u = (t - 10.4) / 0.45
    zemin_y = 1125
    if u < 1:
        y = zemin_y - 900 * (1 - u * u)
        ez = 1.0
    else:
        v = t - 10.85
        y = zemin_y - 40 * abs(math.sin(v * 9)) * math.exp(-v * 6)
        ez = 1 + 0.08 * math.exp(-v * 10)
    d = ImageDraw.Draw(art, "RGBA")
    cx, w, h = 610, 230 * ez, 170 / ez
    x0, y0, x1, y1 = cx - w / 2, y - h, cx + w / 2, y
    d.ellipse((x0 - 10, y1 - 14, x1 + 10, y1 + 16), fill=(0, 0, 0, 50))
    d.rectangle((x0, y0, x1, y1), fill=(205, 150, 95), outline=(90, 55, 30), width=5)
    d.polygon([(x0, y0), (x0 + 25, y0 - 30), (x1 + 25, y0 - 30), (x1, y0)], fill=(225, 175, 120),
              outline=(90, 55, 30), width=5)
    d.polygon([(x1, y0), (x1 + 25, y0 - 30), (x1 + 25, y1 - 30), (x1, y1)], fill=(175, 120, 70),
              outline=(90, 55, 30), width=5)
    d.rectangle((cx - 16, y0 - 2, cx + 16, y1), fill=(235, 215, 170))
    d.rounded_rectangle((cx - 85, y0 + 55, cx + 85, y0 + 115), radius=10, fill=(255, 255, 255),
                        outline=(90, 55, 30), width=3)
    d.text((cx, y0 + 86), "3dmafyalari", font=fnt(30), fill=(200, 40, 40), anchor="mm")


def aile_hareket(t):
    h = {"anne": nefes(t, 0), "baba": nefes(t, 1.3), "bati": nefes(t, 2.1), "defne": nefes(t, 0.7)}
    if aralik(t, 0.2, 3.35):
        h["anne"] = topla(h["anne"], konus(t, 0, 0.7))
    if aralik(t, 3.45, 8.85):
        h["baba"] = topla(h["baba"], konus(t, 0.5, 0.7))
    if aralik(t, 10.6, 12.6):
        h["bati"] = topla(h["bati"], zipla(t, 0, 9, 2.4))
        h["defne"] = topla(h["defne"], zipla(t, 1.5, 9, 2.4))
        h["baba"] = topla(h["baba"], konus(t, 0.5, 0.6))
    return h


def sahne_aile(t):
    s = sahne("r4")
    art = s.kare(aile_hareket(t), ekstra=lambda a: kutu_ciz(a, t), yuzler=yuzler("r4", t))
    if t < 3.4:
        cx, cy, z = kamera_yolu([(0.0, 603, 660, 0.90), (3.4, 520, 640, 1.05)], t)
    else:
        cx, cy, z = kamera_yolu([(10.0, 603, 700, 0.92), (12.4, 603, 680, 0.98)], t)
    return kamera(art, cx, cy, z, s.zemin).convert("RGBA")


def urun_resmi():
    if "urun" not in _G:
        g = gorsel("g1_kirmizi.jpg").crop((180, 240, 1040, 976))
        _G["urun"] = g
    return _G["urun"]


def telefon(img, t):
    """Telefonda 3dmafyalari mağaza sayfası: ürün, isim yazma, sipariş ver, onay."""
    u_gir = yum((t - 3.4) / 0.45)
    pw, ph = 620, 1180
    px = (W - pw) // 2
    py = int(300 + (1 - u_gir) * 1500)
    k = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(k)
    d.rounded_rectangle((px - 10, py - 10, px + pw + 10, py + ph + 10), radius=80, fill=(0, 0, 0, 90))
    d.rounded_rectangle((px, py, px + pw, py + ph), radius=74, fill=(25, 25, 30, 255))
    sx0, sy0, sx1, sy1 = px + 22, py + 22, px + pw - 22, py + ph - 22
    ekran = Image.new("RGBA", (sx1 - sx0, sy1 - sy0), (255, 255, 255, 255))
    e = ImageDraw.Draw(ekran)
    ew = ekran.width
    # adres çubuğu
    e.rounded_rectangle((20, 50, ew - 20, 100), radius=25, fill=(238, 238, 242))
    e.text((ew / 2, 76), "shopier.com/3dmafyalari", font=fnt(28, INTER), fill=(60, 60, 70), anchor="mm")
    # mağaza başlığı
    e.text((ew / 2, 150), "3dmafyalari", font=fnt(46), fill=(200, 40, 40), anchor="mm")
    # ürün
    ur = urun_resmi()
    uh = int(ew * ur.height / ur.width)
    ekran.paste(ur.resize((ew, uh), Image.LANCZOS), (0, 190))
    y = 190 + uh + 22
    e.text((30, y), "Kişiye Özel Kalemlik", font=fnt(44), fill=(30, 30, 35))
    e.text((30, y + 56), "İster isimli, ister isimsiz", font=fnt(30, INTER), fill=(110, 110, 120))
    # isim alanları (yazılıyor)
    y2 = y + 110
    for i, (isim, t0) in enumerate([("BATI", 5.3), ("DEFNE", 6.5)]):
        yy = y2 + i * 78
        e.rounded_rectangle((30, yy, ew - 30, yy + 62), radius=14, fill=(248, 248, 250),
                            outline=(200, 40, 40) if aralik(t, t0 - 0.2, t0 + 1.0) else (210, 210, 215), width=3)
        n = int(max(0, min(len(isim), (t - t0) / 0.16 + 1))) if t >= t0 else 0
        e.text((50, yy + 31), f"İsim {i + 1}:", font=fnt(28, INTER), fill=(140, 140, 150), anchor="lm")
        yaz = isim[:n] + ("|" if aralik(t, t0 - 0.2, t0 + 1.0) and int(t * 4) % 2 == 0 else "")
        e.text((185, yy + 33), yaz, font=fnt(38), fill=(30, 30, 35), anchor="lm")
    # sipariş butonu
    by = y2 + 170
    bas = aralik(t, 8.9, 9.1)
    bo = 6 if bas else 0
    e.rounded_rectangle((30 + bo, by + bo, ew - 30 - bo, by + 92 - bo), radius=46,
                        fill=(200, 40, 40) if not bas else (160, 25, 25))
    e.text((ew / 2, by + 46), "Sipariş Ver", font=fnt(46), fill=(255, 255, 255), anchor="mm")
    # dokunma halkası
    if aralik(t, 8.85, 9.4):
        v = (t - 8.85) / 0.55
        r = 30 + 80 * v
        e.ellipse((ew / 2 - r, by + 46 - r, ew / 2 + r, by + 46 + r), outline=(255, 255, 255, int(255 * (1 - v))),
                  width=8)
        e.ellipse((ew / 2 - 26, by + 20, ew / 2 + 26, by + 72), fill=(255, 255, 255, int(180 * (1 - v))))
    # onay
    if t >= 9.2:
        v = yum((t - 9.2) / 0.3)
        ort = Image.new("RGBA", ekran.size, (255, 255, 255, int(235 * v)))
        o = ImageDraw.Draw(ort)
        r = 110 * sicra((t - 9.2) / 0.35)
        cx, cy = ew / 2, ekran.height / 2 - 60
        o.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(60, 190, 90, int(255 * v)))
        o.line([(cx - r * 0.45, cy + r * 0.02), (cx - r * 0.1, cy + r * 0.38), (cx + r * 0.5, cy - r * 0.35)],
               fill=(255, 255, 255, int(255 * v)), width=int(r * 0.16), joint="curve")
        o.text((cx, cy + 170), "Siparişiniz alındı!", font=fnt(50), fill=(40, 40, 45, int(255 * v)), anchor="mm")
        ekran = Image.alpha_composite(ekran, ort)
    m = Image.new("L", ekran.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, ekran.width - 1, ekran.height - 1), radius=56, fill=255)
    k.paste(ekran, (sx0, sy0), m)
    d.rounded_rectangle((px + pw / 2 - 70, py + 32, px + pw / 2 + 70, py + 62), radius=15, fill=(25, 25, 30, 255))
    img.alpha_composite(k)
    if t >= 9.2:
        konfeti(img, t, 9.2, seed=9, sure=1.0)


def sahne_telefon(t):
    s = sahne("r4")
    art = s.kare(aile_hareket(t), yuzler=yuzler("r4", t))
    arka = kamera(art, 640, 560, 1.35, s.zemin).filter(ImageFilter.GaussianBlur(10))
    arka = Image.blend(arka, Image.new("RGB", (W, H), (40, 30, 20)), 0.25).convert("RGBA")
    telefon(arka, t)
    return arka


# ---------------------------------------------------------------- sahne 3: kapıda kargocu
def kargo_cizim():
    """Kargocu çizimi (2x büyütülmüş); paketin ön yüzüne 3dmafyalari + shopier etiketi basılır."""
    if "kargo" in _G:
        return _G["kargo"]
    k = 2
    art = gorsel("kargo_a.png").resize((1280 * k, 720 * k), Image.LANCZOS).convert("RGBA")
    # paket ön yüzü (orijinal koordinat): x 466-755, y 360-530; başparmaklar sol alt kenarda
    x0, y0, x1, y1 = 466 * k, 360 * k, 755 * k, 530 * k
    cx = (x0 + x1) / 2 + 6 * k
    katman = Image.new("RGBA", art.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(katman)
    # mürekkep baskı gibi koyu kırmızı marka adı
    d.text((cx, y0 + 52 * k), "3dmafyalari", font=fnt(46 * k), fill=(170, 30, 30, 235), anchor="mm")
    d.line((cx - 105 * k, y0 + 84 * k, cx + 105 * k, y0 + 84 * k), fill=(170, 30, 30, 200), width=3 * k)
    # beyaz kargo etiketi: shopier adresi
    f = fnt(21 * k, INTER)
    yazi = "shopier.com/3dmafyalari"
    tw = d.textlength(yazi, font=f)
    ey = y0 + 118 * k
    d.rounded_rectangle((cx - tw / 2 - 14 * k, ey - 19 * k, cx + tw / 2 + 14 * k, ey + 19 * k), radius=6 * k,
                        fill=(250, 248, 240, 245), outline=(120, 90, 60, 220), width=2 * k)
    d.text((cx, ey), yazi, font=f, fill=(40, 40, 50, 255), anchor="mm")
    # hafif kâğıt dokusu için çok az bulanıklaştır
    katman = katman.filter(ImageFilter.GaussianBlur(0.6 * k))
    art.alpha_composite(katman)
    _G["kargo"] = art.convert("RGB")
    return _G["kargo"]


def sahne_kargo(t):
    art = kargo_cizim()
    k = 2
    if (t - 10.0) % 1.6 > 1.45:  # kargocu göz kırpar
        art = kukla.yuz_ciz(art.convert("RGBA"), 0, 0, dict(
            kirp=True, gozler=[(607 * k, 127 * k, 14 * k, 16 * k), (667 * k, 132 * k, 13 * k, 15 * k)]),
            art).convert("RGB")
    cx, cy, z = kamera_yolu([(10.0, 612 * k, 360 * k, 2.72 / k), (12.4, 612 * k, 345 * k, 2.95 / k)], t)
    cx += 6 * math.sin(t * 2.1)
    cy += 4 * math.sin(t * 1.7 + 1)
    img = kamera(art, cx, cy, z, (240, 230, 210)).convert("RGBA")
    # paket etrafında parıltılar (ekran koordinatı)
    pariltilar(img, t, [(130, 960), (950, 950), (960, 1420), (120, 1430)], seed=9)
    # "Ding-dong!" balonu
    if aralik(t, 10.02, 10.95):
        baslik(img, "Ding-dong!", 150, 110, (255, 255, 255), (t - 10.02) / 0.2, (t - 10.75) / 0.2)
    return img


# ---------------------------------------------------------------- sahne 4: hediye
def sahne_hediye(t):
    s = sahne("r3")
    h = {"anne": nefes(t, 0), "baba": nefes(t, 1.0), "bati": nefes(t, 2), "defne": nefes(t, 3)}
    if aralik(t, 12.5, 13.9):
        h["anne"] = topla(h["anne"], konus(t, 0, 0.8))
        h["baba"] = topla(h["baba"], konus(t, 1, 0.8))
    h["bati"] = topla(h["bati"], zipla(t, 0.0, 16 if t < 17.6 else 8, 2.2))
    h["defne"] = topla(h["defne"], zipla(t, 2.0, 8 if t < 17.6 else 16, 2.2))
    if aralik(t, 13.9, 17.6):
        h["bati"] = topla(h["bati"], konus(t, 0, 0.8))
    if aralik(t, 17.7, 20.95):
        h["defne"] = topla(h["defne"], konus(t, 0, 0.8))

    def ek(a):
        pariltilar(a, t, [(360, 500), (610, 470)])
        if t >= 17.9:
            kalpler(a, t, 17.9, 650, 640)
    art = s.kare(h, ekstra=ek, yuzler=yuzler("r3", t))
    cx, cy, z = kamera_yolu([(12.4, 512, 560, 1.06), (13.75, 512, 560, 1.06), (14.35, 410, 600, 1.7),
                             (17.55, 425, 610, 1.85), (18.15, 625, 640, 1.7), (20.9, 640, 650, 1.85)], t)
    img = kamera(art, cx, cy, z, s.zemin).convert("RGBA")
    if t < 13.9:
        baslik(img, "SÜRPRİİİZ!", 300, 140, (255, 214, 64), (t - 12.5) / 0.4, (t - 13.6) / 0.3)
    return img


# ---------------------------------------------------------------- sahne 5: okul bahçesi
def sahne_okul(t):
    s = sahne("r1")
    h = {}
    for i, ad in enumerate(["ela", "bati", "defne", "mustafa", "ibrahim"]):
        h[ad] = topla(nefes(t, i), salla(t, i * 1.3, 2.0, 0.8))
    if aralik(t, 21.4, 24.45):
        h["mustafa"] = topla(h["mustafa"], konus(t, 0, 1.0))
    if aralik(t, 24.55, 28.4):
        h["bati"] = topla(h["bati"], konus(t, 0, 1.0))
    if aralik(t, 28.55, 30.6):
        h["mustafa"] = topla(h["mustafa"], topla(konus(t, 0, 1.0), zipla(t, 0, 7, 2.0)))
    art = s.kare(h, ekstra=lambda a: pariltilar(a, t, [(370, 680), (520, 700)], seed=3),
                 yuzler=yuzler("r1", t))
    cx, cy, z = kamera_yolu([(21.1, 512, 590, 1.06), (21.35, 512, 590, 1.06), (21.95, 660, 650, 1.75),
                             (24.45, 665, 655, 1.9), (25.05, 375, 650, 1.75), (28.3, 372, 660, 1.9),
                             (28.85, 600, 650, 1.6), (30.6, 612, 655, 1.7)], t)
    img = kamera(art, cx, cy, z, s.zemin).convert("RGBA")
    baslik(img, "Ertesi gün okulda...", 230, 92, (255, 255, 255), (t - 21.1) / 0.35, (t - 22.4) / 0.3,
           kontur=(40, 90, 150))
    return img


# ---------------------------------------------------------------- sahne 6: sınıf
def sahne_sinif(t):
    s = sahne("r2")
    h = {}
    for i, ad in enumerate(["sari", "bati", "ela", "orgu", "mustafa", "defne"]):
        h[ad] = nefes(t, i)
    if aralik(t, 30.8, 34.55):
        h["ela"] = topla(h["ela"], konus(t, 0, 0.6))
    if aralik(t, 34.65, 39.45):
        h["defne"] = topla(h["defne"], konus(t, 0, 0.6))
    if t >= 39.5:
        for i, ad in enumerate(h):
            h[ad] = topla(h[ad], zipla(t, i * 1.1, 7, 2.6))
    art = s.kare(h, ekstra=lambda a: pariltilar(a, t, [(820, 740), (360, 780)], seed=5),
                 yuzler=yuzler("r2", t))
    cx, cy, z = kamera_yolu([(30.7, 512, 600, 1.06), (30.85, 512, 600, 1.06), (31.45, 430, 560, 1.75),
                             (34.5, 432, 565, 1.9), (35.1, 805, 640, 1.75), (39.3, 810, 650, 1.9),
                             (39.8, 512, 600, 1.06)], t)
    img = kamera(art, cx, cy, z, s.zemin).convert("RGBA")
    if t >= 39.5:
        konfeti(img, t, 39.5)
    return img


# ---------------------------------------------------------------- sahne 7: reklam
def foto_kart(foto, t, t0, sure, ust_yazi, alt_yazi=None):
    g = gorsel(foto)
    u = (t - t0) / sure
    arka = g.resize((int(g.width * H / g.height), H), Image.LANCZOS)
    x = (arka.width - W) // 2
    arka = arka.crop((x, 0, x + W, H)).filter(ImageFilter.GaussianBlur(28))
    arka = Image.blend(arka, Image.new("RGB", (W, H), (15, 12, 10)), 0.45).convert("RGBA")
    z = 1.0 + 0.06 * u
    gw = int(1000 * z)
    gh = int(gw * g.height / g.width)
    kart = g.resize((gw, gh), Image.LANCZOS)
    m = Image.new("L", kart.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, gw - 1, gh - 1), radius=36, fill=255)
    gol = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    yy = 960 - gh // 2 + 40
    ImageDraw.Draw(gol).rounded_rectangle(((W - gw) // 2 + 10, yy + 18, (W + gw) // 2 + 10, yy + gh + 18),
                                          radius=36, fill=(0, 0, 0, 150))
    arka.alpha_composite(gol.filter(ImageFilter.GaussianBlur(18)))
    arka.paste(kart, ((W - gw) // 2, yy), m)
    baslik(arka, ust_yazi, 300, 84, (255, 214, 64), (t - t0) / 0.35)
    if alt_yazi:
        baslik(arka, alt_yazi, 1640, 64, (255, 255, 255), (t - t0 - 0.3) / 0.35)
    return arka


def _instagram_simge(boyut):
    s = boyut * 4
    y, x = [v.astype("float32") for v in np.mgrid[0:s, 0:s]]
    u = np.clip((x * 0.35 + (s - y) * 0.65) / s, 0, 1)
    duraklar = [(0.0, (254, 218, 117)), (0.25, (250, 126, 30)), (0.5, (214, 41, 118)),
                (0.75, (150, 47, 191)), (1.0, (79, 91, 213))]
    rgb = np.zeros((s, s, 3), np.float32)
    for (u0, c0), (u1, c1) in zip(duraklar, duraklar[1:]):
        m = (u >= u0) & (u <= u1)
        k = ((u - u0) / (u1 - u0))[m][:, None]
        rgb[m] = np.array(c0) * (1 - k) + np.array(c1) * k
    im = Image.fromarray(rgb.astype("uint8")).convert("RGBA")
    maske = Image.new("L", (s, s), 0)
    ImageDraw.Draw(maske).rounded_rectangle((0, 0, s - 1, s - 1), radius=int(s * 0.28), fill=255)
    im.putalpha(maske)
    d = ImageDraw.Draw(im)
    w = int(s * 0.075)
    p = s * 0.2
    d.rounded_rectangle((p, p, s - p, s - p), radius=int(s * 0.17), outline="white", width=w)
    r = s * 0.15
    d.ellipse((s / 2 - r, s / 2 - r, s / 2 + r, s / 2 + r), outline="white", width=w)
    rr = s * 0.045
    d.ellipse((s * 0.69 - rr, s * 0.31 - rr, s * 0.69 + rr, s * 0.31 + rr), fill="white")
    return im.resize((boyut, boyut), Image.LANCZOS)


def kapanis(t):
    t0 = 46.7
    g = gorsel("g2_siyah.jpg")
    arka = g.resize((int(g.width * H / g.height), H), Image.LANCZOS)
    x = (arka.width - W) // 2
    arka = arka.crop((x, 0, x + W, H)).filter(ImageFilter.GaussianBlur(22))
    arka = Image.blend(arka, Image.new("RGB", (W, H), (10, 8, 8)), 0.55).convert("RGBA")
    # ortada gerçek ürün fotoğrafı (kırmızı isimli kalemlikler)
    k = gorsel("g1_kirmizi.jpg").crop((180, 240, 1040, 976))
    u = yum((t - t0) / 0.5)
    kw = int(760 * (0.85 + 0.15 * u))
    kh = int(kw * k.height / k.width)
    kart = k.resize((kw, kh), Image.LANCZOS).convert("RGBA")
    m = Image.new("L", kart.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, kw - 1, kh - 1), radius=30, fill=int(255 * u))
    cerceve = Image.new("RGBA", (kw + 24, kh + 24), (255, 255, 255, int(255 * u)))
    cm = Image.new("L", cerceve.size, 0)
    ImageDraw.Draw(cm).rounded_rectangle((0, 0, kw + 23, kh + 23), radius=40, fill=int(255 * u))
    cerceve.paste(kart, (12, 12), m)
    cerceve = cerceve.rotate(-2.5, Image.BICUBIC, expand=True)
    cmr = cm.rotate(-2.5, Image.BICUBIC, expand=True)
    arka.paste(cerceve, ((W - cerceve.width) // 2, 640 - cerceve.height // 2 + 300), cmr)
    d = ImageDraw.Draw(arka)
    # instagram + ad
    if t >= t0 + 0.2:
        v = sicra((t - t0 - 0.2) / 0.35)
        simge = _instagram_simge(int(96 * v))
        f = fnt(int(90 * v))
        yazi = "3dmafyalari"
        tw = d.textlength(yazi, font=f)
        top = simge.width + 24 + tw
        x0 = (W - top) / 2
        arka.alpha_composite(simge, (int(x0), int(250 - simge.height / 2)))
        d.text((x0 + simge.width + 24, 252), yazi, font=f, fill=(255, 255, 255), anchor="lm",
               stroke_width=4, stroke_fill=(0, 0, 0))
    if t >= t0 + 0.7:
        v = sicra((t - t0 - 0.7) / 0.35)
        f = fnt(int(54 * v))
        yazi = "shopier.com/3dmafyalari"
        tw = d.textlength(yazi, font=f)
        d.rounded_rectangle((W / 2 - tw / 2 - 40, 360, W / 2 + tw / 2 + 40, 360 + 92 * v), radius=46,
                            fill=(255, 255, 255))
        d.text((W / 2, 360 + 46 * v), yazi, font=f, fill=(200, 40, 40), anchor="mm")
    satirlar = [
        (47.6, 1330, "İster isimli, ister isimsiz!", 76, (255, 214, 64)),
        (48.3, 1440, "Sipariş için Instagram'dan DM at", 56, (255, 255, 255)),
        (49.0, 1520, "ya da Shopier'den hemen sipariş ver!", 56, (255, 255, 255)),
        (50.0, 1640, "Okula başlayanlara harika bir hediye!", 50, (184, 243, 90)),
    ]
    for bas, y, metin, boyut, renk in satirlar:
        baslik(arka, metin, y, boyut, renk, (t - bas) / 0.35, kontur=(0, 0, 0))
    return arka


# ---------------------------------------------------------------- ana çizim
SAHNELER = [  # (bas, son, fonksiyon)
    (0.0, 3.4, sahne_aile),
    (3.4, 10.0, sahne_telefon),
    (10.0, 12.4, sahne_kargo),
    (12.4, 21.1, sahne_hediye),
    (21.1, 30.7, sahne_okul),
    (30.7, 41.4, sahne_sinif),
    (41.4, 44.5, lambda t: foto_kart("g2_siyah.jpg", t, 41.4, 3.1, "Özenle üretilir",
                                     "Kişiye özel kalemlik")),
    (44.5, 46.7, lambda t: foto_kart("g1_kirmizi.jpg", t, 44.5, 2.2, "İster isimli,", "ister isimsiz!")),
    (46.7, SURE + 1, kapanis),
]
GECIS = 0.22  # sahne arası çapraz geçiş


def sahne_kare(t):
    i = next(k for k, (a, b, _) in enumerate(SAHNELER) if a <= t < b)
    a, b, fn = SAHNELER[i]
    img = fn(t)
    if i > 0 and t - a < GECIS and SAHNELER[i - 1][2] is not fn:
        onceki = SAHNELER[i - 1][2](a - 0.001)
        img = Image.blend(onceki, img, yum((t - a) / GECIS))
    return img


def ciz_ek(img, t, M):
    kare = sahne_kare(t)
    img.paste(kare.convert("RGBA"), (0, 0))
    for bas, son, metin, renk in ALTYAZI:
        if bas - 0.01 <= t <= son:
            y = 1660
            M.yazi_ciz(img, metin, y, 58, (t - bas) / 0.25, (t - (son - 0.2)) / 0.2,
                       kalinlik=BALOO, aralik=0, vurgu=renk)
