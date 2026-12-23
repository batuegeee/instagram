// Stand-up hikâyesi "Askerde kontör için portakalcı": dört sahne.
//  ask_birahane — birahanede bira içen Cem, yağan para, cevapsız aramalar
//  ask_kapi     — kışla kapısında ağlayan annesi, ziyaret saati tabelası
//  ask_kampanya — kontör kampanyası reklamı, "BEN Mİ?!", 5 dakika = 5 kontör, aklına gelen fikir
//  ask_cagri    — bölünmüş ekran: üstte gece koğuşu (Cem ranzada fısıldar), altta Hasan Abi'nin yatak odası (03.30)
// Replik numaraları (a.replik) bölümün senaryosuna göredir: bolumler/032-portakal.  sahne.html: portakalKur / portakalKare
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const el = id => document.getElementById(id);
  const rnd = i => { const x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return x - Math.floor(x); };
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  const pp = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * 0.3 - (1 - u) * 0.5;   // pıt diye büyüme
  const SAHNELER = ["ask_birahane", "ask_kapi", "ask_kampanya", "ask_cagri"];
  const kolKoy = (k, ust, alt) => { k.ust.setAttribute("transform", `rotate(${ust.toFixed(1)})`); k.alt.setAttribute("transform", `translate(0 165) rotate(${alt.toFixed(1)})`); };
  const yazi = (id, x, y, t, fs, renk, rot = 0, kenar = "#2a1a10") => `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><text x="0" y="0" text-anchor="middle" ${F} font-size="${fs}" fill="${renk}" stroke="${kenar}" stroke-width="${Math.round(fs / 8)}" paint-order="stroke" transform="rotate(${rot})">${t}</text></g>`;
  const goster = (id, o, sc = 1) => { const e = el(id); if (!e) return; e.setAttribute("opacity", Math.max(0, Math.min(1, o)).toFixed(3));
    const m = e.getAttribute("transform").match(/translate\([^)]*\)/)[0]; e.setAttribute("transform", `${m} scale(${sc.toFixed(3)})`); };
  const pat = (s, t0, d = 0.6) => { const u = (s - t0) / d; return u < 0 ? 0 : u > 1 ? 1 : 1; };
  const portakal = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#f7931e" stroke="#2a1a10" stroke-width="${Math.max(2, r / 8).toFixed(1)}"/>
      <circle cx="${-r * 0.35}" cy="${-r * 0.35}" r="${r * 0.22}" fill="#ffc46a"/><path d="M0 ${-r} q${r * 0.3} ${-r * 0.45} ${r * 0.7} ${-r * 0.3}" stroke="#2f7a3a" stroke-width="${Math.max(2, r / 6).toFixed(1)}" fill="none" stroke-linecap="round"/></g>`;
  const para = (x, y, r, cls = "") => `<g class="${cls}" transform="translate(${x} ${y}) rotate(${r})"><rect x="-46" y="-24" width="92" height="48" rx="5" fill="#7cc48a" stroke="#2a1a10" stroke-width="4"/>
      <rect x="-38" y="-16" width="76" height="32" rx="3" fill="none" stroke="#3a8a4a" stroke-width="3"/><text x="0" y="12" text-anchor="middle" ${F} font-size="30" fill="#2a6a3a">₺</text></g>`;
  // karakteri ayakları "ayak" hizasına gelecek biçimde yerleştirir (tam boy)
  function koy(r, id, x, ayak, sc, egim = 0) {
    const k = KARAKTERLER[id], boy = k.kalca + k.uyluk + k.baldir + 30;
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${(ayak - boy * sc).toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${sc})`);
    r.bacakKok.forEach(b => b && (b.style.display = ""));
    const ox = k.kalca > 700 ? 78 : 62;
    r.bacakKok[0].setAttribute("transform", `translate(${-ox} ${k.kalca})`); r.bacakKok[1].setAttribute("transform", `translate(${ox} ${k.kalca})`);
  }
  // bel üstü: kafa merkezi (x, y), bacaklar gizli
  function yarim(r, x, y, sc, egim = 0) {
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${sc})`);
    r.bacakKok.forEach(b => b && (b.style.display = "none"));
  }

  // =============================== BİRAHANE ===============================
  function birahane() {
    const sise = (x, y, i) => { const renk = ["#3e7a3a", "#8a4a1a", "#c8dce0", "#5a3a8a", "#a8742a"][i % 5], h = 70 + (i * 13) % 30;
      return `<g transform="translate(${x} ${y})"><path d="M-14 0 L-14 ${-h + 30} Q-14 ${-h + 14} -6 ${-h + 6} L-6 ${-h - 14} L6 ${-h - 14} L6 ${-h + 6} Q14 ${-h + 14} 14 ${-h + 30} L14 0Z" fill="${renk}" stroke="#2a1a10" stroke-width="4"/>
        <path d="M-8 -10 L-8 ${-h + 34}" stroke="#fff" stroke-width="4" opacity=".35"/></g>`; };
    return `<g ${C}>
      <rect x="-300" y="-300" width="1680" height="2400" fill="#5a3220"/>
      <g stroke="#4a2818" stroke-width="5">${Array.from({ length: 16 }, (_, i) => `<line x1="${-260 + i * 100}" y1="-300" x2="${-260 + i * 100}" y2="1300"/>`).join("")}</g>
      <!-- neon tabela -->
      <g id="pkNeon" transform="translate(540 300)"><rect x="-300" y="-80" width="600" height="160" rx="30" fill="#2a1410" stroke="#1a0c08"/>
        <text x="0" y="30" text-anchor="middle" ${F} font-size="96" fill="#ffb03a" stroke="#ff6a1a" stroke-width="4">BİRAHANE</text>
        <ellipse id="pkNeonIsik" cx="0" cy="0" rx="380" ry="150" fill="#ff9a2a" opacity=".12" stroke="none"/></g>
      <!-- arka raflar ve şişeler -->
      ${[540, 740, 940].map((y, r) => `<rect x="40" y="${y}" width="1000" height="22" rx="4" fill="#8a5a34"/>${Array.from({ length: 13 }, (_, i) => sise(90 + i * 75 + (r % 2) * 30, y, i + r * 5)).join("")}`).join("")}
      <!-- asma lambalar -->
      ${[230, 850].map(x => `<line x1="${x}" y1="-300" x2="${x}" y2="470"/><path d="M${x - 70} 520 Q${x} 430 ${x + 70} 520Z" fill="#2a2a2a"/><ellipse cx="${x}" cy="522" rx="34" ry="10" fill="#ffe8a8" stroke="none"/>
        <path d="M${x - 70} 520 L${x - 220} 1300 L${x + 220} 1300 L${x + 70} 520Z" fill="#ffd98a" opacity=".1" stroke="none"/>`).join("")}
      <rect x="-300" y="1040" width="1680" height="300" fill="#6a3a22"/><rect x="-300" y="1030" width="1680" height="24" fill="#8a5a34"/>
      <g id="pkKarB"></g>
      <!-- masa: kareli örtü -->
      <rect x="-40" y="1290" width="1160" height="40" rx="10" fill="#f4efe6"/>
      <clipPath id="pkOrtu"><path d="M-40 1310 L1120 1310 L1120 1640 L-40 1640Z"/></clipPath>
      <g clip-path="url(#pkOrtu)"><rect x="-40" y="1310" width="1160" height="330" fill="#f4efe6" stroke="none"/>
        <g fill="#d83a3a" stroke="none">${Array.from({ length: 72 }, (_, i) => { const c = i % 18, r = Math.floor(i / 18); return (c + r) % 2 ? "" : `<rect x="${-40 + c * 66}" y="${1310 + r * 66}" width="66" height="66"/>`; }).join("")}</g></g>
      <path d="M-40 1310 L1120 1310" stroke-width="6"/>
      <!-- masadaki bira bardağı (yudum alırken ele geçer) -->
      <g id="pkMasaBira" transform="translate(395 1298) scale(1.05)"><path d="M26 -110 Q62 -110 62 -76 Q62 -42 26 -42" stroke="#3a2416" stroke-width="14" fill="none"/><rect x="-34" y="-140" width="64" height="134" rx="8" fill="#f2a62a"/>
        <path d="M-24 -120 L-24 -24 M-4 -120 L-4 -24 M16 -120 L16 -24" stroke="#ffd27a" stroke-width="5" opacity=".7"/><path d="M-40 -136 Q-44 -164 -20 -164 Q-10 -180 8 -168 Q30 -178 36 -156 Q48 -140 34 -130 L-36 -130Z" fill="#fffaf0"/></g>
      <!-- masadaki para destesi -->
      <g id="pkDeste" transform="translate(220 1296)">${[0, 1, 2, 3, 4].map(i => `<rect x="-70" y="${-18 - i * 14}" width="140" height="16" rx="3" fill="${i % 2 ? "#7cc48a" : "#6ab478"}" stroke="#2a1a10" stroke-width="3"/>`).join("")}
        <rect x="-12" y="-90" width="24" height="76" fill="#f2c744" stroke="#2a1a10" stroke-width="3"/></g>
      <!-- masadaki telefon -->
      <g id="pkMasaTel" transform="translate(800 1288)"><g class="tt"><rect x="-62" y="-30" width="124" height="36" rx="8" fill="#1a1a22"/>
        <path d="M-56 -26 L56 -26 L50 -4 L-50 -4Z" fill="#2a8a5a" class="ekr" stroke="none"/></g>
        <g class="tit" stroke="#fff" stroke-width="5" fill="none" opacity="0"><path d="M-84 -40 Q-96 -14 -84 10 M84 -40 Q96 -14 84 10 M-104 -52 Q-120 -14 -104 22 M104 -52 Q120 -14 104 22"/></g></g>
      <g id="pkParaYag">${Array.from({ length: 14 }, (_, i) => para(0, 0, 0, "py")).join("")}</g>
      <!-- telefon ekranı yakın çekim (rp 3) -->
      <g id="pkTelEkran" opacity="0" transform="translate(800 560)"><g transform="rotate(6)">
        <rect x="-150" y="-260" width="300" height="520" rx="40" fill="#1a1a22"/><rect x="-130" y="-230" width="260" height="440" rx="16" fill="#1f8f5a" class="ekr"/>
        <circle cx="0" cy="-130" r="58" fill="#fff" opacity=".9" stroke="none"/><path d="M-26 -150 Q0 -190 26 -150 Q26 -126 0 -120 Q-26 -126 -26 -150Z M-40 -92 Q0 -124 40 -92Z" fill="#1f8f5a" stroke="none"/>
        <text class="t1" x="0" y="-20" text-anchor="middle" ${F} font-size="54" fill="#fff" stroke="none">EV</text>
        <text class="t2" x="0" y="34" text-anchor="middle" ${F} font-size="38" fill="#d6ffe9" stroke="none">ARIYOR...</text>
        <circle cx="-70" cy="140" r="36" fill="#e8302a"/><circle cx="70" cy="140" r="36" fill="#2ecc71"/>
        <path d="M-88 140 Q-70 126 -52 140 M52 140 Q70 126 88 140" stroke="#fff" stroke-width="8" fill="none"/></g>
        <g class="rozet" transform="translate(140 -240)"><circle r="56" fill="#e8302a" stroke="#2a1a10" stroke-width="6"/><text class="n" x="0" y="18" text-anchor="middle" ${F} font-size="52" fill="#fff" stroke="none">1</text></g></g>
    </g>`;
  }

  // =============================== KIŞLA KAPISI ===============================
  function kapi() {
    return `<g ${C}>
      <rect x="-300" y="-300" width="1680" height="1400" fill="#8fd0f0" stroke="none"/>
      <g id="pkBulutK" fill="#fff" stroke="none">${[[160, 200], [700, 140], [980, 260]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="110" ry="40"/><ellipse cx="-60" cy="10" rx="70" ry="30"/><ellipse cx="60" cy="10" rx="70" ry="30"/></g>`).join("")}</g>
      <path d="M-300 820 Q0 640 300 760 Q560 620 820 740 Q1060 640 1380 760 L1380 1200 L-300 1200Z" fill="#6aaa5a"/>
      <path d="M-300 900 Q200 780 540 880 Q860 780 1380 880 L1380 1200 L-300 1200Z" fill="#5a9a4a"/>
      <!-- gözetleme kulesi -->
      <g transform="translate(930 0)"><rect x="-60" y="430" width="120" height="560" fill="#b8b0a0"/><path d="M-100 430 L100 430 L80 360 L-80 360Z" fill="#8a3a2a"/>
        <rect x="-80" y="430" width="160" height="90" fill="#d8d0c0"/><rect x="-56" y="450" width="112" height="50" fill="#3a3a4a"/><path d="M-90 360 L0 300 L90 360Z" fill="#a84a3a"/></g>
      <!-- bayrak direği -->
      <g transform="translate(150 0)"><rect x="-8" y="250" width="16" height="760" fill="#d8dce2"/><circle cx="0" cy="246" r="14" fill="#e8c060"/>
        <g id="pkBayrak" transform="translate(8 270)"><path class="bz" fill="#e30a17" stroke="#2a1a10" stroke-width="5"/>
          <g class="ay"><circle cx="70" cy="66" r="34" fill="#fff" stroke="none"/><circle cx="80" cy="66" r="27" fill="#e30a17" stroke="none"/>
          <path d="M118 66 l-26 9 16 -22 0 27 -16 -22Z" fill="#fff" stroke="none"/></g></g></g>
      <!-- kışla duvarı ve demir parmaklık -->
      <rect x="-300" y="980" width="1680" height="420" fill="#d8ccb0"/><rect x="-300" y="970" width="1680" height="30" fill="#b8ac90"/>
      <g stroke="#2a2a30" stroke-width="12">${Array.from({ length: 20 }, (_, i) => `<line x1="${-60 + i * 62}" y1="700" x2="${-60 + i * 62}" y2="990"/>`).join("")}</g>
      <g fill="#2a2a30" stroke="none">${Array.from({ length: 20 }, (_, i) => `<path d="M${-72 + i * 62} 700 L${-60 + i * 62} 670 L${-48 + i * 62} 700Z"/>`).join("")}</g>
      <rect x="-300" y="740" width="1680" height="14" fill="#2a2a30" stroke="none"/><rect x="-300" y="920" width="1680" height="14" fill="#2a2a30" stroke="none"/>
      <!-- nöbetçi kulübesi -->
      <g transform="translate(560 0)"><rect x="-90" y="620" width="180" height="380" fill="#f4f1ea"/>
        <g fill="#d42a2a" stroke="none">${[0, 1, 2, 3, 4].map(i => `<rect x="-90" y="${640 + i * 76}" width="180" height="34"/>`).join("")}</g>
        <path d="M-110 620 L0 560 L110 620Z" fill="#d42a2a"/><rect x="-50" y="680" width="100" height="70" fill="#3a3a4a"/></g>
      <!-- ziyaret saati tabelası -->
      <g transform="translate(330 585) rotate(-2) scale(.8)"><rect x="-120" y="40" width="16" height="140" fill="#5a5a66"/><rect x="104" y="40" width="16" height="140" fill="#5a5a66"/><rect x="-150" y="-60" width="300" height="120" rx="10" fill="#1f4a8a"/>
        <text x="0" y="-14" text-anchor="middle" ${F} font-size="34" fill="#fff" stroke="none">ZİYARET SAATİ</text>
        <text x="0" y="34" text-anchor="middle" ${F} font-size="34" fill="#f2c744" stroke="none">14:00 – 16:00</text></g>
      <rect x="-300" y="1400" width="1680" height="700" fill="#9a9a9a"/><rect x="-300" y="1390" width="1680" height="20" fill="#7a7a7a"/>
      <g stroke="#b8b8b8" stroke-width="8">${[1520, 1660].map(y => `<line x1="-300" y1="${y}" x2="1380" y2="${y}"/>`).join("")}</g>
      <!-- annenin getirdikleri: bohça, börek tepsisi, turşu kavanozu -->
      <g id="pkBohca" opacity="0" transform="translate(150 1660)">
        <path d="M-70 0 Q-90 -80 -20 -96 L0 -120 L20 -96 Q90 -80 70 0Z" fill="#c84a7a"/><g fill="#f2c744" stroke="none">${[[-40, -40], [10, -60], [40, -26], [-10, -20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join("")}</g>
        <ellipse cx="150" cy="-10" rx="80" ry="20" fill="#c8ccd4"/><path d="M80 -14 Q150 -60 220 -14Z" fill="#e8b860"/>
        <g transform="translate(-160 0)"><rect x="-34" y="-110" width="68" height="110" rx="10" fill="#c8e0b0" opacity=".9"/><rect x="-38" y="-126" width="76" height="22" rx="6" fill="#d84a3a"/>
          <g fill="#6a9a3a" stroke="none"><ellipse cx="-10" cy="-60" rx="12" ry="30"/><ellipse cx="14" cy="-50" rx="11" ry="28"/></g></g></g>
      <g id="pkKarK"></g>
      <g id="pkKalpler" fill="#ff5a8a" stroke="#2a1a10" stroke-width="4">${Array.from({ length: 6 }, (_, i) => `<path class="kl" data-i="${i}" d="M0 10 C-30 -14 -20 -40 0 -24 C20 -40 30 -14 0 10Z"/>`).join("")}</g>
      
    </g>`;
  }

  // =============================== KAMPANYA ===============================
  function kampanya() {
    const ray = Array.from({ length: 24 }, (_, i) => { const a0 = i * Math.PI / 12, a1 = a0 + Math.PI / 12;
      return i % 2 ? "" : `<path d="M0 0 L${(Math.cos(a0) * 2400).toFixed(0)} ${(Math.sin(a0) * 2400).toFixed(0)} L${(Math.cos(a1) * 2400).toFixed(0)} ${(Math.sin(a1) * 2400).toFixed(0)}Z"/>`; }).join("");
    const tel = (x, y, r, ust, renk) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-80" y="-170" width="160" height="320" rx="24" fill="#2a2a32" stroke="#2a1a10" stroke-width="7"/>
      <rect x="-62" y="-148" width="124" height="120" rx="8" fill="${renk}" stroke="#2a1a10" stroke-width="4"/><text x="0" y="-74" text-anchor="middle" ${F} font-size="30" fill="#1a3a1a">${ust}</text>
      <g fill="#6a6a74" stroke="#2a1a10" stroke-width="3">${Array.from({ length: 9 }, (_, i) => `<rect x="${-50 + (i % 3) * 36}" y="${-6 + Math.floor(i / 3) * 40}" width="28" height="28" rx="6"/>`).join("")}</g></g>`;
    return `<g ${C}>
      <rect x="-300" y="-300" width="1680" height="2400" fill="#ffb627" stroke="none"/>
      <g id="pkIsin" transform="translate(540 760)" fill="#ffcf4a" stroke="none">${ray}</g>
      <g fill="#e8302a" stroke="none" opacity=".8">${Array.from({ length: 12 }, (_, i) => `<circle cx="${(rnd(i) * 1080).toFixed(0)}" cy="${(200 + rnd(i + 20) * 1500).toFixed(0)}" r="${10 + (i % 3) * 6}"/>`).join("")}</g>
      <!-- kampanya şeridi -->
      <g id="pkSerit" opacity="0" transform="translate(540 300)"><path d="M-470 -70 L470 -70 L430 0 L470 70 L-470 70 L-430 0Z" fill="#e8302a" stroke="#2a1a10" stroke-width="8"/>
        <text x="0" y="28" text-anchor="middle" ${F} font-size="74" fill="#fff" stroke="#2a1a10" stroke-width="8" paint-order="stroke">KONTÖR KAMPANYASI!</text></g>
      <!-- reklam kartı: 1 müjde (megafon), 2 CEM!, 3 formül, 4 iki telefon + sayaç -->
      <g id="pkKart" opacity="0" transform="translate(540 650)">
        <rect x="-420" y="-250" width="840" height="500" rx="46" fill="#1f4ab0" stroke="#2a1a10" stroke-width="10"/>
        <rect x="-396" y="-226" width="792" height="452" rx="34" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="20 14"/>
        <g class="k1"><g transform="translate(-200 0) rotate(-14)"><path d="M-90 -50 L40 -120 L40 120 L-90 50Z" fill="#f2c744" stroke="#2a1a10" stroke-width="7"/><rect x="-130" y="-50" width="44" height="100" rx="10" fill="#e8302a" stroke="#2a1a10" stroke-width="7"/>
            <g class="ses" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"><path d="M70 -60 Q100 0 70 60"/><path d="M100 -100 Q150 0 100 100"/></g></g>
          <text x="140" y="-30" text-anchor="middle" ${F} font-size="64" fill="#fff">MÜŞTERİLERİMİZE</text><text x="140" y="60" text-anchor="middle" ${F} font-size="96" fill="#f2c744" stroke="#2a1a10" stroke-width="8" paint-order="stroke">MÜJDE!</text></g>
        <g class="k2"><text x="0" y="60" text-anchor="middle" ${F} font-size="230" fill="#f2c744" stroke="#2a1a10" stroke-width="14" paint-order="stroke">CEM!</text>
          <path d="M0 150 L0 250" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M-50 200 L0 260 L50 200" stroke="#fff" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
        <g class="k3">${tel(-250, 10, -8, "ARA", "#9be88a")}
          <text x="110" y="-80" text-anchor="middle" ${F} font-size="78" fill="#fff">5 DAKİKA</text><text x="110" y="0" text-anchor="middle" ${F} font-size="62" fill="#fff">ARANIRSAN</text>
          <text x="110" y="120" text-anchor="middle" ${F} font-size="104" fill="#f2c744" stroke="#2a1a10" stroke-width="9" paint-order="stroke">+5 KONTÖR</text></g>
        <g class="k4">${tel(-260, 30, -10, "KONUŞ", "#9be88a")}${tel(260, 30, 10, "DİNLE", "#9be8e0")}
          <g class="bla" ${F} font-size="34" fill="#fff" stroke="#2a1a10" stroke-width="6" paint-order="stroke"><text x="-40" y="-120">bla</text><text x="-10" y="-60">bla</text><text x="20" y="0">bla</text></g>
          <g transform="translate(0 150)"><circle r="80" fill="#fff" stroke="#2a1a10" stroke-width="8"/><circle r="62" fill="none" stroke="#f2e2d8" stroke-width="16"/>
            <path class="halka" fill="none" stroke="#e8302a" stroke-width="16" stroke-linecap="round"/>
            <text class="sure" x="0" y="16" text-anchor="middle" ${F} font-size="44" fill="#2a1a10" stroke="none">0:00</text></g></g>
      </g>
      <g id="pkKarKp"></g>
      ${yazi("pkBenMi", 540, 1000, "BEN Mİ?!", 120, "#fff", -5)}
      <g id="pkPara5">${Array.from({ length: 8 }, (_, i) => `<g class="c5" data-i="${i}"><circle r="40" fill="#f2c744" stroke="#2a1a10" stroke-width="6"/><circle r="28" fill="none" stroke="#d8a02a" stroke-width="4"/><text x="0" y="14" text-anchor="middle" ${F} font-size="38" fill="#8a5a0a" stroke="none">+5</text></g>`).join("")}</g>
      <!-- fikir ampulü -->
      <g id="pkAmpul" opacity="0" transform="translate(700 960)"><g class="isin" stroke="#fff6a8" stroke-width="10" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<line x1="${(Math.cos(a) * 90).toFixed(0)}" y1="${(Math.sin(a) * 90 - 10).toFixed(0)}" x2="${(Math.cos(a) * 130).toFixed(0)}" y2="${(Math.sin(a) * 130 - 10).toFixed(0)}"/>`; }).join("")}</g>
        <path d="M-50 -10 Q-56 -76 0 -80 Q56 -76 50 -10 Q40 20 26 40 L-26 40 Q-40 20 -50 -10Z" fill="#fff6a8" stroke="#2a1a10" stroke-width="7"/><rect x="-28" y="40" width="56" height="34" rx="6" fill="#9a9aa4" stroke="#2a1a10" stroke-width="6"/></g>
    </g>`;
  }

  // =============================== ÇAĞRI: ÜST — KOĞUŞ (gece) ===============================
  function kogus() {
    return `<g ${C}>
      <rect x="-300" y="-300" width="1680" height="1400" fill="#2a3352"/>
      <g fill="#323c5e" stroke="none">${Array.from({ length: 14 }, (_, i) => `<rect x="${-300 + i * 120}" y="-300" width="56" height="1400"/>`).join("")}</g>
      <rect x="-300" y="800" width="1680" height="400" fill="#3a3a44"/><rect x="-300" y="792" width="1680" height="14" fill="#2a2a32"/>
      <!-- pencere: ay, yıldızlar -->
      <g transform="translate(870 120)"><rect x="0" y="0" width="200" height="300" fill="#141a36"/><circle cx="130" cy="80" r="34" fill="#fff4c8" stroke="none"/><circle cx="116" cy="70" r="30" fill="#141a36" stroke="none"/>
        ${Array.from({ length: 7 }, (_, i) => `<circle cx="${20 + rnd(i + 3) * 160}" cy="${20 + rnd(i + 11) * 260}" r="3" fill="#fff" stroke="none"/>`).join("")}
        <path d="M100 0 L100 300 M0 150 L200 150" stroke-width="8"/><g stroke="#5a5a66" stroke-width="7">${[40, 80, 120, 160].map(x => `<line x1="${x}" y1="0" x2="${x}" y2="300"/>`).join("")}</g></g>
      <!-- dolaplar -->
      ${[0, 1].map(i => `<g transform="translate(${-20 + i * 120} 180)"><rect x="0" y="0" width="116" height="620" fill="#6a7484"/><rect x="10" y="20" width="96" height="580" fill="#7a8494" stroke-width="3"/>
        <g stroke="#4a5262" stroke-width="5">${[60, 84, 108].map(y => `<line x1="30" y1="${y}" x2="86" y2="${y}"/>`).join("")}</g><circle cx="90" cy="320" r="8" fill="#c8ccd4"/><rect x="40" y="160" width="40" height="26" rx="3" fill="#efe6d2" stroke-width="3"/></g>`).join("")}
      <!-- ranza: üst kat ve uyuyan er -->
      <rect x="230" y="120" width="20" height="780" fill="#5a6a4a"/><rect x="830" y="120" width="20" height="780" fill="#5a6a4a"/>
      <g id="pkUstEr"><g class="bas" transform="translate(340 214)"><circle r="44" fill="#ecbc94"/><path d="M-44 -6 Q-44 -46 0 -48 Q44 -46 44 -6 Q22 -26 0 -26 Q-22 -26 -44 -6Z" fill="#3a2c22"/>
          <path d="M-20 4 Q-12 10 -4 4 M6 4 Q14 10 22 4" stroke-width="4" fill="none"/><path class="agz" d="M-8 22 Q0 28 8 22" stroke-width="4" fill="none"/></g>
        <rect x="280" y="236" width="130" height="40" rx="18" fill="#f4f1ea" stroke-width="4"/>
        <path d="M360 250 Q560 200 830 236 L830 290 L300 290Z" fill="#6a7a44"/></g>
      <rect x="226" y="282" width="628" height="30" rx="6" fill="#4a5a3a"/>
      <g id="pkZ" ${F} fill="#a8c0f0" stroke="none"><text class="z" font-size="34">z</text><text class="z" font-size="44">z</text><text class="z" font-size="56">Z</text></g>
      ${yazi("pkSst", 430, 160, "ŞŞŞT!", 64, "#fff", -8)}
      <!-- telefon ışığı -->
      <radialGradient id="pkIsikG"><stop offset="0" stop-color="#bfe0ff" stop-opacity=".55"/><stop offset="1" stop-color="#bfe0ff" stop-opacity="0"/></radialGradient>
      <circle id="pkTelIsik" cx="560" cy="500" r="300" fill="url(#pkIsikG)" stroke="none"/>
    </g>`;
  }
  function kogusOn() {   // alt kat ranza: yatak ve battaniye Cem'in kucağını örter
    return `<g ${C}><rect x="226" y="770" width="628" height="40" rx="8" fill="#4a5a3a"/>
      <path d="M240 790 Q540 740 840 790 L840 960 L240 960Z" fill="#6a7a44"/><path d="M260 820 Q540 780 820 820" stroke="#5a6a3a" stroke-width="5" fill="none"/></g>`;
  }
  // =============================== ÇAĞRI: ALT — YATAK ODASI (03.30) ===============================
  function yatakOdasi() {
    return `<g ${C}>
      <rect x="-300" y="-300" width="1680" height="1400" fill="#3e3a5e"/>
      <g fill="#46426a" stroke="none">${Array.from({ length: 40 }, (_, i) => `<circle cx="${-260 + (i % 10) * 160 + (Math.floor(i / 10) % 2) * 80}" cy="${40 + Math.floor(i / 10) * 140}" r="14"/>`).join("")}</g>
      <!-- pencere: sokak, sonradan kamyon farları -->
      <g transform="translate(50 70)"><rect x="0" y="0" width="250" height="320" fill="#1a2040"/>
        <clipPath id="pkPenY"><rect x="0" y="0" width="250" height="320"/></clipPath>
        <g clip-path="url(#pkPenY)"><rect x="0" y="230" width="250" height="90" fill="#2a2a3a" stroke="none"/><rect x="170" y="90" width="10" height="150" fill="#5a5a66" stroke="none"/><circle cx="175" cy="88" r="14" fill="#fff0a8" stroke="none"/>
          <g id="pkFar" opacity="0"><path d="M-200 250 L250 170 L250 320 L-200 290Z" fill="#fff8c8" opacity=".35" stroke="none"/>
            <g class="kmy" transform="translate(0 210)"><rect x="-150" y="0" width="160" height="70" fill="#d8dce4" stroke-width="4"/><g fill="#f7931e" stroke="#2a1a10" stroke-width="2">${Array.from({ length: 6 }, (_, i) => `<circle cx="${-136 + i * 26}" cy="-6" r="13"/>`).join("")}</g>
              <rect x="10" y="10" width="60" height="60" fill="#e8302a" stroke-width="4"/><circle cx="-110" cy="74" r="16" fill="#1a1a20"/><circle cx="40" cy="74" r="16" fill="#1a1a20"/></g></g></g>
        <path d="M125 0 L125 320 M0 160 L250 160" stroke-width="8"/>
        <path d="M-30 -20 Q-6 160 -30 340 L30 340 Q10 160 30 -20Z M280 -20 Q256 160 280 340 L220 340 Q240 160 220 -20Z" fill="#7a4a8a"/><rect x="-50" y="-34" width="350" height="18" rx="7" fill="#5a3a24"/></g>
      <!-- duvar saati 03.30 -->
      <g transform="translate(600 140)"><circle r="70" fill="#f4f1ea"/><line x1="0" y1="0" x2="0" y2="52" stroke-width="7"/><line x1="0" y1="0" x2="20" y2="-30" stroke-width="9"/><circle r="7" fill="#2a1a10"/></g>
      <!-- yatak başlığı ve yastıklar -->
      <path d="M290 760 L290 400 Q290 340 350 340 L970 340 Q1030 340 1030 400 L1030 760Z" fill="#7a4a2a"/>
      <path d="M330 740 L330 420 Q330 380 370 380 L950 380 Q990 380 990 420 L990 740Z" fill="#9a6238"/>
      <rect x="350" y="540" width="280" height="110" rx="50" fill="#f4f1ea"/><rect x="690" y="540" width="280" height="110" rx="50" fill="#f4f1ea"/>
      <!-- komodin, abajur, dijital saat, telefon -->
      <g transform="translate(150 700)"><rect x="-110" y="0" width="220" height="260" fill="#8a5a34"/><rect x="-96" y="20" width="192" height="90" rx="6" fill="#a06a40"/>
        <path d="M-60 0 L-50 -80 L50 -80 L60 0Z" fill="#6a4a3a"/><path d="M-80 -200 L80 -200 L56 -80 L-56 -80Z" fill="#e8d088"/><radialGradient id="pkAbG"><stop offset="0" stop-color="#ffe8a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe8a0" stop-opacity="0"/></radialGradient><ellipse id="pkAbajur" cx="0" cy="-140" rx="230" ry="200" fill="url(#pkAbG)" opacity="0" stroke="none"/></g>
      <g transform="translate(70 680)"><rect x="-44" y="-40" width="96" height="44" rx="8" fill="#1a1a1e"/><text x="4" y="-8" text-anchor="middle" ${F} font-size="30" fill="#ff3a2a" stroke="none">03:30</text></g>
      <g id="pkKomTel" transform="translate(220 690)"><g class="tt"><rect x="-44" y="-16" width="88" height="22" rx="6" fill="#1a1a22"/><rect class="ekr" x="-36" y="-12" width="72" height="12" rx="3" fill="#3a3a4a" stroke="none"/></g>
        <g class="tit" stroke="#fff" stroke-width="5" fill="none" opacity="0"><path d="M-62 -30 Q-72 -6 -62 16 M62 -30 Q72 -6 62 16"/></g></g>
      ${yazi("pkBrr", 220, 620, "BRRR!", 56, "#fff", -6)}
      <g id="pkKarY"></g>
    </g>`;
  }
  function yatakOn() {   // yorgan
    return `<g ${C}><path id="pkYorgan" d="M300 700 Q660 640 1020 700 L1040 960 L280 960Z" fill="#c8506a"/>
      <g fill="#e07890" stroke="none">${Array.from({ length: 12 }, (_, i) => `<circle cx="${340 + (i % 6) * 120}" cy="${770 + Math.floor(i / 6) * 100}" r="18"/>`).join("")}</g></g>`;
  }
  // düşünce balonu (üst: Cem'in anlattıkları; alt: Hasan Abi'nin kâbusu)
  function balon(id, x, y, icerik, kuyruk) {
    const [kx, ky] = kuyruk;
    return `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><g class="ic">
      <circle cx="${kx}" cy="${ky}" r="20" fill="#fff" stroke="#2a1a10" stroke-width="6"/><circle cx="${kx * 1.25}" cy="${ky * 1.3}" r="12" fill="#fff" stroke="#2a1a10" stroke-width="6"/>
      <g fill="#fff" stroke="#2a1a10" stroke-width="8">${[[-180, -40, 90], [-100, -130, 100], [30, -150, 104], [150, -110, 96], [210, 10, 90], [140, 120, 96], [0, 150, 104], [-140, 110, 96]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
      <g fill="#fff">${[[-180, -40, 84], [-100, -130, 94], [30, -150, 98], [150, -110, 90], [210, 10, 84], [140, 120, 90], [0, 150, 98], [-140, 110, 90]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}<ellipse rx="240" ry="190"/></g>
      <clipPath id="${id}K"><rect x="-230" y="-170" width="460" height="320" rx="50"/></clipPath>
      <g clip-path="url(#${id}K)">${icerik}</g></g></g>`;
  }
  const kamyon = (x, y, s, dolu = true) => `<g transform="translate(${x} ${y}) scale(${s})" ${C} stroke-width="5">
      <rect x="-200" y="-90" width="260" height="110" fill="#e8e2d0"/>${dolu ? `<g>${Array.from({ length: 16 }, (_, i) => portakal(-186 + (i % 8) * 34, -100 - Math.floor(i / 8) * 26 + (i % 2) * 6, 17)).join("")}</g>` : ""}
      <path d="M60 -60 L130 -60 Q160 -60 170 -30 L184 0 L184 20 L60 20Z" fill="#e8302a"/><path d="M80 -48 L126 -48 Q146 -48 154 -26 L160 -12 L80 -12Z" fill="#9fd0e8"/>
      <rect x="-210" y="18" width="400" height="20" fill="#3a3a44"/><circle cx="-130" cy="44" r="30" fill="#2a2a30"/><circle cx="110" cy="44" r="30" fill="#2a2a30"/><circle cx="-130" cy="44" r="10" fill="#c8ccd4"/><circle cx="110" cy="44" r="10" fill="#c8ccd4"/></g>`;
  function ustBalon() {
    return balon("pkBalonU", 790, 330, `
      <g class="b1"><rect x="-230" y="-170" width="460" height="320" fill="#a8d8f0"/><rect x="-230" y="80" width="460" height="70" fill="#9a9a9a"/>
        <g ${C} stroke-width="5"><rect x="-170" y="-70" width="340" height="160" fill="#e8dcc0"/><path d="M-190 -70 L0 -140 L190 -70Z" fill="#c8504a"/>
          <rect x="-80" y="-50" width="160" height="56" rx="8" fill="#1f4ab0"/><text x="0" y="-8" text-anchor="middle" ${F} font-size="44" fill="#fff" stroke="none">HAL</text>
          ${[-130, -70, 70, 130].map(x => `<rect x="${x - 26}" y="30" width="52" height="40" fill="#b07a4a" stroke-width="4"/>${portakal(x - 10, 24, 12)}${portakal(x + 12, 24, 12)}`).join("")}</g></g>
      <g class="b2"><rect x="-230" y="-170" width="460" height="320" fill="#fff4d8"/><g class="pk">${portakal(0, 0, 110)}</g>
        <g class="isil" fill="#fff" stroke="none">${[[-150, -100], [150, -90], [-160, 90], [160, 100]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 -22 L6 -6 22 0 6 6 0 22 -6 6 -22 0 -6 -6Z"/>`).join("")}</g></g>
      <g class="b3"><rect x="-230" y="-170" width="460" height="320" fill="#a8d8f0"/><rect x="-230" y="90" width="460" height="60" fill="#7a7a84"/>
        <path d="M-230 120 L230 120" stroke="#fff" stroke-width="6" stroke-dasharray="30 24"/><g class="kmy">${kamyon(0, 50, 0.95)}</g></g>
      <g class="b4"><rect x="-230" y="-170" width="460" height="320" fill="#f4d8a8"/><path d="M-230 150 L-40 -40 L40 -40 L230 150Z" fill="#7a7a84"/>
        <g transform="translate(110 -50) rotate(4)"><rect x="-8" y="0" width="16" height="140" fill="#c8ccd4" stroke="#2a1a10" stroke-width="4"/><path d="M-100 -60 L80 -60 L110 -30 L80 0 L-100 0Z" fill="#1f6a3a" stroke="#2a1a10" stroke-width="5"/>
          <text x="-6" y="-16" text-anchor="middle" ${F} font-size="40" fill="#fff">BİTLİS</text></g>
        <g transform="translate(-130 40)">${[[0, 0], [40, 6], [20, -30], [-34, 4], [-14, -28]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="22" fill="#e8302a" stroke="#2a1a10" stroke-width="4"/><path d="M-10 -20 L0 -28 L10 -20" stroke="#2f7a3a" stroke-width="5" fill="none"/></g>`).join("")}</g></g>
      <g class="b5"><rect x="-230" y="-170" width="460" height="320" fill="#a8d8f0"/><rect x="-230" y="90" width="460" height="60" fill="#8ac070"/>
        <g ${C} stroke-width="5" transform="translate(110 0)"><rect x="-80" y="-40" width="160" height="130" fill="#f4e8d0"/><path d="M-100 -40 L0 -120 L100 -40Z" fill="#c8504a"/><rect x="-20" y="30" width="40" height="60" fill="#8a5a34"/><rect x="-60" y="-10" width="34" height="30" fill="#9fd0e8"/><rect x="26" y="-10" width="34" height="30" fill="#9fd0e8"/></g>
        <g class="dok">${Array.from({ length: 14 }, (_, i) => `<g class="dp" data-i="${i}">${portakal(0, 0, 16)}</g>`).join("")}</g>
        <g class="kmy">${kamyon(-110, 60, 0.6)}</g></g>`, [-260, 200]);
  }
  function altBalon() {
    return balon("pkBalonA", 770, 250, `
      <g class="b1"><rect x="-230" y="-170" width="460" height="320" fill="#5a5a7a"/>
        ${[[-150, -80], [-50, -80], [50, -80], [150, -80], [-150, 50], [-50, 50], [50, 50], [150, 50]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><rect x="-40" y="-46" width="80" height="92" fill="#ffe08a" stroke="#2a1a10" stroke-width="4"/>
          <g class="kom" data-i="${i}"><circle cx="0" cy="10" r="22" fill="${["#f2c6a2", "#e0a070", "#ecbc94"][i % 3]}" stroke="#2a1a10" stroke-width="3"/><circle cx="-8" cy="6" r="4" fill="#2a1a10"/><circle cx="8" cy="6" r="4" fill="#2a1a10"/><ellipse cx="0" cy="20" rx="6" ry="5" fill="#2a1a10"/></g></g>`).join("")}
        <text x="0" y="140" text-anchor="middle" ${F} font-size="40" fill="#f2c744" stroke="#2a1a10" stroke-width="6" paint-order="stroke">BÜTÜN MAHALLE!</text></g>`, [-250, 180]);
  }
  function ustUI() {   // üst panel: arama süresi ve kontör sayacı (ekran koordinatı)
    return `<g id="pkSure" opacity="0" transform="translate(150 175)"><rect x="-120" y="-44" width="240" height="88" rx="20" fill="#1e1a24" fill-opacity=".88" stroke="#2ecc71" stroke-width="5"/>
        <circle class="led" cx="-84" cy="0" r="13" fill="#2ecc71"/><text class="t" x="20" y="16" text-anchor="middle" ${F} font-size="46" fill="#fff">00:00</text></g>
      <g id="pkKontor" transform="translate(920 175)"><rect x="-130" y="-44" width="260" height="88" rx="20" fill="#1e1a24" fill-opacity=".88" stroke="#f2c744" stroke-width="5"/>
        <text x="-36" y="12" text-anchor="middle" ${F} font-size="30" fill="#f2c744">KONTÖR</text><text class="n" x="74" y="16" text-anchor="middle" ${F} font-size="48" fill="#fff">0</text></g>
      ${yazi("pkArti5", 540, 360, "+5 KONTÖR!", 110, "#f2c744", -6)}
      <g id="pkRehber" opacity="0" transform="translate(800 470)"><g transform="rotate(8)"><rect x="-150" y="-250" width="300" height="500" rx="40" fill="#1a1a22" stroke="#2a1a10" stroke-width="7"/>
        <rect x="-130" y="-222" width="260" height="444" rx="16" fill="#f4f6fa"/><rect x="-130" y="-222" width="260" height="70" rx="16" fill="#1f4ab0"/><rect x="-130" y="-170" width="260" height="20" fill="#1f4ab0"/>
        <text x="0" y="-174" text-anchor="middle" ${F} font-size="30" fill="#fff">YENİ KİŞİ</text>
        ${portakal(0, -60, 62)}
        <text class="ad" x="0" y="60" text-anchor="middle" ${F} font-size="44" fill="#2a1a10">PORTAKALCI</text>
        <text x="0" y="104" text-anchor="middle" ${F} font-size="26" fill="#7a8494">0532 ••• •• ••</text>
        <g class="kay"><rect x="-100" y="140" width="200" height="60" rx="30" fill="#2ecc71"/><text x="0" y="182" text-anchor="middle" ${F} font-size="32" fill="#fff">KAYDET ✓</text></g></g></g>
      <g id="pkHaha1" opacity="0">${["HA HA", "HA HA HA", "HA"].map((t, i) => `<text class="hh" x="${[230, 820, 700][i]}" y="${[200, 260, 700][i]}" text-anchor="middle" ${F} font-size="${[60, 54, 50][i]}" fill="#fff" stroke="#2a1a10" stroke-width="7" paint-order="stroke">${t}</text>`).join("")}</g>
      <g id="pkPara500" opacity="0">${Array.from({ length: 14 }, (_, i) => `<g class="c" data-i="${i}"><circle r="44" fill="#f2c744" stroke="#2a1a10" stroke-width="6"/><text x="0" y="14" text-anchor="middle" ${F} font-size="34" fill="#8a5a0a">500</text></g>`).join("")}
        <text x="540" y="400" text-anchor="middle" ${F} font-size="110" fill="#f2c744" stroke="#2a1a10" stroke-width="12" paint-order="stroke">500 KONTÖR?!</text></g>`;
  }
  function altUI() {   // alt panel (panel koordinatı)
    return `<g id="pkHasan" opacity="0" transform="translate(470 230)"><g transform="rotate(-4)">
        <text x="0" y="-60" text-anchor="middle" ${F} font-size="64" fill="#c8ccd4" stroke="#2a1a10" stroke-width="7" paint-order="stroke">AHMET</text>
        <path class="ciz" d="M-120 -80 L120 -70" stroke="#e8302a" stroke-width="14" stroke-linecap="round"/>
        <text x="0" y="60" text-anchor="middle" ${F} font-size="120" fill="#f2c744" stroke="#2a1a10" stroke-width="12" paint-order="stroke">HASAN</text></g></g>
      <g id="pkHaha2" opacity="0">${["HA HA HA", "HA HA"].map((t, i) => `<text class="hh" x="${[700, 860][i]}" y="${[260, 400][i]}" text-anchor="middle" ${F} font-size="${[60, 52][i]}" fill="#fff" stroke="#2a1a10" stroke-width="7" paint-order="stroke">${t}</text>`).join("")}</g>
      ${yazi("pkGeldiler", 760, 300, "GELDİLER Mİ?!", 76, "#fff", 4)}${yazi("pkVrr", 180, 470, "VRRRM...", 52, "#f2c744", -4)}
      <g id="pkZY" ${F} fill="#c8d0f8" stroke="none"><text class="z" font-size="36">z</text><text class="z" font-size="46">z</text><text class="z" font-size="58">Z</text></g>
      <g id="pkTerY" opacity="0"><path d="M0 -30 Q-18 0 0 14 Q18 0 0 -30Z" fill="#9fd8f8" stroke="#2a1a10" stroke-width="4"/></g>`;
  }
  function haftaKart() {
    return `<g id="pkHafta" opacity="0"><rect x="-100" y="-100" width="1280" height="2120" fill="#141a36" opacity=".92"/>
      <g transform="translate(540 900)">${[2, 1, 0].map(i => `<g class="yp" data-i="${i}"><rect x="-200" y="-220" width="400" height="440" rx="26" fill="#fff" stroke="#2a1a10" stroke-width="8"/>
        <rect x="-200" y="-220" width="400" height="110" rx="26" fill="#e8302a" stroke="#2a1a10" stroke-width="8"/><rect x="-200" y="-140" width="400" height="30" fill="#e8302a"/>
        <text class="g" x="0" y="80" text-anchor="middle" ${F} font-size="200" fill="#2a1a10">${7 - i}</text></g>`).join("")}</g>
      <text x="540" y="1300" text-anchor="middle" ${F} font-size="96" fill="#f2c744" stroke="#2a1a10" stroke-width="10" paint-order="stroke">1 HAFTA SONRA...</text>
      <text x="540" y="1410" text-anchor="middle" ${F} font-size="64" fill="#fff" stroke="#2a1a10" stroke-width="8" paint-order="stroke">yine gece 03:30</text></g>`;
  }

  window.portakalKur = (ids, sahne) => {
    const arka = el("arkaPortakal");
    const v = SAHNELER.includes(sahne);
    arka.style.display = v ? "" : "none";
    arka.innerHTML = "";
    if (!v) return;
    const tasi = (id, kap) => { if (el(id) && el(kap)) el(kap).appendChild(el(id)); };
    if (sahne === "ask_birahane") { arka.innerHTML = `<g id="pkKam">${birahane()}</g>`; tasi("cem", "pkKarB"); }
    if (sahne === "ask_kapi") { arka.innerHTML = `<g id="pkKam">${kapi()}</g>`; tasi("cemanne", "pkKarK"); tasi("cem", "pkKarK"); }
    if (sahne === "ask_kampanya") { arka.innerHTML = `<g id="pkKam">${kampanya()}</g>`; tasi("cem", "pkKarKp"); }
    if (sahne === "ask_cagri") {
      arka.innerHTML = `<clipPath id="pkUstKes"><rect x="0" y="0" width="1080" height="954"/></clipPath>
        <clipPath id="pkAltKes"><rect x="0" y="966" width="1080" height="954"/></clipPath>
        <g clip-path="url(#pkUstKes)"><g id="pkKamU">${kogus()}<g id="pkKarU"></g>${kogusOn()}</g>${ustBalon()}${ustUI()}</g>
        <g clip-path="url(#pkAltKes)"><g transform="translate(0 966)"><g id="pkKamA">${yatakOdasi()}<g id="pkKarA"></g>${yatakOn()}</g>${altBalon()}${altUI()}</g></g>
        <rect x="-10" y="952" width="1100" height="16" fill="#1e1a24"/>${haftaKart()}`;
      tasi("cem", "pkKarU"); tasi("hasanabi", "pkKarA"); tasi("hanim", "pkKarA");
    }
  };

  // ---------------- zaman çizelgesi (replik numaraları) ----------------
  const ARAMA1 = [13, 35], ARAMA2 = [39, 50];      // telefon açık
  const CEM_KONUSUR = new Set([14, 16, 18, 20, 21, 23, 24, 25, 26, 28, 30, 32, 40, 46, 48]);
  const HASAN_KONUSUR = new Set([15, 17, 19, 22, 27, 29, 33, 34, 41, 42, 45, 47, 49, 50]);
  const SST = { 20: 1.2, 28: 1.6 };                // üst ranzadaki er "ŞŞŞT!" der
  const UST_BALON = { 16: 1, 18: 2, 20: 3, 23: 3, 25: 4, 28: 5 };

  window.portakalKare = (a, xi) => {
    const S = a.sahne;
    if (!SAHNELER.includes(S)) return 0;
    const e = a.efekt || {}, s = e.t ?? 0, sure = e.sure || 2, t = a.t, R = KARE_REF, rp = a.replik || 0;
    let sars = 0;

    if (S === "ask_birahane") {
      const k = R.cem;
      el("pkKam").setAttribute("transform", `translate(540 960) scale(${(1.0 + 0.012 * Math.min(1, (rp - 2 + s / sure) / 2)).toFixed(4)}) translate(-540 -960)`);
      el("pkNeonIsik").setAttribute("opacity", (0.1 + 0.06 * Math.sin(t * 7) + (Math.sin(t * 23) > 0.96 ? -0.08 : 0)).toFixed(3));
      if (k) {
        yarim(k, 540, 800, 0.95, Math.sin(t * 0.9) * 1.2);
        // bira: sol elde; yudum alırken bardak ağza kalkar
        const yud = rp === 2 ? Math.sin(ar(0.5, 1.6, s) * Math.PI) : 0, elde = yud > 0.12;
        if (yud > 0) kolKoy(k.kolSol, L2(7, 128, yud), L2(-6, 110, yud));
        Object.entries(k.esyaTurleri).forEach(([ad, g]) => g.setAttribute("opacity", ad === "bira" && elde ? 1 : 0));
        el("pkMasaBira").setAttribute("opacity", elde ? 0 : 1);
      }
      // yağan para (rp 2 başı)
      el("pkParaYag").querySelectorAll(".py").forEach((p, i) => {
        const t0 = i * 0.09, u = rp === 2 ? Math.max(0, Math.min(1, (s - t0) / 1.3)) : 0;
        const x0 = 80 + rnd(i) * 920, x1 = 150 + rnd(i + 7) * 140, y0 = -120 - rnd(i + 3) * 300, y1 = 1236 - (i % 5) * 8;
        p.setAttribute("opacity", rp === 2 && u > 0 ? 1 - ar(1.7, 2.1, s) : 0);
        p.setAttribute("transform", `translate(${(L2(x0, x1, u * u) + Math.sin(t * 4 + i) * 40 * (1 - u)).toFixed(1)} ${L2(y0, y1, u).toFixed(1)}) rotate(${(Math.sin(t * 5 + i) * 50 * (1 - u) + (i * 23) % 40 - 20).toFixed(1)})`);
      });
      const yuk = rp >= 2 ? (rp > 2 ? 1 : ar(0.8, 1.5, s)) : 0.35;
      el("pkDeste").setAttribute("transform", `translate(220 1296) scale(1 ${(0.6 + 0.8 * yuk).toFixed(3)})`);
      // telefon: rp 3'te titrer, ekranda EV ARIYOR, cevapsız arama sayacı tırmanır
      const cal = rp === 3;
      const tt = el("pkMasaTel");
      tt.querySelector(".tt").setAttribute("transform", cal ? `translate(${(Math.sin(t * 60) * 4).toFixed(1)} 0)` : "");
      tt.querySelector(".tit").setAttribute("opacity", cal && Math.sin(t * 14) > 0 ? 1 : 0);
      tt.querySelector(".ekr").setAttribute("fill", cal ? "#2ecc71" : "#2a3a3a");
      const ek = el("pkTelEkran"), eo = cal ? ar(0.15, 0.4, s) * (1 - ar(sure - 0.3, sure, s)) : 0;
      goster("pkTelEkran", eo, 0.62 * (0.8 + 0.2 * pp(ar(0.15, 0.5, s))));
      if (cal) {
        const n = Math.max(1, Math.round(L2(1, 27, ar(0.9, 2.4, s))));
        ek.querySelector(".n").textContent = n;
        ek.querySelector(".rozet").setAttribute("transform", `translate(140 -240) scale(${(1 + 0.12 * Math.max(0, Math.sin(s * 18))).toFixed(3)})`);
        const cevapsiz = s > 1.0;
        ek.querySelector(".t1").textContent = cevapsiz ? "CEVAPSIZ" : "EV";
        ek.querySelector(".t1").setAttribute("font-size", cevapsiz ? 44 : 54);
        ek.querySelector(".t2").textContent = cevapsiz ? "ARAMA" : "ARIYOR...";
        ek.querySelector(".ekr").setAttribute("fill", cevapsiz ? "#c83a3a" : "#1f8f5a");
      }
      return 0;
    }

    if (S === "ask_kapi") {
      const k = R.cem, m = R.cemanne;
      el("pkKam").setAttribute("transform", `translate(540 960) scale(${(1.0 + 0.01 * ((rp - 4) + s / sure) / 4).toFixed(4)}) translate(-540 -960)`);
      el("pkBulutK").setAttribute("transform", `translate(${((t * 8) % 60).toFixed(1)} 0)`);
      // bayrak dalgalanır
      const bz = el("pkBayrak").querySelector(".bz"), d = i => (Math.sin(t * 3 + i) * 10).toFixed(1);
      bz.setAttribute("d", `M0 0 Q60 ${d(0)} 120 0 Q180 ${-d(1)} 220 ${d(2) / 3} L220 140 Q180 ${140 - d(1)} 120 140 Q60 ${140 + +d(0)} 0 140Z`);
      el("pkBayrak").querySelector(".ay").setAttribute("transform", `translate(0 ${(Math.sin(t * 3 + 0.6) * 4).toFixed(1)})`);
      // anne soldan gelir (rp 4), bohçayı yere bırakır
      const gel = rp === 4 ? ar(0.0, 1.1, s) : 1;
      const mx = L2(-260, 330, gel), yuru = rp === 4 && s < 1.1;
      if (m) {
        koy(m, "cemanne", mx, 1700, 0.66, yuru ? Math.sin(t * 9) * 1.5 : 0);
        if (yuru) { const f = Math.sin(t * 9) * 24; m.bacakSol.uyluk.setAttribute("transform", `rotate(${f.toFixed(1)})`); m.bacakSag.uyluk.setAttribute("transform", `rotate(${(-f).toFixed(1)})`); }
        else { m.bacakSol.uyluk.setAttribute("transform", ""); m.bacakSag.uyluk.setAttribute("transform", ""); }
      }
      el("pkBohca").setAttribute("opacity", rp === 4 ? ar(1.1, 1.3, s) : 1);
      if (k) koy(k, "cem", 770, 1700, 0.66, 0);
      // kalpler: "kurbanım olayım" (rp 5)
      el("pkKalpler").querySelectorAll(".kl").forEach(h => { const i = +h.dataset.i, u = ((s * 0.7 + i / 6) % 1);
        h.setAttribute("opacity", rp === 5 ? (Math.sin(u * Math.PI) * 0.95).toFixed(2) : 0);
        h.setAttribute("transform", `translate(${(330 + Math.sin(u * 6 + i) * 70 + (i % 3 - 1) * 60).toFixed(1)} ${(1020 - u * 380).toFixed(1)}) scale(${(0.8 + u * 0.8).toFixed(2)})`); });
      
      return 0;
    }

    if (S === "ask_kampanya") {
      const k = R.cem;
      el("pkIsin").setAttribute("transform", `translate(540 760) rotate(${(t * 6) % 360})`);
      el("pkKam").setAttribute("transform", `translate(540 960) scale(${(1.0 + 0.012 * ((rp - 8) + s / sure) / 4).toFixed(4)}) translate(-540 -960)`);
      if (k) yarim(k, 540, 1200, 0.8, rp === 9 && s > 0.8 ? -4 * ar(0.8, 1.1, s) : Math.sin(t * 1.1) * 1.2);
      goster("pkSerit", rp === 8 ? ar(0.1, 0.4, s) : 1, rp === 8 ? pp(ar(0.1, 0.5, s)) : 1 + 0.02 * Math.sin(t * 6));
      const kart = rp === 8 ? 1 : rp === 9 ? 2 : rp === 10 ? 3 : 4;
      const kt = el("pkKart");
      goster("pkKart", rp === 8 ? ar(0.4, 0.7, s) : 1, 0.92 * (rp === 8 ? pp(ar(0.4, 0.8, s)) : 1));
      [1, 2, 3, 4].forEach(i => kt.querySelector(".k" + i).setAttribute("opacity", kart === i ? (s < 0.25 && rp > 8 ? ar(0, 0.25, s) : 1) : 0));
      kt.querySelector(".ses").setAttribute("opacity", Math.sin(t * 10) > 0 ? 1 : 0.3);
      kt.querySelector(".k2").setAttribute("transform", `scale(${(1 + 0.04 * Math.sin(t * 8)).toFixed(3)})`);
      if (kart === 4) {
        const u = ar(0.6, 3.6, s), sn = Math.floor(u * 300), r = 62, L = 2 * Math.PI * r;
        kt.querySelector(".sure").textContent = `${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, "0")}`;
        const h = kt.querySelector(".halka");
        h.setAttribute("d", `M0 ${-r} A${r} ${r} 0 1 1 ${(-0.01).toFixed(2)} ${-r}`);
        h.setAttribute("stroke-dasharray", `${(L * u).toFixed(1)} ${L.toFixed(1)}`);
        kt.querySelector(".bla").setAttribute("opacity", Math.sin(t * 5) > -0.3 ? 1 : 0.4);
        kt.querySelector(".bla").setAttribute("transform", `translate(0 ${(-((t * 30) % 30)).toFixed(1)})`);
      }
      goster("pkBenMi", rp === 9 ? ar(0.8, 1.0, s) : 0, rp === 9 ? pp(ar(0.8, 1.2, s)) * (1 + 0.04 * Math.sin(t * 14)) : 1);
      if (rp === 9 && s > 0.8 && s < 1.05) sars = 6;
      // +5 kontör jetonları Cem'e doğru uçar (rp 10 sonu, rp 11)
      el("pkPara5").querySelectorAll(".c5").forEach(c => { const i = +c.dataset.i, t0 = rp === 10 ? 2.6 + i * 0.18 : rp === 11 ? 3.3 + i * 0.1 : 99, u = Math.max(0, Math.min(1, (s - t0) / 0.8));
        c.setAttribute("opacity", u > 0 && u < 1 ? 1 : 0);
        c.setAttribute("transform", `translate(${L2(540 + (i % 2 ? 1 : -1) * (120 + i * 30), 540, u).toFixed(1)} ${L2(820, 1300, u * u).toFixed(1)}) scale(${(1 - 0.5 * u).toFixed(2)}) rotate(${(u * 360).toFixed(0)})`); });
      const amp = rp === 11 ? ar(3.4, 3.7, s) : 0;
      goster("pkAmpul", amp, 0.8 * pp(ar(3.4, 3.8, s)));
      el("pkAmpul").querySelector(".isin").setAttribute("opacity", Math.sin(t * 12) > 0 ? 1 : 0.5);
      return sars;
    }

    // ===================== ask_cagri =====================
    const C1 = R.cem, H = R.hasanabi, W = R.hanim;
    const acik = (rp >= ARAMA1[0] && rp <= ARAMA1[1] && !(rp === 35 && s > 0.4)) || (rp >= ARAMA2[0] && rp <= ARAMA2[1]);
    const gulme = rp === 43 || rp === 44;
    const kon = CEM_KONUSUR.has(rp) ? "C" : HASAN_KONUSUR.has(rp) ? "H" : "-";
    // ---- üst: koğuş ----
    const zU = kon === "C" ? 1.05 + 0.03 * Math.min(s, 2) / 2 : 1;
    el("pkKamU").setAttribute("transform", `translate(540 520) scale(${zU.toFixed(4)}) translate(-540 -520)`);
    if (C1) {
      const tit = gulme ? Math.sin(t * 22) * 2.5 : 0;
      yarim(C1, 540, 520 + (gulme ? Math.abs(Math.sin(t * 11)) * -6 : 0), 0.6, tit + Math.sin(t * 1.1) * 1);
      Object.entries(C1.esyaTurleri).forEach(([ad, g]) => g.setAttribute("opacity", ad === "telefon" ? 1 : 0));
    }
    el("pkTelIsik").setAttribute("opacity", (0.75 + 0.15 * Math.sin(t * 3)).toFixed(3));
    // üst ranzadaki er: uyur, horlar; ŞŞŞT anlarında doğrulur
    const sst = SST[rp] != null ? ar(SST[rp], SST[rp] + 0.25, s) * (1 - ar(sure - 0.3, sure, s)) : 0;
    el("pkUstEr").querySelector(".bas").setAttribute("transform", `translate(340 ${(214 - 34 * sst).toFixed(1)}) rotate(${(-10 * sst).toFixed(1)})`);
    goster("pkSst", sst, 0.8 + 0.2 * pp(Math.min(1, sst * 1.4)));
    el("pkZ").querySelectorAll(".z").forEach((z, i) => { const u = (t * 0.45 + i / 3) % 1;
      z.setAttribute("x", (390 + u * 80 + Math.sin(u * 6 + i) * 8).toFixed(1)); z.setAttribute("y", (190 - u * 130).toFixed(1)); z.setAttribute("opacity", (Math.sin(u * Math.PI) * 0.9 * (1 - sst)).toFixed(2)); });
    // arama süresi (hızlandırılmış: 5:00 rp 31'de dolar) ve kontör
    let sn = 0;
    if (rp >= 13 && rp <= 36) { const ham = Math.max(0, (t - 32.6) * 7.98); sn = ham < 300 ? ham : 300 + (t - 70.2); }
    if (rp >= 39) sn = Math.max(0, (t - 87.9) * 6);
    goster("pkSure", rp >= 13 && rp <= 50 && rp !== 37 && rp !== 38 ? (acik ? 1 : 0.55) : 0, 0.8);
    el("pkSure").querySelector(".t").textContent = `${String(Math.floor(sn / 60)).padStart(2, "0")}:${String(Math.floor(sn) % 60).padStart(2, "0")}`;
    el("pkSure").querySelector(".led").setAttribute("fill", acik ? (Math.sin(t * 6) > 0 ? "#2ecc71" : "#1a7a44") : "#e8302a");
    el("pkSure").querySelector("rect").setAttribute("stroke", sn >= 300 ? "#f2c744" : "#2ecc71");
    const kontor = rp > 31 || (rp === 31 && s > 0.9) ? 5 : 0;
    el("pkKontor").querySelector(".n").textContent = kontor;
    el("pkKontor").setAttribute("transform", `translate(920 175) scale(${(0.8 * (rp === 31 && s > 0.9 && s < 1.4 ? 1 + 0.25 * Math.sin((s - 0.9) / 0.5 * Math.PI) : 1)).toFixed(3)})`);
    goster("pkArti5", rp === 31 ? ar(0.9, 1.05, s) : 0, rp === 31 ? pp(ar(0.9, 1.3, s)) * (1 + 0.04 * Math.sin(t * 14)) : 1);
    if (rp === 31 && s > 0.9 && s < 1.1) sars = 5;
    // düşünce balonu (üst)
    const no = UST_BALON[rp] || 0;
    const bo = no ? ar(0.15, 0.4, s) * (1 - ar(Math.max(0.6, sure - 0.3), sure, s)) : 0;
    const bl = el("pkBalonU");
    bl.setAttribute("opacity", bo.toFixed(3));
    bl.setAttribute("transform", `translate(790 330) scale(${(0.72 * (no ? 0.6 + 0.4 * pp(ar(0.15, 0.55, s)) : 1)).toFixed(3)})`);
    for (let i = 1; i <= 5; i++) bl.querySelector(".b" + i).setAttribute("opacity", no === i ? 1 : 0);
    if (no === 2) bl.querySelector(".pk").setAttribute("transform", `rotate(${(Math.sin(t * 3) * 8).toFixed(1)}) scale(${(1 + 0.05 * Math.sin(t * 6)).toFixed(3)})`);
    if (no === 3) bl.querySelector(".kmy").setAttribute("transform", `translate(${L2(-320, 0, ar(0.2, 1.4, s)).toFixed(1)} ${(Math.abs(Math.sin(t * 12)) * -3).toFixed(1)})`);
    if (no === 5) {
      bl.querySelector(".b5 .kmy").setAttribute("transform", `translate(${L2(-200, 0, ar(0.2, 1.0, s)).toFixed(1)} 0)`);
      bl.querySelectorAll(".dp").forEach(p => { const i = +p.dataset.i, u = Math.max(0, Math.min(1, (s - 1.2 - i * 0.07) / 0.6));
        p.setAttribute("opacity", u > 0 ? 1 : 0);
        p.setAttribute("transform", `translate(${L2(-60, -20 + (i % 7) * 26, u).toFixed(1)} ${(L2(-10, 128 - Math.floor(i / 7) * 24, u) - Math.sin(u * Math.PI) * 80).toFixed(1)})`); });
    }
    // rehbere kaydetme (rp 36) ve ikinci aramada rehberden arama (rp 39)
    const rh = rp === 36 ? ar(0.1, 0.35, s) * (1 - ar(sure - 0.25, sure, s)) : rp === 39 ? ar(0.0, 0.25, s) * (1 - ar(1.1, 1.4, s)) : 0;
    goster("pkRehber", rh, 0.7 * (rp === 36 ? pp(ar(0.1, 0.5, s)) : 1));
    const rr = el("pkRehber");
    rr.querySelector(".kay").setAttribute("opacity", rp === 36 ? 1 : 0);
    rr.querySelector(".ad").textContent = rp === 36 ? (s < 0.4 ? "" : "PORTAKALCI".slice(0, Math.round(10 * ar(0.4, 1.2, s)))) : "PORTAKALCI";
    rr.querySelector("text").textContent = rp === 39 ? "ARANIYOR..." : "YENİ KİŞİ";
    // gülme (rp 43-44)
    const gh = gulme ? (rp === 43 ? ar(0.2, 0.5, s) : 1) : 0;
    el("pkHaha1").setAttribute("opacity", gh.toFixed(3));
    el("pkHaha1").querySelectorAll(".hh").forEach((h, i) => h.setAttribute("transform", `translate(0 ${(Math.sin(t * 9 + i * 2) * 8).toFixed(1)})`));
    // 500 kontör (rp 49)
    const p5 = rp === 49 ? ar(1.6, 1.9, s) * (1 - ar(sure - 0.3, sure, s)) : 0;
    el("pkPara500").setAttribute("opacity", p5.toFixed(3));
    el("pkPara500").querySelectorAll(".c").forEach(c => { const i = +c.dataset.i, u = ((s - 1.6) * 0.6 + rnd(i)) % 1;
      c.setAttribute("transform", `translate(${(60 + rnd(i + 3) * 960).toFixed(1)} ${(-60 + u * 1000).toFixed(1)}) rotate(${(u * 300 + i * 40).toFixed(0)})`); });

    // ---- alt: yatak odası ----
    const zA = kon === "H" ? 1.05 + 0.03 * Math.min(s, 2) / 2 : 1;
    el("pkKamA").setAttribute("transform", `translate(470 520) scale(${zA.toFixed(4)}) translate(-470 -520)`);
    // Hasan Abi: önce uyur; telefon çalınca (rp 12 sonu) uyanır, kulağa götürür; konuşurken yastıktan doğrulur
    const uyanik = rp >= 13 && rp <= 35 || rp >= 39;
    const dogrul = uyanik ? (rp === 13 ? ar(0, 0.6, s) : rp === 39 ? ar(0, 0.6, s) : 1) : 0;
    if (H) {
      const tit = gulme ? Math.sin(t * 20) * 2.5 : 0;
      yarim(H, L2(460, 470, dogrul), L2(590, 530, dogrul), 0.5, L2(-14, -6, dogrul) + tit);
      Object.entries(H.esyaTurleri).forEach(([ad, g]) => g.setAttribute("opacity", ad === "telefon" && uyanik ? 1 : 0));
      if (!uyanik) kolKoy(H.kolSol, 10, -10);
    }
    // hanım: uyur (uyku bandı); rp 22'de döner, rp 50'de kalkıp "geldiler mi?"
    const hk = rp === 50 ? ar(0.4, 1.0, s) : 0;
    if (W) {
      const don = rp === 22 ? Math.sin(ar(0.6, 2.2, s) * Math.PI) : 0;
      yarim(W, L2(790, 780, hk), L2(600, 520, hk), 0.5, L2(10 + 6 * don, 2, hk));
    }
    el("pkYorgan").setAttribute("d", `M300 ${(700 - 20 * dogrul).toFixed(1)} Q660 ${(640 + Math.sin(t * 1.6) * 6).toFixed(1)} 1020 ${(700 - 30 * hk).toFixed(1)} L1040 960 L280 960Z`);
    el("pkAbajur").setAttribute("opacity", uyanik || rp === 50 ? 0.28 : 0);
    // komodindeki telefon: rp 12 sonunda titrer; Hasan alınca yok olur
    const kt = el("pkKomTel"), calar = rp === 12 && s > 1.4;
    kt.setAttribute("opacity", uyanik ? 0 : 1);
    kt.querySelector(".tt").setAttribute("transform", calar ? `translate(${(Math.sin(t * 60) * 4).toFixed(1)} 0)` : "");
    kt.querySelector(".tit").setAttribute("opacity", calar && Math.sin(t * 14) > 0 ? 1 : 0);
    kt.querySelector(".ekr").setAttribute("fill", calar ? "#2ecc71" : "#3a3a4a");
    goster("pkBrr", calar ? ar(1.4, 1.6, s) : rp === 38 && s > 2.0 ? ar(2.0, 2.2, s) : 0, 0.9 + 0.1 * Math.sin(t * 30));
    el("pkZY").querySelectorAll(".z").forEach((z, i) => { const u = (t * 0.45 + i / 3) % 1, zz = !uyanik ? 1 : 0;
      z.setAttribute("x", (520 + u * 70 + Math.sin(u * 6 + i) * 8).toFixed(1)); z.setAttribute("y", (470 - u * 140).toFixed(1)); z.setAttribute("opacity", (Math.sin(u * Math.PI) * 0.9 * zz).toFixed(2)); });
    // HASAN (rp 34)
    const ho = rp === 34 ? ar(1.4, 1.7, s) * (1 - ar(sure - 0.25, sure, s)) : 0;
    goster("pkHasan", ho, rp === 34 ? pp(ar(1.4, 1.8, s)) : 1);
    el("pkHasan").querySelector(".ciz").setAttribute("opacity", rp === 34 && s > 0.6 ? 1 : 0);
    // mahalle balonu (rp 29)
    const ab = rp === 29 ? ar(0.15, 0.4, s) * (1 - ar(sure - 0.25, sure, s)) : 0;
    const bA = el("pkBalonA");
    bA.setAttribute("opacity", ab.toFixed(3));
    bA.setAttribute("transform", `translate(770 250) scale(${(0.7 * (rp === 29 ? 0.6 + 0.4 * pp(ar(0.15, 0.55, s)) : 1)).toFixed(3)})`);
    bA.querySelectorAll(".kom").forEach(k => { const i = +k.dataset.i; k.setAttribute("transform", `translate(0 ${(30 * (1 - ar(0.3 + i * 0.1, 0.6 + i * 0.1, s))).toFixed(1)})`); });
    // gülme (alt), ter (sinir), geldiler mi (rp 50)
    el("pkHaha2").setAttribute("opacity", gh.toFixed(3));
    el("pkHaha2").querySelectorAll(".hh").forEach((h, i) => h.setAttribute("transform", `translate(0 ${(Math.sin(t * 9 + i * 2 + 1) * 8).toFixed(1)})`));
    const sinir = [27, 29, 33, 41, 42, 45, 49].includes(rp);
    el("pkTerY").setAttribute("opacity", sinir ? 1 : 0);
    el("pkTerY").setAttribute("transform", `translate(${L2(530, 540, dogrul).toFixed(1)} ${(430 + ((t * 40) % 50)).toFixed(1)})`);
    const far = rp === 50 ? ar(0.0, 0.3, s) * (1 - ar(sure - 0.3, sure, s)) : 0;
    el("pkFar").setAttribute("opacity", far.toFixed(3));
    el("pkFar").querySelector(".kmy").setAttribute("transform", `translate(${L2(-60, 400, ar(0, sure, s)).toFixed(1)} 210)`);
    goster("pkVrr", rp === 50 ? ar(0.0, 0.3, s) * (1 - ar(1.6, 2.0, s)) : 0, 1 + 0.05 * Math.sin(t * 20));
    goster("pkGeldiler", rp === 50 ? ar(1.5, 1.7, s) : 0, rp === 50 ? pp(ar(1.5, 1.9, s)) : 1);
    if (rp === 33 && s > 0.4 && s < 0.7) sars = 5;
    if (rp === 41 && s > 0.9 && s < 1.2) sars = 4;

    // 1 HAFTA SONRA (rp 38 başı)
    const hf = rp === 38 ? ar(0, 0.2, s) * (1 - ar(1.9, 2.2, s)) : 0;
    el("pkHafta").setAttribute("opacity", hf.toFixed(3));
    el("pkHafta").querySelectorAll(".yp").forEach(p => { const i = +p.dataset.i, u = ar(0.3 + (2 - i) * 0.45, 0.6 + (2 - i) * 0.45, s);
      p.setAttribute("transform", i === 0 ? "" : `translate(0 ${(-u * 700).toFixed(1)}) rotate(${(-u * 30).toFixed(1)})`);
      p.setAttribute("opacity", i === 0 || u < 1 ? 1 : 0); });
    return sars;
  };
})();
