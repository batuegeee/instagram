# "Yeni yıl bizi kutlasın": parça tablosu → bolum.json + ses_N.mp3 (kaynak kayıttan kesilir)
import json, subprocess, wave, struct, math, sys
S = sys.argv[1] if len(sys.argv) > 1 else "/tmp/claude-0/s/663955236343/scratchpad/y37"   # kayit.wav, kayit16.wav
D = "/home/user/instagram/bolumler/037-yeniyil"
SON = 14.25
Y = "yy_kahve"
H, N = "dede", "muhabir"
ESYA = {H: "cay", N: "mikrofon"}
# (başlangıç, konuşan, metin, {karakter: ifade}, {karakter: poz})
P = [
 (0.00, N, "Efendim, yeni yıl *kutluyor musunuz?*", {N: "mutlu", H: "normal"}, {N: "mikrofon"}),
 (2.84, H, "Ne yeni yılı yeğenim, yeni yıl *bizi kutlasın*,", {H: "sinsi", N: "soru"}, {N: "mikrofon"}),
 (5.58, H, "eski yıldan nasıl *sağ çıktınız* diye.", {H: "sok", N: "mutlu"}, {}),
 (7.36, H, "[gülüşmeler]", {H: "mutlu", N: "mutlu"}, {N: "mikrofon"}),
 (10.60, H, "[gülüşmeler]", {H: "mutlu", N: "mutlu"}, {N: "mikrofon"}),
]
w = wave.open(f"{S}/kayit16.wav"); n = w.getnframes(); A_ = struct.unpack("<%dh" % n, w.readframes(n))
def enerji(t):
    i = int(t * 16000); a = A_[max(0, i - 400):i + 400]; return math.sqrt(sum(x * x for x in a) / max(1, len(a)))
def oturt(t):
    if t <= 0: return 0.0
    return min((t - d / 100 for d in range(0, 22, 2)), key=enerji)
T = [oturt(p[0]) for p in P] + [SON]
R = []
for i, (_, kon, metin, ifa, poz) in enumerate(P):
    r = {"no": i + 1, "sahne": Y, "konusan": kon, "metin": metin, "kamera": "genis", "efekt": "yy", "esya": ESYA,
         "ifade": ifa.get(kon, "normal"), "poz": poz.get(kon, "dinlen")}
    o = [k for k in (H, N) if k != kon][0]
    r["tepkiler"] = {o: {"ifade": ifa.get(o, "normal"), "poz": poz.get(o, "dinlen")}}
    R.append(r)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{S}/kayit.wav", "-ss", f"{T[i]:.3f}", "-to", f"{T[i+1]:.3f}", "-ac", "1", "-ar", "44100", "-b:a", "192k", f"{D}/ses_{i+1}.mp3"], check=True)
n = len(R) + 1
R.append({"no": n, "sahne": Y, "konusan": None, "metin": "", "kamera": "genis", "efekt": "kapanis", "esya": ESYA,
          "tepkiler": {H: {"ifade": "mutlu", "poz": "dinlen"}, N: {"ifade": "sinsi", "poz": "dinlen"}}, "kanca": False})
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", "2.6", "-b:a", "192k", f"{D}/ses_{n}.mp3"], check=True)
b = {"baslik": "Yeni yıl bizi kutlasın", "sahne": Y, "bosluk_kare": 0, "sahne_gecisi": True, "dogal": True, "kanca": False, "ultra": True,
     "karakterler": [H, N],
     "kaynak": "Hazır ses kaydı (kanal sahibi tarafından sağlandı; telif sahibine ait)",
     "baslangic": {H: 360, N: 730},
     "ara_yazilar": [{"bas": 0.2, "bit": 2.7, "metin": "Yeni yıl bizi *kutlasın!*", "ust": True}],
     "replikler": R}
json.dump(b, open(f"{D}/bolum.json", "w"), ensure_ascii=False, indent=1)
print(len(R), "replik"); print(" ".join(f"{t:.2f}" for t in T))
