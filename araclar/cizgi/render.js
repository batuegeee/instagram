// Kullanım: node render.js <cizelge.json> <kare_klasoru> [--tek 0,15,30]
// Çizelgedeki her kareyi sahne.html'de çizip JPEG olarak kaydeder.
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");

const GECIS_KARE = 9;      // ifade geçişi
const POZ_GECIS_KARE = 11; // kol pozu geçişi

function gecisler(kareler) {
  // Her karakter için: ifade/poz en son ne zaman değişti, öncesi neydi
  const durum = {}, sonuc = [];
  for (let i = 0; i < kareler.length; i++) {
    const g = {};
    for (const [id, d] of Object.entries(kareler[i].k)) {
      const s = durum[id] ||= { ifade: d.ifade, onceIfade: d.ifade, iBas: -99, poz: d.poz, oncePoz: d.poz, pBas: -99,
                                diz: !!d.diz, dBas: -99, kon: 0 };
      // Konuşma zarfı: konuşunca hızla 1'e çıkar, kelime aralarında yavaş söner (sallantı kesik kesik olmasın)
      const kn = d.agiz !== "X" || d.m > 0.05;
      s.kon = kn ? s.kon + (1 - s.kon) * 0.25 : s.kon * 0.94;
      if (!!d.diz !== s.diz) { s.diz = !!d.diz; s.dBas = i; }
      if (d.ifade !== s.ifade) { s.onceIfade = s.ifade; s.ifade = d.ifade; s.iBas = i; }
      if (d.poz !== s.poz) { s.oncePoz = s.poz; s.poz = d.poz; s.pBas = i; }
      const k = Math.min(1, (i - s.iBas) / GECIS_KARE), kp = Math.min(1, (i - s.pBas) / POZ_GECIS_KARE);
      const yum = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
      const dk = Math.min(1, (i - s.dBas) / 12), kd = yum(s.diz ? dk : 1 - dk);
      g[id] = { ifade: s.onceIfade, poz: s.oncePoz, k, kp: yum(kp), s: (i - s.iBas) / 30, kd, kon: s.kon };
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
  await p.evaluate(() => document.fonts.load("40px Baloo2EB"));
  await p.evaluate(d => { window.DOGAL = d; }, !!c.dogal);   // gerçekçi hareket modu (abartısız)
  await p.evaluate(([ids, s]) => kur(ids, s), [c.karakterler, c.sahne || "masa"]);
  await p.waitForTimeout(400);   // gömülü görsellerin (ör. 3D planlar) çözülmesi için
  const secili = bayrak === "--tek" ? tekler.split(",").map(Number) : c.kareler.map((_, i) => i);
  const t0 = Date.now();
  let aktif = c.sahne || "masa";
  for (let i = 0; i < c.kareler.length; i++) {
    const k = c.kareler[i];
    if (!secili.includes(i)) continue;
    if (k.sahne && k.sahne !== aktif) {   // repliğe göre sahne değişimi (sert kesme)
      aktif = k.sahne;
      await p.evaluate(([ids, s]) => kur(ids, s), [c.karakterler, aktif]);
      await p.waitForTimeout(150);   // gömülü görsellerin çözülmesi için
    }
    await p.evaluate(a => kare(a), { t: k.t, kamera: k.kamera, k: k.k, gecis: g[i], efekt: k.efekt || null, replik: k.replik, sahne: k.sahne, kesme: k.kesme, sahneGecis: k.sahne_gecis || null });
    await p.screenshot({ path: path.join(klasor, String(i).padStart(5, "0") + ".jpg"), type: "jpeg", quality: +(process.env.KARE_KALITE || 90) });
  }
  await b.close();
  console.error(`${secili.length} kare ${((Date.now() - t0) / 1000).toFixed(1)} sn`);
})().catch(e => { console.error(e); process.exit(1); });
