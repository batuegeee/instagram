#!/usr/bin/env python3
"""Çizimdeki küçük yazı etiketlerinin üstünü zemin rengiyle boyayıp yeni yazı yazar.
Etiket: (merkez x, merkez y, uzunluk, kalınlık, açı°, yazı, yazı rengi)  açı: metnin okunma yönü, +x'ten saat yönü tersine."""
import math

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

FONT = "/home/user/instagram/araclar/cizgi/varliklar/font/Baloo2-ExtraBold.ttf"


def _dikdortgen(cx, cy, L, T, aci):
    a = math.radians(aci)
    ux, uy = math.cos(a), -math.sin(a)          # metin yönü (görüntü koordinatı)
    vx, vy = -uy, ux                              # dik yön
    return [(cx + sx * ux * L / 2 + sy * vx * T / 2, cy + sx * uy * L / 2 + sy * vy * T / 2)
            for sx, sy in [(-1, -1), (1, -1), (1, 1), (-1, 1)]]


def degistir(img, cx, cy, L, T, aci, metin, renk, zemin=None, boyut=None):
    img = img.convert("RGB")
    poli = _dikdortgen(cx, cy, L, T, aci)
    m = Image.new("L", img.size, 0)
    ImageDraw.Draw(m).polygon(poli, fill=255)
    if zemin is None:  # kenar halkasından medyan renk
        dis = Image.new("L", img.size, 0)
        ImageDraw.Draw(dis).polygon(_dikdortgen(cx, cy, L + 8, T + 6, aci), fill=255)
        halka = (np.array(dis) > 0) & (np.array(m) == 0)
        zemin = tuple(int(v) for v in np.median(np.array(img)[halka], axis=0))
    img.paste(zemin, mask=m.filter(ImageFilter.GaussianBlur(1.2)))
    # yazı: yatay çiz, döndür, yerleştir
    boyut = boyut or int(T * 1.05)
    f = ImageFont.truetype(FONT, boyut * 4)
    w = int(ImageDraw.Draw(Image.new("L", (1, 1))).textlength(metin, font=f))
    katman = Image.new("L", (w + 40, boyut * 6), 0)
    ImageDraw.Draw(katman).text((20, boyut * 3), metin, font=f, fill=255, anchor="lm")
    katman = katman.crop(katman.getbbox())
    o = min((L * 0.92 * 4) / katman.width, (T * 0.95 * 4) / katman.height)
    katman = katman.resize((max(1, int(katman.width * o / 4)), max(1, int(katman.height * o / 4))), Image.LANCZOS)
    katman = katman.rotate(aci, expand=True, resample=Image.BICUBIC)
    img.paste(renk, (int(cx - katman.width / 2), int(cy - katman.height / 2)), katman)
    return img
