#!/usr/bin/env python3
"""Hikâye kitabı çizimlerini canlandıran küçük kukla motoru.

Bir çizimdeki karakterler dikdörtgenle verilir; GrabCut ile kesilir, arkaları
doldurulur (inpaint). Her karede karakterler zıplatılır, sallanır, konuşurken
hafifçe sekerek "canlı" görünür. Kamera: çizim koordinatında (merkez x, y, zoom).
"""
import math
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw

W, H = 1080, 1920


def yumusak(u):
    u = min(max(u, 0.0), 1.0)
    return u * u * (3 - 2 * u)


class Sahne:
    def __init__(self, yol, karakterler, onbellek, sira=None):
        """karakterler: {ad: (x0, y0, x1, y1)}  — çizim pikseli. sira: üstten alta çizim sırası (sondaki en önde)."""
        self.yol = Path(yol)
        self.art = Image.open(yol).convert("RGB")
        self.kar = karakterler
        self.sira = sira or list(karakterler)
        onbellek = Path(onbellek)
        onbellek.mkdir(parents=True, exist_ok=True)
        bgr = cv2.cvtColor(np.asarray(self.art), cv2.COLOR_RGB2BGR)
        self.parca = {}
        birlesik = np.zeros(bgr.shape[:2], np.uint8)
        for ad, (x0, y0, x1, y1) in karakterler.items():
            mf = onbellek / f"{self.yol.stem}_{ad}.png"
            if mf.exists():
                m = np.asarray(Image.open(mf))
            else:
                m = self._kes(bgr, (x0, y0, x1, y1))
                Image.fromarray(m).save(mf)
            birlesik = np.maximum(birlesik, m)
            ys, xs = np.where(m > 10)
            kx0, ky0, kx1, ky1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
            rgba = np.dstack([np.asarray(self.art)[ky0:ky1, kx0:kx1], m[ky0:ky1, kx0:kx1]])
            self.parca[ad] = (Image.fromarray(rgba, "RGBA"), kx0, ky0, kx1, ky1)
        pf = onbellek / f"{self.yol.stem}_plaka.png"
        if pf.exists():
            self.plaka = Image.open(pf).convert("RGB")
        else:
            delik = cv2.dilate((birlesik > 10).astype(np.uint8) * 255, np.ones((19, 19), np.uint8))
            dolu = cv2.inpaint(bgr, delik, 9, cv2.INPAINT_TELEA)
            self.plaka = Image.fromarray(cv2.cvtColor(dolu, cv2.COLOR_BGR2RGB))
            self.plaka.save(pf)
        self.zemin = tuple(int(v) for v in np.median(np.asarray(self.art)[:20, :20].reshape(-1, 3), axis=0))

    @staticmethod
    def _kes(bgr, kutu):
        x0, y0, x1, y1 = kutu
        mask = np.zeros(bgr.shape[:2], np.uint8)
        bg, fg = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
        cv2.grabCut(bgr, mask, (x0, y0, x1 - x0, y1 - y0), bg, fg, 6, cv2.GC_INIT_WITH_RECT)
        m = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
        n, lab, st, _ = cv2.connectedComponentsWithStats(m)
        if n > 1:
            m = np.where(lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]), 255, 0).astype(np.uint8)
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11)))
        # içteki delikleri doldur
        ici = m.copy()
        h, w = m.shape
        ff = np.zeros((h + 2, w + 2), np.uint8)
        cv2.floodFill(ici, ff, (0, 0), 255)
        m = m | cv2.bitwise_not(ici)
        return cv2.GaussianBlur(m, (3, 3), 0)

    def kare(self, hareket, ekstra=None, yuzler=None):
        """hareket: {ad: (dx, dy, olcek_x, olcek_y, aci)} — pivot karakterin alt ortası.
        ekstra: fonksiyon(img) — karakterlerden sonra çizim alanına çizer (kutu vb.)."""
        img = self.plaka.copy()
        for ad in self.sira:
            p, x0, y0, x1, y1 = self.parca[ad]
            if yuzler and ad in yuzler:
                p = yuz_ciz(p, x0, y0, yuzler[ad], self.art)
            dx, dy, sx, sy, aci = hareket.get(ad, (0, 0, 1, 1, 0))
            if (dx, dy, sx, sy, aci) == (0, 0, 1, 1, 0):
                img.paste(p, (x0, y0), p)
                continue
            w, h = p.size
            nw, nh = max(1, round(w * sx)), max(1, round(h * sy))
            q = p.resize((nw, nh), Image.BICUBIC) if (nw, nh) != (w, h) else p
            if abs(aci) > 0.05:
                pad = int(0.15 * max(nw, nh))
                buyuk = Image.new("RGBA", (nw + 2 * pad, nh + 2 * pad), (0, 0, 0, 0))
                buyuk.paste(q, (pad, pad))
                q = buyuk.rotate(aci, Image.BICUBIC, center=(pad + nw / 2, pad + nh))
                ox, oy = -pad, -pad
            else:
                ox = oy = 0
            px = x0 + w / 2 - nw / 2 + dx + ox
            py = y1 - nh + dy + oy
            img.paste(q, (round(px), round(py)), q)
        if ekstra:
            ekstra(img)
        return img


def kamera(art_img, cx, cy, zoom, zemin=(255, 255, 255)):
    """Çizimi 1080x1920 sayfaya yerleştirir: (cx, cy) ekran ortasına, zoom = ekran pikseli / çizim pikseli."""
    a = 1.0 / zoom
    return art_img.transform((W, H), Image.AFFINE, (a, 0, cx - (W / 2) * a, 0, a, cy - (H / 2) * a),
                             Image.BICUBIC, fillcolor=zemin)


def kamera_yolu(anahtarlar, t):
    """anahtarlar: [(t, cx, cy, zoom)] — yumuşak geçiş (zoom logaritmik)."""
    if t <= anahtarlar[0][0]:
        return anahtarlar[0][1:]
    for (t0, *a), (t1, *b) in zip(anahtarlar, anahtarlar[1:]):
        if t0 <= t <= t1:
            k = yumusak((t - t0) / max(1e-6, t1 - t0))
            return (a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] * (b[2] / a[2]) ** k)
    return anahtarlar[-1][1:]


# ---------------------------------------------------------------- hareket kalıpları
def nefes(t, faz=0.0):
    s = 0.006 * math.sin(2 * math.pi * 0.45 * t + faz)
    return (0, 0, 1 - s * 0.5, 1 + s, 0)


def konus(t, faz=0.0, guc=1.0):
    b = abs(math.sin(2 * math.pi * 2.4 * t + faz))
    return (0, -7 * guc * b, 1 + 0.01 * guc * b, 1 + 0.018 * guc * b, 1.6 * guc * math.sin(2 * math.pi * 1.2 * t + faz))


def zipla(t, faz=0.0, yuk=26, hiz=2.1):
    u = (t * hiz + faz / (2 * math.pi)) % 1.0
    h = math.sin(math.pi * u)
    ezil = max(0.0, 0.12 - u) * 0.6 + max(0.0, u - 0.88) * 0.6  # yere değince hafif basılma
    return (0, -yuk * h, 1 + ezil, 1 - ezil, 2.5 * math.sin(2 * math.pi * hiz * 0.5 * t + faz))


def salla(t, faz=0.0, aci=2.5, hiz=0.9):
    return (0, 0, 1, 1, aci * math.sin(2 * math.pi * hiz * t + faz))


def topla(*hareketler):
    dx = sum(h[0] for h in hareketler)
    dy = sum(h[1] for h in hareketler)
    sx = math.prod(h[2] for h in hareketler)
    sy = math.prod(h[3] for h in hareketler)
    a = sum(h[4] for h in hareketler)
    return (dx, dy, sx, sy, a)


# ---------------------------------------------------------------- yüz: ağız oynatma + göz kırpma
_TEN = {}


def ten_rengi(art, x, y, r):
    """(x, y) çevresindeki halkadan ten rengini örnekler (koyu çizgileri atar)."""
    anahtar = (id(art), round(x), round(y), round(r))
    if anahtar not in _TEN:
        a = np.asarray(art).astype(np.int32)
        r2 = int(r + 6)
        x0, y0 = max(0, int(x - r2)), max(0, int(y - r2))
        bolge = a[y0:int(y + r2) + 1, x0:int(x + r2) + 1]
        yy, xx = np.mgrid[y0:y0 + bolge.shape[0], x0:x0 + bolge.shape[1]]
        dist = np.hypot(xx - x, yy - y)
        parlak = bolge.sum(axis=2)
        sec = (dist >= r + 1) & (dist <= r2) & (parlak > 330)
        pix = bolge[sec] if sec.sum() > 8 else bolge.reshape(-1, 3)
        _TEN[anahtar] = tuple(int(v) for v in np.median(pix, axis=0)) + (255,)
    return _TEN[anahtar]


def yuz_ciz(p, ox, oy, yuz, art):
    """Kesilmiş karakterin üstüne göz kırpma ve açılıp kapanan ağız çizer.
    yuz: dict(gozler=[(x, y, rx, ry)], agiz=(cx, cy, w, h), kirp=bool, acik=0..1) — çizim koordinatı."""
    kirp = yuz.get("kirp") and yuz.get("gozler")
    acik = yuz.get("acik", 0.0) if "agiz" in yuz else 0.0
    if not kirp and acik < 0.08:
        return p
    q = p.copy()
    d = ImageDraw.Draw(q)
    if kirp:
        for (x, y, rx, ry) in yuz["gozler"]:
            ten = ten_rengi(art, x, y, max(rx, ry) + 2)
            X, Y = x - ox, y - oy
            pd = min(6, 2 + max(rx, ry) // 5)
            d.ellipse((X - rx - pd, Y - ry - pd, X + rx + pd, Y + ry + pd), fill=ten)
            k = max(2, round(max(rx, ry) / 4))
            d.arc((X - rx - 1, Y - ry * 0.7, X + rx + 1, Y + ry * 0.7), 15, 165, fill=(50, 28, 22, 255), width=k)
    if acik >= 0.08:
        cx, cy, w, h = yuz["agiz"]
        X, Y = cx - ox, cy - oy
        ten = ten_rengi(art, cx, cy, w / 2 + 2)
        d.ellipse((X - w / 2 - 3, Y - h / 2 - 3, X + w / 2 + 3, Y + h / 2 + 3), fill=ten)
        mw = w * (0.72 + 0.2 * acik)
        mh = max(h, 0.55 * w) * (0.3 + 0.75 * acik)
        ust = Y - mh * 0.4
        alt = ust + mh
        kal = max(2, round(w / 22))
        d.chord((X - mw / 2, ust - mh, X + mw / 2, alt), 0, 180, fill=(105, 32, 38, 255))
        # dil
        d.ellipse((X - mw * 0.28, alt - mh * 0.42, X + mw * 0.28, alt - mh * 0.04), fill=(232, 120, 125, 255))
        # üst dişler
        d.chord((X - mw / 2 + kal, ust - mh * 0.22, X + mw / 2 - kal, ust + mh * 0.22), 0, 180,
                fill=(255, 255, 255, 255))
        d.arc((X - mw / 2, ust - mh, X + mw / 2, alt), 0, 180, fill=(55, 25, 20, 255), width=kal)
        d.line((X - mw / 2, ust, X + mw / 2, ust), fill=(55, 25, 20, 255), width=kal)
    return q


def agiz_esnet(img, cx, cy, w, h, s):
    """Çizilmiş (açık) ağzı dikeyde esnetir/büzer: s<1 kapanır, s>1 daha çok açılır.
    Üst dudak (cy - 0.35h) sabit kalır; etki elips içinde yumuşakça sıfıra iner. img: PIL RGB/RGBA."""
    if abs(s - 1) < 0.02:
        return img
    ax, ay = w * 0.78, h * 1.25
    ya = cy - h * 0.35
    x0, y0 = int(max(0, cx - ax)), int(max(0, cy - ay))
    x1, y1 = int(min(img.width, cx + ax)), int(min(img.height, cy + ay * 1.15))
    a = np.asarray(img)
    parca = a[y0:y1, x0:x1]
    yy, xx = np.mgrid[y0:y1, x0:x1].astype(np.float32)
    r2 = ((xx - cx) / ax) ** 2 + ((yy - cy) / ay) ** 2
    agr = np.clip(1 - r2, 0, 1) ** 2
    s_e = 1 + (s - 1) * agr
    ys = ya + (yy - ya) / s_e
    harita_x = (xx - x0).astype(np.float32)
    harita_y = (ys - y0).astype(np.float32)
    yeni = cv2.remap(np.ascontiguousarray(parca), harita_x, harita_y, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    b = a.copy()
    b[y0:y1, x0:x1] = yeni
    return Image.fromarray(b, img.mode)
