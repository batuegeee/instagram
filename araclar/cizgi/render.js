// Kullanım: node render.js <cizelge.json> <kare_klasoru> [--tek 0,15,30]
// Çizelgedeki her kareyi sahne.html'de çizip JPEG olarak kaydeder.
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");

const GECIS_KARE = 9;      // ifade geçişi
const POZ_GECIS_KARE = 11; // kol pozu geçişi
const KAMERA_YUMUSAK = 0.18;

function gecisler(kareler) {
  // Her karakter için: ifade/poz en son ne zaman değişti, öncesi neydi
  const durum = {}, sonuc = [];
  for (let i = 0; i < kareler.length; i++) {
    const g = {};
    for (const [id, d] of Object.entries(kareler[i].k)) {
      const s = durum[id] ||= { ifade: d.ifade, onceIfade: d.ifade, iBas: -99, poz: d.poz, oncePoz: d.poz, pBas: -99 };
      if (d.ifade !== s.ifade) { s.onceIfade = s.ifade; s.ifade = d.ifade; s.iBas = i; }
      if (d.poz !== s.poz) { s.oncePoz = s.poz; s.poz = d.poz; s.pBas = i; }
      const k = Math.min(1, (i - s.iBas) / GECIS_KARE), kp = Math.min(1, (i - s.pBas) / POZ_GECIS_KARE);
      const yum = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
      g[id] = { ifade: s.onceIfade, poz: s.oncePoz, k, kp: yum(kp) };
    }
    sonuc.push(g);
  }
  return sonuc;
}

(async () => {
  const [, , girdi, klasor, bayrak, tekler] = process.argv;
  const c = JSON.parse(fs.readFileSync(girdi));
  fs.mkdirSync(klasor, { recursive: true });
  const g = gecisler(c.kareler);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto("file://" + path.join(__dirname, "sahne.html"));
  await p.evaluate(ids => kur(ids), c.karakterler);
  const secili = bayrak === "--tek" ? tekler.split(",").map(Number) : c.kareler.map((_, i) => i);
  let kam = { ...c.kareler[0].kamera };
  const t0 = Date.now();
  for (let i = 0; i < c.kareler.length; i++) {
    const k = c.kareler[i];
    // kamera hedefe yumuşakça gitsin
    for (const a of ["zoom", "x"]) kam[a] += (k.kamera[a] - kam[a]) * KAMERA_YUMUSAK;
    kam.sarsinti = k.kamera.sarsinti;
    if (!secili.includes(i)) continue;
    await p.evaluate(a => kare(a), { t: k.t, kamera: kam, k: k.k, gecis: g[i] });
    await p.screenshot({ path: path.join(klasor, String(i).padStart(5, "0") + ".jpg"), type: "jpeg", quality: 90 });
  }
  await b.close();
  console.error(`${secili.length} kare ${((Date.now() - t0) / 1000).toFixed(1)} sn`);
})().catch(e => { console.error(e); process.exit(1); });
