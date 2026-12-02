"""Bölümü kare kare zaman çizelgesine çevirir: kim konuşuyor, ağız, ifade, poz, kamera."""
from pathlib import Path

from kutuphane import IFADELER, POZLAR, KAMERALAR, ESYALAR, EFEKTLER, KARAKTER_X, AYAKTA_X, YURUME_HIZI, ADIM_BOYU

FPS = 30
KONUMLU_SAHNELER = ("ayakta", "yol")   # karakterlerin tam boy görünüp yürüyebildiği sahneler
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
            hepsi_x=None) -> dict:
    """Plan başında doğrudan kesme; plan boyunca %4'e kadar yavaş yaklaşma.
    Hafif taşma payı (1.03) sarsıntıda kenarları gizler; x sahne içinde tutulur."""
    tur = r.get("kamera", "genis")
    yaklas = 1 + 0.04 * ilerleme
    ekran_disi = konusan_x is not None and not (60 <= konusan_x <= 1020)
    if tur == "genis" or ekran_disi or bolunmus:   # bölünmüş ekranda hep geniş plan   # konuşan henüz kadraja girmediyse geniş plan
        return {"zoom": round(1.03 * yaklas, 4), "x": 540, "y": 900, "sarsinti": 1 if tur == "sarsinti" else 0}
    if tur == "iki" and hepsi_x:   # iki kişilik orta plan: ekrandakilerin ortası
        ekranda = [x for x in hepsi_x if 0 <= x <= 1080] or [540]
        z = 1.2 * yaklas
        yari = 540 / z + 12
        x = min(max(sum(ekranda) / len(ekranda), yari), 1080 - yari)
        y = min(max(820 if ayakta else 900, 900 / z), 1920 - 1020 / z)
        return {"zoom": round(z, 4), "x": round(x, 1), "y": round(y, 1), "sarsinti": 0}
    z = 1.35 * yaklas
    yari = 540 / z + 12
    hedef = konusan_x if konusan_x is not None else KARAKTER_X.get(r["konusan"], 540)
    x = min(max(hedef, yari), 1080 - yari)
    # Ayakta sahnede yakın plan biraz aşağı bakar: üstteki altyazıya yer kalsın
    y = 760 if ayakta else 900
    y = min(max(y, 900 / z), 1920 - 1020 / z)
    return {"zoom": round(z, 4), "x": round(x, 1), "y": round(y, 1), "sarsinti": 1 if tur == "sarsinti" else 0}


class _Yuruyus:
    """Ayakta sahnede karakterlerin konumu: yürüme komutu gelene kadar yerinde, sonra hedefe sabit hızla."""
    def __init__(self, bolum, fps):
        self.fps = fps
        self.x = {k: float(bolum.get("baslangic", {}).get(k, AYAKTA_X.get(k, 540))) for k in bolum["karakterler"]}
        self.hedef = dict(self.x)
        self.yol = {k: 0.0 for k in self.x}

    def komut(self, yuru: dict):
        for k, h in yuru.items():
            self.hedef[k] = float(h)

    def adimla(self) -> dict:
        durum = {}
        for k in self.x:
            fark = self.hedef[k] - self.x[k]
            adim = YURUME_HIZI.get(k, 320) / self.fps
            faz = self.yol[k] / ADIM_BOYU.get(k, 80) * 3.14159265 if abs(fark) > 1e-6 else None
            durum[k] = {"x": round(self.x[k], 1), "adim": None if faz is None else round(faz, 3)}
            if faz is not None:  # bu kare gösterildikten sonra ilerle
                hareket = max(-adim, min(adim, fark))
                self.x[k] += hareket
                self.yol[k] += abs(hareket)
        return durum


def cizelge(bolum: dict, sesler: dict, fps: int = FPS) -> dict:
    replikler, kareler, t = [], [], 0
    ayakta = bolum.get("sahne", "masa") in KONUMLU_SAHNELER
    yy = _Yuruyus(bolum, fps) if ayakta else None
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
        if yy:
            yy.komut(r.get("yuru", {}))
        for j in range(len(v) + ek):
            konum = yy.adimla() if yy else {}
            k = {}
            for kid in bolum["karakterler"]:
                if kid == r["konusan"]:
                    d = {"ifade": r.get("ifade", "normal"), "poz": r.get("poz", "dinlen"), "bak": None}
                    agiz = v[j] if j < len(v) else {"s": "X", "m": 0}
                else:
                    tp = r.get("tepkiler", {}).get(kid, {})
                    d = {"ifade": tp.get("ifade", "normal"), "poz": tp.get("poz", "dinlen"), "bak": r["konusan"]}
                    agiz = {"s": "X", "m": 0}
                k[kid] = {"agiz": agiz["s"], "m": agiz["m"], **d, **konum.get(kid, {}), "esya": esyalar[kid],
                           "diz": dizler[kid]}
            kx = konum[r["konusan"]]["x"] if yy and r["konusan"] else None
            efekt = {"ad": r["efekt"], "t": round(j / fps, 4)} if r.get("efekt") else None
            kareler.append({"t": round((t + j) / fps, 4), "replik": r["no"], "efekt": efekt,
                            "kamera": _kamera(r, j / (len(v) + ek), kx, ayakta, bolum.get("sahne") == "telefon",
                                              [q["x"] for q in konum.values()] if yy else None), "k": k})
        t = bit + ek
    return {"fps": fps, "toplam_kare": len(kareler), "arka_plan": bolum.get("arka_plan", "salon"),
            "sahne": bolum.get("sahne", "masa"),
            "karakterler": bolum["karakterler"], "replikler": replikler, "kareler": kareler}
