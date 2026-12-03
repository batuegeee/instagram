"""İfade, poz ve karakter adlarının tek listesi (JS tarafı aynı adları kullanır)."""

IFADELER = ["normal", "kizgin", "sok", "goz_devir", "yan_bakis", "sinsi", "utanc",
            "aglama", "mutlu", "unlem", "soru", "huzunlu"]
POZLAR = ["dinlen", "isaret", "eller_havada", "belde", "yuz_kapat", "el_salla",
          "kafa_kasi", "kollar_bagli", "telefona_bak", "telefon_kulak", "atar", "omza_el", "yalvar", "dur_isareti", "cep"]
KAMERALAR = ["genis", "yakin", "sarsinti", "iki"]
EFEKTLER = ["kaza", "durdurma", "kapanis", "vurgu", "kar_yuruyus"]  # konuşmasız özel sahneler
ESYALAR = ["dondurma_kutusu", "fasulye_kutusu", "telefon", "telefon_mavi_tik", "telefon_emoji", "kulak_telefonu", "ceza_defteri", "telefon_arama"]  # sol elde tutulan eşyalar

# Sahnedeki yatay konum (kamera yakınlaşması için)
KARAKTER_X = {"husnu": 270, "mucahit": 540, "nermin": 810, "sofor": 330, "ozgur": 790, "gorevli": 420, "arayan": 540, "polis": 880, "koylu": 200, "genc": 540, "selim": 540}
GORUNEN_AD = {"husnu": "Hüsnü", "nermin": "Nermin", "mucahit": "Mücahit", "sofor": "Rıza", "ozgur": "Özgür Bey", "gorevli": "Görevli", "arayan": "Dayı", "polis": "Amir", "koylu": "Sürücü", "selim": "Selim"}

# Kafa merkezinin ekrandaki yüksekliği (yakın planda kadrajı yüze oturtmak için)
KAFA_Y = {"husnu": 625, "nermin": 640, "mucahit": 1010, "sofor": 830, "ozgur": 600,
          "gorevli": 330, "arayan": 1290, "polis": 733, "koylu": 733, "selim": 625}
AYAKTA_KAFA_Y = {"mucahit": 986}   # diğerleri 733

# Ayakta (tam boy) sahnede varsayılan konumlar ve yürüme ayarları
AYAKTA_X = {"husnu": 235, "mucahit": 540, "nermin": 845, "polis": 880, "koylu": 200, "genc": 540, "selim": 540}
YURUME_HIZI = {"husnu": 320, "nermin": 320, "mucahit": 470, "polis": 300, "koylu": 330, "selim": 330}   # piksel/sn
ADIM_BOYU = {"husnu": 85, "nermin": 80, "mucahit": 60, "polis": 85, "koylu": 85, "selim": 85}        # yarım döngü başına piksel
