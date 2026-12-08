// Saloon sahnesi (kovboy barı): arka plan, kalabalık, ışık, şişe / yumruk koreografisi.
// sahne.html kur() içinde saloonKur(), kare() içinde saloonKare(a, xi) çağrılır.
(function () {
  const C = 'stroke="#24160c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  const rnd = i => ((i * 9301 + 49297) % 233280) / 233280;
  const sec = (dizi, i) => dizi[Math.floor(rnd(i * 7 + 3) * dizi.length) % dizi.length];
  const TEN = ["#efc29c", "#dca684", "#c98e66", "#f0c6a0", "#e2b08a"];
  const GOMLEK = ["#7a2a2a", "#2f4a6a", "#5a6a3a", "#8a6a3a", "#4a3a5a", "#2a2a2e", "#9a8a6a", "#6a3a5a", "#3a5a5a"];
  const SAPKA = ["#2a1d14", "#6e4a2a", "#8a6a3a", "#1a1a1a", "#4a3a2a", null];
  const SAC = ["#2a1a10", "#5a3a1e", "#8a6a3a", "#1a1410", "#9a9a9a"];

  const sapkaSVG = (renk, y) => renk ? `<g transform="translate(0 ${y})"><ellipse ${C} cx="0" cy="0" rx="74" ry="13" fill="${renk}"/>
      <path ${C} d="M-40 -2 Q-46 -50 -28 -62 Q0 -52 28 -62 Q46 -50 40 -2 Q0 -10 -40 -2Z" fill="${renk}"/>
      <path d="M-40 -14 Q0 -22 40 -14" stroke="#000" stroke-width="7" opacity=".35" fill="none"/></g>` : '';

  // masada oturan, kameraya dönük kişi (orijin: masa üstü hizası)
  function kisiOn(i, x) {
    const ten = sec(TEN, i), renk = sec(GOMLEK, i + 1), sapka = sec(SAPKA, i + 2), sac = sec(SAC, i + 3);
    const biyik = rnd(i + 11) > 0.45, kadin = rnd(i + 17) > 0.82;
    const sacSVG = kadin ? `<path ${C} d="M-46 -230 Q-60 -150 -40 -120 L-30 -200Z M46 -230 Q60 -150 40 -120 L30 -200Z" fill="${sac}"/>` : '';
    return `<g class="kisi" data-x="${x}" data-i="${i}">
      <path ${C} d="M-62 0 L-70 -116 Q-66 -160 -30 -166 L30 -166 Q66 -160 70 -116 L62 0Z" fill="${kadin ? '#a8283a' : renk}"/>
      ${kadin ? '' : `<path d="M-20 -164 L0 -130 L20 -164" fill="#efe6d2" stroke="#24160c" stroke-width="3"/>`}
      <g class="kKafa">
        ${sacSVG}
        <ellipse ${C} cx="0" cy="-214" rx="42" ry="48" fill="${ten}"/>
        <g class="kGoz" fill="#1a1410"><circle cx="-15" cy="-218" r="5"/><circle cx="15" cy="-218" r="5"/></g>
        ${biyik && !kadin ? `<path d="M-20 -192 Q0 -200 20 -192 Q10 -184 0 -190 Q-10 -184 -20 -192Z" fill="${sac}"/>` : ''}
        ${kadin ? `<path ${C} d="M-44 -230 Q-40 -268 0 -266 Q40 -268 44 -230 Q20 -250 0 -244 Q-20 -250 -44 -230Z" fill="${sac}"/><circle cx="30" cy="-258" r="10" fill="#e8344a"/>`
                : sapka ? sapkaSVG(sapka, -250) : `<path ${C} d="M-42 -226 Q-40 -266 0 -264 Q40 -266 42 -226 Q20 -246 -42 -226Z" fill="${sac}"/>`}
      </g>
      <g class="kKol"><path d="M50 -140 Q74 -90 66 -30" stroke="${kadin ? '#a8283a' : renk}" stroke-width="28" fill="none" stroke-linecap="round"/>
        <circle cx="64" cy="-28" r="14" fill="${ten}" stroke="#24160c" stroke-width="4"/>
        <path ${C} d="M52 -64 L78 -64 L74 -30 L56 -30Z" fill="#e8b860" opacity=".9"/></g>
    </g>`;
  }
  // masanın önünde, sırtı dönük oturan kişi
  function kisiArka(i, x) {
    const renk = sec(GOMLEK, i + 5), sapka = sec(SAPKA, i + 4), sac = sec(SAC, i + 6);
    return `<g class="kisiA" data-x="${x}" data-i="${i}">
      <path ${C} d="M-74 60 L-80 -100 Q-74 -150 -34 -156 L34 -156 Q74 -150 80 -100 L74 60Z" fill="${renk}"/>
      <path d="M0 -150 L0 60" stroke="#000" stroke-width="4" opacity=".25"/>
      <g class="kKafa"><ellipse ${C} cx="0" cy="-200" rx="44" ry="48" fill="${sac}"/>${sapka ? sapkaSVG(sapka, -232) : ''}</g>
    </g>`;
  }
  function masa(x, y, s, i) {
    const k = rnd(i + 29);
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect ${C} x="-14" y="10" width="28" height="${170}" fill="#4a2e18"/><path ${C} d="M-70 180 L70 180 L50 166 L-50 166Z" fill="#4a2e18"/>
      <ellipse ${C} cx="0" cy="0" rx="130" ry="26" fill="#6e4628"/><path ${C} d="M-130 0 L-130 16 Q0 44 130 16 L130 0" fill="#5a3a22"/>
      <path ${C} d="M-30 -6 L-30 -60 Q-30 -76 -22 -84 L-22 -110 L-10 -110 L-10 -84 Q-2 -76 -2 -60 L-2 -6Z" fill="${k > .5 ? '#3e5a2a' : '#6a3a1a'}" opacity=".95"/>
      <path ${C} d="M20 -2 L44 -2 L42 -30 L22 -30Z" fill="#e8b860" opacity=".85"/>
      <g fill="#f4ede0" stroke="#24160c" stroke-width="2"><rect x="60" y="-8" width="22" height="12" transform="rotate(-8 70 -2)"/><rect x="-90" y="-6" width="22" height="12" transform="rotate(10 -80 0)"/></g>
      <g stroke="#24160c" stroke-width="2"><ellipse cx="-56" cy="-4" rx="10" ry="4" fill="#c0392b"/><ellipse cx="-56" cy="-9" rx="10" ry="4" fill="#2a6ac0"/><ellipse cx="90" cy="2" rx="10" ry="4" fill="#e1ad01"/></g>
    </g>`;
  }
  function dansci(x, i) {
    const sac = ["#1a1410", "#d6a446", "#8a3a1a"][i % 3];
    return `<g class="dansci" transform="translate(${x} 880) scale(.42)">
      <g class="dBacakSol" transform="translate(-24 -230)"><path d="M0 0 L-6 220" stroke="#f4ede0" stroke-width="30" stroke-linecap="round"/><path ${C} d="M-26 214 L14 214 L16 236 L-30 236Z" fill="#111"/></g>
      <g class="dBacakSag" transform="translate(24 -230)"><path d="M0 0 L6 220" stroke="#f4ede0" stroke-width="30" stroke-linecap="round"/><path ${C} d="M-14 214 L26 214 L30 236 L-16 236Z" fill="#111"/></g>
      <path ${C} d="M-50 -470 Q-60 -380 -150 -250 Q-80 -220 0 -236 Q80 -220 150 -250 Q60 -380 50 -470Z" fill="#c0182a"/>
      <path d="M-150 -250 Q-125 -228 -100 -246 Q-75 -226 -50 -242 Q-25 -224 0 -240 Q25 -224 50 -242 Q75 -226 100 -246 Q125 -228 150 -250" stroke="#fff" stroke-width="16" fill="none"/>
      <path ${C} d="M-52 -470 Q0 -440 52 -470 L46 -560 Q0 -580 -46 -560Z" fill="#1a1a1a"/>
      <path d="M-46 -560 L-120 -640 M46 -560 L120 -640" stroke="#f0c6a0" stroke-width="22" stroke-linecap="round"/>
      <ellipse ${C} cx="0" cy="-640" rx="46" ry="54" fill="#f0c6a0"/>
      <path ${C} d="M-48 -640 Q-60 -700 0 -704 Q60 -700 48 -640 Q30 -676 0 -668 Q-30 -676 -48 -640Z" fill="${sac}"/>
      <path d="M20 -700 Q40 -770 70 -790" stroke="#e8344a" stroke-width="14" fill="none" stroke-linecap="round"/>
      <circle cx="-15" cy="-640" r="5" fill="#1a1410"/><circle cx="15" cy="-640" r="5" fill="#1a1410"/><path d="M-12 -614 Q0 -604 12 -614" stroke="#a8283a" stroke-width="5" fill="none"/>
    </g>`;
  }
  function avize(x, y, s) {
    const mum = [-120, -60, 0, 60, 120].map(dx => `<rect x="${dx - 6}" y="-30" width="12" height="30" fill="#f4ede0"/><path class="alev" d="M${dx} -46 Q${dx - 8} -36 ${dx} -30 Q${dx + 8} -36 ${dx} -46Z" fill="#ffcf5a" stroke="none"/>`).join("");
    return `<g transform="translate(${x} ${y}) scale(${s})"><line x1="0" y1="-500" x2="0" y2="-60" stroke="#24160c" stroke-width="6"/>
      <ellipse cx="0" cy="0" rx="150" ry="22" fill="none" stroke="#8a6a2a" stroke-width="12"/><path d="M-150 0 Q0 60 150 0" stroke="#8a6a2a" stroke-width="8" fill="none"/>
      <path d="M0 -60 L-150 0 M0 -60 L150 0 M0 -60 L-60 6 M0 -60 L60 6" stroke="#8a6a2a" stroke-width="5"/>${mum}</g>`;
  }
  const sise = (x, y, renk, h) => `<path ${C} d="M${x - 11} ${y} L${x - 11} ${y - h * .6} Q${x - 11} ${y - h * .72} ${x - 4} ${y - h * .78} L${x - 4} ${y - h} L${x + 4} ${y - h} L${x + 4} ${y - h * .78} Q${x + 11} ${y - h * .72} ${x + 11} ${y - h * .6} L${x + 11} ${y}Z" fill="${renk}" stroke-width="3"/>`;

  function arkaSVG() {
    const raf = [640, 750, 860].map((y, r) => `<rect x="640" y="${y}" width="460" height="14" fill="#3a2414"/>` +
      Array.from({ length: 14 }, (_, j) => sise(660 + j * 31 + (r % 2) * 12, y, sec(["#3e5a2a", "#6a3a1a", "#2a3a5a", "#8a6a2a", "#5a1a1a"], j + r * 5), 60 + rnd(j + r * 9) * 30)).join("")).join("");
    const korkuluk = Array.from({ length: 42 }, (_, j) => `<rect x="${-300 + j * 40}" y="330" width="12" height="96" fill="#4a2e18"/>`).join("");
    return `
    <defs>
      <linearGradient id="slDuvar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2c18"/><stop offset="1" stop-color="#6a4428"/></linearGradient>
      <linearGradient id="slPerde" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a0c14"/><stop offset=".5" stop-color="#a01826"/><stop offset="1" stop-color="#5a0c14"/></linearGradient>
      <linearGradient id="slIsin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".5"/><stop offset="1" stop-color="#ffe2a8" stop-opacity="0"/></linearGradient>
      <radialGradient id="slParilti"><stop offset="0" stop-color="#ffd58a" stop-opacity=".75"/><stop offset=".4" stop-color="#ffb860" stop-opacity=".25"/><stop offset="1" stop-color="#ffb860" stop-opacity="0"/></radialGradient>
    </defs>
    <g id="saloonUzak" stroke="#24160c" stroke-width="5" stroke-linejoin="round">
      <rect x="-300" y="-400" width="1680" height="1580" fill="url(#slDuvar)" stroke="none"/>
      <g stroke="#3a2212" stroke-width="4" opacity=".7">${Array.from({ length: 16 }, (_, j) => `<line x1="${-300 + j * 110}" y1="-400" x2="${-300 + j * 110}" y2="1180"/>`).join("")}</g>
      <!-- üst kat balkonu ve kapılar -->
      <rect x="-300" y="-400" width="1680" height="830" fill="#2e1a0e" stroke="none" opacity=".55"/>
      ${[60, 420, 780].map(x => `<rect x="${x}" y="120" width="150" height="220" fill="#1e120a"/><rect x="${x + 14}" y="134" width="122" height="206" fill="#3a2212"/><circle cx="${x + 120}" cy="240" r="7" fill="#c9a24a"/>`).join("")}
      <g id="balkonKalabalik"></g>
      ${korkuluk}
      <rect x="-300" y="318" width="1680" height="22" fill="#6e4628"/><rect x="-300" y="424" width="1680" height="34" fill="#5a3a22"/>
      <!-- sahne ve kırmızı perdeler (solda) -->
      <rect x="-300" y="470" width="780" height="420" fill="#1e0e0a"/>
      <path d="M-300 470 L480 470 L480 530 Q380 560 300 520 Q200 570 90 520 Q-20 570 -120 520 Q-220 560 -300 530Z" fill="url(#slPerde)"/>
      <path d="M-300 470 L-60 470 Q-80 700 -40 890 L-300 890Z M480 470 L400 470 Q420 700 380 890 L480 890Z" fill="url(#slPerde)"/>
      <g id="dansciler">${dansci(60, 0)}${dansci(180, 1)}${dansci(300, 2)}</g>
      <rect x="-300" y="880" width="780" height="26" fill="#7a4e2c"/><rect x="-300" y="906" width="780" height="80" fill="#4a2e18"/>
      ${[-260, -180, -100, -20, 60, 140, 220, 300, 380, 460].map(x => `<circle cx="${x}" cy="896" r="9" fill="#ffd58a" stroke="none"/>`).join("")}
      <!-- bar: raflar, ayna, tabela -->
      <rect x="620" y="560" width="500" height="340" fill="#2a160c"/>
      <rect x="700" y="580" width="320" height="50" fill="#8a7a5a" opacity=".5"/>
      ${raf}
      <g transform="translate(860 505)"><rect x="-170" y="-40" width="340" height="80" rx="8" fill="#3a2212"/><rect x="-160" y="-30" width="320" height="60" rx="5" fill="#c9a24a" stroke-width="3"/>
        <text x="0" y="18" text-anchor="middle" font-family="DejaVu Serif" font-weight="700" font-size="46" letter-spacing="8" fill="#3a2212" stroke="none">SALOON</text></g>
      <g id="barmen" transform="translate(880 900) scale(.62)"></g>
      <rect x="600" y="880" width="560" height="30" rx="6" fill="#8a5a30"/>
      <rect x="610" y="908" width="540" height="270" fill="#5a3a22"/>
      ${[640, 760, 880, 1000].map(x => `<rect x="${x}" y="940" width="100" height="200" rx="6" fill="#6e4628"/>`).join("")}
      <rect x="600" y="1150" width="560" height="14" fill="#c9a24a" stroke="none"/>
      ${sise(700, 880, "#6a3a1a", 80)}${sise(1040, 880, "#3e5a2a", 90)}
      <!-- duvar lambaları -->
      ${[540, -200].map(x => `<g transform="translate(${x} 640)"><rect x="-8" y="0" width="16" height="40" fill="#8a6a2a"/><path d="M-26 0 Q-30 -50 0 -64 Q30 -50 26 0Z" fill="#ffe4a8" opacity=".9"/></g>`).join("")}
      ${avize(160, 170, .9)}${avize(560, 120, 1.05)}${avize(960, 170, .9)}
      <!-- zemin -->
      <rect x="-300" y="1170" width="1680" height="1000" fill="#5a3820" stroke="none"/>
      <rect x="-300" y="1160" width="1680" height="20" fill="#3a2212"/>
      <g stroke="#432814" stroke-width="5">${[1260, 1380, 1530, 1720, 1900].map(y => `<line x1="-300" y1="${y}" x2="1380" y2="${y}"/>`).join("")}</g>
    </g>
    <g id="saloonKalabalik"></g>
    <!-- oturan sarhoşun / kumarbazın sandalye arkalığı -->
    <g transform="translate(330 0)" stroke="#24160c" stroke-width="6"><rect x="-118" y="1210" width="22" height="520" fill="#5a3a22"/><rect x="96" y="1210" width="22" height="520" fill="#5a3a22"/>
      <rect x="-118" y="1220" width="236" height="26" fill="#6e4628"/><rect x="-118" y="1300" width="236" height="26" fill="#6e4628"/></g>
    <g id="saloonIsik" style="mix-blend-mode:screen" stroke="none">
      <circle cx="160" cy="180" r="420" fill="url(#slParilti)"/><circle cx="560" cy="130" r="520" fill="url(#slParilti)"/><circle cx="960" cy="180" r="420" fill="url(#slParilti)"/>
      <circle cx="540" cy="620" r="160" fill="url(#slParilti)"/>
      <path d="M-120 -100 L60 -100 L720 1500 L260 1700Z" fill="url(#slIsin)" opacity=".5"/>
      <path d="M700 -100 L820 -100 L1180 1300 L980 1380Z" fill="url(#slIsin)" opacity=".35"/>
      <g id="saloonToz" fill="#fff3d0" opacity=".75">${Array.from({ length: 50 }, (_, j) => `<circle r="${(1.5 + rnd(j) * 2).toFixed(1)}"/>`).join("")}</g>
    </g>`;
  }

  function kalabalikSVG() {
    let s = "", i = 0;
    const sira = (y, olc, xs) => xs.forEach((x, n) => {
      const a = i++, b = i++, c = i++;
      s += `<g transform="translate(${x} ${y}) scale(${olc})">` +
        `<g transform="translate(-78 0)">${kisiOn(a, x - 78 * olc)}</g><g transform="translate(82 6)">${kisiOn(b, x + 82 * olc)}</g>` +
        `</g>${masa(x, y, olc, n + y)}` +
        `<g transform="translate(${x + (n % 2 ? 60 : -60) * olc} ${y + 70 * olc}) scale(${olc})">${kisiArka(c, x)}</g>`;
    });
    sira(1150, .5, [80, 330, 610, 890]);
    sira(1330, .66, [500, 840]);
    return s;
  }
  function balkonSVG() {
    return [[130, 0], [560, 1], [700, 2], [1000, 3]].map(([x, j]) => `<g transform="translate(${x} 430) scale(.42)">${kisiOn(40 + j, x)}</g>`).join("");
  }

  window.saloonKur = (ids) => {
    const g = id => document.getElementById(id);
    if (!g("arkaSaloon").dataset.hazir) {
      g("arkaSaloon").innerHTML = arkaSVG();
      g("saloonKalabalik").innerHTML = kalabalikSVG();
      g("balkonKalabalik").innerHTML = balkonSVG();
      g("barmen").innerHTML = kisiOn(77, 880);
      g("arkaSaloon").dataset.hazir = 1;
    }
    // ön masa: oturan sarhoşun (sonra kumarbazın) önünde, ayaktakilerin arkasında
    // ön masa: büyük yuvarlak masa, 6 kişi. Arkadaki iki komşu ana karakterlerin arkasında,
    // önde sırtı dönük üç kişi (ortadaki kadrajın altında, büyük şapkalı ön plan silueti).
    if (ids.includes("sarhos")) {
      const ilk = g(ids.find(i => g(i)));
      ilk.insertAdjacentHTML("beforebegin", `<g id="saloonMasaArka">
        <g transform="translate(110 1450) scale(1.45)">${kisiOn(90, 110)}</g>
        <g transform="translate(555 1450) scale(1.45)">${kisiOn(93, 555)}</g></g>`);
      g("sarhos").insertAdjacentHTML("afterend", `<g id="saloonOnMasa" stroke="#24160c" stroke-width="6" stroke-linejoin="round">
      <rect x="316" y="1460" width="28" height="270" fill="#4a2e18"/><path d="M220 1732 L440 1732 L410 1712 L250 1712Z" fill="#4a2e18"/>
      <ellipse cx="330" cy="1440" rx="335" ry="62" fill="#7a4e2c"/><path d="M-5 1440 L-5 1464 Q330 1540 665 1464 L665 1440" fill="#5a3a22"/>
      <ellipse cx="330" cy="1440" rx="300" ry="48" fill="none" stroke="#5a3a22" stroke-width="4" opacity=".6"/>
      <path d="M470 1434 L470 1350 Q470 1328 482 1316 L482 1278 L500 1278 L500 1316 Q512 1328 512 1350 L512 1434Z" fill="#6a3a1a" opacity=".95"/>
      <path d="M150 1432 L186 1432 L182 1390 L154 1390Z" fill="#e8b860" opacity=".85"/><path d="M590 1440 L620 1440 L617 1404 L593 1404Z" fill="#e8b860" opacity=".85"/>
      <g fill="#f4ede0" stroke-width="3"><rect x="230" y="1422" width="34" height="18" transform="rotate(-10 247 1431)"/><rect x="400" y="1430" width="34" height="18" transform="rotate(14 417 1439)"/><rect x="90" y="1446" width="34" height="18" transform="rotate(6 107 1455)"/></g>
      <g stroke-width="3"><ellipse cx="300" cy="1440" rx="15" ry="6" fill="#c0392b"/><ellipse cx="300" cy="1432" rx="15" ry="6" fill="#2a6ac0"/><ellipse cx="340" cy="1448" rx="15" ry="6" fill="#e1ad01"/><ellipse cx="560" cy="1452" rx="15" ry="6" fill="#c0392b"/></g>
      <g transform="translate(150 1700) scale(1.5)">${kisiArka(91, 150)}</g>
      <g transform="translate(520 1700) scale(1.5)">${kisiArka(94, 520)}</g>
      <g transform="translate(360 1835) scale(1.6)">${kisiArka(92, 360)}</g>
    </g>`);
    }
  };

  // ---- kare kare koreografi ----
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const kolKoy = (k, ust, alt) => { k.ust.setAttribute("transform", `rotate(${ust.toFixed(1)})`); k.alt.setAttribute("transform", `translate(0 165) rotate(${alt.toFixed(1)})`); };
  const gozKapa = r => { for (const gz of r.gozler) { gz.kapak.setAttribute("height", gz.r * 2 + 4); gz.cizgi.setAttribute("y1", gz.cy + gz.r); gz.cizgi.setAttribute("y2", gz.cy + gz.r); } };
  const kafaEk = (r, ek) => r.kafa.setAttribute("transform", r.kafa.getAttribute("transform") + " " + ek);
  function nokta(el, x, y) {
    const svg = document.getElementById("s"), p = svg.createSVGPoint(); p.x = x; p.y = y;
    return p.matrixTransform(document.getElementById("kamera").getCTM().inverse().multiply(el.getCTM()));
  }
  const SISE_AN = 2.68, YUMRUK_AN = 0.62, FOTR_AN = 0.95;
  const YILDIZ = "M0 -22 L6 -7 22 -7 9 3 14 19 0 9 -14 19 -9 3 -22 -7 -6 -7Z";

  function parcalar(id, n, t, x0, y0, guc, renkler) {
    const g = document.getElementById(id);
    if (g.children.length !== n) g.innerHTML = Array.from({ length: n }, (_, j) =>
      `<path d="M0 -${8 + rnd(j) * 14} L${6 + rnd(j + 1) * 10} ${4 + rnd(j + 2) * 8} L-${5 + rnd(j + 3) * 9} ${6 + rnd(j + 4) * 6}Z" fill="${renkler[j % renkler.length]}" stroke="#16220c" stroke-width="2"/>`).join("");
    [...g.children].forEach((c, j) => {
      if (t < 0 || t > 1.4) { c.setAttribute("opacity", 0); return; }
      const aci = -Math.PI * (0.05 + 0.9 * rnd(j + 40)), hiz = guc * (0.45 + rnd(j + 50) * 0.8);
      const vx = Math.cos(aci) * hiz * (rnd(j + 60) > .5 ? 1 : -1) * 0.9, vy = Math.sin(aci) * hiz;
      const x = x0 + vx * t, y = Math.min(1725, y0 + vy * t + 0.5 * 2600 * t * t);
      c.setAttribute("opacity", Math.max(0, 1 - Math.max(0, t - 0.9) / 0.5).toFixed(2));
      c.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(t * 900 * (rnd(j + 70) - .5)).toFixed(0)})`);
    });
  }
  function patlama(id, metin, t, x, y, aci) {
    const g = document.getElementById(id);
    if (t < 0 || t > 0.95) { g.setAttribute("opacity", 0); return; }
    const p = Math.min(1, t / 0.1), olc = (0.35 + 0.75 * p) * (1 + Math.sin(Math.min(1, t / 0.25) * Math.PI) * 0.12);
    g.setAttribute("opacity", t > 0.75 ? (1 - (t - 0.75) / 0.2).toFixed(2) : 1);
    g.setAttribute("transform", `translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${olc.toFixed(3)}) rotate(${aci})`);
    g.querySelector("text").textContent = metin;
  }
  function yildizlar(id, gor, t, p) {
    const g = document.getElementById(id);
    g.setAttribute("opacity", gor ? 1 : 0);
    if (!gor) return;
    [...g.children].forEach((c, j) => {
      const f = t * 5 + j * 2.094, x = p.x + Math.cos(f) * 70, y = p.y + Math.sin(f) * 20;
      c.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(0.9 + 0.3 * Math.sin(f)).toFixed(2)})`);
    });
  }

  window.saloonKare = (a, xi) => {
    const R = KARE_REF, el = id => document.getElementById(id);
    const e = a.efekt || {}, s = e.t ?? 0, ad = e.ad;
    let sars = 0, flas = 0, olay = null;

    // --- ortam: toz, alevler, dansçılar, kalabalık ---
    [...el("saloonToz").children].forEach((c, i) => {
      const r = rnd(i), r2 = rnd(i + 100), u0 = (r + a.t * (0.01 + r2 * 0.02)) % 1;
      c.setAttribute("cx", (-60 + u0 * 900 + Math.sin(a.t * 0.7 + i) * 30).toFixed(1));
      c.setAttribute("cy", (60 + u0 * 1500 + Math.cos(a.t * 0.5 + i * 2) * 40).toFixed(1));
    });
    document.querySelectorAll("#arkaSaloon .alev").forEach((f, i) => f.setAttribute("transform", `translate(0 ${(Math.sin(a.t * 13 + i * 1.7) * 1.5).toFixed(2)})`));
    document.querySelectorAll(".dansci").forEach((d, i) => {
      const f = a.t * 5.2 + i * 1.3, tek = Math.sin(f);
      d.querySelector(".dBacakSol").setAttribute("transform", `translate(-24 -230) rotate(${(tek > 0 ? tek * 95 : 0).toFixed(1)})`);
      d.querySelector(".dBacakSag").setAttribute("transform", `translate(24 -230) rotate(${(tek < 0 ? tek * 95 : 0).toFixed(1)})`);
      const x = +d.getAttribute("transform").match(/translate\(([-\d.]+)/)[1];
      d.setAttribute("transform", `translate(${x} ${(880 - Math.abs(Math.sin(f)) * 10).toFixed(1)}) scale(.42)`);
    });

    // --- olaylar: şişe darbesi, şapka tokadı, yumruk ---
    if (ad === "sise_vur") olay = { x: 330, t: s - SISE_AN };
    if (["sarhos_kalk", "oraya"].includes(ad)) olay = { x: 330, t: 3 };
    if (ad === "yumruk") olay = { x: 900, t: s - YUMRUK_AN };
    if (["at1", "at2"].includes(ad)) olay = { x: 900, t: 3 };
    if (ad === "fotr") olay = { x: 900, t: s - FOTR_AN };
    document.querySelectorAll("#saloonKalabalik .kisi, #balkonKalabalik .kisi, #barmen .kisi, #saloonMasaArka .kisi").forEach(k => {
      const i = +k.dataset.i, x = +k.dataset.x, kafa = k.querySelector(".kKafa"), kol = k.querySelector(".kKol");
      let dx = Math.sin(a.t * 0.6 + i * 1.7) * 3, dy = Math.sin(a.t * 1.3 + i) * 1.5, gz = Math.sin(a.t * 0.4 + i) * 3;
      if (olay && olay.t > 0) { const u = Math.min(1, olay.t / 0.25), y = Math.sign(olay.x - x) || 1; dx = y * 9 * u; gz = y * 6 * u; dy -= u * 6 * Math.exp(-olay.t * 3) * Math.abs(Math.sin(olay.t * 20)); }
      kafa.setAttribute("transform", `translate(${dx.toFixed(1)} ${dy.toFixed(1)})`);
      k.querySelector(".kGoz").setAttribute("transform", `translate(${gz.toFixed(1)} 0)`);
      const ic = Math.max(0, Math.sin(a.t * 0.5 + i * 2.3) - 0.8) / 0.2;   // arada bir kadeh kalkar
      kol.setAttribute("transform", `translate(0 ${(-ic * 60).toFixed(1)})`);
    });
    document.querySelectorAll("#saloonKalabalik .kisiA, #saloonOnMasa .kisiA").forEach(k => {
      const i = +k.dataset.i, x = +k.dataset.x;
      let dx = Math.sin(a.t * 0.5 + i) * 3;
      if (olay && olay.t > 0) dx = (Math.sign(olay.x - x) || 1) * 10 * Math.min(1, olay.t / 0.25);
      k.querySelector(".kKafa").setAttribute("transform", `translate(${dx.toFixed(1)} 0)`);
    });

    // --- sarhoş: oturur, şişeyi yer, masaya kapaklanır, sersem kalkar ---
    const sh = R.sarhos;
    if (sh) {
      let kapan = 0, sersem = false;
      if (ad === "sise_vur") kapan = s < SISE_AN ? 0 : yum((s - SISE_AN) / 0.22);
      if (ad === "sarhos_kalk") kapan = 1 - ar(1.9, 2.7, s);
      if (ad === "sise_vur" && s >= SISE_AN) sersem = true;
      if (["sarhos_kalk", "oraya", "kov"].includes(ad)) sersem = true;
      if (ad === "sise_vur" && s < SISE_AN) {   // darbeden önce: kafayı bulmuş, hafif sallanır
        kafaEk(sh, `rotate(${(Math.sin(a.t * 1.6) * 5).toFixed(2)} 0 160)`);
        kolKoy(sh.kolSol, 14, -40); kolKoy(sh.kolSag, 14, -40);
      }
      if (ad === "sise_vur" && s >= SISE_AN && s < SISE_AN + 0.12) kafaEk(sh, `translate(0 ${(-30 * Math.sin((s - SISE_AN) / 0.12 * Math.PI)).toFixed(1)})`);
      if (kapan > 0) {
        const z = ad === "sise_vur" ? Math.abs(Math.sin((s - SISE_AN - 0.22) * 14)) * 18 * Math.exp(-(s - SISE_AN - 0.22) * 6) * (s > SISE_AN + 0.22 ? 1 : 0) : 0;
        kafaEk(sh, `translate(${(-10 * kapan).toFixed(1)} ${(250 * kapan - z).toFixed(1)}) rotate(${(-14 * kapan).toFixed(1)})`);
        if (kapan > 0.5) gozKapa(sh);
        kolKoy(sh.kolSol, L2(14, 40, kapan), L2(-40, -95, kapan)); kolKoy(sh.kolSag, L2(14, 40, kapan), L2(-40, -95, kapan));
      } else if (sersem) kafaEk(sh, `rotate(${(Math.sin(a.t * 3.1) * 7).toFixed(2)} 0 160)`);
      if (ad === "kov") {   // sakallı yakasından tutmuş, sarhoş sendeleyerek çıkar
        kafaEk(sh, `rotate(${(Math.sin(a.t * 3.1) * 7).toFixed(2)} 0 160)`);
        kolKoy(sh.kolSol, 150, -40);
      }
      const kp = nokta(sh.kafa, 0, -150);
      yildizlar("saloonYildiz1", sersem && kapan < 0.9 || (ad === "sise_vur" && s > SISE_AN + 0.3), a.t, kp);
      if (ad === "sise_vur") {
        const dt = s - SISE_AN;
        parcalar("saloonCam", 26, dt, kp.x + 20, kp.y - 10, 900, ["#4e7a34", "#6a9a44", "#9ccf7a", "#3e5a2a"]);
        parcalar("saloonDamla", 16, dt, kp.x + 20, kp.y - 10, 650, ["#d9a040", "#f0c060"]);
        patlama("saloonPat", "ŞANGIR!", dt, kp.x + 150, kp.y - 150, -10);
        if (dt >= 0) { sars = 34 * Math.exp(-dt * 5); flas = Math.max(0, 0.85 * (1 - dt / 0.12)); }
      } else { parcalar("saloonCam", 26, -1, 0, 0, 0, ["#4e7a34"]); parcalar("saloonDamla", 16, -1, 0, 0, 0, ["#d9a040"]); }
    }

    // --- şerif: şişeyi kaldırır, sertçe indirir; şapka tokadı; yumruk; "Uşak!" ---
    const sr = R.serif;
    if (sr && ad === "sise_vur") {
      let ust = 10, alt = -6;
      if (s < 1.0) { ust = 10; alt = -6; }
      else if (s < 2.3) { const u = ar(1.0, 2.3, s); ust = L2(10, 205, u); alt = L2(-6, -35, u); }
      else if (s < 2.56) { ust = 205 + Math.sin(s * 40) * 2; alt = -35; }
      else if (s < SISE_AN) { const u = Math.pow((s - 2.56) / (SISE_AN - 2.56), 2); ust = L2(205, 112, u); alt = L2(-35, -8, u); }
      else if (s < 2.9) { const u = ar(SISE_AN, 2.9, s); ust = L2(112, 100, u); alt = L2(-8, 0, u); }
      else { const u = ar(2.9, 3.2, s); ust = L2(100, 30, u); alt = L2(0, -10, u); }
      if (s >= 1.0) { kolKoy(sr.kolSol, ust, alt); sr.esya.setAttribute("transform", s < 2.9 ? "rotate(0)" : `rotate(${(-(ust + alt) * ar(2.9, 3.2, s)).toFixed(1)})`); }
      const tam = s < SISE_AN;
      sr.esyaTurleri.sise.setAttribute("opacity", tam ? 1 : 0); sr.esyaTurleri.sise_kirik.setAttribute("opacity", tam ? 0 : 1);
    }
    const vt = R.velet;
    if (sr && vt && ad === "fotr") {   // sağ elle şapkaya şaplak
      let ust = 8, alt = -6;
      if (s < 0.6) { const u = ar(0.15, 0.6, s); ust = L2(8, 40, u); alt = L2(-6, -60, u); }
      else if (s < FOTR_AN) { const u = Math.pow((s - 0.6) / (FOTR_AN - 0.6), 2); ust = L2(40, 112, u); alt = L2(-60, 10, u); }
      else { const u = ar(1.2, 1.6, s); ust = L2(112, 10, u); alt = L2(10, -6, u); }
      kolKoy(sr.kolSag, ust, alt);
      const dt = s - FOTR_AN, sp = vt.g.querySelector(".sapka");
      if (dt > 0) {   // şapka uçar, döner, yere düşer
        const S = 0.62 * 0.72, u = Math.min(1, dt / 0.75);
        const x = 330 * u / S, y = (-160 * u + 640 * u * u) / S;
        sp.setAttribute("transform", `translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(u * 260).toFixed(0)} 0 -160)`);
      } else sp.setAttribute("transform", "");
      patlama("saloonPat", "ŞAP!", dt, xi("velet") + 120, 1010, 8);
      if (dt >= 0) sars = 14 * Math.exp(-dt * 6);
    } else if (vt) vt.g.querySelector(".sapka").setAttribute("transform", "");
    if (vt && ["yumruk", "at1", "at2"].includes(ad)) vt.g.querySelector(".sapka").setAttribute("opacity", 0);
    else if (vt) vt.g.querySelector(".sapka").setAttribute("opacity", 1);

    if (sr && vt && ad === "yumruk") {
      let ust = 8, alt = -6;
      if (s < 0.45) { const u = ar(0.05, 0.45, s); ust = L2(8, 30, u); alt = L2(-6, -120, u); }        // geri çekip kurar
      else if (s < YUMRUK_AN) { const u = Math.pow((s - 0.45) / (YUMRUK_AN - 0.45), 2); ust = L2(30, 78, u); alt = L2(-120, -6, u); }
      else if (s < 1.1) { ust = 78; alt = -6; }
      else { const u = ar(1.1, 1.6, s); ust = L2(78, 8, u); alt = L2(-6, -6, u); }
      kolKoy(sr.kolSag, ust, alt);
      const dt = s - YUMRUK_AN;
      if (dt >= 0) {
        sars = 30 * Math.exp(-dt * 5); flas = Math.max(0, 0.6 * (1 - dt / 0.1));
        const kp = nokta(vt.kafa, 0, 0);
        if (dt < 0.05) patlama("saloonPat", "PAT!", 0.001, kp.x, kp.y - 120, 6);
      }
    }
    if (vt) {   // velet uçar, sırt üstü düşer; sakallı yakasından sürükler
      const S = 0.62 * 0.72, ay = 1727 - (1727 - 1110) * 0.72, x0 = xi("velet");
      let ucus = -1, yatX = 960;
      if (ad === "yumruk") ucus = (s - YUMRUK_AN) / 0.62;
      if (["at1", "at2"].includes(ad)) ucus = 9;
      if (ad === "at2") yatX = Math.max(960, xi("sakalli") - 75);
      if (ucus >= 0) {
        const u = Math.min(1, ucus), zip = ucus > 1 ? Math.abs(Math.sin((ucus - 1) * 9)) * 26 * Math.exp(-(ucus - 1) * 5) : 0;
        const x = L2(x0, yatX, u), y = L2(ay, 1575, u) - Math.sin(u * Math.PI) * 230 - zip, rot = 90 * yum(u) + Math.sin(u * Math.PI) * 30;
        vt.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${S})`);
        if (u >= 1) gozKapa(vt);
        kolKoy(vt.kolSol, L2(8, 150, u), L2(-6, -20, u)); kolKoy(vt.kolSag, L2(8, 150, u), L2(-6, -20, u));
        if (ucus > 1) yildizlar("saloonYildiz2", true, a.t, nokta(vt.kafa, -170, 0));
        else yildizlar("saloonYildiz2", false, a.t, { x: 0, y: 0 });
        if (ad === "yumruk" && ucus < 0.12) patlama("saloonPat", "PAT!", s - YUMRUK_AN, x0 + 20, ay - 150, 6);
        if (ad === "yumruk" && ucus >= 0.12) patlama("saloonPat", "PAT!", s - YUMRUK_AN, x0 + 20, ay - 150, 6);
        if (ad === "yumruk" && Math.abs(ucus - 1) < 0.12) sars = Math.max(sars, 16);
      } else yildizlar("saloonYildiz2", false, a.t, { x: 0, y: 0 });
    }
    const sk = R.sakalli;
    if (sk && ad === "kov") { kolKoy(sk.kolSag, 72, -28); }
    if (sk && ad === "at2") { kolKoy(sk.kolSol, 40, -50); }
    if (sr && ad === "at1" && s < 0.6) { const u = Math.sin(Math.min(1, s / 0.5) * Math.PI); kolKoy(sr.kolSag, 8 + 140 * u, -6 - 60 * u); }   // "Uşak!" el çırpar gibi çağırır
    if (!["sise_vur", "fotr", "yumruk"].includes(ad)) patlama("saloonPat", "", -1, 0, 0, 0);

    // alan derinliği + plan geçişi parlaması
    const bul = Math.max(0, (a.kamera.zoom - 1.1) * 4);
    el("saloonUzak").setAttribute("filter", bul > 0.3 ? "url(#cBulanik)" : "");
    el("saloonKalabalik").setAttribute("filter", bul > 0.3 ? "url(#cBulanik2)" : "");
    el("cBulanikG").setAttribute("stdDeviation", bul.toFixed(2));
    el("cBulanikG2").setAttribute("stdDeviation", (bul * 0.5).toFixed(2));
    el("saloonKesme").setAttribute("opacity", a.kesme != null ? Math.max(0, 0.55 * (1 - a.kesme / 0.3)).toFixed(3) : 0);
    el("saloonFlas").setAttribute("opacity", flas.toFixed(3));
    return sars;
  };
})();
