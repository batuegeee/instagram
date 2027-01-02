"""025 · Şirinler konuşuyor — 3dmafyalari (~30 sn).

Kullanıcının fotoğrafı bozulmadan: Şirin Baba (dede sesi) ve Şirine (genç kız sesi) sırayla konuşur,
ağız/sakal sese göre oynar, altyazı çıkar → Instagram / Shopier kapanışı.
"""
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

KLASOR = Path(__file__).resolve().parent
sys.path.insert(0, str(KLASOR.parent.parent / "araclar"))
sys.path.insert(0, str(KLASOR))
import kukla  # noqa: E402
from kukla import kamera_yolu  # noqa: E402
from agiz import baba_konus, hareket, sirine_konus  # noqa: E402

W, H = 1080, 1920
SURE = 30.0
BANT = 0
GREN = 0
VINYET = 0.0
DUCK = 0.3
EFEKT_SES = 0.5
BALOO = str(KLASOR.parent.parent / "araclar/cizgi/varliklar/font/Baloo2-ExtraBold.ttf")
INTER = "/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"

PLANLAR = [dict(foto="bos.png", tur="yok", bas=0.0, son=SURE + 1, a=(540, 960, 1080), b=(540, 960, 1080))]
GECISLER = []
YAZILAR = []

# ---------------------------------------------------------------- ses
S = "ses/"
REPLIKLER = [  # (dosya, süre, yer, konuşan, altyazı)
    ("b1.wav", 3.25, 0.8, "baba", "Merhaba çocuklar!\nBiz Şirin Köyü'nden geldik!"),
    ("s1.wav", 3.55, 4.55, "sirine", "Hi hi! Ben de geldim!\nBakın, çiçeğim de var!"),
    ("b2.wav", 3.30, 8.6, "baba", "Artık evinizde, ofisinizde...\nhep yanınızdayız!"),
    ("s2.wav", 3.58, 12.4, "sirine", "Bizi almak istiyorsanız...\n3D Mafyaları'na yazın!"),
    ("b3.wav", 5.15, 16.5, "baba", "Instagram'dan mesaj atın,\nya da Shopier'den sipariş verin.\nŞirin kalın!"),
]
CUMLELER = [(S + f, 0, d, yer) for f, d, yer, _, _ in REPLIKLER]
KONUSANLAR = [[kim] for _, _, _, kim, _ in REPLIKLER]

KAPANIS = 22.2
TAKIP, SHOP = KAPANIS + 1.25, KAPANIS + 2.05

SESLER = [
    ("dosya", 0.0, S + "muzik.mp3", 0.35, 0.0, 0.8),
    ("whoosh", KAPANIS, 0.4, 0.3),
    ("pop", TAKIP, 1000.0, 0.5), ("nota", TAKIP + 0.05, 1568.0, 0.3),
    ("pop", SHOP, 850.0, 0.4),
]

# ---------------------------------------------------------------- yardımcılar
F = KLASOR / "foto"
_G, _F = {}, {}
PEMBE, SIYAH, LACI, KREM = (236, 72, 140), (40, 40, 48), (35, 55, 130), (232, 214, 180)


def fnt(boyut, yol=BALOO):
    boyut = max(1, int(boyut))
    if (yol, boyut) not in _F:
        _F[(yol, boyut)] = ImageFont.truetype(yol, boyut)
    return _F[(yol, boyut)]


def gorsel(ad, mod="RGB"):
    if (ad, mod) not in _G:
        _G[(ad, mod)] = Image.open(F / ad).convert(mod)
    return _G[(ad, mod)]


yum = kukla.yumusak


def sicra(u):
    u = min(max(u, 0), 1)
    return 1 + 0.25 * math.sin(u * math.pi) * (1 - u) if u < 1 else 1.0


def kam(art, cx, cy, z):
    z = max(z, H / art.height, W / art.width)
    hw, hh = W / 2 / z, H / 2 / z
    cx = min(max(cx, hw), art.width - hw)
    cy = min(max(cy, hh), art.height - hh)
    return kukla.kamera(art, cx, cy, z, (0, 0, 0)).convert("RGBA"), (cx, cy, z)


def ekran(p, kp):
    cx, cy, z = kp
    return (W / 2 + (p[0] - cx) * z, H / 2 + (p[1] - cy) * z)


def yildiz(d, x, y, r, renk, alfa=255):
    p = []
    for i in range(8):
        a = math.pi / 4 * i - math.pi / 2
        rr = r if i % 2 == 0 else r * 0.32
        p.append((x + rr * math.cos(a), y + rr * math.sin(a)))
    d.polygon(p, fill=tuple(renk) + (int(alfa),))


def pariltilar(img, t, noktalar, renk=(255, 214, 64), seed=1, yay=70, boy=12):
    d = ImageDraw.Draw(img, "RGBA")
    rng = np.random.default_rng(seed)
    for (x, y) in noktalar:
        for _ in range(5):
            ox, oy = rng.uniform(-yay, yay), rng.uniform(-yay, yay)
            s = max(0.0, math.sin(t * 3.2 + rng.uniform(0, 6.28)))
            if s > 0.05:
                yildiz(d, x + ox, y + oy, boy * 0.6 + boy * s, renk, 255 * s)


def patlama(img, t, t0, x, y, sure=0.7, n=16, r=260, renk=(255, 240, 150), seed=7, boy=16):
    u = (t - t0) / sure
    if not (0 <= u < 1):
        return
    d = ImageDraw.Draw(img, "RGBA")
    rng = np.random.default_rng(seed)
    for _ in range(n):
        a = rng.uniform(0, 2 * math.pi)
        rr = r * rng.uniform(0.5, 1.0) * (1 - (1 - u) ** 2)
        yildiz(d, x + rr * math.cos(a), y + rr * math.sin(a), boy * (1 - u * 0.6), renk, 255 * (1 - u))


def konfeti(img, t, t0, seed=4, sure=2.4):
    u = t - t0
    if not (0 <= u < sure):
        return
    d = ImageDraw.Draw(img, "RGBA")
    rng = np.random.default_rng(seed)
    renkler = [PEMBE, SIYAH, LACI, KREM, (255, 200, 60)]
    for k in range(100):
        x0, vy, vx = rng.uniform(0, W), rng.uniform(380, 900), rng.uniform(-120, 120)
        x = x0 + vx * u + 30 * math.sin(u * 5 + k)
        y = -40 + vy * u
        a, s = u * 8 + k, rng.uniform(9, 16)
        alfa = int(255 * min(1, (sure - u) * 2))
        p = [(x + s * math.cos(a + q), y + s * 0.6 * math.sin(a + q)) for q in (0, 1.6, 3.14, 4.7)]
        d.polygon(p, fill=renkler[k % 5] + (alfa,))


def baslik(img, metin, y, boyut, renk, u_ic, u_dis=0.0, kontur=(40, 20, 60), x=W / 2):
    a = yum(u_ic) * (1 - yum(u_dis))
    if a <= 0:
        return
    f = fnt(boyut * sicra(u_ic))
    k = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(k)
    d.text((x + 4, y + 7), metin, font=f, fill=(0, 0, 0, 110), anchor="mm", stroke_width=boyut // 9,
           stroke_fill=(0, 0, 0, 110))
    d.text((x, y), metin, font=f, fill=tuple(renk) + (255,), anchor="mm", stroke_width=boyut // 9,
           stroke_fill=tuple(kontur) + (255,))
    if a < 1:
        k.putalpha(k.getchannel("A").point(lambda p: int(p * a)))
    img.alpha_composite(k)


def balon(img, metin, x, y, t, t0, sure, boyut=64, renk=(40, 30, 60), kuyruk=(0, 1), zemin=(255, 255, 255)):
    """Çizgi roman konuşma balonu: (x, y) balon merkezi, kuyruk yönü (dx, dy)."""
    u = (t - t0) / 0.22
    v = (t - (t0 + sure - 0.18)) / 0.18
    a = yum(u) * (1 - yum(v))
    if a <= 0 or t < t0:
        return
    s = sicra(u)
    f = fnt(boyut * s)
    d0 = ImageDraw.Draw(img)
    tw = d0.textlength(metin, font=f)
    w, h = tw + 70 * s, boyut * 1.45 * s
    k = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(k)
    kx, ky = x + kuyruk[0] * w * 0.25, y + kuyruk[1] * h * 0.5
    uc = (kx + kuyruk[0] * 55 * s, ky + kuyruk[1] * 55 * s)
    d.polygon([(kx - 22 * s, ky - 10 * kuyruk[1]), (kx + 22 * s, ky - 10 * kuyruk[1]), uc], fill=(40, 30, 60, 255))
    d.ellipse((x - w / 2 - 5, y - h / 2 - 5, x + w / 2 + 5, y + h / 2 + 5), fill=(40, 30, 60, 255))
    d.polygon([(kx - 16 * s, ky - 14 * kuyruk[1]), (kx + 16 * s, ky - 14 * kuyruk[1]),
               (uc[0] - kuyruk[0] * 9, uc[1] - kuyruk[1] * 9)], fill=zemin + (255,))
    d.ellipse((x - w / 2, y - h / 2, x + w / 2, y + h / 2), fill=zemin + (255,))
    d.text((x, y + 2), metin, font=f, fill=renk + (255,), anchor="mm")
    if a < 1:
        k.putalpha(k.getchannel("A").point(lambda p: int(p * a)))
    img.alpha_composite(k)


def etiket(img, metin, x, y, hx, hy, t, t0, renk=PEMBE):
    """Ürün parçasını gösteren ok + hap etiket."""
    u = yum((t - t0) / 0.3)
    if u <= 0:
        return
    d = ImageDraw.Draw(img)
    ex, ey = x + (hx - x) * (1 - u), y + (hy - y) * (1 - u)
    d.line((hx, hy, ex, ey), fill=(255, 255, 255), width=6)
    d.ellipse((hx - 12, hy - 12, hx + 12, hy + 12), fill=(255, 255, 255), outline=renk, width=5)
    f = fnt(50 * sicra((t - t0) / 0.3))
    tw = d.textlength(metin, font=f)
    d.rounded_rectangle((ex - tw / 2 - 30, ey - 40, ex + tw / 2 + 30, ey + 40), radius=40, fill=renk,
                        outline=(255, 255, 255), width=5)
    d.text((ex, ey + 1), metin, font=f, fill=(255, 255, 255), anchor="mm")




# ---------------------------------------------------------------- dudak zarfı
FPS_Z = 60
_ZARF = {}


def _zarflar():
    if _ZARF:
        return _ZARF
    import subprocess
    for (dosya, k0, k1, yer), kimler in zip(CUMLELER, KONUSANLAR):
        r = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(k0), "-t", str(k1 - k0), "-i", str(KLASOR / dosya),
                            "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
        x = np.frombuffer(r, np.float32)
        n = 16000 // FPS_Z
        m = len(x) // n
        rms = np.sqrt((x[:m * n].reshape(m, n) ** 2).mean(axis=1))
        z = np.clip((rms / (np.percentile(rms, 90) + 1e-6) - 0.12) / 0.8, 0, 1)
        z = np.convolve(z, np.ones(3) / 3, mode="same")
        for kim in kimler:
            _ZARF.setdefault(kim, []).append((yer, z))
    return _ZARF


def acik(kim, t):
    for yer, z in _zarflar().get(kim, []):
        i = int((t - yer) * FPS_Z)
        if 0 <= i < len(z):
            return float(z[i])
    return None


def kirpiyor(kim, t, ek=0.0):
    per = 2.9 + (sum(map(ord, kim)) % 7) * 0.21
    return (t + (sum(map(ord, kim)) * 0.37 + ek) % per) % per < 0.13


def daire_profil(boyut):
    k = ("profil", boyut)
    if k not in _G:
        p = gorsel("profil.png").resize((boyut, boyut), Image.LANCZOS).convert("RGBA")
        m = Image.new("L", (boyut, boyut), 0)
        ImageDraw.Draw(m).ellipse((0, 0, boyut - 1, boyut - 1), fill=255)
        p.putalpha(m)
        _G[k] = p
    return _G[k]


def instagram_simge(boyut):
    k = ("ig", boyut)
    if k in _G:
        return _G[k]
    s = boyut * 4
    y, x = [v.astype("float32") for v in np.mgrid[0:s, 0:s]]
    u = np.clip((x * 0.35 + (s - y) * 0.65) / s, 0, 1)
    duraklar = [(0.0, (254, 218, 117)), (0.25, (250, 126, 30)), (0.5, (214, 41, 118)), (0.75, (150, 47, 191)),
                (1.0, (79, 91, 213))]
    rgb = np.zeros((s, s, 3), np.float32)
    for (u0, c0), (u1, c1) in zip(duraklar, duraklar[1:]):
        m = (u >= u0) & (u <= u1)
        q = ((u - u0) / (u1 - u0))[m][:, None]
        rgb[m] = np.array(c0) * (1 - q) + np.array(c1) * q
    im = Image.fromarray(rgb.astype("uint8")).convert("RGBA")
    maske = Image.new("L", (s, s), 0)
    ImageDraw.Draw(maske).rounded_rectangle((0, 0, s - 1, s - 1), radius=int(s * 0.28), fill=255)
    im.putalpha(maske)
    d = ImageDraw.Draw(im)
    w, p, r, rr = int(s * 0.075), s * 0.2, s * 0.15, s * 0.045
    d.rounded_rectangle((p, p, s - p, s - p), radius=int(s * 0.17), outline="white", width=w)
    d.ellipse((s / 2 - r, s / 2 - r, s / 2 + r, s / 2 + r), outline="white", width=w)
    d.ellipse((s * 0.69 - rr, s * 0.31 - rr, s * 0.69 + rr, s * 0.31 + rr), fill="white")
    _G[k] = im.resize((boyut, boyut), Image.LANCZOS)
    return _G[k]


def kart(img, g, cx, cy, gw, aci=0.0):
    gh = int(gw * g.height / g.width)
    k = g.resize((gw, gh), Image.LANCZOS).convert("RGBA")
    m = Image.new("L", k.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, gw - 1, gh - 1), radius=24, fill=255)
    tam = Image.new("RGBA", (gw + 16, gh + 16), (0, 0, 0, 0))
    ImageDraw.Draw(tam).rounded_rectangle((0, 0, gw + 15, gh + 15), radius=30, fill=(255, 255, 255, 255))
    tam.paste(k, (8, 8), m)
    if aci:
        tam = tam.rotate(aci, Image.BICUBIC, expand=True)
    img.alpha_composite(tam, (int(cx - tam.width / 2), int(cy - tam.height / 2)))



# ---------------------------------------------------------------- sahne
ISIM = {"baba": ("Şirin Baba", (210, 40, 50)), "sirine": ("Şirine", (230, 170, 20))}
HEDEF = {"baba": (850, 1150, 1.38), "sirine": (420, 1110, 1.42), None: (640, 1120, 1.12)}


def konusan(t):
    for f, d, yer, kim, yazi in REPLIKLER:
        if yer - 0.1 <= t < yer + d + 0.25:
            return kim, yazi, yer, d
    return None, None, None, None


def _kam_durumu(t):
    # her replikte konuşana doğru yavaş, yumuşak kayış
    noktalar = [(0.0, *HEDEF[None])]
    for f, d, yer, kim, _ in REPLIKLER:
        noktalar.append((yer - 0.3, *noktalar[-1][1:]))
        noktalar.append((yer + 0.6, *HEDEF[kim]))
    noktalar.append((KAPANIS - 0.6, *noktalar[-1][1:]))
    noktalar.append((KAPANIS, *HEDEF[None]))
    return kamera_yolu(noktalar, t)


def altyazi(img, t):
    kim, yazi, yer, d = konusan(t)
    if not kim:
        return
    a = yum((t - yer + 0.1) / 0.2) * (1 - yum((t - yer - d - 0.05) / 0.2))
    if a <= 0:
        return
    k = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dr = ImageDraw.Draw(k)
    satirlar = yazi.split("\n")
    f = fnt(62)
    ad, renk = ISIM[kim]
    y0 = 1680 - 40 * (len(satirlar) - 1)
    fa = fnt(46)
    tw = dr.textlength(ad, font=fa)
    dr.rounded_rectangle((W / 2 - tw / 2 - 30, y0 - 112, W / 2 + tw / 2 + 30, y0 - 46), radius=33, fill=renk + (255,),
                         outline=(255, 255, 255, 255), width=4)
    dr.text((W / 2, y0 - 79), ad, font=fa, fill=(255, 255, 255, 255), anchor="mm")
    for i, s in enumerate(satirlar):
        dr.text((W / 2, y0 + i * 80), s, font=f, fill=(255, 255, 255, 255), anchor="mm", stroke_width=7,
                stroke_fill=(20, 15, 35, 255))
    if a < 1:
        k.putalpha(k.getchannel("A").point(lambda p: int(p * a)))
    img.alpha_composite(k)


def zarf(kim, t):
    """Replik boyunca 1, başında/sonunda yumuşak geçişli 0..1."""
    e = 0.0
    for f, d, yer, k, _ in REPLIKLER:
        if k == kim:
            e = max(e, yum((t - yer + 0.35) / 0.35) * (1 - yum((t - yer - d) / 0.45)))
    return e


def sahne_foto(t):
    foto = gorsel("u_sirinler.jpg")
    ab, asr = acik("baba", t), acik("sirine", t)
    if ab is not None:
        foto = baba_konus(foto, ab)
    if asr is not None:
        foto = sirine_konus(foto, asr)
    foto = hareket(foto, t, zarf("baba", t), zarf("sirine", t), ab or 0.0)
    cx, cy, z = _kam_durumu(t)
    img, _ = kam(foto, cx, cy, z)
    altyazi(img, t)
    return img


URUNLER = [("u_sirinler.jpg", (100, 680, 1200, 1680)), ("f4.jpg", (180, 560, 1280, 1560)),
           ("f1.jpg", (120, 420, 1220, 1420)), ("f7.jpg", (330, 300, 1330, 1210))]


def kapanis(t):
    k = ("deg",)
    if k not in _G:
        yy = np.linspace(0, 1, H)[:, None, None]
        a = np.array((40, 90, 170), np.float32) * (1 - yy) + np.array((15, 20, 50), np.float32) * yy
        _G[k] = Image.fromarray(np.repeat(a, W, axis=1).astype(np.uint8)).convert("RGBA")
    img = _G[k].copy()
    for i, (foto, kutu) in enumerate(URUNLER):
        u = (t - KAPANIS - 0.25 - i * 0.12) / 0.3
        if u > 0:
            cx = 290 if i % 2 == 0 else 790
            cy = 770 + (i // 2) * 450
            kart(img, gorsel(foto).crop(kutu), cx, cy, int(430 * sicra(u)), aci=(-3 if i % 2 == 0 else 3))
    u = yum((t - KAPANIS) / 0.4)
    oy = (1 - u) * 100
    kx0, ky0, kx1, ky1 = 70, 190, W - 70, 520
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((kx0, ky0 + oy, kx1, ky1 + oy), radius=44, fill=(255, 255, 255, int(250 * u)))
    if u > 0.3:
        cer = Image.new("RGBA", (210, 210), (0, 0, 0, 0))
        ImageDraw.Draw(cer).ellipse((0, 0, 209, 209), fill=(214, 41, 118, 255))
        cer.alpha_composite(daire_profil(192), (9, 9))
        img.alpha_composite(cer, (kx0 + 36, int(ky0 + 40 + oy)))
        img.alpha_composite(instagram_simge(62), (kx0 + 280, int(ky0 + 52 + oy)))
        d.text((kx0 + 358, ky0 + 84 + oy), "3dmafyalari", font=fnt(66), fill=(25, 20, 40), anchor="lm")
        d.text((kx0 + 282, ky0 + 158 + oy), "Şirin Baba & Şirine figürleri", font=fnt(32, INTER),
               fill=(110, 110, 125), anchor="lm")
        takip = t >= TAKIP
        bx0, by0, bx1, by1 = kx0 + 280, ky0 + 200 + oy, kx1 - 40, ky0 + 285 + oy
        ic = 6 if TAKIP - 0.12 <= t < TAKIP + 0.08 else 0
        d.rounded_rectangle((bx0 + ic, by0 + ic, bx1 - ic, by1 - ic), radius=20,
                            fill=(239, 239, 242) if takip else (0, 149, 246))
        d.text(((bx0 + bx1) / 2, (by0 + by1) / 2), "Takip ediliyor" if takip else "Takip Et", font=fnt(44),
               fill=(30, 30, 40) if takip else (255, 255, 255), anchor="mm")
        if TAKIP - 0.5 <= t < TAKIP + 0.5:
            v = (t - TAKIP + 0.5)
            hx, hy = (bx0 + bx1) / 2 + 60, (by0 + by1) / 2 + 30 + max(0, 0.5 - v) * 300
            d.ellipse((hx - 28, hy - 28, hx + 28, hy + 28), fill=(255, 255, 255, 200), outline=(60, 60, 60), width=4)
            if v > 0.5:
                r = 28 + (v - 0.5) * 160
                d.ellipse((hx - r, hy - r, hx + r, hy + r), outline=(0, 149, 246, int(255 * (1 - v))), width=6)
        if takip:
            patlama(img, t, TAKIP, (bx0 + bx1) / 2, (by0 + by1) / 2, sure=0.8, n=12, r=200, renk=(255, 110, 150),
                    seed=31)
    v = (t - SHOP) / 0.35
    if v > 0:
        s = sicra(v)
        f = fnt(64 * s)
        yazi = "shopier.com/3dmafyalari"
        tw = d.textlength(yazi, font=f)
        y = 1650
        d.rounded_rectangle((W / 2 - tw / 2 - 46, y - 60 * s, W / 2 + tw / 2 + 46, y + 60 * s), radius=60,
                            fill=(255, 214, 64))
        d.text((W / 2, y), yazi, font=f, fill=(25, 20, 40), anchor="mm")
        baslik(img, "Sipariş için DM at!", 1795, 66, (255, 255, 255), v, kontur=PEMBE)
    if t > SURE - 0.5:
        img.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * yum((t - SURE + 0.5) / 0.5)))))
    return img


SAHNELER = [(0.0, KAPANIS, sahne_foto), (KAPANIS, SURE + 1, kapanis)]
GECIS = 0.3


def sahne_kare(t):
    i = next(k for k, (a, b, _) in enumerate(SAHNELER) if a <= t < b)
    a, _, fn = SAHNELER[i]
    img = fn(t).convert("RGBA")
    if i > 0 and t - a < GECIS:
        img = Image.blend(SAHNELER[i - 1][2](a - 0.001).convert("RGBA"), img, yum((t - a) / GECIS))
    if t < 0.5:
        img.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * (1 - yum(t / 0.5))))))
    return img


def ciz_ek(img, t, M):
    img.paste(sahne_kare(t), (0, 0))
