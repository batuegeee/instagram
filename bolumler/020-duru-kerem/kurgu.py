# 020 — "Duru & Kerem": 3dmafyalari fidget toplar, çocuklu eğlenceli Reels (~35 sn)
# Üretim: python3 araclar/sinematik_reel.py bolumler/020-duru-kerem
# ElevenLabs flow: 0No8fNUWigW6FTPJDGcq
#   Karakterler + sahneler: gemini-3-pro-image · Kerem/Duru klipleri: seedance-v2-mini
#   Sesler (eleven_v3): Duru = Gamze (Hr3W7yWIljG9YBJn39oK, +3 yarım ton) · Kerem = Zuu (pDx8Z50wrzWlatwIixrm)
#   Müzik: eleven_music_v2_5, enstrümantal 34 sn
import math

from PIL import Image, ImageDraw

SURE = 35.5
BANT = 0
GREN = 4
VINYET = 0.45
DUCK = 0.6
EFEKT_SES = 0.55
ANLATIM = "ses/kerem.wav"

# AI klipleri (720x1280) -> video/<ad>/%03d.jpg
VIDEOLAR = {"kerem": ("video/kerem", 24), "duru": ("video/duru", 24), "acilis": ("video/acilis", 24),
            "yazici_bakis": ("video/yazici_bakis", 24), "hepsi": ("video/hepsi", 24),
            "kapanis": ("video/kapanis", 24)}

# AI klipleri 720x1280, Pixar makine görselleri 768x1376, halı+gerçek toplar 1450x2598.
# a/b = (merkez x, merkez y, kadraj genişliği)
_V = dict(tur="canli", hiz=1.0, egri="duz")
PLANLAR = [
    # 1) açılış: ikisi birlikte topları çeviriyor (hareketli)
    dict(video="acilis", v_bas=0.0, bas=0.0, son=3.0, a=(360, 645, 720), b=(360, 600, 640), **_V),
    # 2) Kerem: "Benimki daha hızlı döner"
    dict(video="kerem", v_bas=1.6, bas=3.0, son=5.9, a=(360, 640, 720), b=(360, 620, 660), **_V),
    # 3) Duru: "Vaaay! Bunları kim yapıyor ki?"
    dict(video="duru", v_bas=1.0, bas=5.9, son=9.0, a=(360, 640, 720), b=(360, 620, 660), **_V),
    # 4) gece, yazıcıya gizlice bakış (hareketli)
    dict(video="yazici_bakis", v_bas=0.4, bas=9.0, son=12.15, a=(360, 700, 720), b=(360, 660, 620), **_V),
    # 5) Pixar tarzı makineler: hızlı kesmeler
    dict(foto="08_pixar_yazici.png", tur="canli", bas=12.15, son=13.3, a=(300, 600, 420), b=(305, 590, 350), egri="duz"),
    dict(foto="09_pixar_tabla.png", tur="canli", bas=13.3, son=14.5, a=(300, 720, 560), b=(470, 720, 560), egri="duz"),
    dict(foto="09_pixar_tabla.png", tur="canli", bas=14.5, son=15.6, a=(330, 980, 380), b=(335, 975, 320), egri="duz"),
    dict(foto="08_pixar_yazici.png", tur="canli", bas=15.6, son=17.8, a=(384, 688, 768), b=(330, 760, 600)),
    dict(foto="09_pixar_tabla.png", tur="canli", bas=17.8, son=20.9, a=(400, 820, 480), b=(384, 688, 768)),
    # 6) "Hepsi benim!" (tek 8 sn klip, üç kadraj)
    dict(video="hepsi", v_bas=0.0, bas=20.9, son=24.0, a=(360, 656, 720), b=(360, 675, 656), **_V),
    dict(video="hepsi", v_bas=3.1, bas=24.0, son=27.05, a=(272, 769, 525), b=(262, 769, 469), **_V),
    dict(video="hepsi", v_bas=6.15, bas=27.05, son=28.2, a=(506, 525, 412), b=(506, 525, 375), **_V),
    # 7) GERÇEK üç top (fotoğraftan birebir kesildi) Pixar halı üstünde, 1-2-3
    dict(foto="11_toplar_hali.png", tur="yok", bas=28.2, son=31.0, a=(725, 1299, 1450), b=(725, 1360, 1340)),
    # 8) kapanış (hareketli)
    dict(video="kapanis", v_bas=0.2, bas=31.0, son=35.5, a=(360, 640, 720), b=(360, 660, 680), **_V),
]

GECISLER = [
    ("flas", 3.0, 0.12), ("flas", 9.0, 0.1), ("flas", 12.15, 0.12), ("flas", 20.9, 0.12),
    ("flas", 24.0, 0.08), ("flas", 28.2, 0.12), ("acil", 31.0, 0.35),
]

D, K = "ses/duru_cocuk.wav", "ses/kerem.wav"
CUMLELER = [  # (dosya, kaynak başla, kaynak bitir, videodaki yeri)
    (D, 0.15, 3.00, 0.10),    # Kerem! Kerem! Bak, benim topum dönüyooor!
    (K, 0.00, 2.78, 3.05),    # Hıh! Benimki daha hızlı döner. İzle bakalım!
    (D, 3.00, 6.00, 5.95),    # Vaaay! Bunları kim yapıyor ki?
    (K, 3.30, 6.30, 9.05),    # Gece herkes uyurken... şu makine yapıyor!
    (D, 6.45, 9.85, 12.20),   # Katman katman basıyor! Sihir gibi!
    (K, 6.35, 11.45, 15.70),  # (güler) Sihir değil Duru, 3D yazıcı! Onlarca top birden!
    (D, 9.95, 12.92, 21.00),  # O zaman pembe benim, yeşil de seninki!
    (K, 11.90, 14.90, 24.05),  # Turuncu da benim! Hepsi benim!
    (D, 13.00, 13.98, 27.10),  # Kereeem!
    (K, 15.20, 17.60, 28.30),  # Sen hangisini seçerdin? Yorumlara yaz!
    (D, 14.40, 18.00, 31.40),  # Sipariş için profildeki linke tıkla, kapına gelsin!
]

BALOO = "/home/user/instagram/araclar/cizgi/varliklar/font/Baloo2-ExtraBold.ttf"
PEMBE, YESIL = (255, 143, 200), (184, 243, 90)
AY, AB = 1480, 70  # altyazı konumu / boyutu
YAZILAR = [  # (bas, son, metin, y, boyut, yazı tipi, harf aralığı, vurgu rengi)
    (0.10, 2.95, "Kerem! Bak, benim topum *dönüyooor!*", AY, AB, BALOO, 0, PEMBE),
    (3.05, 5.85, "Hıh! Benimki daha *hızlı* döner!", AY, AB, BALOO, 0, YESIL),
    (5.95, 8.95, "Vaaay! Bunları *kim* yapıyor ki?", AY, AB, BALOO, 0, PEMBE),
    (9.05, 12.10, "Gece herkes uyurken... *şu makine* yapıyor!", AY, AB, BALOO, 0, YESIL),
    (12.20, 15.55, "Katman katman basıyor! *Sihir gibi!*", AY, AB, BALOO, 0, PEMBE),
    (15.70, 17.80, "Sihir değil Duru, *3D yazıcı!*", AY, AB, BALOO, 0, YESIL),
    (17.85, 20.85, "*Onlarca* top birden!", AY, 84, BALOO, 0, YESIL),
    (21.00, 23.95, "O zaman *pembe* benim, yeşil de seninki!", AY, AB, BALOO, 0, PEMBE),
    (24.05, 27.00, "Turuncu da benim! *Hepsi benim!*", AY, AB, BALOO, 0, YESIL),
    (27.10, 28.15, "*KEREEEM!*", 1300, 130, BALOO, 0, PEMBE),
    (28.30, 30.95, "Sen *hangisini* seçerdin? Yorumlara yaz!", 450, AB, BALOO, 0, YESIL),
]

NUMARA_SON = 31.0
NUMARALAR = [(28.6, 194, 1070, 1), (29.0, 522, 1035, 2), (29.4, 863, 1085, 3)]

SESLER = [
    ("dosya", 0.0, "ses/muzik.mp3", 0.9, 0.0, 1.5),
    ("pop", 0.15, 900.0, 0.5),
    ("whoosh", 3.0, 0.35, 0.5), ("whoosh", 5.9, 0.35, 0.5), ("whoosh", 9.0, 0.35, 0.4),
    ("whoosh", 12.15, 0.3, 0.5), ("whoosh", 13.3, 0.25, 0.35), ("whoosh", 14.5, 0.25, 0.35),
    ("whoosh", 15.6, 0.3, 0.4), ("whoosh", 17.8, 0.3, 0.4), ("whoosh", 20.9, 0.35, 0.5),
    ("whoosh", 24.0, 0.25, 0.5), ("whoosh", 27.05, 0.2, 0.6), ("boom", 27.05, 0.35),
    ("whoosh", 28.2, 0.35, 0.5),
    ("pop", 28.6, 660.0, 0.6), ("pop", 29.0, 880.0, 0.6), ("pop", 29.4, 1100.0, 0.6),
    ("pop", 31.3, 700.0, 0.5), ("pop", 31.8, 950.0, 0.5), ("pop", 32.6, 1200.0, 0.4),
]


# ---------------------------------------------------------------- kapanış kartı
def _instagram_simge(boyut):
    """Instagram tarzı simge: gradyan yuvarlak kare + kamera çizgileri."""
    s = boyut * 4
    y, x = [v.astype("float32") for v in __import__("numpy").mgrid[0:s, 0:s]]
    np = __import__("numpy")
    u = np.clip((x * 0.35 + (s - y) * 0.65) / s, 0, 1)  # sol-alt sarı -> sağ-üst mor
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


_SIMGE = {}


def _pop(t, bas, sure=0.35):
    """0->1 arası, hafif taşmalı (zıplayan) ölçek."""
    u = (t - bas) / sure
    if u <= 0:
        return 0.0
    if u >= 1:
        return 1.0
    return 1 + 0.18 * math.sin(u * math.pi) - (1 - u) ** 3


def ciz_ek(img, t, M):
    if t < 31.15:
        return
    if "s" not in _SIMGE:
        _SIMGE["s"] = _instagram_simge(120)
    W = img.width
    # 1) Instagram simgesi + kullanıcı adı
    k = _pop(t, 31.3)
    if k > 0:
        f = M.font(BALOO, 92)
        ad = "3dmafyalari"
        gen = 120 + 26 + f.getlength(ad)
        x0 = (W - gen) / 2
        satir = Image.new("RGBA", (int(gen) + 40, 170), (0, 0, 0, 0))
        d = ImageDraw.Draw(satir)
        satir.alpha_composite(_SIMGE["s"], (20, 25))
        d.text((20 + 120 + 26 + 3, 20 + 6), ad, font=f, fill=(0, 0, 0, 150))
        d.text((20 + 120 + 26, 20), ad, font=f, fill="white", stroke_width=5, stroke_fill=(60, 20, 70))
        _yapistir(img, satir, W / 2, 360, k)
    # 2) shopier linki (beyaz hap)
    k = _pop(t, 31.8)
    if k > 0:
        f = M.font(BALOO, 58)
        yazi = "shopier.com/3dmafyalari"
        gen = int(f.getlength(yazi)) + 80
        hap = Image.new("RGBA", (gen + 20, 130), (0, 0, 0, 0))
        d = ImageDraw.Draw(hap)
        d.rounded_rectangle((10, 18, gen + 10, 118), radius=50, fill=(0, 0, 0, 90))
        d.rounded_rectangle((10, 10, gen + 10, 110), radius=50, fill="white")
        d.text((10 + gen / 2, 62), yazi, font=f, fill=(40, 30, 60), anchor="mm")
        _yapistir(img, hap, W / 2, 500, k)
    # 3) sipariş çağrısı
    k = _pop(t, 32.6)
    if k > 0:
        f = M.font(BALOO, 66)
        yazi = "Hemen sipariş ver, kapına gelsin!"
        gen = int(f.getlength(yazi)) + 40
        sat = Image.new("RGBA", (gen, 110), (0, 0, 0, 0))
        d = ImageDraw.Draw(sat)
        d.text((gen / 2, 55), yazi, font=f, fill=(255, 214, 64), anchor="mm", stroke_width=5,
               stroke_fill=(70, 30, 10))
        _yapistir(img, sat, W / 2, 640, k)
    k = _pop(t, 33.3)
    if k > 0:
        f = M.font(BALOO, 52)
        yazi = "Hediye için birebir!"
        gen = int(f.getlength(yazi)) + 40
        sat = Image.new("RGBA", (gen, 90), (0, 0, 0, 0))
        ImageDraw.Draw(sat).text((gen / 2, 45), yazi, font=f, fill="white", anchor="mm", stroke_width=4,
                                 stroke_fill=(60, 20, 70))
        _yapistir(img, sat, W / 2, 745, k)


def _yapistir(img, parca, cx, cy, k):
    if k <= 0:
        return
    if abs(k - 1) > 1e-3:
        w, h = max(1, int(parca.width * k)), max(1, int(parca.height * k))
        parca = parca.resize((w, h), Image.BICUBIC)
    img.alpha_composite(parca, (int(cx - parca.width / 2), int(cy - parca.height / 2)))
