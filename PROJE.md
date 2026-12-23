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
- 033'te (2026-12-23) bir kereliğine yapay zekâ 3D görselleri kullanıldı (`kn3d` sahnesi, ~1.260 kredi).
  Hareket/ağız oynatma denendi: ElevenLabs video ~3.670 kredi / 5 sn (indirimli), HF ücretsiz demolar kota/token
  sorunu verdi. **Kanal sahibinin kararı: sonraki bölümler yine 2D çizimle yapılır.**

## Ses: ElevenLabs (Starter, 40.000 kredi/ay)
| Karakter | Ses | voice_id |
|---|---|---|
| Hüsnü | Mad Scientist | `DUnzBkwtjRWXPr6wRbmL` |
| Nermin | Gamze | `Hr3W7yWIljG9YBJn39oK` |
| Mücahit | Zuu | `pDx8Z50wrzWlatwIixrm` |

Model `eleven_v3`, ≈ 1 kredi/karakter → 1,5 dk bölüm ≈ 1.000–1.300 kredi, ayda ~30 bölüm.

## Standart ayarlar (bütün videolarda otomatik)
`bolum_yap.py` bunları her bölümde kendiliğinden uygular:
- Sinematik görüntü: renk ayarı, film greni, köşe kararması, üstte ve altta sinema bantları.
- Altyazı: Baloo 2 ExtraBold, beyaz, kalın siyah kenar ve gölge; vurgular altın sarısı.
- Üst başlık (`"ust": true` ara yazı): aynı stil, üstten 330 px aşağıda.
- Konuşurken gövde sallanmaz; yalnızca hafif nefes ve kafa hareketi.
- Yakın plan mekânı da gösterir; sinematik yaklaşma için `"dolly"` kamera kullanılabilir.
- Açılış kancası "Başa saralım" otomatik üretilir: `cikti/reel_kancali.mp4` paylaşılacak dosyadır. Kancada videonun en komik / en tuhaf anı kullanılır: replik `"kanca": <replik no>` ile seçilir; yazılmazsa en güçlü ifadeli ve en yüksek sesli replik otomatik seçilir.
- Kapanış kartı "Tipler Sahada 👀" 104 punto.
- Eller insan eli, varsayılan duruşta kollar yanda sarkar.

## Kamera kuralı (bütün videolar için, kanal sahibinin isteği)
- Konuşan karakter **yakın planda**, kadrajda **yalnızca konuşan** görünür; plan çok sıkı değil, arkadaki mekân (pencere, eşyalar) da seçilir (`"kamera": "yakin"` / `"sarsinti"`).
- Belirli anlarda (açılış, büyük hareketler, iki karakterin etkileştiği anlar, kapanış) **geniş plan** ile herkes gösterilir (`"genis"`).
- İki kişiyi birlikte gösterip yaklaşan orta plan (`"iki"`) kullanılmaz; yazılsa da geniş plana çevrilir.
- Planlar arası doğrudan kesme; plan içinde en fazla %3 yavaş yaklaşma.

## Konuşma hareketi (bütün videolar için, örnek videoya göre)
- Konuşurken **gövde sallanmaz** (2026-12-07 güncellemesi, kanal sahibinin isteği): gövde sabit, yalnızca çok hafif nefes alır; kafa hecelerle hafifçe oynar.
- Ağlarken, kızgınken, mutluyken de gövde titremez, zıplamaz; duruş (çökme, yana eğilme) sabit kalır. Karakterler normal insan gibi durur: kafa yalnızca hecelerle çok hafif onaylar, mimik yüzden verilir. El sallama, baş kaşıma gibi bilinçli hareketler korunur.
- Eller sürekli değil, arada bir tek tek kalkıp iner. Diğer pozlarda poz korunur, kollar hafifçe ritim tutar.
- Komutan vb. konuşurken kafada "?" (ifade `soru`) gereksiz yere kullanılmaz.
- Hareket bir "konuşma zarfı" ile yumuşatılır: konuşma başlayınca hızla gelir, kelime aralarında kesilmez, susunca yavaşça söner.
- Kod: `araclar/cizgi/ifadeler.js` → `karakterUygula` (`kon`, `ritim`); zarf `render.js` → `gecisler`.

## Eller ve kollar (bütün videolar için)
- Bütün karakterlerin elleri insan eli gibi çizilir: avuç, dört parmak, vücuda bakan başparmak (`karakterler.js` → `insanEli`).
- Varsayılan duruşta (`dinlen`) kollar normal insan gibi iki yanda aşağı sarkar; eller göğse çekili durmaz.
- Başka pozlarda boştaki kol da yanda sarkar. Konuşurken arada bir ön kol dirsekten kalkıp iner.

## Hikâye anlatımı
- Anlatıcı olarak ayrı bir sivil karakter kullanılmaz. Olayı yaşayan karakter, olayın geçtiği mekânda kameraya dönerek anlatır.
- Sahnede yalnızca hikâyenin taraflarından konuşanlar konuşur; kalabalıktaki diğer karakterler sessiz kalır.

## Açılış kancası ("Başa saralım")
- Videonun **en komik / en tuhaf anı** (yaklaşık 2–5 sn) **normal hızda** gösterilir. Bu anı her bölümde Claude seçer, kanal sahibine sormadan (`"kanca": replik no`).
- Ardından yaklaşık 1,3 sn geri sarma gelir: kesit tersten ve hızlı, **titreşimsiz ve yumuşak** akar (hareket izli), renk hafif soluklaşır, kenarlar kararır. Kumlanma yok.
- Üstte, Instagram düğmelerinin hemen altında **küçük** koyu hap etiket: hardal sarısı çift üçgen simgesi ve **BAŞA SARALIM** yazısı; belirip kaybolur (`varliklar/kanca/etiket_yap.py`).
- Sonra bölüm baştan oynar.

## Yazı kuralı
- Altyazılar (2026-12-07'den itibaren): yuvarlak kalın **Baloo 2 ExtraBold** yazı tipi, beyaz, kalın siyah kenar ve hafif gölge; vurgulu kelimeler (`*kelime*`) altın sarısı #F2C744. Yazı tipi `araclar/cizgi/varliklar/font` (OFL).
- Üst başlık (`"ust": true`) altyazıyla aynı stilde, Instagram arayüzünün altında görünsün diye üstten 330 px aşağıda.
- Ortadaki ara yazılar hardal sarısı.
- Küfür / argo maskeleme: ilk harf kalır, gerisi yıldız (ör. "F****** s******!", "Vis***"). bolum.json'da maske yıldızı `\\*` yazılır (vurgu işaretiyle karışmasın).
- Kalabalık, tek mekânda geçen sahnelerde (ör. Saloon) kamera baştan sona geniş plan; konuşmacı değişiminde parlama/kesme yok. Darbe anları (şişe, yumruk, düşüş) kaynak sesteki gürültü anına kare kare oturtulur.
- Kapanış kartı "Tipler Sahada" yazısı 104 punto (Instagram'da ekrana sığsın).
- Gözyaşı gibi güçlü ifadeler bir bölümde bir kez kullanılır; tekrarında etkisini kaybeder.

## Açık konular
- [ ] Ücretli planda ticari kullanım/atıf koşullarını kontrol et
- [ ] Üretilen seslerin bu ortama indirilebildiğini ilk üretimde doğrula
- [ ] Yeni arka planlar (mutfak, araba, okul) ve yürüme/ayağa kalkma hareketleri
- [x] Superpowers eklentisi yüklü

## Yedek karakter: Selim
- `selim` (fotoğraftan çizilen karakter): uzun yüz, kısa saç, bıyık-sakal, sağ yanakta ben, turuncu fermuarlı siyah mont.
- Ara sıra skeçlerde kullanılır; kullanıcıya sormaya gerek yok.

## Kalabalık sahneler
- Başrol, kalabalıktaki diğer karakterlerle aynı boyda çizilir (kışlada `SAHNE_OLCEK` kisla 0.6).
- Kalabalık içinde konuşurken kamera başrolü takip planında (`"takip"`) ya da yakın planda çeker, izleyici kimin konuştuğunu anlar.

## Yedek stiller (denendi, şimdilik kullanılmıyor)
Kanal sahibi örnekleri gördü, "yedekte dursun" dedi. Dosyalar: `araclar/yedek_stiller/`.
- **Comic book** (`comic.py`): bölüm karelerinden çizgi roman sayfası üretir. Kalın mürekkep çizgisi, noktalı gölge, balon, Bangers fontu (Google Fonts, OFL; `font/` klasörüne indirilir).
- **3D ve claymation** (`uc_boyut_clay.py`): Blender (pip `bpy` 5.2, Python 3.13) ile oda sahnesi.
  - Çalıştırma: `python uc_boyut_clay.py [--yakin] [--clay] cikti.png`.
  - CPU'da kare başına yaklaşık 1,5–2,5 dk sürer.
  - Videoya geçmek için karakterlere iskelet eklemek ve ağız şekillerini (dudak senkronu) hazırlamak gerekir.
- Anime denemesi beğenilmedi, kaldırıldı.

## Tek karakterli sinematik kısa (011 Kar Tatili)
- Karakter `kerem`: tombul okul çocuğu, ponponlu bere, alnına itilmiş kayak gözlüğü, atkı, mavi şişme mont. Koltukta oturur.
- Sahne `cocuk_odasi`: gece çocuk odası, pencerede lapa lapa kar, abajur. Sıcak lamba ve soğuk pencere ışığı katmanları; yaklaşınca arka plan bulanıklaşır (alan derinliği).
- Kamera `dolly`: replik boyunca yavaşça yaklaşan sinematik plan, `"dolly": [başlangıç, bitiş]` zoom.
- Ara yazıda `"ust": true` verilirse başlık videonun üstünde sabit durur.
- Odada duvarda asılı BİM poşeti (poşet içinde poşet) var.
- Çekim, pencere ve yağan kar görünsün diye orta mesafeden yapılır (dolly zoom 1,03–1,26); `"sarsinti": true` dolly planına sarsıntı ekler.

## Stand-up formatı (014 ve sonrası)
- **KALICI (kanal sahibinin kararı): komik hikâye anlatıcısı videolarında anlatıcı karakter DEĞİŞMEZ.** `komedyen` (araclar/cizgi/karakterler.js) bütün bu videolarda aynen kullanılır; görünüşü sorulmadan değiştirilmez.
- **Kapak fotoğrafı her zaman anlatıcılı kare:** sahnede spot altında mikrofonla anlatıcı (tercihen gülme/kahkaha anı), önde arkası dönük izleyiciler, kare yakınlaştırılmaz (yazı yüzü kapatmasın). Üstte bölüm başlığı (Baloo 2 ExtraBold, beyaz + siyah kenar, vurgu altın #F2C744, üstten 330 px), videoyla aynı renk ayarı. Çıktı: `cikti/kapak.jpg`.
- **Anlatıcı (komedyen) sabit karakterdir**, sonraki stand-up videolarında da aynı kalır: orta yaşlı, tombul yanaklı, tepesi kel, yanlarda kırlaşmış saç, kısa bıyık ve kısa (uzun olmayan) sakal, tuğla rengi kazak. Kıyafeti istenirse değişebilir.
- Anlatıcı sahnede yürümez, ortada sabit durur; videoda en fazla 2–3 kez görünür ve araya izleyiciye gülme anları girer.
- **Hikâyedeki karakterler her videoda hikâyeye göre değişir**; her zaman sakallı olmaları gerekmez, anlatıcıya benzememeleri yeterli.
- Gerçekçi hareket (`"dogal": true`): kızarma/buhar/işaret/zıplama yok, hareketler ölçülü.
- Sahne geçişleri yumuşak (`"sahne_gecisi": true`); stand-up'ta "Başa saralım" kancası yok, "STAND UP" yazısı yok.
