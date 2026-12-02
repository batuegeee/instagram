# Çizgi Aile Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `bolum.json` + replik sesleri → 3 karakterli, konuşan, ifadeli, altyazılı 1080×1920 `reel.mp4`.

**Architecture:** Python bölümü kare kare bir zaman çizelgesine çevirir (kim konuşuyor, ağız şekli, ifade, poz, kamera);
Playwright bu çizelgeyi SVG sahnede kare kare çizip JPEG'e döker; ffmpeg sesleri, kareleri ve ASS altyazıyı birleştirir.

**Tech Stack:** Python 3 + numpy, pytest; Node + Playwright (önceden kurulu Chromium); ffmpeg (libass).

**Spec:** `docs/superpowers/specs/2026-12-02-cizgi-aile-design.md`

## Global Constraints
- Çıktı 1080×1920, 30 fps, H.264 yuv420p, AAC 48 kHz stereo, `+faststart`.
- Karakter kimlikleri: `husnu`, `nermin`, `mucahit` (ASCII). Görünen adlar: Hüsnü, Nermin, Mücahit.
- Ses dosyaları: `bolumler/NNN-isim/ses_<no>.mp3`; çıktı `bolumler/NNN-isim/cikti/reel.mp4`.
- Replikler arası boşluk 0,25 sn; replik sonunda ağız `X`.
- Ücretli hiçbir servis çağrılmaz; ses üretimi bu kodun dışında (ElevenLabs) yapılır.

## Review Focus
- Replikte ses dosyası yoksa: hangi numaranın eksik olduğunu söyleyen net hata (Task 2 testi).
- Bilinmeyen ifade/poz adı: render'dan önce adını söyleyen hata (Task 2 testi).
- Tamamen sessiz / çok kısa ses (<0,2 sn): çökmeden hep `X` (Task 1 testi).
- Türkçe karakterli altyazı (ğ, ş, İ, ı) ve virgül içeren metin ASS'te bozulmamalı (Task 4 testi).
- Konuşmayan karakterlerin ağzı kapalı kalmalı (Task 2 testi).

---

### Task 1: Ağız şekli çıkarıcı

**Files:**
- Create: `araclar/cizgi/visem.py` (deneme spike'ındaki algoritma, fonksiyona çevrilmiş)
- Test: `tests/test_visem.py`

**Interfaces:**
- Produces: `visemler(ses_yolu: str, fps: int = 30) -> list[dict]` — her kare `{"m": float 0..1, "s": "X"|"M"|"A"|"E"|"O"|"S"}`; uzunluk = `floor(süre*fps)`.

- [ ] Test: `test_sessizlik_hep_X` (1 sn sessiz wav → tüm `s=="X"`, `m<0.05`), `test_kisa_ses_cokmez` (0,1 sn → liste, hata yok), `test_ton_acik_agiz` (0,5 sn sessizlik + 1 sn 300 Hz ton → ton karelerinin %80'i `s!="X"`), `test_uzunluk` (2 sn → 60 kare). Wav'ları testte numpy + ffmpeg ile üret.
- [ ] Çalıştır, FAIL gör. Uygula (`np.percentile` için boş dizi korumasıyla). PASS gör. Commit.

### Task 2: Zaman çizelgesi

**Files:**
- Create: `araclar/cizgi/zamanla.py`, `araclar/cizgi/kutuphane.py` (ifade ve poz adlarının tek listesi: `IFADELER`, `POZLAR`)
- Test: `tests/test_zamanla.py`

**Interfaces:**
- Consumes: `visemler()`.
- Produces: `cizelge(bolum: dict, sesler: dict[int, list[dict]], fps=30) -> dict` →
  `{"fps", "toplam_kare", "replikler": [{"no","bas","bit","konusan","metin"}], "kareler": [{"t", "kamera": {"zoom","x","sarsinti"}, "k": {id: {"agiz","m","ifade","poz","bak"}}}]}`;
  `bolum_dogrula(bolum: dict, klasor: Path) -> None` (hata mesajıyla `ValueError`).
- bolum.json repliği: `{"no", "konusan", "metin", "ifade", "poz", "tepkiler": {id: {"ifade","poz"}}, "kamera": "genis"|"yakin"|"sarsinti"}`; sahne düzeyi: `"arka_plan"`, `"karakterler": [id...]`.

- [ ] Testler: `test_replik_zamanlari` (sesler 30 ve 45 kare → 2. replik başı = 30+boşluk(8) kare), `test_dinleyen_agiz_kapali`, `test_tepki_ifadesi_uygulanir`, `test_ifade_varsayilan_normal`, `test_eksik_ses_hatasi` (mesajda `ses_2.mp3`), `test_bilinmeyen_ifade_hatasi` (mesajda ifade adı).
- [ ] FAIL → uygula → PASS → commit.

### Task 3: Sahne ve karakterler (SVG + JS)

**Files:**
- Create: `araclar/cizgi/sahne.html` (arka planlar + `window.kare(durum)`), `araclar/cizgi/karakterler.js` (3 karakter SVG kurucuları; ortak ağız/göz/kaş/kol iskeleti, karaktere özel saç/kıyafet/oran), `araclar/cizgi/ifadeler.js`, `araclar/cizgi/render.js`
- Test: `tests/test_render.py` (Node'u çağıran duman testi)

**Interfaces:**
- Consumes: Task 2 kare biçimi; `kutuphane.py` adları (JS tarafında aynı adlar).
- Produces: `node araclar/cizgi/render.js <cizelge.json> <kare_klasoru> [--tek t1,t2]` → `00000.jpg…`.
- İfadeler (spec): normal, kizgin (kırmızı yüz + buhar), sok (göz fırlar, çene düşer), goz_devir, yan_bakis, sinsi, utanc (ter), aglama (şelale), mutlu, unlem, soru.
- Pozlar: dinlen, isaret, eller_havada, belde, yuz_kapat, el_salla, kafa_kasi, kollar_bagli.
- Yerleşim: Hüsnü sol, Nermin sağ, Mücahit ortada önde (daha küçük).

- [ ] Test: 3 karelik çizelgeyle render → 3 jpg, 1080×1920.
- [ ] Uygula; her ifade/poz için temas sayfası üretip gözle kontrol et. PASS → commit.

### Task 4: Bölüm üretici + altyazı

**Files:**
- Create: `araclar/cizgi/bolum_yap.py` (CLI: `python3 araclar/cizgi/bolum_yap.py bolumler/NNN-isim [--muzik x.mp3]`)
- Modify: `araclar/reel_yap.py` — `ass_yaz` içine `{`, `}` ve satır sonu kaçışı; stil adlarını karakter başına parametreleştir.
- Test: `tests/test_bolum_yap.py`

**Interfaces:**
- Consumes: Task 1–3.
- Produces: `cikti/reel.mp4`; altyazı rengi: Hüsnü beyaz, Nermin pembe, Mücahit sarı.

- [ ] Testler: `test_uctan_uca` (2 replikli bölüm, sentetik ton sesleri → mp4 var, süre ≈ ses toplamı + boşluklar ± 0,2 sn, 1080×1920), `test_turkce_altyazi_kacisi` (`"Ağ{la}, şş"` ASS satırında bozulmadan).
- [ ] FAIL → uygula → PASS → commit.

### Task 5: İlk bölüm

**Files:**
- Create: `bolumler/002-kumanda/bolum.json`, `karakterler/{husnu,nermin,mucahit}.md`
- Modify: `README.md`, `PROJE.md` (yeni yön)

- [ ] ~90 sn senaryo (kanca, tırmanma, punchline; v3 duygu etiketli) yaz → kanal sahibinin onayı.
- [ ] Onaydan sonra ElevenLabs'ta sesleri üret (kredi tahmini kullanıcıya söylenir), `ses_N.mp3` olarak indir.
- [ ] `bolum_yap.py` çalıştır, videoyu izle (temas sayfası), kanal sahibine gönder. Commit + push.
