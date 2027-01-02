import numpy as np
from PIL import Image, ImageDraw, ImageFilter

def _ss(u):
    u = np.clip(u, 0, 1)
    return u * u * (3 - 2 * u)

BX0, BY0, BX1, BY1 = 740, 1000, 1070, 1240
_yy, _xx = np.mgrid[BY0:BY1, BX0:BX1].astype(np.float32)
# çene/sakal kayma ağırlığı: 1030'dan sonra artar, sakal altında (1170→1230) söner; yanlarda söner
_wy = _ss((_yy - 1032) / 26) * (1 - _ss((_yy - 1175) / 55))
_wx = _ss((_xx - 770) / 60) * _ss((1040 - _xx) / 60)
_W = _wy * _wx

def baba_konus(img, a):
    if a <= 0.02:
        return img
    d = 15 * a
    arr = np.asarray(img.crop((BX0, BY0, BX1, BY1))).astype(np.float32)
    sy = _yy - d * _W - BY0
    y0 = np.clip(np.floor(sy).astype(int), 0, arr.shape[0] - 2)
    f = np.clip(sy - y0, 0, 1)[..., None]
    xi = (_xx - BX0).astype(int)
    out = arr[y0, xi] * (1 - f) + arr[y0 + 1, xi] * f
    gen = img.copy()
    gen.paste(Image.fromarray(out.astype(np.uint8)), (BX0, BY0))
    # bıyığın altında açılan ağız
    m = Image.new("L", img.size, 0)
    ImageDraw.Draw(m).ellipse((870, 1031, 942, 1036 + d * 1.7), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(2.5))
    gen.paste(Image.new("RGB", img.size, (75, 28, 38)), (0, 0), m)
    # bıyık üstte kalsın
    biyik = img.crop((780, 960, 1030, 1040))
    mb = np.full((80, 250), 255, np.float32)
    mb[-12:, :] = np.linspace(255, 0, 12)[:, None]
    mb[:, :40] *= np.linspace(0, 1, 40)[None, :]
    mb[:, -40:] *= np.linspace(1, 0, 40)[None, :]
    gen.paste(biyik, (780, 960), Image.fromarray(mb.astype(np.uint8)))
    return gen

def sirine_konus(img, a):
    if a <= 0.02:
        return img
    gen = img.copy()
    h = 2 + 9 * a
    m = Image.new("L", img.size, 0)
    ImageDraw.Draw(m).ellipse((384 - 3 * a, 1112 - h / 2, 402 + 3 * a, 1112 + h / 2), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(2.2))
    gen.paste(Image.new("RGB", img.size, (45, 40, 75)), (0, 0), m)
    return gen


# ---------------------------------------------------------------- gövde / kol / ayak hareketi
import math
import cv2

_GW, _GH = 1512, 2016
_gy, _gx = np.mgrid[0:_GH, 0:_GW].astype(np.float32)


def _elips(cx, cy, rx, ry, yay=0.45):
    r = np.sqrt(((_gx - cx) / rx) ** 2 + ((_gy - cy) / ry) ** 2)
    return _ss((1 - r) / yay)


def _bant(x0, x1, y0, y1, yay=50):
    return (_ss((_gx - x0) / yay) * _ss((x1 - _gx) / yay) * _ss((_gy - y0) / yay) * _ss((y1 - _gy) / yay))


# ağırlık haritaları (bir kez)
_W_EL = _elips(232, 1112, 105, 80)                                  # Şirine'nin salladığı el
_W_CICEK = _elips(500, 1160, 120, 90)                               # çiçekli kol
_W_S_GOVDE = _bant(150, 660, 730, 1430) * _ss((1405 - _gy) / 620)   # Şirine: ayakta 0, başta 1
_W_S_AYAK = _elips(352, 1385, 60, 48, 0.5)                          # Şirine sol ayak
_W_B_GOVDE = _bant(560, 1160, 700, 1540) * _ss((1505 - _gy) / 700)
_W_B_DIZ = _bant(560, 1160, 700, 1540) * _ss((1450 - _gy) / 220)    # diz üstü aşağı iner


def _don(dx, dy, px, py, aci, w):
    a = -math.radians(aci) * w
    c, s = np.cos(a), np.sin(a)
    rx, ry = _gx - px, _gy - py
    dx += (c * rx - s * ry) - rx
    dy += (s * rx + c * ry) - ry
    return dx, dy


def hareket(img, t, e_baba, e_sirine, a_baba):
    """e_*: konuşma zarfı 0..1 (replik boyunca), a_baba: anlık ses genliği."""
    dx = np.zeros((_GH, _GW), np.float32)
    dy = np.zeros((_GH, _GW), np.float32)
    # Şirine: el sallama (dirsek çevresinde), hafif sallanma, ayak vuruşu
    el = 14.0 * math.sin(2 * math.pi * 1.7 * t) * (0.25 + 0.75 * e_sirine)
    dx, dy = _don(dx, dy, 300, 1165, el, _W_EL)
    dx, dy = _don(dx, dy, 430, 1185, 3.0 * math.sin(2 * math.pi * 0.9 * t + 1.0), _W_CICEK)
    sal = 1.3 * math.sin(2 * math.pi * 0.75 * t) * (0.35 + 0.65 * e_sirine)
    dx, dy = _don(dx, dy, 405, 1405, sal, _W_S_GOVDE)
    ayak = max(0.0, math.sin(2 * math.pi * 1.1 * t)) ** 2 * e_sirine
    dy += 11.0 * ayak * _W_S_AYAK
    # Şirin Baba: ağırlık aktarma (ayaklar üzerinde sallanma) + konuşurken dizlerde yaylanma
    sal_b = 1.6 * math.sin(2 * math.pi * 0.6 * t + 0.7) * (0.35 + 0.65 * e_baba)
    dx, dy = _don(dx, dy, 865, 1505, sal_b, _W_B_GOVDE)
    dy -= 7.0 * a_baba * _W_B_DIZ
    arr = np.asarray(img)
    out = cv2.remap(arr, _gx + dx, _gy + dy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    return Image.fromarray(out)
