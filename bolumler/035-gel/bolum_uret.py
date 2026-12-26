# Park hikâyesi "Gel abla gel": parça tablosu → bolum.json + ses_N.mp3
import json, subprocess, wave, struct, math
S = "/tmp/claude-0/-home-user-instagram/e672f44f-53b5-5d23-810b-6e7dcebdf62e/scratchpad/sur35"
D = "/home/user/instagram/bolumler/035-gel"
SON = 56.40
Y, KD, AM, AR, KL, NK, VT = "gl_yan", "gl_kadin", "gl_amca", "gl_arka", "gl_kalabalik", "gl_nikah", "gl_vites"
K, A = "abla", "gelamca"
# (başlangıç, sahne, konuşan, metin, {karakter: ifade}, {karakter: poz})
P = [
 (0.00, Y, K, "Pardon, bir bakar mısınız?", {K: "mutlu", A: "normal"}, {}),
 (1.42, KD, K, "Park edeceğim de, bir *arkaya* bakar mısınız?", {K: "mutlu"}, {}),
 (3.38, AM, A, "Tabii abla, bakarım, *sıkıntı yok*.", {A: "mutlu"}, {A: "el_salla"}),
 (4.46, Y, A, "Gel abla, gel. Gel gel, daha *yer var*.", {K: "normal", A: "mutlu"}, {}),
 (6.56, KD, K, "*Geliyorum*.", {K: "mutlu"}, {}),
 (7.24, AM, A, "*Şu kadar* yer var, gel.", {A: "normal"}, {}),
 (9.08, Y, A, "Gel abla, *gelsene*.", {K: "normal", A: "soru"}, {}),
 (10.22, AM, A, "Abla gel artık ya, gel *kurban olayım* ya.", {A: "huzunlu"}, {A: "yalvar"}),
 (12.36, AM, A, "Ya sen *nerelisin* abla, kurban olduğum?", {A: "soru"}, {A: "isaret"}),
 (14.20, KD, K, "*Sivaslıyım*.", {K: "mutlu"}, {}),
 (14.62, AR, A, "Lan Sivaslı, *gel* ne demek? Sana gel diyorum, arkanda daha *bu kadar* yer var diyorum ya.", {A: "kizgin"}, {}),
 (17.78, KD, K, "Ne bileyim, *vururum* diye korkuyorum.", {K: "utanc"}, {}),
 (19.42, AM, A, "Ya vuracak olsan, ben niye *duruyorum* orada o zaman?", {A: "soru"}, {A: "eller_havada"}),
 (21.34, AM, A, "Sen beni niye koydun oraya, arkaya? *Vurmayayım* diye koymadın mı?", {A: "kizgin"}, {A: "isaret"}),
 (23.74, KD, K, "*Ne?*", {K: "soru"}, {}),
 (24.12, AM, A, "Sana *gel* diyorum ben.", {A: "kizgin"}, {A: "isaret"}),
 (25.16, KD, K, "Ne bileyim, işimi *garantiye* almak istiyorum.", {K: "sinsi"}, {}),
 (26.86, KL, A, "O zaman iki üç kişi daha çağırak, üç beş kişi daha çağırak, herkes sana *gel gel* diye bağırsın arkadan.", {A: "kizgin"}, {}),
 (30.68, KD, K, "Tamam tamam, bu sefer *geleceğim*.", {K: "mutlu"}, {}),
 (32.16, Y, A, "Gel bak ha, hadi gel, gel bu kadar, gel bu kadar, gel bak, gel. Gel *diyorum*!", {K: "normal", A: "mutlu"}, {}),
 (35.40, KD, K, "*Geliyorum*.", {K: "mutlu"}, {}),
 (36.16, AM, A, "Bak, gene *gelmiyor* ya.", {A: "goz_devir"}, {A: "yuz_kapat"}),
 (37.30, AM, A, "Abla, sen beni mi *sınıyorsun*, kurban olduğum?", {A: "huzunlu"}, {A: "eller_havada"}),
 (38.90, NK, A, "Lan ben başka kadına bu kadar gel desem, *nikâhını* kıyardım karının ya.", {A: "mutlu"}, {}),
 (41.50, KD, K, "Valla bu sefer ben gelmek istedim de, *araba* gelmek istemedi.", {K: "huzunlu"}, {}),
 (44.56, VT, A, "Bakayım... Da abla, *boş viteste*, kurban olduğum.", {}, {}),
 (46.34, VT, A, "Şunu *vitese* tak da gel.", {}, {}),
 (47.26, KD, K, "Ay, *pardon*.", {K: "utanc"}, {}),
 (48.30, Y, A, "Gel şimdi abla, gel, gel.", {K: "mutlu", A: "mutlu"}, {}),
 (50.04, Y, A, "Lan, lan! Bu sefer de *öne* gidiyor!", {K: "sok", A: "sok"}, {}),
 (51.74, KD, K, "Ay, bu sefer de *öne* gidiyorum ben.", {K: "sok"}, {}),
 (53.60, Y, K, "Neyse, ben başka yere park ederim. *Sağ ol*.", {K: "mutlu", A: "sok"}, {}),
]
w = wave.open(f"{S}/kayit16.wav"); n = w.getnframes(); A_ = struct.unpack("<%dh" % n, w.readframes(n))
def enerji(t):
    i = int(t * 16000); a = A_[max(0, i - 400):i + 400]; return math.sqrt(sum(x * x for x in a) / max(1, len(a)))
def oturt(t):
    if t <= 0: return 0.0
    return min((t - d / 100 for d in range(0, 22, 2)), key=enerji)
T = [oturt(p[0]) for p in P] + [SON]
GOR = {Y: [K, A], KD: [K], AM: [A], AR: [A], KL: [A], NK: [A], VT: []}
R = []
for i, (_, sh, kon, metin, ifa, poz) in enumerate(P):
    gor = GOR[sh]
    r = {"no": i + 1, "sahne": sh, "konusan": kon, "metin": metin, "kamera": "genis", "efekt": "gl",
         "gizli": [k for k in [K, A] if k not in gor], "esya": {K: None, A: None}}
    if kon not in gor: r["dis_ses"] = True
    tep = {k: {"ifade": ifa.get(k, "normal"), "poz": poz.get(k, "dinlen")} for k in gor if k != kon}
    if tep: r["tepkiler"] = tep
    if kon in gor: r.update({"ifade": ifa.get(kon, "normal"), "poz": poz.get(kon, "dinlen")})
    R.append(r)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{S}/kayit.wav", "-ss", f"{T[i]:.3f}", "-to", f"{T[i+1]:.3f}", "-ac", "1", "-ar", "44100", "-b:a", "192k", f"{D}/ses_{i+1}.mp3"], check=True)
n = len(R) + 1
R.append({"no": n, "sahne": Y, "konusan": None, "metin": "", "kamera": "genis", "efekt": "kapanis", "gizli": [K], "esya": {K: None, A: None},
          "tepkiler": {A: {"ifade": "sok", "poz": "dinlen"}}, "kanca": False})
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", "2.6", "-b:a", "192k", f"{D}/ses_{n}.mp3"], check=True)
b = {"baslik": "Gel abla gel", "sahne": Y, "bosluk_kare": 0, "sahne_gecisi": True, "dogal": True, "kanca": False, "ultra": True,
     "karakterler": [K, A],
     "kaynak": "Hazır ses kaydı (kanal sahibi tarafından sağlandı; telif sahibine ait)",
     "baslangic": {K: 540, A: 880},
     "ara_yazilar": [{"bas": 0.2, "bit": 2.9, "metin": "Gel abla gel... *Gelmiyor!*", "ust": True}],
     "replikler": R}
json.dump(b, open(f"{D}/bolum.json", "w"), ensure_ascii=False, indent=1)
print(len(R), "replik"); print(" ".join(f"{t:.2f}" for t in T))
