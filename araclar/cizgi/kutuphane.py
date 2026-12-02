"""İfade, poz ve karakter adlarının tek listesi (JS tarafı aynı adları kullanır)."""

IFADELER = ["normal", "kizgin", "sok", "goz_devir", "yan_bakis", "sinsi", "utanc",
            "aglama", "mutlu", "unlem", "soru"]
POZLAR = ["dinlen", "isaret", "eller_havada", "belde", "yuz_kapat", "el_salla",
          "kafa_kasi", "kollar_bagli", "telefona_bak"]
KAMERALAR = ["genis", "yakin", "sarsinti"]
EFEKTLER = ["kaza"]  # konuşmasız özel sahneler
ESYALAR = ["dondurma_kutusu", "fasulye_kutusu", "telefon", "telefon_mavi_tik", "telefon_emoji"]  # sol elde tutulan eşyalar

# Sahnedeki yatay konum (kamera yakınlaşması için)
KARAKTER_X = {"husnu": 270, "mucahit": 540, "nermin": 810, "sofor": 330, "ozgur": 790}
GORUNEN_AD = {"husnu": "Hüsnü", "nermin": "Nermin", "mucahit": "Mücahit", "sofor": "Rıza", "ozgur": "Özgür Bey"}

# Ayakta (tam boy) sahnede varsayılan konumlar ve yürüme ayarları
AYAKTA_X = {"husnu": 235, "mucahit": 540, "nermin": 845}
YURUME_HIZI = {"husnu": 320, "nermin": 320, "mucahit": 470}   # piksel/sn
ADIM_BOYU = {"husnu": 85, "nermin": 80, "mucahit": 60}        # yarım döngü başına piksel
