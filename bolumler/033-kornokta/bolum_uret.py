# Stand-up "Cipli abinin kör noktası": parça tablosu → bolum.json + ses_N.mp3
import json, subprocess, wave, struct, math
S = "/tmp/claude-0/-home-user-instagram/e672f44f-53b5-5d23-810b-6e7dcebdf62e/scratchpad/vol33"
D = "/home/user/instagram/bolumler/033-kornokta"
SON = 46.45
# (başlangıç, sahne, konuşan, metin, {karakter: ifade}, kahkaha mı)
P = [
 (0.00, "standup", "N", "Mesela *fakir farı* diye bir şey var.", {"komedyen": "sinsi"}),
 (2.28, "kn_yol", "N", "Abi, *kısaları* açarsın, yakını göstermez,", {}),
 (5.18, "kn_yol", "N", "*uzunu* açarsın, yakını gösterir.", {}),
 (7.76, "kn_on", "N", "Bir de ben böyle giderken, arkadan *iyi bir* araba geliyor,", {"surucu": "normal"}),
 (10.56, "kn_on", "N", "farları bir *çakıyor*.", {"surucu": "sok"}),
 (11.52, "kn_yol", "N", "Bak, benim arabamın farı açık, *gölgem* önüme düşüyor ya.", {}),
 (14.72, "standup", None, "", {"komedyen": "mutlu"}),
 (16.42, "kn_sehir", "N", "Ben *kör nokta algılayıcısı* sistemini", {}),
 (19.24, "kn_sehir", "N", "trafikte bir *Volvo XC90*'da öğrendim.", {}),
 (22.20, "kn_sehir", "N", "Arabanın *yanına* yanaşınca ışıkta,", {}),
 (24.02, "kn_sehir", "N", "yan aynada *ışık yandı*.", {}),
 (25.98, "kn_ic", "surucu", "\"*Hadi lan*,\" dedim.", {"surucu": "sok"}),
 (27.14, "kn_ic", "surucu", "\"Bu kadar da *yapmamışlardır*,\" dedim,", {"surucu": "soru"}),
 (29.06, "kn_ic", "N", "*yapmışlar*.", {"surucu": "sok"}),
 (30.00, "kn_ic", "N", "Sonra ben bunu kendime *oyun* haline getirdim.", {"surucu": "sinsi"}),
 (32.54, "kn_ust", "N", "Adamın sürekli *kör noktasında* kalıp, ışığı *yanık* tutmaya çalışıyordum.", {}),
 (36.96, "kn_ust", "N", "Adam gidiyor, ben gidiyorum. Adam gidiyor, *ben gidiyorum*.", {}),
 (40.18, "kn_ic", "N", "Adam *fark etti* tabii.", {"cipli": "yan_bakis"}),
 (41.56, "kn_ic", "cipli", "Işıkta, \"Ne *takip* ediyorsun lan deminden beri?\" dedi.", {"cipli": "kizgin"}),
 (44.20, "kn_ic", "surucu", "\"Abi,\" dedim, \"seni değil, *teknolojiyi* takip ediyorum.\"", {"surucu": "mutlu"}),
]
w = wave.open(f"{S}/kayit16.wav"); n = w.getnframes(); A = struct.unpack("<%dh" % n, w.readframes(n))
def enerji(t):
    i = int(t * 16000); a = A[max(0, i - 400):i + 400]; return math.sqrt(sum(x * x for x in a) / max(1, len(a)))
def oturt(t):
    if t <= 0: return 0.0
    return min((t - d / 100 for d in range(0, 26, 2)), key=enerji)
T = [oturt(p[0]) for p in P] + [SON]
HIK = ["surucu", "cipli"]
R = []
for i, (_, sh, kon, metin, ifa) in enumerate(P):
    r = {"no": i + 1, "sahne": "kn3d", "konusan": "komedyen" if kon else None, "metin": metin, "kamera": "genis", "gizli": ["komedyen"] + HIK,
         "efekt": "kn", "esya": {"komedyen": None, "surucu": None, "cipli": None}}
    if kon: r["dis_ses"] = True
    R.append(r)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{S}/kayit.wav", "-ss", f"{T[i]:.3f}", "-to", f"{T[i+1]:.3f}", "-ac", "1", "-ar", "44100", "-b:a", "192k", f"{D}/ses_{i+1}.mp3"], check=True)
n = len(R) + 1   # sondaki kahkaha: kaydın sonu + ortadaki alkış/gülme, yumuşak bitiş
R.append({"no": n, "sahne": "kn3d", "konusan": None, "metin": "", "kamera": "genis", "efekt": "kn", "gizli": ["komedyen"] + HIK, "esya": {"komedyen": None, "surucu": None, "cipli": None}})
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{SON:.2f}", "-to", "47.56", "-i", f"{S}/kayit.wav", "-ss", "14.80", "-to", "16.38", "-i", f"{S}/kayit.wav",
                "-filter_complex", "[0][1]acrossfade=d=0.25[a];[a]afade=t=out:st=1.9:d=0.75,apad=pad_dur=0.5", "-ac", "1", "-ar", "44100", "-b:a", "192k", f"{D}/ses_{n}.mp3"], check=True)
n += 1
R.append({"no": n, "sahne": "kn3d", "konusan": None, "metin": "", "kamera": "genis", "efekt": "kapanis", "gizli": ["komedyen"] + HIK, "esya": {"komedyen": None, "surucu": None, "cipli": None}, "kanca": False})
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", "2.6", "-b:a", "192k", f"{D}/ses_{n}.mp3"], check=True)
b = {"baslik": "Cipli abinin kör noktası", "sahne": "kn3d", "bosluk_kare": 0, "sahne_gecisi": True, "dogal": True, "kanca": False, "ultra": True,
     "karakterler": ["komedyen"] + HIK,
     "kaynak": "Hazır ses kaydı (kanal sahibi tarafından sağlandı; stand-up kesiti, telif sahibine ait)",
     "baslangic": {"komedyen": 540, "surucu": 540, "cipli": 540},
     "ara_yazilar": [{"bas": 0.2, "bit": 2.2, "metin": "Cipli abinin *kör noktasından* çıkmadım!", "ust": True}],
     "replikler": R}
json.dump(b, open(f"{D}/bolum.json", "w"), ensure_ascii=False, indent=1)
print(len(R), "replik"); print(" ".join(f"{t:.2f}" for t in T))
