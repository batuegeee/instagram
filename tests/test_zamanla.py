import pytest

from zamanla import cizelge, bolum_dogrula, BOSLUK_KARE


def V(n, s="A", m=0.8):
    return [{"m": m, "s": s} for _ in range(n)]


BOLUM = {
    "arka_plan": "salon",
    "karakterler": ["husnu", "nermin", "mucahit"],
    "replikler": [
        {"no": 1, "konusan": "husnu", "metin": "Kumanda nerede?", "ifade": "kizgin", "poz": "isaret",
         "tepkiler": {"mucahit": {"ifade": "sinsi"}}},
        {"no": 2, "konusan": "nermin", "metin": "Bana ne!", "kamera": "yakin"},
    ],
}


def test_replik_zamanlari():
    c = cizelge(BOLUM, {1: V(30), 2: V(45)})
    r = c["replikler"]
    assert r[0]["bas"] == 0 and r[0]["bit"] == 30
    assert BOSLUK_KARE == 8
    assert r[1]["bas"] == 30 + 8 and r[1]["bit"] == 30 + 8 + 45
    assert c["toplam_kare"] >= r[1]["bit"]


def test_dinleyen_agiz_kapali():
    c = cizelge(BOLUM, {1: V(30), 2: V(45)})
    k = c["kareler"][10]["k"]
    assert k["husnu"]["agiz"] == "A" and k["husnu"]["m"] == 0.8
    assert k["nermin"]["agiz"] == "X" and k["mucahit"]["agiz"] == "X"


def test_tepki_ifadesi_uygulanir():
    c = cizelge(BOLUM, {1: V(30), 2: V(45)})
    k = c["kareler"][10]["k"]
    assert k["husnu"]["ifade"] == "kizgin" and k["husnu"]["poz"] == "isaret"
    assert k["mucahit"]["ifade"] == "sinsi"
    assert k["nermin"]["bak"] == "husnu"


def test_ifade_varsayilan_normal():
    c = cizelge(BOLUM, {1: V(30), 2: V(45)})
    k = c["kareler"][50]["k"]
    assert k["nermin"]["ifade"] == "normal" and k["nermin"]["poz"] == "dinlen"
    assert c["kareler"][50]["kamera"]["zoom"] > 1


def test_eksik_ses_hatasi(tmp_path):
    (tmp_path / "ses_1.mp3").write_bytes(b"x")
    with pytest.raises(ValueError, match="ses_2.mp3"):
        bolum_dogrula(BOLUM, tmp_path)


def test_bilinmeyen_ifade_hatasi(tmp_path):
    for n in (1, 2):
        (tmp_path / f"ses_{n}.mp3").write_bytes(b"x")
    b = {**BOLUM, "replikler": [{**BOLUM["replikler"][0], "ifade": "uzaylı"}]}
    with pytest.raises(ValueError, match="uzaylı"):
        bolum_dogrula(b, tmp_path)


def test_yakin_kamera_sahne_disina_tasmaz():
    c = cizelge(BOLUM, {1: V(30), 2: V(45)})
    for k in c["kareler"]:
        z, x = k["kamera"]["zoom"], k["kamera"]["x"]
        assert x - 540 / z >= 10 and x + 540 / z <= 1070, (z, x)


def test_kamera_replik_basinda_keserek_gecer():
    c = cizelge(BOLUM, {1: V(30), 2: V(45)})
    bas = c["replikler"][1]["bas"]
    once, sonra = c["kareler"][bas - 1]["kamera"], c["kareler"][bas]["kamera"]
    assert once["zoom"] < 1.1 and sonra["zoom"] >= 1.35  # ara geçiş yok, doğrudan kesme


def test_plan_icinde_yavas_yaklasma():
    c = cizelge(BOLUM, {1: V(30), 2: V(45)})
    r = c["replikler"][1]
    z0, z1 = c["kareler"][r["bas"]]["kamera"]["zoom"], c["kareler"][r["bit"] - 1]["kamera"]["zoom"]
    assert z1 > z0 and z1 - z0 < 0.08


def test_bosluk_kare_ayarlanabilir():
    b = {**BOLUM, "bosluk_kare": 0}
    c = cizelge(b, {1: V(30), 2: V(45)})
    assert c["replikler"][1]["bas"] == 30


def test_sahne_adi_cizelgeye_aynen_gecer():
    c = cizelge({**BOLUM, "sahne": "araba"}, {1: V(30), 2: V(45)})
    assert c["sahne"] == "araba"
    assert "x" not in c["kareler"][0]["k"]["husnu"]


def test_bolunmus_ekranda_kamera_yakinlasmaz():
    c = cizelge({**BOLUM, "sahne": "telefon"}, {1: V(30), 2: V(45)})
    for k in c["kareler"]:
        assert k["kamera"]["zoom"] < 1.1 and k["kamera"]["x"] == 540
