#!/usr/bin/env python3
"""
Bölüm klasöründeki sahne videolarını + seslendirmeleri birleştirip
Instagram Reels formatında (1080x1920, 30fps) altyazılı tek video üretir.

Klasörde beklenen dosyalar (bolum.json'daki sahne numaralarına göre):
    sahne_1.mp4  ses_1.mp3
    sahne_2.mp4  ses_2.mp3   ...
Video eksikse aynı numaralı sahne_N.png (durağan görsel, hafif zoom) kullanılır.

Kullanım:
    python3 araclar/reel_yap.py bolumler/001-husnu-amca-akilli-saat
    python3 araclar/reel_yap.py bolumler/001-... --muzik muzik.mp3
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path

W, H, FPS = 1080, 1920, 30
BOSLUK = 0.35  # her repliğin sonuna eklenen sessizlik (saniye)


def calistir(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit(f"HATA: {' '.join(cmd)}\n{r.stderr[-2000:]}")
    return r.stdout


def sure(dosya: Path) -> float:
    out = calistir(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                    "-of", "default=nw=1:nk=1", str(dosya)])
    return float(out.strip())


def zaman(t: float) -> str:
    h, m = int(t // 3600), int(t % 3600 // 60)
    return f"{h}:{m:02d}:{t % 60:05.2f}"


VARSAYILAN_STILLER = {"Ana": "&H00FFFFFF", "Saat": "&H0000E5FF"}


def ass_kacis(metin: str) -> str:
    return metin.replace("\\", "\\\\").replace("{", "\\{").replace("}", "\\}").replace("\n", "\\N")


def ass_yaz(satirlar, hedef: Path, stiller: dict | None = None, margin_v: int = 560, hizalama: int = 2,
            yazi_tipi: str = "DejaVu Sans", boyut: int = 64, kalin: int = -1, kenar: int = 6, golge: int = 2):
    """satirlar: [(başla_sn, bitir_sn, stil_adı, metin)]; stiller: {ad: ASS renk &HAABBGGRR}."""
    stiller = stiller or VARSAYILAN_STILLER
    stil_satirlari = "".join(
        f"Style: {ad},{yazi_tipi},{boyut},{renk},{renk},&H00000000,&H80000000,{kalin},0,0,0,100,100,0,0,1,{kenar},{golge},{hizalama},90,90,{margin_v},1\n"
        for ad, renk in stiller.items())
    # Reels arayüzü alt kısmı kapattığı için altyazı ortanın biraz altında.
    bas = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
{stil_satirlari}
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    with open(hedef, "w", encoding="utf-8") as f:
        f.write(bas)
        for bas_t, bit_t, stil, metin in satirlar:
            f.write(f"Dialogue: 0,{zaman(bas_t)},{zaman(bit_t)},{stil},,0,0,0,,{ass_kacis(metin)}\n")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("bolum", type=Path)
    p.add_argument("--muzik", type=Path, help="arka plan müziği (otomatik kısık)")
    p.add_argument("--altyazisiz", action="store_true")
    a = p.parse_args()

    bolum = json.loads((a.bolum / "bolum.json").read_text(encoding="utf-8"))
    tmp = a.bolum / "cikti" / "parcalar"
    tmp.mkdir(parents=True, exist_ok=True)

    parcalar, satirlar, t = [], [], 0.0
    for s in bolum["sahneler"]:
        n = s["no"]
        ses = a.bolum / f"ses_{n}.mp3"
        if not ses.exists():
            sys.exit(f"Eksik: {ses}")
        d = sure(ses) + BOSLUK
        vid, img = a.bolum / f"sahne_{n}.mp4", a.bolum / f"sahne_{n}.png"
        kadraj = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS},setsar=1"
        if vid.exists():
            giris = ["-stream_loop", "-1", "-i", str(vid)]
            vf = kadraj
        elif img.exists():
            giris = ["-loop", "1", "-i", str(img)]
            kare = int(d * FPS)
            vf = (f"scale={W*2}:{H*2}:force_original_aspect_ratio=increase,crop={W*2}:{H*2},"
                  f"zoompan=z='1+0.08*on/{kare}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={kare}:s={W}x{H}:fps={FPS},setsar=1")
        else:
            sys.exit(f"Sahne {n} için ne video ne görsel var")

        cikti = tmp / f"p{n}.mp4"
        calistir(["ffmpeg", "-y", *giris, "-i", str(ses), "-t", f"{d:.3f}",
                  "-map", "0:v", "-map", "1:a", "-vf", vf,
                  "-af", f"apad=pad_dur={BOSLUK}", "-c:v", "libx264", "-preset", "medium",
                  "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
                  "-ar", "48000", "-ac", "2", str(cikti)])
        parcalar.append(cikti)
        stil = "Saat" if s["konusan"] == "saat" else "Ana"
        satirlar.append((t, t + d - 0.1, stil, s["replik"]))
        t += d
        print(f"  sahne {n}: {d:.1f} sn")

    liste = tmp / "liste.txt"
    liste.write_text("".join(f"file '{x.resolve()}'\n" for x in parcalar))
    birlesik = tmp / "birlesik.mp4"
    calistir(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(liste),
              "-c", "copy", str(birlesik)])

    son = a.bolum / "cikti" / "reel.mp4"
    cmd = ["ffmpeg", "-y", "-i", str(birlesik)]
    vf = "null"
    if not a.altyazisiz:
        ass = tmp / "altyazi.ass"
        ass_yaz(satirlar, ass)
        vf = f"ass={ass}"
    if a.muzik:
        cmd += ["-stream_loop", "-1", "-i", str(a.muzik),
                "-filter_complex",
                f"[0:v]{vf}[v];[1:a]volume=0.12[m];[0:a][m]amix=inputs=2:duration=first:normalize=0[a]",
                "-map", "[v]", "-map", "[a]"]
    else:
        cmd += ["-vf", vf, "-c:a", "copy"]
    cmd += ["-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
            "-movflags", "+faststart", str(son)]
    calistir(cmd)
    print(f"\nHazır: {son}  ({t:.1f} sn)")


if __name__ == "__main__":
    main()
