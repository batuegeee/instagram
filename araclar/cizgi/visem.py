"""Sesten kare başına ağız şekli + açıklık çıkarır (yazı gerekmez).

Şekiller: X dinlenme, M kapalı (m/b/p), A açık, E yayvan (e/i),
O yuvarlak (o/u/ö/ü), S dişler (s/ş/z/ç).
"""
import subprocess
import sys
import json

import numpy as np

SR = 22050


def _pcm(yol: str) -> np.ndarray:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", yol, "-ac", "1", "-ar", str(SR),
                          "-f", "s16le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768


def visemler(ses_yolu: str, fps: int = 30) -> list[dict]:
    x = _pcm(ses_yolu)
    hop, win = SR // fps, 1024
    n = int(len(x) / SR * fps)
    if n == 0:
        return []
    pad = np.pad(x, (win, win + hop))
    hann = np.hanning(win)
    f = np.fft.rfftfreq(win, 1 / SR)
    low, speech, sib_b = (f >= 250) & (f < 900), (f >= 250) & (f < 4000), (f >= 4500) & (f < 9000)

    db, cent, sib = np.zeros(n), np.zeros(n), np.zeros(n)
    for i in range(n):
        c = win + i * hop + hop // 2
        p = np.abs(np.fft.rfft(pad[c - win // 2:c + win // 2] * hann)) ** 2
        sp = p[speech].sum() + 1e-12
        db[i] = 10 * np.log10(sp + p[sib_b].sum() + 1e-12)
        cent[i] = (p[speech] * f[speech]).sum() / sp
        sib[i] = p[sib_b].sum() / (p[low].sum() + 1e-12)

    # Mutlak taban: gerçek sessizlik hiç açılmasın
    ust = max(np.percentile(db, 95), -40.0)
    alt = ust - 32
    acik = np.clip((db - alt) / (ust - alt), 0, 1)
    acik[db < -60] = 0
    sesli = acik > 0.3

    cv = cent[sesli & (sib < 1.5)]
    o_esik, e_esik = (np.percentile(cv, 30), np.percentile(cv, 72)) if len(cv) > 10 else (900, 1600)

    sekil = []
    for i in range(n):
        if not sesli[i]:
            sekil.append("X")
        elif sib[i] > 1.5:
            sekil.append("S")
        elif cent[i] < o_esik:
            sekil.append("O")
        elif cent[i] > e_esik:
            sekil.append("E")
        else:
            sekil.append("A")

    # Konuşma içindeki kısa sessizlik = dudak kapanması
    i = 0
    while i < n:
        if sekil[i] == "X":
            j = i
            while j < n and sekil[j] == "X":
                j += 1
            if i > 0 and j < n and j - i <= 4:
                sekil[i:j] = ["M"] * (j - i)
            i = j
        else:
            i += 1
    for i in range(1, n - 1):
        if sekil[i] != sekil[i - 1] and sekil[i] != sekil[i + 1]:
            sekil[i] = sekil[i - 1]

    y = np.zeros(n)
    for i, v in enumerate(acik):
        p = y[i - 1] if i else 0
        y[i] = p + (v - p) * (0.8 if v > p else 0.5)
    return [{"m": round(float(y[i]), 3), "s": sekil[i]} for i in range(n)]


if __name__ == "__main__":
    json.dump(visemler(sys.argv[1]), open(sys.argv[2], "w"))
