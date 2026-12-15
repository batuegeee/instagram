"""022 · Sihirli Makine — 3dmafyalari ürün reklamı, çizgi film tarzı kısa film (~53 sn).

Gece yarısı Can'ın odasındaki makine dileklerini "basıyor": kalemlik, dinozor, kulaklık standı,
lotus lamba, kedili lamba. Sabah hepsinin 3dmafyalari kutusundan çıktığı anlaşılır. Mina Spin Ball'una
kavuşur, aile özçekim yapar; sonda gerçek ürün fotoğraflarıyla vitrin + Instagram/Shopier kapanışı.
Görüntünün tamamı ciz_ek içinde çizilir; sinematik_reel ses ve kaydı yapar.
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
SURE = 52.9
BANT = 0
GREN = 0
VINYET = 0.0
DUCK = 0.5
EFEKT_SES = 0.55
BALOO = str(KLASOR.parent.parent / "araclar/cizgi/varliklar/font/Baloo2-ExtraBold.ttf")
INTER = "/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"

PLANLAR = [dict(foto="bos.png", tur="yok", bas=0.0, son=SURE + 1, a=(540, 960, 1080), b=(540, 960, 1080))]
GECISLER = []
YAZILAR = []

# ---------------------------------------------------------------- ses
S = "ses/"
CUMLELER = [  # (dosya, kaynak başla, kaynak bitir, videodaki yer)
    (S + "can_kanca.wav", 0, 2.72, 0.40),      # Çabuk gelin! Makine yine bir şey yapıyor!
    (S + "can_vay.wav", 0, 2.46, 4.55),        # Vaaay! Kalemlik bu!
    (S + "can_dino.wav", 0, 1.58, 7.10),       # Şimdi de dinozor istiyorum!
    (S + "baba_rawr.wav", 0, 3.40, 10.15),     # Raaawr! O zaman bana da bir kulaklık standı!
    (S + "anne_lotus.wav", 0, 3.26, 15.10),    # Ay, çok güzel! Bir de lotus lamba olsa...
    (S + "can_kedi.wav", 0, 5.65, 20.60),      # Son dileğim... gece için bir lamba. Ama kedili olsun...
    (S + "can_ruya.wav", 0, 2.00, 26.95),      # Hepsi... rüya mıydı?!
    (S + "anne_ruya.wav", 0, 3.00, 29.05),     # Rüya değil Can! Hepsi 3dmafyalari'ndan geldi!
    (S + "mina_spin.wav", 0, 3.04, 32.15),     # Benim Spin Ball'um da gelmiş! Bak, dönüyor!
    (S + "koro.wav", 0, 1.88, 35.35),          # Teşekkürler 3dmafyalari!
    (S + "reklam_liste.wav", 0, 7.23, 37.65),  # Spin Ball! Kedili lamba tutucu! ...
    (S + "reklam_hepsi.wav", 0, 1.64, 45.00),  # Hepsi 3dmafyalari'nda!
    (S + "reklam_siparis.wav", 0, 5.19, 46.75),  # Sipariş için Instagram'dan DM atın...
]
KONUSANLAR = [["can"], ["can"], ["can"], ["baba"], ["anne"], ["can"], ["can"], ["anne"], ["mina"],
              ["can", "baba", "anne", "mina"], [], [], []]

# baskı zamanları: (ürün, yok olma başı, baskı başı, baskı sonu)
BASKILAR = [("kalemlik", None, 3.25, 4.45), ("dino", 8.65, 8.95, 10.10),
            ("kulaklik", 13.55, 13.85, 15.00), ("lotus", 18.35, 18.65, 19.85)]

SESLER = [
    ("dosya", 0.0, S + "muzik.mp3", 0.85, 0.0, 1.5),
    ("motor", 0.2, 3.0, 0.18),
    *[ol for (_, _, b0, b1) in BASKILAR for ol in (
        ("riser", b0 - 0.55, 0.55, 0.30), ("motor", b0, b1, 0.35), ("pop", b1, 900.0, 0.6),
        ("nota", b1 + 0.02, 1568.0, 0.35), ("nota", b1 + 0.12, 2093.0, 0.3))],
    *[("whoosh", p + 0.15, 0.3, 0.35) for (_, p, _, _) in BASKILAR if p],
    ("whoosh", 20.5, 0.4, 0.4),
    ("nota", 24.15, 1046.5, 0.5), ("nota", 24.3, 1318.5, 0.45), ("nota", 24.45, 1568.0, 0.45),
    ("whoosh", 26.25, 0.5, 0.5), ("nota", 26.5, 1318.5, 0.3), ("nota", 26.62, 1760.0, 0.3),
    ("whoosh", 32.0, 0.35, 0.45), ("whoosh", 33.9, 0.6, 0.3),
    ("whoosh", 35.25, 0.35, 0.45),
    ("tik", 37.33, 0.9), ("tik", 37.38, 0.7), ("boom", 37.36, 0.12),
    *[("whoosh", z, 0.25, 0.4) for z in (37.65, 38.39, 39.69, 40.66, 41.76, 43.31)],
    *[("pop", 43.4 + i * 0.12, 700.0 + i * 120, 0.4) for i in range(6)],
    ("whoosh", 44.9, 0.4, 0.5),
    ("pop", 46.05, 1000.0, 0.6), ("nota", 46.1, 1568.0, 0.35),
    ("pop", 47.6, 800.0, 0.4), ("pop", 49.9, 900.0, 0.4),
]

# ---------------------------------------------------------------- altyazılar
CAN, ANNE, BABA, MINA, HEPSI = (110, 190, 255), (255, 150, 190), (255, 196, 70), (255, 130, 220), (184, 243, 90)
ALTYAZI = [
    (0.40, 3.10, "*Can:* Çabuk gelin! Makine yine bir şey yapıyor!", CAN),
    (4.55, 7.00, "*Can:* Vaaay! Kalemlik bu!", CAN),
    (7.10, 8.65, "*Can:* Şimdi de dinozor istiyorum!", CAN),
    (10.15, 13.50, "*Baba:* Raaawr! O zaman bana da bir kulaklık standı!", BABA),
    (15.10, 18.30, "*Anne:* Ay, çok güzel! Bir de lotus lamba olsa...", ANNE),
    (20.60, 26.20, "*Can:* Son dileğim... gece için bir lamba. Ama kedili olsun...", CAN),
    (26.95, 28.95, "*Can:* Hepsi... rüya mıydı?!", CAN),
    (29.05, 32.00, "*Anne:* Rüya değil Can! Hepsi 3dmafyalari'ndan geldi!", ANNE),
    (32.15, 35.15, "*Mina:* Benim Spin Ball'um da gelmiş! Bak, dönüyor!", MINA),
    (35.35, 37.25, "*Hepsi:* Teşekkürler 3dmafyalari!", HEPSI),
]

# ---------------------------------------------------------------- varlıklar
F = KLASOR / "foto"
_G = {}
_F = {}


def fnt(boyut, yol=BALOO):
    boyut = max(1, int(boyut))
    if (yol, boyut) not in _F:
        _F[(yol, boyut)] = ImageFont.truetype(yol, boyut)
    return _F[(yol, boyut)]


def gorsel(ad, mod="RGB"):
    if (ad, mod) not in _G:
        _G[(ad, mod)] = Image.open(F / ad).convert(mod)
    return _G[(ad, mod)]


def yum(u):
    return kukla.yumusak(u)


def aralik(t, a, b):
    return a <= t < b


def sicra(u):
    u = min(max(u, 0), 1)
    return 1 + 0.25 * math.sin(u * math.pi) * (1 - u) if u < 1 else 1.0


def kam(art, cx, cy, z, zemin=(0, 0, 0)):
    """Kamera: çizim dışına taşmayacak şekilde merkezi sınırlar."""
    z = max(z, H / art.height, W / art.width)
    hw, hh = W / 2 / z, H / 2 / z
    cx = min(max(cx, hw), art.width - hw)
    cy = min(max(cy, hh), art.height - hh)
    return kukla.kamera(art, cx, cy, z, zemin), (cx, cy, z)


def ekran(nokta, kp):
    cx, cy, z = kp
    return (W / 2 + (nokta[0] - cx) * z, H / 2 + (nokta[1] - cy) * z)


# ---------------------------------------------------------------- süsler
def yildiz(d, x, y, r, renk, alfa=255):
    p = []
    for i in range(8):
        a = math.pi / 4 * i - math.pi / 2
        rr = r if i % 2 == 0 else r * 0.32
        p.append((x + rr * math.cos(a), y + rr * math.sin(a)))
    d.polygon(p, fill=tuple(renk) + (int(alfa),))


def pariltilar(img, t, noktalar, renk=(255, 214, 64), seed=1, yay=70, boy=10):
    d = ImageDraw.Draw(img, "RGBA")
    rng = np.random.default_rng(seed)
    for (x, y) in noktalar:
        for k in range(5):
            ox, oy = rng.uniform(-yay, yay), rng.uniform(-yay, yay)
            faz = rng.uniform(0, 6.28)
            s = max(0.0, math.sin(t * 3.2 + faz))
            if s > 0.05:
                yildiz(d, x + ox, y + oy, boy * 0.6 + boy * s, renk, 255 * s)


def patlama(img, t, t0, x, y, sure=0.6, n=14, r=220, renk=(255, 240, 150), seed=7, boy=14):
    """t0 anında (x, y) merkezinden dışarı saçılan yıldızlar."""
    u = (t - t0) / sure
    if not (0 <= u < 1):
        return
    d = ImageDraw.Draw(img, "RGBA")
    rng = np.random.default_rng(seed)
    for k in range(n):
        a = rng.uniform(0, 2 * math.pi)
        rr = r * rng.uniform(0.5, 1.0) * (1 - (1 - u) ** 2)
        yildiz(d, x + rr * math.cos(a), y + rr * math.sin(a), boy * (1 - u * 0.6), renk, 255 * (1 - u))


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


def baslik(img, metin, y, boyut, renk, u_ic, u_dis=0.0, kontur=(40, 20, 60), x=W / 2):
    a = yum(u_ic) * (1 - yum(u_dis))
    if a <= 0:
        return
    s = sicra(u_ic)
    f = fnt(boyut * s)
    k = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(k)
    d.text((x + 4, y + 7), metin, font=f, fill=(0, 0, 0, 120), anchor="mm", stroke_width=boyut // 9,
           stroke_fill=(0, 0, 0, 120))
    d.text((x, y), metin, font=f, fill=tuple(renk) + (255,), anchor="mm", stroke_width=boyut // 9,
           stroke_fill=tuple(kontur) + (255,))
    if a < 1:
        k.putalpha(k.getchannel("A").point(lambda p: int(p * a)))
    img.alpha_composite(k)


def isik(img, x, y, r, renk, guc):
    """Ekleyerek (additive) yumuşak ışık halkası."""
    if guc <= 0.01:
        return img
    x0, y0 = int(max(0, x - r)), int(max(0, y - r))
    x1, y1 = int(min(img.width, x + r)), int(min(img.height, y + r))
    if x1 <= x0 or y1 <= y0:
        return img
    a = np.asarray(img).astype(np.float32)
    yy, xx = np.mgrid[y0:y1, x0:x1]
    g = np.clip(1 - np.hypot(xx - x, yy - y) / r, 0, 1) ** 2 * guc
    a[y0:y1, x0:x1, :3] += g[..., None] * np.array(renk, np.float32)
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), img.mode)


def renk_ayar(img, parlak=1.0, tint=(1, 1, 1)):
    a = np.asarray(img).astype(np.float32)
    a[..., :3] *= np.array(tint, np.float32) * parlak
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), img.mode)


def vinyet(img, guc=0.35):
    if "vin" not in _G:
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        r = np.hypot((xx - W / 2) / (W / 2), (yy - H / 2) / (H / 2))
        _G["vin"] = np.clip(1 - 0.55 * np.clip(r - 0.55, 0, 1) ** 1.6, 0, 1)
    a = np.asarray(img).astype(np.float32)
    v = 1 - (1 - _G["vin"]) * guc / 0.35
    a[..., :3] *= v[..., None]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), img.mode)


# ---------------------------------------------------------------- yüzler
# (gözler [(x, y, rx, ry)], ağız (cx, cy, w, h)) — her çizimin kendi koordinatı
YUZ = {
    "makine": dict(
        can=([(384, 550, 40, 46), (500, 541, 30, 44)], (420, 660, 100, 87)),
        baba=([(320, 115, 24, 21), (389, 133, 18, 21)], (343, 186, 86, 52)),
        anne=([(562, 189, 23, 23), (635, 177, 21, 24)], (606, 247, 57, 47))),
    "kedi": dict(
        can=([(367, 568, 38, 41), (485, 575, 24, 38)], (426, 678, 100, 75)),
        baba=([(330, 160, 20, 19), (391, 174, 16, 19)], None),
        anne=([(563, 234, 20, 21), (629, 218, 19, 21)], None)),
    "kutu": dict(
        anne=([(347, 342, 19, 20), (415, 345, 14, 19)], (368, 406, 57, 38)),
        baba=([(599, 284, 17, 21), (667, 268, 21, 21)], (653, 351, 67, 33))),
    "mina": dict(
        mina=([(425, 257, 33, 36), (537, 225, 27, 38)], (486, 333, 108, 65))),
    "selfie": dict(
        baba=([(493, 227, 26, 32), (590, 263, 21, 29)], (513, 348, 133, 83)),
        anne=([(753, 360, 28, 32), (867, 387, 28, 29)], (788, 485, 97, 84)),
        can=([(433, 793, 38, 43), (563, 843, 31, 39)], (465, 917, 130, 100)),
        mina=([(713, 927, 31, 36), (833, 940, 31, 36)], (755, 1030, 104, 60))),
}
FPS_Z = 60
_ZARF = {}


def _zarflar():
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
    """Konuşuyorsa 0..1 açıklık, konuşmuyorsa None."""
    for yer, z in _zarflar().get(kim, []):
        i = int((t - yer) * FPS_Z)
        if 0 <= i < len(z):
            return float(z[i])
    return None


def kirpiyor(kim, t, ek=0.0):
    per = 3.1 + (sum(map(ord, kim)) % 7) * 0.23
    faz = (sum(map(ord, kim)) * 0.37 + ek) % per
    return (t + faz) % per < 0.13


def yuzleri_oynat(art, sahne_ad, t):
    """Göz kırpma + konuşurken çizilmiş ağzı esnetme (çizimin üstüne, kameradan önce)."""
    ref = _G.setdefault(("ref", sahne_ad), art.convert("RGB"))  # ten rengi için sabit referans
    for kim, (gozler, agiz) in YUZ[sahne_ad].items():
        a = acik(kim, t)
        if agiz and a is not None:
            s = 0.58 + 0.62 * a
            art = kukla.agiz_esnet(art, *agiz, s)
        if kirpiyor(kim, t, len(sahne_ad)):
            art = kukla.yuz_ciz(art.convert("RGBA"), 0, 0, dict(kirp=True, gozler=gozler), ref).convert(art.mode)
    return art


# ---------------------------------------------------------------- sahne 1: sihirli makine
NOZUL = (872, 578)
_KAT = {}


def katman(ad):
    if ad not in _KAT:
        k = gorsel(f"kat_{ad}.png", "RGBA")
        a = np.asarray(k.getchannel("A"))
        ys, xs = np.where(a > 10)
        _KAT[ad] = (k, (xs.min(), ys.min(), xs.max(), ys.max()))
    return _KAT[ad]


def urun_ciz(art, ad, ilerleme=1.0, olcek=1.0, alfa=1.0, t=0.0):
    """Ürünü tablaya çizer. ilerleme<1: alttan üste basılıyor (üstte hologram)."""
    k, (x0, y0, x1, y1) = katman(ad)
    if ilerleme >= 1 and olcek >= 0.999 and alfa >= 0.999:
        art.alpha_composite(k)
        return None
    if olcek < 0.999:
        bx, by = (x0 + x1) / 2, y1
        parca = k.crop((x0, y0, x1 + 1, y1 + 1))
        nw, nh = max(1, int(parca.width * olcek)), max(1, int(parca.height * olcek))
        parca = parca.resize((nw, nh), Image.BICUBIC)
        if alfa < 1:
            parca.putalpha(parca.getchannel("A").point(lambda p: int(p * alfa)))
        art.alpha_composite(parca, (int(bx - nw / 2), int(by - nh)))
        return None
    cizgi = y1 - ilerleme * (y1 - y0)
    a = np.asarray(k).astype(np.float32).copy()
    yy = np.arange(a.shape[0], dtype=np.float32)[:, None]
    katman_alfa = np.clip((yy - cizgi) / 6 + 1, 0, 1)
    katman_alfa = katman_alfa * np.ones((1, a.shape[1]), np.float32)
    # üstte hologram: camgöbeği, şeritli, yarı saydam
    serit = 0.55 + 0.45 * np.sin(yy * 0.9 + t * 30)
    holo = (1 - katman_alfa) * 0.42 * serit
    rgb = a[..., :3]
    mavi = np.array([120, 225, 255], np.float32)
    gri = rgb.mean(axis=2, keepdims=True)
    holo_rgb = 0.35 * gri + 0.65 * mavi
    karisim = rgb * katman_alfa[..., None] + holo_rgb * (1 - katman_alfa[..., None])
    son_alfa = a[..., 3] * np.clip(katman_alfa + holo, 0, 1)
    out = np.dstack([karisim, son_alfa]).clip(0, 255).astype(np.uint8)
    art.alpha_composite(Image.fromarray(out, "RGBA"))
    return cizgi, (x0, x1)


def baski_efekti(art, cizgi, x0, x1, t):
    """Nozülden basılan satıra ışık konisi + parlak tarama çizgisi + kıvılcımlar."""
    kat = Image.new("RGBA", art.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(kat)
    d.polygon([NOZUL, (x0 - 10, cizgi), (x1 + 10, cizgi)], fill=(110, 220, 255, 70))
    d.line((x0 - 25, cizgi, x1 + 25, cizgi), fill=(200, 245, 255, 255), width=7)
    kat = kat.filter(ImageFilter.GaussianBlur(5))
    d2 = ImageDraw.Draw(kat)
    d2.line((x0 - 10, cizgi, x1 + 10, cizgi), fill=(255, 255, 255, 255), width=3)
    rng = np.random.default_rng(int(t * 30))
    for _ in range(14):
        x = rng.uniform(x0, x1)
        y = cizgi - rng.uniform(0, 26)
        r = rng.uniform(1.5, 3.5)
        d2.ellipse((x - r, y - r, x + r, y + r), fill=(255, 250, 200, 230))
    art.alpha_composite(kat)
    return isik(art, NOZUL[0], NOZUL[1] + 6, 46, (255, 200, 120), 0.9)


def makine_durumu(art, t):
    """t anındaki tabla: hangi ürün, basılıyor mu, yok oluyor mu."""
    efekt = None
    for i, (ad, poof, b0, b1) in enumerate(BASKILAR):
        sonraki = BASKILAR[i + 1] if i + 1 < len(BASKILAR) else None
        if t < b0:
            continue
        if sonraki and t >= sonraki[1]:
            if t < sonraki[2]:  # yok olma
                u = (t - sonraki[1]) / (sonraki[2] - sonraki[1])
                urun_ciz(art, ad, olcek=1 - yum(u) * 0.95, alfa=1 - u)
                k, (x0, y0, x1, y1) = katman(ad)
                efekt = ("poof", u, ((x0 + x1) / 2, (y0 + y1) / 2))
            continue
        if t < b1:
            u = (t - b0) / (b1 - b0)
            r = urun_ciz(art, ad, ilerleme=u, t=t)
            efekt = ("baski", r)
        else:
            urun_ciz(art, ad)
            if t < b1 + 0.6:
                k, (x0, y0, x1, y1) = katman(ad)
                efekt = ("bitti", (t - b1) / 0.6, ((x0 + x1) / 2, (y0 + y1) / 2))
    return efekt


MAKINE_KAM = [(0.0, 872, 600, 3.4), (2.6, 720, 600, 2.35), (3.15, 790, 680, 2.05), (4.45, 790, 690, 2.1),
              (4.95, 470, 600, 2.05), (8.4, 480, 590, 2.08), (8.85, 800, 700, 1.98), (10.1, 800, 690, 2.02),
              (10.55, 380, 300, 2.0), (13.35, 390, 300, 2.05), (13.75, 800, 700, 2.0), (15.0, 800, 690, 2.05),
              (15.45, 600, 330, 2.0), (18.2, 610, 340, 2.05), (18.55, 770, 740, 1.95), (19.9, 720, 700, 1.92),
              (20.6, 620, 560, 1.9)]


def plaka():
    """Boş tabla: rötuşlu bölgeyi büyülü, ışıyan bir sisle kaplar."""
    if "plaka" in _G:
        return _G["plaka"]
    import cv2
    art = gorsel("c_kalemlik_bos.png", "RGBA").copy()
    m = np.zeros((art.height, art.width), np.float32)
    for ad in ("kalemlik", "dino", "kulaklik", "lotus"):
        m = np.maximum(m, np.asarray(katman(ad)[0].getchannel("A"), np.float32) / 255)
    m = cv2.dilate(m, np.ones((25, 25), np.uint8))
    m = cv2.GaussianBlur(m, (0, 0), 14)
    yy = np.arange(art.height, dtype=np.float32)[:, None]
    u = np.clip((yy - 540) / 350, 0, 1)
    ust, alt = np.array([30, 40, 95], np.float32), np.array([70, 150, 215], np.float32)
    renk = ust * (1 - u[..., None]) + alt * u[..., None]
    rng = np.random.default_rng(2)
    a = np.asarray(art).astype(np.float32)
    g = np.clip(m * 0.92, 0, 1)[..., None]
    a[..., :3] = a[..., :3] * (1 - g) + renk * g
    out = Image.fromarray(a.clip(0, 255).astype(np.uint8), "RGBA")
    d = ImageDraw.Draw(out, "RGBA")
    for _ in range(40):
        x, y = rng.uniform(560, 1000), rng.uniform(570, 870)
        if m[int(y), int(x)] > 0.6:
            r = rng.uniform(1, 2.5)
            d.ellipse((x - r, y - r, x + r, y + r), fill=(220, 240, 255, int(rng.uniform(90, 200))))
    _G["plaka"] = out
    return out


def sahne_makine(t):
    art = plaka().copy()
    art = yuzleri_oynat(art, "makine", t)
    ef = makine_durumu(art, t)
    if ef and ef[0] == "baski" and ef[1]:
        cizgi, (x0, x1) = ef[1]
        art = baski_efekti(art, cizgi, x0, x1, t)
    # nozül ışığı (gece kancası boyunca nabız gibi)
    if t < 3.3:
        art = isik(art, NOZUL[0], NOZUL[1] + 6, 60, (255, 170, 90), 0.6 + 0.4 * math.sin(t * 7))
    cx, cy, z = kamera_yolu(MAKINE_KAM, t)
    # baskı bitince küçük sarsıntı
    for (_, _, b0, b1) in BASKILAR:
        if 0 <= t - b1 < 0.3:
            s = (0.3 - (t - b1)) / 0.3
            cx += 6 * s * math.sin(t * 90)
            cy += 5 * s * math.cos(t * 77)
    img, kp = kam(art, cx, cy, z)
    img = img.convert("RGBA")
    if ef and ef[0] == "poof":
        u, (px, py) = ef[1], ef[2]
        sx, sy = ekran((px, py), kp)
        patlama(img, u * 0.3 + 0.0, 0.0, sx, sy, sure=0.3, n=16, r=260, renk=(255, 255, 255), seed=11, boy=16)
    if ef and ef[0] == "bitti":
        u, (px, py) = ef[1], ef[2]
        sx, sy = ekran((px, py), kp)
        img = isik(img, sx, sy, 420, (255, 245, 210), 0.9 * (1 - u) ** 2)
        patlama(img, u, 0.0, sx, sy, sure=1.0, n=18, r=330, seed=5, boy=18)
    # gece: kanca karanlık + mavi, baskıyla aydınlanır
    p = 0.42 + 0.58 * yum((t - 1.2) / 2.2)
    img = renk_ayar(img, p, (0.86 + 0.14 * p, 0.92 + 0.08 * p, 1.0))
    img = vinyet(img, 0.55 - 0.2 * p)
    if t < 3.2:
        baslik(img, "Gece yarısı...", 260, 96, (210, 230, 255), (t - 0.25) / 0.5, (t - 2.7) / 0.4)
    # ürün sonrası parıltılar
    for (ad, _, b0, b1) in BASKILAR:
        if b1 <= t < b1 + 2.5:
            k, (x0, y0, x1, y1) = katman(ad)
            pts = [ekran((x0, y0 + 30), kp), ekran((x1, (y0 + y1) / 2), kp)]
            pariltilar(img, t, pts, seed=3)
    return img


# ---------------------------------------------------------------- sahne 2: kedili lamba (gece)
FENER = (712, 790)
LAMBA_YAN = 24.15


def sahne_kedi(t):
    art = gorsel("c_kedi.jpg", "RGB").copy()
    art = yuzleri_oynat(art, "kedi", t)
    # fener: yanmadan önce söndür (koyulaştır), yanınca sıcak ışık + titreme
    u = yum((t - LAMBA_YAN) / 0.5)
    a = np.asarray(art).astype(np.float32)
    yy, xx = np.mgrid[0:1024, 0:1024]
    g = np.clip(1 - np.hypot(xx - FENER[0], (yy - FENER[1]) * 1.2) / 150, 0, 1)
    a *= (1 - 0.55 * g * (1 - u))[..., None]
    art = Image.fromarray(a.clip(0, 255).astype(np.uint8))
    titre = 0.85 + 0.15 * math.sin(t * 23) * math.sin(t * 7.3)
    art = isik(art, FENER[0], FENER[1], 330, (255, 170, 70), 0.75 * u * titre)
    cx, cy, z = kamera_yolu([(20.5, 420, 600, 2.15), (23.6, 450, 600, 2.25), (24.3, 700, 640, 2.05),
                             (26.3, 640, 600, 1.95)], t)
    img, kp = kam(art, cx, cy, z)
    img = img.convert("RGBA")
    # gece tonu
    img = renk_ayar(img, 0.62 + 0.18 * u, (0.85, 0.9, 1.08))
    img = vinyet(img, 0.5)
    if t >= LAMBA_YAN:
        sx, sy = ekran(FENER, kp)
        patlama(img, t, LAMBA_YAN, sx, sy, sure=0.9, n=16, r=300, renk=(255, 220, 140), seed=8, boy=16)
        pariltilar(img, t, [ekran((760, 430), kp), ekran(FENER, kp)], renk=(255, 225, 150), seed=6)
    return img


# ---------------------------------------------------------------- sahne 3: sabah, kutu açılır
def kutu_cizimi():
    if "kutu" in _G:
        return _G["kutu"]
    art = gorsel("c_kutu.jpg", "RGB").copy().convert("RGBA")
    d = ImageDraw.Draw(art)
    # "3D" çıkartmasını karton rengiyle kapat
    karton = tuple(int(v) for v in np.median(np.asarray(art)[860:900, 600:640, :3].reshape(-1, 3), axis=0))
    d.polygon([(515, 826), (566, 822), (566, 912), (515, 918)], fill=karton + (255,))
    # yan yüze 3dmafyalari etiketi (yüzün eğimine göre döndür)
    et = Image.new("RGBA", (300, 110), (0, 0, 0, 0))
    e = ImageDraw.Draw(et)
    e.rounded_rectangle((4, 4, 296, 106), radius=14, fill=(255, 255, 255, 250), outline=(120, 80, 40, 255), width=3)
    e.text((150, 44), "3dmafyalari", font=fnt(50), fill=(200, 35, 35), anchor="mm")
    e.text((150, 84), "shopier.com/3dmafyalari", font=fnt(22, INTER), fill=(50, 50, 60), anchor="mm")
    et = et.resize((150, 55), Image.LANCZOS).rotate(19, Image.BICUBIC, expand=True)
    art.alpha_composite(et, (585 - et.width // 2, 858 - et.height // 2))
    # telefon: Delivered -> Teslim edildi
    ek = Image.new("RGBA", (180, 40), (0, 0, 0, 0))
    ImageDraw.Draw(ek).rounded_rectangle((0, 0, 179, 39), radius=8, fill=(232, 244, 250, 255))
    ImageDraw.Draw(ek).text((90, 21), "Teslim edildi", font=fnt(26, INTER), fill=(40, 140, 70), anchor="mm")
    ek = ek.resize((80, 18), Image.LANCZOS).rotate(-20, Image.BICUBIC, expand=True)
    art.alpha_composite(ek, (672 - ek.width // 2, 928 - ek.height // 2))
    _G["kutu"] = art.convert("RGB")
    return _G["kutu"]


def sahne_kutu(t):
    art = kutu_cizimi().copy()
    art = yuzleri_oynat(art, "kutu", t)
    cx, cy, z = kamera_yolu([(26.25, 560, 800, 2.5), (28.4, 560, 760, 2.2), (29.0, 420, 520, 1.95),
                             (32.0, 470, 540, 1.9)], t)
    img, kp = kam(art, cx, cy, z)
    img = img.convert("RGBA")
    pariltilar(img, t, [ekran(p, kp) for p in ((330, 520), (740, 520), (850, 700), (585, 858))], seed=12)
    if t < 26.85:  # beyaz geçiş
        beyaz = Image.new("RGBA", (W, H), (255, 255, 255, int(255 * (1 - yum((t - 26.25) / 0.6)))))
        img.alpha_composite(beyaz)
    baslik(img, "Ertesi sabah...", 260, 96, (255, 214, 64), (t - 26.45) / 0.4, (t - 28.5) / 0.4)
    return img


# ---------------------------------------------------------------- sahne 4: Mina ve Spin Ball
TOP = (728, 318, 66)


def sahne_mina(t):
    art = gorsel("g_mina_a.png", "RGB").copy()
    art = yuzleri_oynat(art, "mina", t)
    # parmak ucundaki top döner
    x, y, r = TOP
    parca = art.crop((x - r, y - r, x + r, y + r)).rotate(-t * 540 % 360, Image.BICUBIC)
    m = Image.new("L", parca.size, 0)
    ImageDraw.Draw(m).ellipse((3, 3, 2 * r - 3, 2 * r - 3), fill=255)
    art.paste(parca, (x - r, y - r), m.filter(ImageFilter.GaussianBlur(2)))
    cx, cy, z = kamera_yolu([(32.0, 520, 340, 2.9), (33.5, 560, 340, 2.85), (34.3, 860, 360, 2.75),
                             (35.3, 900, 360, 2.7)], t)
    img, kp = kam(art, cx, cy, z)
    img = img.convert("RGBA")
    pariltilar(img, t, [ekran((728, 318), kp), ekran((1010, 200), kp)], seed=14)
    return img


# ---------------------------------------------------------------- sahne 5: aile özçekim
CEKIM = 37.35


def sahne_selfie(t):
    art = gorsel("c_selfie.png", "RGB").copy()
    art = yuzleri_oynat(art, "selfie", min(t, CEKIM))
    cx, cy, z = kamera_yolu([(35.25, 640, 650, 1.5), (37.3, 660, 640, 1.6)], min(t, CEKIM))
    img, kp = kam(art, cx, cy, z)
    img = img.convert("RGBA")
    if t >= CEKIM:  # deklanşör: flaş + polaroid
        u = yum((t - CEKIM - 0.05) / 0.22)
        arka = Image.new("RGBA", (W, H), (25, 18, 45, 255))
        olc = 1 - 0.22 * u
        cer = Image.new("RGBA", (W + 60, H + 200), (255, 255, 255, 255))
        cer.paste(img, (30, 30))
        ImageDraw.Draw(cer).text(((W + 60) / 2, H + 115), "3dmafyalari ailesi", font=fnt(70), fill=(60, 40, 90),
                                 anchor="mm")
        cer = cer.resize((int(cer.width * olc), int(cer.height * olc)), Image.LANCZOS).rotate(
            4 * u, Image.BICUBIC, expand=True)
        arka.alpha_composite(cer, ((W - cer.width) // 2, (H - cer.height) // 2))
        img = arka
        flas = max(0.0, 1 - (t - CEKIM) / 0.25)
        if flas > 0:
            img.alpha_composite(Image.new("RGBA", (W, H), (255, 255, 255, int(255 * flas))))
    return img


# ---------------------------------------------------------------- sahne 6: ürün vitrini (gerçek fotoğraflar)
VITRIN = [  # (başlangıç, dosya, ad, vurgu rengi)
    (37.65, "k_spinball.png", "Spin Ball", (184, 243, 90)),
    (38.39, "k_kedilamba.png", "Kedili Lamba Tutucu", (255, 196, 90)),
    (39.69, "k_lotus.png", "Lotus Lamba", (255, 130, 170)),
    (40.66, "k_kumanda.png", "Kumanda Köşesi", (255, 110, 100)),
    (41.76, "k_kalemlik.jpg", "Kişiye Özel Kalemlik", (110, 200, 255)),
]
KOLAJ = 43.31


def arka_degrade(ust, alt):
    anahtar = ("deg", ust, alt)
    if anahtar not in _G:
        y = np.linspace(0, 1, H)[:, None, None]
        a = np.array(ust, np.float32) * (1 - y) + np.array(alt, np.float32) * y
        _G[anahtar] = Image.fromarray(np.repeat(a, W, axis=1).astype(np.uint8)).convert("RGBA")
    return _G[anahtar].copy()


def kart_ciz(img, g, cx, cy, gw, aci=0.0, alfa=1.0, cerceve=14):
    gh = int(gw * g.height / g.width)
    kart = g.resize((gw, gh), Image.LANCZOS).convert("RGBA")
    m = Image.new("L", kart.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, gw - 1, gh - 1), radius=max(8, gw // 28), fill=255)
    tam = Image.new("RGBA", (gw + 2 * cerceve, gh + 2 * cerceve), (0, 0, 0, 0))
    ImageDraw.Draw(tam).rounded_rectangle((0, 0, tam.width - 1, tam.height - 1), radius=max(10, gw // 22),
                                          fill=(255, 255, 255, 255))
    tam.paste(kart, (cerceve, cerceve), m)
    golge = Image.new("RGBA", (tam.width + 80, tam.height + 80), (0, 0, 0, 0))
    ImageDraw.Draw(golge).rounded_rectangle((40, 52, tam.width + 40, tam.height + 52), radius=30, fill=(0, 0, 0, 140))
    golge = golge.filter(ImageFilter.GaussianBlur(18))
    golge.alpha_composite(tam, (40, 40))
    if aci:
        golge = golge.rotate(aci, Image.BICUBIC, expand=True)
    if alfa < 1:
        golge.putalpha(golge.getchannel("A").point(lambda p: int(p * alfa)))
    img.alpha_composite(golge, (int(cx - golge.width / 2), int(cy - golge.height / 2)))


def sahne_vitrin(t):
    if t >= KOLAJ:
        return kolaj(t)
    i = max(k for k, v in enumerate(VITRIN) if v[0] <= t) if t >= VITRIN[0][0] else 0
    t0, dosya, ad, renk = VITRIN[i]
    son = VITRIN[i + 1][0] if i + 1 < len(VITRIN) else KOLAJ
    g = gorsel(dosya)
    arka = g.resize((int(g.width * H / g.height), H), Image.LANCZOS)
    x = (arka.width - W) // 2
    arka = arka.crop((x, 0, x + W, H)).filter(ImageFilter.GaussianBlur(30))
    img = Image.blend(arka, Image.new("RGB", (W, H), (14, 10, 24)), 0.5).convert("RGBA")
    u = (t - t0) / (son - t0)
    giris = yum((t - t0) / 0.28)
    cx = W / 2 + (1 - giris) * 700
    kart_ciz(img, g, cx, 930, int(900 * (1 + 0.05 * u)), aci=(1 - giris) * -8 + 1.5 * math.sin(u * 2))
    # ürün adı
    baslik(img, ad, 250, 92 if len(ad) < 16 else 76, renk, (t - t0) / 0.3, kontur=(20, 15, 35))
    # alt şerit
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((W / 2 - 250, 1590, W / 2 + 250, 1680), radius=45, fill=(255, 255, 255, 235))
    d.text((W / 2, 1636), "3dmafyalari'nda!", font=fnt(54), fill=(200, 35, 35), anchor="mm")
    pariltilar(img, t, [(160, 420), (930, 1450)], renk=renk, seed=i + 20)
    return img


KOLAJ_FOTO = ["k_spinball.png", "k_kedilamba.png", "k_lotus.png", "k_kumanda.png", "k_kalemlik.jpg",
              "kat_kart_dino"]


def kolaj(t):
    img = arka_degrade((60, 25, 110), (15, 10, 35))
    konum = [(290, 560), (790, 560), (290, 1010), (790, 1010), (290, 1460), (790, 1460)]
    for k, (cx, cy) in enumerate(konum):
        u = (t - KOLAJ - k * 0.12) / 0.3
        if u <= 0:
            continue
        s = sicra(u)
        ad = KOLAJ_FOTO[k]
        if ad == "kat_kart_dino":
            g = dino_karti()
        else:
            g = gorsel(ad)
        kart_ciz(img, g, cx, cy, int(430 * s), aci=(-3 if k % 2 == 0 else 3), cerceve=8)
    baslik(img, "ve çok daha fazlası!", 250, 92, (255, 214, 64), (t - KOLAJ) / 0.3, kontur=(30, 15, 60))
    konfeti(img, t, KOLAJ + 0.6, seed=9, sure=1.6)
    return img


def dino_karti():
    """Çizgi filmdeki dinozor, kare kartta (kolaj için)."""
    if "dinokart" not in _G:
        k = gorsel("c_dino_h.png").crop((560, 470, 1024, 934))
        _G["dinokart"] = k
    return _G["dinokart"]


# ---------------------------------------------------------------- sahne 7: kapanış (Instagram + Shopier)
KAPANIS = 44.9
TAKIP = 46.05


def daire_profil(boyut):
    anahtar = ("profil", boyut)
    if anahtar not in _G:
        p = gorsel("profil.png").resize((boyut, boyut), Image.LANCZOS).convert("RGBA")
        m = Image.new("L", (boyut, boyut), 0)
        ImageDraw.Draw(m).ellipse((0, 0, boyut - 1, boyut - 1), fill=255)
        p.putalpha(m)
        _G[anahtar] = p
    return _G[anahtar]


def instagram_simge(boyut):
    anahtar = ("ig", boyut)
    if anahtar in _G:
        return _G[anahtar]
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
    _G[anahtar] = im.resize((boyut, boyut), Image.LANCZOS)
    return _G[anahtar]


def kapanis(t):
    img = arka_degrade((70, 28, 120), (12, 8, 30))
    t0 = KAPANIS
    # arkada kayan ürün şeridi
    seritler = ["k_spinball.png", "k_kedilamba.png", "k_lotus.png", "k_kumanda.png", "k_kalemlik.jpg"]
    kay = (t - t0) * 90
    for j in range(8):
        g = gorsel(seritler[j % 5])
        x = -200 + j * 300 - kay % 300
        kart_ciz(img, g, x + 150, 1540, 250, aci=0, alfa=0.9, cerceve=6)
    # profil kartı
    u = yum((t - t0) / 0.45)
    kx0, ky0, kx1, ky1 = 90, 330, W - 90, 820
    oy = (1 - u) * 120
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((kx0, ky0 + oy, kx1, ky1 + oy), radius=48, fill=(255, 255, 255, int(250 * u)))
    if u > 0.3:
        pr = daire_profil(230)
        cerc = Image.new("RGBA", (250, 250), (0, 0, 0, 0))
        ImageDraw.Draw(cerc).ellipse((0, 0, 249, 249), fill=(214, 41, 118, 255))
        cerc.alpha_composite(pr, (10, 10))
        img.alpha_composite(cerc, (kx0 + 50, int(ky0 + 50 + oy)))
        simge = instagram_simge(70)
        img.alpha_composite(simge, (kx0 + 340, int(ky0 + 80 + oy)))
        d.text((kx0 + 430, ky0 + 115 + oy), "3dmafyalari", font=fnt(72), fill=(25, 20, 40), anchor="lm")
        d.text((kx0 + 345, ky0 + 200 + oy), "3D baskı hediyelik ürünler", font=fnt(34, INTER),
               fill=(110, 110, 125), anchor="lm")
        # takip et butonu + parmak dokunuşu
        takip = t >= TAKIP
        bx0, by0, bx1, by1 = kx0 + 340, ky0 + 250 + oy, kx1 - 50, ky0 + 345 + oy
        bas = aralik(t, TAKIP - 0.12, TAKIP + 0.08)
        ic = 6 if bas else 0
        d.rounded_rectangle((bx0 + ic, by0 + ic, bx1 - ic, by1 - ic), radius=22,
                            fill=(239, 239, 242) if takip else (0, 149, 246))
        d.text(((bx0 + bx1) / 2, (by0 + by1) / 2), "Takip ediliyor" if takip else "Takip Et",
               font=fnt(46), fill=(30, 30, 40) if takip else (255, 255, 255), anchor="mm")
        if aralik(t, TAKIP - 0.5, TAKIP + 0.5):
            v = (t - TAKIP + 0.5) / 1.0
            hx, hy = (bx0 + bx1) / 2 + 60, (by0 + by1) / 2 + 30 + max(0, 0.5 - v) * 300
            d.ellipse((hx - 30, hy - 30, hx + 30, hy + 30), fill=(255, 255, 255, 200), outline=(60, 60, 60), width=4)
            if v > 0.5:
                r = 30 + (v - 0.5) * 160
                d.ellipse((hx - r, hy - r, hx + r, hy + r), outline=(0, 149, 246, int(255 * (1 - v))), width=6)
        # DM satırı
        d.text((kx0 + 60, ky0 + 410 + oy), "Sipariş için DM at!", font=fnt(56), fill=(200, 35, 35), anchor="lm")
        if t >= TAKIP:
            patlama(img, t, TAKIP, (bx0 + bx1) / 2, (by0 + by1) / 2, sure=0.8, n=12, r=200,
                    renk=(255, 110, 150), seed=31)
    # shopier hapı
    v = (t - 49.6) / 0.35
    if v > 0:
        s = sicra(v)
        f = fnt(66 * s)
        yazi = "shopier.com/3dmafyalari"
        tw = d.textlength(yazi, font=f)
        y = 1000
        d.rounded_rectangle((W / 2 - tw / 2 - 50, y - 62 * s, W / 2 + tw / 2 + 50, y + 62 * s), radius=62,
                            fill=(255, 214, 64))
        d.text((W / 2, y), yazi, font=f, fill=(25, 20, 40), anchor="mm")
        baslik(img, "ya da Shopier'den hemen sipariş ver!", 1150, 54, (255, 255, 255), v, kontur=(20, 10, 40))
    baslik(img, "Hepsi 3dmafyalari'nda!", 200, 84, (255, 214, 64), (t - t0) / 0.35, kontur=(30, 15, 60))
    if t > SURE - 0.6:
        img.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * yum((t - SURE + 0.6) / 0.6)))))
    return img


# ---------------------------------------------------------------- ana çizim
SAHNELER = [
    (0.0, 20.5, sahne_makine),
    (20.5, 26.25, sahne_kedi),
    (26.25, 32.0, sahne_kutu),
    (32.0, 35.25, sahne_mina),
    (35.25, 37.6, sahne_selfie),
    (37.6, KAPANIS, sahne_vitrin),
    (KAPANIS, SURE + 1, kapanis),
]
GECIS = 0.25


def sahne_kare(t):
    i = next(k for k, (a, b, _) in enumerate(SAHNELER) if a <= t < b)
    a, b, fn = SAHNELER[i]
    img = fn(t)
    if 0 < i and t - a < GECIS and fn is not sahne_kutu:
        onceki = SAHNELER[i - 1][2](a - 0.001)
        img = Image.blend(onceki.convert("RGBA"), img.convert("RGBA"), yum((t - a) / GECIS))
    if t < 0.5:  # siyahtan açılış
        img = img.convert("RGBA")
        img.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * (1 - yum(t / 0.5))))))
    return img


def ciz_ek(img, t, M):
    kare = sahne_kare(t)
    img.paste(kare.convert("RGBA"), (0, 0))
    for bas, son, metin, renk in ALTYAZI:
        if bas - 0.01 <= t <= son:
            M.yazi_ciz(img, metin, 1660, 58, (t - bas) / 0.25, (t - (son - 0.2)) / 0.2,
                       kalinlik=BALOO, aralik=0, vurgu=renk)
