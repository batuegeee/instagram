import pytest

from zamanla import cizelge, bolum_dogrula


def V(n):
    return [{"m": 0.5, "s": "A"} for _ in range(n)]


B = {"karakterler": ["husnu", "mucahit"], "replikler": [
    {"no": 1, "konusan": "mucahit", "metin": "a", "esya": {"mucahit": "dondurma_kutusu"}},
    {"no": 2, "konusan": "husnu", "metin": "b"},
    {"no": 3, "konusan": "mucahit", "metin": "c", "esya": {"mucahit": "fasulye_kutusu"}},
    {"no": 4, "konusan": "husnu", "metin": "d", "esya": {"mucahit": None}},
]}


def _esya(c, no):
    r = [x for x in c["replikler"] if x["no"] == no][0]
    return c["kareler"][r["bas"]]["k"]["mucahit"]["esya"]


def test_esya_sonraki_repliklerde_kalir_ve_degisir():
    c = cizelge(B, {1: V(10), 2: V(10), 3: V(10), 4: V(10)})
    assert _esya(c, 1) == "dondurma_kutusu"
    assert _esya(c, 2) == "dondurma_kutusu"
    assert _esya(c, 3) == "fasulye_kutusu"
    assert _esya(c, 4) is None
    assert c["kareler"][0]["k"]["husnu"]["esya"] is None


def test_bilinmeyen_esya_hatasi(tmp_path):
    (tmp_path / "ses_1.mp3").write_bytes(b"x")
    b = {**B, "replikler": [{**B["replikler"][0], "esya": {"mucahit": "uzay_gemisi"}}]}
    with pytest.raises(ValueError, match="uzay_gemisi"):
        bolum_dogrula(b, tmp_path)


def test_telefon_esyalari_ve_pozu_gecerli(tmp_path):
    (tmp_path / "ses_1.mp3").write_bytes(b"x")
    for esya in ("telefon", "telefon_mavi_tik", "telefon_emoji"):
        b = {"karakterler": ["nermin"], "replikler": [
            {"no": 1, "konusan": "nermin", "metin": "x", "poz": "telefona_bak", "esya": {"nermin": esya}}]}
        bolum_dogrula(b, tmp_path)
