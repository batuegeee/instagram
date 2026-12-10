#!/usr/bin/env python3
"""Fotoğraftaki topları GrabCut ile piksel piksel keser (RGBA PNG). Kullanım: top_kes.py foto.jpg cikti_klasoru"""
import sys
from pathlib import Path

import cv2
import numpy as np

foto, cikti = sys.argv[1], Path(sys.argv[2])
cikti.mkdir(exist_ok=True)
img = cv2.imread(foto)
TOPLAR = {"top1_turuncu": (208, 1448, 200), "top2_pembe": (700, 1408, 190), "top3_yesil": (1200, 1460, 205)}
onizleme = np.full_like(img, 255)
for ad, (cx, cy, r) in TOPLAR.items():
    x0, y0 = max(cx - r - 40, 0), max(cy - r - 40, 0)
    x1, y1 = min(cx + r + 40, img.shape[1]), min(cy + r + 40, img.shape[0])
    parca = img[y0:y1, x0:x1].copy()
    mask = np.full(parca.shape[:2], cv2.GC_BGD, np.uint8)
    yy, xx = np.mgrid[0:parca.shape[0], 0:parca.shape[1]]
    d = np.hypot(xx - (cx - x0), yy - (cy - y0))
    mask[d < r * 1.12] = cv2.GC_PR_BGD
    mask[d < r * 0.98] = cv2.GC_PR_FGD
    mask[d < r * 0.7] = cv2.GC_FGD
    bg, fg = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    cv2.grabCut(parca, mask, None, bg, fg, 8, cv2.GC_INIT_WITH_MASK)
    m = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    # en büyük bileşen + delik doldur + yumuşak kenar
    n, lab, st, _ = cv2.connectedComponentsWithStats(m)
    m = np.where(lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]), 255, 0).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
    m = cv2.GaussianBlur(m, (5, 5), 0)
    rgba = cv2.cvtColor(parca, cv2.COLOR_BGR2BGRA)
    rgba[..., 3] = m
    cv2.imwrite(str(cikti / f"{ad}.png"), rgba)
    a = m[..., None] / 255.0
    onizleme[y0:y1, x0:x1] = (parca * a + onizleme[y0:y1, x0:x1] * (1 - a)).astype(np.uint8)
    (cikti / f"{ad}.txt").write_text(f"{x0} {y0}\n")
    print(ad, x0, y0, parca.shape)
cv2.imwrite(str(cikti / "onizleme.jpg"), cv2.resize(onizleme[1150:1750], None, fx=0.5, fy=0.5))
