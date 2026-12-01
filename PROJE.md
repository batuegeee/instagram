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

## ElevenLabs durumu (2026-12-01 kontrolü)
| | Durum |
|---|---|
| Plan | **Ücretsiz** (10.000 kredi/ay) — ücretli plana geçilecek |
| Video / lipsync modelleri | Ücretsiz planda kapalı (hiçbir video modeli listelenmiyor) |
| Görsel | Açık — Seedream 5 Pro ≈ 820, Gemini 3 Pro ≈ 1.220 kredi/görsel |
| Türkçe ses (`eleven_v3`) | Açık — 90 karakterlik replik ≈ 95 kredi (~1 kredi/karakter) |
| Ses efekti, müzik | Açık |

**Kaba bütçe:** 3 dakikalık bir videoda ~2.500–3.000 karakter konuşma (≈3.000 kredi)
+ sahne başına bir görsel + lipsync maliyeti. Lipsync fiyatı plan yükseltilince
tahmin aracıyla ölçülecek.

## Açık konular
- [ ] Ücretli plana geçiş → ardından video modellerinin açıldığını ve lipsync fiyatını kontrol et
- [ ] Ücretli planda ticari kullanım/atıf koşullarını kontrol et (ücretsiz plan ticari kullanıma uygun değil)
- [ ] Üretilen dosyaların bu ortama indirilebildiğini ilk gerçek üretimde doğrula
      (ses önizleme sunucusu erişilebilir; `elevenlabsusercontent.com` şu an engelli)
- [ ] Saat karakteri için robotik ses seç (ya da ElevenLabs "Robot" ses efekti)
- [ ] Superpowers eklentisinin yeni oturumda yüklendiğini doğrula
