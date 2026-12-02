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


def test_iki_kisilik_plan_ikisinin_ortasina_bakar():
    c = cizelge(YOL, {1: V(90), 2: V(10), 3: V(10), 4: V(10)})
    son = c["kareler"][85]
    xs = [son["k"]["koylu"]["x"], son["k"]["polis"]["x"]]
    assert abs(son["kamera"]["x"] - sum(xs) / 2) < 40
    assert 1.1 < son["kamera"]["zoom"] < 1.3


def test_diz_cokme_durumu_kalir_ve_kalkar():
    c = cizelge(YOL, {1: V(90), 2: V(10), 3: V(10), 4: V(10)})
    r = {x["no"]: x for x in c["replikler"]}
    diz = lambda no: c["kareler"][r[no]["bas"]]["k"]["koylu"]["diz"]
    assert diz(1) is False and diz(2) is True and diz(3) is True and diz(4) is False
