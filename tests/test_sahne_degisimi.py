import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "araclar" / "cizgi"))
from zamanla import cizelge

SES = [{"s": "A", "m": 0.5}] * 10


def test_replik_kendi_sahnesini_secer_ve_konum_isinlanir():
    bolum = {"sahne": "anlatim", "karakterler": ["anlatici", "asker"], "bosluk_kare": 0, "replikler": [
        {"no": 1, "konusan": "anlatici", "metin": "a"},
        {"no": 2, "konusan": "asker", "metin": "b", "sahne": "oda", "konum": {"asker": 130}, "yuru": {"asker": 360}},
    ]}
    c = cizelge(bolum, {1: SES, 2: SES * 3})
    sahneler = [k["sahne"] for k in c["kareler"]]
    assert sahneler[0] == "anlatim" and sahneler[-1] == "oda"
    ilk_oda = next(k for k in c["kareler"] if k["sahne"] == "oda")
    assert ilk_oda["k"]["asker"]["x"] < 200          # yürümeden yerine kondu
    assert c["kareler"][-1]["k"]["asker"]["x"] > ilk_oda["k"]["asker"]["x"]   # sonra yürüdü
