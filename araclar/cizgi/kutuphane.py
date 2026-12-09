"""İfade, poz ve karakter adlarının tek listesi (JS tarafı aynı adları kullanır)."""

IFADELER = ["normal", "kizgin", "sok", "goz_devir", "yan_bakis", "sinsi", "utanc",
            "aglama", "mutlu", "unlem", "soru", "huzunlu"]
POZLAR = ["dinlen", "isaret", "eller_havada", "belde", "yuz_kapat", "el_salla",
          "kafa_kasi", "kollar_bagli", "telefona_bak", "telefon_kulak", "atar", "omza_el", "yalvar", "dur_isareti", "cep", "masaya_yaslan", "mikrofon", "masada"]
KAMERALAR = ["genis", "yakin", "sarsinti", "iki", "takip", "dolly"]
EFEKTLER = ["kaza", "durdurma", "kapanis", "vurgu", "kar_yuruyus", "giris", "ayakkabi_vur", "tokat_kaldir", "sise_vur", "sarhos_kalk", "oraya", "kov", "yuru", "fotr", "yumruk", "at1", "at2", "park_giris", "kopek_gelir", "kaz", "kovala", "kac", "gel", "uzakta", "kahkaha", "tebessum", "kikir", "birak", "yatak_yat", "yatak_cok", "dandik", "dus_iki", "kimilda", "dus_sirayla", "duruyor", "sarsil_dus", "bacak_indir", "kizgin_otur", "dosek", "yan_koymus", "yalandan", "servis_gel"]  # konuşmasız özel sahneler
ESYALAR = ["dondurma_kutusu", "fasulye_kutusu", "telefon", "telefon_mavi_tik", "telefon_emoji", "kulak_telefonu", "ceza_defteri", "telefon_arama", "ayakkabi_kulak", "sise", "sise_kirik", "mikrofon"]  # sol elde tutulan eşyalar

# Sahnedeki yatay konum (kamera yakınlaşması için)
KARAKTER_X = {"gamze": 540, "hasan": 540, "husnu": 270, "mucahit": 540, "nermin": 810, "sofor": 330, "ozgur": 790, "gorevli": 420, "arayan": 540, "polis": 880, "koylu": 200, "genc": 540, "selim": 540, "patron": 680, "anlatici": 540, "asker": 540, "komutan": 540, "kerem": 540, "osmanli": 230, "serif": 540, "kovboy": 860, "sarhos": 330, "kumarbaz": 330, "velet": 900, "sakalli": 120, "komedyen": 540, "oglan": 470, "komsu": 780, "baba": 300, "operator": 540, "huseyin": 540, "karisi": 540, "servisci": 760}
GORUNEN_AD = {"gamze": "Gamze", "hasan": "Hasan Bey", "husnu": "Hüsnü", "nermin": "Nermin", "mucahit": "Mücahit", "sofor": "Rıza", "ozgur": "Özgür Bey", "gorevli": "Görevli", "arayan": "Dayı", "polis": "Amir", "koylu": "Sürücü", "selim": "Selim", "patron": "Patron", "anlatici": "Anlatıcı", "asker": "Asker", "komutan": "Komutan", "kerem": "Kerem", "osmanli": "Aziz", "serif": "Şerif", "kovboy": "Kovboy", "sarhos": "Sarhoş", "kumarbaz": "Kumarbaz", "velet": "Velet", "sakalli": "Sakallı", "komedyen": "Komedyen", "oglan": "Oğlan", "komsu": "Komşu", "baba": "Baba", "operator": "Operatör", "huseyin": "Hüseyin", "karisi": "Hanım", "servisci": "Servisçi"}

# Kafa merkezinin ekrandaki yüksekliği (yakın planda kadrajı yüze oturtmak için)
KAFA_Y = {"husnu": 625, "nermin": 640, "mucahit": 1010, "sofor": 830, "ozgur": 600,
          "gorevli": 330, "arayan": 1290, "polis": 733, "koylu": 733, "selim": 625, "patron": 640, "anlatici": 625, "asker": 625, "komutan": 625, "kerem": 930, "osmanli": 625, "serif": 625, "kovboy": 625, "sarhos": 625, "kumarbaz": 625, "velet": 625, "sakalli": 625, "komedyen": 625, "oglan": 625, "komsu": 625, "baba": 625, "operator": 625, "gamze": 625, "hasan": 625, "huseyin": 625, "karisi": 625, "servisci": 625}
AYAKTA_KAFA_Y = {"operator": 757, "gamze": 757, "karisi": 757, "mucahit": 986, "kerem": 986, "patron": 901, "velet": 1110, "oglan": 1220}   # diğerleri 733

# Ayakta (tam boy) sahnede varsayılan konumlar ve yürüme ayarları
AYAKTA_X = {"gamze": 540, "hasan": 540, "husnu": 235, "mucahit": 540, "nermin": 845, "polis": 880, "koylu": 200, "genc": 540, "selim": 540, "patron": 680, "anlatici": 540, "asker": 540, "komutan": 540, "osmanli": 230, "serif": 540, "kovboy": 860, "sarhos": 330, "kumarbaz": 330, "velet": 900, "sakalli": 120, "komedyen": 540, "oglan": 470, "komsu": 780, "baba": 300, "operator": 540, "huseyin": 540, "karisi": 540, "servisci": 760}
YURUME_HIZI = {"gamze": 300, "hasan": 300, "husnu": 320, "nermin": 320, "mucahit": 470, "polis": 300, "koylu": 330, "selim": 330, "patron": 250, "anlatici": 320, "asker": 320, "komutan": 320, "osmanli": 300, "serif": 300, "kovboy": 210, "sarhos": 300, "kumarbaz": 320, "velet": 300, "sakalli": 300, "komedyen": 320, "oglan": 600, "komsu": 300, "baba": 320, "operator": 300, "huseyin": 300, "karisi": 300, "servisci": 260}   # piksel/sn
ADIM_BOYU = {"gamze": 80, "hasan": 85, "husnu": 85, "nermin": 80, "mucahit": 60, "polis": 85, "koylu": 85, "selim": 85, "patron": 62, "anlatici": 85, "asker": 85, "komutan": 85, "osmanli": 85, "serif": 85, "kovboy": 90, "sarhos": 80, "kumarbaz": 85, "velet": 60, "sakalli": 85, "komedyen": 85, "oglan": 70, "komsu": 85, "baba": 85, "operator": 80, "huseyin": 85, "karisi": 80, "servisci": 85}        # yarım döngü başına piksel
