"""Bölümü kare kare zaman çizelgesine çevirir: kim konuşuyor, ağız, ifade, poz, kamera."""
from pathlib import Path

from kutuphane import IFADELER, POZLAR, KAMERALAR, ESYALAR, EFEKTLER, KARAKTER_X, KAFA_Y, AYAKTA_KAFA_Y, AYAKTA_X, YURUME_HIZI, ADIM_BOYU

FPS = 30
KONUMLU_SAHNELER = ("ayakta", "yol", "salon", "anlatim", "kisla", "kisla_on", "oda", "serif_ofisi", "saloon", "standup", "park", "cagri_ofis", "cagri_bol", "ev_cocuk", "ev_mutfak", "ev_yatak", "studyo", "ev_oda", "ev_gece", "ev_dosek", "kurye", "mahkeme", "yorgan", "kamyon", "cagri_muhtar", "cekici", "cagri_belediye", "cagri_elektrik", "cagri_servis", "ask_birahane", "ask_kapi", "ask_kampanya", "ask_cagri", "kn_yol", "kn_on", "kn_sehir", "kn_ic", "kn_ust", "kn3d", "nz_ameliyat", "nz_koridor", "gl_yan", "gl_kadin", "gl_amca", "gl_arka", "gl_kalabalik", "gl_nikah", "gl_vites", "kp_sokak", "yy_kahve")   # karakterlerin tam boy görünüp yürüyebildiği sahneler
SAHNE_OLCEK = {"salon": 0.8, "kisla": 0.6, "serif_ofisi": 0.85, "saloon": 0.72, "standup": 0.95, "park": 0.8, "cagri_ofis": 0.95, "cagri_bol": 1.0, "ev_cocuk": 0.8, "ev_mutfak": 0.8, "ev_yatak": 0.8, "studyo": 1.0, "kurye": 1.0, "mahkeme": 1.0, "yorgan": 1.0, "kamyon": 1.0, "cagri_muhtar": 1.0, "cekici": 1.0, "cagri_belediye": 1.0, "cagri_elektrik": 1.0, "cagri_servis": 1.0, "ask_birahane": 1.0, "ask_kapi": 1.0, "ask_kampanya": 1.0, "ask_cagri": 1.0, "kn_yol": 1.0, "kn_on": 1.0, "kn_sehir": 1.0, "kn_ic": 1.0, "kn_ust": 1.0, "kn3d": 1.0, "nz_ameliyat": 1.0, "nz_koridor": 1.0, "gl_yan": 1.0, "gl_kadin": 1.0, "gl_amca": 1.0, "gl_arka": 1.0, "gl_kalabalik": 1.0, "gl_nikah": 1.0, "gl_vites": 1.0, "kp_sokak": 1.0, "yy_kahve": 1.0, "ev_oda": 0.8, "ev_gece": 0.8, "ev_dosek": 0.8}   # geniş salon / kışla kalabalığında karakterler küçük çizilir (ayaklar yerde kalır); sahne.html ile aynı olmalı
ZEMIN_Y = 1727                 # ayakta sahnelerde ayakların bastığı yükseklik
BOSLUK_KARE = round(0.25 * FPS)  # replikler arası boşluk
SON_KARE = 20                    # son replikten sonra tepki karesi


def bolum_dogrula(bolum: dict, klasor: Path) -> None:
    kar = set(bolum["karakterler"])
    for r in bolum["replikler"]:
        no = r["no"]
        if not (Path(klasor) / f"ses_{no}.mp3").exists():
            raise ValueError(f"Eksik ses dosyası: ses_{no}.mp3")
        if r["konusan"] is None and not r.get("efekt"):
            raise ValueError(f"Replik {no}: konuşanı olmayan replik bir efekt olmalı")
        if r.get("efekt") not in (None, *EFEKTLER):
            raise ValueError(f"Replik {no}: bilinmeyen efekt '{r['efekt']}' (geçerli: {', '.join(EFEKTLER)})")
        if r["konusan"] is not None and r["konusan"] not in kar:
            raise ValueError(f"Replik {no}: bilinmeyen konuşan '{r['konusan']}'")
        durumlar = [r] + list(r.get("tepkiler", {}).values())
        for d in durumlar:
            if d.get("ifade", "normal") not in IFADELER:
                raise ValueError(f"Replik {no}: bilinmeyen ifade '{d['ifade']}' (geçerli: {', '.join(IFADELER)})")
            if d.get("poz", "dinlen") not in POZLAR:
                raise ValueError(f"Replik {no}: bilinmeyen poz '{d['poz']}' (geçerli: {', '.join(POZLAR)})")
        for kid in r.get("tepkiler", {}):
            if kid not in kar:
                raise ValueError(f"Replik {no}: tepkide bilinmeyen karakter '{kid}'")
        for kid, esya in r.get("esya", {}).items():
            if kid not in kar:
                raise ValueError(f"Replik {no}: eşyada bilinmeyen karakter '{kid}'")
            if esya is not None and esya not in ESYALAR:
                raise ValueError(f"Replik {no}: bilinmeyen eşya '{esya}' (geçerli: {', '.join(ESYALAR)})")
        for kid, hedef in r.get("yuru", {}).items():
            if kid not in kar:
                raise ValueError(f"Replik {no}: yürüyüşte bilinmeyen karakter '{kid}'")
            if not isinstance(hedef, (int, float)):
                raise ValueError(f"Replik {no}: '{kid}' için yürüme hedefi sayı olmalı")
        for kid in r.get("diz", {}):
            if kid not in kar:
                raise ValueError(f"Replik {no}: diz çökmede bilinmeyen karakter '{kid}'")
        if r.get("kamera", "genis") not in KAMERALAR:
            raise ValueError(f"Replik {no}: bilinmeyen kamera '{r['kamera']}'")


def _kamera(r: dict, ilerleme: float = 0.0, konusan_x=None, ayakta: bool = False, bolunmus: bool = False,
            hepsi_x=None, odak=None, diz: bool = False, olcek=1.0) -> dict:
    """KANAL KAMERA KURALI (bütün videolar):
    - "yakin"/"sarsinti": sıkı yakın plan, kadrajda YALNIZCA konuşan (yüz + göğüs).
    - "genis": herkes görünür. "iki" (iki kişilik orta plan) kullanılmaz; geniş plana çevrilir.
    Plan başında doğrudan kesme, plan boyunca en fazla %3 yavaş yaklaşma; kadraj sahne dışına taşmaz."""
    tur = r.get("kamera", "genis")
    yaklas = 1 + 0.03 * ilerleme
    ekran_disi = konusan_x is not None and not (60 <= konusan_x <= 1020)
    if tur == "dolly":   # sinematik kaydırmalı yaklaşma: "dolly": [başlangıç zoom, bitiş zoom]
        z0, z1 = r.get("dolly", [1.03, 1.5])
        u = ilerleme * ilerleme * (3 - 2 * ilerleme)
        z = z0 + (z1 - z0) * u
        hedef = konusan_x if konusan_x is not None else KARAKTER_X.get(odak or r["konusan"], 540)
        x = min(max(540 + (hedef - 540) * u, 540 / z), 1080 - 540 / z)
        kafa = KAFA_Y.get(odak or r["konusan"], 700) + 170
        y = 900 + (kafa - 900) * min(1, (z - 1) / 0.85)
        y = min(max(y, 900 / z), 1920 - 1020 / z)
        return {"zoom": round(z, 4), "x": round(x, 1), "y": round(y, 1), "sarsinti": 1 if r.get("sarsinti") else 0}
    if tur in ("genis", "iki") or ekran_disi or bolunmus:
        return {"zoom": round(1.03 * yaklas, 4), "x": 540, "y": 900, "sarsinti": 0}
    if tur == "takip":   # yürüyen karakteri orta planda (boydan) takip eder
        z = 1.3 * yaklas / olcek
        yari = 540 / z + 12
        x = min(max(konusan_x if konusan_x is not None else 540, yari), 1080 - yari)
        kafa = AYAKTA_KAFA_Y.get(odak, 733) if ayakta else KAFA_Y.get(odak, 700)
        if ayakta and olcek != 1.0:
            kafa = ZEMIN_Y - (ZEMIN_Y - kafa) * olcek
        y = min(max(kafa + 330 * olcek, 900 / z), 1920 - 1020 / z)
        return {"zoom": round(z, 4), "x": round(x, 1), "y": round(y, 1), "sarsinti": 0}
    z = 1.5 * yaklas / olcek   # yakın plan ama mekân (pencere, eşyalar) da görünsün
    yari = 540 / z + 12
    hedef = konusan_x if konusan_x is not None else KARAKTER_X.get(odak or r["konusan"], 540)
    x = min(max(hedef, yari), 1080 - yari)
    kafa = (AYAKTA_KAFA_Y.get(odak, 733) if ayakta else KAFA_Y.get(odak, 700)) + (240 if diz else 0)
    if ayakta and olcek != 1.0:
        kafa = ZEMIN_Y - (ZEMIN_Y - kafa) * olcek
    y = min(max(kafa + 170 * olcek, 900 / z), 1920 - 1020 / z)
    return {"zoom": round(z, 4), "x": round(x, 1), "y": round(y, 1), "sarsinti": 1 if tur == "sarsinti" else 0}


class _Yuruyus:
    """Ayakta sahnede karakterlerin konumu: yürüme komutu gelene kadar yerinde, sonra hedefe sabit hızla."""
    def __init__(self, bolum, fps):
        self.fps = fps
        self.hiz = {**YURUME_HIZI, **bolum.get("hiz", {})}   # bölüme özel yürüme hızı (ör. ağır adımlarla yürüyen şerif)
        self.x = {k: float(bolum.get("baslangic", {}).get(k, AYAKTA_X.get(k, 540))) for k in bolum["karakterler"]}
        self.hedef = dict(self.x)
        self.yol = {k: 0.0 for k in self.x}

    def konumla(self, konum: dict):
        """Sahne değişiminde karakteri yürütmeden yerine koyar."""
        for k, x in konum.items():
            self.x[k] = self.hedef[k] = float(x)

    def komut(self, yuru: dict):
        for k, h in yuru.items():
            self.hedef[k] = float(h)

    def adimla(self) -> dict:
        durum = {}
        for k in self.x:
            fark = self.hedef[k] - self.x[k]
            adim = self.hiz.get(k, 320) / self.fps
            faz = self.yol[k] / ADIM_BOYU.get(k, 80) * 3.14159265 if abs(fark) > 1e-6 else None
            durum[k] = {"x": round(self.x[k], 1), "adim": None if faz is None else round(faz, 3)}
            if faz is not None:  # bu kare gösterildikten sonra ilerle
                hareket = max(-adim, min(adim, fark))
                self.x[k] += hareket
                self.yol[k] += abs(hareket)
        return durum


def cizelge(bolum: dict, sesler: dict, fps: int = FPS) -> dict:
    replikler, kareler, t = [], [], 0
    ana_sahne = bolum.get("sahne", "masa")
    konumlu = any(r.get("sahne", ana_sahne) in KONUMLU_SAHNELER for r in bolum["replikler"]) or ana_sahne in KONUMLU_SAHNELER
    yy = _Yuruyus(bolum, fps) if konumlu else None
    esyalar = {k: None for k in bolum["karakterler"]}   # eşya bırakılana kadar elde kalır
    dizler = {k: False for k in bolum["karakterler"]}    # diz çökme, kalkana kadar sürer
    son = len(bolum["replikler"]) - 1
    for i, r in enumerate(bolum["replikler"]):
        v = sesler[r["no"]]
        bas, bit = t, t + len(v)
        replikler.append({"no": r["no"], "bas": bas, "bit": bit, "konusan": r["konusan"], "metin": r["metin"]})
        ek = SON_KARE if i == son else bolum.get("bosluk_kare", BOSLUK_KARE)
        esyalar.update(r.get("esya", {}))
        dizler.update({k: bool(v_) for k, v_ in r.get("diz", {}).items()})
        sahne_r = r.get("sahne", ana_sahne)   # replik kendi sahnesini seçebilir (sert kesme)
        ayakta = sahne_r in KONUMLU_SAHNELER
        if yy:
            yy.konumla(r.get("konum", {}))
            yy.komut(r.get("yuru", {}))
        for j in range(len(v) + ek):
            konum = yy.adimla() if yy else {}
            k = {}
            for kid in bolum["karakterler"]:
                if kid == r["konusan"]:
                    d = {"ifade": r.get("ifade", "normal"), "poz": r.get("poz", "dinlen"), "bak": None}
                    agiz = v[j] if j < len(v) and not r.get("dis_ses") else {"s": "X", "m": 0}   # dış ses: anlatıcı konuşur, ağız kıpırdamaz
                else:
                    tp = r.get("tepkiler", {}).get(kid, {})
                    d = {"ifade": tp.get("ifade", "normal"), "poz": tp.get("poz", "dinlen"), "bak": r["konusan"]}
                    agiz = {"s": "X", "m": 0}
                d["sirt"] = kid in r.get("sirt", [])
                d.update(bolum.get("ozel_hep", {}).get(kid, {}))   # bölüm boyu sabit duruş (ör. "yan": -1)
                d.update(r.get("ozel", {}).get(kid, {}))           # repliğe özel: "bak", "egik", "don", "yan"
                k[kid] = {"agiz": agiz["s"], "m": agiz["m"], **d, **konum.get(kid, {}), "esya": esyalar[kid],
                           "diz": dizler[kid], "gizli": kid in r.get("gizli", []) or (
                               bolum.get("yakin_yalniz") and r.get("kamera") in ("yakin", "sarsinti") and kid != (r.get("kamera_odak") or r["konusan"]))}
            odak = r.get("kamera_odak") or r["konusan"]
            kx = konum[odak]["x"] if yy and odak else None
            efekt = {"ad": r["efekt"], "t": round(j / fps, 4), "sure": round((len(v) + ek) / fps, 4)} if r.get("efekt") else None
            gecis_s = None
            if bolum.get("sahne_gecisi"):   # sahne değişiminde yumuşak geçiş: önceki sahne kararır, yenisi açılır
                onceki = bolum["replikler"][i - 1].get("sahne", ana_sahne) if i > 0 else sahne_r
                sonraki = bolum["replikler"][i + 1].get("sahne", ana_sahne) if i < son else sahne_r
                gecis_s = {"giris": round(j / fps, 4) if onceki != sahne_r else None,
                           "cikis": round((len(v) + ek - 1 - j) / fps, 4) if sonraki != sahne_r else None}
            kareler.append({"t": round((t + j) / fps, 4), "replik": r["no"], "efekt": efekt, "sahne": sahne_r, "sahne_gecis": gecis_s,
                            "kesme": round(j / fps, 4) if (i > 0 and (r.get("kamera"), r.get("kamera_odak") or r["konusan"]) !=
                                                           (bolum["replikler"][i - 1].get("kamera"), bolum["replikler"][i - 1].get("kamera_odak") or bolum["replikler"][i - 1]["konusan"])) else None,
                            "kamera": _kamera(r, j / (len(v) + ek), kx, ayakta, bolum.get("sahne") == "telefon",
                                              [q["x"] for q in konum.values()] if yy else None,
                                              odak, bool(odak and dizler.get(odak)),
                                              SAHNE_OLCEK.get(sahne_r, 1.0)), "k": k})
        t = bit + ek
    return {"fps": fps, "toplam_kare": len(kareler), "arka_plan": bolum.get("arka_plan", "salon"),
            "sahne": bolum.get("sahne", "masa"), "dogal": bool(bolum.get("dogal")),
            "karakterler": bolum["karakterler"], "replikler": replikler, "kareler": kareler}
