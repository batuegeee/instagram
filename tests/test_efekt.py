from zamanla import cizelge


def V(n):
    return [{"m": 0.5, "s": "A"} for _ in range(n)]


B = {"karakterler": ["sofor", "ozgur"], "replikler": [
    {"no": 1, "konusan": "sofor", "metin": "Seni de uyandırırım!"},
    {"no": 2, "konusan": None, "metin": "", "efekt": "kaza",
     "tepkiler": {"sofor": {"ifade": "sok"}, "ozgur": {"ifade": "sok"}}},
]}


def test_konusmasiz_efekt_replik_kimsenin_agzi_oynamaz():
    c = cizelge(B, {1: V(10), 2: V(30)})
    r = c["replikler"][1]
    k = c["kareler"][r["bas"] + 5]["k"]
    assert k["sofor"]["agiz"] == "X" and k["ozgur"]["agiz"] == "X"
    assert k["sofor"]["ifade"] == "sok"


def test_efekt_bilgisi_ve_suresi_karelerde():
    c = cizelge(B, {1: V(10), 2: V(30)})
    r = c["replikler"][1]
    e0, e5 = c["kareler"][r["bas"]]["efekt"], c["kareler"][r["bas"] + 15]["efekt"]
    assert e0 == {"ad": "kaza", "t": 0.0} and e5["t"] == 0.5
    assert c["kareler"][0]["efekt"] is None
