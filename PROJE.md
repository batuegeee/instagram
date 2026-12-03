# Proje Kararları

## Format
- **Çizgi film ailesi:** Hüsnü (baba, 45), Nermin (anne, 42), Mücahit (oğul, 8).
- **Süre:** Bölüm ≈ 1,5 dakika (en fazla 3 dk). Üretim/paylaşım sıklığını kanal sahibi belirler.
- **Tarz:** Abartılı yüz ifadeleri, el-kol hareketleri, inişli çıkışlı duygulu konuşma.

## Görüntü: kodla 2D animasyon (ücretsiz)
SVG karakterler, tarayıcıda kare kare çizim (Playwright), ffmpeg montaj. Ayrıntı:
`docs/superpowers/specs/2026-12-02-cizgi-aile-design.md`.

Denenip bırakılan yollar (2026-12-01/02):
- Kaggle ücretsiz GPU (SDXL + SadTalker): GPU kuyruğu 1 günden uzun başlamadı.
- Hugging Face ücretsiz GPU demoları: girişsiz kota doldu.
- ElevenLabs lipsync: ~2.700 kredi / 5 sn; 1,5 dk bölüm Starter planı aşar.

## Ses: ElevenLabs (Starter, 40.000 kredi/ay)
| Karakter | Ses | voice_id |
|---|---|---|
| Hüsnü | Mad Scientist | `DUnzBkwtjRWXPr6wRbmL` |
| Nermin | Gamze | `Hr3W7yWIljG9YBJn39oK` |
| Mücahit | Zuu | `pDx8Z50wrzWlatwIixrm` |

Model `eleven_v3`, ≈ 1 kredi/karakter → 1,5 dk bölüm ≈ 1.000–1.300 kredi, ayda ~30 bölüm.

## Kamera kuralı (bütün videolar için, kanal sahibinin isteği)
- Konuşan karakter **sıkı yakın planda**, kadrajda **yalnızca konuşan** görünür (`"kamera": "yakin"` / `"sarsinti"`).
- Belirli anlarda (açılış, büyük hareketler, iki karakterin etkileştiği anlar, kapanış) **geniş plan** ile herkes gösterilir (`"genis"`).
- İki kişiyi birlikte gösterip yaklaşan orta plan (`"iki"`) kullanılmaz; yazılsa da geniş plana çevrilir.
- Planlar arası doğrudan kesme; plan içinde en fazla %3 yavaş yaklaşma.

## Yazı kuralı
- Altyazılar beyaz, vurgulu kelimeler (`*kelime*`) hardal sarısı. Ara yazılar hardal sarısı.
- Gözyaşı gibi güçlü ifadeler bir bölümde bir kez kullanılır; tekrarında etkisini kaybeder.

## Açık konular
- [ ] Ücretli planda ticari kullanım/atıf koşullarını kontrol et
- [ ] Üretilen seslerin bu ortama indirilebildiğini ilk üretimde doğrula
- [ ] Yeni arka planlar (mutfak, araba, okul) ve yürüme/ayağa kalkma hareketleri
- [x] Superpowers eklentisi yüklü

## Yedek karakter: Selim
- `selim` (fotoğraftan çizilen karakter): uzun yüz, kısa saç, bıyık-sakal, sağ yanakta ben, turuncu fermuarlı siyah mont.
- Ara sıra skeçlerde kullanılır; kullanıcıya sormaya gerek yok.
