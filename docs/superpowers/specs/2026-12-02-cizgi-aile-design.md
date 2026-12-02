# Çizgi Aile — Tasarım

## Amaç
Instagram Reels için ~1,5 dakikalık, Türkçe seslendirmeli, komik çizgi film bölümleri.
Video tarafı tamamen ücretsiz; tek ücretli kalem ElevenLabs sesi (Starter, 40.000 kredi/ay).
Kanal sahibi kod/araçla uğraşmaz: senaryoyu onaylar, hazır `reel.mp4` alır.

## Hedefler
- 3 karakterli aile, abartılı komik yüz ifadeleri, el-kol hareketleri.
- İnişli çıkışlı, duygulu konuşma (bağırma, fısıltı, kahkaha, ağlamaklı).
- Konuşan karakterin ağzı sese göre hareket eder; diğerleri tepki verir.
- 9:16, 1080×1920, 30 fps, altyazılı.

## Hedef dışı
- 3D / fotogerçekçi görüntü, yapay zekâ video modelleri (ücretsiz GPU güvenilmez çıktı).
- Kare kare elle animasyon.

## Karakterler
| | Yaş | Görünüm | Kişilik | Ses (ElevenLabs) |
|---|---|---|---|---|
| **Hüsnü** (baba) | 45 | Göbekli, bıyıklı, hafif kır saçlı | Her şeyi bildiğini sanır, teknolojide beceriksiz, çabuk parlar | Mad Scientist — `DUnzBkwtjRWXPr6wRbmL` |
| **Nermin** (anne) | 42 | Bigudili, önlüklü | Dramatik, "Ben bu evde hizmetçi miyim?!" patlamaları | Gamze — `Hr3W7yWIljG9YBJn39oK` |
| **Mücahit** (çocuk) | 8 | Kocaman gözler, eksik diş | Ukala, haylaz, babasını ters köşeye yatırır | Zuu — `pDx8Z50wrzWlatwIixrm` |

Ses modeli `eleven_v3`; replikler duygu etiketleriyle yazılır (`[shouting]`, `[whispers]`,
`[laughs]`, `[crying]`, `[sarcastic]`, `[excited]` …). Bölüm başına ≈ 1.300 kredi.

## Yaklaşımlar
1. **Kodla 2D animasyon (seçildi):** SVG karakterler + tarayıcıda kare kare çizim (Playwright)
   + ffmpeg. Ücretsiz, sınırsız, karakter tutarlılığı kusursuz. Sınır: çizgi film görünümü.
2. Ücretsiz GPU'da yapay zekâ (Kaggle/Colab/Hugging Face + SDXL/SadTalker): denendi;
   Kaggle GPU kuyruğu başlamadı, HF ücretsiz kotası doldu, Colab kullanıcı emeği istiyor.
3. ElevenLabs lipsync: kaliteli ama ~2.700 kredi/5 sn; 1,5 dk bölüm planı aşar.

## Nasıl çalışır
- **Bölüm dosyası** (`bolumler/NNN-isim/bolum.json`): sahneler; her replikte konuşan,
  metin (duygu etiketli), konuşanın ifadesi/hareketi, dinleyenlerin tepkileri, kamera.
- **Ağız senkronu:** sesin frekansından kare başına 6 ağız şekli (X, M, A, E, O, S) +
  açıklık (`araclar/visem.py`, deneme spike'ından). Yazıya ihtiyaç duymaz.
- **İfade kütüphanesi:** normal, kızgın (kırmızı yüz + buhar), şok (göz fırlar, çene
  düşer), göz devirme, yan bakış, sinsi sırıtış, utanç (ter damlası), ağlama (şelale),
  mutlu, ünlem/soru işareti.
- **Hareket kütüphanesi:** omuz/dirsek eklemli kollar; işaret etme, eller havada,
  belde eller, yüzü kapatma, el sallama, kafa kaşıma vb. Pozlar arası yumuşak geçiş.
- **Sahne:** oturma odası/mutfak arka planları; 3 karakter yan yana, konuşana kamera
  yaklaşması, vurguda zoom/sarsıntı.
- **Montaj:** altyazı (konuşana göre renk), isteğe bağlı müzik → `cikti/reel.mp4`.

## Akış
1. Senaryoyu Claude yazar (kanca + tırmanma + punchline), kanal sahibi onaylar.
2. Sesler ElevenLabs'ta üretilir (kredi harcamadan önce onay).
3. Render + montaj burada; `reel.mp4` kanal sahibine gönderilir.

## Kurucuya bırakılanlar
Çizim ayrıntıları, poz açıları, renkler, ağız eşikleri, kod yapısı.
