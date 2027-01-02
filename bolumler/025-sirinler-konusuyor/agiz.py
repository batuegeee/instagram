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
