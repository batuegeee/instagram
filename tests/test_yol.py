from zamanla import cizelge


def V(n):
    return [{"m": 0.5, "s": "A"} for _ in range(n)]


YOL = {"sahne": "yol", "karakterler": ["koylu", "polis"], "baslangic": {"koylu": -300},
       "replikler": [
           {"no": 1, "konusan": "koylu", "metin": "a", "yuru": {"koylu": 420}, "kamera": "iki"},
           {"no": 2, "konusan": "koylu", "metin": "b", "diz": {"koylu": True}},
           {"no": 3, "konusan": "polis", "metin": "c"},
           {"no": 4, "konusan": "koylu", "metin": "d", "diz": {"koylu": False}}]}


def test_yol_sahnesinde_konum_ve_yurume_var():
    c = cizelge(YOL, {1: V(90), 2: V(10), 3: V(10), 4: V(10)})
    assert c["sahne"] == "yol"
    assert c["kareler"][0]["k"]["koylu"]["x"] == -300
    assert c["kareler"][0]["k"]["koylu"]["adim"] is not None


def test_iki_kisilik_plan_artik_genis_plandir():
    # Kanal kuralı: iki kişilik orta plan kullanılmaz; "iki" yazılsa da geniş plan
    c = cizelge(YOL, {1: V(90), 2: V(10), 3: V(10), 4: V(10)})
    assert c["kareler"][85]["kamera"]["zoom"] < 1.1


def test_yakin_planda_yalnizca_konusan_gorunur():
    b = {**YOL, "baslangic": {"koylu": 200, "polis": 880},
         "replikler": [{"no": 1, "konusan": "polis", "metin": "a", "kamera": "yakin"},
                       {"no": 2, "konusan": "koylu", "metin": "b", "kamera": "yakin"}]}
    c = cizelge(b, {1: V(10), 2: V(10)})
    for no, digeri in ((1, 200), (2, 880)):
        kam = [k for k in c["kareler"] if k["replik"] == no][0]["kamera"]
        sol, sag = kam["x"] - 540 / kam["zoom"], kam["x"] + 540 / kam["zoom"]
        assert sag < digeri - 150 or sol > digeri + 150, (no, kam)


def test_diz_cokunce_yakin_plan_asagi_bakar():
    b = {**YOL, "baslangic": {"koylu": 200, "polis": 880},
         "replikler": [{"no": 1, "konusan": "koylu", "metin": "a", "kamera": "yakin"},
                       {"no": 2, "konusan": "koylu", "metin": "b", "kamera": "yakin", "diz": {"koylu": True}}]}
    c = cizelge(b, {1: V(10), 2: V(10)})
    y1 = c["kareler"][0]["kamera"]["y"]; y2 = c["kareler"][-1]["kamera"]["y"]
    assert y2 > y1 + 100


def test_diz_cokme_durumu_kalir_ve_kalkar():
    c = cizelge(YOL, {1: V(90), 2: V(10), 3: V(10), 4: V(10)})
    r = {x["no"]: x for x in c["replikler"]}
    diz = lambda no: c["kareler"][r[no]["bas"]]["k"]["koylu"]["diz"]
    assert diz(1) is False and diz(2) is True and diz(3) is True and diz(4) is False


def test_gizli_karakter_sadece_o_replikte_gizli():
    b = {**YOL, "replikler": [{"no": 1, "konusan": None, "metin": "", "efekt": "durdurma", "gizli": ["koylu"]},
                              {"no": 2, "konusan": "koylu", "metin": "a"}]}
    c = cizelge(b, {1: V(10), 2: V(10)})
    assert c["kareler"][0]["k"]["koylu"]["gizli"] is True
    assert c["kareler"][-1]["k"]["koylu"]["gizli"] is False


def test_efekt_repliginde_kamera_odaklanabilir():
    b = {**YOL, "baslangic": {"koylu": 200, "polis": 900},
         "replikler": [{"no": 1, "konusan": None, "metin": "", "efekt": "vurgu", "kamera": "yakin", "kamera_odak": "polis"}]}
    c = cizelge(b, {1: V(10)})
    assert c["kareler"][0]["kamera"]["zoom"] >= 1.35 and c["kareler"][0]["kamera"]["x"] > 600
