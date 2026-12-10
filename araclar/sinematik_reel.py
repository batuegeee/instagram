#!/usr/bin/env python3
"""
Fotoğraflardan sinematik Reels (1080x1920, 30fps) kurgulayan araç.
Ken Burns kamera, renk ayarı, gren, vinyet, sinema bantları, altyazı,
kod ile sentezlenmiş ses tasarımı (drone, vuruş, whoosh, riser) + dış ses.

Kullanım:
    python3 araclar/sinematik_reel.py bolumler/019-gece-uretimi
Klasörde `kurgu.py` (PLANLAR, SESLER, YAZILAR, KARTLAR, SURE) ve `foto/` beklenir.
"""
import importlib.util
import math
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H, FPS, SR = 1080, 1920, 30, 48000
FONT_DIR = "/usr/share/fonts/opentype/inter/"
VURGU = (184, 243, 90)  # neon yeşil (topların rengi)


def font(ad, boyut):
    return ImageFont.truetype(ad if "/" in ad else FONT_DIR + ad, boyut)


# ---------------------------------------------------------------- renk ayarı
def grade(im: Image.Image, tur: str) -> Image.Image:
    a = np.asarray(im).astype(np.float32) / 255.0
    lum = a @ np.array([0.299, 0.587, 0.114], np.float32)
    lum = lum[..., None]
    if tur == "yok":
        return im
    if tur == "canli":  # AI görselleri: hafif kontrast + doygunluk
        a = lum + (a - lum) * 1.08
        a = 0.5 + (a - 0.5) * 1.05
        return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
    if tur == "gece":
        a = lum + (a - lum) * 0.55
        a = a * 0.62
        a = a * np.array([0.78, 0.92, 1.18], np.float32) + np.array([0.0, 0.01, 0.04], np.float32)
        a = np.clip(a, 0, 1) ** 1.15
    elif tur == "sicak":
        a = lum + (a - lum) * 1.18
        a = a * np.array([1.07, 1.0, 0.9], np.float32)
        a = 0.5 + (a - 0.5) * 1.12
    else:  # sinema: teal-orange, kontrast
        a = lum + (a - lum) * 1.1
        gol = np.clip(1 - lum * 1.6, 0, 1)
        isik = np.clip(lum * 1.6 - 0.6, 0, 1)
        a = a + gol * np.array([-0.03, 0.01, 0.04], np.float32) + isik * np.array([0.04, 0.015, -0.03], np.float32)
        a = 0.5 + (a - 0.5) * 1.1
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))


def vinyet():
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.sqrt(((x - W / 2) / (W * 0.62)) ** 2 + ((y - H / 2) / (H * 0.6)) ** 2)
    return np.clip(1 - np.clip(d - 0.55, 0, 1) * 0.85, 0.2, 1)[..., None]


def yumusak(t):
    t = min(max(t, 0.0), 1.0)
    return t * t * (3 - 2 * t)


# ---------------------------------------------------------------- görüntü
class Kaynak:
    def __init__(self, yol):
        self.ham = Image.open(yol).convert("RGB")
        self.cache = {}

    def al(self, tur):
        if tur not in self.cache:
            self.cache[tur] = grade(self.ham, tur)
        return self.cache[tur]


class VideoKaynak:
    """Kareleri klasörden (001.jpg...) tembel yükler; kaynak fps ile ağır çekim / tersten oynatır."""
    def __init__(self, klasor, fps):
        self.dosyalar = sorted(Path(klasor).glob("*.jpg"))
        self.fps = fps
        self.cache = {}

    def kare(self, i, tur):
        i = min(max(i, 0), len(self.dosyalar) - 1)
        if (i, tur) not in self.cache:
            if len(self.cache) > 12:
                self.cache.pop(next(iter(self.cache)))
            self.cache[(i, tur)] = grade(Image.open(self.dosyalar[i]).convert("RGB"), tur)
        return self.cache[(i, tur)]

    def al_t(self, plan, t):
        yer = plan.get("v_bas", 0.0) * self.fps + (t - plan["bas"]) * self.fps * plan.get("hiz", 1.0)
        if plan.get("ters"):
            yer = len(self.dosyalar) - 1 - yer
        i = int(math.floor(yer))
        k = yer - i
        a = self.kare(i, plan["tur"])
        if k < 0.02:
            return a
        return Image.blend(a, self.kare(i + 1, plan["tur"]), k)


def dondur(src: Image.Image, merkez, r, aci):
    """Topu kendi ekseninde (kameraya bakan eksen) döndürür."""
    cx, cy = merkez
    kutu = (int(cx - r), int(cy - r), int(cx + r), int(cy + r))
    parca = src.crop(kutu).rotate(aci, Image.BICUBIC, center=(r, r))
    maske = Image.new("L", parca.size, 0)
    ImageDraw.Draw(maske).ellipse((14, 14, 2 * r - 14, 2 * r - 14), fill=255)
    maske = maske.filter(ImageFilter.GaussianBlur(9))
    kopya = src.copy()
    kopya.paste(parca, kutu[:2], maske)
    return kopya


def plan_kare(plan, kaynaklar, t):
    """plan: dict(foto, tur, bas, son, a=(cx,cy,w), b=(cx,cy,w), don=(cx,cy,r,derece/sn))"""
    if "video" in plan:
        src = kaynaklar[plan["video"]].al_t(plan, t)
    else:
        src = kaynaklar[plan["foto"]].al(plan["tur"])
    u = (t - plan["bas"]) / (plan["son"] - plan["bas"])
    e = plan.get("egri", "yumusak")
    k = yumusak(u) if e == "yumusak" else min(max(u, 0), 1)
    a, b = plan["a"], plan["b"]
    cx = a[0] + (b[0] - a[0]) * k
    cy = a[1] + (b[1] - a[1]) * k
    w = a[2] * (b[2] / a[2]) ** k
    h = w * H / W
    if "don" in plan:
        dx, dy, r, hiz = plan["don"]
        src = dondur(src, (dx, dy), r, -hiz * (t - plan["bas"]))
    if plan.get("bulanik"):
        src = src.filter(ImageFilter.GaussianBlur(plan["bulanik"]))
    kutu = (cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2)
    return src.transform((W, H), Image.EXTENT, kutu, Image.BICUBIC)


# ---------------------------------------------------------------- yazı
def parcala(metin):
    """'*vurgu*' işaretli metni [(kelime, vurgulu)] listesine çevirir."""
    out, vur = [], False
    for p in metin.split("*"):
        for k in p.split():
            out.append((k, vur))
        vur = not vur
    return out


def yazi_ciz(img, metin, y, boyut, t_ic, t_dis, kalinlik="InterDisplay-Bold.otf",
             renk=(255, 255, 255), max_g=920, aralik=0, vurgu=None):
    """t_ic: belirme ilerlemesi (0-1), t_dis: kaybolma (0-1). Ortalanmış, satır kaydırmalı."""
    alfa = yumusak(t_ic) * (1 - yumusak(t_dis))
    if alfa <= 0:
        return
    f = font(kalinlik, boyut)
    kelimeler = parcala(metin)
    bos = f.getlength(" ") + aralik
    satirlar, sat, gen = [], [], 0
    for k, v in kelimeler:
        g = f.getlength(k) + aralik * len(k)
        if sat and gen + bos + g > max_g:
            satirlar.append((sat, gen))
            sat, gen = [], 0
        gen += (bos if sat else 0) + g
        sat.append((k, v, g))
    if sat:
        satirlar.append((sat, gen))
    katman = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(katman)
    golge = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(golge)
    yuk = boyut * 1.22
    y0 = y - len(satirlar) * yuk / 2 + (1 - yumusak(t_ic)) * 18
    for i, (sat, gen) in enumerate(satirlar):
        x = (W - gen) / 2
        yy = y0 + i * yuk
        for k, v, g in sat:
            c = (vurgu or VURGU) if v else renk
            if aralik:
                xx = x
                for ch in k:
                    gd.text((xx + 3, yy + 4), ch, font=f, fill=(0, 0, 0, 200))
                    d.text((xx, yy), ch, font=f, fill=c + (255,))
                    xx += f.getlength(ch) + aralik
            else:
                gd.text((x + 3, yy + 5), k, font=f, fill=(0, 0, 0, 255), stroke_width=boyut // 8, stroke_fill=(0, 0, 0, 255))
                d.text((x, yy), k, font=f, fill=c + (255,), stroke_width=max(2, boyut // 22), stroke_fill=(0, 0, 0, 230))
            x += g + bos
    golge = golge.filter(ImageFilter.GaussianBlur(7))
    birlesik = Image.alpha_composite(golge, katman)
    if alfa < 1:
        birlesik.putalpha(birlesik.getchannel("A").point(lambda p: int(p * alfa)))
    img.alpha_composite(birlesik)


def numara_ciz(img, x, y, n, ilerleme):
    if ilerleme <= 0:
        return
    s = 1 + 0.35 * math.sin(min(ilerleme, 1) * math.pi) if ilerleme < 1 else 1
    r = int(62 * s * min(1, ilerleme * 3))
    if r <= 0:
        return
    k = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(k)
    d.ellipse((x - r - 4, y - r - 4, x + r + 4, y + r + 4), fill=(0, 0, 0, 90))
    d.ellipse((x - r, y - r, x + r, y + r), fill=(255, 255, 255, 235), outline=VURGU + (255,), width=6)
    f = font("InterDisplay-Black.otf", int(r * 1.25))
    d.text((x, y + 2), str(n), font=f, fill=(15, 15, 15, 255), anchor="mm")
    img.alpha_composite(k)


# ---------------------------------------------------------------- ses
def ses_tasarimi(sure, olaylar, seed=7):
    rng = np.random.default_rng(seed)
    n = int(sure * SR)
    t = np.arange(n) / SR
    mix = np.zeros(n, np.float32)

    def ekle(sinyal, bas):
        i = int(bas * SR)
        j = min(n, i + len(sinyal))
        if i < n:
            mix[i:j] += sinyal[: j - i]

    def gurultu(sn):
        return rng.standard_normal(int(sn * SR)).astype(np.float32)

    def alcak(x, kesim):
        a = math.exp(-2 * math.pi * kesim / SR)
        y = np.empty_like(x)
        p = 0.0
        for i in range(len(x)):
            p = (1 - a) * x[i] + a * p
            y[i] = p
        return y

    def alcak_hizli(x, kesim):
        # FFT ile alçak geçiren (uzun sinyaller için)
        X = np.fft.rfft(x)
        f = np.fft.rfftfreq(len(x), 1 / SR)
        X *= 1 / (1 + (f / kesim) ** 4)
        return np.fft.irfft(X, len(x)).astype(np.float32)

    def bant(x, lo, hi):
        X = np.fft.rfft(x)
        f = np.fft.rfftfreq(len(x), 1 / SR)
        X *= (f > lo) & (f < hi)
        return np.fft.irfft(X, len(x)).astype(np.float32)

    for ol in olaylar:
        tur, bas = ol[0], ol[1]
        if tur == "drone":  # (drone, bas, son, frekanslar, ses, parlaklık)
            son, frek, vol, parlak = ol[2], ol[3], ol[4], ol[5]
            m = int((son - bas) * SR)
            tt = np.arange(m) / SR
            s = np.zeros(m, np.float32)
            for i, f0 in enumerate(frek):
                lfo = 1 + 0.004 * np.sin(2 * np.pi * (0.13 + i * 0.05) * tt)
                ph = 2 * np.pi * f0 * np.cumsum(lfo) / SR
                s += np.sin(ph) + parlak * 0.35 * np.sin(2 * ph) + parlak * 0.15 * np.sin(3 * ph)
            s += 0.25 * alcak_hizli(rng.standard_normal(m).astype(np.float32), 300 + parlak * 900)
            env = np.minimum(1, np.minimum(tt / 1.2, (tt[-1] - tt) / 0.8 + 1e-3))
            s = s / max(1e-6, np.abs(s).max()) * vol * np.clip(env, 0, 1)
            ekle(s.astype(np.float32), bas)
        elif tur == "boom":
            vol = ol[2]
            m = int(2.5 * SR)
            tt = np.arange(m) / SR
            f = 42 + 50 * np.exp(-tt * 9)
            s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 1.6)
            s += 0.5 * alcak_hizli(gurultu(2.5), 180) * np.exp(-tt * 6)
            ekle((s / np.abs(s).max() * vol).astype(np.float32), bas)
        elif tur == "whoosh":
            sn, vol = ol[2], ol[3]
            m = int(sn * SR)
            tt = np.linspace(0, 1, m)
            g = bant(gurultu(sn), 400, 6000)
            env = np.sin(np.pi * tt) ** 2 * (0.3 + tt)
            ekle((g / np.abs(g).max() * env * vol).astype(np.float32), bas - sn * 0.7)
        elif tur == "riser":
            sn, vol = ol[2], ol[3]
            m = int(sn * SR)
            tt = np.arange(m) / SR
            f = 180 * (6 ** (tt / sn))
            s = 0.6 * np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.6 * bant(gurultu(sn), 1500, 9000)
            s *= (tt / sn) ** 2.2
            ekle((s / np.abs(s).max() * vol).astype(np.float32), bas)
        elif tur == "tik":
            vol = ol[2]
            m = int(0.05 * SR)
            tt = np.arange(m) / SR
            s = bant(gurultu(0.05), 2000, 9000) * np.exp(-tt * 140)
            ekle((s / np.abs(s).max() * vol).astype(np.float32), bas)
        elif tur == "nota":  # yumuşak piyano benzeri
            f0, vol = ol[2], ol[3]
            m = int(3.0 * SR)
            tt = np.arange(m) / SR
            s = sum(np.sin(2 * np.pi * f0 * h * tt) * np.exp(-tt * (1.2 + h * 0.9)) / h for h in (1, 2, 3, 4))
            s *= np.minimum(1, tt / 0.004)
            ekle((s / np.abs(s).max() * vol).astype(np.float32), bas)
        elif tur == "pop":
            f0, vol = ol[2], ol[3]
            m = int(0.25 * SR)
            tt = np.arange(m) / SR
            s = np.sin(2 * np.pi * (f0 + 500 * np.exp(-tt * 40)) * tt) * np.exp(-tt * 18)
            ekle((s * vol).astype(np.float32), bas)
        elif tur == "dosya":  # ("dosya", bas, yol, ses, [kaynak_bas], [bitis_fade])
            yol, vol = ol[2], ol[3]
            kb = ol[4] if len(ol) > 4 else 0.0
            ham = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(kb), "-i", str(yol), "-f", "f32le",
                                  "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
            s = np.frombuffer(ham, np.float32).copy()
            s = s / max(1e-6, np.abs(s).max()) * vol
            kalan = n - int(bas * SR)
            s = s[:kalan]
            fd = int((ol[5] if len(ol) > 5 else 1.0) * SR)
            if len(s) > fd:
                s[-fd:] *= np.linspace(1, 0, fd)
            ekle(s, bas)
        elif tur == "motor":  # 3D yazıcı step motor vızıltısı
            son, vol = ol[2], ol[3]
            m = int((son - bas) * SR)
            tt = np.arange(m) / SR
            # rastgele hareket parçaları: farklı hızlarda step frekansı
            f = np.zeros(m, np.float32)
            i = 0
            while i < m:
                L = int(rng.uniform(0.12, 0.5) * SR)
                f[i:i + L] = rng.choice([420, 560, 700, 880, 1040, 0], p=[.2, .2, .2, .15, .15, .1])
                i += L
            f = np.convolve(f, np.ones(400) / 400, mode="same")
            ph = 2 * np.pi * np.cumsum(f) / SR
            s = 0.6 * np.sign(np.sin(ph)) * 0.3 + 0.7 * np.sin(ph) + 0.3 * np.sin(2 * ph)
            s = alcak_hizli(s.astype(np.float32), 2500)
            env = np.minimum(1, np.minimum(tt / 0.6, (tt[-1] - tt) / 0.6))
            ekle((s / np.abs(s).max() * vol * env).astype(np.float32), bas)
    return mix


# ---------------------------------------------------------------- ana
def main():
    klasor = Path(sys.argv[1])
    spec = importlib.util.spec_from_file_location("kurgu", klasor / "kurgu.py")
    K = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(K)
    cikti = klasor / "cikti"
    cikti.mkdir(exist_ok=True)
    sadece = sys.argv[2] if len(sys.argv) > 2 else ""

    # ---- ses
    if sadece not in ("--goruntu", "--kare"):
        global KLASOR
        KLASOR = klasor
        olaylar = [tuple(str(klasor / o[2]) if (o[0] == "dosya" and i == 2) else x for i, x in enumerate(o))
                   for o in K.SESLER]
        efekt = ses_tasarimi(K.SURE, olaylar)
        anlatim = np.zeros(int(K.SURE * SR), np.float32)
        sesler = {}
        for c in K.CUMLELER:
            dosya = c[0] if len(c) == 4 else K.ANLATIM
            if dosya not in sesler:
                ham = subprocess.run(["ffmpeg", "-v", "error", "-i", str(klasor / dosya), "-f", "f32le",
                                      "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
                sesler[dosya] = np.frombuffer(ham, np.float32)
        for c in K.CUMLELER:
            dosya = c[0] if len(c) == 4 else K.ANLATIM
            kb, ks, yer = c[-3:]
            ses = sesler[dosya]
            p = ses[int(kb * SR):int(ks * SR)].copy()
            fade = int(0.03 * SR)
            p[:fade] *= np.linspace(0, 1, fade)
            p[-fade:] *= np.linspace(1, 0, fade)
            i = int(yer * SR)
            anlatim[i:i + len(p)] += p[: len(anlatim) - i]
        anlatim = anlatim / max(1e-6, np.abs(anlatim).max()) * 0.9
        efekt = efekt / max(1e-6, np.abs(efekt).max()) * getattr(K, "EFEKT_SES", 0.8)
        # dış ses konuşurken efektleri biraz kıs (ducking)
        zarf = np.convolve(np.abs(anlatim), np.ones(SR // 10) / (SR // 10), mode="same")
        duck = 1 - getattr(K, "DUCK", 0.45) * np.clip(zarf * 12, 0, 1)
        for ad, karisim in (("ses_anlatimli.wav", efekt * duck + anlatim), ("ses_muzik.wav", efekt)):
            k = np.clip(karisim / max(1e-6, np.abs(karisim).max()) * 0.95, -1, 1)
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1",
                            "-i", "-", str(cikti / ad)], input=k.astype(np.float32).tobytes(), check=True)
        print("ses tamam")
        if sadece == "--ses":
            return

    # ---- görüntü
    kaynaklar = {ad: Kaynak(klasor / "foto" / ad) for ad in {p["foto"] for p in K.PLANLAR if "foto" in p}}
    for ad, (yol, vfps) in getattr(K, "VIDEOLAR", {}).items():
        kaynaklar[ad] = VideoKaynak(klasor / yol, vfps)
    vg = getattr(K, "VINYET", 1.0)
    vin = 1 - (1 - vinyet()) * vg
    rng = np.random.default_rng(3)
    gren_havuz = [rng.normal(0, getattr(K, "GREN", 9), (H // 2, W // 2, 1)).astype(np.float32) for _ in range(8)]
    bant = K.BANT
    kareler = int(K.SURE * FPS)
    tek_kare = sys.argv[3:] if sadece == "--kare" else None
    yazici = None
    if not tek_kare:
        yazici = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                                   "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264",
                                   "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
                                   str(cikti / "goruntu.mp4")], stdin=subprocess.PIPE)
    sira = [int(float(x) * FPS) for x in tek_kare] if tek_kare else range(kareler)
    for fi in sira:
        t = fi / FPS
        plan = next((p for p in K.PLANLAR if p["bas"] <= t < p["son"]), None)
        if plan is None:
            img = Image.new("RGB", (W, H), (0, 0, 0))
        else:
            img = plan_kare(plan, kaynaklar, t)
        a = np.asarray(img).astype(np.float32)
        a *= vin
        g = gren_havuz[fi % 8]
        a += np.repeat(np.repeat(g, 2, 0), 2, 1)
        # geçişler: beyaz flaş / karartma
        for g_tur, g_bas, g_sn in K.GECISLER:
            u = (t - g_bas) / g_sn
            if 0 <= u < 1:
                if g_tur == "flas":
                    a = a + (255 - a) * (1 - u) ** 2
                elif g_tur == "acil":  # karadan açılış
                    a = a * yumusak(u)
                elif g_tur == "kapan":
                    a = a * (1 - yumusak(u))
        if bant:
            a[:bant] = 0
            a[H - bant:] = 0
        img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert("RGBA")
        for y in K.YAZILAR:  # (bas, son, metin, y, boyut, kalinlik, aralik)
            bas, son = y[0], y[1]
            if bas - 0.01 <= t <= son:
                yazi_ciz(img, y[2], y[3], y[4], (t - bas) / 0.3, (t - (son - 0.25)) / 0.25,
                         kalinlik=y[5], aralik=y[6], vurgu=y[7] if len(y) > 7 else None)
        for (bas, x, yy, n) in getattr(K, "NUMARALAR", []):
            if t >= bas and t < K.NUMARA_SON:
                numara_ciz(img, x, yy, n, (t - bas) / 0.35)
        if hasattr(K, "ciz_ek"):
            K.ciz_ek(img, t, sys.modules[__name__])
        rgb = img.convert("RGB")
        if tek_kare:
            rgb.save(cikti / f"kare_{t:05.2f}.png")
        else:
            yazici.stdin.write(rgb.tobytes())
        if fi % 90 == 0:
            print(f"{t:5.1f} sn", flush=True)
    if tek_kare:
        return
    yazici.stdin.close()
    yazici.wait()
    for ses_ad, ad in (("ses_anlatimli.wav", "reel.mp4"), ("ses_muzik.wav", "reel_anlatimsiz.mp4")):
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(cikti / "goruntu.mp4"), "-i", str(cikti / ses_ad),
                        "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                        "-ar", "48000", "-shortest", "-movflags", "+faststart", str(cikti / ad)], check=True)
    print("bitti:", cikti / "reel.mp4")


if __name__ == "__main__":
    main()
