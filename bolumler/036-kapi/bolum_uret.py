# "Araba mı kıymetli, ben mi?": parça tablosu → bolum.json + ses_N.mp3 (kaynak kayıttan kesilir)
import json, subprocess, wave, struct, math, sys
S = sys.argv[1] if len(sys.argv) > 1 else "/tmp/claude-0/s/663955236343/scratchpad/kapi"   # kayit.wav, kayit16.wav
D = "/home/user/instagram/bolumler/036-kapi"
SON = 14.50
Y = "kp_sokak"
H, N = "husnu", "nermin"
# (başlangıç, konuşan, metin, {karakter: ifade}, {karakter: poz})
P = [
 (0.00, H, "Kapıyı *böyle*...", {H: "normal", N: "normal"}, {}),
 (1.38, H, "Şöyle yaparsan da *kapanıyor*.", {H: "mutlu", N: "normal"}, {}),
 (2.84, H, "Bu kapıyı böyle *dönüp de*...", {H: "kizgin", N: "goz_devir"}, {}),
 (5.12, H, "...böyle yapmanın bir *anlamı yok*.", {H: "kizgin", N: "goz_devir"}, {H: "eller_havada"}),
 (6.56, H, "Bir de *çekiyorsun*.", {N: "kizgin"}, {}),
 (7.90, N, "Şu... şu araba *benden kıymetliyse*...", {N: "kizgin", H: "sok"}, {N: "belde"}),
 (10.18, H, "*Senden* kıymetli değil.", {H: "mutlu", N: "mutlu"}, {}),
 (11.28, H, "Malımız var diye içine mi *s\\*çalım*?", {H: "soru", N: "sinsi"}, {}),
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
    r = {"no": i + 1, "sahne": Y, "konusan": kon, "metin": metin, "kamera": "genis", "efekt": "kp", "esya": {H: None, N: None},
         "ifade": ifa.get(kon, "normal"), "poz": poz.get(kon, "dinlen")}
    o = [k for k in (H, N) if k != kon][0]
    r["tepkiler"] = {o: {"ifade": ifa.get(o, "normal"), "poz": poz.get(o, "dinlen")}}
    R.append(r)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{S}/kayit.wav", "-ss", f"{T[i]:.3f}", "-to", f"{T[i+1]:.3f}", "-ac", "1", "-ar", "44100", "-b:a", "192k", f"{D}/ses_{i+1}.mp3"], check=True)
n = len(R) + 1
R.append({"no": n, "sahne": Y, "konusan": None, "metin": "", "kamera": "genis", "efekt": "kapanis", "esya": {H: None, N: None},
          "tepkiler": {H: {"ifade": "mutlu", "poz": "dinlen"}, N: {"ifade": "sinsi", "poz": "dinlen"}}, "kanca": False})
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", "2.6", "-b:a", "192k", f"{D}/ses_{n}.mp3"], check=True)
b = {"baslik": "Araba mı kıymetli, ben mi?", "sahne": Y, "bosluk_kare": 0, "sahne_gecisi": True, "dogal": True, "kanca": False, "ultra": True,
     "karakterler": [H, N],
     "kaynak": "Hazır ses kaydı (kanal sahibi tarafından sağlandı; telif sahibine ait)",
     "baslangic": {H: 700, N: 190},
     "ara_yazilar": [{"bas": 0.2, "bit": 2.7, "metin": "Araba mı kıymetli, *ben mi?*", "ust": True}],
     "replikler": R}
json.dump(b, open(f"{D}/bolum.json", "w"), ensure_ascii=False, indent=1)
print(len(R), "replik"); print(" ".join(f"{t:.2f}" for t in T))
