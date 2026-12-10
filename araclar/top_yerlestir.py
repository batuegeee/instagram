#!/usr/bin/env python3
"""Kesilmiş gerçek topları (top_kes.py çıktısı) bir arka planın üstüne, aralarındaki
konumu bozmadan yerleştirir ve yumuşak temas gölgesi ekler. Top pikselleri boyanmaz.
Kullanım: top_yerlestir.py arka_plan.png kesit_klasoru cikti.png [olcek] [taban_y]"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

arka, kesit, cikti = sys.argv[1], Path(sys.argv[2]), sys.argv[3]
olcek = float(sys.argv[4]) if len(sys.argv) > 4 else 0.82
taban_y = int(sys.argv[5]) if len(sys.argv) > 5 else 1820
W = 1450
bg = Image.open(arka).convert("RGB")
bg = bg.resize((W, round(bg.height * W / bg.width)), Image.LANCZOS)

toplar = []
for p in sorted(kesit.glob("top*.png")):
    x0, y0 = map(int, (kesit / f"{p.stem}.txt").read_text().split())
    im = Image.open(p).convert("RGBA")
    # kenardaki halı artığını at: yatay genişlikten çember sınırı çıkar, altını kırp
    arr = np.array(im)
    a = arr[..., 3]
    xs = np.where(a.max(0) > 128)[0]
    r = (xs.max() - xs.min()) / 2
    cx = (xs.min() + xs.max()) / 2
    ust = np.where(a.max(1) > 128)[0].min()
    cy = ust + r
    yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]
    d = np.hypot(xx - cx, yy - cy)
    arr[..., 3] = (a * np.clip((r + 3 - d) / 4, 0, 1)).astype(np.uint8)
    im = Image.fromarray(arr)
    ys = np.where(arr[..., 3].max(1) > 128)[0]
    toplar.append((p.stem, im, x0, y0, ys.max()))
# orijinal düzende kapladığı alan → ortala
sol = min(t[2] for t in toplar)
sag = max(t[2] + t[1].width for t in toplar)
dx = (W - (sag - sol) * olcek) / 2 - sol * olcek
alt_ort = np.mean([t[3] + t[4] for t in toplar])
dy = taban_y - alt_ort * olcek

golge = Image.new("L", bg.size, 0)
g = ImageDraw.Draw(golge)
yerler = []
for ad, im, x0, y0, alt in toplar:
    w, h = round(im.width * olcek), round(im.height * olcek)
    x, y = round(x0 * olcek + dx), round(y0 * olcek + dy)
    a = np.array(im)[..., 3]
    xs = np.where(a.max(0) > 128)[0]
    cx = x + (xs.min() + xs.max()) / 2 * olcek
    rx = (xs.max() - xs.min()) / 2 * olcek
    by = y + alt * olcek
    # ışık sol üstten: gölge sağ-alta uzanır
    g.ellipse([cx - rx * 0.85, by - rx * 0.30, cx + rx * 1.45, by + rx * 0.32], fill=150)
    g.ellipse([cx - rx * 0.7, by - rx * 0.18, cx + rx * 0.9, by + rx * 0.14], fill=255)
    yerler.append((ad, im.resize((w, h), Image.LANCZOS), x, y, cx, by - rx))
golge = golge.filter(ImageFilter.GaussianBlur(14))
koyu = Image.new("RGB", bg.size, (12, 30, 34))
bg = Image.composite(koyu, bg, golge.point(lambda v: int(v * 0.9)))
for ad, im, x, y, cx, cy in yerler:
    bg.paste(im, (x, y), im)
    print(ad, "merkez", round(cx), round(cy))
bg.save(cikti, quality=95)
print("boyut", bg.size)
