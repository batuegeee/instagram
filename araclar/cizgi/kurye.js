// "Kurye ile Arap müşteri": gece sokağında kurye (motor, teslimat çantası, kedi), müşterinin evi ve balkonu.
// Tek dünya çizilir; her plan bu dünyayı <use> ile bir ya da iki panelde farklı kameralardan gösterir
// (yakın plan, bölünmüş ekran, geniş plan, yavaş yaklaşan sinematik kamera).
// sahne.html: kur() → kuryeKur(ids, sahne), kare() → kuryeKare(a, xi)
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const rnd = i => ((i * 9301 + 49297) % 233280) / 233280;
  const el = id => document.getElementById(id);
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  const ZEMIN = 1460, S = 0.55, AYAK_Y = ZEMIN - 1240 * S;
  const KX = 900;                     // kurye sokakta
  const EVX = 4300, BALX = 6300;      // müşteri: ev içi ve balkon
  const BAL_Y = 1180;                 // balkon zemini (karakter korkuluğun arkasında)

  // ---------------- dünya ----------------
  function bina(x, w, h, renk, i0) {
    const pen = [];
    for (let r = 0; r < Math.floor((h - 120) / 150); r++) for (let c = 0; c < Math.floor((w - 40) / 110); c++) {
      const yan = rnd(i0 + r * 7 + c * 13) > 0.38;
      pen.push(`<rect x="${x + 34 + c * 110}" y="${ZEMIN - h + 70 + r * 150}" width="62" height="86" fill="${yan ? "#f6c84a" : "#2a3354"}"/>`);
    }
    return `<rect x="${x}" y="${ZEMIN - h}" width="${w}" height="${h}" fill="${renk}"/><rect x="${x - 12}" y="${ZEMIN - h - 20}" width="${w + 24}" height="26" fill="#3a3448"/>${pen.join("")}`;
  }
  function gok(x0, x1) {
    return `<rect x="${x0}" y="-2000" width="${x1 - x0}" height="${ZEMIN + 2000}" fill="#1c2346" stroke="none"/>
      <g fill="#fff" stroke="none">${Array.from({ length: 40 }, (_, i) => `<circle cx="${x0 + rnd(i + x0) * (x1 - x0)}" cy="${-200 + rnd(i * 3 + 5) * 700}" r="${2 + rnd(i) * 3}" opacity="${0.5 + rnd(i * 7) * 0.5}"/>`).join("")}</g>`;
  }
  function motor(x) {   // teslimat motoru (kendi tasarımımız: turkuaz gövde, turuncu kutu)
    return `<g id="kyMotor" transform="translate(${x} ${ZEMIN})"><g class="mg" ${C}>
      <circle cx="-190" cy="-70" r="70" fill="#2a2a30"/><circle cx="-190" cy="-70" r="30" fill="#9aa2ae"/>
      <circle cx="190" cy="-70" r="70" fill="#2a2a30"/><circle cx="190" cy="-70" r="30" fill="#9aa2ae"/>
      <path d="M-260 -120 Q-240 -230 -120 -230 L60 -230 Q120 -230 150 -170 L240 -120 Q250 -90 220 -90 L-240 -90 Q-270 -96 -260 -120Z" fill="#2bb3a3"/>
      <path d="M120 -200 L200 -400 L250 -400" fill="none" stroke-width="14"/><rect x="230" y="-420" width="60" height="26" rx="10" fill="#2a2a30"/>
      <path d="M-170 -240 L-30 -240 Q-20 -270 -60 -276 L-150 -276 Q-190 -270 -170 -240Z" fill="#2a2a30"/>
      <rect x="-300" y="-500" width="230" height="220" rx="18" fill="#f0662a"/><rect x="-300" y="-500" width="230" height="40" rx="14" fill="#d44e18"/>
      <path d="M-200 -430 L-230 -360 L-195 -360 L-215 -300 L-150 -385 L-185 -385 L-165 -430Z" fill="#fff4c8" stroke-width="4"/>
      <circle cx="250" cy="-160" r="18" fill="#fff6c0"/></g></g>`;
  }
  function kedi() {
    return `<g id="kyKedi" transform="translate(1500 ${ZEMIN})"><g class="kk" ${C} stroke-width="5">
      <path class="kkuyruk" d="M60 -60 Q130 -80 120 -170" fill="none" stroke="#2a1a10" stroke-width="20"/><path class="kkuyruk2" d="M60 -60 Q130 -80 120 -170" fill="none" stroke="#e89a3c" stroke-width="12"/>
      <ellipse cx="0" cy="-60" rx="80" ry="50" fill="#e89a3c"/><path d="M-40 -100 L-30 -70 M0 -108 L4 -70 M36 -100 L30 -72" stroke="#b8661c" stroke-width="7"/>
      <path class="kbacak" d="M-50 -20 L-54 0 M-20 -20 L-18 0 M30 -20 L28 0 M56 -20 L60 0" stroke-width="16"/>
      <g class="kkafa"><circle cx="-80" cy="-110" r="46" fill="#e89a3c"/>
        <path d="M-118 -136 L-114 -184 L-88 -150Z M-72 -152 L-46 -186 L-46 -136Z" fill="#e89a3c"/>
        <ellipse cx="-98" cy="-114" rx="9" ry="12" fill="#2a1a10" stroke="none"/><ellipse cx="-62" cy="-114" rx="9" ry="12" fill="#2a1a10" stroke="none"/>
        <path d="M-86 -96 L-80 -90 L-74 -96" fill="none" stroke-width="4"/><path d="M-130 -96 L-160 -100 M-130 -88 L-158 -82 M-30 -96 L-2 -100 M-30 -88 L-4 -82" stroke-width="3"/></g></g></g>`;
  }
  function sokak() {
    return `${gok(-1200, 2700)}
      <circle cx="1700" cy="80" r="80" fill="#fff4c8" stroke="none"/><circle cx="1670" cy="60" r="72" fill="#1c2346" stroke="none"/>
      <g stroke="#2a1a10" stroke-width="6">${bina(-1100, 560, 1300, "#7a6a8a", 1)}${bina(-520, 520, 1100, "#8a5a54", 9)}${bina(20, 600, 1380, "#5f6f8a", 17)}${bina(640, 520, 1160, "#9a7a5a", 23)}${bina(1180, 640, 1320, "#6a5a7a", 31)}${bina(1840, 560, 1060, "#7a8a6a", 41)}</g>
      <!-- apartman kapısı -->
      <g ${C}><rect x="760" y="${ZEMIN - 330}" width="220" height="330" fill="#5a3a2a"/><rect x="790" y="${ZEMIN - 300}" width="70" height="120" fill="#f6c84a"/><rect x="880" y="${ZEMIN - 300}" width="70" height="120" fill="#f6c84a"/>
        <circle cx="955" cy="${ZEMIN - 160}" r="9" fill="#e8c45a"/><rect x="740" y="${ZEMIN - 350}" width="260" height="26" fill="#3a3448"/>
        <rect x="820" y="${ZEMIN - 420}" width="100" height="56" rx="8" fill="#2a5a9a"/><text x="870" y="${ZEMIN - 380}" text-anchor="middle" ${F} font-size="34" fill="#fff" stroke="none">12</text></g>
      <!-- kaldırım, yol -->
      <rect x="-1200" y="${ZEMIN}" width="3900" height="140" fill="#8a8a96" stroke="#2a1a10" stroke-width="6"/>
      <g stroke="#6e6e7a" stroke-width="5">${Array.from({ length: 26 }, (_, i) => `<line x1="${-1200 + i * 160}" y1="${ZEMIN}" x2="${-1200 + i * 160}" y2="${ZEMIN + 140}"/>`).join("")}</g>
      <rect x="-1200" y="${ZEMIN + 140}" width="3900" height="2000" fill="#3a3a46"/>
      <g fill="#e8e0b0">${Array.from({ length: 14 }, (_, i) => `<rect x="${-1100 + i * 300}" y="${ZEMIN + 330}" width="160" height="22" rx="8"/>`).join("")}</g>
      <!-- sokak lambası ve ışık konisi -->
      <g ${C}><path d="M300 ${ZEMIN} L300 600 Q300 540 360 540 L440 540" fill="none" stroke-width="18"/><path d="M400 520 L480 520 L470 570 L410 570Z" fill="#3a3448"/></g>
      <path d="M410 570 L470 570 L700 ${ZEMIN + 60} L180 ${ZEMIN + 60}Z" fill="#ffe9a0" opacity=".14" stroke="none"/>
      <circle cx="440" cy="575" r="22" fill="#fff6c0" stroke="none"/>
      <!-- çalı ve teslimat çantası -->
      <g ${C}><circle cx="1960" cy="${ZEMIN - 50}" r="70" fill="#4a7a3a"/><circle cx="2060" cy="${ZEMIN - 70}" r="80" fill="#5a8a44"/><circle cx="2160" cy="${ZEMIN - 40}" r="60" fill="#4a7a3a"/></g>
      <g id="kyCanta" transform="translate(560 ${ZEMIN})" ${C}><path d="M-70 0 L-80 -170 L80 -170 L70 0Z" fill="#f0662a"/><path d="M-40 -170 Q-40 -230 0 -230 Q40 -230 40 -170" fill="none" stroke-width="12"/>
        <rect x="-78" y="-110" width="156" height="34" fill="#2bb3a3"/></g>
      ${motor(1320)}${kedi()}`;
  }
  function evIci() {   // müşterinin evi: sıcak duvar, kapı, saksı, çerçeve
    const x0 = EVX - 900;
    return `<rect x="${x0}" y="-2000" width="1800" height="${ZEMIN + 2000}" fill="#e7cfa0" stroke="none"/>
      <g fill="#dcc08e" stroke="none">${Array.from({ length: 12 }, (_, i) => `<rect x="${x0 + i * 160}" y="-2000" width="60" height="${ZEMIN + 2000}"/>`).join("")}</g>
      <rect x="${x0}" y="${ZEMIN - 60}" width="1800" height="60" fill="#a0784a" stroke="#2a1a10" stroke-width="6"/>
      <rect x="${x0}" y="${ZEMIN}" width="1800" height="2000" fill="#c98a6a" stroke="#2a1a10" stroke-width="6"/>
      <g stroke="#a86a4e" stroke-width="5">${Array.from({ length: 12 }, (_, i) => `<line x1="${x0 + i * 160}" y1="${ZEMIN}" x2="${x0 + i * 160 - 80}" y2="${ZEMIN + 600}"/>`).join("")}</g>
      <g ${C}><rect x="${EVX + 220}" y="${ZEMIN - 760}" width="320" height="760" fill="#b8643a"/><rect x="${EVX + 250}" y="${ZEMIN - 730}" width="260" height="300" fill="#a8562e"/><rect x="${EVX + 250}" y="${ZEMIN - 390}" width="260" height="340" fill="#a8562e"/>
        <rect x="${EVX + 470}" y="${ZEMIN - 420}" width="40" height="16" rx="6" fill="#e8c45a"/></g>
      <g ${C}><path d="M${EVX - 520} ${ZEMIN} L${EVX - 540} ${ZEMIN - 170} L${EVX - 360} ${ZEMIN - 170} L${EVX - 380} ${ZEMIN}Z" fill="#c8643a"/>
        ${[-60, -30, 0, 30, 60].map((a, i) => `<path d="M${EVX - 450} ${ZEMIN - 170} Q${EVX - 450 + a * 3} ${ZEMIN - 400} ${EVX - 450 + a * 4.5} ${ZEMIN - 470 + Math.abs(a) * 2}" fill="none" stroke="#3e7a3a" stroke-width="22"/>`).join("")}</g>
      <g ${C}><rect x="${EVX - 300}" y="${ZEMIN - 1000}" width="260" height="190" fill="#f4ecd8"/><rect x="${EVX - 280}" y="${ZEMIN - 980}" width="220" height="150" fill="#7cc8f4"/>
        <path d="M${EVX - 280} ${ZEMIN - 830} L${EVX - 200} ${ZEMIN - 920} L${EVX - 140} ${ZEMIN - 860} L${EVX - 100} ${ZEMIN - 900} L${EVX - 60} ${ZEMIN - 830}Z" fill="#e8c45a"/></g>`;
  }
  function balkon() {   // müşterinin balkonu: arkada gece şehri ve tren yolu, önde korkuluk
    const x0 = BALX - 1100;
    return `${gok(x0, x0 + 2200)}
      <g stroke="#2a1a10" stroke-width="6">${bina(x0 - 100, 500, 900, "#4a4a6a", 51)}${bina(x0 + 420, 560, 1040, "#5a4a5a", 57)}${bina(x0 + 1600, 600, 960, "#4a5a6a", 63)}</g>
      <!-- tren yolu köprüsü (uzakta) -->
      <g ${C}><rect x="${x0}" y="350" width="2200" height="40" fill="#5a5a6a"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${x0 + 60 + i * 230}" y="390" width="34" height="400" fill="#5a5a6a"/>`).join("")}</g>
      <g id="kyTren" transform="translate(${x0 - 1400} 0)"><g transform="translate(0 -330)">${tren()}</g></g>
      <!-- müşterinin cephesi: balkon kapısı -->
      <rect x="${BALX - 700}" y="420" width="1400" height="${BAL_Y - 420}" fill="#d8b08a" stroke="#2a1a10" stroke-width="6"/>
      <g ${C}><rect x="${BALX - 170}" y="560" width="340" height="${BAL_Y - 560}" fill="#3a2c4a"/><rect x="${BALX - 140}" y="590" width="130" height="300" fill="#f6c84a"/><rect x="${BALX + 10}" y="590" width="130" height="300" fill="#f6c84a"/>
        <path d="M${BALX - 240} 560 Q${BALX - 200} 760 ${BALX - 230} ${BAL_Y} L${BALX - 170} ${BAL_Y} L${BALX - 170} 560Z" fill="#9a4a5a"/></g>
      <rect x="${BALX - 760}" y="${BAL_Y}" width="1520" height="60" fill="#b8b0a8" stroke="#2a1a10" stroke-width="6"/>
      <rect x="${BALX - 700}" y="${BAL_Y + 60}" width="1400" height="1400" fill="#c8a07a" stroke="#2a1a10" stroke-width="6"/>
      <g fill="#2a3354" stroke="#2a1a10" stroke-width="6">${[-500, -150, 200].map(dx => `<rect x="${BALX + dx}" y="${BAL_Y + 220}" width="240" height="260"/>`).join("")}</g>
      <g ${C}><circle cx="${BALX + 520}" cy="${BAL_Y - 70}" r="60" fill="#4a7a3a"/><path d="M${BALX + 470} ${BAL_Y} L${BALX + 480} ${BAL_Y - 60} L${BALX + 560} ${BAL_Y - 60} L${BALX + 570} ${BAL_Y}Z" fill="#c8643a"/></g>`;
  }
  function balkonOn() {   // korkuluk (karakterin önünde: bacaklar arkada kalır)
    return `<g ${C}><rect x="${BALX - 760}" y="${BAL_Y - 330}" width="1520" height="30" rx="10" fill="#4a4a56"/>
      ${Array.from({ length: 20 }, (_, i) => `<rect x="${BALX - 740 + i * 76}" y="${BAL_Y - 300}" width="16" height="300" fill="#4a4a56"/>`).join("")}
      <rect x="${BALX - 760}" y="${BAL_Y - 60}" width="1520" height="20" fill="#4a4a56"/></g>`;
  }
  function tren() {
    const vagon = (x, ilk) => `<g ${C}><rect x="${x}" y="530" width="380" height="150" rx="${ilk ? 50 : 16}" fill="${ilk ? "#d84a3a" : "#e8c45a"}"/>
      ${[0, 1, 2].map(i => `<rect x="${x + 40 + i * 110}" y="560" width="80" height="60" rx="8" fill="#ffe9a0"/>`).join("")}
      <circle cx="${x + 80}" cy="680" r="26" fill="#2a2a30"/><circle cx="${x + 300}" cy="680" r="26" fill="#2a2a30"/></g>`;
    return vagon(1200, true) + vagon(800) + vagon(400) + vagon(0) +
      `<g ${C}><rect x="1480" y="470" width="50" height="60" fill="#3a3448"/></g>
      <g class="trDuman" fill="#e8e8f0" stroke="none"><circle cx="1505" cy="430" r="26"/><circle cx="1470" cy="390" r="34"/><circle cx="1420" cy="350" r="42"/></g>`;
  }
  // ---------------- arayüz şakaları (ekran koordinatı) ----------------
  const yazi = (id, x, y, metin, boy, renk, aci) => `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><g class="yz"><text x="0" y="0" text-anchor="middle" transform="rotate(${aci})"
      ${F} font-size="${boy}" fill="${renk}" stroke="#2a1a10" stroke-width="12" paint-order="stroke">${metin}</text></g></g>`;
  function sabirSVG() {   // kurye plan(lar)ında sol üstte: SABIR pili azalır
    return `<g id="kySabir" opacity="0" transform="translate(70 560)">
      <rect x="0" y="0" width="300" height="92" rx="20" fill="#1c2346" stroke="#fff" stroke-width="6" opacity=".92"/>
      <text x="22" y="40" ${F} font-size="30" fill="#fff">SABIR</text>
      <rect x="22" y="50" width="240" height="28" rx="10" fill="#3a3a46" stroke="#fff" stroke-width="4"/><rect x="264" y="56" width="12" height="16" rx="4" fill="#fff"/>
      <rect id="kySabirBar" x="26" y="54" width="232" height="20" rx="7" fill="#4ad46a"/>
      <text id="kySabirYuzde" x="276" y="40" text-anchor="end" ${F} font-size="30" fill="#fff">%100</text></g>`;
  }
  function telefonSVG() {   // harita / internet yok ekranı (ekran ortasında büyük telefon)
    return `<g id="kyTel" opacity="0" transform="translate(540 980)"><g class="tl">
      <rect x="-230" y="-400" width="460" height="800" rx="60" fill="#1a1a22" stroke="#2a1a10" stroke-width="10"/>
      <rect x="-200" y="-350" width="400" height="690" rx="20" fill="#eef3e6"/>
      <g id="kyHarita">
        <g stroke="#cfd8c4" stroke-width="40" fill="none"><path d="M-200 -200 L200 -120 M-200 60 L200 120 M-80 -350 L-40 340 M110 -350 L90 340"/></g>
        <rect x="-180" y="-60" width="100" height="90" rx="10" fill="#bfe3a8"/><rect x="120" y="160" width="70" height="120" rx="10" fill="#bfe3a8"/><rect x="-160" y="180" width="130" height="80" rx="10" fill="#a8d0f0"/>
        <g id="kyPin"><path d="M0 0 Q-60 -70 -60 -110 Q-60 -170 0 -170 Q60 -170 60 -110 Q60 -70 0 0Z" fill="#e8463a" stroke="#2a1a10" stroke-width="6"/><circle cx="0" cy="-112" r="22" fill="#fff"/></g>
        <g id="kyBurada" transform="translate(0 -230)"><rect x="-150" y="-46" width="300" height="64" rx="18" fill="#2a5a9a"/><text x="0" y="0" text-anchor="middle" ${F} font-size="38" fill="#fff">BURADAYIM!</text></g>
      </g>
      <g id="kyNet" opacity="0">
        <rect x="-200" y="-350" width="400" height="690" rx="20" fill="#f4f4f6"/>
        <g transform="translate(0 -80)" fill="none" stroke="#9a9aa8" stroke-width="22" stroke-linecap="round">
          <path d="M-120 -40 Q0 -140 120 -40"/><path d="M-80 0 Q0 -66 80 0"/><path d="M-40 40 Q0 10 40 40"/></g>
        <circle cx="0" cy="-10" r="16" fill="#9a9aa8"/>
        <path d="M-120 -200 L120 40 M120 -200 L-120 40" stroke="#e8463a" stroke-width="26" stroke-linecap="round"/>
        <text x="0" y="150" text-anchor="middle" ${F} font-size="46" fill="#e8463a">İNTERNET</text><text x="0" y="205" text-anchor="middle" ${F} font-size="46" fill="#e8463a">YOK!</text>
      </g></g></g>`;
  }
  function tabelaSVG() {   // Çilek Mahallesi tabelası ve çilek
    return `<g id="kyTabela" opacity="0" transform="translate(540 720)"><g class="tb">
      <rect x="-300" y="-80" width="600" height="160" rx="16" fill="#2a5a9a" stroke="#fff" stroke-width="10"/>
      <text x="40" y="-6" text-anchor="middle" ${F} font-size="60" fill="#fff">ÇİLEK</text><text x="40" y="54" text-anchor="middle" ${F} font-size="40" fill="#fff">MAHALLESİ</text>
      <g transform="translate(-200 0) scale(1.1)"><path d="M0 -50 Q50 -50 50 0 Q40 50 0 66 Q-40 50 -50 0 Q-50 -50 0 -50Z" fill="#e8463a" stroke="#2a1a10" stroke-width="5"/>
        <path d="M-30 -50 L0 -70 L30 -50 L10 -40 L0 -60 L-10 -40Z" fill="#4a9a3a" stroke="#2a1a10" stroke-width="4"/>
        <g fill="#ffe9a0">${[[-20, -10], [16, -16], [0, 14], [-22, 26], [22, 22]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="6"/>`).join("")}</g></g></g></g>`;
  }
  function soruSVG() {
    return `<g id="kySoru" opacity="0">${[[230, 560, -14, 130], [860, 520, 12, 160], [720, 380, -6, 100]].map(([x, y, a, b], i) =>
      `<g class="sq" transform="translate(${x} ${y})"><text x="0" y="0" text-anchor="middle" ${F} font-size="${b}" fill="#f2c744" stroke="#2a1a10" stroke-width="12" paint-order="stroke" transform="rotate(${a})">?</text></g>`).join("")}</g>`;
  }

  window.kuryeKur = (ids, sahne) => {
    const arka = el("arkaKurye");
    arka.style.display = sahne === "kurye" ? "" : "none";
    arka.innerHTML = "";
    if (sahne !== "kurye") return;
    arka.innerHTML = `<defs><g id="kyDunya">${sokak()}${evIci()}${balkon()}<g id="kyKar"></g>${balkonOn()}<g id="kyKarOn"></g></g></defs>
      <rect x="-200" y="-200" width="1480" height="2320" fill="#0e1024"/>
      ${[0, 1].map(i => `<clipPath id="kyK${i}"><rect id="kyKR${i}" x="0" y="0" width="0" height="0"/></clipPath>
        <g clip-path="url(#kyK${i})"><use id="kyU${i}" href="#kyDunya"/></g>`).join("")}
      <rect id="kyCizgi" x="0" y="954" width="1080" height="12" fill="#0e1024" opacity="0"/>
      <g id="kyUI">${sabirSVG()}${soruSVG()}${tabelaSVG()}${telefonSVG()}
        ${yazi("kyVin1", 300, 760, "VIN!", 120, "#f2c744", -12)}${yazi("kyVin2", 780, 640, "VIN VIN!", 110, "#2bb3a3", 10)}
        ${yazi("kyTrrt", 540, 560, "TRRRRT!", 130, "#e8463a", -6)}${yazi("kyNe", 800, 330, "NE?!", 150, "#f2c744", 8)}
        ${yazi("kyKim", 540, 620, "G****!", 130, "#f0662a", -8)}</g>`;
    for (const id of ["kurye", "arap"]) if (el(id)) el("kyKar").appendChild(el(id));
  };

  function panelKoy(i, p) {
    const r = el("kyKR" + i), u = el("kyU" + i);
    if (!p) { r.setAttribute("width", 0); r.setAttribute("height", 0); return; }
    const [x, y, w, h] = p.r, [cx, cy, z] = p.k;
    r.setAttribute("x", x); r.setAttribute("y", y); r.setAttribute("width", w); r.setAttribute("height", h);
    u.setAttribute("transform", `translate(${(x + w / 2).toFixed(1)} ${(y + h / 2).toFixed(1)}) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`);
  }
  const TAM = [0, 0, 1080, 1920], UST = [0, 0, 1080, 954], ALT = [0, 966, 1080, 954];
  const katman = (r, on) => { const k = el(on ? "kyKarOn" : "kyKar"); if (r.g.parentNode !== k) k.appendChild(r.g); };
  function ayakta(r, x, y = AYAK_Y, egim = 0) {
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${S})`);
    r.bacakKok.forEach(b => b && (b.style.display = ""));
    r.bacakKok[0].setAttribute("transform", `translate(-60 760)`); r.bacakKok[1].setAttribute("transform", `translate(60 760)`);
    for (const b of [r.bacakSol, r.bacakSag]) { b.uyluk.setAttribute("transform", "rotate(0)"); b.diz.setAttribute("transform", "translate(0 230) rotate(0)"); }
  }
  const goster = (id, o, sc = 1, ek = "") => { const e = el(id); if (!e) return; e.setAttribute("opacity", Math.max(0, Math.min(1, o)).toFixed(3));
    const m = e.getAttribute("transform").match(/translate\([^)]*\)/)[0]; e.setAttribute("transform", `${m} scale(${sc.toFixed(3)})${ek}`); };
  const pat = (s, t0, d = 0.6) => { const u = (s - t0) / d; return u < 0 || u > 1.6 ? [0, 1] : [u < 1.2 ? 1 : 1 - (u - 1.2) / 0.4, 0.4 + 0.75 * Math.min(1, u * 3) - 0.15 * Math.min(1, Math.max(0, u * 3 - 1))]; };

  // plan türleri: kurye yakın, müşteri ev içi, müşteri balkon, bölünmüş, geniş
  const KAFA_K = AYAK_Y, KAFA_B = BAL_Y - 1240 * S;   // kafa merkezleri: sokakta / balkonda
  const yakin = (x, ky, s, z0) => { const z = z0 * (1 + 0.035 * Math.min(s, 3)); return [x, ky + 420 / z, z]; };   // kafa ekranın ~%28'inde, yavaş yaklaşma
  const kurYakin = (s, z0 = 2.2, dx = 0) => yakin(KX + dx, KAFA_K, s, z0);
  const evYakin = (s, z0 = 2.2, dx = 0) => yakin(EVX + dx, KAFA_K, s, z0);
  const balYakin = (s, z0 = 2.0, dx = 0) => yakin(BALX + dx, KAFA_B, s, z0);
  const bolKur = (z = 1.6) => [KX + 60, KAFA_K + 150 / z, z], bolEv = (z = 1.6) => [EVX - 40, KAFA_K + 150 / z, z], bolBal = (z = 1.5) => [BALX, KAFA_B + 150 / z, z];

  window.kuryeKare = (a, xi) => {
    if (a.sahne !== "kurye") return 0;
    const e = a.efekt || {}, s = e.t ?? 0, ad = e.ad || "ky_kurye", R = KARE_REF, t = a.t;
    const K = R.kurye, A = R.arap;
    let sars = 0;
    const balkonda = a.t > 25.5 && ad !== "ky_ev";   // "Bir dakika" ile balkona çıkar
    // ---- yerleşim ----
    if (K) { katman(K, false); ayakta(K, KX, AYAK_Y, 0); }
    if (A) { katman(A, false); if (balkonda) ayakta(A, BALX, BAL_Y - 1240 * S); else ayakta(A, EVX); }
    // müşteri balkonda etrafına bakınır
    if (A && balkonda && (ad === "ky_bak" || ad === "ky_bir_dk")) {
      const don = Math.sin(t * 2.2);
      A.kafa.setAttribute("transform", `rotate(${(don * 7).toFixed(2)} 0 160) translate(${(don * 22).toFixed(1)} 0)`);
      for (const gz of A.gozler) gz.bebek.setAttribute("transform", (gz.bebek.getAttribute("transform") || "") + ` translate(${(don * 16).toFixed(1)} 0)`);
    }
    // kurye çıldırır: tepinir
    if (K && ad === "ky_sinir") { const zp = Math.abs(Math.sin(t * 9)) * 18 * (s < 1.6 ? 1 : 0.4); ayakta(K, KX, AYAK_Y - zp, Math.sin(t * 9) * 2); sars = s < 0.5 ? 4 : 0; }
    // motor taklidi: kurye motoru gösterir, motor sallanır
    const mg = el("kyMotor").querySelector(".mg");
    mg.setAttribute("transform", ad === "ky_motor" ? `translate(0 ${(-Math.abs(Math.sin(t * 22)) * 8).toFixed(1)}) rotate(${(Math.sin(t * 25) * 1.2).toFixed(2)})` : "");
    // kedi: sokakta ağır ağır yürür, sonra oturup kuryeye bakar
    const kd = el("kyKedi"), kx = 1700 - ((t * 60) % 1400);
    const kOtur = ad === "ky_sinir" || ad === "ky_motor";
    kd.setAttribute("transform", `translate(${(kOtur ? 1180 : kx).toFixed(1)} ${ZEMIN + 40})`);
    kd.querySelector(".kbacak").setAttribute("transform", kOtur ? "" : `translate(${(Math.sin(t * 8) * 4).toFixed(1)} 0)`);
    kd.querySelector(".kkuyruk").setAttribute("transform", `rotate(${(Math.sin(t * 3) * 10).toFixed(1)} 60 -60)`);
    kd.querySelector(".kkuyruk2").setAttribute("transform", `rotate(${(Math.sin(t * 3) * 10).toFixed(1)} 60 -60)`);
    // tren: "Tren... trrrt" boyunca arkadan geçer
    const tr = el("kyTren"), trU = ad === "ky_tren" ? Math.min(1, s / 4.2) : -1;
    tr.setAttribute("transform", `translate(${(BALX - 2000 + trU * 2400).toFixed(1)} ${trU >= 0 ? (Math.sin(t * 30) * 2).toFixed(1) : 0})`);
    tr.style.display = trU >= 0 ? "" : "none";
    tr.querySelector(".trDuman").setAttribute("transform", `translate(${(-((t * 80) % 60)).toFixed(1)} ${(-((t * 40) % 30)).toFixed(1)})`);

    // ---- kamera planları ----
    const kurPlan = { r: TAM, k: kurYakin(s, 2.2) };
    const musPlan = balkonda ? { r: TAM, k: balYakin(s, 2.0) } : { r: TAM, k: evYakin(s, 2.2) };
    const bol = [{ r: UST, k: bolKur() }, { r: ALT, k: balkonda ? bolBal() : bolEv() }];
    let P = [kurPlan];
    const konusan = a.k.arap && (a.k.arap.agiz !== "X" || a.k.arap.m > 0.05) ? "A" : "K";
    switch (ad) {
      case "ky_genis": P = [{ r: TAM, k: [KX + 200, 1100, L2(0.85, 0.95, ar(0, 3, s))] }]; break;          // açılış: gece sokağı
      case "ky_bol": case "ky_kim": case "ky_getir": P = bol; break;
      case "ky_ev": case "ky_soru": case "ky_harit": case "ky_internet": P = [musPlan]; break;
      case "ky_bir_dk": P = s < 1.2 ? [{ r: TAM, k: [BALX + 100, 900, L2(0.9, 1.05, ar(0, 1.2, s))] }] : [musPlan]; break;  // balkona geniş açılış
      case "ky_bak": P = [{ r: TAM, k: balYakin(s, 1.6) }]; break;
      case "ky_tren": P = [{ r: TAM, k: [BALX, 640, L2(1.25, 1.35, ar(0, 4, s))] }]; break;
      case "ky_cilek": P = [musPlan]; break;
      case "ky_motor": P = [{ r: TAM, k: [KX + 260, 1060, 1.25] }]; break;
      case "ky_harita": P = [kurPlan]; break;
      case "ky_sinir": P = [{ r: TAM, k: kurYakin(s, 2.6) }]; break;
      case "kapanis": P = bol; break;
      default: P = konusan === "A" ? [musPlan] : [kurPlan];
    }
    for (let i = 0; i < 2; i++) panelKoy(i, P[i]);
    el("kyCizgi").setAttribute("opacity", P.length > 1 ? 1 : 0);

    // ---- arayüz şakaları ----
    // SABIR pili: kurye ekrandayken görünür, video boyunca azalır
    const kurGorunur = P.some(p => p.k[0] < 2600);
    const sab = Math.max(0, 1 - a.t / 98), sabTit = sab < 0.15 ? (Math.sin(t * 12) > 0 ? 1 : 0.35) : 1;
    el("kySabir").setAttribute("opacity", kurGorunur && ad !== "ky_genis" && ad !== "kapanis" ? sabTit : 0);
    el("kySabir").setAttribute("transform", P.length > 1 ? "translate(730 40)" : "translate(40 200)");
    el("kySabirBar").setAttribute("width", (232 * sab).toFixed(1));
    el("kySabirBar").setAttribute("fill", sab > 0.6 ? "#4ad46a" : sab > 0.3 ? "#f2c744" : "#e8463a");
    el("kySabirYuzde").textContent = `%${Math.round(sab * 100)}`;
    // soru işaretleri (Arapça herkes var mı?)
    el("kySoru").setAttribute("opacity", ad === "ky_soru" ? Math.min(1, s / 0.3) : 0);
    [...el("kySoru").children].forEach((g, i) => { const m = g.getAttribute("transform").match(/translate\([^)]*\)/)[0]; g.setAttribute("transform", `${m} translate(0 ${(Math.sin(t * 4 + i * 2) * 14).toFixed(1)})`); });
    // VIN VIN
    if (ad === "ky_motor") { const [o1, c1] = pat(s, 0.1), [o2, c2] = pat(s, 0.7); goster("kyVin1", o1, c1); goster("kyVin2", o2, c2); }
    else { goster("kyVin1", 0); goster("kyVin2", 0); }
    // TRRRT
    if (ad === "ky_tren") { const [o, c] = pat(s, 1.0, 0.8); goster("kyTrrt", o, c); } else goster("kyTrrt", 0);
    // "Harit ubi?!" → NE?!
    if (ad === "ky_harit") { const [o, c] = pat(s, 0.2, 0.7); goster("kyNe", o, c); } else goster("kyNe", 0);
    // telefon: harita (kurye) / internet yok (müşteri)
    const tel = ad === "ky_harita" || ad === "ky_internet";
    const tu = tel ? ar(0.15, 0.5, s) : 0;
    goster("kyTel", tu, 0.6 + 0.4 * tu, ` rotate(${((1 - tu) * -12).toFixed(1)})`);
    el("kyNet").setAttribute("opacity", ad === "ky_internet" ? 1 : 0);
    el("kyHarita").setAttribute("opacity", ad === "ky_harita" ? 1 : 0);
    el("kyPin").setAttribute("transform", `translate(20 ${(60 - Math.abs(Math.sin(t * 5)) * 40).toFixed(1)})`);
    el("kyBurada").setAttribute("opacity", s > 1.2 ? 1 : 0);
    // Çilek Mahallesi tabelası
    const tb = ad === "ky_cilek" ? ar(1.4, 1.8, s) : 0;
    goster("kyTabela", tb, 0.5 + 0.5 * tb + (tb > 0.99 ? Math.sin(t * 4) * 0.02 : 0));
    return sars;
  };
})();
