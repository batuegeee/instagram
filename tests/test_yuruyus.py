import pytest

from zamanla import cizelge, bolum_dogrula


def V(n):
    return [{"m": 0.5, "s": "A"} for _ in range(n)]


AYAKTA = {
    "sahne": "ayakta",
    "karakterler": ["husnu", "nermin", "mucahit"],
    "baslangic": {"mucahit": -250},
    "replikler": [
        {"no": 1, "konusan": "mucahit", "metin": "x", "yuru": {"mucahit": 540}},
        {"no": 2, "konusan": "husnu", "metin": "y", "kamera": "yakin"},
    ],
}


def test_yuruyen_karakter_hedefe_ilerler():
    c = cizelge(AYAKTA, {1: V(90), 2: V(30)})
    xs = [k["k"]["mucahit"]["x"] for k in c["kareler"]]
    assert xs[0] == -250 and xs[-1] == 540
    assert all(b >= a for a, b in zip(xs, xs[1:]))
    assert c["kareler"][10]["k"]["mucahit"]["adim"] is not None
    assert c["kareler"][-1]["k"]["mucahit"]["adim"] is None
    assert c["sahne"] == "ayakta"


def test_duran_karakter_varsayilan_yerinde():
    c = cizelge(AYAKTA, {1: V(90), 2: V(30)})
    assert {k["k"]["husnu"]["x"] for k in c["kareler"]} == {235}
    assert all(k["k"]["husnu"]["adim"] is None for k in c["kareler"])


def test_masa_sahnesinde_konum_yok():
    b = {**AYAKTA, "sahne": "masa", "replikler": [{"no": 1, "konusan": "husnu", "metin": "x"}]}
    c = cizelge(b, {1: V(10)})
    assert "x" not in c["kareler"][0]["k"]["husnu"]


def test_yakin_kamera_konusani_takip_eder():
    b = {**AYAKTA, "baslangic": {"husnu": 700}}
    c = cizelge(b, {1: V(90), 2: V(30)})
    bas = c["replikler"][1]["bas"]
    assert c["kareler"][bas]["kamera"]["x"] > 540


def test_yuru_bilinmeyen_karakter_hatasi(tmp_path):
    for n in (1, 2):
        (tmp_path / f"ses_{n}.mp3").write_bytes(b"x")
    b = {**AYAKTA, "replikler": [{"no": 1, "konusan": "husnu", "metin": "x", "yuru": {"dede": 100}}]}
    with pytest.raises(ValueError, match="dede"):
        bolum_dogrula(b, tmp_path)


def test_konusan_ekran_disindaysa_genis_plan():
    b = {**AYAKTA, "replikler": [{"no": 1, "konusan": "mucahit", "metin": "x", "kamera": "yakin",
                                  "yuru": {"mucahit": 540}}]}
    c = cizelge(b, {1: V(90)})
    assert c["kareler"][0]["kamera"]["zoom"] < 1.1          # henüz kapıda: geniş plan
    assert c["kareler"][80]["kamera"]["zoom"] >= 1.35       # içeri girince yakın plan


def test_ayakta_kamera_sahne_disina_tasmaz_dikeyde():
    c = cizelge(AYAKTA, {1: V(90), 2: V(30)})
    for k in c["kareler"]:
        z, y = k["kamera"]["zoom"], k["kamera"]["y"]
        assert 900 - y * z <= 0 and 900 + (1920 - y) * z >= 1920, (z, y)
