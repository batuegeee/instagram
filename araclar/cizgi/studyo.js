// "Vicdanımdan dolayı" stüdyo sahnesi: tek bir dünya (stüdyo + 4 kişi) çizilir, her plan bu dünyayı
// <use> ile bir ya da birkaç panelde farklı kameralardan gösterir (yakın plan, dörtlü bölünmüş ekran, geniş plan).
// sahne.html: kur() → studyoKur(ids, sahne), kare() → studyoKare(a, xi)
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const el = id => document.getElementById(id);
  const kolKoy = (k, ust, alt) => { k.ust.setAttribute("transform", `rotate(${ust.toFixed(1)})`); k.alt.setAttribute("transform", `translate(0 165) rotate(${alt.toFixed(1)})`); };
  const kolS = (r, ust, alt) => kolKoy(r.kolSag, -ust, -alt);   // sağ kol aynalı: açılar ters
  const KISILER = ["anne", "sunucu", "delikanli", "gulsah"];
  const ZEMIN = 1460, OTURAK = 1300, S = 0.55;           // dünya ölçüleri
  const OTUR_Y = OTURAK - 760 * S, AYAK_Y = ZEMIN - 1240 * S;   // kafa merkezinin yüksekliği: oturan / ayakta
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';

  function dunya() {
    // beyaz stüdyo: solda bahçe pencereli köşe ve pembe kanepe, ortada cam zemin, sağda beyaz uzun koltuk ve kamera
    const bitki = Array.from({ length: 26 }, (_, i) => { const x = -200 + (i * 53) % 1000, y = 560 + ((i * 97) % 520), r = 50 + (i * 31) % 50;
      return `<circle cx="${x}" cy="${y}" r="${r}" fill="${["#5f9a4a", "#78b25a", "#4a8240", "#8cc46a"][i % 4]}"/>`; }).join("");
    return `<g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <rect x="-3000" y="-2000" width="9000" height="${ZEMIN + 2000}" fill="#f6f2f4" stroke="none"/>
      <g stroke="none" fill="#ece6ea">${Array.from({ length: 30 }, (_, i) => `<rect x="${-600 + i * 160}" y="-2000" width="60" height="${ZEMIN + 2000}"/>`).join("")}</g>
      <!-- bahçe pencereleri -->
      <g><rect x="-300" y="420" width="1120" height="${ZEMIN - 420}" fill="#cfe6c4"/>
        <g stroke="none" clip-path="url(#stPencereKes)">${bitki}</g>
        <clipPath id="stPencereKes"><rect x="-300" y="420" width="1120" height="${ZEMIN - 420}"/></clipPath>
        <g fill="none" stroke="#ffffff" stroke-width="22">${[-300, -20, 260, 540, 820].map(x => `<line x1="${x}" y1="420" x2="${x}" y2="${ZEMIN}"/>`).join("")}<line x1="-300" y1="420" x2="820" y2="420"/></g></g>
      <!-- zemin: parlak beyaz, ortada cam akvaryum zemin -->
      <rect x="-3000" y="${ZEMIN}" width="9000" height="4000" fill="#fbfafb"/>
      <ellipse cx="1300" cy="${ZEMIN + 420}" rx="560" ry="190" fill="#9cc8d8"/><ellipse cx="1300" cy="${ZEMIN + 420}" rx="500" ry="160" fill="#6aa8be" stroke="none"/>
      <g stroke="none" fill="#3c7a5a" opacity=".7"><ellipse cx="1180" cy="${ZEMIN + 440}" rx="60" ry="22"/><ellipse cx="1420" cy="${ZEMIN + 400}" rx="80" ry="26"/></g>
      <!-- pembe kanepe (anne) -->
      <g><rect x="520" y="1040" width="460" height="280" rx="60" fill="#f4c2d6"/><rect x="480" y="1250" width="540" height="140" rx="40" fill="#f8d2e2"/>
        <path d="M520 1390 L510 ${ZEMIN} M980 1390 L990 ${ZEMIN}" stroke-width="12"/></g>
      <!-- beyaz uzun koltuk -->
      <g><rect x="1500" y="1010" width="1060" height="300" rx="40" fill="#ffffff"/><rect x="1440" y="1260" width="1180" height="150" rx="40" fill="#fdfdfd"/>
        <path d="M1500 1300 L2560 1300" stroke="#d8d8de" stroke-width="5"/>
        <path d="M1470 1410 L1466 ${ZEMIN} M2590 1410 L2594 ${ZEMIN}" stroke-width="12"/></g>
      <!-- stüdyo kamerası (sağda) ve monitör -->
      <g transform="translate(2980 0)">
        <path d="M0 ${ZEMIN} L-120 ${ZEMIN + 40} M0 ${ZEMIN} L120 ${ZEMIN + 40} M0 ${ZEMIN} L0 1080" stroke-width="16"/>
        <rect x="-150" y="900" width="300" height="170" rx="20" fill="#2c2c34"/><rect x="-220" y="940" width="80" height="90" rx="14" fill="#1c1c22"/>
        <circle cx="-226" cy="985" r="34" fill="#4a5a7a"/><rect x="80" y="860" width="90" height="50" rx="8" fill="#1c1c22"/></g>
      <g transform="translate(3300 0)"><rect x="-160" y="980" width="320" height="200" rx="10" fill="#26303e"/><rect x="-140" y="1000" width="280" height="160" fill="#5a86c8"/>
        <path d="M0 1180 L0 ${ZEMIN}" stroke-width="14"/></g>
      <!-- uzak tavan ışıkları -->
      <g stroke="none" fill="#fff6d8">${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${-200 + i * 420}" cy="-120" rx="90" ry="26"/>`).join("")}</g>
    </g>
    <g id="stKar"></g>
    <!-- oturak minderinin önü: oturanların kalçasını örter (oturduğu anlaşılır) -->
    <g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <rect x="1440" y="1262" width="1180" height="62" rx="28" fill="#ffffff"/><path d="M1460 1290 L2600 1290" stroke="#e2e2e8" stroke-width="5"/>
      <rect x="480" y="1262" width="540" height="62" rx="28" fill="#f8d2e2"/></g>
    <g id="stKarOn"></g>`;
  }

  window.studyoKur = (ids, sahne) => {
    const arka = el("arkaStudyo");
    arka.style.display = sahne === "studyo" ? "" : "none";
    arka.innerHTML = "";
    if (sahne !== "studyo") return;
    arka.innerHTML = `<defs><g id="stDunya">${dunya()}</g></defs>
      <rect x="-200" y="-200" width="1480" height="2320" fill="#f2d6e4"/>
      ${[0, 1, 2].map(i => `<clipPath id="stK${i}"><rect id="stKR${i}" x="0" y="0" width="0" height="0"/></clipPath>
        <g clip-path="url(#stK${i})"><use id="stU${i}" href="#stDunya"/></g>`).join("")}`;
    for (const id of KISILER) if (el(id)) el("stKar").appendChild(el(id));
  };

  // panel: [x, y, w, h] ekran dikdörtgeni; kam: [cx, cy, z] dünyadaki merkez ve büyütme
  function panelKoy(i, p) {
    const r = el("stKR" + i), u = el("stU" + i);
    if (!p) { r.setAttribute("width", 0); r.setAttribute("height", 0); return; }
    const [x, y, w, h] = p.r, [cx, cy, z] = p.k;
    r.setAttribute("x", x); r.setAttribute("y", y); r.setAttribute("width", w); r.setAttribute("height", h);
    u.setAttribute("transform", `translate(${(x + w / 2).toFixed(1)} ${(y + h / 2).toFixed(1)}) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`);
  }
  const TAM = [0, 0, 1080, 1920];
  const yakin = (x, yk, z = 2.0, sag = 0) => [x + sag, yk + 300 / z, z];      // kafa ekranın ~%35 yüksekliğinde

  // oturuş: kalça oturakta, uyluk kameraya doğru (kısalır), baldır aşağı; ac: dizlerin açıklığı
  const katman = (r, on) => { const k = el(on ? "stKarOn" : "stKar"); if (r.g.parentNode !== k) k.appendChild(r.g); };
  function otur(r, x, ac = 34, egim = 0, sy = 0.5, yuk = 0) {
    katman(r, false);
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${(OTUR_Y + yuk).toFixed(1)}) rotate(${egim.toFixed(2)} 0 ${760 * S}) scale(${S})`);
    r.bacakKok.forEach(b => b && (b.style.display = ""));
    r.bacakKok[0].setAttribute("transform", `translate(-70 720)`); r.bacakKok[1].setAttribute("transform", `translate(70 720)`);
    r.bacakSol.uyluk.setAttribute("transform", `rotate(${ac}) scale(1 ${sy.toFixed(3)})`);
    r.bacakSol.diz.setAttribute("transform", `translate(0 230) scale(1 ${(1 / sy).toFixed(3)}) rotate(${-ac})`);
    r.bacakSag.uyluk.setAttribute("transform", `rotate(${-ac}) scale(1 ${sy.toFixed(3)})`);
    r.bacakSag.diz.setAttribute("transform", `translate(0 230) scale(1 ${(1 / sy).toFixed(3)}) rotate(${ac})`);
  }
  // ayakta / koşu: faz ile bacak ve kol salınımı (kos 0..1 şiddet)
  function ayakta(r, x, egim = 0, faz = 0, kos = 0, yuk = 0) {
    katman(r, true);
    const zip = kos ? -Math.abs(Math.sin(faz)) * 40 * kos : 0;
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${(AYAK_Y + yuk + zip).toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${S})`);
    r.bacakKok.forEach(b => b && (b.style.display = ""));
    r.bacakKok[0].setAttribute("transform", `translate(-60 760)`); r.bacakKok[1].setAttribute("transform", `translate(60 760)`);
    const a1 = Math.sin(faz) * 38 * kos, a2 = -a1;
    r.bacakSol.uyluk.setAttribute("transform", `rotate(${a1.toFixed(1)})`);
    r.bacakSol.diz.setAttribute("transform", `translate(0 230) rotate(${(-Math.max(0, -Math.sin(faz)) * 60 * kos).toFixed(1)})`);
    r.bacakSag.uyluk.setAttribute("transform", `rotate(${a2.toFixed(1)})`);
    r.bacakSag.diz.setAttribute("transform", `translate(0 230) rotate(${(-Math.max(0, Math.sin(faz)) * 60 * kos).toFixed(1)})`);
  }
  // kucakta eller: ellerini ovuşturur (ovus 0..1)
  function kucak(r, t, ovus = 0) {
    const o = Math.sin(t * 9) * 10 * ovus;
    kolKoy(r.kolSol, -8, -44 + o); kolS(r, 8, 44 + o);
  }

  window.studyoKare = (a, xi) => {
    if (a.sahne !== "studyo") return 0;
    const e = a.efekt || {}, s = e.t ?? 0, ad = e.ad || "st_genc", R = KARE_REF, t = a.t;
    const D = R.delikanli, G = R.gulsah, A = R.anne, H = R.sunucu;
    const ikinci = ["st_agla", "st_genis", "st_konus", "st_ikili", "kapanis"].includes(ad);   // 41. saniyeden sonrası
    let sars = 0;
    // ---- varsayılan yerleşim ----
    const dX = ikinci ? 1700 : 1760, gX = ikinci ? 2260 : 2010;
    if (A) { otur(A, 750, 30); kucak(A, t, 0); }
    if (H) { ayakta(H, ikinci ? 1060 : 380); kolKoy(H.kolSol, -16, -70); kolS(H, 10, 20); }
    if (D) { otur(D, dX, 40); kucak(D, t, 0); }
    if (G) { otur(G, gX, 30); kucak(G, t, 0.15); }

    // ---- hikâye hareketleri ----
    const GS = 2200, EL_P = [33, -24, -46, -56];   // ayakta Gülşah: oğlanın elini tutup çektiği yer
    const elEle = (tug, u = 1) => {   // Gülşah sol eliyle oğlanın sağ elini tutar ve çeker
      const [g1, g2, d1, d2] = window.ELP || EL_P;
      kolKoy(G.kolSol, L2(-8, g1 + tug * 3, u), L2(-44, g2, u)); kolS(G, L2(8, 20, u), L2(44, 30, u));
      kolS(D, L2(8, d1 - tug * 3, u), L2(44, d2, u)); kolKoy(D.kolSol, -18, -62);
    };
    if (ad === "st_ailemi" && G && s > 1.1) {   // "Ailemi.": önüne bakarken birden kafasını çevirip oğlana bakar
      const u = ar(1.1, 1.24, s), z = 1 + 0.28 * u;
      G.kafa.setAttribute("transform", `rotate(${(-9 * u).toFixed(2)} 0 160) translate(${(-20 * u).toFixed(1)} ${(-6 * u).toFixed(1)})`);
      for (const gz of G.gozler) {
        gz.e.setAttribute("transform", `translate(${gz.cx} ${gz.cy}) scale(${z.toFixed(3)}) translate(${-gz.cx} ${-gz.cy})`);
        gz.bebek.setAttribute("transform", (gz.bebek.getAttribute("transform") || "") + ` translate(${(-16 * u).toFixed(1)} 0)`);
        gz.kapak.setAttribute("height", 4);
      }
    }
    if (ad === "st_dortlu" && G) {          // "Ne?": gövdesini ona doğru eğip yüzüne dikkatle bakar
      const u = ar(0.0, 0.4, s), tit = Math.sin(t * 30) * 1.2 * u;
      otur(G, gX - 40 * u, 30, -26 * u + tit, 0.5, 0);
      kolKoy(G.kolSol, L2(-8, 20, u), L2(-44, -20, u)); kolS(G, L2(8, -6, u), L2(44, 30, u));
    }
    if (ad === "st_oylemi" && G) {           // "Öyle mi?" → ayağa fırlar
      const u = ar(0.3, 0.75, s);
      if (u > 0) { ayakta(G, L2(gX, GS, u), L2(0, 6, u) - 6 * Math.sin(u * Math.PI)); if (D) elEle(0, u); }
    }
    if (ad === "st_cek" && G && D) {         // elinden tutup çekiştirir
      const tug = Math.sin(t * 7) * 0.5 + 0.5;
      ayakta(G, GS + tug * 12, 6);
      otur(D, dX + tug * 12, 40, 3 * tug);
      elEle(tug);
    }
    if (ad === "st_atil" && G && D) {        // "Gel buraya!": çeker, üstüne atılır, boğuşur, fırlayıp kalkar
      if (s < 0.45) {
        const tug = Math.sin(t * 9) * 0.5 + 0.5;
        ayakta(G, GS + tug * 14, 6);
        otur(D, dX + tug * 14, 40, 4 * tug); elEle(tug);
      } else if (s < 1.55) {
        const u = ar(0.45, 0.75, s), bog = s > 0.75 ? Math.sin(t * 16) : 0;
        ayakta(G, L2(GS, dX + 110, u) + bog * 14, L2(0, -58, u) + bog * 6, 0, 0, L2(0, 40, u));
        kolKoy(G.kolSol, L2(58, 110, u) + bog * 20, 30); kolS(G, L2(20, 120, u) - bog * 20, 40);
        otur(D, dX - 20 * u, 40, -14 * u + bog * 4, 0.5, -10 * u);
        kolKoy(D.kolSol, L2(-18, 140, u) + bog * 12, 30); kolS(D, L2(-60, -140, u) - bog * 12, -30);
        sars = bog ? 5 : 0;
      } else {
        const u = ar(1.55, 1.85, s), kos = ar(1.8, 2.1, s);
        ayakta(G, L2(dX + 110, 1880, u) - (s - 1.85 > 0 ? (s - 1.85) * 500 : 0), L2(-58, -10, u), t * 14, kos);
        kolKoy(G.kolSol, L2(110, 30, u) + Math.sin(t * 14) * 30 * kos, 20); kolS(G, L2(120, -30, u) - Math.sin(t * 14) * 30 * kos, -20);
        otur(D, dX - 20, 40, L2(-14, -4, u), 0.5, -10); kolKoy(D.kolSol, L2(140, 30, u), 30); kolS(D, -60, -30);
      }
    }
    if (ad === "st_kac" && G && D) {         // stüdyoda koşarak kaçar, kameraların arasından
      const x = 1600 - s * 640;
      ayakta(G, x, -10, t * 14, 1);
      kolKoy(G.kolSol, 30 + Math.sin(t * 14) * 34, 30); kolS(G, -30 - Math.sin(t * 14) * 34, -30);
      otur(D, dX - 20, 40, -4, 0.5, -10); kolKoy(D.kolSol, 30, 30); kolS(D, -40, -30);
    }
    if (ad === "st_genis" && H && G) {        // sunucu Gülşah'a doğru yürür
      const u = Math.min(1, s / 2.1);
      ayakta(H, L2(1060, 1990, u), 0, t * 7, 0.55);
      kolKoy(H.kolSol, Math.sin(t * 7) * 16, -10); kolS(H, -Math.sin(t * 7) * 16, 10);
    }
    if ((ikinci) && G) kucak(G, t, 1);       // ağlarken ellerini ovuşturur
    if (ad === "st_genis" || ad === "st_konus" || ad === "st_ikili" || ad === "kapanis") if (H && ad !== "st_genis") ayakta(H, 1990);

    // ---- kamera planları ----
    const gGor = G ? gX : 2010;
    const dort = (tepeX = 1885) => [
      { r: [0, 0, 1080, 1096], k: [tepeX, OTUR_Y + 120, 1.55] },
      { r: [0, 1108, 534, 812], k: [750, OTUR_Y + 160, 1.35] },
      { r: [546, 1108, 534, 812], k: [ikinci ? 1060 : 380, AYAK_Y + 160, 1.35] },
    ];
    let P = [{ r: TAM, k: yakin(dX, OTUR_Y, 2.5, 40) }];
    if (ad === "st_genc") P = [{ r: TAM, k: yakin(dX, OTUR_Y, 2.5, 40) }];
    if (ad === "st_ailemi") P = s < 1.0 ? [{ r: TAM, k: yakin(dX, OTUR_Y, 2.5, 40) }] : dort();
    if (ad === "st_dortlu") P = dort();
    if (ad === "st_oylemi") P = s < 0.25 ? dort() : [{ r: TAM, k: [1960, 1120, 1.45] }];
    if (ad === "st_cek") P = [{ r: TAM, k: [1960, 1120, 1.45] }];
    if (ad === "st_atil") P = [{ r: TAM, k: [L2(1960, 1720, ar(1.7, 2.4, s)), 1120, 1.45] }];
    if (ad === "st_kac") P = [{ r: TAM, k: [Math.max(1260, 1720 - s * 560), 1120, 1.3] }];
    if (ad === "st_anne") P = [{ r: TAM, k: yakin(750, OTUR_Y, 2.0) }];
    if (ad === "st_agla") P = [{ r: TAM, k: yakin(gGor, OTUR_Y, 2.0, -40) }];
    const genis = { r: TAM, k: [1520, 1060, 0.72] };
    if (ad === "st_genis") P = s < 0.85 ? [{ r: TAM, k: yakin(gGor, OTUR_Y, 2.0, -40) }] : [genis];
    const ikili = [{ r: [0, 0, 1080, 954], k: [dX, OTUR_Y + 130, 1.6] }, { r: [0, 966, 1080, 954], k: [gGor, OTUR_Y + 130, 1.6] }];
    if (ad === "st_konus") P = s < 1.7 ? [genis] : s < 4.7 ? [{ r: TAM, k: yakin(gGor, OTUR_Y, 2.0, -40) }] : ikili;
    if (ad === "st_ikili" || ad === "kapanis") P = ikili;
    if (ad === "st_genis" && H) { /* sunucu yürürken geniş plan */ }
    for (let i = 0; i < 3; i++) panelKoy(i, P[i]);
    return sars;
  };
})();
