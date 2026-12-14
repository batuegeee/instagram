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
from PIL import Image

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

    def kare(self, hareket, ekstra=None):
        """hareket: {ad: (dx, dy, olcek_x, olcek_y, aci)} — pivot karakterin alt ortası.
        ekstra: fonksiyon(img) — karakterlerden sonra çizim alanına çizer (kutu vb.)."""
        img = self.plaka.copy()
        for ad in self.sira:
            p, x0, y0, x1, y1 = self.parca[ad]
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
