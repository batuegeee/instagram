# Stand-up "Narkoz bana işlemedi": parça tablosu → bolum.json + ses_N.mp3
import json, subprocess, wave, struct, math
S = "/tmp/claude-0/-home-user-instagram/e672f44f-53b5-5d23-810b-6e7dcebdf62e/scratchpad/nar34"
D = "/home/user/instagram/bolumler/034-narkoz"
SON = 53.62
A_, O_, K_ = "nz_ameliyat", "nz_koridor", "standup"
# (başlangıç, sahne, konuşan, metin, {karakter: ifade}, {karakter: poz})   N = anlatıcı (dış ses)
P = [
 (0.00, K_, "N", "Kadın dedi ki, \"Kaç *yaşındasın*?\"", {"komedyen": "normal"}, {}),
 (1.36, A_, "sisko", "Dedik ki, \"*15* yaşındayız.\"", {"sisko": "mutlu", "hemsire": "normal"}, {}),
 (2.84, A_, "N", "Kadın bir tane *iğne* vurdu.", {"sisko": "normal", "hemsire": "normal"}, {}),
 (4.06, A_, "hemsire", "Dedi ki, \"*Anestezi*. Bacağını *oynatabiliyor* musun?\"", {"sisko": "soru", "hemsire": "normal"}, {}),
 (6.46, A_, "N", "Ben bacağı *tak* diye kaldırdım.", {"sisko": "mutlu", "hemsire": "sok"}, {}),
 (7.96, A_, "hemsire", "Bir tane *daha* vurdu. \"Oynatabiliyor musun?\"", {"sisko": "normal", "hemsire": "yan_bakis"}, {}),
 (9.46, A_, "N", "*Tak* diye kaldırdım.", {"sisko": "mutlu", "hemsire": "sok"}, {}),
 (10.38, A_, "N", "Sonra *yaşlı* bir adam geldi.", {"sisko": "soru", "hemsire": "huzunlu", "docent": "normal"}, {}),
 (11.76, A_, "N", "*Doçent* miymiş neymiş? Anestezi uzmanı.", {"sisko": "yan_bakis", "hemsire": "normal", "docent": "normal", "asistan1": "normal", "asistan2": "normal"}, {}),
 (14.04, A_, "docent", "\"Ne oldu?\" dedi.", {"sisko": "normal", "hemsire": "normal", "docent": "soru", "asistan1": "normal", "asistan2": "normal"}, {}),
 (14.78, A_, "asistan1", "Dediler ki, \"Çocuk *uyuşmuyor*.\"", {"sisko": "utanc", "hemsire": "huzunlu", "docent": "sok", "asistan1": "huzunlu", "asistan2": "huzunlu"}, {"asistan1": "eller_havada"}),
 (16.24, A_, "asistan2", "\"Çocuk *uyuşmuyor*,\" dediler.", {"sisko": "utanc", "hemsire": "huzunlu", "docent": "sok", "asistan1": "huzunlu", "asistan2": "huzunlu"}, {"asistan2": "isaret"}),
 (17.60, K_, "N", "Ama ne kadar *vücut* uyuşmuyor ya.", {"komedyen": "mutlu"}, {}),
 (19.34, A_, "N", "Adam kara kara *düşündü*.", {"sisko": "normal", "hemsire": "huzunlu", "docent": "huzunlu", "asistan1": "normal", "asistan2": "normal"}, {"docent": "kafa_kasi"}),
 (20.80, A_, "N", "*Ezine peyniri* gibi oldu. *Bembeyaz* oldu.", {"sisko": "sok", "hemsire": "sok", "docent": "sok", "asistan1": "sok", "asistan2": "sok"}, {}),
 (23.14, A_, "docent", "\"Dolaptan,\" dedi, \"*yeşili* getirin,\" dedi.", {"sisko": "soru", "hemsire": "sok", "docent": "kizgin", "asistan1": "sok", "asistan2": "sok"}, {"docent": "isaret"}),
 (25.72, A_, "N", "Yeşil deyince *diğerleri*:", {"sisko": "soru", "hemsire": "sok", "docent": "kizgin", "asistan1": "sok", "asistan2": "sok"}, {"asistan1": "eller_havada", "asistan2": "eller_havada"}),
 (27.46, A_, "asistan1", "\"Hocam, *emin* misiniz?\"", {"sisko": "sok", "hemsire": "sok", "docent": "kizgin", "asistan1": "huzunlu", "asistan2": "sok"}, {"asistan1": "yalvar"}),
 (28.56, A_, "asistan2", "\"Çocuk daha *ufak*. Yapmayın.\"", {"sisko": "sok", "hemsire": "huzunlu", "docent": "kizgin", "asistan1": "huzunlu", "asistan2": "aglama"}, {"asistan2": "yalvar"}),
 (30.90, A_, "docent", "\"*Yeşili* getirin,\" dedi.", {"sisko": "sok", "hemsire": "sok", "docent": "kizgin", "asistan1": "sok", "asistan2": "sok"}, {"docent": "isaret"}),
 (32.24, A_, "N", "Yeşili bana bir *koydu*.", {"sisko": "sok", "hemsire": "sok", "docent": "sinsi", "asistan1": "sok", "asistan2": "sok"}, {}),
 (34.56, A_, "N", "Ben bir anda *felç*.", {"sisko": "sok", "hemsire": "sok", "docent": "mutlu", "asistan1": "sok", "asistan2": "sok"}, {}),
 (36.56, O_, "N", "Adam ben giderken diyor ki,", {"sisko": "sok", "docent": "mutlu"}, {}),
 (37.96, O_, "docent", "\"*Ameliyata* gidiyorum ha.\"", {"sisko": "sok", "docent": "mutlu"}, {}),
 (39.58, O_, "docent", "\"Ölümle *cebelleşeceğim*.\"", {"sisko": "sok", "docent": "sinsi"}, {"docent": "belde"}),
 (41.02, O_, "docent", "Bunu diyor: \"*File* vurayım, fil *devrilir*.\"", {"sisko": "sok", "docent": "mutlu"}, {"docent": "isaret"}),
 (43.94, O_, "sisko", "\"Böyle mi *moral* veriyorsun hastaneye ya?\"", {"sisko": "kizgin", "docent": "mutlu"}, {"sisko": "eller_havada"}),
 (46.34, O_, "sisko", "\"Ya, *sedyedeyim* ya!\"", {"sisko": "kizgin", "docent": "soru"}, {"sisko": "isaret"}),
 (47.92, K_, "N", "Ama işte şişman adam toplumun *freak show*'udur.", {"komedyen": "sinsi"}, {}),
 (51.44, K_, "N", "Kimse önemsemez, o adamın *duyguları* var mı?", {"komedyen": "huzunlu"}, {}),
]
w = wave.open(f"{S}/kayit16.wav"); n = w.getnframes(); A = struct.unpack("<%dh" % n, w.readframes(n))
def enerji(t):
    i = int(t * 16000); a = A[max(0, i - 400):i + 400]; return math.sqrt(sum(x * x for x in a) / max(1, len(a)))
def oturt(t):
    if t <= 0: return 0.0
    return min((t - d / 100 for d in range(0, 26, 2)), key=enerji)
T = [oturt(p[0]) for p in P] + [SON]
HIK = ["sisko", "hemsire", "docent", "asistan1", "asistan2"]
def gorunen(sh, i):
    if sh == K_: return ["komedyen"]
    if sh == O_: return ["sisko", "docent"]
    g = ["sisko", "hemsire"]
    if i + 1 >= 8: g.append("docent")
    if i + 1 >= 9: g += ["asistan1", "asistan2"]
    return g
R = []
for i, (_, sh, kon, metin, ifa, poz) in enumerate(P):
    gor = gorunen(sh, i)
    r = {"no": i + 1, "sahne": sh, "konusan": "komedyen" if kon == "N" else kon, "metin": metin, "kamera": "genis",
         "gizli": [k for k in ["komedyen"] + HIK if k not in gor]}
    if sh == K_:
        r.update({"konum": {"komedyen": 540}, "esya": {"komedyen": "mikrofon"}, "poz": "mikrofon", "ifade": ifa["komedyen"]})
    else:
        if kon == "N": r["dis_ses"] = True
        r["efekt"] = "nz"
        r["esya"] = {k: None for k in gor + ["komedyen"]}
        tep = {k: {"ifade": ifa.get(k, "normal"), "poz": poz.get(k, "dinlen")} for k in gor if k != r["konusan"]}
        if tep: r["tepkiler"] = tep
        if r["konusan"] in gor: r.update({"ifade": ifa[r["konusan"]], "poz": poz.get(r["konusan"], "dinlen")})
    R.append(r)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{S}/kayit.wav", "-ss", f"{T[i]:.3f}", "-to", f"{T[i+1]:.3f}", "-ac", "1", "-ar", "44100", "-b:a", "192k", f"{D}/ses_{i+1}.mp3"], check=True)
n = len(R) + 1   # sondaki kahkaha: kaydın sonu + 33.3–34.5 arasındaki seyirci gülmesi
R.append({"no": n, "sahne": K_, "konusan": None, "metin": "", "kamera": "genis", "efekt": "kahkaha", "gizli": HIK, "konum": {"komedyen": 540},
          "esya": {"komedyen": "mikrofon"}, "tepkiler": {"komedyen": {"ifade": "mutlu", "poz": "mikrofon"}}})
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{S}/kayit.wav", "-i", f"{S}/kayit.wav", "-filter_complex",
  f"[0]atrim={SON}:53.9,asetpts=N/SR/TB[a];[1]atrim=33.30:34.50,asetpts=N/SR/TB[b];[a][b]acrossfade=d=0.2,afade=t=out:st=1.0:d=0.6,apad=pad_dur=0.5[o]",
  "-map", "[o]", "-ac", "1", "-ar", "44100", "-b:a", "192k", f"{D}/ses_{n}.mp3"], check=True)
n += 1
R.append({"no": n, "sahne": K_, "konusan": None, "metin": "", "kamera": "genis", "efekt": "kapanis", "gizli": HIK, "konum": {"komedyen": 540},
          "esya": {"komedyen": "mikrofon"}, "tepkiler": {"komedyen": {"ifade": "mutlu", "poz": "mikrofon"}}, "kanca": False})
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", "2.6", "-b:a", "192k", f"{D}/ses_{n}.mp3"], check=True)
b = {"baslik": "Narkoz bana işlemedi", "sahne": K_, "bosluk_kare": 0, "sahne_gecisi": True, "dogal": True, "kanca": False, "ultra": True,
     "karakterler": ["komedyen"] + HIK,
     "kaynak": "Hazır ses kaydı (kanal sahibi tarafından sağlandı; stand-up kesiti, telif sahibine ait)",
     "baslangic": {"komedyen": 540, "sisko": 540, "hemsire": 230, "docent": 850, "asistan1": 720, "asistan2": 960},
     "ara_yazilar": [{"bas": 0.2, "bit": 2.7, "metin": "Narkoz işlemedi, doçent *\"yeşili getirin\"* dedi!", "ust": True}],
     "replikler": R}
json.dump(b, open(f"{D}/bolum.json", "w"), ensure_ascii=False, indent=1)
print(len(R), "replik"); print(" ".join(f"{t:.2f}" for t in T))
