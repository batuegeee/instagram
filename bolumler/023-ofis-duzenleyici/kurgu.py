"""023 · Ofis Düzenleyici — 3dmafyalari, isme özel telefon standı + kalemlik (~29 sn).

Konuşma yok; karakterler kısa seslerle (Ayy!, Hmph!, Vaay!, Yaaay!) tepki verir, sesler çizgi roman
balonlarıyla gösterilir. Elif'in dağınık masası → kargo → pembe "Elif" düzenleyici → patron şaşırır →
bütün ekip kendi rengini alır (pembe, siyah, lacivert, krem) → gerçek ürün görseli → Instagram/Shopier.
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
SURE = 29.0
BANT = 0
GREN = 0
VINYET = 0.0
DUCK = 0.35
EFEKT_SES = 0.55
BALOO = str(KLASOR.parent.parent / "araclar/cizgi/varliklar/font/Baloo2-ExtraBold.ttf")
INTER = "/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"

PLANLAR = [dict(foto="bos.png", tur="yok", bas=0.0, son=SURE + 1, a=(540, 960, 1080), b=(540, 960, 1080))]
GECISLER = []
YAZILAR = []

# ---------------------------------------------------------------- ses
S = "ses/"
CUMLELER = [  # (dosya, kaynak başla, kaynak bitir, videodaki yer)
    (S + "e_ayy.wav", 0, 0.85, 0.95),
    (S + "m_ehem.wav", 0, 0.70, 2.75),
    (S + "m_hmph.wav", 0, 0.45, 3.75),
    (S + "e_hii.wav", 0, 0.78, 4.65),
    (S + "e_ooh.wav", 0, 1.80, 7.25),
    (S + "e_hmm.wav", 0, 1.10, 12.10),
    (S + "m_hii.wav", 0, 0.60, 14.40),
    (S + "m_vay.wav", 0, 1.00, 15.20),
    (S + "e_hihi.wav", 0, 0.65, 16.40),
    (S + "s_ooo.wav", 0, 0.74, 17.55),
    (S + "e_yay.wav", 0, 1.19, 19.00),
    (S + "m_yay.wav", 0, 1.44, 19.02),
    (S + "s_yay.wav", 0, 1.63, 19.05),
]
KONUSANLAR = [["elif"], ["mert"], ["mert"], ["elif"], ["elif"], [], ["mert"], ["mert"], [], ["can", "zeynep"],
              ["elif"], [], ["can", "zeynep"]]

SESLER = [
    ("dosya", 0.0, S + "muzik_k.wav", 0.75, 0.0, 1.2),
    ("dosya", 0.15, S + "titresim.wav", 0.55),
    ("whoosh", 2.75, 0.3, 0.25),
    ("boom", 3.75, 0.18),
    ("nota", 6.15, 784.0, 0.7), ("nota", 6.5, 622.3, 0.7),   # kapı zili
    ("whoosh", 6.8, 0.4, 0.45),
    ("nota", 7.3, 1568.0, 0.35), ("nota", 7.42, 2093.0, 0.35), ("nota", 7.54, 2637.0, 0.3),
    ("pop", 9.75, 900.0, 0.5),
    ("whoosh", 11.6, 0.4, 0.45),
    ("pop", 12.6, 800.0, 0.5), ("pop", 13.05, 950.0, 0.5), ("pop", 13.5, 1100.0, 0.5),
    ("whoosh", 14.2, 0.3, 0.3),
    ("nota", 15.3, 1318.5, 0.35), ("nota", 15.42, 1760.0, 0.35),
    ("whoosh", 17.2, 0.4, 0.45),
    *[("pop", 17.4 + i * 0.25, 700.0 + i * 150, 0.45) for i in range(4)],
    ("boom", 19.0, 0.12),
    ("whoosh", 21.4, 0.45, 0.5),
    ("whoosh", 25.2, 0.4, 0.5),
    ("pop", 26.45, 1000.0, 0.6), ("nota", 26.5, 1568.0, 0.35),
    ("pop", 27.25, 850.0, 0.45),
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
    "kaos": dict(elif_=([(227, 564, 20, 12), (302, 567, 17, 12)], (247, 622, 54, 21)),
                 mert=([(500, 166, 19, 7), (567, 175, 19, 7)], (529, 238, 44, 14))),
    "kutu": dict(elif_=([(230, 336, 28, 19), (337, 315, 22, 16)], (292, 418, 80, 47))),
    "duzen": dict(mert=([(489, 142, 13, 11), (549, 162, 15, 10)], (502, 212, 52, 26))),
    "ekip": dict(elif_=([(65, 397, 13, 10), (120, 417, 12, 11)], (77, 450, 32, 24)),
                 can=([(430, 367, 12, 8), (480, 355, 12, 8)], (462, 407, 40, 22)),
                 zeynep=([], (645, 460, 36, 22))),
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


# ---------------------------------------------------------------- sahneler
TELEFON = (390, 952)


def sahne_kaos(t):
    art = yuzleri_oynat(gorsel("g_kaos.png").copy(), "kaos", t)
    cx, cy, z = kamera_yolu([(0.0, 400, 940, 3.3), (0.7, 390, 930, 3.1), (1.5, 260, 600, 2.7), (2.5, 265, 600, 2.75),
                             (3.0, 540, 220, 2.6), (4.3, 545, 225, 2.7), (4.8, 330, 560, 2.0), (6.8, 360, 640, 1.55)], t)
    dx, dy = sarsinti(t, 3.75, 6)
    img, kp = kam(art, cx + dx, cy + dy, z)
    # titreyen telefon çizgileri
    if t < 2.4 and (t % 0.55) < 0.38:
        x, y = ekran(TELEFON, kp)
        d = ImageDraw.Draw(img)
        for k in (1, 2):
            r = 60 + 35 * k
            for yon in (-1, 1):
                d.arc((x - r, y - r * 0.6, x + r, y + r * 0.6), 160 if yon < 0 else -20, 200 if yon < 0 else 20,
                      fill=(255, 255, 255), width=7)
    baslik(img, "Pazartesi sabahı...", 260, 92, (255, 255, 255), (t - 0.2) / 0.4, (t - 2.2) / 0.3)
    e, m = YUZ["kaos"]["elif_"][1], YUZ["kaos"]["mert"][1]
    ex, ey = ekran((e[0], e[1]), kp)
    mx, my = ekran((m[0], m[1]), kp)
    balon(img, "Ayy ayy!", ex + 40, ey - 420, t, 0.95, 1.3, kuyruk=(0, 1))
    balon(img, "Ehem!", mx - 150, my + 300, t, 2.75, 1.0, kuyruk=(0.5, -1))
    balon(img, "Hmph!", mx - 120, my + 300, t, 3.75, 0.9, boyut=80, renk=(170, 30, 40), kuyruk=(0.5, -1))
    balon(img, "Hıı?!", ex - 140, ey - 330, t, 4.65, 1.1, kuyruk=(0.5, 1))
    if t > 6.0:
        baslik(img, "Ding dong!", 330, 100, (255, 214, 64), (t - 6.1) / 0.3)
    return img


ORG_KUTU = (430, 600)
PLAKA_KUTU = (470, 603)


def sahne_kutu(t):
    art = yuzleri_oynat(gorsel("g_kutu2.png").copy(), "kutu", t)
    cx, cy, z = kamera_yolu([(6.8, 300, 420, 2.4), (7.6, 330, 520, 1.9), (9.4, 360, 560, 1.7),
                             (10.0, 470, 600, 3.0), (11.6, 472, 600, 3.15)], t)
    img, kp = kam(art, cx, cy, z)
    ox, oy = ekran(ORG_KUTU, kp)
    patlama(img, t, 7.25, ox, oy, sure=0.9, n=18, r=420, seed=3, boy=20)
    pariltilar(img, t, [ekran((250, 520), kp), ekran((620, 540), kp), ekran((440, 660), kp)], seed=5, boy=16, yay=90)
    e = YUZ["kutu"]["elif_"][1]
    ex, ey = ekran((e[0], e[1]), kp)
    balon(img, "Ooo!", ex + 260, ey - 330, t, 7.25, 1.9, boyut=84, renk=(200, 40, 110), kuyruk=(-0.6, 1))
    if t > 9.75:
        baslik(img, "İsmine özel!", 330, 110, (255, 255, 255), (t - 9.75) / 0.3, kontur=PEMBE)
        px, py = ekran(PLAKA_KUTU, kp)
        pariltilar(img, t, [(px - 200, py - 40), (px + 220, py + 20)], renk=(255, 255, 255), seed=9, boy=18)
    return img


def sahne_duzen(t):
    art = yuzleri_oynat(gorsel("g_duzen2.png").copy(), "duzen", t)
    cx, cy, z = kamera_yolu([(11.6, 470, 980, 2.0), (12.4, 460, 960, 1.75), (14.0, 450, 940, 1.75),
                             (14.6, 470, 330, 2.0), (16.1, 470, 330, 2.05), (16.6, 330, 500, 1.7), (17.2, 340, 560, 1.6)], t)
    img, kp = kam(art, cx, cy, z)
    # parça etiketleri
    if t < 14.4:
        for (metin, nokta, hedef, t0, renk) in (
                ("Telefon standı", (290, 860), (280, 690), 12.6, PEMBE),
                ("Kalemlik", (650, 840), (720, 700), 13.05, LACI),
                ("İsme özel isimlik", (480, 1080), (420, 1210), 13.5, (90, 60, 140))):
            hx, hy = ekran(nokta, kp)
            ex, ey = ekran(hedef, kp)
            etiket(img, metin, min(max(ex, 260), W - 260), ey, hx, hy, t, t0, renk)
    m = YUZ["duzen"]["mert"][1]
    mx, my = ekran((m[0], m[1]), kp)
    balon(img, "Hm-hm-hmm", 540, 340, t, 12.1, 1.3, boyut=58, renk=(200, 40, 110))
    balon(img, "Hıı?!", mx - 330, my - 330, t, 14.4, 0.8, kuyruk=(0.6, 1))
    balon(img, "Vaay!", mx - 330, my - 330, t, 15.2, 1.1, boyut=86, renk=(30, 120, 60), kuyruk=(0.6, 1))
    if 15.2 <= t:
        tx, ty = ekran((585, 300), kp)  # başparmak
        patlama(img, t, 15.25, tx, ty, sure=0.8, n=14, r=220, seed=12)
    balon(img, "Hi hi!", 300, 420, t, 16.4, 0.8, boyut=60, renk=(200, 40, 110), kuyruk=(0.4, 1))
    return img


RENKLER = [("Pembe", PEMBE, (80, 800)), ("Siyah", SIYAH, (283, 800)), ("Lacivert", LACI, (446, 800)),
           ("Krem", (190, 160, 110), (627, 800))]


def sahne_ekip(t):
    art = yuzleri_oynat(gorsel("g_ekip2.png").copy(), "ekip", t)
    cx, cy, z = kamera_yolu([(17.2, 120, 790, 2.6), (18.5, 560, 790, 2.6), (18.95, 360, 600, 1.75),
                             (21.4, 360, 560, 1.6)], t)
    dx, dy = sarsinti(t, 19.0, 8)
    img, kp = kam(art, cx + dx, cy + dy, z)
    for i, (ad, renk, nokta) in enumerate(RENKLER):
        t0 = 17.4 + i * 0.25
        if t < 18.85 and t >= t0:
            x, y = ekran(nokta, kp)
            f = fnt(52 * sicra((t - t0) / 0.3))
            d = ImageDraw.Draw(img)
            tw = d.textlength(ad, font=f)
            d.rounded_rectangle((x - tw / 2 - 26, y + 150, x + tw / 2 + 26, y + 228), radius=39, fill=renk,
                                outline=(255, 255, 255), width=5)
            d.text((x, y + 190), ad, font=f, fill=(255, 255, 255), anchor="mm")
    balon(img, "Ooo!", 760, 520, t, 17.55, 0.9, boyut=70, kuyruk=(-0.5, 1))
    if t >= 19.0:
        baslik(img, "Yaaay!", 360, 150, (255, 214, 64), (t - 19.0) / 0.3, (t - 20.3) / 0.3, kontur=PEMBE)
        konfeti(img, t, 19.0)
    if t >= 20.0:
        baslik(img, "İstediğin renk,", 1450, 84, (255, 255, 255), (t - 20.0) / 0.3, kontur=(40, 20, 60))
        baslik(img, "istediğin isim!", 1550, 84, (255, 214, 64), (t - 20.2) / 0.3, kontur=(40, 20, 60))
    return img


def sahne_poster(t):
    g = gorsel("u_poster.jpg")
    u = (t - 21.4) / 3.8
    s = 1080 / g.width * (1.12 - 0.04 * u)
    gw, gh = int(g.width * s), int(g.height * s)
    p = g.resize((gw, gh), Image.LANCZOS)
    img = Image.new("RGBA", (W, H), (0, 0, 0, 255))
    arka = g.resize((int(g.width * H / g.height), H)).filter(ImageFilter.GaussianBlur(28))
    img.paste(arka.crop(((arka.width - W) // 2, 0, (arka.width - W) // 2 + W, H)), (0, 0))
    img.alpha_composite(Image.new("RGBA", (W, H), (20, 10, 30, 110)))
    y = (H - gh) / 2 + (1 - yum(u)) * 120 - 40 * u
    img.paste(p, (int((W - gw) / 2), int(y)))
    return img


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


URUNLER = [(130, 315, 645, 790), (655, 325, 1150, 790), (110, 800, 630, 1300), (650, 810, 1170, 1300)]
KAPANIS, TAKIP = 25.2, 26.45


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


def kapanis(t):
    k = ("deg",)
    if k not in _G:
        yy = np.linspace(0, 1, H)[:, None, None]
        a = np.array((120, 40, 110), np.float32) * (1 - yy) + np.array((20, 10, 40), np.float32) * yy
        _G[k] = Image.fromarray(np.repeat(a, W, axis=1).astype(np.uint8)).convert("RGBA")
    img = _G[k].copy()
    poster = gorsel("u_poster.jpg")
    # ürün kartları (4 renk) — 2x2
    for i, kutu in enumerate(URUNLER):
        u = (t - KAPANIS - 0.25 - i * 0.12) / 0.3
        if u > 0:
            cx, cy = (290, 790) if i % 2 == 0 else (790, 790)
            cy += (i // 2) * 440 - 30
            kart(img, poster.crop(kutu), cx, cy, int(430 * sicra(u)), aci=(-3 if i % 2 == 0 else 3))
    # profil kartı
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
        d.text((kx0 + 282, ky0 + 158 + oy), "İsme özel masa düzenleyici", font=fnt(32, INTER), fill=(110, 110, 125),
               anchor="lm")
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
    # alt: shopier + DM
    v = (t - 27.25) / 0.35
    if v > 0:
        s = sicra(v)
        f = fnt(64 * s)
        yazi = "shopier.com/3dmafyalari"
        tw = d.textlength(yazi, font=f)
        y = 1610
        d.rounded_rectangle((W / 2 - tw / 2 - 46, y - 60 * s, W / 2 + tw / 2 + 46, y + 60 * s), radius=60,
                            fill=(255, 214, 64))
        d.text((W / 2, y), yazi, font=f, fill=(25, 20, 40), anchor="mm")
        baslik(img, "Sipariş için DM at!", 1760, 66, (255, 255, 255), v, kontur=PEMBE)
    if t > SURE - 0.5:
        img.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * yum((t - SURE + 0.5) / 0.5)))))
    return img


SAHNELER = [(0.0, 6.8, sahne_kaos), (6.8, 11.6, sahne_kutu), (11.6, 17.2, sahne_duzen), (17.2, 21.4, sahne_ekip),
            (21.4, KAPANIS, sahne_poster), (KAPANIS, SURE + 1, kapanis)]
GECIS = 0.25


def sahne_kare(t):
    i = next(k for k, (a, b, _) in enumerate(SAHNELER) if a <= t < b)
    a, _, fn = SAHNELER[i]
    img = fn(t).convert("RGBA")
    if i > 0 and t - a < GECIS:
        img = Image.blend(SAHNELER[i - 1][2](a - 0.001).convert("RGBA"), img, yum((t - a) / GECIS))
    if t < 0.4:
        img.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * (1 - yum(t / 0.4))))))
    return img


def ciz_ek(img, t, M):
    img.paste(sahne_kare(t), (0, 0))
