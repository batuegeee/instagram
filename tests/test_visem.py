from visem import visemler


def test_sessizlik_hep_X(ses):
    k = visemler(str(ses("s.wav", [(1.0, None)])))
    assert k and all(x["s"] == "X" for x in k)
    assert all(x["m"] < 0.05 for x in k)


def test_kisa_ses_cokmez(ses):
    k = visemler(str(ses("k.wav", [(0.1, 300)])))
    assert isinstance(k, list)


def test_ton_acik_agiz(ses):
    k = visemler(str(ses("t.wav", [(0.5, None), (1.0, 300)])))
    ton = k[18:42]
    assert sum(x["s"] != "X" for x in ton) >= 0.8 * len(ton)


def test_uzunluk(ses):
    assert len(visemler(str(ses("u.wav", [(2.0, 300)])))) == 60
