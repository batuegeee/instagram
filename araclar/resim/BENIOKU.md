# Resimden konuşan karakter (yedek yöntem)

Tek bir hazır çizimden (kullanım hakkı bizde olan görsel) kısa konuşan karakter videosu.

1. `temizle.py <girdi.jpg> <cikis/temiz.png>`: görselin üstüne gömülü alt yazıyı siler (bant y 960–1080, beyaz/sarı yazı). Bandı görsele göre ayarla.
2. `oynat.py <klasör>`: `<klasör>/temiz.png` + `<klasör>/ses.wav` → `<klasör>/k/NNNNN.jpg`.
   - Çene sesin şiddetine göre açılır (Y0/Y1 satırları, `maske` ve `agiz` elipsleri ağız konumuna göre ayarlanır).
   - ~3 sn'de bir göz kırpar (`kirp` içindeki göz kutuları ve `ten` rengi ayarlanır).
   - Yavaş yakınlaşma, 1080x1920 çıktı.
3. Kareler + ses + ASS alt yazı: bizim sinematik grade ve siyah bant ffmpeg zinciriyle birleştirilir.

Sınır: kol/vücut hareketi yok; bunun için her karakterden birkaç poz gerekir.
