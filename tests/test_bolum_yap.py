import json
import subprocess

from conftest import KOK
from reel_yap import ass_yaz
from bolum_yap import altyazi_metni

BOLUM_YAP = KOK / "araclar" / "cizgi" / "bolum_yap.py"


def _sure(yol):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                 "-of", "csv=p=0", str(yol)], capture_output=True, text=True).stdout)


def test_uctan_uca(tmp_path, ses):
    d = tmp_path / "001-test"
    d.mkdir()
    bolum = {"baslik": "Test", "karakterler": ["husnu", "nermin", "mucahit"], "replikler": [
        {"no": 1, "konusan": "husnu", "metin": "[shouting] Kumanda nerede?", "ifade": "kizgin"},
        {"no": 2, "konusan": "mucahit", "metin": "Bilmem baba.", "ifade": "sinsi", "kamera": "yakin"}]}
    (d / "bolum.json").write_text(json.dumps(bolum, ensure_ascii=False))
    ses("a.wav", [(0.2, None), (0.6, 300), (0.2, None)]).rename(d / "ses_1.mp3")
    ses("b.wav", [(0.5, 500)]).rename(d / "ses_2.mp3")
    r = subprocess.run(["python3", str(BOLUM_YAP), str(d)], capture_output=True, text=True, timeout=300)
    assert r.returncode == 0, r.stderr[-2000:]
    reel = d / "cikti" / "reel.mp4"
    assert reel.exists()
    # 1,0 sn + 0,5 sn ses + 8 kare boşluk + 20 kare son tutuş
    assert abs(_sure(reel) - (1.5 + 28 / 30)) < 0.2
    wh = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=width,height",
                         "-of", "csv=p=0", str(reel)], capture_output=True, text=True).stdout.strip()
    assert wh == "1080,1920"


def test_turkce_altyazi_kacisi(tmp_path):
    hedef = tmp_path / "a.ass"
    ass_yaz([(0, 1, "Ana", "Ağ{la}, şş\nİyi")], hedef)
    satir = [s for s in hedef.read_text(encoding="utf-8").splitlines() if s.startswith("Dialogue")][0]
    assert "Ağ\\{la\\}, şş\\NİYi".replace("Y", "y") in satir


def test_duygu_etiketleri_altyazidan_cikar():
    assert altyazi_metni("[shouting] Kumanda [laughs] nerede?") == "Kumanda nerede?"


def test_ust_hizali_altyazi(tmp_path):
    hedef = tmp_path / "u.ass"
    ass_yaz([(0, 1, "Ana", "x")], hedef, hizalama=8, margin_v=230)
    stil = [s for s in hedef.read_text(encoding="utf-8").splitlines() if s.startswith("Style:")][0]
    assert stil.split(",")[18] == "8" and stil.split(",")[21] == "230"
