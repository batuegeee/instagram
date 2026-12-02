#!/usr/bin/env python3
"""Çizgi aile bölümü üretir: bolum.json + ses_N.mp3 → cikti/reel.mp4

Kullanım:
    python3 araclar/cizgi/bolum_yap.py bolumler/002-kumanda [--muzik muzik.mp3] [--altyazisiz]
"""
import argparse
import json
import re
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


def altyazi_metni(metin: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]", "", metin)).strip()


def calistir(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"HATA: {' '.join(map(str, cmd))[:300]}\n{r.stderr[-2000:]}")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("bolum", type=Path)
    p.add_argument("--muzik", type=Path)
    p.add_argument("--altyazisiz", action="store_true")
    a = p.parse_args()

    bolum = json.loads((a.bolum / "bolum.json").read_text(encoding="utf-8"))
    try:
        bolum_dogrula(bolum, a.bolum)
    except ValueError as e:
        sys.exit(f"bolum.json hatası: {e}")
    tmp = a.bolum / "cikti" / "parcalar"
    tmp.mkdir(parents=True, exist_ok=True)

    sesler = {r["no"]: visemler(str(a.bolum / f"ses_{r['no']}.mp3")) for r in bolum["replikler"]}
    c = cizelge(bolum, sesler)
    fps = c["fps"]
    (tmp / "cizelge.json").write_text(json.dumps(c))
    print(f"{len(c['replikler'])} replik, {c['toplam_kare']} kare ({c['toplam_kare'] / fps:.1f} sn)")

    kareler = tmp / "kareler"
    for eski in kareler.glob("*.jpg"):
        eski.unlink()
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
    if not a.altyazisiz:
        ass = tmp / "altyazi.ass"
        ass_yaz([(r["bas"] / fps, r["bit"] / fps + 0.15, r["konusan"], altyazi_metni(r["metin"]))
                 for r in c["replikler"] if r["konusan"] and altyazi_metni(r["metin"])], ass, STILLER,
                **({"margin_v": 240, "hizalama": 8} if c["sahne"] == "ayakta"
                   else {"margin_v": 985} if c["sahne"] == "telefon"   # üst yarıda, masanın önünde
                   else {"margin_v": 230}))
        vf = f"ass={ass}"
    if a.muzik:
        cmd += ["-stream_loop", "-1", "-i", str(a.muzik), "-filter_complex",
                f"[0:v]{vf}[v];[2:a]volume=0.10[m];[1:a][m]amix=inputs=2:duration=first:normalize=0[a]",
                "-map", "[v]", "-map", "[a]"]
    else:
        cmd += ["-vf", vf, "-map", "0:v", "-map", "1:a"]
    son = a.bolum / "cikti" / "reel.mp4"
    cmd += ["-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", "-shortest",
            "-movflags", "+faststart", str(son)]
    calistir(cmd)
    print(f"Hazır: {son}")


if __name__ == "__main__":
    main()
