import numpy as np, subprocess, sys, os
from PIL import Image, ImageDraw, ImageFilter
D = sys.argv[1]; FPS = 30
base = Image.open(f"{D}/temiz.png").convert("RGB"); W, H = base.size
B = np.asarray(base).astype(np.float32)
ses = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"{D}/ses.wav","-ac","1","-ar","48000","-f","f32le","-"],capture_output=True).stdout, np.float32)
n = int(len(ses) / 48000 * FPS) + 15
spf = 48000 // FPS
rms = np.array([np.sqrt(np.mean(ses[i*spf:(i+1)*spf]**2)) if i*spf < len(ses) else 0 for i in range(n)])
amp = np.clip(rms / (np.percentile(rms[rms > 0], 90) + 1e-6), 0, 1)
amp = np.convolve(amp, [0.25, 0.5, 0.25], "same"); amp[amp < 0.12] = 0
# çene: 596..740 satırlarını aşağı kaydır, yumuşak elips maske
Y0, Y1 = 596, 745
maske = Image.new("L", (W, H), 0); ImageDraw.Draw(maske).ellipse((425, 545, 655, 760), fill=255)
maske = np.asarray(maske.filter(ImageFilter.GaussianBlur(14))).astype(np.float32)[..., None] / 255
agiz = Image.new("L", (W, H), 0); ImageDraw.Draw(agiz).ellipse((468, 584, 604, 640), fill=255)
agiz = np.asarray(agiz.filter(ImageFilter.GaussianBlur(2))).astype(np.float32)[..., None] / 255
def cene(o):
    if o < 0.5: return B
    A = B.copy(); ys = np.arange(Y0, Y1)
    src = np.clip(Y0 + (ys - Y0 - o) * (Y1 - Y0) / (Y1 - Y0 - o), Y0, Y1 - 1)
    lo = np.floor(src).astype(int); f = (src - lo)[:, None, None]
    A[Y0:Y1] = B[lo] * (1 - f) + B[np.minimum(lo + 1, H - 1)] * f
    # açılan boşluk: koyu ağız içi
    gap = np.zeros((H, 1, 1), np.float32); gap[Y0 - 4:int(Y0 + o)] = 1
    ic = np.array([70, 22, 18], np.float32)
    A = A * (1 - gap * agiz) + ic * gap * agiz
    return B * (1 - maske) + A * maske
ten = (224, 178, 146)
def kirp(img, k):
    if k <= 0: return img
    for (x0, y0, x1, y1) in [(428, 404, 514, 472), (568, 396, 642, 462)]:
        yy = int(y0 + (y1 - y0) * k)
        kat = Image.new("RGBA", img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(kat)
        d.ellipse((x0, y0, x1, y1), fill=ten + (255,))
        kat = kat.crop((0, 0, img.size[0], yy)); img.paste(kat, (0, 0), kat)
        d2 = ImageDraw.Draw(img); d2.arc((x0 + 2, yy - 14, x1 - 2, yy + 14), 0, 180, fill=(30, 20, 15), width=6)
    return img
os.makedirs(f"{D}/k", exist_ok=True)
OW, OH = 1080, 1920
for i in range(n):
    t = i / FPS
    img = Image.fromarray(np.clip(cene(amp[i] * 18), 0, 255).astype(np.uint8))
    b = (t % 3.1)
    kirp(img, max(0, 1 - abs(b - 1.5) / 0.07) if 1.43 < b < 1.57 else 0)
    z = (OH / H) * (1.0 + 0.10 * t / (n / FPS))
    cx, cy = 560 + 0 * t, 700 - 40 * t / (n / FPS)
    sw, sh = OW / z, OH / z
    x0 = min(max(cx - sw / 2, 0), W - sw); y0 = min(max(cy - sh / 2 - 60 / z, 0), H - sh) if sh < H else (H - sh) / 2
    img.crop((x0, y0, x0 + sw, y0 + sh)).resize((OW, OH), Image.LANCZOS).save(f"{D}/k/{i:05d}.jpg", quality=95)
print(n)
