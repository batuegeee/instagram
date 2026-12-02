"""Bölümü kare kare zaman çizelgesine çevirir: kim konuşuyor, ağız, ifade, poz, kamera."""
from pathlib import Path

from kutuphane import IFADELER, POZLAR, KAMERALAR, KARAKTER_X

FPS = 30
BOSLUK_KARE = round(0.25 * FPS)  # replikler arası boşluk
SON_KARE = 20                    # son replikten sonra tepki karesi


def bolum_dogrula(bolum: dict, klasor: Path) -> None:
    kar = set(bolum["karakterler"])
    for r in bolum["replikler"]:
        no = r["no"]
        if not (Path(klasor) / f"ses_{no}.mp3").exists():
            raise ValueError(f"Eksik ses dosyası: ses_{no}.mp3")
        if r["konusan"] not in kar:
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
        if r.get("kamera", "genis") not in KAMERALAR:
            raise ValueError(f"Replik {no}: bilinmeyen kamera '{r['kamera']}'")


def _kamera(r: dict, ilerleme: float = 0.0) -> dict:
    """Plan başında doğrudan kesme; plan boyunca %4'e kadar yavaş yaklaşma.
    Hafif taşma payı (1.03) sarsıntıda kenarları gizler; x sahne içinde tutulur."""
    tur = r.get("kamera", "genis")
    yaklas = 1 + 0.04 * ilerleme
    if tur == "genis":
        return {"zoom": round(1.03 * yaklas, 4), "x": 540, "sarsinti": 0}
    z = 1.35 * yaklas
    yari = 540 / z + 12
    x = min(max(KARAKTER_X.get(r["konusan"], 540), yari), 1080 - yari)
    return {"zoom": round(z, 4), "x": round(x, 1), "sarsinti": 1 if tur == "sarsinti" else 0}


def cizelge(bolum: dict, sesler: dict, fps: int = FPS) -> dict:
    replikler, kareler, t = [], [], 0
    son = len(bolum["replikler"]) - 1
    for i, r in enumerate(bolum["replikler"]):
        v = sesler[r["no"]]
        bas, bit = t, t + len(v)
        replikler.append({"no": r["no"], "bas": bas, "bit": bit, "konusan": r["konusan"], "metin": r["metin"]})
        ek = SON_KARE if i == son else BOSLUK_KARE
        for j in range(len(v) + ek):
            k = {}
            for kid in bolum["karakterler"]:
                if kid == r["konusan"]:
                    d = {"ifade": r.get("ifade", "normal"), "poz": r.get("poz", "dinlen"), "bak": None}
                    agiz = v[j] if j < len(v) else {"s": "X", "m": 0}
                else:
                    tp = r.get("tepkiler", {}).get(kid, {})
                    d = {"ifade": tp.get("ifade", "normal"), "poz": tp.get("poz", "dinlen"), "bak": r["konusan"]}
                    agiz = {"s": "X", "m": 0}
                k[kid] = {"agiz": agiz["s"], "m": agiz["m"], **d}
            kareler.append({"t": round((t + j) / fps, 4), "replik": r["no"], "kamera": _kamera(r, j / (len(v) + ek)), "k": k})
        t = bit + ek
    return {"fps": fps, "toplam_kare": len(kareler), "arka_plan": bolum.get("arka_plan", "salon"),
            "karakterler": bolum["karakterler"], "replikler": replikler, "kareler": kareler}
