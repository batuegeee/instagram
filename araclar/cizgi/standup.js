// Stand-up sahnesi + park hikâyesi: arka planlar, arkası dönük 3 izleyici, golden köpek ve koreografi.
// sahne.html: kur() → standupKur(ids, sahne), kare() → standupKare(a, xi)
(function () {
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const rnd = i => ((i * 9301 + 49297) % 233280) / 233280;
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const el = id => document.getElementById(id);
  const kolKoy = (k, ust, alt) => { k.ust.setAttribute("transform", `rotate(${ust.toFixed(1)})`); k.alt.setAttribute("transform", `translate(0 165) rotate(${alt.toFixed(1)})`); };
  const bacakKaldir = (b, l) => {
    b.uyluk.setAttribute("transform", `translate(0 ${(-l * 46).toFixed(1)}) scale(1 ${(1 - l * 0.28).toFixed(3)})`);
    b.diz.setAttribute("transform", b.diz.getAttribute("transform").replace(/rotate\([^)]*\)/, "") + ` rotate(${(l * 8).toFixed(1)})`);
  };
  function nokta(e, x, y) {
    const p = el("s").createSVGPoint(); p.x = x; p.y = y;
    return p.matrixTransform(el("kamera").getCTM().inverse().multiply(e.getCTM()));
  }

  // ---------------- STAND-UP SAHNESİ ----------------
  function sahneSVG() {
    const ampul = Array.from({ length: 13 }, (_, i) => { const x = -40 + i * 95, y = 190 + Math.sin(i * 0.9) * 8 + (i % 2) * 22; return `<circle class="ampul" cx="${x}" cy="${y}" r="11" fill="#ffd98a" stroke="none"/>`; }).join("");
    return `
    <defs>
      <pattern id="tugla2" width="150" height="70" patternUnits="userSpaceOnUse">
        <rect width="150" height="70" fill="#5c2c26"/><g stroke="#3a1a16" stroke-width="5" fill="none"><path d="M0 35 L150 35 M0 70 L150 70 M75 0 L75 35 M0 35 L0 70 M150 35 L150 70"/></g>
        <rect x="6" y="6" width="60" height="22" fill="#6a3430" opacity=".5"/><rect x="84" y="42" width="58" height="22" fill="#4e2420" opacity=".6"/></pattern>
      <radialGradient id="suSpot" cx="540" cy="980" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".6" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
      <linearGradient id="suKoni" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2cf" stop-opacity=".7"/><stop offset="1" stop-color="#fff2cf" stop-opacity=".05"/></linearGradient>
      <radialGradient id="suHavuz"><stop offset="0" stop-color="#fff0c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff0c8" stop-opacity="0"/></radialGradient>
      <filter id="neonIsik" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <linearGradient id="suPerde" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a0a12"/><stop offset=".5" stop-color="#7a1626"/><stop offset="1" stop-color="#3a0a12"/></linearGradient>
    </defs>
    <g id="sahneUzak" stroke="#2a1a10" stroke-width="5" stroke-linejoin="round">
      <rect x="-300" y="-300" width="1680" height="1820" fill="url(#tugla2)" stroke="none"/>
      <!-- yanlarda kadife perde -->
      <path d="M-300 -300 L60 -300 Q30 300 80 900 Q40 1300 70 1520 L-300 1520Z" fill="url(#suPerde)"/>
      <path d="M1380 -300 L1020 -300 Q1050 300 1000 900 Q1040 1300 1010 1520 L1380 1520Z" fill="url(#suPerde)"/>
      <g stroke="#2a0810" stroke-width="5" fill="none" opacity=".7"><path d="M-10 -300 Q-30 600 0 1520 M30 -300 Q10 600 40 1520 M1090 -300 Q1110 600 1080 1520 M1050 -300 Q1070 600 1040 1520"/></g>
      <!-- tavandan sarkan ampuller -->
      <path d="M-60 170 Q100 240 240 190 Q400 250 540 196 Q680 250 840 192 Q980 246 1140 180" stroke="#1a1010" stroke-width="3" fill="none"/>
      ${ampul}
      <!-- tabure, su şişesi, boş mikrofon ayağı -->
      <g transform="translate(860 0)"><rect x="-70" y="1310" width="140" height="26" rx="10" fill="#2a2a30"/><path d="M-60 1336 L-80 1730 M60 1336 L80 1730 M-66 1560 L66 1560" stroke="#2a2a30" stroke-width="12"/>
        <path d="M-20 1310 L-20 1230 Q-20 1214 -10 1206 L-10 1190 L10 1190 L10 1206 Q20 1214 20 1230 L20 1310Z" fill="#bfe4f6" opacity=".85"/><rect x="-12" y="1180" width="24" height="12" fill="#3a7ad6"/></g>
      <g transform="translate(230 0)"><ellipse cx="0" cy="1730" rx="60" ry="14" fill="#1d1d22"/><rect x="-6" y="1080" width="12" height="650" fill="#2a2a30"/><path d="M0 1086 L40 1040" stroke="#2a2a30" stroke-width="10"/></g>
      <!-- sahne zemini -->
      <rect x="-300" y="1520" width="1680" height="240" fill="#4a2e1c"/>
      <g stroke="#3a2214" stroke-width="5"><line x1="-300" y1="1580" x2="1380" y2="1580"/><line x1="-300" y1="1650" x2="1380" y2="1650"/></g>
      <rect x="-300" y="1510" width="1680" height="14" fill="#2a1a10"/>
      <rect x="-300" y="1758" width="1680" height="22" fill="#6e4a2c"/>
      <rect x="-300" y="1780" width="1680" height="400" fill="#120c0a" stroke="none"/>
    </g>
    <rect x="-300" y="-300" width="1680" height="2400" fill="url(#suSpot)" stroke="none"/>
    <g style="mix-blend-mode:screen" stroke="none">
      <defs><radialGradient id="suPembe"><stop offset="0" stop-color="#ff5fa8" stop-opacity=".38"/><stop offset="1" stop-color="#ff5fa8" stop-opacity="0"/></radialGradient>
        <radialGradient id="suMavi"><stop offset="0" stop-color="#4fb8ff" stop-opacity=".34"/><stop offset="1" stop-color="#4fb8ff" stop-opacity="0"/></radialGradient>
        <radialGradient id="suSicak"><stop offset="0" stop-color="#ffb860" stop-opacity=".22"/><stop offset="1" stop-color="#ffb860" stop-opacity="0"/></radialGradient></defs>
      <ellipse id="renkPembe" cx="40" cy="700" rx="520" ry="760" fill="url(#suPembe)"/>
      <ellipse id="renkMavi" cx="1040" cy="760" rx="520" ry="760" fill="url(#suMavi)"/>
      <ellipse cx="540" cy="1100" rx="700" ry="520" fill="url(#suSicak)"/>
      <path id="spotKoni" d="M470 -300 L610 -300 L840 1740 L240 1740Z" fill="url(#suKoni)"/>
      <ellipse id="spotHavuz" cx="540" cy="1735" rx="330" ry="60" fill="url(#suHavuz)"/>
      <g id="sahneToz" fill="#fff6dc" opacity=".7">${Array.from({ length: 30 }, (_, j) => `<circle r="${(1.4 + rnd(j) * 1.8).toFixed(1)}"/>`).join("")}</g>
    </g>`;
  }
  // arkası dönük izleyiciler (önde, ekranın altında): 2 kadın 1 erkek
  function izleyiciSVG() {
    const kisi = (x, gov, sacArka, sacUst, ek = "") => `<g class="izleyici" data-x="${x}"><g transform="translate(${x} 1660)">
      <g class="izGovde"><path ${C} d="M-170 300 L-176 110 Q-170 40 -90 24 L90 24 Q170 40 176 110 L170 300Z" fill="${gov}"/></g>
      <g class="izKafa">${sacArka}<ellipse ${C} cx="0" cy="-60" rx="88" ry="98" fill="#e2b08a"/>
        <ellipse ${C} cx="-88" cy="-50" rx="16" ry="26" fill="#d39a74"/><ellipse ${C} cx="88" cy="-50" rx="16" ry="26" fill="#d39a74"/>${sacUst}${ek}</g>
    </g></g>`;
    return `<g id="izleyiciler" filter="url(#izKarart)">
      ${kisi(190, "#c99a2e", `<path ${C} d="M-100 -90 Q-120 60 -130 160 Q-60 190 0 170 Q60 190 130 160 Q120 60 100 -90 Z" fill="#5a3018"/>`,
        `<path ${C} d="M-94 60 Q-104 -160 0 -164 Q104 -160 94 60 Q50 90 0 86 Q-50 90 -94 60Z" fill="#6a3a1e"/><path d="M-60 -130 Q0 -150 60 -130" stroke="#8a5430" stroke-width="6" fill="none"/>`)}
      ${kisi(540, "#2a3a5a", "", `<path ${C} d="M-88 0 Q-100 -150 0 -160 Q100 -150 88 0 Q80 20 50 26 Q0 34 -50 26 Q-80 20 -88 0Z" fill="#1e1612"/><path d="M-40 -110 Q0 -124 40 -110 M-56 -60 Q0 -74 56 -60" stroke="#3a2c22" stroke-width="5" fill="none"/>`,
        `<path ${C} d="M-120 40 Q-150 -10 -110 -30 Q0 -6 110 -30 Q150 -10 120 40Z" fill="#344a6e"/>`)}
      ${kisi(890, "#7a2034", `<g class="atkuyrugu"><path ${C} d="M-20 -150 Q-60 -220 -10 -250 Q40 -240 30 -150Z" fill="#e8c068"/></g>`,
        `<path ${C} d="M-92 10 Q-98 -160 0 -164 Q98 -160 92 10 Q60 40 0 40 Q-60 40 -92 10Z" fill="#e8c068"/><path d="M-50 -120 Q-20 -40 -30 20 M30 -130 Q50 -50 40 24" stroke="#c99a40" stroke-width="5" fill="none"/><circle cx="4" cy="-150" r="16" fill="#c0304a" stroke="#2a1a10" stroke-width="4"/>`)}
    </g>
    <defs><filter id="izKarart"><feColorMatrix type="matrix" values=".74 0 0 0 0  0 .7 0 0 0  0 0 .72 0 0  0 0 0 1 0"/></filter></defs>`;
  }

  // ---------------- PARK ----------------
  function agac(x, y, s, r) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><path ${C} d="M-26 0 L-20 -260 Q-50 -300 -70 -330 M20 -260 Q50 -300 70 -340 M-20 -260 L20 -260 L26 0Z" fill="#7a5232"/>
      <circle ${C} cx="-90" cy="-380" r="${110 + r * 20}" fill="#4f9a3e"/><circle ${C} cx="90" cy="-390" r="${120 - r * 10}" fill="#4f9a3e"/><circle ${C} cx="0" cy="-470" r="140" fill="#5aab48"/>
      <circle cx="-30" cy="-500" r="50" fill="#7cc864" stroke="none" opacity=".6"/><circle cx="70" cy="-420" r="36" fill="#7cc864" stroke="none" opacity=".5"/></g>`;
  }
  function parkSVG() {
    const bina = (x, w, h, renk) => `<rect x="${x}" y="${1010 - h}" width="${w}" height="${h}" fill="${renk}"/>` +
      Array.from({ length: Math.floor(h / 70) }, (_, r) => Array.from({ length: Math.floor(w / 60) }, (_, c) => `<rect x="${x + 16 + c * 60}" y="${1010 - h + 20 + r * 70}" width="30" height="36" fill="#cfe6f2" stroke-width="3"/>`).join("")).join("");
    const cicek = Array.from({ length: 40 }, (_, i) => `<circle cx="${(rnd(i) * 1500 - 200).toFixed(0)}" cy="${(1180 + rnd(i + 50) * 700).toFixed(0)}" r="${(5 + rnd(i + 9) * 5).toFixed(1)}" fill="${["#fff", "#ffd84a", "#ff7aa0"][i % 3]}" stroke="none"/>`).join("");
    return `
    <defs>
      <linearGradient id="pGok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec2f0"/><stop offset="1" stop-color="#cdeefc"/></linearGradient>
      <linearGradient id="pCim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd06a"/><stop offset="1" stop-color="#4f9a3e"/></linearGradient>
      <radialGradient id="pGunes" cx="880" cy="140" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff8d8" stop-opacity=".9"/><stop offset="1" stop-color="#fff8d8" stop-opacity="0"/></radialGradient>
    </defs>
    <g id="parkUzak" stroke="#2a1a10" stroke-width="5" stroke-linejoin="round">
      <rect x="-300" y="-300" width="1680" height="1400" fill="url(#pGok)" stroke="none"/>
      <rect x="-300" y="-300" width="1680" height="1400" fill="url(#pGunes)" stroke="none"/>
      <g id="bulutlar" fill="#fff" stroke="none" opacity=".95">
        <g data-x="120" data-y="260"><ellipse rx="110" ry="40"/><ellipse cx="60" cy="-26" rx="70" ry="40"/><ellipse cx="-50" cy="-18" rx="56" ry="32"/></g>
        <g data-x="700" data-y="380"><ellipse rx="130" ry="44"/><ellipse cx="70" cy="-30" rx="80" ry="44"/><ellipse cx="-60" cy="-20" rx="60" ry="34"/></g>
        <g data-x="1000" data-y="200"><ellipse rx="90" ry="34"/><ellipse cx="40" cy="-20" rx="56" ry="32"/></g>
      </g>
      <g opacity=".9">${bina(-120, 250, 430, "#e8b9a0")}${bina(160, 200, 520, "#f0d6a8")}${bina(400, 230, 380, "#c9d9e8")}${bina(660, 220, 480, "#f2c9b8")}${bina(900, 260, 400, "#e0e8c8")}</g>
      <rect x="-300" y="1000" width="1680" height="40" fill="#5aab48"/>
      ${agac(-60, 1090, .9, 0)}${agac(300, 1060, .6, 1)}${agac(560, 1060, .55, .5)}${agac(1040, 1090, .95, .2)}
      <rect x="-300" y="1080" width="1680" height="1100" fill="url(#pCim)" stroke="none"/>
      <path d="M380 1080 L560 1080 Q760 1300 1380 1600 L1380 1900 Q900 1500 380 1080Z" fill="#e8d4a8"/>
      <path d="M380 1080 Q620 1260 1380 1640" stroke="#c9b48a" stroke-width="5" fill="none"/>
      <!-- bank ve lamba -->
      <g transform="translate(150 1160)"><rect x="-110" y="-70" width="220" height="18" rx="6" fill="#7a5232"/><rect x="-110" y="-44" width="220" height="18" rx="6" fill="#7a5232"/>
        <rect x="-110" y="-10" width="220" height="20" rx="6" fill="#8a6038"/><path d="M-96 10 L-96 60 M96 10 L96 60" stroke="#2a2a30" stroke-width="10"/></g>
      <g transform="translate(860 1120)"><rect x="-7" y="-330" width="14" height="330" fill="#2a2a30"/><ellipse cx="0" cy="-340" rx="34" ry="16" fill="#2a2a30"/><circle cx="0" cy="-322" r="14" fill="#fff4c8"/></g>
      <g stroke="none">${cicek}</g>
      <g id="cimTutam" stroke="#3e7a30" stroke-width="4" fill="none">${Array.from({ length: 34 }, (_, i) => { const x = rnd(i + 3) * 1500 - 200, y = 1150 + rnd(i + 30) * 750; return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} l-8 -22 M${x.toFixed(0)} ${y.toFixed(0)} l2 -28 M${x.toFixed(0)} ${y.toFixed(0)} l12 -20"/>`; }).join("")}</g>
    </g>
    <g id="parkToprak" fill="#7a5232" stroke="#4a2e18" stroke-width="2"></g>
    <g id="kazikCukur" opacity="0"><ellipse cx="0" cy="0" rx="90" ry="22" fill="#6a4426" stroke="#4a2e18" stroke-width="4"/></g>
    <g id="kazikCukur2" opacity="0"><ellipse cx="0" cy="0" rx="80" ry="20" fill="#6a4426" stroke="#4a2e18" stroke-width="4"/></g>`;
  }
  function kopekSVG() {
    const bacak = (cls, x) => `<g class="${cls}" transform="translate(${x} -150)"><path ${C} d="M-18 0 L-16 130 Q-16 148 4 148 L26 148 Q34 140 24 132 L14 128 L16 0Z" fill="#dc9c46"/></g>`;
    return `<g id="golden" opacity="0"><g class="kGovdeG">
      <g class="kKuyruk" transform="translate(-170 -210)"><path ${C} d="M0 0 Q-80 -30 -120 -100 Q-90 -40 -60 -40 Q-90 -10 -30 20Z" fill="#e8ad5a"/></g>
      ${bacak("kArka1", -130)}${bacak("kOn1", 110)}
      <ellipse ${C} cx="0" cy="-200" rx="190" ry="88" fill="#e8ad5a"/>
      <path d="M-150 -160 Q-40 -110 120 -150" stroke="#f4c880" stroke-width="16" fill="none" stroke-linecap="round" opacity=".7"/>
      ${bacak("kArka2", -90)}${bacak("kOn2", 150)}
      <g class="kKafa" transform="translate(160 -270)">
        <path ${C} d="M-40 40 Q-60 -30 -10 -70 Q50 -100 100 -60 Q150 -40 170 0 Q180 30 150 42 Q110 56 60 50 Q10 70 -40 40Z" fill="#e8ad5a"/>
        <ellipse ${C} cx="166" cy="2" rx="18" ry="14" fill="#2a1a10"/>
        <circle cx="70" cy="-30" r="13" fill="#2a1a10"/><circle cx="74" cy="-34" r="4" fill="#fff"/>
        <path d="M40 -66 Q-20 -30 -10 60 Q20 70 40 20 Q56 -30 40 -66Z" fill="#c98a3a" stroke="#2a1a10" stroke-width="5" class="kKulak"/>
        <g class="kDil"><path ${C} d="M110 44 Q120 100 140 104 Q160 100 150 46Z" fill="#ff7a8a"/></g>
        <path d="M90 40 Q120 54 150 42" stroke="#2a1a10" stroke-width="5" fill="none"/>
        <path ${C} d="M-36 30 Q0 60 40 52 L36 72 Q0 80 -40 50Z" fill="#2a6ad6"/>
      </g>
    </g></g>`;
  }
  // köpeği çiz: x,y = ayak hizası; yon 1 sağa / -1 sola bakar; durum: yuru|kos|kaz|otur|dur
  function kopekCiz(x, y, olc, yon, durum, t) {
    const k = el("golden"), g = k.querySelector(".kGovdeG");
    k.setAttribute("opacity", 1);
    k.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(olc * yon).toFixed(3)} ${olc.toFixed(3)})`);
    const hiz = durum === "kos" ? 16 : durum === "yuru" ? 9 : 0, f = t * hiz;
    const aci = { kArka1: 0, kArka2: Math.PI, kOn1: Math.PI, kOn2: 0 };
    for (const [c, ph] of Object.entries(aci)) {
      const b = k.querySelector("." + c), x0 = +b.getAttribute("transform").match(/translate\(([-\d.]+)/)[1];
      let r = hiz ? Math.sin(f + ph) * (durum === "kos" ? 38 : 22) : 0;
      if (durum === "kaz" && c.startsWith("kOn")) r = -40 + Math.sin(t * 22 + ph) * 35;
      if (durum === "otur" && c.startsWith("kArka")) r = -70;
      b.setAttribute("transform", `translate(${x0} -150) rotate(${r.toFixed(1)})`);
    }
    let govde = `translate(0 ${(-Math.abs(Math.sin(f)) * (durum === "kos" ? 22 : hiz ? 8 : 0)).toFixed(1)})`;
    if (durum === "kaz") govde = `translate(0 ${(Math.sin(t * 22) * 4).toFixed(1)}) rotate(14 150 -150)`;
    if (durum === "otur") govde = "translate(-20 30) rotate(-24 -150 -150)";
    g.setAttribute("transform", govde);
    const kuyruk = durum === "kaz" || durum === "otur" || durum === "dur" ? Math.sin(t * 18) * 22 : Math.sin(f) * 14;
    k.querySelector(".kKuyruk").setAttribute("transform", `translate(-170 -210) rotate(${kuyruk.toFixed(1)})`);
    k.querySelector(".kKafa").setAttribute("transform", `translate(160 -270) rotate(${(durum === "kaz" ? 26 : durum === "otur" ? -10 : Math.sin(f) * 4).toFixed(1)})`);
    k.querySelector(".kDil").setAttribute("transform", `scale(1 ${(1 + Math.abs(Math.sin(t * 10)) * 0.25).toFixed(2)})`);
    k.querySelector(".kKulak").setAttribute("transform", `rotate(${(Math.sin(f * 1.1) * 8).toFixed(1)} 40 -66)`);
  }
  function toprak(kaynaklar, t) {   // kazılan yerden fırlayan toprak parçaları
    const g = el("parkToprak");
    if (g.children.length !== 30) g.innerHTML = Array.from({ length: 30 }, (_, j) => `<ellipse rx="${(6 + rnd(j) * 8).toFixed(1)}" ry="${(5 + rnd(j + 1) * 6).toFixed(1)}"/>`).join("");
    [...g.children].forEach((c, j) => {
      const kq = kaynaklar[j % Math.max(1, kaynaklar.length)];
      if (!kq) { c.setAttribute("opacity", 0); return; }
      const per = 0.7, u = ((t + rnd(j + 7) * per) % per) / per;
      const vx = (rnd(j + 3) * 0.8 + 0.4) * 340 * kq.yon, vy = -(420 + rnd(j + 4) * 380);
      const tt = u * per, x = kq.x + vx * tt, y = kq.y + vy * tt + 0.5 * 1900 * tt * tt;
      c.setAttribute("opacity", 1); c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1));
    });
  }
  function tozIzi(noktalar, t) {   // koşarken arkada kalan toz bulutları
    const g = el("parkTozIz");
    if (g.children.length !== 24) g.innerHTML = Array.from({ length: 24 }, () => `<ellipse rx="40" ry="24"/>`).join("");
    [...g.children].forEach((c, j) => {
      const p = noktalar[j % 2], k = Math.floor(j / 2), gecikme = k * 0.07;
      if (!p || t - gecikme < 0) { c.setAttribute("opacity", 0); return; }
      const q = p.iz(t - gecikme), yas = Math.min(1, gecikme / 0.84);
      c.setAttribute("opacity", k % 2 ? 0 : ((1 - yas) * 0.35).toFixed(2));
      c.setAttribute("cx", q.x.toFixed(1)); c.setAttribute("cy", (q.y - 10 - yas * 30).toFixed(1));
      c.setAttribute("transform", "");
      c.setAttribute("rx", (q.s * (40 + yas * 50)).toFixed(1)); c.setAttribute("ry", (q.s * (24 + yas * 26)).toFixed(1));
    });
  }

  window.standupKur = (ids, sahne) => {
    const g = id => el(id);
    g("arkaStandup").style.display = g("onStandup").style.display = sahne === "standup" ? "" : "none";
    g("arkaPark").style.display = g("onPark").style.display = sahne === "park" ? "" : "none";
    if (sahne === "standup" && !g("arkaStandup").dataset.hazir) { g("arkaStandup").innerHTML = sahneSVG(); g("onStandup").innerHTML = izleyiciSVG(); g("arkaStandup").dataset.hazir = 1; }
    if (sahne === "park") {
      if (!g("arkaPark").dataset.hazir) {
        g("arkaPark").innerHTML = parkSVG();
        g("onPark").innerHTML = `<g id="tasma" stroke="#c0302a" stroke-width="6" fill="none" opacity="0"><path/></g><g id="parkTozIz" fill="#e8d8b0" stroke="none"></g>
          <path d="M-300 1920 Q-120 1760 60 1840 Q180 1760 300 1900 L300 2100 L-300 2100Z M1380 1920 Q1200 1770 1020 1850 Q900 1780 800 1920 L800 2100 L1380 2100Z" fill="#3e7a30" stroke="#2a1a10" stroke-width="6"/>`;
        g("arkaPark").dataset.hazir = 1;
      }
      // köpek karakterlerle aynı katmanda: önde durabilsin diye karakterlerin sonuna eklenir
      g("karakterler").insertAdjacentHTML("beforeend", kopekSVG());
    }
  };

  // koşan çocuğun kolları: dirsekten bükük, adımla ters sallanır
  const kosKol = (og, f) => { kolKoy(og.kolSol, 18 + Math.sin(f) * 22, -70 + Math.sin(f) * 15); kolKoy(og.kolSag, 18 - Math.sin(f) * 22, -70 - Math.sin(f) * 15); };
  // ---------------- KARE KARE ----------------
  window.standupKare = (a, xi) => {
    const R = KARE_REF, e = a.efekt || {}, s = e.t ?? 0, ad = e.ad;
    if (a.sahne === "standup") {
      // spot ışığı anlatıcıyı takip eder (ışık kaynağı tavanda sabit, koni ona doğru eğilir)
      if (R.komedyen) { const dx = (xi("komedyen") - 540).toFixed(1);
        el("spotKoni").setAttribute("d", `M470 -300 L610 -300 L${840 + +dx} 1740 L${240 + +dx} 1740Z`);
        el("spotHavuz").setAttribute("transform", `translate(${dx} 0)`); }
      [...el("sahneToz").children].forEach((c, i) => {
        const u = (rnd(i) + a.t * (0.012 + rnd(i + 40) * 0.02)) % 1;
        c.setAttribute("cx", (440 + u * 200 + Math.sin(a.t * 0.8 + i) * 60 + (rnd(i + 3) - 0.5) * 260 * u).toFixed(1));
        c.setAttribute("cy", (-100 + u * 1800).toFixed(1));
      });
      document.querySelectorAll("#arkaStandup .ampul").forEach((b, i) => b.setAttribute("opacity", (0.85 + 0.15 * Math.sin(a.t * 2 + i)).toFixed(2)));
      // izleyiciler: dinlerken hafif kıpırdar, espride güler (omuzlar sarsılır, kafa geri gider)
      const gul = ad === "kahkaha" ? Math.min(1, s / 0.15) * (s < 2.2 ? 1 : Math.max(0, 1 - (s - 2.2) / 0.6)) : ad === "tebessum" ? Math.max(0, Math.sin(Math.min(1, s / 1.4) * Math.PI)) * 0.55 : 0;
      document.querySelectorAll("#izleyiciler .izleyici").forEach((z, i) => {
        const x = +z.dataset.x, sars = gul * Math.abs(Math.sin(a.t * 15 + i * 1.7)) * 16;
        const kafaAci = Math.sin(a.t * 0.7 + i * 2) * 2 + gul * (i === 1 ? -10 : i === 0 ? 8 : -6);
        z.querySelector(".izGovde").setAttribute("transform", `translate(0 ${(-sars * 0.6).toFixed(1)})`);
        z.querySelector(".izKafa").setAttribute("transform", `translate(0 ${(-sars).toFixed(1)}) rotate(${kafaAci.toFixed(1)} 0 30)`);
        const at = z.querySelector(".atkuyrugu"); if (at) at.setAttribute("transform", `rotate(${(Math.sin(a.t * 3) * 4 + sars * 0.8).toFixed(1)} 0 -150)`);
      });
      el("renkPembe").setAttribute("opacity", (0.8 + 0.2 * Math.sin(a.t * 0.9)).toFixed(2));
      el("renkMavi").setAttribute("opacity", (0.8 + 0.2 * Math.sin(a.t * 0.9 + 2)).toFixed(2));
      const kd = R.komedyen;
      const kGul = ad === "kahkaha" ? Math.min(1, s / 0.2) : ad === "kikir" ? ar(0.9, 1.1, s) : 0;
      if (kd && kGul > 0) {   // anlatıcı da güler: ağız açık kahkaha, gözler kısılır, kafa hafif geri ve sarsılır
        for (const [ad2, e2] of Object.entries(kd.agiz)) e2.setAttribute("opacity", ad2 === "A" ? 1 : 0);
        for (const e2 of Object.values(kd.dinlen)) e2.setAttribute("opacity", 0);
        const ac = 0.6 + 0.5 * Math.abs(Math.sin(a.t * 13));
        for (const e2 of kd.acik) e2.setAttribute("transform", `scale(1 ${(0.55 + 0.65 * ac * kGul).toFixed(3)})`);
        for (const gz of kd.gozler) gz.kapak.setAttribute("height", (gz.r * 2 * 0.55 * kGul + 4).toFixed(1));
        const tr = kd.kafa.getAttribute("transform") || "";
        kd.kafa.setAttribute("transform", tr + ` rotate(${(-5 * kGul).toFixed(1)} 0 160) translate(0 ${(-Math.abs(Math.sin(a.t * 13)) * 7 * kGul).toFixed(1)})`);
      }
      return 0;
    }
    if (a.sahne !== "park") return 0;
    [...el("bulutlar").children].forEach((b, i) => b.setAttribute("transform", `translate(${(+b.dataset.x + a.t * (6 + i * 3)) % 1500 - 100} ${b.dataset.y})`));
    const PS = 0.8, zemin = 1727;
    const og = R.oglan, ks = R.komsu, kd = R.komedyen;
    const kafaKonum = id => 1727 - (1727 - KARAKTERLER[id].ayakta.y) * PS;
    let kopek = null, toz = [], tasma = false;
    // derinliğe koşu: yakındaki (x0) noktadan uzaktaki ufka doğru küçülerek gider
    const derin = (x0, x1, u) => ({ x: L2(x0, x1, u), y: L2(zemin, 1150, u), s: L2(1, 0.17, Math.pow(u, 0.8)) });
    const oglanYerlestir = (p, adim, zipla = 0) => {
      const S = KARAKTERLER.oglan.ayakta.olcek * PS * p.s, ay = p.y - (1727 - KARAKTERLER.oglan.ayakta.y) * PS * p.s;
      og.g.setAttribute("transform", `translate(${p.x.toFixed(1)} ${(ay - zipla).toFixed(1)}) scale(${S.toFixed(4)})`);
      if (adim != null) { bacakKaldir(og.bacakSol, Math.max(0, Math.sin(adim))); bacakKaldir(og.bacakSag, Math.max(0, -Math.sin(adim))); }
    };

    if (ad === "park_giris" && og) {   // oğlan heyecanla önden koşar, kollar havada
    }
    if (ad === "kopek_gelir" && ks) {
      kopek = { x: xi("komsu") - 230, y: zemin, olc: 0.62, yon: -1, durum: xi("komsu") > 790 ? "yuru" : "dur" };
      tasma = true;
      if (og) { const z = Math.abs(Math.sin(a.t * 5)) * 6; og.g.setAttribute("transform", og.g.getAttribute("transform").replace(/translate\(([-\d.]+) ([-\d.]+)\)/, (m, x, y) => `translate(${x} ${(+y - z).toFixed(1)})`)); kolKoy(og.kolSag, 95, -10); }
    }
    if (ad === "kaz") {   // oğlan da köpek de çimeni kazar, toprak fışkırır
      kopek = { x: 650, y: zemin, olc: 0.62, yon: -1, durum: "kaz" };
      if (og) { kolKoy(og.kolSol, 40 + Math.sin(a.t * 20) * 30, -60 + Math.cos(a.t * 20) * 30); kolKoy(og.kolSag, 40 + Math.cos(a.t * 20) * 30, -60 + Math.sin(a.t * 20) * 30); }
      toz = [];
      el("kazikCukur").setAttribute("opacity", 1); el("kazikCukur").setAttribute("transform", `translate(470 ${zemin - 4})`);
      el("kazikCukur2").setAttribute("opacity", 1); el("kazikCukur2").setAttribute("transform", `translate(560 ${zemin - 2})`);
      toprak([{ x: 470, y: zemin - 20, yon: -1 }, { x: 560, y: zemin - 20, yon: 1 }, { x: 470, y: zemin - 20, yon: 1 }], a.t);
    } else { el("kazikCukur").setAttribute("opacity", ad === "kovala" ? 1 : 0); el("kazikCukur2").setAttribute("opacity", ad === "kovala" ? 1 : 0); toprak([], 0); }
    if (ad === "kovala" && og) {   // oğlanla köpek birbirini kovalar: sağa sola koşturur
      const f = (a.t * 0.9) % 2, git = f < 1, u = yum(git ? f : 2 - f);
      const ox = L2(400, 760, u), yon = git ? 1 : -1;
      oglanYerlestir({ x: ox, y: zemin, s: 1 }, a.t * 14, Math.abs(Math.sin(a.t * 14)) * 6);
      kosKol(og, a.t * 14);
      kopek = { x: ox - yon * 260, y: zemin, olc: 0.62, yon, durum: "kos" };
    }
    if (ad === "birak") {
      kopek = { x: 650, y: zemin, olc: 0.62, yon: 1, durum: "dur" };
      if (og) oglanYerlestir({ x: 470, y: zemin, s: 1 }, null, Math.abs(Math.sin(a.t * 6)) * 8);
    }
    if ((ad === "kac" || ad === "gel" || ad === "uzakta") && og) {
      const u = ad === "kac" ? ar(0.1, 1.7, s) : 1;
      const p = derin(470, 560, u);
      const zip = ad !== "kac" ? Math.abs(Math.sin(a.t * 6)) * 22 * p.s : Math.abs(Math.sin(a.t * 16)) * 8 * p.s;
      oglanYerlestir(p, a.t * 16, zip);
      if (ad === "kac") kosKol(og, a.t * 16); else { kolKoy(og.kolSol, 10, -10); kolKoy(og.kolSag, 150 + Math.sin(a.t * 8) * 20, -20); }   // uzakta: tek elle el sallar
      if (ad === "kac") {
        const kp = derin(650, 610, u);
        kopek = { x: kp.x, y: kp.y, olc: 0.62 * kp.s, yon: 1, durum: "kos" };
        toz = [{ iz: tt => derin(470, 560, ar(0.1, 1.7, tt)) }, { iz: tt => derin(650, 610, ar(0.1, 1.7, tt)) }];
      }
      if (ad === "gel") {   // köpek uzaktan koşarak döner, sahibinin yanında oturur
        const g = ar(0.15, 1.15, s), kp = derin(650, 610, 1 - g);
        kopek = { x: kp.x, y: kp.y, olc: 0.62 * kp.s, yon: -1, durum: g < 1 ? "kos" : "otur" };
        toz = [null, { iz: tt => derin(650, 610, 1 - ar(0.15, 1.15, tt)) }];
      }
      if (ad === "uzakta") kopek = { x: 650, y: zemin, olc: 0.62, yon: -1, durum: "otur" };
    }
    const kat = el("karakterler"), olcekAl = e => { const m = /scale\(([-\d.]+)/.exec(e.getAttribute("transform") || ""); return m ? Math.abs(+m[1]) : 1; };
    const uzak = id => id === "golden" ? (kopek && kopek.olc < 0.45) : id === "oglan" && og && olcekAl(og.g) < 0.3;
    const sira = ["komsu", "baba", "oglan", "golden"].map(i => el(i)).filter(Boolean);
    [...sira.filter(e => uzak(e.id)), ...sira.filter(e => !uzak(e.id))].forEach(e => kat.appendChild(e));
    if (kopek) kopekCiz(kopek.x, kopek.y, kopek.olc, kopek.yon, kopek.durum, a.t); else el("golden").setAttribute("opacity", 0);
    tozIzi(toz.length ? toz : [null, null], toz.length ? s : -1);
    // tasma: komşunun sol elinden köpeğin tasmasına
    const tm = el("tasma");
    if (tasma && ks && kopek) {
      const el1 = nokta(ks.kolSol.alt, 0, 190), kafa = el("golden").querySelector(".kKafa"), b = nokta(kafa, 0, 56);
      tm.setAttribute("opacity", 1);
      tm.querySelector("path").setAttribute("d", `M${el1.x.toFixed(0)} ${el1.y.toFixed(0)} Q${((el1.x + b.x) / 2).toFixed(0)} ${(Math.max(el1.y, b.y) + 60).toFixed(0)} ${b.x.toFixed(0)} ${b.y.toFixed(0)}`);
      kolKoy(ks.kolSol, 28, -30);
    } else tm.setAttribute("opacity", 0);
    if (ad === "gel" && ks && s > 0.05 && s < 1.2) kolKoy(ks.kolSag, 60 + Math.sin(s * 12) * 25, -70);   // "Gel!" el hareketi
    return 0;
  };
})();
