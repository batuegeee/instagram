"""024 · Figür — 3dmafyalari, ikili figür seti (~32 sn).

Konuşma yok, az ses. Elif ofiste ışık saçan kargoyu açar → kullanıcının gerçek ürün fotoğrafları
(ken-burns) → Elif "Hi hi!" → evde iki kardeş hediye kutusunu açar → ev fotoğrafları → kardeşler
"Yaaay!" + konfeti → "Ofiste, evde, her yerde!" → Instagram / Shopier kapanışı.
"""
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

KLASOR = Path(__file__).resolve().parent
sys.path.insert(0, str(KLASOR.parent.parent / "araclar"))
import kukla  # noqa: E402
from kukla import kamera_yolu  # noqa: E402

W, H = 1080, 1920
SURE = 32.0
BANT = 0
GREN = 0
VINYET = 0.0
DUCK = 0.45
EFEKT_SES = 0.5
BALOO = str(KLASOR.parent.parent / "araclar/cizgi/varliklar/font/Baloo2-ExtraBold.ttf")
INTER = "/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"

PLANLAR = [dict(foto="bos.png", tur="yok", bas=0.0, son=SURE + 1, a=(540, 960, 1080), b=(540, 960, 1080))]
GECISLER = []
YAZILAR = []

# ---------------------------------------------------------------- ses
S = "ses/"
CUMLELER = [  # (dosya, kaynak başla, kaynak bitir, videodaki yer)
    (S + "e_ooh.wav", 0, 1.80, 1.55),
    (S + "e_hihi.wav", 0, 0.65, 10.0),
    (S + "k_vay.wav", 0, 1.30, 13.0),
    (S + "o_ooo.wav", 0, 1.45, 14.25),
    (S + "k_yay.wav", 0, 1.32, 22.0),
    (S + "o_yay.wav", 0, 1.47, 22.05),
]
KONUSANLAR = [["elif"], ["elif"], ["kiz"], ["oglan"], ["kiz"], ["oglan"]]

ACILIS, VITRIN, TEPKI, EV, VITRIN2, EVYAY, VITRIN3, KAPANIS = 0.0, 4.6, 9.6, 12.0, 16.4, 21.4, 24.4, 26.2
TAKIP, SHOP = 27.45, 28.25

SESLER = [
    ("dosya", 0.0, S + "muzik_k.wav", 0.8, 0.0, 0.6),
    ("nota", 1.5, 1568.0, 0.25), ("nota", 1.62, 2093.0, 0.25), ("nota", 1.74, 2637.0, 0.2),
    ("whoosh", VITRIN - 0.25, 0.5, 0.3),
    ("whoosh", TEPKI, 0.35, 0.25),
    ("pop", 10.05, 1100.0, 0.35),
    ("whoosh", EV, 0.4, 0.3),
    ("nota", 12.9, 1318.5, 0.22), ("nota", 13.02, 1760.0, 0.22), ("nota", 13.14, 2349.0, 0.2),
    ("whoosh", VITRIN2 - 0.25, 0.5, 0.3),
    ("whoosh", EVYAY, 0.35, 0.25),
    ("boom", 22.0, 0.1),
    ("whoosh", VITRIN3, 0.35, 0.25),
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



# ---------------------------------------------------------------- yüzler
YUZ = {
    "acilis": dict(elif_=([(245, 364, 30, 20), (356, 343, 28, 19)], (300, 438, 44, 30))),
    "ev": dict(kiz=([(220, 537, 18, 15), (300, 532, 18, 15)], (257, 596, 26, 18)),
               oglan=([(440, 465, 18, 13), (524, 455, 17, 13)], (500, 523, 28, 18))),
}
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


def yuzleri_oynat(art, sahne, t):
    ref = _G.get(("ref", sahne))
    if ref is None:
        ref = _G[("ref", sahne)] = art.convert("RGB")
    for kim, (gozler, agiz) in YUZ[sahne].items():
        ad = kim.rstrip("_")
        a = acik(ad, t)
        if agiz and a is not None:
            art = kukla.agiz_esnet(art, *agiz, 0.62 + 0.6 * a)
        if gozler and kirpiyor(ad, t, len(sahne)):
            art = kukla.yuz_ciz(art.convert("RGBA"), 0, 0, dict(kirp=True, gozler=gozler), ref).convert(art.mode)
    return art


def sarsinti(t, t0, guc=10, sure=0.35):
    u = t - t0
    if 0 <= u < sure:
        s = (sure - u) / sure
        return guc * s * math.sin(u * 95), guc * s * math.cos(u * 80)
    return 0, 0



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



# ---------------------------------------------------------------- sahneler
KUTU = (430, 1180)
MARKA = "@3dmafyalari"


def kalp(d, x, y, r, renk, alfa=255):
    d.ellipse((x - r, y - r * 0.9, x, y + r * 0.1), fill=renk + (alfa,))
    d.ellipse((x, y - r * 0.9, x + r, y + r * 0.1), fill=renk + (alfa,))
    d.polygon([(x - r * 0.97, y - r * 0.25), (x + r * 0.97, y - r * 0.25), (x, y + r * 1.05)], fill=renk + (alfa,))


def kalpler(img, t, t0, x, y, n=7, seed=21):
    u = t - t0
    if u < 0 or u > 2.2:
        return
    d = ImageDraw.Draw(img, "RGBA")
    rng = np.random.default_rng(seed)
    for k in range(n):
        gec = k * 0.12
        v = u - gec
        if 0 <= v < 1.6:
            ox = (1 if k % 2 else -1) * rng.uniform(250, 440) + 25 * math.sin(v * 5 + k)
            kalp(d, x + ox, y - v * 380 - rng.uniform(0, 80), 26 + rng.uniform(0, 18), (255, 80, 130),
                 int(255 * min(1, (1.6 - v) * 2)))


def marka(img, t, t0):
    a = yum((t - t0) / 0.4)
    if a <= 0:
        return
    d = ImageDraw.Draw(img, "RGBA")
    f = fnt(44)
    tw = d.textlength(MARKA, font=f)
    x, y = W / 2, H - 150
    d.rounded_rectangle((x - tw / 2 - 90, y - 42, x + tw / 2 + 34, y + 42), radius=42, fill=(20, 15, 30, int(170 * a)))
    img.alpha_composite(instagram_simge(54), (int(x - tw / 2 - 74), int(y - 27)))
    d.text((x + 28, y + 1), MARKA, font=f, fill=(255, 255, 255, int(255 * a)), anchor="mm")


def sahne_acilis(t):
    art = yuzleri_oynat(gorsel("g_acilis.png").copy(), "acilis", t)
    cx, cy, z = kamera_yolu([(0.0, 470, 1020, 2.4), (1.2, 440, 860, 2.0), (2.2, 320, 520, 2.1),
                             (3.6, 310, 470, 2.35), (4.6, 340, 700, 1.7)], t)
    img, kp = kam(art, cx, cy, z)
    bx, by = ekran(KUTU, kp)
    pariltilar(img, t, [(bx - 120, by - 170), (bx + 60, by - 260), (bx + 180, by - 150)], renk=(255, 230, 140), seed=2,
               boy=14, yay=110)
    baslik(img, "Kargo geldi!", 300, 104, (255, 214, 64), (t - 0.3) / 0.35, (t - 1.45) / 0.25, kontur=(90, 40, 20))
    e = YUZ["acilis"]["elif_"][1]
    ex, ey = ekran((e[0], e[1]), kp)
    balon(img, "Ooo!", min(ex + 300, W - 170), ey - 330, t, 1.55, 1.9, boyut=84, renk=(200, 40, 110),
          kuyruk=(-0.6, 1))
    if t > 3.6:
        baslik(img, "Bakalım ne var?", 1600, 80, (255, 255, 255), (t - 3.6) / 0.3, kontur=(90, 40, 20))
    return img


# (foto, başla, (t, cx, cy, z) yolu, başlık satırları) — 2.5 sn'lik ken-burns
VITRINLER = [
    ("f2.jpg", 4.6, [(0, 650, 1120, 1.05), (2.5, 690, 1180, 1.16)], [("Şirin Baba", (255, 255, 255)),
                                                                      ("& Şirine", (255, 214, 64))]),
    ("f3.jpg", 7.1, [(0, 760, 1000, 1.18), (2.5, 700, 1060, 1.04)], [("Her detay", (255, 255, 255)),
                                                                      ("özenle!", (255, 214, 64))]),
    ("f1.jpg", 16.4, [(0, 680, 900, 1.0), (2.5, 700, 980, 1.13)], [("Odana", (255, 255, 255)),
                                                                    ("renk kat!", (255, 214, 64))]),
    ("f7.jpg", 18.9, [(0, 760, 900, 1.14), (2.5, 720, 960, 1.02)], [("Rafına", (255, 255, 255)),
                                                                     ("çok yakışır!", (255, 214, 64))]),
    ("f6.jpg", 24.4, [(0, 860, 1100, 1.14), (1.8, 800, 1020, 1.04)], [("Ofiste, evde,", (255, 255, 255)),
                                                                       ("her yerde!", (255, 214, 64))]),
]


def sahne_vitrin(t):
    i = max(k for k, v in enumerate(VITRINLER) if v[1] <= t)
    foto, t0, yol, satirlar = VITRINLER[i]
    (a, x0, y0, z0), (b, x1, y1, z1) = yol
    u = yum((t - t0) / b)
    img, _ = kam(gorsel(foto), x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, z0 + (z1 - z0) * u)
    if i > 0 and t - t0 < 0.3 and abs(VITRINLER[i - 1][1] + 2.5 - t0) < 0.01:
        onceki = sahne_vitrin(t0 - 0.001)
        img = Image.blend(onceki, img, yum((t - t0) / 0.3))
    # üst gölge + başlık
    gol = _G.get(("gol",))
    if gol is None:
        yy = np.linspace(1, 0, 520)[:, None]
        al = (np.clip(yy, 0, 1) ** 1.6 * 150).astype(np.uint8)
        gol = Image.new("RGBA", (W, 520), (10, 5, 20, 0))
        gol.putalpha(Image.fromarray(np.repeat(al, W, axis=1)))
        _G[("gol",)] = gol
    img.alpha_composite(gol)
    for j, (metin, renk) in enumerate(satirlar):
        baslik(img, metin, 200 + j * 115, 100, renk, (t - t0 - 0.25 - j * 0.15) / 0.3, (t - t0 - b + 0.2) / 0.2)
    marka(img, t, VITRIN + 0.3)
    return img


def sahne_tepki(t):
    art = yuzleri_oynat(gorsel("g_acilis.png").copy(), "acilis", t)
    cx, cy, z = kamera_yolu([(TEPKI, 300, 420, 2.6), (EV, 300, 410, 2.85)], t)
    img, kp = kam(art, cx, cy, z)
    e = YUZ["acilis"]["elif_"][1]
    ex, ey = ekran((e[0], e[1]), kp)
    balon(img, "Hi hi!", 760, ey - 520, t, 10.0, 1.4, boyut=84, renk=(200, 40, 110), kuyruk=(-0.6, 1))
    kalpler(img, t, 10.05, W / 2, ey + 520, n=9)
    if t > 10.6:
        baslik(img, "Bayıldım!", 1640, 110, (255, 255, 255), (t - 10.6) / 0.3, kontur=(200, 40, 110))
    return img


EV_KUTU = (420, 860)


def sahne_ev(t):
    art = yuzleri_oynat(gorsel("g_ev.png").copy(), "ev", t)
    cx, cy, z = kamera_yolu([(EV, 410, 900, 2.3), (12.8, 370, 640, 1.75), (14.2, 380, 560, 1.85),
                             (VITRIN2, 400, 700, 1.55)], t)
    img, kp = kam(art, cx, cy, z)
    bx, by = ekran(EV_KUTU, kp)
    pariltilar(img, t, [(bx - 140, by - 80), (bx + 120, by - 160), (bx + 20, by + 40)], renk=(255, 230, 140), seed=6,
               boy=14, yay=120)
    baslik(img, "Evde de...", 1620, 110, (255, 255, 255), (t - EV - 0.15) / 0.3, (t - 12.85) / 0.2, kontur=(90, 40, 20))
    k, o = YUZ["ev"]["kiz"][1], YUZ["ev"]["oglan"][1]
    kx, ky = ekran((k[0], k[1]), kp)
    ox, oy = ekran((o[0], o[1]), kp)
    balon(img, "Vaaay!", max(kx - 60, 190), ky - 560, t, 13.0, 1.5, boyut=80, renk=(200, 40, 110), kuyruk=(0.3, 1))
    balon(img, "Ooo!", min(ox + 120, W - 160), oy - 470, t, 14.25, 1.6, boyut=80, renk=(35, 70, 160),
          kuyruk=(-0.4, 1))
    if t > 15.0:
        baslik(img, "Çocuklar bayılacak!", 1640, 90, (255, 214, 64), (t - 15.0) / 0.3, kontur=(90, 40, 20))
    return img


def sahne_evyay(t):
    art = yuzleri_oynat(gorsel("g_ev.png").copy(), "ev", t)
    cx, cy, z = kamera_yolu([(EVYAY, 370, 560, 1.9), (VITRIN3, 375, 600, 1.7)], t)
    dx, dy = sarsinti(t, 22.0, 8)
    img, kp = kam(art, cx + dx, cy + dy, z)
    if t >= 22.0:
        baslik(img, "Yaaay!", 300, 150, (255, 214, 64), (t - 22.0) / 0.3, (t - 23.2) / 0.3, kontur=PEMBE)
        konfeti(img, t, 22.0)
    if t >= 22.9:
        baslik(img, "Sevdiklerine", 1500, 92, (255, 255, 255), (t - 22.9) / 0.3)
        baslik(img, "harika hediye!", 1610, 92, (255, 214, 64), (t - 23.1) / 0.3)
    return img


URUNLER = [("f2.jpg", (100, 680, 1200, 1680)), ("f4.jpg", (180, 560, 1280, 1560)),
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
        d.text((kx0 + 282, ky0 + 158 + oy), "Sevimli figürler & hediyeler", font=fnt(32, INTER),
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


SAHNELER = [(ACILIS, VITRIN, sahne_acilis), (VITRIN, TEPKI, sahne_vitrin), (TEPKI, EV, sahne_tepki),
            (EV, VITRIN2, sahne_ev), (VITRIN2, EVYAY, sahne_vitrin), (EVYAY, VITRIN3, sahne_evyay),
            (VITRIN3, KAPANIS, sahne_vitrin), (KAPANIS, SURE + 1, kapanis)]
PARLAMA = (VITRIN, VITRIN2)  # kutudan çıkan ışıkla fotoğraflara geçiş
GECIS = 0.25


def sahne_kare(t):
    i = next(k for k, (a, b, _) in enumerate(SAHNELER) if a <= t < b)
    a, _, fn = SAHNELER[i]
    img = fn(t).convert("RGBA")
    if i > 0 and t - a < GECIS and a not in PARLAMA:
        img = Image.blend(SAHNELER[i - 1][2](a - 0.001).convert("RGBA"), img, yum((t - a) / GECIS))
    # açılışta kutudan beyaz-altın parlama ile ürünlere geçiş
    p = max(1 - abs(t - x) / 0.35 for x in PARLAMA)
    if p > 0:
        img.alpha_composite(Image.new("RGBA", (W, H), (255, 245, 215, int(255 * yum(p)))))
    if t < 0.4:
        img.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * (1 - yum(t / 0.4))))))
    return img


def ciz_ek(img, t, M):
    img.paste(sahne_kare(t), (0, 0))
