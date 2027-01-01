// Park hikâyesi "Gel abla gel": sıcak, eski kâğıt dokulu mahalle görünümü. Yedi sahne:
//  gl_yan       — geniş plan: mahalle sokağı, park etmeye çalışan araba, arkada yön veren amca, kaldırımda kedi
//  gl_kadin     — yakın plan: araba camından abla
//  gl_amca      — orta plan: amca (arkada mahalle)
//  gl_arka      — arabanın arkası (58 GEL 58 plakası), yanında amca
//  gl_kalabalik — "herkes gel gel diye bağırsın": mahalleli kalabalık
//  gl_nikah     — amcanın hayali: nikâh masası, MUTLULUKLAR
//  gl_vites     — vites kolu yakın plan: BOŞ vites
// Replik numaraları (a.replik) bölümün senaryosuna göredir: bolumler/035-gel.  sahne.html: gelKur / gelKare
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const el = id => document.getElementById(id);
  const rnd = i => { const x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return x - Math.floor(x); };
  const C = 'stroke="#3a2416" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const CI = 'stroke="#3a2416" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  const pp = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * 0.3 - (1 - u) * 0.5;
  const SAHNELER = ["gl_yan", "gl_kadin", "gl_amca", "gl_arka", "gl_kalabalik", "gl_nikah", "gl_vites"];
  const kolKoy = (k, ust, alt) => { k.ust.setAttribute("transform", `rotate(${ust.toFixed(1)})`); k.alt.setAttribute("transform", `translate(0 165) rotate(${alt.toFixed(1)})`); };
  const goster = (id, o, sc = 1) => { const e = el(id); if (!e) return; e.setAttribute("opacity", Math.max(0, Math.min(1, o)).toFixed(3));
    const m = e.getAttribute("transform").match(/translate\([^)]*\)/)[0]; e.setAttribute("transform", `${m} scale(${sc.toFixed(3)})`); };
  const kamera = (id, fx, fy, z) => el(id).setAttribute("transform", `translate(540 960) scale(${z.toFixed(4)}) translate(${(-fx).toFixed(1)} ${(-fy).toFixed(1)})`);
  function koy(r, id, x, ayak, sc, egim = 0) {
    const k = KARAKTERLER[id], boy = k.kalca + k.uyluk + k.baldir + 30;
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${(ayak - boy * sc).toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${sc})`);
    r.bacakKok.forEach(b => b && (b.style.display = ""));
    const ox = k.kalca > 700 ? 78 : 62;
    r.bacakKok[0].setAttribute("transform", `translate(${-ox} ${k.kalca})`); r.bacakKok[1].setAttribute("transform", `translate(${ox} ${k.kalca})`);
  }
  function yarim(r, x, y, sc, egim = 0) {
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${sc})`);
    r.bacakKok.forEach(b => b && (b.style.display = "none"));
  }
  // 3/4 dönüş: yüz (göz, kaş, burun, ağız, bıyık/gözlük) bakılan yöne kayar ve hafif daralır, arka kulak kafanın arkasına girer,
  // göz bebekleri muhataba bakar. dx > 0: sağa bakar. kasketYon: kasket siperini bakış yönüne çevirir.
  function don(r, dx, by = 0, kasketYon = false) {
    if (!r) return;
    const yz = r.kafa.querySelector(".yuz"), k1 = r.kafa.querySelector(".kulak1"), k2 = r.kafa.querySelector(".kulak2"), so = r.kafa.querySelector(".sacOnG");
    yz && yz.setAttribute("transform", `translate(${dx.toFixed(1)} 0) scale(${(1 - Math.abs(dx) / 900).toFixed(3)} 1)`);
    k1 && k1.setAttribute("transform", `translate(${(dx > 0 ? dx * 0.35 : dx * 1.1).toFixed(1)} 0)`);
    k2 && k2.setAttribute("transform", `translate(${(dx > 0 ? dx * 1.1 : dx * 0.35).toFixed(1)} 0)`);
    if (so && kasketYon) so.setAttribute("transform", dx < 0 ? "scale(-1 1)" : "");
    const bx = Math.sign(dx) * 12;
    for (const gz of r.gozler) gz.bebek.setAttribute("transform", (gz.bebek.getAttribute("transform") || "") + ` translate(${bx} ${by})`);
  }
  // konuşma balonu / etiket
  const etiket = (id, x, y, t, fs, renk, zemin, rot = 0) => { const w = Math.round(t.length * fs * 0.6 + fs * 1.4);
    return `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><g transform="rotate(${rot})"><rect x="${-w / 2}" y="${-fs * 0.95}" width="${w}" height="${fs * 1.6}" rx="${fs * 0.5}" fill="${zemin}" stroke="#3a2416" stroke-width="5"/>
      <text x="0" y="${(fs * 0.36).toFixed(0)}" text-anchor="middle" ${F} font-size="${fs}" fill="${renk}">${t}</text></g></g>`; };
  const patlama = (id, x, y, t, fs, renk, zemin, r = 120) => { const n = 12, d = Array.from({ length: n * 2 }, (_, i) => { const a = i / (n * 2) * Math.PI * 2, rr = i % 2 ? r * 0.64 : r;
      return `${(Math.cos(a) * rr * 1.25).toFixed(1)} ${(Math.sin(a) * rr * 0.8).toFixed(1)}`; }).join(" L");
    return `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><path d="M${d}Z" fill="${zemin}" stroke="#3a2416" stroke-width="6" stroke-linejoin="round"/>
      <text x="0" y="${(fs * 0.36).toFixed(0)}" text-anchor="middle" ${F} font-size="${fs}" fill="${renk}" stroke="#3a2416" stroke-width="${Math.round(fs / 9)}" paint-order="stroke">${t}</text></g>`; };

  // ---------------- eski kâğıt dokusu (bir kez canvas'ta üretilir) ----------------
  let KAGIT = null;
  function kagit() {
    if (KAGIT) return KAGIT;
    const c = document.createElement("canvas"); c.width = 540; c.height = 960; const g = c.getContext("2d");
    const im = g.createImageData(540, 960);
    for (let i = 0; i < 540 * 960; i++) { const v = (Math.random() * 60) | 0; im.data[i * 4] = 120 + v; im.data[i * 4 + 1] = 90 + v * 0.8; im.data[i * 4 + 2] = 50 + v * 0.5; im.data[i * 4 + 3] = 34; }
    g.putImageData(im, 0, 0);
    for (let i = 0; i < 70; i++) { const x = Math.random() * 540, y = Math.random() * 960, r = 20 + Math.random() * 90;
      const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(140,96,50,${0.05 + Math.random() * 0.06})`); gr.addColorStop(1, "rgba(140,96,50,0)");
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    KAGIT = c.toDataURL("image/png");
    return KAGIT;
  }
  const doku = () => `<image href="${kagit()}" x="0" y="0" width="1080" height="1920" preserveAspectRatio="none" style="mix-blend-mode:multiply" opacity=".9"/>
    <g opacity=".09" fill="#fff8e0">${[[-200, 0], [260, 0], [620, 0]].map(([x], i) => `<path d="M${x} -100 L${x + 160 + i * 30} -100 L${x + 900} 2100 L${x + 620} 2100Z"/>`).join("")}</g>
    <radialGradient id="glVin" cx="50%" cy="48%" r="70%"><stop offset="60%" stop-color="#3a2010" stop-opacity="0"/><stop offset="100%" stop-color="#3a2010" stop-opacity=".38"/></radialGradient>
    <rect x="0" y="0" width="1080" height="1920" fill="url(#glVin)"/>`;

  // ---------------- mahalle evleri ----------------
  const cicekKasa = (x, y, w, renk) => `<rect ${CI} x="${x}" y="${y}" width="${w}" height="34" rx="4" fill="${renk}"/><rect x="${x}" y="${y + 6}" width="${w}" height="8" fill="#fff" opacity=".35"/>
    <g ${CI}>${Array.from({ length: Math.round(w / 22) }, (_, i) => `<circle cx="${x + 10 + i * 22}" cy="${y - 4 - (i % 2) * 8}" r="13" fill="${["#e8463a", "#f07a9a", "#e8463a", "#f2a0b0"][i % 4]}"/>`).join("")}</g>
    <g fill="#4a8a3a">${Array.from({ length: Math.round(w / 30) }, (_, i) => `<ellipse cx="${x + 18 + i * 30}" cy="${y + 2}" rx="12" ry="7"/>`).join("")}</g>`;
  const pencere = (x, y, w, h, kepenk) => `${kepenk ? `<rect ${CI} x="${x - 44}" y="${y}" width="40" height="${h}" fill="${kepenk}"/><rect ${CI} x="${x + w + 4}" y="${y}" width="40" height="${h}" fill="${kepenk}"/>
      ${[0, 1].map(j => Array.from({ length: Math.floor(h / 22) }, (_, i) => `<line x1="${j ? x + w + 8 : x - 40}" y1="${y + 12 + i * 22}" x2="${j ? x + w + 40 : x - 8}" y2="${y + 12 + i * 22}" stroke="#3a2416" stroke-width="2" opacity=".5"/>`).join("")).join("")}` : ""}
    <rect ${C} x="${x}" y="${y}" width="${w}" height="${h}" fill="#f6efe0"/>
    <rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 20}" fill="#c8d4d0"/>
    <path d="M${x + 10} ${y + 10} L${x + w / 2} ${y + 10} Q${x + w / 2 - 20} ${y + h * 0.5} ${x + 14} ${y + h - 10} L${x + 10} ${y + h - 10}Z M${x + w - 10} ${y + 10} L${x + w / 2} ${y + 10} Q${x + w / 2 + 20} ${y + h * 0.5} ${x + w - 14} ${y + h - 10} L${x + w - 10} ${y + h - 10}Z" fill="#fffdf6" stroke="#d8ccb8" stroke-width="2"/>
    <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" ${CI}/><line x1="${x}" y1="${y + h * 0.38}" x2="${x + w}" y2="${y + h * 0.38}" ${CI}/>
    <rect ${CI} x="${x - 14}" y="${y + h}" width="${w + 28}" height="14" fill="#e8dcc4"/>`;
  function evler() {
    return `
      <rect x="-400" y="-300" width="1880" height="1500" fill="#e9c98a"/>
      <!-- sol ev: hardal, cumbalı -->
      <g><rect ${C} x="-300" y="60" width="560" height="1000" fill="#e8bc6a"/>
        <path d="M-300 60 L260 60" stroke="#c89a4a" stroke-width="20"/>
        <rect ${C} x="-120" y="120" width="330" height="250" fill="#c08a4a"/><path ${C} d="M-140 120 L230 120 L210 90 L-120 90Z" fill="#a8743a"/>
        ${pencere(-90, 150, 120, 180)}${pencere(70, 150, 120, 180)}
        ${pencere(-220, 480, 150, 220, "#8a4a2a")}${cicekKasa(-226, 690, 162, "#3a8a8a")}
        ${pencere(60, 480, 150, 220, "#8a4a2a")}${cicekKasa(54, 690, 162, "#f2c744")}
        <rect ${C} x="-260" y="820" width="180" height="240" fill="#7a4a2a"/><rect x="-240" y="840" width="140" height="90" fill="#3a4a4a" opacity=".6"/><circle cx="-110" cy="950" r="8" fill="#e0b440"/>
        <g fill="#b8743a" opacity=".5">${[[150, 860], [180, 880], [210, 860]].map(([x, y]) => `<rect x="${x}" y="${y}" width="28" height="14"/>`).join("")}</g></g>
      <!-- orta ev: adaçayı yeşili -->
      <g><rect ${C} x="260" y="0" width="420" height="1060" fill="#a8bc98"/><path d="M260 0 L680 0" stroke="#8aa07a" stroke-width="20"/>
        ${pencere(320, 80, 120, 190, "#4a6a4a")}${cicekKasa(314, 278, 132, "#e8463a")}
        ${pencere(500, 80, 120, 190, "#4a6a4a")}${cicekKasa(494, 278, 132, "#3a6aa8")}
        ${pencere(320, 420, 120, 190, "#4a6a4a")}${cicekKasa(314, 618, 132, "#f2c744")}
        ${pencere(500, 420, 120, 190, "#4a6a4a")}${cicekKasa(494, 618, 132, "#e8463a")}
        <!-- bakkal -->
        <rect ${C} x="290" y="760" width="360" height="300" fill="#efe4cc"/>
        <path ${C} d="M280 760 L660 760 L680 830 L260 830Z" fill="#c8463a"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${300 + i * 64} 760 L${330 + i * 64} 760 L${318 + i * 68} 830 L${286 + i * 68} 830Z" fill="#f4ece0"/>`).join("")}
        <rect ${C} x="380" y="700" width="180" height="56" rx="8" fill="#f4ece0"/><text x="470" y="740" text-anchor="middle" ${F} font-size="36" fill="#c8463a">BAKKAL</text>
        <rect ${CI} x="310" y="850" width="200" height="200" fill="#c8d4d0"/>${[0, 1, 2].map(r => Array.from({ length: 5 }, (_, i) => `<rect x="${320 + i * 38}" y="${870 + r * 60}" width="28" height="36" rx="4" fill="${["#e8463a", "#f2c744", "#3a8a8a", "#e88a3a", "#7a5aa8"][(i + r) % 5]}" opacity=".8"/>`).join("")).join("")}
        <rect ${C} x="540" y="850" width="90" height="210" fill="#7a4a2a"/></g>
      <!-- sağ ev: şeftali -->
      <g><rect ${C} x="680" y="90" width="720" height="970" fill="#e8a07a"/><path d="M680 90 L1400 90" stroke="#c8805a" stroke-width="20"/>
        ${pencere(760, 160, 130, 200, "#2a6a6a")}${cicekKasa(754, 368, 142, "#3a8a8a")}
        ${pencere(960, 160, 130, 200, "#2a6a6a")}${cicekKasa(954, 368, 142, "#e8463a")}
        ${pencere(760, 520, 130, 200, "#2a6a6a")}${cicekKasa(754, 728, 142, "#f2c744")}
        ${pencere(960, 520, 130, 200, "#2a6a6a")}${cicekKasa(954, 728, 142, "#3a6aa8")}
        <rect ${C} x="860" y="820" width="160" height="240" fill="#5a3a2a"/><path d="M860 820 Q940 770 1020 820" ${C} fill="#5a3a2a"/><circle cx="1000" cy="950" r="8" fill="#e0b440"/></g>
      <!-- çamaşır ipleri -->
      ${[[180, 400, 330], [620, 860, 440]].map(([x1, x2, y], j) => `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y + 40} ${x2} ${y}" stroke="#5a4a3a" stroke-width="3" fill="none"/>
        ${Array.from({ length: 4 }, (_, i) => { const x = x1 + 20 + i * (x2 - x1 - 40) / 3.4, yy = y + 18 + Math.sin(i / 3 * Math.PI) * 14, c = ["#e8463a", "#f6f2e8", "#3a8aa8", "#f2c744", "#7a5aa8"][(i + j * 2) % 5];
          return `<g class="camasir" data-i="${i + j * 4}" transform="translate(${x.toFixed(0)} ${yy.toFixed(0)})"><path ${CI} d="${i % 2 ? "M-24 0 L24 0 L30 60 L-30 60Z" : "M-30 0 L30 0 L36 18 L22 22 L22 70 L-22 70 L-22 22 L-36 18Z"}" fill="${c}"/></g>`; }).join("")}`).join("")}
      <!-- kaldırım -->
      <rect x="-400" y="1060" width="1880" height="60" fill="#c8b8a0"/>
      ${Array.from({ length: 30 }, (_, i) => `<rect x="${-400 + i * 64}" y="1116" width="64" height="26" fill="${i % 2 ? "#f2c744" : "#efe8dc"}" stroke="#3a2416" stroke-width="3"/>`).join("")}
      <g stroke="#a8987e" stroke-width="3">${Array.from({ length: 20 }, (_, i) => `<line x1="${-400 + i * 100}" y1="1060" x2="${-420 + i * 100}" y2="1116"/>`).join("")}</g>
      ${[-180, 420, 760].map(x => `<g transform="translate(${x} 1040)"><rect ${CI} x="-36" y="-50" width="72" height="56" rx="6" fill="${x > 0 ? "#3a8a8a" : "#e8463a"}"/>${cicekKasa(-40, -56, 80, "#3a8a8a").replace(/<rect[^>]*\/>/, "")}</g>`).join("")}
      <!-- yol -->
      <rect x="-400" y="1142" width="1880" height="1200" fill="#a89080"/>
      <g fill="#9a8272" opacity=".7">${Array.from({ length: 40 }, (_, i) => `<ellipse cx="${(-300 + rnd(i) * 1700).toFixed(0)}" cy="${(1180 + rnd(i + 9) * 900).toFixed(0)}" rx="${(20 + rnd(i + 3) * 50).toFixed(0)}" ry="${(8 + rnd(i + 5) * 14).toFixed(0)}"/>`).join("")}</g>
      <!-- seksek -->
      <g transform="translate(820 1640) rotate(-6)" stroke="#f6f0e4" stroke-width="5" fill="none" opacity=".75">
        <rect x="-40" y="0" width="80" height="80"/><rect x="-40" y="-80" width="80" height="80"/><rect x="-80" y="-160" width="80" height="80"/><rect x="0" y="-160" width="80" height="80"/><rect x="-40" y="-240" width="80" height="80"/>
        <g fill="#f6f0e4" stroke="none" font-family="Baloo2EB" font-size="44" text-anchor="middle"><text x="0" y="56">1</text><text x="0" y="-24">2</text><text x="-40" y="-104">3</text><text x="40" y="-104">4</text><text x="0" y="-184">5</text></g></g>`;
  }
  // kedi (kaldırımda oturur, kuyruk sallar, göz kırpar)
  const kedi = (id, x, y, sc) => `<g id="${id}" transform="translate(${x} ${y}) scale(${sc})">
      <path class="kuyruk" ${C} d="M50 0 Q120 -10 110 -80 Q104 -110 90 -96 Q96 -40 40 -20Z" fill="#e8883a"/>
      <path ${C} d="M-60 10 Q-70 -80 -30 -110 L30 -110 Q70 -80 60 10Z" fill="#e8883a"/>
      <g stroke="#b8582a" stroke-width="7" fill="none" stroke-linecap="round"><path d="M-50 -50 L-26 -50 M-54 -26 L-30 -26 M50 -50 L26 -50 M54 -26 L30 -26"/></g>
      <ellipse cx="0" cy="-30" rx="28" ry="40" fill="#f6e4cc"/>
      <g transform="translate(0 -150)"><path ${C} d="M-70 -20 L-62 -96 L-20 -60 L20 -60 L62 -96 L70 -20 Q72 50 0 54 Q-72 50 -70 -20Z" fill="#e8883a"/>
        <path d="M-56 -76 L-50 -40 L-30 -56Z M56 -76 L50 -40 L30 -56Z" fill="#f2a0a0"/>
        <g stroke="#b8582a" stroke-width="7" stroke-linecap="round"><path d="M-14 -56 L-10 -30 M14 -56 L10 -30 M0 -60 L0 -32"/></g>
        <g class="gz"><ellipse cx="-28" cy="0" rx="16" ry="20" fill="#d8e85a" stroke="#3a2416" stroke-width="4"/><ellipse cx="28" cy="0" rx="16" ry="20" fill="#d8e85a" stroke="#3a2416" stroke-width="4"/>
          <ellipse cx="-28" cy="2" rx="6" ry="14" fill="#1a1a10"/><ellipse cx="28" cy="2" rx="6" ry="14" fill="#1a1a10"/><circle cx="-24" cy="-6" r="4" fill="#fff"/><circle cx="32" cy="-6" r="4" fill="#fff"/></g>
        <g class="gk" opacity="0" stroke="#3a2416" stroke-width="5" fill="none"><path d="M-42 2 Q-28 12 -14 2 M14 2 Q28 12 42 2"/></g>
        <path d="M-8 22 L8 22 L0 32Z" fill="#e86a7a" stroke="#3a2416" stroke-width="3"/><path d="M0 32 Q-10 44 -20 38 M0 32 Q10 44 20 38" stroke="#3a2416" stroke-width="4" fill="none"/>
        <g stroke="#3a2416" stroke-width="2.5"><path d="M-30 30 L-80 22 M-30 36 L-80 40 M30 30 L80 22 M30 36 L80 40"/></g></g>
      <ellipse cx="-30" cy="12" rx="26" ry="12" fill="#f6e4cc" stroke="#3a2416" stroke-width="4"/><ellipse cx="30" cy="12" rx="26" ry="12" fill="#f6e4cc" stroke="#3a2416" stroke-width="4"/></g>`;

  // ---------------- araba (yan görünüş, burnu solda) ----------------
  function arabaYan() {
    return `<g id="glAraba">
      <ellipse cx="0" cy="62" rx="340" ry="22" fill="#3a2416" opacity=".25"/>
      <g id="glArabaGovde">
        <!-- kabin -->
        <path ${C} d="M-200 -70 L-140 -200 Q-128 -222 -100 -222 L120 -222 Q150 -222 168 -196 L230 -70Z" fill="#f2e6cc"/>
        <path ${CI} d="M-176 -74 L-126 -190 Q-118 -204 -98 -204 L-10 -204 L-10 -74Z" fill="#b8d0d4" opacity=".55"/>
        <path ${CI} d="M10 -74 L10 -204 L116 -204 Q138 -204 150 -186 L204 -74Z" fill="#b8d0d4" opacity=".55"/>
        <g id="glArabaKoltuk"><path ${CI} d="M60 -80 L70 -170 Q80 -184 100 -180 L110 -80Z" fill="#8a5a3a"/></g>
        <clipPath id="glKoltukKes"><rect x="-260" y="-240" width="520" height="200"/></clipPath><g clip-path="url(#glKoltukKes)"><g id="glKarAraba"></g></g>
        <path d="M30 -196 L56 -196 L30 -130Z" fill="#fff" opacity=".45"/>
        <!-- gövde -->
        <path ${C} d="M-330 -10 Q-334 -64 -290 -72 L290 -72 Q330 -66 334 -16 L336 30 Q330 44 310 44 L-310 44 Q-332 44 -332 26Z" fill="#c8543a"/>
        <path d="M-320 -30 L326 -30" stroke="#f2e6cc" stroke-width="10"/>
        <path d="M-300 20 Q0 34 300 20 L310 40 L-310 40Z" fill="#8a3420" opacity=".5"/>
        <path d="M-280 -62 L280 -62" stroke="#fff" stroke-width="6" opacity=".35" stroke-linecap="round"/>
        <line x1="-10" y1="-70" x2="-10" y2="40" ${CI}/><rect ${CI} x="-70" y="-50" width="34" height="10" rx="4" fill="#d8d8dc"/><rect ${CI} x="60" y="-50" width="34" height="10" rx="4" fill="#d8d8dc"/>
        <rect ${CI} x="-346" y="10" width="40" height="22" rx="8" fill="#d8d8dc"/><rect ${CI} x="306" y="10" width="40" height="22" rx="8" fill="#d8d8dc"/>
        <ellipse ${CI} cx="-322" cy="-40" rx="12" ry="18" fill="#fff6c8"/><rect ${CI} x="314" y="-48" width="16" height="26" rx="4" fill="#e83a2a"/>
        <circle cx="240" cy="-44" r="9" fill="#2a6ac8" stroke="#3a2416" stroke-width="3"/><circle cx="240" cy="-44" r="4" fill="#fff"/>
        <path ${CI} d="M-180 -72 L-196 -100 L-166 -100Z" fill="#d8d8dc"/></g>
      ${[-200, 200].map(x => `<g class="teker" transform="translate(${x} 40)"><circle ${C} r="62" fill="#2a2420"/><circle r="40" fill="#c8c8cc" ${CI}/>
        <g class="jant"><circle r="14" fill="#e83a2a" ${CI}/>${[0, 72, 144, 216, 288].map(a => `<rect x="-4" y="-38" width="8" height="18" fill="#8a8a90" transform="rotate(${a})"/>`).join("")}</g></g>`).join("")}
      <g id="glToz" opacity="0">${Array.from({ length: 7 }, (_, i) => `<circle class="tz" data-i="${i}" cx="0" cy="0" r="${22 + i * 4}" fill="#e8dcc8" stroke="#a89880" stroke-width="3"/>`).join("")}</g>
    </g>`;
  }

  // ================= sahneler =================
  function yan() {
    return `<g id="glKam">${evler()}${kedi("glKedi", 745, 1110, 0.42)}
      <g id="glKarYan"></g>
      <g id="glArabaKap">${arabaYan()}</g>
      ${etiket("glYerVar", 760, 880, "BU KADAR YER VAR!", 34, "#3a2416", "#f2c744", -3)}
      <g id="glYerOk" opacity="0"><path d="M0 0 L300 0" stroke="#f2c744" stroke-width="10" stroke-dasharray="20 14"/><path d="M0 -20 L-30 0 L0 20Z M300 -20 L330 0 L300 20Z" fill="#f2c744" stroke="#3a2416" stroke-width="4"/></g>
      ${patlama("glOne", 300, 900, "ÖNE!", 54, "#fff", "#e8463a", 100)}
      ${etiket("glKurban", 860, 840, "KURBAN OLAYIM!", 40, "#fff", "#c8463a", -3)}
      ${etiket("glSivas", 700, 840, "SİVAS'TA GEL NE DEMEK?", 36, "#3a2416", "#f2c744", 2)}
      ${etiket("glSinav", 860, 840, "SINAV MI BU?!", 40, "#fff", "#3a6aa8", -2)}
      ${etiket("glSuKadar", 820, 840, "ŞU KADAR YER VAR!", 36, "#3a2416", "#f2c744", -2)}
      <g id="glKafaDur" opacity="0" transform="translate(950 860)"><text x="0" y="0" text-anchor="middle" ${F} font-size="80" fill="#f2c744" stroke="#3a2416" stroke-width="10" paint-order="stroke">?!</text></g>
      </g>`;
  }
  function kadin() {
    // yakın plan: büyütülmüş mahalle (arka), araba kapısı ve camı (ön)
    return `<g id="glKam"><g transform="translate(540 700) scale(1.9) translate(-540 -560)">${evler()}</g>
      <rect x="-300" y="-300" width="1680" height="2600" fill="#f4e4c4" opacity=".18"/>
      <!-- tavan ve direkler -->
      <path ${C} d="M-100 330 L1180 330 L1180 400 L-100 400Z" fill="#f2e6cc"/>
      <path ${C} d="M80 400 L130 400 L60 1140 L-20 1140Z" fill="#f2e6cc"/><path ${C} d="M940 400 L1000 400 L1100 1140 L1020 1140Z" fill="#f2e6cc"/>
      <rect x="130" y="400" width="810" height="740" fill="#3a3028" opacity=".5"/>
      <path ${C} d="M800 520 L880 450 Q930 440 940 500 L960 1140 L800 1140Z" fill="#8a5a3a"/>
      <g id="glKarKadin"></g>
      <path d="M150 420 L330 420 L170 900Z M600 420 L680 420 L540 760Z" fill="#fff" opacity=".22"/>
      <!-- kapı -->
      <path ${C} d="M-120 1120 L1200 1120 L1200 2100 L-120 2100Z" fill="#c8543a"/>
      <path d="M-120 1120 L1200 1120 L1200 1170 L-120 1170Z" fill="#f2e6cc" stroke="#3a2416" stroke-width="6"/>
      <path d="M-120 1360 L1200 1360" stroke="#f2e6cc" stroke-width="22"/>
      <path d="M-120 1200 L1200 1200" stroke="#fff" stroke-width="10" opacity=".3"/>
      <rect ${C} x="640" y="1250" width="160" height="34" rx="12" fill="#d8d8dc"/>
      <path ${C} d="M-60 1060 L80 1040 L100 1120 L-60 1140Z" fill="#c8543a"/><path ${CI} d="M-44 1064 L70 1050 L84 1110 L-44 1124Z" fill="#b8d0d4"/>
      </g>`;
  }
  function amca() {
    return `<g id="glKam"><g transform="translate(540 760) scale(1.5) translate(-540 -620)">${evler()}${kedi("glKedi", 980, 1110, 0.42)}</g>
      <rect x="-300" y="-300" width="1680" height="2600" fill="#f4e4c4" opacity=".14"/>
      <g id="glKarAmca"></g>
      ${etiket("glKurban", 540, 330, "KURBAN OLAYIM!", 46, "#fff", "#c8463a", -3)}
      ${etiket("glSivas", 540, 330, "SİVAS'TA GEL NE DEMEK?", 40, "#3a2416", "#f2c744", 2)}
      <g id="glMesafe" opacity="0" transform="translate(540 1060)"><path d="M-190 0 L190 0" stroke="#f2c744" stroke-width="9" stroke-dasharray="18 12"/><path d="M-190 -18 L-216 0 L-190 18Z M190 -18 L216 0 L190 18Z" fill="#f2c744" stroke="#3a2416" stroke-width="4"/>
        <text x="0" y="-22" text-anchor="middle" ${F} font-size="40" fill="#fff" stroke="#3a2416" stroke-width="7" paint-order="stroke">ŞU KADAR!</text></g>
      ${etiket("glSinav", 540, 330, "SINAV MI BU?!", 46, "#fff", "#3a6aa8", -2)}
      <g id="glKafaDur" opacity="0" transform="translate(540 290)"><text x="0" y="0" text-anchor="middle" ${F} font-size="54" fill="#f2c744" stroke="#3a2416" stroke-width="9" paint-order="stroke">?!</text></g>
      </g>`;
  }
  function arka() {
    return `<g id="glKam"><g transform="translate(540 600) scale(1.7) translate(-540 -620)">${evler()}</g>
      <rect x="-300" y="-300" width="1680" height="2600" fill="#f4e4c4" opacity=".14"/>
      <g transform="translate(470 1150)">
        <ellipse cx="0" cy="430" rx="460" ry="40" fill="#3a2416" opacity=".25"/>
        <path ${C} d="M-300 -80 L-240 -330 Q-226 -360 -190 -360 L190 -360 Q226 -360 240 -330 L300 -80Z" fill="#f2e6cc"/>
        <path ${CI} d="M-270 -90 L-220 -320 Q-210 -336 -186 -336 L186 -336 Q210 -336 220 -320 L270 -90Z" fill="#9ab4b8"/>
        <g ${CI}><circle cx="-120" cy="-200" r="64" fill="#8a3220"/><circle cx="-80" cy="-240" r="44" fill="#8a3220"/><circle cx="-160" cy="-240" r="40" fill="#8a3220"/></g>
        <path ${CI} d="M40 -110 L50 -250 Q60 -270 90 -266 L110 -110Z" fill="#8a5a3a"/>
        <path d="M-250 -110 L-180 -320 L-140 -320 L-210 -110Z" fill="#fff" opacity=".3"/>
        <path ${C} d="M-430 -60 Q-430 -100 -390 -100 L390 -100 Q430 -100 430 -60 L430 260 Q430 300 390 300 L-390 300 Q-430 300 -430 260Z" fill="#c8543a"/>
        <path d="M-420 0 L420 0" stroke="#f2e6cc" stroke-width="14"/>
        <path d="M-400 230 Q0 260 400 230 L410 290 L-410 290Z" fill="#8a3420" opacity=".5"/>
        <rect ${C} x="-400" y="40" width="130" height="80" rx="14" fill="#e83a2a"/><rect ${C} x="270" y="40" width="130" height="80" rx="14" fill="#e83a2a"/>
        <rect x="-384" y="52" width="40" height="56" rx="8" fill="#ffb0a0" opacity=".6"/><rect x="286" y="52" width="40" height="56" rx="8" fill="#ffb0a0" opacity=".6"/>
        <g id="glStop" opacity="0"><ellipse cx="-335" cy="80" rx="110" ry="80" fill="#ff5a3a" opacity=".35"/><ellipse cx="335" cy="80" rx="110" ry="80" fill="#ff5a3a" opacity=".35"/></g>
        <rect ${C} x="-150" y="130" width="300" height="80" rx="10" fill="#fbfbf6"/><text x="0" y="188" text-anchor="middle" ${F} font-size="58" fill="#1a1a2a">58 GEL 58</text>
        <circle cx="210" cy="-40" r="22" fill="#2a6ac8" stroke="#3a2416" stroke-width="4"/><circle cx="210" cy="-40" r="12" fill="#fff"/><circle cx="210" cy="-40" r="6" fill="#1a3a8a"/>
        <rect ${C} x="-450" y="300" width="900" height="50" rx="20" fill="#d8d8dc"/>
        <rect ${C} x="-420" y="340" width="110" height="100" rx="20" fill="#2a2420"/><rect ${C} x="310" y="340" width="110" height="100" rx="20" fill="#2a2420"/>
      </g>
      <g id="glKarArka"></g>
      ${etiket("glSivas2", 540, 420, "SİVAS'TA GEL NE DEMEK?", 52, "#3a2416", "#f2c744", 2)}
      </g>`;
  }
  function kalabalik() {
    const kisi = (x, y, sc, i) => { const ten = ["#f2c4a0", "#dca070", "#c88a5a", "#f0d0b0"][i % 4], sac = ["#3a2a20", "#8a3220", "#d8d8dc", "#1a1a1a", "#6a4a2a"][i % 5],
        ust = ["#3a8a8a", "#e8463a", "#f2c744", "#7a5aa8", "#5a6a42", "#c8543a", "#3a6aa8"][i % 7];
      return `<g class="kisi" data-i="${i}" transform="translate(${x} ${y}) scale(${sc})"><g class="kb">
        <path ${C} d="M-80 120 Q-90 60 -40 50 L40 50 Q90 60 80 120 L90 330 L-90 330Z" fill="${ust}"/>
        <path d="M30 60 Q80 70 76 140 L84 330 L50 330Z" fill="#000" opacity=".15"/>
        <ellipse ${C} cx="0" cy="-20" rx="62" ry="70" fill="${ten}"/>
        <path d="M30 -70 Q70 -20 40 40" stroke="#000" stroke-width="22" opacity=".1" fill="none"/>
        ${i % 3 === 0 ? `<path ${C} d="M-66 -30 Q-70 -100 0 -100 Q70 -100 66 -30 Q40 -70 0 -66 Q-40 -70 -66 -30Z" fill="${sac}"/>` : i % 3 === 1 ? `<path ${C} d="M-70 -10 Q-80 -110 0 -104 Q80 -110 70 -10 L76 60 Q60 20 56 -30 Q0 -50 -56 -30 Q-60 20 -76 60Z" fill="${sac}"/>` : `<path ${C} d="M-70 -40 Q0 -80 70 -40 Q80 -60 60 -80 Q0 -110 -60 -80 Q-80 -60 -70 -40Z" fill="#6a6e78"/><path d="M-70 -40 Q0 -60 90 -36" stroke="#3a2416" stroke-width="6" fill="none"/>`}
        <circle cx="-22" cy="-24" r="9" fill="#2a1a10"/><circle cx="22" cy="-24" r="9" fill="#2a1a10"/>
        <ellipse class="ag" cx="0" cy="22" rx="18" ry="14" fill="#7a2a1a" stroke="#3a2416" stroke-width="4"/>
        <g class="el"><path ${C} d="M-70 80 Q-140 20 -120 -60" fill="none" stroke-width="30" stroke="${ust}"/><circle ${CI} cx="-120" cy="-70" r="22" fill="${ten}"/></g></g></g>`; };
    const sira = [];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) sira.push([90 + i * 180 + (r % 2) * 90, 820 + r * 190, 0.62 + r * 0.14, r * 6 + i]);
    return `<g id="glKam"><g transform="translate(540 560) scale(1.5) translate(-540 -620)">${evler()}</g>
      <rect x="-300" y="-300" width="1680" height="2600" fill="#f4e4c4" opacity=".14"/>
      ${sira.map(([x, y, sc, i]) => kisi(x, y, sc, i)).join("")}
      <g id="glGeller">${Array.from({ length: 12 }, (_, i) => `<g class="gb" data-i="${i}" opacity="0" transform="translate(${(80 + rnd(i) * 920).toFixed(0)} ${(420 + rnd(i + 4) * 520).toFixed(0)})">
        <path d="M-80 -40 Q-84 -74 -46 -74 L46 -74 Q84 -74 80 -40 L80 6 Q80 30 50 30 L10 30 L-10 56 L-6 30 L-46 30 Q-80 30 -80 6Z" fill="#fffaf0" stroke="#3a2416" stroke-width="5"/>
        <text x="0" y="-8" text-anchor="middle" ${F} font-size="46" fill="#c8463a">GEL!</text></g>`).join("")}</g>
      <g id="glSayac" transform="translate(540 330)"><rect x="-230" y="-56" width="460" height="96" rx="30" fill="#3a2416" opacity=".85"/><text class="t" x="0" y="12" text-anchor="middle" ${F} font-size="50" fill="#f2c744">+3 KİŞİ</text></g>
      </g>`;
  }
  function nikah() {
    return `<g id="glKam"><rect x="-300" y="-300" width="1680" height="2600" fill="#b8323a"/>
      <g opacity=".5">${Array.from({ length: 14 }, (_, i) => `<path d="M${-200 + i * 110} -300 Q${-160 + i * 110} 700 ${-200 + i * 110} 1700" stroke="#8a1a24" stroke-width="40" fill="none"/>`).join("")}</g>
      <path d="M-300 -300 L1380 -300 L1380 120 Q540 260 -300 120Z" fill="#8a1a24"/>
      <g transform="translate(540 380)"><rect ${C} x="-260" y="-56" width="520" height="104" rx="18" fill="#fbf2e0"/>
        <text x="0" y="24" text-anchor="middle" ${F} font-size="66" fill="#b8323a">MUTLULUKLAR</text>
        ${[-310, 310].map(x => `<g transform="translate(${x} 0)"><circle r="40" fill="#f2c744" stroke="#3a2416" stroke-width="5"/><circle r="40" fill="#fff" opacity=".2"/></g>`).join("")}</g>
      ${Array.from({ length: 16 }, (_, i) => `<circle cx="${(rnd(i) * 1080).toFixed(0)}" cy="${(rnd(i + 2) * 600 + 100).toFixed(0)}" r="${(8 + rnd(i + 5) * 10).toFixed(0)}" fill="${["#f2c744", "#fff", "#f07a9a"][i % 3]}" opacity=".7"/>`).join("")}
      <!-- gelin -->
      <g transform="translate(330 820)">
        <path d="M-180 -40 Q-150 -260 0 -270 Q150 -260 180 -40 L220 700 L-220 700Z" fill="#fff" opacity=".75" stroke="#d8d0c8" stroke-width="4"/>
        <path ${C} d="M-130 230 Q-160 600 -200 760 L200 760 Q160 600 130 230 Q0 260 -130 230Z" fill="#fbfbf8"/>
        <path ${C} d="M-100 120 Q0 100 100 120 L130 240 Q0 270 -130 240Z" fill="#fbfbf8"/>
        <ellipse ${C} cx="0" cy="-60" rx="100" ry="112" fill="#f2c4a0"/>
        <path ${C} d="M-104 -70 Q-110 -180 0 -184 Q110 -180 104 -70 Q80 -130 0 -136 Q-80 -130 -104 -70Z" fill="#3a2a20"/>
        <path d="M-70 -170 Q0 -210 70 -170" stroke="#f2c744" stroke-width="12" fill="none"/>
        <path d="M-50 -60 Q-36 -72 -22 -60 M22 -60 Q36 -72 50 -60" stroke="#3a2416" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M-26 0 Q0 18 26 0" stroke="#c8323a" stroke-width="8" fill="none" stroke-linecap="round"/>
        <g ${CI}>${Array.from({ length: 7 }, (_, i) => `<circle cx="${-30 + (i % 4) * 20}" cy="${300 + Math.floor(i / 4) * 20}" r="14" fill="${i % 2 ? "#f07a9a" : "#fbfbf8"}"/>`).join("")}</g></g>
      <g id="glKarNikah"></g>
      <!-- damat ceketi (amcanın üstüne) -->
      <g id="glDamat"><path ${C} d="M-210 0 Q-250 240 -210 520 L210 520 Q250 240 210 0 Q120 -30 60 40 L0 200 L-60 40 Q-120 -30 -210 0Z" fill="#1e1e26"/>
        <path d="M-60 40 L0 200 L60 40" fill="#fbfbf8" stroke="#3a2416" stroke-width="4"/><path ${CI} d="M-40 50 L0 70 L40 50 L40 90 L0 70 L-40 90Z" fill="#1e1e26"/>
        <path ${CI} d="M-150 120 Q-130 100 -110 120 Q-130 150 -150 120Z" fill="#f07a9a"/></g>
      <!-- nikâh masası -->
      <rect ${C} x="-100" y="1240" width="1280" height="400" fill="#7a2a20"/><path d="M-100 1240 L1180 1240 L1180 1290 L-100 1290Z" fill="#fbf2e0" stroke="#3a2416" stroke-width="6"/>
      <g transform="translate(700 1220)"><rect ${C} x="-90" y="-30" width="180" height="40" rx="6" fill="#b8323a"/><text x="0" y="0" text-anchor="middle" ${F} font-size="20" fill="#f2c744">EVLENME CÜZDANI</text></g>
      <g transform="translate(420 1200)"><rect ${CI} x="-8" y="-60" width="16" height="70" fill="#f2c744"/><path d="M-20 -60 L20 -60 L0 -100Z" fill="#fff"/></g>
      <rect x="-300" y="-300" width="1680" height="2600" fill="#fff0f0" opacity=".08"/>
      </g>`;
  }
  function vites() {
    return `<g id="glKam"><rect x="-300" y="-300" width="1680" height="2600" fill="#5a3a2a"/>
      <g opacity=".35">${Array.from({ length: 26 }, (_, r) => Array.from({ length: 16 }, (_, c) => `<circle cx="${-200 + c * 90 + (r % 2) * 45}" cy="${800 + r * 50}" r="10" fill="#3a2418"/>`).join("")).join("")}</g>
      <!-- torpido ve radyo -->
      <path ${C} d="M-300 -300 L1380 -300 L1380 520 Q540 620 -300 520Z" fill="#6a4a36"/>
      <path d="M-300 470 Q540 570 1380 470" stroke="#8a6a52" stroke-width="18" fill="none"/>
      <g transform="translate(540 280)"><rect ${C} x="-210" y="-90" width="420" height="180" rx="22" fill="#3a2a20"/><rect ${CI} x="-170" y="-60" width="240" height="70" rx="8" fill="#e8c878"/>
        <g stroke="#7a5a2a" stroke-width="4">${Array.from({ length: 12 }, (_, i) => `<line x1="${-160 + i * 20}" y1="-50" x2="${-160 + i * 20}" y2="${i % 3 ? -36 : -26}"/>`).join("")}</g><rect x="-40" y="-60" width="6" height="70" fill="#c8323a"/>
        <circle ${CI} cx="140" cy="-24" r="30" fill="#8a8a90"/><circle ${CI} cx="-130" cy="50" r="18" fill="#8a8a90"/><circle ${CI} cx="130" cy="50" r="18" fill="#8a8a90"/></g>
      <!-- vites körüğü ve kolu -->
      <g transform="translate(540 1480) scale(1.55)">
        <ellipse ${C} cx="0" cy="120" rx="220" ry="80" fill="#2a2420"/>
        <path ${C} d="M-150 120 Q-130 -80 -40 -140 L40 -140 Q130 -80 150 120Z" fill="#3a3028"/>
        <g stroke="#1a1410" stroke-width="6" fill="none">${[-60, -10, 40, 90].map(y => `<path d="M${-130 + (y + 140) * 0.12} ${y} Q0 ${y + 22} ${130 - (y + 140) * 0.12} ${y}"/>`).join("")}</g>
        <g id="glKol"><rect ${C} x="-16" y="-420" width="32" height="300" rx="10" fill="#c8c8cc"/><rect x="-8" y="-400" width="8" height="260" fill="#fff" opacity=".5"/>
          <ellipse ${C} cx="0" cy="-450" rx="74" ry="64" fill="#1a1a1e"/><ellipse cx="-20" cy="-474" rx="26" ry="16" fill="#fff" opacity=".25"/>
          <g transform="translate(0 -452)" stroke="#e8e8ec" stroke-width="5" fill="none"><path d="M-30 -24 L-30 24 M0 -24 L0 24 M30 -24 L30 24 M-30 0 L30 0"/>
            <g fill="#e8e8ec" stroke="none" font-family="Baloo2EB" font-size="16" text-anchor="middle"><text x="-30" y="-30">1</text><text x="0" y="-30">3</text><text x="30" y="-30">5</text><text x="-30" y="42">2</text><text x="0" y="42">4</text><text x="30" y="42">R</text></g></g>
          <circle cx="0" cy="-380" r="16" fill="#2a6ac8" stroke="#3a2416" stroke-width="4"/><circle cx="0" cy="-380" r="7" fill="#fff"/></g></g>
      <!-- ablanın eli (sağdan) -->
      <g id="glEl" transform="translate(860 860)"><path ${C} d="M400 -40 L120 -10 Q60 0 40 30 L60 90 L420 60Z" fill="#b03a6a"/>
        <g fill="#f4e4cc">${[[300, 10], [220, 30], [360, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join("")}</g>
        <path ${C} d="M50 20 Q-60 -10 -90 30 Q-100 60 -70 70 L-20 76 Q20 90 60 80Z" fill="#f2c4a0"/>
        ${[0, 1, 2, 3].map(i => `<path ${CI} d="M${-70 + i * 8} ${36 + i * 10} Q${-120 + i * 6} ${40 + i * 12} ${-118 + i * 6} ${56 + i * 12}" stroke-width="18" stroke="#f2c4a0" fill="none"/><ellipse cx="${-120 + i * 6}" cy="${58 + i * 12}" rx="9" ry="7" fill="#c8303a"/>`).join("")}
        <g fill="none" stroke="#e0b440" stroke-width="7"><ellipse cx="90" cy="40" rx="14" ry="40"/><ellipse cx="110" cy="38" rx="14" ry="40"/></g></g>
      <!-- amcanın işaret eden eli (soldan) -->
      <g id="glAmcaEl" transform="translate(-60 900)"><path ${C} d="M-300 -60 L150 -10 L150 80 L-300 60Z" fill="#f6f2e8"/>
        <path ${C} d="M150 0 Q200 -10 220 20 L320 20 Q340 30 320 44 L220 50 Q210 90 160 80Z" fill="#dca070"/></g>
      ${patlama("glBos", 540, 470, "BOŞ VİTES!", 54, "#fff", "#3a6aa8", 150)}
      ${patlama("glTak", 540, 470, "VİTESE TAK!", 50, "#3a2416", "#f2c744", 150)}
      <rect x="-300" y="-300" width="1680" height="2600" fill="#f4d8a0" opacity=".06"/>
      </g>`;
  }

  window.gelKur = (ids, sahne) => {
    const kok = el("arkaGel");
    const v = SAHNELER.includes(sahne);
    kok.style.display = v ? "" : "none";
    kok.innerHTML = "";
    if (!v) return;
    const tasi = (id, kap) => { if (el(id) && el(kap)) el(kap).appendChild(el(id)); };
    const govde = { gl_yan: yan, gl_kadin: kadin, gl_amca: amca, gl_arka: arka, gl_kalabalik: kalabalik, gl_nikah: nikah, gl_vites: vites }[sahne];
    kok.innerHTML = govde() + `<g id="glDoku">${doku()}</g>`;
    if (sahne === "gl_yan") { tasi("abla", "glKarAraba"); tasi("gelamca", "glKarYan"); }
    if (sahne === "gl_kadin") tasi("abla", "glKarKadin");
    if (sahne === "gl_amca") tasi("gelamca", "glKarAmca");
    if (sahne === "gl_arka") tasi("gelamca", "glKarArka");
    if (sahne === "gl_kalabalik") tasi("gelamca", "glKam");
    if (sahne === "gl_nikah") { tasi("gelamca", "glKarNikah"); }
  };
  // doku katmanı ve kameranın üstünde kalsın diye karakter/doku sırası Kur'da kurulur

  // ---------------- zaman çizelgesi ----------------
  // gl_yan'da arabanın x konumu (replik → [başlangıç, bitiş])
  const ARABA = { 1: [380, 380], 4: [380, 405], 7: [405, 405], 20: [405, 415], 29: [415, 300], 30: [300, 210], 32: [210, -700] };

  window.gelKare = (a, xi) => {
    const S = a.sahne;
    if (!SAHNELER.includes(S)) return 0;
    const e = a.efekt || {}, s = e.t ?? 0, sure = e.sure || 2, t = a.t, R = KARE_REF, rp = a.replik || 0, u = Math.min(1, s / sure);
    let sars = 0;
    const ab = R.abla, am = R.gelamca;
    const kedi = el("glKedi");
    if (kedi) {
      kedi.querySelector(".kuyruk").setAttribute("transform", `rotate(${(Math.sin(t * 2.2) * 10).toFixed(1)} 50 0)`);
      const kirp = (t % 3.2) < 0.14; kedi.querySelector(".gz").setAttribute("opacity", kirp ? 0 : 1); kedi.querySelector(".gk").setAttribute("opacity", kirp ? 1 : 0);
    }
    document.querySelectorAll("#arkaGel .camasir").forEach(c => { const i = +c.dataset.i; const m = c.getAttribute("transform").match(/translate\([^)]*\)/)[0];
      c.setAttribute("transform", `${m} rotate(${(Math.sin(t * 1.8 + i) * 5).toFixed(1)})`); });

    if (S === "gl_yan") {
      // araba: hep aynı yerde bekler; abla "geliyorum" der ama gelmez. Sonda öne fırlar ve gider.
      const ax = rp <= 3 ? 380 : rp === 4 ? L2(380, 420, ar(1.0, 1.9, s)) : rp < 20 ? 420 : rp === 20 ? L2(420, 436, ar(1.0, 2.4, s)) : rp < 29 ? 436
        : rp === 29 ? L2(436, 330, ar(1.0, 1.3, s)) : rp === 30 ? L2(330, 250, ar(0, 0.8, s)) : rp === 31 ? 250 : L2(250, -1000, ar(1.0, sure, s));
      const silk = (rp === 29 && s > 1.0 && s < 1.5) || (rp === 30 && s < 0.6) ? Math.sin(t * 40) * 3 : 0;
      el("glAraba").setAttribute("transform", `translate(${ax.toFixed(1)} 1300) scale(1.1)`);
      el("glArabaGovde").setAttribute("transform", `translate(0 ${(Math.sin(t * 30) * 1.2 + silk).toFixed(1)}) rotate(${(rp === 29 && s > 1 && s < 1.4 ? -1.5 : 0)})`);
      el("glAraba").querySelectorAll(".jant").forEach(j => j.setAttribute("transform", `rotate(${(ax * 1.4).toFixed(1)})`));
      const tz = rp === 29 ? ar(1.0, 1.1, s) * (1 - ar(1.8, 2.2, s)) : rp === 30 ? 1 - ar(0.8, 1.4, s) : rp === 32 ? ar(1.0, 1.2, s) : 0;
      el("glToz").setAttribute("opacity", tz.toFixed(3));
      el("glToz").querySelectorAll(".tz").forEach(c => { const i = +c.dataset.i, f = (t * 1.6 + i / 7) % 1; c.setAttribute("cx", (330 + f * 160 + i * 6).toFixed(1)); c.setAttribute("cy", (40 - f * 50 - (i % 3) * 10).toFixed(1)); c.setAttribute("opacity", (1 - f).toFixed(2)); });
      // abla: şoför camında, başını sağa (amcaya) çevirmiş
      if (ab) { yarim(ab, -84, -146, 0.31, 4); don(ab, 46, -2); }
      // amca: arabanın arkasında, 3/4 dönük arabaya bakar; gel gel derken iki eliyle kendine çağırır
      if (am) {
        const hop = rp === 30 ? Math.abs(Math.sin(ar(0, 0.6, s) * Math.PI)) * 40 : 0;
        const amx = 945;
        koy(am, "gelamca", amx, 1392 - hop, 0.29, Math.sin(t * 3) * 1.2 - 2);
        if ([4, 7, 20, 29].includes(rp)) { const c = Math.sin(t * 7); kolKoy(am.kolSol, 70 + c * 30, 60 + c * 30); kolKoy(am.kolSag, 70 + c * 30, 60 + c * 30); }
        if (rp === 6) { kolKoy(am.kolSol, 72, 40); kolKoy(am.kolSag, 72, 40); }
        don(am, -44, 4, true);
        // "ben başka yere park ederim" → amca şaşkın: irkilir, gözler büyür, kollar iki yana açılır
        if (rp >= 32) {
          const k = rp === 33 ? 1 : ar(0.7, 1.0, s), irk = rp === 32 ? Math.exp(-Math.max(0, s - 0.7) * 5) * Math.sin(Math.max(0, s - 0.7) * 14) * (s > 0.7 ? 1 : 0) : 0;
          kolKoy(am.kolSol, L2(10, 105, k), L2(10, 35, k)); kolKoy(am.kolSag, L2(10, 105, k), L2(10, 35, k));
          for (const gz of am.gozler) { const sc = 1 + 0.4 * k; gz.e.setAttribute("transform", `translate(${gz.cx} ${gz.cy}) scale(${sc}) translate(${-gz.cx} ${-gz.cy})`); }
          am.kafa.setAttribute("transform", (am.kafa.getAttribute("transform") || "") + ` translate(0 ${(-30 * Math.abs(irk)).toFixed(1)})`);
          const m = am.g.getAttribute("transform"); am.g.setAttribute("transform", m.replace(/translate\(([-\d.]+) ([-\d.]+)\)/, (q, x, y) => `translate(${x} ${(+y - 40 * Math.abs(irk)).toFixed(1)})`));
        }
      }
      // kamera: hep geniş plan (iki karakter de kadrajda); konuşana doğru hafifçe kayar
      const fxH = a.konusan === "abla" ? 560 : 610;
      const kz = rp === 32 ? L2(1.2, 1.9, ar(1.2, 2.4, s)) : rp === 33 ? 1.9 : 1.2 + 0.03 * yum(u);
      kamera("glKam", rp >= 32 ? L2(fxH, 860, ar(1.2, 2.4, rp === 33 ? 9 : s)) : rp >= 29 && rp <= 31 ? L2(fxH, 470, ar(0.8, 1.6, rp === 29 ? s : 9)) : fxH, rp >= 32 ? L2(1270, 1180, ar(1.2, 2.4, rp === 33 ? 9 : s)) : 1270, kz);
      const yerVar = rp === 4 ? ar(2.0, 2.2, s) : rp === 20 ? ar(0.4, 0.6, s) * (1 - ar(sure - 0.3, sure, s)) : rp === 11 ? ar(1.6, 1.8, s) * (1 - ar(sure - 0.2, sure, s)) : 0;
      goster("glYerVar", 0);
      const ok = el("glYerOk"); ok.setAttribute("opacity", yerVar.toFixed(3));
      ok.setAttribute("transform", `translate(${(ax + 380).toFixed(1)} 1360) scale(${(0.36 + 0.03 * Math.sin(t * 6)).toFixed(3)} 1)`);
      const lab = (id, r0, t0) => goster(id, rp === r0 ? ar(t0, t0 + 0.2, s) * (1 - ar(sure - 0.25, sure, s)) : 0, rp === r0 ? 0.9 * pp(ar(t0, t0 + 0.4, s)) : 0.9);
      lab("glSuKadar", 6, 0.3); lab("glKurban", 8, 1.2); lab("glSivas", 11, 0.2); lab("glSinav", 23, 0.6);
      goster("glKafaDur", rp >= 32 ? ar(0.8, 1.0, rp === 33 ? 9 : s) : rp === 13 || rp === 14 ? ar(0.3, 0.5, s) * (1 - ar(sure - 0.2, sure, s)) : 0, 1 + 0.06 * Math.sin(t * 8));
      goster("glOne", rp === 30 ? ar(0.1, 0.25, s) * (1 - ar(sure - 0.3, sure, s)) : 0, rp === 30 ? pp(ar(0.1, 0.4, s)) : 1);
      if (rp === 29 && s > 1.0 && s < 1.3) sars = 6;
    }
    if (S === "gl_kadin") {
      kamera("glKam", 540, 860, 1.0 + 0.04 * yum(u));
      if (ab) {
        const kac = rp === 15 ? 1 : 0;
        yarim(ab, 470, 720 + Math.sin(t * 1.5) * 4, 0.95, Math.sin(t * 0.9) * 2 + (rp === 15 ? 6 : 0));
        if (rp === 28) { kolKoy(ab.kolSol, 150, 140); kolKoy(ab.kolSag, 150, 140); }   // ellerini yanaklarına götürür
      }
    }
    if (S === "gl_amca") {
      const z = { 3: 1.0, 6: 1.05, 8: 1.08, 9: 1.12, 13: 1.0, 14: 1.12, 16: 1.18, 22: 1.05, 23: 1.12 }[rp] || 1.05;
      kamera("glKam", 540, 920, z * (1 + 0.04 * yum(u)));
      if (am) {
        const zipla = rp === 22 ? Math.abs(Math.sin(t * 4)) * 0 : 0;
        yarim(am, 540, 640 - zipla + Math.sin(t * 1.4) * 4, 1.0, Math.sin(t * 0.9) * 2);
        if (rp === 6) { kolKoy(am.kolSol, 72, 50); kolKoy(am.kolSag, 72, 50); }   // "şu kadar" (eller açık)
      }
      goster("glKurban", rp === 8 ? ar(1.2, 1.4, s) * (1 - ar(sure - 0.25, sure, s)) : 0, rp === 8 ? 0.85 * pp(ar(1.2, 1.6, s)) : 0.85);
      goster("glSinav", rp === 23 ? ar(0.6, 0.8, s) * (1 - ar(sure - 0.25, sure, s)) : 0, rp === 23 ? 0.85 * pp(ar(0.6, 1.0, s)) : 0.85);
      goster("glSivas", 0);
      const ms = el("glMesafe"); ms.setAttribute("opacity", (rp === 6 ? ar(0.3, 0.5, s) * (1 - ar(sure - 0.2, sure, s)) : 0).toFixed(3));
      ms.setAttribute("transform", `translate(540 1080) scale(${(1 + 0.04 * Math.sin(t * 6)).toFixed(3)})`);
      goster("glKafaDur", rp >= 32 ? ar(0.8, 1.0, rp === 33 ? 9 : s) : rp === 13 || rp === 14 ? ar(0.3, 0.5, s) : 0, 1 + 0.06 * Math.sin(t * 8));
    }
    if (S === "gl_arka") {
      kamera("glKam", 560, 980, 1.0 + 0.05 * yum(u));
      if (am) { yarim(am, 820, 700 + Math.sin(t * 1.4) * 4, 0.66, -4); const c = Math.sin(t * 6); kolKoy(am.kolSag, 80 + c * 20, 70 + c * 20); }
      el("glStop").setAttribute("opacity", Math.sin(t * 3) > 0 ? 1 : 0.3);
      goster("glSivas2", ar(0.2, 0.4, s) * (1 - ar(sure - 0.25, sure, s)), 0.85 * pp(ar(0.2, 0.6, s)));
    }
    if (S === "gl_kalabalik") {
      kamera("glKam", 540, 980, 1.0 + 0.06 * yum(u));
      if (am) { yarim(am, 540, 1180, 0.6, 0); don(am, -30, 0, true); const c = Math.sin(t * 7); kolKoy(am.kolSol, 90 + c * 30, 60 + c * 30); kolKoy(am.kolSag, 90 + c * 30, 60 + c * 30); }
      // kişiler sırayla belirir: önce 3, sonra 5, sonra herkes
      const n = Math.floor(L2(3, 18, ar(0.2, 3.0, s)));
      document.querySelectorAll("#arkaGel .kisi").forEach(k => { const i = +k.dataset.i, sira = [7, 8, 9, 2, 3, 13, 14, 15, 1, 4, 10, 11, 0, 5, 6, 12, 16, 17].indexOf(i);
        const g = sira < n ? 1 : 0, ac = Math.sin(t * 9 + i) > 0;
        k.setAttribute("opacity", g); k.querySelector(".kb").setAttribute("transform", `translate(0 ${(-Math.abs(Math.sin(t * 7 + i)) * 12).toFixed(1)})`);
        k.querySelector(".ag").setAttribute("ry", ac ? 18 : 6); k.querySelector(".el").setAttribute("transform", `rotate(${(Math.sin(t * 8 + i) * 15).toFixed(1)} -70 80)`); });
      document.querySelectorAll("#glGeller .gb").forEach(b => { const i = +b.dataset.i, f = ((t * 1.3 + i * 0.37) % 1.6) / 1.6;
        b.setAttribute("opacity", (s > 0.8 ? Math.sin(f * Math.PI) : 0).toFixed(3)); const m = b.getAttribute("transform").match(/translate\([^)]*\)/)[0];
        b.setAttribute("transform", `${m} scale(${(0.55 + 0.2 * f).toFixed(3)})`); });
      el("glSayac").querySelector(".t").textContent = s < 1.4 ? "+3 KİŞİ" : s < 2.4 ? "+5 KİŞİ" : "HERKES!";
    }
    if (S === "gl_nikah") {
      kamera("glKam", 560, 900, 1.0 + 0.05 * yum(u));
      if (am) { yarim(am, 760, 700, 0.75, -3); don(am, -40, 0, true); }
      el("glDamat").setAttribute("transform", `translate(760 ${(700 + 212 * 0.75).toFixed(1)}) scale(0.75)`);
    }
    if (S === "gl_vites") {
      kamera("glKam", 540, 900, 1.0 + 0.04 * yum(u));
      // rp 26: kol boşta sallanır; rp 27: el kolu tutup birinciye takar
      const tak = rp === 27 ? ar(0.6, 1.1, s) : 0;
      const sal = rp === 26 ? Math.sin(t * 5) * 4 : 0;
      el("glKol").setAttribute("transform", `rotate(${(sal - 10 * tak).toFixed(1)} 0 -130) translate(0 ${(-16 * tak).toFixed(1)})`);
      el("glEl").setAttribute("transform", `translate(${L2(1300, 700, rp === 27 ? ar(0, 0.6, s) : 0).toFixed(1)} ${L2(800, 760, tak).toFixed(1)})`);
      el("glAmcaEl").setAttribute("transform", `translate(${(rp === 26 ? L2(-500, 100, ar(0.3, 0.9, s)) : -500).toFixed(1)} 880)`);
      goster("glBos", rp === 26 ? ar(0.9, 1.05, s) * (1 - ar(sure - 0.2, sure, s)) : 0, rp === 26 ? 0.8 * pp(ar(0.9, 1.2, s)) : 0.8);
      goster("glTak", rp === 27 ? ar(1.0, 1.1, s) * (1 - ar(sure - 0.1, sure, s)) : 0, rp === 27 ? 0.8 * pp(ar(1.0, 1.3, s)) : 0.8);
      if (rp === 27 && s > 1.0 && s < 1.15) sars = 4;
    }
    return sars;
  };
  // başka sahne modülleri (kapi.js) aynı mahalleyi ve yardımcıları kullanır
  window.GL_ORTAK = { evler, doku, kedi, etiket, patlama, yum, ar, L2, koy, yarim, kolKoy, goster, kamera, don, pp, rnd, C, CI, F };
})();
