# 019 — "Gece Üretimi": 3D yazıcıda basılan fidget toplar, sinematik Reels (~31 sn)
# Üretim: python3 araclar/sinematik_reel.py bolumler/019-gece-uretimi
# Dış ses: ElevenLabs eleven_v3, ses "Furkan - Deep Turkish Male Narrator" (WxzalgG0j2cVO7dNY5bf)

SURE = 31.0
BANT = 70  # sinema bantları (px)
ANLATIM = "anlatim.mp3"

# Fotoğraflar 1449x2576. a/b = (merkez x, merkez y, kadraj genişliği) başlangıç/bitiş
EL_TOP = (786, 950, 300)
# Gerçek çekim: 4K 60fps, 1,8 sn (108 kare) -> 1350x2400 kareler
VIDEOLAR = {"donen": ("video/donen", 60)}  # elde top merkezi ve yarıçapı (döndürme için)
PLANLAR = [
    # 1) KANCA: gerçek çekim, dönen top, ağır çekim (0,44x), yavaş yaklaşma
    dict(video="donen", tur="sinema", hiz=0.44, bas=0.0, son=4.1, a=(740, 1330, 1350), b=(780, 1400, 1080),
         egri="duz"),
    # (4.1–4.8 siyah kart: GECE 03:12)
    # 2) gece, yazıcı geniş
    dict(foto="yazici.jpg", tur="gece", bas=4.8, son=7.6, a=(724, 1288, 1449), b=(700, 1380, 1180)),
    # 3a) nozül + tabla yakın
    dict(foto="yazici.jpg", tur="gece", bas=7.6, son=9.2, a=(380, 1760, 760), b=(450, 1720, 680),
         egri="duz"),
    # 3b) makara yakın
    dict(foto="yazici.jpg", tur="gece", bas=9.2, son=10.8, a=(1000, 1120, 820), b=(1100, 1300, 760),
         egri="duz"),
    # 4) tabla üzerinde onlarca parça, yatay kaydırma
    dict(foto="tabla.jpg", tur="sinema", bas=10.8, son=13.8, a=(470, 1260, 860), b=(900, 1240, 820)),
    # 5a) parça makro
    dict(foto="tabla.jpg", tur="sinema", bas=13.8, son=15.2, a=(560, 1350, 540), b=(640, 1330, 480),
         egri="duz"),
    # 5b) geri çekilip tüm tablayı gösterme
    dict(foto="tabla.jpg", tur="sinema", bas=15.2, son=16.8, a=(680, 1300, 760), b=(724, 1288, 1449)),
    # 6) BÜYÜK AN: avuçta dönen gezegen — gerçek çekim tersten, ağır çekim, sıcak ve yakın
    dict(video="donen", tur="sicak", hiz=0.47, ters=True, bas=16.8, son=20.6, a=(690, 1420, 1080),
         b=(720, 1420, 930), egri="duz"),
    # 6b) elde tek top (fotoğraf), kısa nefes
    dict(foto="el.jpg", tur="sicak", bas=20.6, son=21.2, a=(786, 980, 1150), b=(786, 970, 1080),
         don=EL_TOP + (30,)),
    # 7) üç top, 1-2-3
    dict(foto="uc_top.jpg", tur="sinema", bas=21.2, son=26.8, a=(725, 1420, 1450), b=(705, 1430, 1330)),
    # 8) kapanış kartı: bulanık üç top
    dict(foto="uc_top.jpg", tur="gece", bas=26.8, son=31.0, a=(705, 1430, 1330), b=(705, 1430, 1250),
         bulanik=18),
]

GECISLER = [
    ("flas", 4.1, 0.12),
    ("acil", 4.8, 0.5),
    ("flas", 10.8, 0.1),
    ("flas", 16.8, 0.35),
    ("flas", 21.2, 0.12),
    ("acil", 26.8, 0.6),
]

# (kaynak başla, kaynak bitir, videodaki yeri) — anlatim.mp3 içinden cümleler
CUMLELER = [
    (0.00, 3.75, 0.20),   # Bu topu... bir insan değil. Bir makine yaptı.
    (4.85, 6.96, 5.00),   # Herkes uyurken... o çalışıyor.
    (7.30, 9.99, 7.80),   # Saç teli inceliğinde... katman katman.
    (10.45, 12.79, 11.0),  # Bir gecede... onlarca parça.
    (13.20, 15.80, 13.9),  # Tek tek ayıklanıyor... ve birleşiyor.
    (16.20, 19.31, 17.3),  # Ve sonunda... avucunda dönen, küçük bir gezegen.
    (19.80, 21.81, 21.5),  # Üç renk. Üç karakter.
    (22.40, 23.88, 24.2),  # Sen hangisini seçerdin?
]

ALT_Y, ALT = 1330, 64
B, BL = "InterDisplay-Bold.otf", "InterDisplay-Light.otf"
YAZILAR = [
    # (bas, son, metin, y, boyut, yazı tipi, harf aralığı)
    (0.15, 2.45, "Bu topu... bir insan *değil.*", 1500, 78, B, 0),
    (2.45, 4.1, "Bir *makine* yaptı.", 1500, 96, B, 0),
    (4.15, 4.8, "GECE  03:12", 960, 70, BL, 14),
    (5.0, 7.5, "Herkes uyurken... o *çalışıyor.*", ALT_Y, ALT, B, 0),
    (7.8, 10.6, "Saç teli inceliğinde... *katman katman.*", ALT_Y, ALT, B, 0),
    (11.0, 13.6, "Bir gecede... *onlarca* parça.", ALT_Y, ALT, B, 0),
    (13.9, 16.6, "Tek tek ayıklanıyor... ve *birleşiyor.*", ALT_Y, ALT, B, 0),
    (17.3, 21.0, "Ve sonunda... avucunda dönen küçük bir *gezegen.*", ALT_Y, ALT, B, 0),
    (21.5, 23.8, "Üç renk. Üç *karakter.*", 560, ALT, B, 0),
    (24.2, 26.7, "Sen *hangisini* seçerdin?", 560, 78, B, 0),
    # kapanış kartı
    (27.1, 31.0, "1, 2 yoksa *3* mü?", 760, 96, "InterDisplay-Black.otf", 0),
    (27.6, 31.0, "Yorumlara yaz", 900, 60, B, 0),
    (28.3, 31.0, "Bunu kime atardın? *Etiketle.*", 1160, 52, "InterDisplay-Medium.otf", 0),
]

# Üç topun ekrandaki konumu (uc_top.jpg, kadraj a'dan hesaplanır: ölçek 1080/1450)
NUMARA_SON = 26.8
NUMARALAR = [  # (bas, x, y, n)
    (21.55, 158, 790, 1),
    (22.15, 521, 760, 2),
    (22.75, 892, 790, 3),
]

SESLER = [
    # drone: gece boyunca koyu, büyük anda aydınlanır
    ("drone", 0.0, 4.4, [55.0, 82.4, 110.0], 0.55, 0.3),
    ("drone", 4.6, 17.0, [49.0, 73.4, 98.0, 146.8], 0.6, 0.15),
    ("drone", 16.8, 27.2, [65.4, 98.0, 130.8, 164.8, 196.0], 0.6, 0.8),
    ("drone", 26.6, 31.0, [55.0, 82.4, 110.0, 164.8], 0.5, 0.5),
    ("boom", 0.05, 0.9),
    ("whoosh", 4.1, 0.5, 0.5),
    ("tik", 4.2, 0.5), ("tik", 4.7, 0.45), ("tik", 5.2, 0.3), ("tik", 5.7, 0.2), ("tik", 6.2, 0.12),
    ("boom", 4.8, 0.5),
    ("motor", 5.2, 16.6, 0.18),
    ("nota", 7.6, 220.0, 0.25), ("nota", 9.2, 261.6, 0.25), ("nota", 10.8, 293.7, 0.3),
    ("whoosh", 10.8, 0.4, 0.4),
    ("nota", 13.8, 329.6, 0.3), ("nota", 15.2, 392.0, 0.3),
    ("riser", 14.6, 2.2, 0.6),
    ("boom", 16.8, 1.0),
    ("nota", 16.8, 523.3, 0.35), ("nota", 17.3, 659.3, 0.25), ("nota", 17.8, 784.0, 0.22),
    ("whoosh", 21.2, 0.45, 0.45),
    ("pop", 21.55, 660.0, 0.5), ("pop", 22.15, 880.0, 0.5), ("pop", 22.75, 1100.0, 0.5),
    ("nota", 24.2, 440.0, 0.25),
    ("boom", 26.8, 0.7),
    ("nota", 27.1, 523.3, 0.3), ("nota", 27.6, 659.3, 0.25), ("nota", 28.3, 784.0, 0.25),
]
