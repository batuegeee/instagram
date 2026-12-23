// İfade ve poz tabloları + bir karakterin bir karedeki durumunu SVG'ye uygulama.
// kas: [açı (+ iç uç aşağı), dikey kayma], kapak: 0..1, gozOlcek, bebek: [x, y, ölçek], dinlenAgiz
const IFADE = {
  normal:    { kas: [0, 0],    kapak: .12, gozOlcek: 1,    bebek: [0, 0, 1],    agiz: "duz" },
  kizgin:    { kas: [24, 10],  kapak: .35, gozOlcek: 1,    bebek: [0, 2, .8],   agiz: "kizgin", kizil: .55, buhar: 1, salla: 1 },
  sok:       { kas: [-6, -34], kapak: 0,   gozOlcek: 1.38, bebek: [0, 0, .5],   agiz: "sok", zipla: 1 },
  goz_devir: { kas: [-4, -14], kapak: .3,  gozOlcek: 1,    bebek: [6, -22, .9], agiz: "yamuk", kas2Ek: -14 },
  yan_bakis: { kas: [12, 4],   kapak: .55, gozOlcek: 1,    bebek: [20, 4, .9],  agiz: "yamuk" },
  sinsi:     { kas: [16, 2],   kapak: .5,  gozOlcek: 1,    bebek: [14, 2, .9],  agiz: "sirit", kas2Ek: -16 },
  utanc:     { kas: [-18, -6], kapak: .2,  gozOlcek: 1,    bebek: [0, 6, .8],   agiz: "titrek", ter: 1, yanak: .85 },
  aglama:    { kas: [-24, -8], kapak: .45, gozOlcek: 1,    bebek: [0, 4, .9],   agiz: "aglama", gozyasi: 1 },
  mutlu:     { kas: [-6, -12], kapak: 0,   gozOlcek: 1.05, bebek: [0, 0, 1],    agiz: "gulumse", yanak: .7, altkapak: .3 },
  unlem:     { kas: [-6, -30], kapak: 0,   gozOlcek: 1.25, bebek: [0, 0, .6],   agiz: "sok", isaret: "!", zipla: 1 },
  huzunlu:   { kas: [-16, -4], kapak: .42, gozOlcek: 1,    bebek: [0, 9, .9],   agiz: "duz", yanak: .15 },
  uyku:      { kas: [-4, 4],   kapak: 1,   gozOlcek: 1,    bebek: [0, 0, 1],    agiz: "duz" },
  uykulu:    { kas: [-8, 2],   kapak: .62, gozOlcek: 1,    bebek: [0, 4, .9],   agiz: "yamuk" },
  soru:      { kas: [6, 0],    kapak: .15, gozOlcek: 1,    bebek: [8, -8, 1],   agiz: "yamuk", kas2Ek: -26, isaret: "?", egim: 8 },
};
// [üst kol, ön kol] açıları; pozitif = dışa/yukarı. sol / sag ayrı.
const POZ = {
  dinlen:       { sol: [7, -6],  sag: [7, -6] },
  isaret:       { sol: [7, -6],  sag: [148, 30], sagParmak: 1, sallaSag: 6 },
  anlat:        { sol: [7, -6],  sag: [34, 78], sallaSag: 2 },   // gerçekçi modda "isaret" yerine: el karşıya doğru açık
  eller_havada: { sol: [62, 84],   sag: [62, 84], salla: 5 },
  belde:        { sol: [42, -128], sag: [42, -128] },
  yuz_kapat:    { sol: [168, 112], sag: [168, 112] },
  el_salla:     { sol: [7, -6],  sag: [150, 6], sallaSag: 22 },
  kafa_kasi:    { sol: [7, -6],  sag: [172, 128], sallaSag: 8 },
  kollar_bagli: { sol: [24, -118], sag: [30, -110] },
  atar:         { sol: [96, 70],   sag: [96, 70], salla: 34 },
  omza_el:      { sol: [7, -6],  sag: [105, -27] },
  yalvar:       { sol: [34, -150], sag: [34, -150] },
  masaya_yaslan: { sol: [26, -6], sag: [26, -6] },
  mikrofon: { sol: [14, -150], sag: [7, -6] },   // sol elde mikrofon ağız hizasında; sağ el jest yapar   // arkası dönük, elleri masada, hafif öne eğik
  dur_isareti:  { sol: [7, -6],  sag: [122, 62] },
  cep:          { sol: [3, -4],    sag: [3, -4] },
  telefon_kulak: { sol: [129, 94], sag: [7, -6] },
  telefona_bak: { sol: [6, -100], sag: [7, -6] },
  masada: { sol: [32, 30], sag: [32, 30] },   // masada oturan: kollar dışa açık, eller masada (göğüs boş kalır)
};
const AGIZ_SEKIL = ["X", "M", "A", "E", "O", "S"];
const DINLEN_AGIZ = ["duz", "kizgin", "sok", "yamuk", "sirit", "titrek", "aglama", "gulumse"];

function refAl(g) {
  const q = s => g.querySelector(s), qa = s => [...g.querySelectorAll(s)];
  const r = {
    g, nefes: q(".nefes"), kafa: q(".kafa"), kas1: q(".kas1"), kas2: q(".kas2"),
    gozler: qa(".goz").map(e => ({ e, cx: +e.dataset.cx, cy: +e.dataset.cy, bebek: e.querySelector(".bebek"),
      kapak: e.querySelector(".kapak"), alt: e.querySelector(".altkapak"), cizgi: e.querySelector(".kapakCizgi"),
      r: +e.querySelector("ellipse").getAttribute("rx") })),
    agiz: {}, dinlen: {}, acik: qa(".acik"), kizillik: q(".kizillik"), yanak: qa(".yanak"), ter: q(".ter"),
    gozyasi: q(".gozyasi"), damla: q(".damla"), buhar: q(".buhar"), puf1: q(".puf1"), puf2: q(".puf2"),
    isaret: q(".isaret"), isaretYazi: q(".isaretYazi"), ofke: q(".ofke"),
    kolSol: { ust: q(".kolSol .ust"), alt: q(".kolSol .alt"), parmak: q(".kolSol .parmak") },
    kolSag: { ust: q(".kolSag .ust"), alt: q(".kolSag .alt"), parmak: q(".kolSag .parmak") },
    baz: g.getAttribute("transform"),
    esya: q(".kolSol .esya"), esyaTurleri: Object.fromEntries(qa(".kolSol .esya > g > g").map(e => [e.getAttribute("class").slice(2), e])),
    bacakKok: [q(".bacakSol"), q(".bacakSag")],
    bacakSol: { uyluk: q(".bacakSol .uyluk"), diz: q(".bacakSol .diz") },
    bacakSag: { uyluk: q(".bacakSag .uyluk"), diz: q(".bacakSag .diz") },
  };
  for (const s of AGIZ_SEKIL) r.agiz[s] = q(".m-" + s);
  for (const s of DINLEN_AGIZ) r.dinlen[s] = q(".r-" + s);
  return r;
}

const L = (a, b, k) => a + (b - a) * k;
const ara = (a, b, k) => ({   // iki ifade arası yumuşak geçiş (sayısal alanlar)
  kas: [L(a.kas[0], b.kas[0], k), L(a.kas[1], b.kas[1], k)], kapak: L(a.kapak, b.kapak, k),
  gozOlcek: L(a.gozOlcek, b.gozOlcek, k), bebek: a.bebek.map((v, i) => L(v, b.bebek[i], k)),
  kas2Ek: L(a.kas2Ek || 0, b.kas2Ek || 0, k), kizil: L(a.kizil || 0, b.kizil || 0, k),
  yanak: L(a.yanak ?? .4, b.yanak ?? .4, k), egim: L(a.egim || 0, b.egim || 0, k),
  altkapak: L(a.altkapak || 0, b.altkapak || 0, k),
  agiz: k < .5 ? a.agiz : b.agiz, buhar: k < .5 ? a.buhar : b.buhar, ter: k < .5 ? a.ter : b.ter,
  gozyasi: k < .5 ? a.gozyasi : b.gozyasi, isaret: k < .5 ? a.isaret : b.isaret,
  salla: b.salla, zipla: b.zipla,
});

// d: {agiz, m, ifade, poz, bak}, onceki: bir önceki ifade/poz adı ve geçiş oranı k (0..1)
function karakterUygula(r, d, t, gecis, bakX, kendiX) {
  const f = ara(IFADE[gecis.ifade] || IFADE.normal, IFADE[d.ifade], gecis.k);
  const DG = typeof window !== "undefined" && window.DOGAL;   // gerçekçi mod: kızarma/buhar/işaret/zıplama yok, hareketler ölçülü
  if (DG) { f.kizil = 0; f.buhar = 0; f.isaret = 0; f.ter = 0; f.zipla = 0; f.salla = 0; f.gozOlcek = 1 + (f.gozOlcek - 1) * 0.35; f.egim *= 0.4; }
  // gerçekçi öfke (doğal mod): kaş arası çatılır, alın ve burun kırışır, gözler kısılır, yüz hafif kızarır
  const ofke = DG ? (d.ifade === "kizgin" ? (gecis.ifade === "kizgin" ? 1 : gecis.k) : gecis.ifade === "kizgin" ? 1 - gecis.k : 0) : 0;
  if (r.ofke) r.ofke.setAttribute("opacity", ofke.toFixed(3));
  if (ofke) { f.kapak = L(f.kapak, 0.16, ofke); f.altkapak = Math.max(f.altkapak, 0.12 * ofke); f.bebek = [f.bebek[0], f.bebek[1], L(f.bebek[2], 0.62, ofke)]; f.kas = [f.kas[0] + 4 * ofke, f.kas[1] + 4 * ofke]; }   // gözler açık ama sert bakar
  const pozAd = n => DG && n === "isaret" ? "anlat" : n;
  const p0 = POZ[pozAd(gecis.poz)] || POZ.dinlen, p1 = POZ[pozAd(d.poz)], kp = gecis.kp;
  const konusuyor = d.agiz !== "X" || d.m > 0.05;

  // Gözler: kırpma (karaktere göre faz kaydır), bakış yönü
  const faz = (t + kendiX / 300) % 3.4, kirp = faz < 0.15 ? Math.sin(faz / 0.15 * Math.PI) : 0;
  const bakYon = bakX == null ? Math.sin(t * 0.7) * 4 : Math.max(-14, Math.min(14, (bakX - kendiX) / 20));
  for (const [i, gz] of r.gozler.entries()) {
    const s = f.gozOlcek;
    gz.e.setAttribute("transform", `translate(${gz.cx} ${gz.cy}) scale(${s}) translate(${-gz.cx} ${-gz.cy})`);
    const ss = gz.e.dataset.sasi ? gz.e.dataset.sasi.split(",").map(Number) : [0, 0];   // şaşı göz: bebek sabit kayık
    const bx = f.bebek[0] + bakYon * (ss[0] ? 0.25 : 1) + ss[0];
    gz.bebek.setAttribute("transform", `translate(${bx} ${f.bebek[1] + ss[1]}) translate(${gz.cx} ${gz.cy}) scale(${f.bebek[2]}) translate(${-gz.cx} ${-gz.cy})`);
    const kap = Math.min(1, f.kapak + kirp);
    const h = kap * gz.r * 2;
    gz.kapak.setAttribute("height", h + 4);
    gz.cizgi.setAttribute("y1", gz.cy - gz.r + h); gz.cizgi.setAttribute("y2", gz.cy - gz.r + h);
    const ah = f.altkapak * gz.r;
    gz.alt.setAttribute("y", gz.cy + gz.r - ah); gz.alt.setAttribute("height", ah + 4);
  }
  // Kaşlar
  const kx = r.kas1.getAttribute("transform").match(/translate\(([-\d.]+) ([-\d.]+)\)/);
  const k1x = r.kas1._x ?? (r.kas1._x = +kx[1]), ky = r.kas1._y ?? (r.kas1._y = +kx[2]);
  const titre = d.ifade === "kizgin" && !DG ? Math.sin(t * 40) * 1.5 : 0;
  r.kas1.setAttribute("transform", `translate(${k1x} ${ky + f.kas[1] + titre}) rotate(${f.kas[0]})`);
  r.kas2.setAttribute("transform", `translate(${-k1x} ${ky + f.kas[1] + f.kas2Ek + titre}) scale(-1 1) rotate(${f.kas[0] + (f.kas2Ek ? -8 : 0)})`);

  // Ağız: konuşurken visem, değilse ifadenin dinlenme ağzı
  for (const s of AGIZ_SEKIL) r.agiz[s].setAttribute("opacity", konusuyor && d.agiz === s ? 1 : 0);
  for (const s of DINLEN_AGIZ) r.dinlen[s].setAttribute("opacity", !konusuyor && f.agiz === s ? 1 : 0);
  const olc = 0.55 + 0.65 * d.m;
  for (const a of r.acik) a.setAttribute("transform", `scale(1 ${olc.toFixed(3)})`);

  // Efektler
  r.kizillik.setAttribute("opacity", f.kizil * (0.85 + 0.15 * Math.sin(t * 8)));
  for (const y of r.yanak) y.setAttribute("opacity", f.yanak * 0.5);   // yanak kızarıklığı hafif
  r.ter.setAttribute("opacity", f.ter ? 1 : 0);
  r.ter.setAttribute("transform", `translate(0 ${(t * 40) % 30})`);
  r.gozyasi.setAttribute("opacity", f.gozyasi ? 1 : 0);
  r.damla.setAttribute("transform", `translate(0 ${(t * 300) % 80})`);
  r.buhar.setAttribute("opacity", f.buhar ? 1 : 0);
  const b1 = (t * 90) % 90;
  r.puf1.setAttribute("transform", `translate(${-b1 * .3} ${-b1})`); r.puf1.setAttribute("opacity", 1 - b1 / 90);
  const b2 = (t * 90 + 45) % 90;
  r.puf2.setAttribute("transform", `translate(${b2 * .3} ${-b2})`); r.puf2.setAttribute("opacity", 1 - b2 / 90);
  r.isaret.setAttribute("opacity", f.isaret ? 1 : 0);
  if (f.isaret) {
    r.isaretYazi.textContent = f.isaret;
    r.isaret.setAttribute("transform", `translate(0 ${-270 + Math.sin(t * 9) * 10}) rotate(${Math.sin(t * 6) * 8})`);
  }

  // Kafa: nefes, konuşma sallantısı, ifade hareketi
  // KANAL KONUŞMA HAREKETİ (bütün videolar): konuşan karakter gövdesini ritmik sağa sola sallar,
  // kafa gövdeden biraz geç gelir ve hecelerle aşağı-yukarı sallanır, eller büyük jest yapar.
  const kon = gecis.kon ?? (konusuyor ? 1 : 0);
  const ritim = t * 3.3 + kendiX / 97;
  let egim = f.egim + Math.sin(t * 1.9 + kendiX) * 0.6 + kon * 0.8 * Math.sin(ritim - 0.7);   // kafa sabit, konuşurken çok hafif
  let dy = Math.sin(t * 3) * 0.8 + d.m * 5;   // hecelerle hafif baş onayı
  if (d.ifade === "kizgin" && !DG) egim += Math.sin(t * 30) * 2.5;
  if (gecis.k < 1 && f.zipla) dy -= Math.sin(gecis.k * Math.PI) * 40;
  const egik = d.egik || 0, don = d.don || 0;
  if (egik || don) {
    dy += egik * 34; egim += don * 6;
    for (const gz of r.gozler) gz.bebek.setAttribute("transform", (gz.bebek.getAttribute("transform") || "") + ` translate(${don * 16} ${egik * 12})`);
  }
  r.kafa.setAttribute("transform", `rotate(${egim} 0 160) translate(${don * 14} ${dy})`);

  // Gövde hareketi: ifadeye göre zıplama, eğilme, çökme, sallanma
  const s = gecis.s ?? 9;                                  // ifade değişiminden beri geçen sn
  const yon = bakX == null ? Math.sign(540 - kendiX) : Math.sign(bakX - kendiX); // muhataba doğru
  let gx = 0, gy = Math.sin(t * 1.6 + kendiX) * 2, gr = 0, olcY = 1;   // yalnızca hafif nefes
  const gy0 = gy;
  switch (d.ifade) {
    case "sok": case "unlem": {
      const z = Math.abs(Math.sin(s * Math.PI * 2.4)) * 80 * Math.exp(-s * 2.2);
      gy -= z; olcY = 1 + z / 500; gr -= yon * 5 * Math.exp(-s * 1.5); break;
    }
    case "kizgin":
      gx += yon * 22; gr += yon * 7; break;
    case "mutlu":
      gy -= 6; break;   // mutlu: sabit, hafif dik duruş
    case "sinsi":
      gx += yon * 14; gr += yon * 5; gy += 10; break;
    case "aglama":
      gy += 38; break;
    case "utanc":
      gy += 22; olcY = .96; gx -= yon * 8; break;
    case "goz_devir": case "yan_bakis":
      gr -= yon * 5; gx -= yon * 8; break;
    case "soru":
      gr += 6 * Math.sin(Math.min(1, s * 3) * Math.PI / 2); break;
  }
  if (DG) { gx *= 0.25; gr *= 0.25; gy = gy0 + (gy - gy0) * 0.2; olcY = 1 + (olcY - 1) * 0.2; }   // ifade gövdeyi yalnızca hafifçe etkiler
  // Konuşurken gövde sallanmaz (kanal sahibinin isteği); yalnızca kafa hecelerle hafifçe oynar.
  if (d.poz === "masaya_yaslan") { gy += 60; olcY = .9; }
  // Atar: tepinerek zıplama ve gövdeyi savurma
  if (d.poz === "atar") { gy -= Math.abs(Math.sin(t * 8)) * 55; gr += Math.sin(t * 8) * 9; }
  // Diz çökme: gövde aşağı iner, bacaklar kısalır (dizlerin üstünde)
  const kd = gecis.kd ?? (d.diz ? 1 : 0);
  if (kd > 0) { gy += 300 * kd; gr += 4 * kd; }
  for (const b of r.bacakKok) {
    if (!b) continue;
    const baz = b._baz ?? (b._baz = b.getAttribute("transform"));
    b.setAttribute("transform", kd > 0 ? `${baz} scale(1 ${(1 - 0.63 * kd).toFixed(3)})` : baz);
  }
  const yuruyor = d.adim != null;
  if (yuruyor) { gy -= Math.abs(Math.sin(d.adim)) * (DG ? 7 : 16); gr += Math.sin(d.adim) * (DG ? 1 : 3.5); }
  // Bacaklar: yürürken sırayla kalkar (ön görünüşte adım), dururken düz
  const kaldir = (b, l) => {
    b.uyluk.setAttribute("transform", `translate(0 ${-l * 46}) scale(1 ${1 - l * 0.28})`);
    b.diz.setAttribute("transform", b.diz.getAttribute("transform").replace(/rotate\([^)]*\)/, "") + ` rotate(${l * 8})`);
  };
  kaldir(r.bacakSol, yuruyor ? Math.max(0, Math.sin(d.adim)) : 0);
  kaldir(r.bacakSag, yuruyor ? Math.max(0, -Math.sin(d.adim)) : 0);
  // ayaklar masanın altında: dönme ve ölçek gövdenin altından
  r.nefes.setAttribute("transform",
    `translate(${gx} ${gy}) rotate(${gr} 0 700) translate(0 700) scale(1 ${olcY}) translate(0 -700)`);

  // Kollar (poz geçişi + konuşurken el oynatma)
  const jit = d.m * 2 * Math.sin(t * 7);
  const sall = (p) => (p.salla || 0) * Math.sin(t * 9);
  const kolUygula = (k, a0, a1, ek) => {
    k.ust.setAttribute("transform", `rotate(${L(a0[0], a1[0], kp)})`);
    k.alt.setAttribute("transform", `translate(0 165) rotate(${L(a0[1], a1[1], kp) + ek})`);
  };
  // Konuşurken elleri sırayla kaldırarak jest yapsın (dinlenme/belde pozunda)
  // Konuşurken elleri sırayla büyük kaldırarak jest yapsın (dinlenme/kollar bağlı pozunda);
  // diğer pozlarda kol pozu korunur ama ritimle sallanır.
  const jestli = d.poz === "dinlen" || d.poz === "kollar_bagli" || d.poz === "mikrofon";
  // Jest arada bir gelir (sürekli değil): yavaş bir dalga açıkken tek el kalkar, sonra iner.
  const jestAra = Math.max(0, Math.sin(t * 0.75 + kendiX / 70) - 0.35) / 0.65;
  const jz = jestli ? kon * jestAra : 0, jf = t * 0.9 + kendiX / 150;
  const jS = d.poz === "mikrofon" ? 0 : jz * Math.max(0, Math.sin(jf)), jG = d.poz === "mikrofon" ? jz * Math.abs(Math.sin(jf)) : jz * Math.max(0, -Math.sin(jf));
  const ritmik = jestli ? 0 : kon * 1.2 * Math.sin(ritim * 2);
  const jit2 = jit * 0.5;
  // Kollar yanda sarkarken jest: ön kol öne/yukarı kalkar (dirsekten bükülür), sonra iner.
  const jy = d.poz === "dinlen" || d.poz === "mikrofon" ? -1.3 : 1, jo = d.poz === "dinlen" || d.poz === "mikrofon" ? 8 : 18;
  kolUygula(r.kolSol, p0.sol, p1.sol, jit2 + sall(p1) + jy * jS * 55 + ritmik);
  kolUygula(r.kolSag, p0.sag, p1.sag, -jit2 + sall(p1) + (p1.sallaSag || 0) * Math.sin(t * 10) + jy * jG * 55 - ritmik);
  r.kolSol.ust.setAttribute("transform", `rotate(${L(p0.sol[0], p1.sol[0], kp) + jS * jo})`);
  r.kolSag.ust.setAttribute("transform", `rotate(${L(p0.sag[0], p1.sag[0], kp) + jG * jo})`);
  if (yuruyor) {
    const sw = Math.sin(d.adim) * 20;
    r.kolSol.ust.setAttribute("transform", `rotate(${L(p0.sol[0], p1.sol[0], kp) + 10 + sw})`);
    r.kolSag.ust.setAttribute("transform", `rotate(${L(p0.sag[0], p1.sag[0], kp) + 10 - sw})`);
  }
  r.kolSag.parmak.setAttribute("opacity", p1.sagParmak && kp > .5 ? 1 : 0);
  // Eşya: sol elde, kol açısına karşı döndürülerek dik tutulur
  for (const [ad, e] of Object.entries(r.esyaTurleri)) e.setAttribute("opacity", d.esya === ad ? 1 : 0);
  if (d.esya) {
    const aci = el => +((el.getAttribute("transform") || "").match(/rotate\(([-\d.e]+)/) || [0, 0])[1];
    r.esya.setAttribute("transform", `rotate(${-(aci(r.kolSol.ust) + aci(r.kolSol.alt))})`);
  }
  r.kolSol.parmak.setAttribute("opacity", 0);
}

if (typeof module !== "undefined") module.exports = { IFADE, POZ };
