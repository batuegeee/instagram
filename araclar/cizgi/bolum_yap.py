#!/usr/bin/env python3
"""Çizgi aile bölümü üretir: bolum.json + ses_N.mp3 → cikti/reel.mp4

Kullanım:
    python3 araclar/cizgi/bolum_yap.py bolumler/002-kumanda [--muzik muzik.mp3] [--altyazisiz]
"""
import argparse
import json
import re
import os
import subprocess
import sys
from pathlib import Path

BURASI = Path(__file__).resolve().parent
sys.path.insert(0, str(BURASI))
sys.path.insert(0, str(BURASI.parent))

from visem import visemler  # noqa: E402
from zamanla import cizelge, bolum_dogrula  # noqa: E402
from reel_yap import ass_yaz  # noqa: E402

# ASS renkleri (&HAABBGGRR): Hüsnü beyaz, Nermin pembe, Mücahit sarı
STILLER = {"husnu": "&H00FFFFFF", "nermin": "&H00C58BFF", "mucahit": "&H0000E5FF",
           "sofor": "&H0000E5FF", "ozgur": "&H00FFFFFF",
           "gorevli": "&H00C58BFF", "arayan": "&H0000E5FF"}


ARA_RENK = "&H0001ADE1"   # hardal sarısı (#E1AD01) — ortadaki ara yazılar
VURGU_RENK = "&H0044C7F2"  # altın sarısı (#F2C744) — altyazı ve üst başlıkta vurgulu kelimeler
YUVARLAK = dict(yazi_tipi="Baloo 2 ExtraBold", boyut=80, kalin=0, kenar=7, golge=3)   # yuvarlak, kalın, siyah kenarlı altyazı (varliklar/font, OFL)


def stil_haritasi(bolum: dict) -> dict:
    """Karakter başına altyazı rengi; bolum.json'da "altyazi_rengi": "beyaz" ise hepsi beyaz."""
    st = {k: STILLER.get(k, "&H00FFFFFF") for k in set(STILLER) | set(bolum.get("karakterler", []))}
    if bolum.get("altyazi_rengi") == "beyaz":
        st = {k: "&H00FFFFFF" for k in st}
    return st


def ara_yazi_ekle(ass: Path, ara_yazilar: list) -> None:
    """Hardal sarısı, ortalanmış, yavaşça beliren/kaybolan ara yazılar (başlık kartları)."""
    if not ara_yazilar:
        return
    from reel_yap import zaman, ass_kacis
    s = ass.read_text(encoding="utf-8")
    ust = any(y.get("ust") for y in ara_yazilar)   # üstte sabit başlık (ör. "Valilik kar tatili yapmayınca")
    if ust:   # üst başlık: altyazıyla aynı yuvarlak yazı, beyaz + altın vurgu; Instagram arayüzünün altında kalsın diye aşağıda
        stil = ("Style: Ara,Baloo 2 ExtraBold,84,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,0,0,0,0,100,100,0,0,1,8,3,"
                "8,70,70,330,1\n")
    else:
        stil = (f"Style: Ara,DejaVu Sans,86,{ARA_RENK},{ARA_RENK},&H00000000,&H90000000,-1,0,0,0,100,100,2,0,1,7,3,"
                "5,70,70,0,1\n")
    s = s.replace("\n[Events]", stil + "\n[Events]", 1)
    for y in ara_yazilar:
        s += (f"Dialogue: 1,{zaman(y['bas'])},{zaman(y['bit'])},Ara,,0,0,0,,"
              f"{{\\fad(350,450)}}{ass_kacis(re.sub(r'\*(.+?)\*', VURGU_AC + r'\1' + VURGU_KAPA, y['metin']))}\n")
    ass.write_text(s, encoding="utf-8")


VURGU_AC, VURGU_KAPA = "\x01", "\x02"   # ASS kaçışından geçmesin diye geçici işaretler


def vurgula(metin: str) -> str:
    """*kelime* → hardal sarısı; geri kalan beyaz."""
    return re.sub(r"\*(.+?)\*", lambda m: "{\\c" + ARA_RENK + "&}" + m.group(1) + "{\\c&H00FFFFFF&}", metin)


ORTA = "\x04"   # bölünmüş ekran altyazısı: ekranın ortasına (panellerin birleşimine) yerleşir
BOLUNMUS = ("cagri_bol",)
MASKE = "\x03"   # maskeleme yıldızı: bolum.json'da "\\*" yazılır (vurgu işaretiyle karışmasın)


def altyazi_metni(metin: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]", "", metin.replace("\\*", MASKE))).strip()


def calistir(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"HATA: {' '.join(map(str, cmd))[:300]}\n{r.stderr[-2000:]}")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("bolum", type=Path)
    p.add_argument("--muzik", type=Path)
    p.add_argument("--altyazisiz", action="store_true")
    p.add_argument("--yalniz-kanca", action="store_true", help="bölümü yeniden çizmeden yalnızca açılış kancasını üret")
    a = p.parse_args()

    bolum = json.loads((a.bolum / "bolum.json").read_text(encoding="utf-8"))
    # Kanal standartları (bütün videolar): sinematik görüntü ve beyaz altyazı varsayılan; bolum.json'da kapatılabilir
    bolum.setdefault("sinematik", True)
    bolum.setdefault("altyazi_rengi", "beyaz")
    try:
        bolum_dogrula(bolum, a.bolum)
    except ValueError as e:
        sys.exit(f"bolum.json hatası: {e}")
    tmp = a.bolum / "cikti" / "parcalar"
    tmp.mkdir(parents=True, exist_ok=True)
    if a.yalniz_kanca:
        kanca_yap(a.bolum, bolum, json.loads((tmp / "cizelge.json").read_text()), a.bolum / "cikti" / "reel.mp4")
        return

    sesler = {r["no"]: visemler(str(a.bolum / f"ses_{r['no']}.mp3")) for r in bolum["replikler"]}
    c = cizelge(bolum, sesler)
    fps = c["fps"]
    (tmp / "cizelge.json").write_text(json.dumps(c))
    print(f"{len(c['replikler'])} replik, {c['toplam_kare']} kare ({c['toplam_kare'] / fps:.1f} sn)")

    kareler = tmp / "kareler"
    for eski in kareler.glob("*.jpg"):
        eski.unlink()
    if bolum.get("ultra"): os.environ["KARE_KALITE"] = "98"   # ultra kalite: kareler neredeyse kayıpsız
    calistir(["node", str(BURASI / "render.js"), str(tmp / "cizelge.json"), str(kareler)])

    # Ses: her replik kendi süresine kesilip boşluğuyla birleştirilir (karelerle birebir hizalı)
    girdiler, filtre = [], ""
    for i, r in enumerate(c["replikler"]):
        son = c["replikler"][i + 1]["bas"] if i + 1 < len(c["replikler"]) else c["toplam_kare"]
        girdiler += ["-i", str(a.bolum / f"ses_{r['no']}.mp3")]
        filtre += (f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{(r['bit'] - r['bas']) / fps:.4f},"
                   f"apad=whole_dur={(son - r['bas']) / fps:.4f}[s{i}];")
    n = len(c["replikler"])
    filtre += "".join(f"[s{i}]" for i in range(n)) + f"concat=n={n}:v=0:a=1[konusma]"
    ses = tmp / "ses.wav"
    calistir(["ffmpeg", "-y", *girdiler, "-filter_complex", filtre, "-map", "[konusma]", str(ses)])

    cmd = ["ffmpeg", "-y", "-framerate", str(fps), "-i", str(kareler / "%05d.jpg"), "-i", str(ses)]
    vf = "null"
    if bolum.get("sinematik"):
        # renk ayarı + film greni + köşe kararması + ince sinema bantları (altyazıdan önce: yazılar net kalsın)
        renk = ("scale=540:-2:flags=bilinear,scale=1080:1920:flags=bicubic,"     # 2003 TV/DV yumuşaklığı
                "eq=contrast=1.06:saturation=0.74:gamma=0.97,colorbalance=rs=0.02:gs=0.03:bs=0.04:rh=0.05:gh=0.03:bh=-0.04,"
                "rgbashift=rh=2:bh=-2,noise=alls=10:allf=t+u,"
                if bolum.get("renk") == "2003" else
                "eq=contrast=1.10:saturation=0.82:gamma=0.95,colorbalance=rs=-0.04:gs=0.0:bs=0.07:rh=0.03:bh=-0.02,"
                if bolum.get("renk") == "gece" else
                "eq=contrast=1.07:saturation=1.12:gamma=0.98,colorbalance=rs=0.04:gs=0.01:bs=-0.04,")
        vf = (renk +
              "vignette=PI/4.5,noise=alls=6:allf=t+u,"
              "drawbox=x=0:y=0:w=iw:h=84:color=black:t=fill,drawbox=x=0:y=ih-84:w=iw:h=84:color=black:t=fill")
    if not a.altyazisiz:
        ass = tmp / "altyazi.ass"
        r_sahne = {r["no"]: r.get("sahne", bolum.get("sahne")) for r in bolum["replikler"]}
        satirlar = [(r["bas"] / fps, r["bit"] / fps + 0.15, r["konusan"],
                     (ORTA if r_sahne.get(r["no"]) in BOLUNMUS else "") +   # bölünmüş ekranda iki panelin birleşim çizgisinde
                     re.sub(r"\*(.+?)\*", VURGU_AC + r"\1" + VURGU_KAPA, altyazi_metni(r["metin"])))
                    for r in c["replikler"] if r["konusan"] and altyazi_metni(r["metin"])]
        # üst üste binmesin (çakışan altyazı bir öncekinin altına itilir)
        satirlar = [(b0, min(b1, satirlar[i + 1][0] - 0.01) if i + 1 < len(satirlar) else b1, k, m)
                    for i, (b0, b1, k, m) in enumerate(satirlar)]
        ass_yaz(satirlar, ass, stil_haritasi(bolum), **YUVARLAK,
                **({"margin_v": 250, "hizalama": 8} if c["sahne"] == "salon"   # üstte, boş duvarın önünde (uzak çekim)
                   else {"margin_v": 380} if c["sahne"] in ("cocuk_odasi", "serif_ofisi", "saloon", "standup", "park", "cagri_ofis", "cagri_bol", "ev_cocuk", "ev_mutfak", "ev_yatak", "ev_oda", "ev_gece", "ev_dosek", "ayakta", "yol", "anlatim", "kisla", "kisla_on", "oda")   # altta, Reels düğmelerinin üstünde
                   else {"margin_v": 985} if c["sahne"] == "telefon"   # üst yarıda, masanın önünde
                   else {"margin_v": 230}))
        # repliğe bağlı ara yazılar: o repliğin süresince görünür (son replikte video sonuna kadar)
        ara = list(bolum.get("ara_yazilar", []))
        bilgi = {r["no"]: r for r in bolum["replikler"]}
        for i, r in enumerate(c["replikler"]):
            if bilgi[r["no"]].get("ara_yazi"):
                son_k = c["replikler"][i + 1]["bas"] if i + 1 < len(c["replikler"]) else c["toplam_kare"]
                ara.append({"bas": r["bas"] / fps + 0.15, "bit": son_k / fps, "metin": bilgi[r["no"]]["ara_yazi"]})
        ara_yazi_ekle(ass, ara)
        s = ass.read_text(encoding="utf-8")
        ass.write_text(s.replace(VURGU_AC, "{\\c" + VURGU_RENK + "&}").replace(VURGU_KAPA, "{\\c&H00FFFFFF&}").replace(MASKE, "*").replace(ORTA, "{\\an5\\pos(540,962)}"), encoding="utf-8")
        vf = (vf + "," if vf != "null" else "") + f"ass={ass}:fontsdir={BURASI / 'varliklar' / 'font'}"
    if a.muzik:
        cmd += ["-stream_loop", "-1", "-i", str(a.muzik), "-filter_complex",
                f"[0:v]{vf}[v];[2:a]volume=0.10[m];[1:a][m]amix=inputs=2:duration=first:normalize=0[a]",
                "-map", "[v]", "-map", "[a]"]
    else:
        cmd += ["-vf", vf, "-map", "0:v", "-map", "1:a"]
    son = a.bolum / "cikti" / "reel.mp4"
    kal = ["-preset", "slow", "-crf", "14", "-tune", "animation"] if bolum.get("ultra") else ["-preset", "medium", "-crf", "19"]
    cmd += ["-c:v", "libx264", *kal, "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "256k" if bolum.get("ultra") else "192k", "-ar", "48000", "-ac", "2", "-shortest",
            "-movflags", "+faststart", str(son)]
    calistir(cmd)
    print(f"Hazır: {son}")
    if bolum.get("kanca", True) is not False:
        kanca_yap(a.bolum, bolum, c, son)


def kanca_yap(klasor: Path, bolum: dict, c: dict, reel: Path) -> None:
    """Açılış kancası "Başa saralım" (bütün videolar): videonun EN KOMİK / EN TUHAF anı normal hızda →
    1,35 sn geri sarma → bölüm. bolum.json "kanca": replik no (bölümü hazırlarken en komik an seçilip yazılır).
    Yoksa otomatik: güçlü ifadeli (kızgın, şok, ünlem, sarsıntılı plan) ve en yüksek sesli replik. Çıktı: cikti/reel_kancali.mp4"""
    fps, tmp, v = c["fps"], klasor / "cikti" / "parcalar", BURASI / "varliklar" / "kanca"
    konusan = [r for r in c["replikler"] if r["konusan"]]
    if not konusan:
        return
    if isinstance(bolum.get("kanca"), int):
        no = bolum["kanca"]
    else:
        bilgi = {r["no"]: r for r in bolum["replikler"]}
        def puan(r):
            kar = c["kareler"][r["bas"]:r["bit"]]
            ses = sum(k["k"][r["konusan"]]["m"] for k in kar) / max(1, len(kar))
            b_ = bilgi[r["no"]]
            guclu = b_.get("ifade") in ("kizgin", "sok", "unlem") or b_.get("kamera") == "sarsinti"
            return (guclu, ses)
        no = max(konusan[:-1] or konusan, key=puan)["no"]
    r = next(x for x in c["replikler"] if x["no"] == no)
    bas, bit = r["bas"] / fps, min(r["bit"] / fps + 0.1, r["bas"] / fps + 5.0)
    ses = ["-c:a", "aac", "-ar", "48000", "-ac", "2"]
    calistir(["ffmpeg", "-y", "-ss", f"{bas:.3f}", "-to", f"{bit:.3f}", "-i", str(reel),
              "-c:v", "libx264", "-crf", "19", "-pix_fmt", "yuv420p", *ses, str(tmp / "kanca.mp4")])
    # Geri sarma: titreşimsiz, yumuşak. Görüntü tersten akar (hareket izli), renk hafif soluklaşır, kenarlar kararır;
    # üstte küçük "BAŞA SARALIM" etiketi (varliklar/kanca/etiket_yap.py) belirip kaybolur.
    calistir(["ffmpeg", "-y", "-t", f"{bit:.3f}", "-i", str(reel), "-loop", "1", "-i", str(v / "etiket.png"), "-i", str(v / "geri.wav"),
              "-filter_complex",
              "[0:v]reverse,setpts=PTS/2.6,fps=30,tmix=frames=4:weights=1 1 1 1,eq=saturation=0.6:brightness=-0.04,"
              "vignette=PI/3.6,trim=0:1.35,setpts=PTS-STARTPTS[g];"
              "[1:v]format=rgba,trim=0:1.35,setpts=PTS-STARTPTS,fade=t=in:st=0:d=0.15:alpha=1,fade=t=out:st=1.2:d=0.15:alpha=1[e];"
              "[g][e]overlay=0:0:shortest=1[v];"
              "[2:a]aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur=1.35,atrim=0:1.35[a]",
              "-map", "[v]", "-map", "[a]", "-r", str(fps), "-c:v", "libx264", "-crf", "19", "-pix_fmt", "yuv420p",
              *ses, str(tmp / "geri.mp4")])
    son = klasor / "cikti" / "reel_kancali.mp4"
    calistir(["ffmpeg", "-y", "-i", str(tmp / "kanca.mp4"), "-i", str(tmp / "geri.mp4"), "-i", str(reel), "-filter_complex",
              "[0:v][0:a][1:v][1:a][2:v][2:a]concat=n=3:v=1:a=1[v][a]", "-map", "[v]", "-map", "[a]",
              "-c:v", "libx264", "-crf", "19", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
              "-movflags", "+faststart", str(son)])
    print(f"Kancalı: {son} (kanca: replik {no})")


if __name__ == "__main__":
    main()
