import subprocess
import sys
from pathlib import Path

import numpy as np
import pytest

KOK = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(KOK / "araclar" / "cizgi"))
sys.path.insert(0, str(KOK / "araclar"))


def wav_yaz(yol: Path, parcalar, sr: int = 22050) -> Path:
    """parcalar: [(süre_sn, frekans_hz | None)] — None sessizlik."""
    seg = []
    for sure, frek in parcalar:
        n = int(sure * sr)
        if frek is None:
            seg.append(np.zeros(n))
        else:
            t = np.arange(n) / sr
            seg.append(0.5 * np.sin(2 * np.pi * frek * t))
    x = (np.concatenate(seg) * 32767).astype(np.int16)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1",
                    "-i", "-", str(yol)], input=x.tobytes(), check=True)
    return yol


@pytest.fixture
def ses(tmp_path):
    def yap(ad, parcalar):
        return wav_yaz(tmp_path / ad, parcalar)
    return yap
