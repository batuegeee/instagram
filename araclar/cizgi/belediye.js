// "Ben onu demiyorum!": bölünmüş çağrı ekranı. Üstte belediye çözüm merkezi (ALO 153) — Mehmet, ŞİKAYET KAYDI formu;
// altta Subaşı mahallesi, sabah ezanı vakti cami önü: Hacı Amca ve sokak köpekleri. Anlattıkları altta canlanır
// (havlayan köpekler, korkan hacılar, Hayvan Hakları derneği, kulak küpeli kısırlaştırılmış köpekler, ısırma, ikindi saati).
// Replik numaraları (a.replik) bölümün senaryosuna göredir: bolumler/029-kopek.  sahne.html: belediyeKur / belediyeKare
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const el = id => document.getElementById(id);
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  const pp = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * 0.3 - (1 - u) * 0.5;
  const AYAK = 905, HX = 300, SC = 0.5;
  const KOPEKLER = [   // [id, x, renk, koyu, yön]
    ["blK2", 790, "#8a8e98", "#666a74", -1, -40, 0.66],   // arkadaki (önce çizilir)
    ["blK1", 590, "#b8844a", "#8a5e30", -1, 18, 0.8],
    ["blK3", 960, "#f2ede2", "#2a2a30", -1, 26, 0.78],
  ];

  // ---------------- alt panel: Subaşı, cami önü (panel yerel koordinatı 1080 x 954) ----------------
  function mahalle() {
    const ev = (x, w, h, d, c) => `<g ${C}><rect x="${x}" y="${600 - h}" width="${w}" height="${h}" fill="${d}"/><path d="M${x - 20} ${600 - h} L${x + w / 2} ${600 - h - 90} L${x + w + 20} ${600 - h}Z" fill="${c}"/>
      ${[0.22, 0.62].map(f => `<rect class="pen" x="${x + w * f}" y="${600 - h + 60}" width="${w * 0.2}" height="70" fill="#ffd56a"/>`).join("")}<rect x="${x + w * 0.4}" y="${600 - 130}" width="${w * 0.2}" height="130" fill="#3a2a20"/></g>`;
    return `<g ${C}>
      <rect x="-300" y="-300" width="1680" height="960" fill="url(#blGok)" stroke="none"/>
      <g fill="#fff" stroke="none">${Array.from({ length: 26 }, (_, i) => `<circle class="yld" data-i="${i}" cx="${(i * 173) % 1300 - 100}" cy="${30 + (i * 97) % 300}" r="${2 + (i % 3)}"/>`).join("")}</g>
      <g transform="translate(150 110)"><circle r="54" fill="#fff3c4" stroke="none"/><circle cx="24" cy="-12" r="50" fill="url(#blGok)" stroke="none"/></g>
      <!-- cami -->
      <g transform="translate(720 0)">
        <rect x="-300" y="300" width="600" height="300" fill="#e8e2f0"/>
        <path d="M-170 300 Q-170 120 0 100 Q170 120 170 300Z" fill="#d8d0e8"/><path d="M0 100 L0 60" stroke-width="6"/><path d="M-12 62 Q0 40 12 62 Q0 52 -12 62Z" fill="#f2c744"/>
        <path d="M-290 300 Q-290 230 -220 220 Q-150 230 -150 300Z M290 300 Q290 230 220 220 Q150 230 150 300Z" fill="#d8d0e8"/>
        ${[-1, 1].map(k => `<g transform="translate(${k * 340} 0)"><rect x="-26" y="40" width="52" height="560" fill="#ece6f4"/><path d="M-26 40 L0 -60 L26 40Z" fill="#a8a0c0"/>
          <rect x="-36" y="200" width="72" height="20" rx="6" fill="#d8d0e8"/><rect x="-36" y="380" width="72" height="20" rx="6" fill="#d8d0e8"/><rect class="pen" x="-10" y="120" width="20" height="50" rx="10" fill="#ffd56a"/></g>`).join("")}
        ${[-200, -120, -40, 40, 120, 200].map(x => `<path class="pen" d="M${x - 24} 520 L${x - 24} 440 Q${x} 404 ${x + 24} 440 L${x + 24} 520Z" fill="#ffd56a"/>`).join("")}
        <path d="M-50 600 L-50 500 Q0 450 50 500 L50 600Z" fill="#5a3a24"/></g>
      ${ev(-140, 230, 300, "#c8b49a", "#7a4a3a")}${ev(130, 180, 250, "#b8a8b8", "#5a4a6a")}
      <!-- sokak lambası ve tabela -->
      <g transform="translate(540 600)"><rect x="-8" y="-420" width="16" height="420" fill="#4a4e58"/><path d="M0 -420 Q0 -450 40 -450 L70 -450" fill="none" stroke="#4a4e58" stroke-width="12"/>
        <path d="M50 -458 L94 -458 L86 -430 L58 -430Z" fill="#ffe9a0"/><ellipse id="blLamba" cx="72" cy="-380" rx="110" ry="160" fill="#ffe9a0" opacity=".18" stroke="none"/>
        <g id="blTabela"><rect x="-110" y="-340" width="220" height="64" rx="10" fill="#1f5aa8"/><text x="0" y="-296" text-anchor="middle" ${F} font-size="34" fill="#fff" stroke="none">SUBAŞI MAH.</text></g></g>
      <!-- kaldırım, yol -->
      <rect x="-300" y="600" width="1680" height="40" fill="#8a8690"/>
      <rect x="-300" y="640" width="1680" height="400" fill="#a8a4ae"/>
      <g stroke="#94909a" stroke-width="5">${Array.from({ length: 18 }, (_, i) => `<line x1="${-300 + i * 100}" y1="640" x2="${-340 + i * 100}" y2="1000"/>`).join("")}${[720, 820].map(y => `<line x1="-300" y1="${y}" x2="1380" y2="${y}"/>`).join("")}</g></g>`;
  }
  function kopek(id, renk, koyu, yon) {
    return `<g id="${id}"><g class="ic" transform="scale(${yon} 1)" ${C} stroke-width="5">
      <g class="ayakta">
        <path class="kuyruk" d="M-92 -130 Q-140 -170 -130 -220" fill="none" stroke="${koyu}" stroke-width="16"/>
        ${[-70, -40, 46, 76].map((x, i) => `<rect class="ba" data-i="${i}" x="${x - 12}" y="-100" width="24" height="100" rx="10" fill="${i % 2 ? koyu : renk}"/>`).join("")}
        <ellipse cx="0" cy="-118" rx="104" ry="48" fill="${renk}"/><ellipse cx="-20" cy="-102" rx="50" ry="18" fill="${koyu}" opacity=".35" stroke="none"/>
        <g class="bas"><path d="M70 -140 Q96 -200 130 -190 L120 -130Z" fill="${renk}"/>
          <circle cx="126" cy="-186" r="44" fill="${renk}"/><path d="M96 -214 L86 -262 L126 -226Z" fill="${koyu}"/><rect class="kupe" x="88" y="-244" width="16" height="22" rx="4" fill="#f2c744" stroke-width="3"/>
          <ellipse cx="166" cy="-174" rx="34" ry="22" fill="${renk}"/><circle cx="196" cy="-180" r="10" fill="#1a1a22"/>
          <circle class="goz" cx="136" cy="-196" r="7" fill="#1a1a22" stroke="none"/><path class="gozK" d="M128 -196 Q136 -190 144 -196" fill="none" stroke-width="4" opacity="0"/>
          <path class="agz" d="M150 -160 Q172 -150 192 -162" fill="none" stroke-width="4"/>
          <path class="agzA" d="M148 -162 L196 -164 L186 -136 Q166 -128 150 -146Z" fill="#7a1a20" opacity="0"/></g></g>
      <g class="yatan" opacity="0">
        <path d="M-100 -30 Q-150 -20 -130 10" fill="none" stroke="${koyu}" stroke-width="16"/>
        <ellipse cx="0" cy="-40" rx="112" ry="40" fill="${renk}"/><ellipse cx="60" cy="-6" rx="50" ry="12" fill="${koyu}"/>
        <circle cx="122" cy="-40" r="40" fill="${renk}"/><path d="M96 -66 L82 -104 L120 -76Z" fill="${koyu}"/><rect class="kupe" x="84" y="-96" width="16" height="22" rx="4" fill="#f2c744" stroke-width="3"/>
        <ellipse cx="160" cy="-28" rx="32" ry="20" fill="${renk}"/><circle cx="188" cy="-32" r="9" fill="#1a1a22"/>
        <path d="M124 -46 Q134 -40 144 -46" fill="none" stroke-width="4"/></g></g>
      <text class="hav" x="${yon * 160}" y="-280" text-anchor="middle" ${F} font-size="54" fill="#fff" stroke="#2a1a10" stroke-width="8" paint-order="stroke" opacity="0">HAV!</text></g>`;
  }
  function balon() {
    const hoca = (x, y, s, sakal = "#f2f0ea") => `<g transform="translate(${x} ${y}) scale(${s})" ${C} stroke-width="4">
      <path d="M-60 130 Q-66 50 0 40 Q66 50 60 130Z" fill="#6a5440"/><circle cx="0" cy="0" r="42" fill="#e2a97c"/>
      <path d="M-34 -18 Q-30 -54 0 -54 Q30 -54 34 -18Z" fill="#fbfaf6"/><path d="M-38 10 Q-36 58 0 64 Q36 58 38 10 Q20 30 0 26 Q-20 30 -38 10Z" fill="${sakal}"/>
      <circle cx="-14" cy="-4" r="6" fill="#fff" stroke-width="3"/><circle cx="14" cy="-4" r="6" fill="#fff" stroke-width="3"/><circle cx="-14" cy="-4" r="2.5" fill="#000" stroke="none"/><circle cx="14" cy="-4" r="2.5" fill="#000" stroke="none"/>
      <ellipse cx="0" cy="24" rx="8" ry="10" fill="#7a1a20" stroke-width="3"/></g>`;
    return `<g id="blBalon" opacity="0" transform="translate(760 250)"><g class="ic">
      <circle cx="-260" cy="220" r="22" fill="#fff" stroke="#2a1a10" stroke-width="6"/><circle cx="-310" cy="290" r="13" fill="#fff" stroke="#2a1a10" stroke-width="6"/>
      <g fill="#fff" stroke="#2a1a10" stroke-width="8">${[[-180, -40, 90], [-100, -130, 100], [30, -150, 104], [150, -110, 96], [210, 10, 90], [140, 120, 96], [0, 150, 104], [-140, 110, 96]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
      <g fill="#fff">${[[-180, -40, 84], [-100, -130, 94], [30, -150, 98], [150, -110, 90], [210, 10, 84], [140, 120, 90], [0, 150, 98], [-140, 110, 90]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}<ellipse rx="240" ry="190"/></g>
      <clipPath id="blBalonK"><rect x="-230" y="-170" width="460" height="320" rx="50"/></clipPath>
      <g clip-path="url(#blBalonK)">
        <!-- 1: korkan hacılar -->
        <g class="b1"><rect x="-230" y="-170" width="460" height="320" fill="#2a3266"/><rect x="-230" y="90" width="460" height="60" fill="#8a8690"/>
          <g class="hc">${hoca(-130, 10, 0.9)}${hoca(0, -4, 0.95, "#d8d4c8")}${hoca(130, 10, 0.9)}</g>
          <g class="tit" fill="#9fd8f8" stroke="#2a1a10" stroke-width="3">${[-150, 0, 150].map(x => `<path d="M${x + 40} -60 Q${x + 30} -40 ${x + 40} -30 Q${x + 50} -40 ${x + 40} -60Z"/>`).join("")}</g>
          <text x="-150" y="-110" text-anchor="middle" ${F} font-size="46" fill="#fff" stroke="#2a1a10" stroke-width="7" paint-order="stroke" transform="rotate(-10 -150 -110)">HAV!</text>
          <text x="150" y="-110" text-anchor="middle" ${F} font-size="46" fill="#fff" stroke="#2a1a10" stroke-width="7" paint-order="stroke" transform="rotate(10 150 -110)">HAV!</text></g>
        <!-- 2: Hayvan Hakları derneği -->
        <g class="b2"><rect x="-230" y="-170" width="460" height="320" fill="#ffe9c0"/>
          ${[-120, 20, 150].map((x, i) => `<g class="pk" data-i="${i}" transform="translate(${x} 40)"><line x1="0" y1="0" x2="0" y2="-150" stroke="#7a4e2a" stroke-width="10"/>
            <rect x="-80" y="-210" width="160" height="90" rx="10" fill="#fff" stroke="#2a1a10" stroke-width="5"/>
            <path d="M0 -150 Q-26 -168 -18 -186 Q-8 -198 0 -184 Q8 -198 18 -186 Q26 -168 0 -150Z" fill="#e8302a" stroke="none"/>
            <text x="0" y="-128" text-anchor="middle" ${F} font-size="20" fill="#2a1a10">${["DOKUNMA!", "CAN DOSTUM", "HAK İSTİYORUZ"][i]}</text></g>`).join("")}
          <rect x="-230" y="94" width="460" height="56" fill="#1f8a6a"/><text x="0" y="132" text-anchor="middle" ${F} font-size="30" fill="#fff">HAYVAN HAKLARI DERNEĞİ</text></g>
        <!-- 3: belediye binası -->
        <g class="b3"><rect x="-230" y="-170" width="460" height="320" fill="#a8d8f0"/><rect x="-230" y="100" width="460" height="50" fill="#a8a4ae"/>
          <g stroke="#2a1a10" stroke-width="5"><rect x="-170" y="-60" width="340" height="170" fill="#f4ecd8"/><path d="M-190 -60 L0 -140 L190 -60Z" fill="#c0502a"/>
            ${[-130, -70, 70, 130].map(x => `<rect x="${x - 20}" y="-30" width="40" height="50" fill="#9ad0e8"/>`).join("")}<rect x="-30" y="30" width="60" height="80" fill="#6a4a30"/>
            <rect x="-120" y="-108" width="240" height="40" rx="6" fill="#1f5aa8"/></g>
          <text x="0" y="-80" text-anchor="middle" ${F} font-size="28" fill="#fff">BELEDİYE</text>
          <g class="soru"><text x="170" y="-110" text-anchor="middle" ${F} font-size="80" fill="#f2c744" stroke="#2a1a10" stroke-width="8" paint-order="stroke">?</text></g></g>
        <!-- 4: ikindi namazı saati -->
        <g class="b4"><rect x="-230" y="-170" width="460" height="320" fill="#ffd89a"/><circle cx="150" cy="-90" r="46" fill="#ffb040" stroke="#2a1a10" stroke-width="4"/>
          <g transform="translate(-80 0)" stroke="#2a1a10" stroke-width="6"><circle r="110" fill="#fff"/><circle r="96" fill="#fffaf0" stroke-width="3"/>
            ${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<line x1="${(Math.sin(a) * 80).toFixed(0)}" y1="${(-Math.cos(a) * 80).toFixed(0)}" x2="${(Math.sin(a) * 92).toFixed(0)}" y2="${(-Math.cos(a) * 92).toFixed(0)}" stroke-width="5"/>`; }).join("")}
            <line class="ak" x1="0" y1="0" x2="0" y2="-54" stroke-width="10"/><line class="yk" x1="0" y1="0" x2="0" y2="-80" stroke-width="6"/><circle r="9" fill="#2a1a10"/></g>
          <text x="110" y="40" text-anchor="middle" ${F} font-size="54" fill="#c0502a" stroke="#fff" stroke-width="8" paint-order="stroke">İKİNDİ</text>
          <text x="110" y="96" text-anchor="middle" ${F} font-size="34" fill="#2a1a10">namazından sonra</text></g>
      </g></g></g>`;
  }
  function altUI() {
    const yazi = (id, x, y, t, fs, renk, rot = 0) => `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><text x="0" y="0" text-anchor="middle" ${F} font-size="${fs}" fill="${renk}" stroke="#2a1a10" stroke-width="${Math.round(fs / 9)}" paint-order="stroke" transform="rotate(${rot})">${t}</text></g>`;
    return `<g id="blIsim" opacity="0" transform="translate(30 820)"><rect x="0" y="-60" width="560" height="110" rx="16" fill="#1e1a24" fill-opacity=".85" stroke="#f2c744" stroke-width="5"/>
        <text x="24" y="-8" ${F} font-size="46" fill="#fff">HACI AMCA</text><text x="24" y="34" ${F} font-size="30" fill="#f2c744">Subaşı Mahallesi · Cami cemaati</text></g>
      <g id="blVakit" opacity="0" transform="translate(800 80)"><rect x="-150" y="-44" width="300" height="88" rx="18" fill="#1e1a24" fill-opacity=".85" stroke="#9ab8f0" stroke-width="4"/>
        <text x="0" y="-6" text-anchor="middle" ${F} font-size="26" fill="#9ab8f0">SABAH NAMAZI</text><text x="0" y="30" text-anchor="middle" ${F} font-size="36" fill="#fff">06:42</text></g>
      <g id="blKisir" opacity="0" transform="translate(760 330)"><g transform="rotate(-8)"><rect x="-230" y="-52" width="460" height="104" rx="16" fill="none" stroke="#2a9a4a" stroke-width="12"/>
        <text x="0" y="22" text-anchor="middle" ${F} font-size="54" fill="#2a9a4a">KISIRLAŞTIRILDI ✓</text></g></g>
      ${yazi("blOfke", 300, 240, "?!", 110, "#e8302a")}${yazi("blSansur", 330, 230, "#!@%", 90, "#e8302a", -6)}
      ${yazi("blIsir", 560, 420, "ISIRIR!", 100, "#f2c744", -8)}${yazi("blSoru", 330, 230, "?", 120, "#f2c744", 8)}
      <g id="blTer" opacity="0"><path d="M0 -30 Q-18 0 0 14 Q18 0 0 -30Z" fill="#9fd8f8" stroke="#2a1a10" stroke-width="4"/></g>
      <g id="blZzz" opacity="0">${[0, 1, 2].map(i => `<text class="z" data-i="${i}" x="0" y="0" ${F} font-size="${40 + i * 14}" fill="#fff" stroke="#2a1a10" stroke-width="6" paint-order="stroke">Z</text>`).join("")}</g>`;
  }
  // üst panel: ŞİKAYET KAYDI formu ve ALO 153 tabelası (ekran koordinatı)
  function formSVG() {
    const satir = (i, ad) => `<text x="-265" y="${-44 + i * 62}" ${F} font-size="30" fill="#5a6a7a">${ad}</text>
      <rect x="-80" y="${-76 + i * 62}" width="365" height="46" rx="8" fill="#eef4f6" stroke="#9ab" stroke-width="3"/>
      <text class="d0" x="-66" y="${-42 + i * 62}" ${F} font-size="30" fill="#2a1a10"></text><path class="ciz" d="M-60 ${-54 + i * 62} L120 ${-54 + i * 62}" stroke="#d42a2a" stroke-width="7" opacity="0"/>
      <text class="d1" x="140" y="${-42 + i * 62}" ${F} font-size="30" fill="#d42a2a"></text>`;
    return `<g id="blForm" opacity="0" transform="translate(830 660)">
      <rect x="-290" y="-190" width="590" height="400" rx="24" fill="#fff" stroke="#2a1a10" stroke-width="7"/>
      <rect x="-290" y="-190" width="590" height="70" rx="24" fill="#1f8a8a"/><rect x="-290" y="-146" width="590" height="26" fill="#1f8a8a"/>
      <text x="5" y="-140" text-anchor="middle" ${F} font-size="36" fill="#fff">ŞİKAYET KAYDI</text>
      ${["ARAYAN", "MAHALLE", "KONU", "TALEP", "DURUM"].map((a, i) => `<g class="sat" data-i="${i}">${satir(i, a)}</g>`).join("")}
      <rect id="blImlec" x="0" y="0" width="5" height="34" fill="#2a1a10"/></g>`;
  }

  // ofis duvarı ve masası (ofis koordinatı; üst panel kamerasıyla birlikte ölçeklenir)
  function duvar() {
    return `<g ${C}>
      <g transform="translate(-20 360)"><rect x="-100" y="0" width="200" height="560" rx="10" fill="#1f8a8a"/><rect x="-100" y="0" width="200" height="30" fill="#16706e"/>
        <circle cx="0" cy="120" r="62" fill="#fff"/><path d="M-30 100 Q-30 80 -12 80 L-4 96 Q-14 106 -6 122 Q4 138 18 130 L30 140 Q20 160 0 154 Q-30 144 -30 100Z" fill="#1f8a8a" stroke-width="4"/>
        <text x="0" y="250" text-anchor="middle" ${F} font-size="54" fill="#fff" stroke="none">ALO</text><text x="0" y="316" text-anchor="middle" ${F} font-size="72" fill="#f2c744" stroke="none">153</text>
        <rect x="-80" y="350" width="160" height="4" fill="#fff" stroke="none"/><text x="0" y="400" text-anchor="middle" ${F} font-size="30" fill="#fff" stroke="none">ÇÖZÜM</text><text x="0" y="436" text-anchor="middle" ${F} font-size="30" fill="#fff" stroke="none">MERKEZİ</text>
        <text x="0" y="500" text-anchor="middle" ${F} font-size="24" fill="#d8f4f0" stroke="none">7/24 Yanınızdayız</text></g>
      <g transform="translate(1010 530) scale(.9)"><rect x="-110" y="-70" width="220" height="150" rx="14" fill="#1e2430"/><rect x="-96" y="-56" width="192" height="122" rx="8" fill="#0e141c" stroke="none"/>
        <text x="0" y="-22" text-anchor="middle" ${F} font-size="22" fill="#9ab8c8" stroke="none">BEKLEYEN ÇAĞRI</text>
        <text id="blSayac" x="0" y="48" text-anchor="middle" ${F} font-size="64" fill="#ff6a4a" stroke="none">12</text></g></g>`;
  }
  function isimlik() {
    return `<g transform="translate(540 1240)" ${C}><path d="M-150 30 L-130 -40 L130 -40 L150 30Z" fill="#2c3448"/><rect x="-118" y="-32" width="236" height="44" rx="6" fill="#f2c744" stroke-width="4"/>
      <text x="0" y="4" text-anchor="middle" ${F} font-size="38" fill="#1e2430" stroke="none">MEHMET</text></g>`;
  }
  window.belediyeKur = (ids, sahne) => {
    const arka = el("arkaBelediye");
    arka.style.display = sahne === "cagri_belediye" ? "" : "none";
    arka.innerHTML = "";
    if (sahne !== "cagri_belediye") return;
    const O = window.CAGRI_OFIS;
    arka.innerHTML = `<defs><linearGradient id="blGok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2454"/><stop offset=".55" stop-color="#4a4a86"/><stop offset=".85" stop-color="#c88a90"/><stop offset="1" stop-color="#f2b07a"/></linearGradient></defs>
      <clipPath id="blUstKes"><rect x="0" y="0" width="1080" height="954"/></clipPath>
      <clipPath id="blAltKes"><rect x="0" y="966" width="1080" height="954"/></clipPath>
      <g clip-path="url(#blUstKes)"><g id="blUst">${O.ofisArka()}${O.bolSaat()}${duvar()}${O.ofisSandalye()}<g id="blUstK"></g>${O.ofisOn()}${isimlik()}</g>${formSVG()}</g>
      <g clip-path="url(#blAltKes)"><g transform="translate(0 966)"><g id="blKam">${mahalle()}<g id="blKarH"></g>
        ${KOPEKLER.map(([id, x, r, k, y]) => kopek(id, r, k, y)).join("")}</g>${balon()}${altUI()}</g></g>
      <rect x="-10" y="952" width="1100" height="16" fill="#1e1a24"/>`;
    if (el("mehmetop")) el("blUstK").appendChild(el("mehmetop"));
    if (el("haci")) el("blKarH").appendChild(el("haci"));
  };

  function koy(r, id, x, ayak, sc, egim = 0) {
    const k = KARAKTERLER[id], boy = k.kalca + k.uyluk + k.baldir + 30;
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${(ayak - boy * sc).toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${sc})`);
    r.bacakKok.forEach(b => b && (b.style.display = ""));
    const ox = k.kalca > 700 ? 78 : 62;
    r.bacakKok[0].setAttribute("transform", `translate(${-ox} ${k.kalca})`); r.bacakKok[1].setAttribute("transform", `translate(${ox} ${k.kalca})`);
    return k;
  }
  function adim(r, k, faz, gen) {
    const a = Math.sin(faz) * gen;
    r.bacakSol.uyluk.setAttribute("transform", `rotate(${a.toFixed(1)})`); r.bacakSag.uyluk.setAttribute("transform", `rotate(${(-a).toFixed(1)})`);
    r.bacakSol.diz.setAttribute("transform", `translate(0 ${k.uyluk}) rotate(${(Math.max(0, -a) * 0.6).toFixed(1)})`); r.bacakSag.diz.setAttribute("transform", `translate(0 ${k.uyluk}) rotate(${(Math.max(0, a) * 0.6).toFixed(1)})`);
  }
  const goster = (id, o, sc = 1) => { const e = el(id); if (!e) return; e.setAttribute("opacity", Math.max(0, Math.min(1, o)).toFixed(3));
    const m = e.getAttribute("transform").match(/translate\([^)]*\)/)[0]; e.setAttribute("transform", `${m} scale(${sc.toFixed(3)})`); };
  function alan(i, d0, d1, ciz) {
    const g = document.querySelector(`#blForm .sat[data-i="${i}"]`);
    g.querySelector(".d0").textContent = d0; g.querySelector(".d1").textContent = d1 || "";
    const c = g.querySelector(".ciz"); c.setAttribute("opacity", ciz > 0 ? 1 : 0);
    c.setAttribute("d", `M-70 ${-54 + i * 62} L${(-70 + 200 * ciz).toFixed(1)} ${-54 + i * 62}`);
  }
  const yaz = (m, u) => m.slice(0, Math.round(m.length * Math.max(0, Math.min(1, u))));
  const ara = (rp, a, b) => rp >= a && rp <= b;

  window.belediyeKare = (a, xi) => {
    if (a.sahne !== "cagri_belediye") return 0;
    const e = a.efekt || {}, s = e.t ?? 0, ad = e.ad || "bl_h", t = a.t, R = KARE_REF, rh = a.replik || 0;
    const rp = rh <= 7 ? rh : rh === 8 ? 7 : rh - 1;   // senaryoda 7. replik ikiye bölündü (7: Subaşı, 8: sabah namazı)
    const M = R.mehmetop, H = R.haci;
    const kon = ad === "bl_m" ? "M" : ad === "bl_h" ? "H" : "-";
    let sars = 0;
    // ---- üst panel: ofis, Mehmet masada ----
    const zU = kon === "M" ? 1.08 + 0.04 * Math.min(s, 3) / 3 : 1;
    el("blUst").setAttribute("transform", `translate(540 520) scale(${(0.8 * zU).toFixed(4)}) translate(-540 -880)`);
    if (M) { M.g.setAttribute("transform", "translate(540 880) scale(.74)"); M.bacakKok.forEach(b => b && (b.style.display = "none")); }
    const sa = t * 0.05;
    el("ofSaatY") && el("ofSaatY").setAttribute("transform", `rotate(${(sa * 30) % 360} 960 120)`);
    el("ofSaatK") && el("ofSaatK").setAttribute("transform", `rotate(${(sa * 360) % 360} 960 120)`);
    el("ofBuhar") && el("ofBuhar").setAttribute("transform", `translate(0 ${-(t * 20) % 20})`);
    el("ofBitki") && el("ofBitki").setAttribute("transform", `rotate(${Math.sin(t * 0.8) * 2})`);
    el("bolSaatS") && el("bolSaatS").setAttribute("transform", `rotate(${(Math.floor(t) * 6 + 120) % 360})`);
    const uzgun = ara(rp, 22, 24);
    el("ofEkranUzgun") && el("ofEkranUzgun").setAttribute("opacity", uzgun ? 1 : 0);
    el("ofEkranNormal") && el("ofEkranNormal").setAttribute("opacity", uzgun ? 0 : 0.85);
    // ---- şikayet kaydı formu ----
    const fo = rp < 6 ? 0 : rp === 6 ? ar(0.2, 0.6, s) : rp >= 31 ? 1 - ar(1.6, 2.4, s) : 1;
    el("blForm").setAttribute("opacity", fo.toFixed(3));
    el("blForm").setAttribute("transform", `translate(810 660) scale(${(0.6 * (0.8 + 0.2 * fo)).toFixed(3)})`);
    alan(0, yaz("HACI AMCA", rp > 6 ? 1 : rp === 6 ? ar(0.5, 1.2, s) : 0), "", 0);
    alan(1, yaz("SUBAŞI", rp > 8 ? 1 : rp === 8 ? ar(0.2, 0.8, s) : 0), "", 0);
    alan(2, yaz("SOKAK KÖPEKLERİ", rp > 14 ? 1 : rp === 14 ? ar(0.1, 1.2, s) : rp === 13 ? ar(0.4, 1.5, s) * 0.5 : 0), "", 0);
    const kis = rp > 20 ? 1 : rp === 20 ? ar(3.2, 4.6, s) : 0, kisC = rp > 24 ? 1 : rp === 24 ? ar(1.6, 2.0, s) : 0;
    const tlp = rp > 17 ? 1 : rp === 17 ? ar(0.3, 1.2, s) : 0;
    alan(3, kis > 0 ? yaz("KISIRLAŞTIRMA ✓", kis) : yaz("TOPLANSIN!", tlp), kisC >= 1 ? "ISIRIYOR!" : "", kisC);
    alan(4, yaz("İKİNDİDEN SONRA GELECEK", rp > 30 ? 1 : rp === 30 ? ar(0.2, 1.4, s) : 0), "", 0);
    el("blImlec").setAttribute("opacity", fo > 0.5 && Math.sin(t * 8) > 0 ? 1 : 0);
    const sat = rp < 8 ? 0 : rp < 13 ? 1 : rp < 17 ? 2 : rp < 30 ? 3 : 4;
    el("blImlec").setAttribute("transform", `translate(-62 ${-76 + 6 + sat * 62})`);
    el("blSayac").textContent = String(12 + Math.floor(t / 7));

    // ---- alt panel: Hacı Amca ----
    let hx = HX, hEgim = Math.sin(t * 1.1) * 1.2, hAdim = 0, titre = 0;
    if (rp === 10) { titre = ar(0.6, 1.0, s); hx = HX - 40 * ar(0.8, 1.6, s); }
    if (rp === 24) { titre = 1; hx = HX - 30 * ar(1.0, 1.5, s); }
    if (rp === 31) { const u = ar(1.6, 3.6, s); hx = L2(HX, -260, u); hAdim = u > 0 && u < 1 ? 1 : 0; }
    if (rp === 17) hEgim += Math.sin(t * 14) * 2 * ar(0, 0.3, s);
    if (titre) { hx += Math.sin(t * 50) * 4 * titre; }
    if (H) {
      const k = koy(H, "haci", hx, AYAK, SC, hEgim);
      adim(H, k, hAdim ? t * 9 : 0, hAdim ? 18 : 0);
    }
    // köpekler: rp 1–8 ve 30–31 uyur (rp 31 sonunda Hacı'nın peşine takılır), rp 9+ uyanır, rp 10/17/24 havlar, rp 20–21 küpeli yatar
    const uyur = rp <= 8 || ara(rp, 21, 21) || rp === 30 || (rp === 31 && s < 1.6) || (rp === 9 && s < 0.6);
    const havla = rp === 10 || rp === 17 || (rp === 24 && s > 0.5) || (rp === 9 && s > 1.2 && s < 2.0);
    KOPEKLER.forEach(([id, x0, , , yon, dy, ks], i) => {
      const g = el(id); let x = x0, y = AYAK + dy, sc = ks;
      if (rp === 24 && id === "blK1") { const u = ar(1.0, 1.5, s); x = L2(x0, HX + 170, u); }
      if (rp === 31 && s > 1.6) { const u = ar(1.6 + i * 0.25, 3.8 + i * 0.25, s); x = L2(x0, -300 + i * 130, u); }
      const kos = (rp === 24 && id === "blK1" && s > 1.0 && s < 1.5) || (rp === 31 && s > 1.6);
      const zipla = havla ? Math.abs(Math.sin(t * 9 + i)) * 10 : kos ? Math.abs(Math.sin(t * 12 + i)) * 14 : 0;
      g.setAttribute("transform", `translate(${x.toFixed(1)} ${(y - zipla).toFixed(1)}) scale(${sc})`);
      g.querySelector(".ayakta").setAttribute("opacity", uyur ? 0 : 1);
      g.querySelector(".yatan").setAttribute("opacity", uyur ? 1 : 0);
      g.querySelector(".kuyruk").setAttribute("transform", `rotate(${(Math.sin(t * (havla ? 10 : 6) + i) * (havla ? 10 : 18)).toFixed(1)} -92 -130)`);
      g.querySelectorAll(".ba").forEach(b => { const j = +b.dataset.i; b.setAttribute("transform", kos ? `rotate(${(Math.sin(t * 14 + j * 1.6) * 24).toFixed(1)} ${b.getAttribute("x")} -100)` : ""); });
      const acik = havla && Math.sin(t * 10 + i * 2) > 0;
      g.querySelector(".agzA").setAttribute("opacity", acik || (rp === 24 && id === "blK1" && s > 1.4) ? 1 : 0);
      g.querySelector(".agz").setAttribute("opacity", acik ? 0 : 1);
      g.querySelector(".bas").setAttribute("transform", `rotate(${(acik ? -6 : Math.sin(t * 1.3 + i) * 3).toFixed(1)} 100 -160)`);
      const hv = g.querySelector(".hav"); hv.setAttribute("opacity", acik ? 1 : 0); hv.setAttribute("transform", `rotate(${(-8 + i * 8)} ${yon * 160} -280)`);
      const kp = ara(rp, 20, 21) ? (rp === 20 ? 0.5 + 0.5 * Math.abs(Math.sin(t * 6)) : 1) : 1;
      g.querySelectorAll(".kupe").forEach(c => c.setAttribute("fill", ara(rp, 20, 21) && kp > 0.75 ? "#fff36a" : "#f2c744"));
    });
    // kamera: konuşan Hacı'ysa hafifçe ona yaklaşır
    const zA = kon === "H" ? 1.03 + 0.03 * Math.min(s, 3) / 3 : 1;
    const cx = kon === "H" ? 470 : 540;
    el("blKam").setAttribute("transform", `translate(540 477) scale(${zA.toFixed(4)}) translate(${-cx} -477)`);
    document.querySelectorAll("#blKam .yld").forEach(y => y.setAttribute("opacity", (0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + +y.dataset.i))).toFixed(2)));
    el("blLamba").setAttribute("opacity", (0.16 + 0.04 * Math.sin(t * 7)).toFixed(3));
    // isim bandı, sabah namazı vakti, mahalle tabelası
    const isim = rp === 2 ? ar(0.3, 0.7, s) : ara(rp, 3, 4) ? 1 - (rp === 4 ? ar(0.6, 1.0, s) : 0) : 0;
    el("blIsim").setAttribute("opacity", isim.toFixed(3));
    el("blIsim").setAttribute("transform", `translate(${(30 - 600 * (1 - yum(Math.min(1, isim * 1.5)))).toFixed(1)} 820)`);
    goster("blVakit", rh === 8 ? ar(0.3, 0.7, s) : rp === 8 ? 1 - ar(0.8, 1.2, s) : 0, 1);
    el("blTabela").setAttribute("transform", rp === 7 ? `translate(0 0) scale(${(1 + 0.12 * Math.abs(Math.sin(t * 5)) * ar(0.3, 0.6, s)).toFixed(3)})` : "");
    // ter (korku)
    const ter = rp === 10 || rp === 24 ? 1 : 0;
    el("blTer").setAttribute("opacity", ter);
    el("blTer").setAttribute("transform", `translate(${(hx + 72).toFixed(1)} ${(250 + ((t * 40) % 50)).toFixed(1)})`);
    // düşünce balonu
    const no = ara(rp, 11, 12) ? 1 : rp === 19 ? 2 : ara(rp, 25, 26) ? 3 : rp === 29 ? 4 : 0;
    const bo = no ? (rp === 11 || rp === 19 || rp === 25 || rp === 29 ? ar(0.15, 0.45, s) : 1) * (rp === 12 || rp === 19 || rp === 26 || rp === 29 ? 1 - ar(Math.max(0.5, (e.sure || 3) - 0.4), (e.sure || 3), s) : 1) : 0;
    const bl = el("blBalon");
    bl.setAttribute("opacity", bo.toFixed(3));
    bl.setAttribute("transform", `translate(760 250) scale(${(0.8 * (no && (rp === 11 || rp === 19 || rp === 25 || rp === 29) ? 0.6 + 0.4 * pp(ar(0.15, 0.55, s)) : 1)).toFixed(3)})`);
    for (let i = 1; i <= 4; i++) bl.querySelector(".b" + i).setAttribute("opacity", no === i ? 1 : 0);
    if (no === 1) { bl.querySelector(".hc").setAttribute("transform", `translate(${(Math.sin(t * 40) * 3).toFixed(1)} 0)`); bl.querySelector(".tit").setAttribute("transform", `translate(0 ${((t * 30) % 30).toFixed(1)})`); }
    if (no === 2) bl.querySelectorAll(".pk").forEach(p => { const i = +p.dataset.i; p.setAttribute("transform", `translate(${[-120, 20, 150][i]} ${(40 - Math.abs(Math.sin(t * 5 + i * 1.3)) * 18).toFixed(1)})`); });
    if (no === 3) bl.querySelector(".soru").setAttribute("transform", `translate(0 ${(Math.sin(t * 4) * 6).toFixed(1)})`);
    if (no === 4) { const u = ar(0.3, 2.0, s); bl.querySelector(".yk").setAttribute("transform", `rotate(${(u * 360 * 3 + 180).toFixed(1)})`); bl.querySelector(".ak").setAttribute("transform", `rotate(${(L2(60, 105, u)).toFixed(1)})`); }
    // kısırlaştırıldı damgası
    goster("blKisir", rp === 20 ? ar(3.6, 3.9, s) : rp === 21 ? 1 - ar(1.0, 1.4, s) : 0, rp === 20 ? 0.7 + 0.3 * pp(ar(3.6, 4.0, s)) : 1);
    if (rp === 20 && s > 3.6 && s < 3.8) sars = 6 * (1 - (s - 3.6) / 0.2);
    // öfke, sansür, ısırma, soru
    goster("blOfke", rp === 17 ? ar(0.2, 0.4, s) : rp === 22 ? ar(1.2, 1.4, s) : 0, 1 + 0.08 * Math.sin(t * 14));
    goster("blSansur", rp === 23 ? ar(0.9, 1.1, s) * (1 - ar(2.2, 2.5, s)) : 0, 1 + 0.06 * Math.sin(t * 16));
    goster("blIsir", rp === 24 ? ar(1.5, 1.65, s) : 0, pp(ar(1.5, 1.8, s)));
    if (rp === 24 && s > 1.5 && s < 1.75) sars = Math.max(sars, 10 * (1 - (s - 1.5) / 0.25));
    goster("blSoru", rp === 16 || rp === 26 ? ar(0.4, 0.6, s) : 0, 1 + 0.05 * Math.sin(t * 5));
    // köpekler uyurken Zzz
    const zz = (rp <= 8 || rp === 21 || rp === 30) ? 1 : 0;
    el("blZzz").setAttribute("opacity", zz);
    el("blZzz").querySelectorAll(".z").forEach(z => { const i = +z.dataset.i, u = (t * 0.7 + i / 3) % 1;
      z.setAttribute("transform", `translate(${(820 + u * 80 + i * 12).toFixed(1)} ${(800 - u * 160).toFixed(1)})`); z.setAttribute("opacity", (1 - u).toFixed(3)); });
    return sars;
  };
})();
