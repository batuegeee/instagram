# Proje Kararları

## Format
- **Tek karakter serisi:** Hüsnü Amca'nın başına gelen komik olaylar (`karakterler/husnu-amca.md`).
- **Süre:** Bir video toplamda en fazla **3 dakika**. Gerekirse parça parça üretilir,
  parçaları kanal sahibi kendisi birleştirir.
- **Üretim/paylaşım sıklığı:** Kanal sahibi belirler.

## Görüntü tarzı: konuşan karakter (lipsync)
Her sahne için:
1. Referans görselden türetilmiş 9:16 fotogerçekçi kare (görsel üretimi)
2. Türkçe replik (`eleven_v3`, Ümit sesi)
3. Kare + ses → konuşan karakter videosu (lipsync modeli: OmniHuman / Creatify Aurora)
4. `araclar/reel_yap.py` ile birleştirme + altyazı

## ElevenLabs durumu (2026-12-01 kontrolü, plan yükseltmesi sonrası)
| | Durum |
|---|---|
| Plan | **Starter** — 40.000 kredi/ay |
| Video / lipsync modelleri | Açık |
| Görsel | Seedream 5 Pro ≈ 820, Gemini 3 Pro ≈ 1.220 kredi/görsel |
| Türkçe ses (`eleven_v3`) | 90 karakterlik replik ≈ 95 kredi (~1 kredi/karakter) |
| Lipsync (kare + ses → konuşan video), ~5 sn replik için tahmin | HeyGen Avatar 6 Turbo ≈ **2.700**, OmniHuman 1.5 ≈ 5.900, Creatify Aurora ≈ 6.000 |
| Metinden video, 5 sn (karşılaştırma) | Kling 3 Pro ≈ 5.100, Seedance 2.5 ≈ 14.000 |

Lipsync tahminleri ses üretilmeden alındı; gerçek fiyat replik süresine göre değişir.
İlk gerçek üretimde doğrulanacak.

**Bütçe hesabı (Starter, 40.000 kredi):** Konuşan sahne başına ≈ 2.700 (lipsync) + 95 (ses)
+ görsel (kare tekrar kullanılırsa sıfır). Ayda yaklaşık **12–14 konuşan sahne ≈ 1 dakika**
lipsync'li içerik. 3 dakikalık tamamen lipsync'li video bu planla mümkün değil
(~100.000+ kredi gerekir).

## Açık konular
- [x] Ücretli plana geçiş (Starter) — video/lipsync açık, fiyatlar ölçüldü
- [ ] Ücretli planda ticari kullanım/atıf koşullarını kontrol et (ücretsiz plan ticari kullanıma uygun değil)
- [ ] Üretilen dosyaların bu ortama indirilebildiğini ilk gerçek üretimde doğrula
      (ses önizleme sunucusu erişilebilir; `elevenlabsusercontent.com` şu an engelli)
- [ ] Saat karakteri için robotik ses seç (ya da ElevenLabs "Robot" ses efekti)
- [x] Superpowers eklentisi yüklü
