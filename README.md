# Komik Reels Stüdyosu 🎬

3D fotogerçekçi karakterlerle, Türkçe seslendirmeli komik Instagram Reels üretim hattı.

## Üretim hattı

| Adım | Ne yapılır | Araç |
|---|---|---|
| 1. Karakter | Karakter kartı + görsel kimlik prompt'u | `karakterler/*.md` |
| 2. Senaryo | En fazla 3 dk, gerekirse parçalara bölünür | `bolumler/NNN-isim/bolum.json` |
| 3. Görsel | Her sahne için 9:16 fotogerçekçi kare | ElevenLabs görsel üretimi |
| 4. Ses | Repliklerin Türkçe seslendirmesi (`eleven_v3`) | ElevenLabs TTS |
| 5. Lipsync | Kare + ses → konuşan karakter videosu | ElevenLabs lipsync (ücretli plan) |
| 6. Montaj | Klip + ses + altyazı → `reel.mp4` | `araclar/reel_yap.py` |

Kararlar ve hesap durumu: [`PROJE.md`](PROJE.md).

Claude Code'a "**001 numaralı bölümü üret**" demeniz yeterli: 3–5. adımları ElevenLabs
bağlantısı üzerinden yapıp dosyaları bölüm klasörüne koyar ve montajı çalıştırır.

## Montaj

```bash
python3 araclar/reel_yap.py bolumler/001-husnu-amca-akilli-saat
python3 araclar/reel_yap.py bolumler/001-husnu-amca-akilli-saat --muzik muzik.mp3
```

Klasörde `sahne_N.mp4` (yoksa `sahne_N.png`, otomatik yavaş zoom) ve `ses_N.mp3`
bulunmalı. Çıktı: `bolumler/.../cikti/reel.mp4` — 1080×1920, 30 fps, altyazılı.
Gereksinim: `ffmpeg` (libass ile), Python 3.

## Karakter tutarlılığı için kurallar

1. Karakter kartındaki **görsel kimlik** metnini her sahne prompt'unun başına aynen ekle.
2. İlk beğenilen görseli **referans** olarak kaydet; sonraki sahneleri ondan türet.
3. Her karaktere **tek bir sabit ses** (voice_id) ver.

## Komedi formülü (Reels için)

- **İlk 1,5 sn kanca:** karakter hemen bir iddia/problemle girer.
- **Tekrar + tırmanma:** aynı şaka 2-3 kez, her seferinde daha absürt.
- **Son satır = punchline**, ardından 0,5 sn tepki karesi (izleyici tekrar izlesin diye döngüye uygun bitir).
- Replikler kısa: sahne başına en fazla ~12 kelime.
- `[sighs]`, `[angry]`, `[whispers]`, `[laughs]` gibi v3 duygu etiketleri komik zamanlamayı güçlendirir.

## Yayın notu

Instagram, yapay zekâ ile üretilmiş gerçekçi içerik için **"AI ile oluşturuldu"** etiketini
bekler; paylaşırken etiketi açmanız önerilir.
