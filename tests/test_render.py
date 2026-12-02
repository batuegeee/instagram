import json
import subprocess

from PIL import Image

from conftest import KOK
from zamanla import cizelge

RENDER = KOK / "araclar" / "cizgi" / "render.js"


def test_uc_kare_render(tmp_path):
    bolum = {"karakterler": ["husnu", "nermin", "mucahit"], "replikler": [
        {"no": 1, "konusan": "mucahit", "metin": "x", "ifade": "sinsi", "poz": "el_salla",
         "tepkiler": {"husnu": {"ifade": "kizgin", "poz": "belde"}, "nermin": {"ifade": "aglama"}}}]}
    c = cizelge(bolum, {1: [{"m": 0.9, "s": "A"}, {"m": 0.5, "s": "O"}, {"m": 0, "s": "X"}]})
    c["kareler"] = c["kareler"][:3]
    (tmp_path / "c.json").write_text(json.dumps(c))
    r = subprocess.run(["node", str(RENDER), str(tmp_path / "c.json"), str(tmp_path / "k")],
                       capture_output=True, text=True, timeout=120)
    assert r.returncode == 0, r.stderr
    kareler = sorted((tmp_path / "k").glob("*.jpg"))
    assert len(kareler) == 3
    assert Image.open(kareler[0]).size == (1080, 1920)
