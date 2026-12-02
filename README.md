# Komik Reels Stüdyosu 🎬

Hüsnü, Nermin ve Mücahit'ten oluşan çizgi film ailesiyle, Türkçe seslendirmeli komik
Instagram Reels (≈1,5 dk) üretim hattı. Video tarafı tamamen ücretsiz; ses ElevenLabs.

## Üretim hattı

| Adım | Ne yapılır | Araç |
|---|---|---|
| 1. Senaryo | Replikler + duygu etiketleri + ifade/poz/kamera | `bolumler/NNN-isim/bolum.json` |
| 2. Ses | Her replik `ses_N.mp3` (`eleven_v3`, karakterin sesi) | ElevenLabs |
| 3. Animasyon | Ağız senkronu, ifadeler, kol hareketleri, kamera | `araclar/cizgi/` |
| 4. Montaj | Kareler + ses + renkli altyazı → `reel.mp4` | `araclar/cizgi/bolum_yap.py` |

Kararlar: [`PROJE.md`](PROJE.md) · Tasarım: [`docs/superpowers/specs/2026-12-02-cizgi-aile-design.md`](docs/superpowers/specs/2026-12-02-cizgi-aile-design.md)

Claude Code'a "**002 numaralı bölümü üret**" demeniz yeterli.

## Karakterler
- [Hüsnü](karakterler/husnu.md) — baba, 45 · ses: Mad Scientist
- [Nermin](karakterler/nermin.md) — anne, 42 · ses: Gamze
- [Mücahit](karakterler/mucahit.md) — oğul, 8 · ses: Zuu

## bolum.json
```json
{"no": 1, "konusan": "husnu", "metin": "[shouting] Kumanda nerede?!",
 "ifade": "kizgin", "poz": "isaret", "kamera": "sarsinti",
 "tepkiler": {"nermin": {"ifade": "goz_devir"}, "mucahit": {"ifade": "sinsi"}}}
```
- **İfadeler:** normal, kizgin, sok, goz_devir, yan_bakis, sinsi, utanc, aglama, mutlu, unlem, soru
- **Pozlar:** dinlen, isaret, eller_havada, belde, yuz_kapat, el_salla, kafa_kasi, kollar_bagli
- **Kamera:** genis, yakin (konuşana yaklaşır), sarsinti — planlar arası doğrudan kesme
- **Sahne:** `"sahne": "masa"` (yemek masası, belden yukarı) veya `"ayakta"` (tam boy oda, yürüyüş)
- **Yürüyüş (ayakta):** `"baslangic": {"mucahit": -260}` ilk konum (ekran dışı olabilir);
  replikte `"yuru": {"husnu": 400}` → karakter o x konumuna yürür (0–1080 ekran içi)
- **Eşya:** replikte `"esya": {"mucahit": "dondurma_kutusu"}` → sol elde tutar, sonraki repliklerde de elde kalır; `null` bırakır.
  Eşyalar: dondurma_kutusu, fasulye_kutusu
- `[...]` etiketleri sesin tonunu belirler, altyazıda görünmez.

## Üretim
```bash
python3 araclar/cizgi/bolum_yap.py bolumler/002-dondurma-kutusu
python3 araclar/cizgi/bolum_yap.py bolumler/002-dondurma-kutusu --muzik muzik.mp3
```
Gereksinim: Python 3 + numpy, Node + Playwright (Chromium), ffmpeg (libass). Testler: `python3 -m pytest tests`.

## Komedi formülü
- **İlk 1,5 sn kanca:** bağırış/problemle gir.
- **Tırmanma:** pazarlık, abartı, her replikte bir basamak daha absürt.
- **Punchline + ters köşe**, ardından tepki karesi.
- Duygu etiketleri (`[shouting]`, `[whispers]`, `[crying]`, `[laughs]`, `[sarcastic]`) inişli çıkışlı konuşma sağlar.

## Yayın notu
Yapay zekâ sesi kullanıldığı için Instagram'da **"AI ile oluşturuldu"** etiketini açmanız önerilir.
