// "Kış problemi": kışın yorganın içinden el çıkmıyor; adam yan yatmış, telefon yatağın üstünde, Reels'i DİLİYLE kaydırıyor.
// Tek dünya çizilir (soğuk oda, karlı pencere, termometre, yastık, yorgan, telefon); planlar bu dünyayı <use> ile gösterir.
// Dil darbeleri kaynak videodaki yalama anlarına oturur (YALA dizisi). sahne.html: yorganKur(ids, sahne), yorganKare(a, xi)
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const rnd = i => ((i * 9301 + 49297) % 233280) / 233280;
  const el = id => document.getElementById(id);
  const C = 'stroke="#22202e" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  // kafa (yan yatmış), telefon
  const HX = 430, HY = 700, ROT = -38, SC = 1.35;
  const PX = 545, PY = 1105, PROT = -6, PS = 0.9;
  const SW = 272, SH = 440;                       // ekran (telefon içi) boyu
  const YALA = [0.5, 2.1, 3.7, 5.3, 7.1, 9.35];   // kaynak videoda dilin ekrana değdiği anlar
  const ra = ROT * Math.PI / 180, rc = Math.cos(ra), rs = Math.sin(ra);
  const kafaDan = (x, y) => [HX + SC * (x * rc - y * rs), HY + SC * (x * rs + y * rc)];
  const pa = PROT * Math.PI / 180, pc = Math.cos(pa), ps = Math.sin(pa);
  const teldan = (x, y) => [PX + PS * (x * pc - y * ps), PY + PS * (x * ps + y * pc)];

  // ---------------- dünya ----------------
  function oda() {
    const kar = Array.from({ length: 46 }, (_, i) => `<circle class="kr" data-x="${(rnd(i * 7 + 2) * 400).toFixed(0)}" data-h="${(rnd(i * 3 + 5) * 600).toFixed(0)}" data-v="${(40 + rnd(i * 11) * 70).toFixed(0)}" r="${(3 + rnd(i * 13) * 5).toFixed(1)}" fill="#fff"/>`).join("");
    return `<rect x="-900" y="-900" width="2900" height="1700" fill="#27324e"/>
      <g opacity=".22" stroke="#3a4870" stroke-width="10">${Array.from({ length: 16 }, (_, i) => `<line x1="${-900 + i * 190}" y1="-900" x2="${-900 + i * 190}" y2="800"/>`).join("")}</g>
      <rect x="-900" y="560" width="2900" height="60" fill="#1d2640"/>
      <!-- pencere: dışarıda lapa lapa kar, köşelerde buz -->
      <g ${C}><rect x="620" y="-330" width="420" height="640" rx="10" fill="#8fb0dc"/>
        <clipPath id="ygCam"><rect x="620" y="-330" width="420" height="640" rx="10"/></clipPath>
        <g clip-path="url(#ygCam)" stroke="none"><rect x="620" y="-330" width="420" height="640" fill="url(#ygGok)"/>
          <path d="M600 260 Q700 200 820 230 Q930 190 1060 240 L1060 330 L600 330Z" fill="#f4f8ff"/>
          <g id="ygKar" transform="translate(620 -330)">${kar}</g>
          <path d="M620 -330 Q700 -320 690 -250 Q660 -270 640 -230 Q630 -280 620 -270Z M1040 -330 Q960 -318 975 -250 Q1000 -275 1020 -235 Q1030 -285 1040 -270Z M620 310 Q640 230 700 250 Q690 280 740 300 L740 310Z M1040 310 Q1010 240 960 262 Q975 290 920 310Z" fill="#eef6ff" opacity=".85"/></g>
        <rect x="620" y="-330" width="420" height="640" rx="10" fill="none" stroke="#e8e2d6" stroke-width="22"/>
        <path d="M830 -330 L830 310 M620 -10 L1040 -10" stroke="#e8e2d6" stroke-width="16"/>
        <rect x="600" y="300" width="460" height="30" rx="6" fill="#e8e2d6"/></g>
      <!-- termometre: gittikçe düşer -->
      <g id="ygTerm" transform="translate(110 0)" ${C}>
        <rect x="-46" y="20" width="92" height="420" rx="40" fill="#f4f1ea"/>
        <rect x="-12" y="60" width="24" height="300" rx="12" fill="#fff"/>
        <rect id="ygCiva" x="-12" y="300" width="24" height="60" rx="12" fill="#d8323a" stroke="none"/>
        <circle cx="0" cy="380" r="30" fill="#d8323a"/>
        <g stroke="#22202e" stroke-width="4">${Array.from({ length: 9 }, (_, i) => `<line x1="14" y1="${80 + i * 32}" x2="${i % 2 ? 26 : 34}" y2="${80 + i * 32}"/>`).join("")}</g>
        <text id="ygDerece" x="0" y="-12" text-anchor="middle" ${F} font-size="66" fill="#8fd0ff" stroke="#22202e" stroke-width="7" paint-order="stroke">-5°C</text>
        <path d="M-40 60 L-60 80 M-44 140 L-66 150" stroke="#cfeaff" stroke-width="5"/></g>
      <!-- duvar saati: sabah 07:45, adam hâlâ yatakta -->
      <g transform="translate(-260 160)" ${C}><circle r="96" fill="#f4f1ea"/><circle r="80" fill="#fff" stroke-width="3"/>
        ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${(Math.sin(a) * 66).toFixed(0)}" y1="${(-Math.cos(a) * 66).toFixed(0)}" x2="${(Math.sin(a) * 76).toFixed(0)}" y2="${(-Math.cos(a) * 76).toFixed(0)}" stroke-width="4"/>`; }).join("")}
        <line x1="0" y1="0" x2="${(Math.sin(7.75 * Math.PI / 6) * 40).toFixed(0)}" y2="${(-Math.cos(7.75 * Math.PI / 6) * 40).toFixed(0)}" stroke-width="9"/>
        <line id="ygYelkovan" x1="0" y1="0" x2="0" y2="-60" stroke-width="6"/><circle r="8" fill="#22202e"/></g>
      <!-- yatak: çarşaf, ön yüz, zemin ve buz tutmuş terlikler -->
      <rect x="-900" y="600" width="2900" height="1200" fill="#dfe4f0"/>
      <g stroke="#c4cbe0" stroke-width="7" fill="none" stroke-linecap="round">
        <path d="M-200 1300 Q100 1260 300 1330"/><path d="M80 1520 Q300 1480 420 1560"/><path d="M760 1640 Q980 1600 1240 1660"/><path d="M-400 1000 Q-150 960 60 1040"/><path d="M120 1700 Q380 1680 560 1720"/></g>
      <rect x="-900" y="1780" width="2900" height="130" fill="#c3cbe0"/><path d="M-900 1780 L2000 1780" stroke="#a9b2cc" stroke-width="8"/>
      <rect x="-900" y="1910" width="2900" height="900" fill="#3a3044"/>
      <g stroke="#2c2434" stroke-width="6">${Array.from({ length: 8 }, (_, i) => `<line x1="-900" y1="${1990 + i * 110}" x2="2000" y2="${1990 + i * 110}"/>`).join("")}</g>
      <g ${C}><path d="M180 2120 Q170 2040 240 2030 Q330 2030 330 2120 Q330 2170 250 2172 Q180 2170 180 2120Z" fill="#c25a7a"/><path d="M196 2080 Q250 2040 316 2080" stroke-width="5" fill="none"/>
        <path d="M380 2150 Q370 2070 440 2060 Q530 2060 530 2150 Q530 2200 450 2202 Q380 2200 380 2150Z" fill="#c25a7a"/>
        <path d="M200 2040 L240 2030 M420 2060 L470 2062" stroke="#dff2ff" stroke-width="8"/></g>
      <text x="360" y="2270" text-anchor="middle" ${F} font-size="40" fill="#9fc8ff" opacity=".8">❄ buz gibi ❄</text>
      <!-- yastık -->
      <g transform="rotate(-12 330 880)" ${C}><ellipse cx="300" cy="880" rx="420" ry="160" fill="#cbd6ee"/>
        <path d="M-80 870 Q300 830 680 880" stroke="#aab8d8" stroke-width="5" fill="none"/></g>
      <!-- yorganın arka kütlesi (vücut bunun altında) -->
      <path ${C} d="M120 470 Q160 250 420 230 Q600 120 820 250 Q1000 170 1200 240 Q1500 230 1800 300 L1800 1050 Q1300 1060 1000 980 Q800 930 700 820 Q560 640 340 560 Q200 540 120 470Z" fill="#ece8f2"/>
      <g stroke="#c9c4d8" stroke-width="8" fill="none" stroke-linecap="round"><path d="M820 300 Q900 480 1100 520"/><path d="M1200 330 Q1260 520 1460 600"/><path d="M1000 700 Q1200 760 1500 760"/><path d="M500 260 Q560 340 700 360"/></g>`;
  }
  function kukuleta() {   // yüzü çevreleyen yorgan kenarı: kafanın yerel koordinatlarında
    return `<g transform="translate(${HX} ${HY}) rotate(${ROT}) scale(${SC})">
      <path d="M-300 220 Q-330 -230 0 -300 Q330 -230 300 220 L172 150 Q176 40 150 -20 Q110 -100 0 -104 Q-110 -100 -150 -20 Q-176 40 -172 150Z" fill="#f4f1f8" stroke="#cdc7dc" stroke-width="8" stroke-linejoin="round"/>
      <path d="M-172 150 Q-176 40 -150 -20 Q-110 -100 0 -104 Q110 -100 150 -20 Q176 40 172 150" fill="none" stroke="#22202e" stroke-width="6" stroke-linecap="round"/>
      <path d="M-196 140 Q-204 30 -176 -40 Q-130 -130 0 -136 Q130 -130 176 -40 Q204 30 196 140" fill="none" stroke="#dcd6e8" stroke-width="12" stroke-linecap="round"/>
      <path d="M-262 120 Q-280 -150 -80 -240 M246 -40 Q246 -170 120 -240" stroke="#d6d0e2" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
  }
  function yorganOn() {   // sağda kıvrılmış yorgan; el buradan çıkıp geri kaçar
    return `<path ${C} d="M740 1760 Q690 1460 752 1180 Q790 1000 700 860 Q880 760 1100 800 L1800 800 L1800 1790 Q1200 1800 740 1760Z" fill="#f2eff6"/>
      <path d="M752 1180 Q800 1020 720 880" stroke="#d2cce0" stroke-width="10" fill="none" stroke-linecap="round"/>
      <g stroke="#d2cce0" stroke-width="8" fill="none" stroke-linecap="round"><path d="M900 1000 Q1100 1080 1300 1020"/><path d="M880 1400 Q1080 1460 1320 1400"/><path d="M1000 1640 Q1200 1680 1500 1620"/></g>`;
  }
  // ---------------- reels ----------------
  const ikon = (W, H, i) => `<g transform="translate(${W - 34} ${H - 190})" fill="#fff" stroke="#000" stroke-width="2" ${F} font-size="15" text-anchor="middle">
      <path class="kalp" d="M0 8 Q-18 -6 -12 -16 Q-6 -24 0 -14 Q6 -24 12 -16 Q18 -6 0 8Z"/><text x="0" y="28" stroke="none">${["12B", "48B", "9B", "120B", "33B", "7B", "1M"][i]}</text>
      <path d="M-13 50 Q-13 38 0 38 Q13 38 13 50 Q13 62 0 62 L-8 68 L-6 61 Q-13 58 -13 50Z" transform="translate(0 10)"/><text x="0" y="96" stroke="none">${["840", "2B", "311", "5B", "902", "120", "8B"][i]}</text>
      <path d="M-12 124 L12 114 L4 138 L0 128Z"/></g>
    <text x="14" y="${H - 48}" ${F} font-size="19" fill="#fff" stroke="#000" stroke-width="3" paint-order="stroke">${["@mirnav", "@halay_kral", "@lahmacunci", "@pastane", "@gol_anlari", "@gunaydin", "@yorgan_adam"][i]}</text>
    <text x="14" y="${H - 24}" ${F} font-size="15" fill="#fff" opacity=".9">${["Kedim gözlük taktı 😎", "Halay başı biziz", "Acılı olsun", "Bir yaş daha büyüdük", "Son dakika!!", "Herkese günaydın", "Kış problemi"][i].replace(/[^\x00-\u024f\s]/g, "")}</text>
    <rect x="0" y="${H - 6}" width="${SW}" height="6" fill="#fff" opacity=".3"/><rect class="ilerle" x="0" y="${H - 6}" width="0" height="6" fill="#fff"/>`;
  function reel(i) {
    const W = SW, H = SH;
    const ic = [
      // 0 kedi, güneş gözlüklü
      `<rect width="${W}" height="${H}" fill="#f7a8c4"/><g transform="translate(136 200)" ${C} stroke-width="4">
        <path d="M-80 -40 L-90 -110 L-40 -70Z M80 -40 L90 -110 L40 -70Z" fill="#f0a050"/><ellipse rx="96" ry="84" fill="#f4b062"/>
        <g class="r0gozluk"><rect x="-74" y="-30" width="62" height="40" rx="12" fill="#1a1a22"/><rect x="12" y="-30" width="62" height="40" rx="12" fill="#1a1a22"/><path d="M-12 -14 L12 -14" stroke-width="5"/></g>
        <path d="M-8 22 L8 22 L0 32Z" fill="#e86a8a"/><path d="M0 32 Q-14 46 -26 38 M0 32 Q14 46 26 38" fill="none"/>
        <path d="M-40 26 L-100 16 M-40 36 L-100 42 M40 26 L100 16 M40 36 L100 42" stroke-width="3"/></g>`,
      // 1 halay: üç çöp adam el ele
      `<rect width="${W}" height="${H}" fill="#7a4ad8"/><g class="r1" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none">
        ${[-80, 0, 80].map((x, k) => `<g transform="translate(${136 + x} 200)"><circle cy="-60" r="20" fill="#ffd45a" stroke="#fff"/><line y1="-40" y2="30"/><path class="bc" d="M0 30 L-18 90 M0 30 L18 90"/></g>`).join("")}
        <path class="r1kol" d="M40 170 L136 150 L232 170"/></g><rect x="20" y="40" width="${W - 40}" height="40" rx="10" fill="#ffd45a"/><text x="${W / 2}" y="70" text-anchor="middle" ${F} font-size="26" fill="#4a1a9a">HALAY BAŞI</text>`,
      // 2 lahmacun, dumanı tüten
      `<rect width="${W}" height="${H}" fill="#f08a3a"/><g transform="translate(136 220)" ${C} stroke-width="4"><ellipse rx="110" ry="100" fill="#f4d29a"/><ellipse rx="96" ry="86" fill="#d4502a"/>
        ${Array.from({ length: 9 }, (_, k) => `<circle cx="${(Math.cos(k * 2.4) * 60).toFixed(0)}" cy="${(Math.sin(k * 2.4) * 52).toFixed(0)}" r="9" fill="#3a8a3a" stroke-width="2"/>`).join("")}
        <path d="M-30 -20 L30 20 M20 -40 L-10 30" stroke="#f6e9c8" stroke-width="7"/></g>
        <g class="r2buhar" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"><path d="M100 110 Q86 80 100 54 Q114 30 100 6"/><path d="M170 110 Q156 80 170 54 Q184 30 170 6"/></g>`,
      // 3 doğum günü pastası ("Another year older")
      `<rect width="${W}" height="${H}" fill="#4ac0d8"/><g transform="translate(136 250)" ${C} stroke-width="4"><rect x="-100" y="-40" width="200" height="110" rx="14" fill="#fff0f6"/><path d="M-100 -10 Q-75 10 -50 -10 Q-25 10 0 -10 Q25 10 50 -10 Q75 10 100 -10" fill="none" stroke="#f06a9a" stroke-width="8"/>
        <rect x="-70" y="-110" width="140" height="74" rx="10" fill="#ffd0e4"/>
        ${[-40, 0, 40].map(x => `<rect x="${x - 6}" y="-160" width="12" height="50" fill="#ffe36a" stroke-width="3"/><path class="alev" d="M${x} -186 Q${x - 10} -172 ${x} -162 Q${x + 10} -172 ${x} -186Z" fill="#ff9a2a" stroke-width="2"/>`).join("")}</g>
        <text x="${W / 2}" y="80" text-anchor="middle" ${F} font-size="30" fill="#fff" stroke="#1a5a7a" stroke-width="5" paint-order="stroke">İYİ Kİ DOĞDUN</text>`,
      // 4 gol: top ağlara
      `<rect width="${W}" height="${H}" fill="#3aa04a"/><g stroke="#fff" stroke-width="3" opacity=".9">${Array.from({ length: 10 }, (_, k) => `<line x1="${20 + k * 26}" y1="70" x2="${20 + k * 26}" y2="250"/>`).join("")}${Array.from({ length: 7 }, (_, k) => `<line x1="20" y1="${70 + k * 30}" x2="254" y2="${70 + k * 30}"/>`).join("")}</g>
        <rect x="14" y="64" width="246" height="190" fill="none" stroke="#fff" stroke-width="10"/>
        <g class="r4top"><circle r="28" fill="#fff" stroke="#000" stroke-width="3"/><path d="M0 -10 L10 -2 L6 10 L-6 10 L-10 -2Z" fill="#000"/></g>
        <text class="r4gol" x="${W / 2}" y="330" text-anchor="middle" ${F} font-size="64" fill="#ffe36a" stroke="#000" stroke-width="7" paint-order="stroke" opacity="0">GOOOL!</text>`,
      // 5 günaydın: güneş doğar
      `<rect width="${W}" height="${H}" fill="#ffb86a"/><circle class="r5gunes" cx="136" cy="260" r="70" fill="#ffe36a" stroke="#f08a2a" stroke-width="5"/>
        <path d="M0 270 Q70 230 136 262 Q200 232 272 266 L272 440 L0 440Z" fill="#6aa86a"/><text x="${W / 2}" y="110" text-anchor="middle" ${F} font-size="44" fill="#fff" stroke="#c0502a" stroke-width="6" paint-order="stroke">GÜNAYDIN</text>`,
      // 6 meta: yorgandaki adam yine diliyle kaydırıyor
      `<rect width="${W}" height="${H}" fill="#2a3a64"/><g transform="translate(136 220)" ${C} stroke-width="4"><path d="M-110 70 Q-130 -90 0 -110 Q130 -90 110 70Z" fill="#f4f1f8"/><circle cx="-4" cy="0" r="52" fill="#eab894"/>
        <circle cx="-22" cy="-6" r="5" fill="#000"/><circle cx="14" cy="-6" r="5" fill="#000"/><path class="r6dil" d="M-4 26 L-4 70" stroke="#e8607a" stroke-width="16"/><rect x="-40" y="74" width="72" height="36" rx="6" fill="#1a1a22" stroke-width="3"/></g>
        <text x="${W / 2}" y="70" text-anchor="middle" ${F} font-size="30" fill="#9fd0ff">KIŞ PROBLEMİ</text>`,
    ][i];
    return `<g class="rl" data-i="${i}">${ic}${ikon(W, H, i)}</g>`;
  }
  function telefon() {
    return `<g id="ygTel" transform="translate(${PX} ${PY}) rotate(${PROT}) scale(${PS})">
      <rect x="-160" y="-262" width="320" height="524" rx="44" fill="#000" opacity=".25" transform="translate(10 16)"/>
      <rect x="-150" y="-250" width="300" height="500" rx="40" fill="#1a1a22" stroke="#0a0a10" stroke-width="6"/>
      <clipPath id="ygEkranK"><rect x="${-SW / 2}" y="${-SH / 2}" width="${SW}" height="${SH}" rx="22"/></clipPath>
      <g clip-path="url(#ygEkranK)"><g id="ygAkis">${Array.from({ length: 7 }, (_, i) => `<g class="rk" transform="translate(${-SW / 2} ${-SH / 2 + i * SH})">${reel(i)}</g>`).join("")}</g>
        <text x="${-SW / 2 + 14}" y="${-SH / 2 + 30}" ${F} font-size="20" fill="#fff" stroke="#000" stroke-width="3" paint-order="stroke">Reels</text>
        <path id="ygIz" d="M0 -160 L0 -210" stroke="#e6f4ff" stroke-width="44" stroke-linecap="round" opacity="0"/>
        <path d="M${-SW / 2} ${-SH / 2} L${-SW / 2 + 90} ${-SH / 2} L${-SW / 2} ${-SH / 2 + 260}Z" fill="#fff" opacity=".08"/></g>
      <rect x="-30" y="-238" width="60" height="10" rx="5" fill="#000"/></g>`;
  }
  function el_() {   // yorgandan çıkmaya çalışan el (yeniyor, buz tutuyor, geri kaçıyor)
    return `<g id="ygEl" ${C}><g class="ic">
      <path d="M0 -38 L-150 -34 L-150 34 L0 38Z" fill="#7a8ab0"/>
      <path d="M-150 -40 Q-210 -46 -232 -20 Q-256 -24 -262 -4 Q-280 0 -276 18 Q-286 34 -264 44 Q-240 56 -150 40Z" fill="#eab894"/>
      <path d="M-232 -20 Q-220 -6 -236 4 M-262 -4 Q-246 6 -262 18" fill="none" stroke-width="4"/>
      <g class="buz" opacity="0" stroke="none"><path d="M-276 -10 Q-220 -50 -150 -40 L-150 40 Q-230 60 -282 24Z" fill="#9fd8ff" opacity=".55"/>
        ${[[-240, -30], [-200, 10], [-260, 30], [-180, -20]].map(([x, y]) => `<path d="M${x} ${y - 12} L${x} ${y + 12} M${x - 10} ${y - 6} L${x + 10} ${y + 6} M${x - 10} ${y + 6} L${x + 10} ${y - 6}" stroke="#fff" stroke-width="4"/>`).join("")}</g></g></g>`;
  }
  function nefesBuhar() {
    return `<g id="ygBuhar">${[0, 1, 2].map(i => `<circle class="bh" r="20" fill="#f4f9ff" stroke="#bcd4f0" stroke-width="3" opacity="0"/>`).join("")}</g>`;
  }

  window.yorganKur = (ids, sahne) => {
    const arka = el("arkaYorgan");
    arka.style.display = sahne === "yorgan" ? "" : "none";
    arka.innerHTML = "";
    if (sahne !== "yorgan") return;
    arka.innerHTML = `<defs><linearGradient id="ygGok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d9cd0"/><stop offset="1" stop-color="#c8d8f0"/></linearGradient>
      <radialGradient id="ygParilti"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <g id="ygDunya">${oda()}<g id="ygKarakter"></g>${kukuleta()}${telefon()}${el_()}${yorganOn()}
        <ellipse id="ygIsik" cx="0" cy="0" rx="330" ry="420" fill="url(#ygParilti)" opacity=".2" style="mix-blend-mode:screen"/>
        <g id="ygDil"><path class="d1" fill="none" stroke="#b8384e" stroke-width="58" stroke-linecap="round"/><path class="d2" fill="none" stroke="#f07890" stroke-width="46" stroke-linecap="round"/>
          <path class="d3" fill="none" stroke="#d24e68" stroke-width="6" stroke-linecap="round"/><ellipse class="d4" rx="12" ry="7" fill="#fff" opacity=".5"/></g>
        <g id="ygDokun" opacity="0" stroke="#fff" stroke-width="7" stroke-linecap="round">${[-60, -20, 20, 60].map(a => { const r = a * Math.PI / 180; return `<line x1="${(Math.sin(r) * 46).toFixed(0)}" y1="${(Math.cos(r) * 46).toFixed(0)}" x2="${(Math.sin(r) * 74).toFixed(0)}" y2="${(Math.cos(r) * 74).toFixed(0)}"/>`; }).join("")}</g>
        ${nefesBuhar()}
        <g id="ygBrrr" opacity="0" transform="translate(900 1060)"><text x="0" y="0" text-anchor="middle" ${F} font-size="96" fill="#9fd8ff" stroke="#22202e" stroke-width="10" paint-order="stroke" transform="rotate(-8)">BRRR!</text></g></g></defs>
      <rect x="-200" y="-200" width="1480" height="2320" fill="#141a2c"/>
      ${[0, 1].map(i => `<clipPath id="ygK${i}"><rect id="ygKR${i}" x="0" y="0" width="0" height="0"/></clipPath>
        <g clip-path="url(#ygK${i})"><use id="ygU${i}" href="#ygDunya"/></g>`).join("")}
      <rect id="ygCizgi" x="0" y="954" width="1080" height="12" fill="#141a2c" opacity="0"/>
      <rect x="-200" y="-200" width="1480" height="2320" fill="#3a66c8" opacity=".07" pointer-events="none"/>
      <g id="ygSayac" opacity="0" transform="translate(540 1752) scale(.85)"><g class="ic">
        <rect x="-250" y="-58" width="500" height="116" rx="58" fill="#141a2c" fill-opacity=".8" stroke="#fff" stroke-width="5"/>
        <path d="M-196 -26 Q-214 -26 -214 0 Q-214 34 -190 34 Q-166 34 -166 0 Q-166 -26 -184 -26Z" fill="#f07890" stroke="#b8384e" stroke-width="4"/><path d="M-190 -14 L-190 18" stroke="#b8384e" stroke-width="4"/>
        <text id="ygSayacY" x="30" y="22" text-anchor="middle" ${F} font-size="60" fill="#fff">KAYDIRMA: 0</text></g></g>`;
    for (const id of ids) if (el(id)) el("ygKarakter").appendChild(el(id));
    // sakal gölgesi + bıyık (kaynaktaki adam gibi) — ağzın üstüne ama dilin altına
    for (const id of ids) {
      const k = el(id) && el(id).querySelector(".kafa");
      if (k && !k.querySelector(".ygSakal")) k.insertAdjacentHTML("beforeend", `<g class="ygSakal"><path d="M-128 40 Q-120 150 0 176 Q120 150 128 40 Q110 120 60 126 Q0 150 -60 126 Q-110 120 -128 40Z" fill="#2a1e18" opacity=".28"/>
        <path d="M-52 92 Q-26 76 0 84 Q26 76 52 92 Q30 100 0 94 Q-30 100 -52 92Z" fill="#241a14" stroke="#1a120c" stroke-width="3"/></g>`);
    }
  };

  function panelKoy(i, p) {
    const r = el("ygKR" + i), u = el("ygU" + i);
    if (!p) { r.setAttribute("width", 0); r.setAttribute("height", 0); return; }
    const [x, y, w, h] = p.r, [cx, cy, z] = p.k;
    r.setAttribute("x", x); r.setAttribute("y", y); r.setAttribute("width", w); r.setAttribute("height", h);
    u.setAttribute("transform", `translate(${(x + w / 2).toFixed(1)} ${(y + h / 2).toFixed(1)}) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`);
  }
  const TAM = [0, 0, 1080, 1920], UST = [0, 0, 1080, 954], ALT = [0, 966, 1080, 954];
  const pp = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * 0.3 - (1 - u) * 0.5;
  const kam = (a, b, u) => [L2(a[0], b[0], u), L2(a[1], b[1], u), a[2] * Math.pow(b[2] / a[2], u)];

  window.yorganKare = (a, xi) => {
    if (a.sahne !== "yorgan") return 0;
    const e = a.efekt || {}, ad = e.ad || "yg", t = a.t, s = ad === "kapanis" ? 11 + (e.t ?? 0) : (e.t ?? 0);
    const id = Object.keys(KARE_REF).find(k => el("ygKarakter").contains(KARE_REF[k].g)), R = id && KARE_REF[id];
    // ---- dil: hangi yalama, hangi evre ----
    let k = -1; for (let i = 0; i < YALA.length; i++) if (s >= YALA[i] - 0.3) k = i;
    const L0 = k >= 0 ? YALA[k] : -9, d = s - L0;
    const uzan = ar(-0.3, -0.06, d), cek = ar(-0.06, 0.2, d), geri = ar(0.2, 0.36, d);
    const dilVar = k >= 0 && d < 0.36;
    const kaydi = (k >= 0 ? k : -1) + (k >= 0 ? ar(-0.04, 0.22, d) : 1);   // ekrandaki akış: kaç reel geçti
    // ---- karakter: yan yatmış kafa, gövde yorgan altında ----
    if (R) {
      const nf = Math.sin(t * 1.9) * 1.2;
      R.g.setAttribute("transform", `translate(${HX} ${(HY + nf).toFixed(1)}) rotate(${ROT}) scale(${SC})`);
      R.nefes.setAttribute("transform", "");
      [...R.nefes.children].forEach(c => { if (!c.classList.contains("kafa")) c.style.display = "none"; });
      R.kafa.setAttribute("transform", dilVar ? `translate(${(-6 * (uzan - geri)).toFixed(1)} ${(8 * (uzan - geri)).toFixed(1)})` : "");
      // gözler telefonda (yerel aşağı-sol), uykulu kapaklar
      for (const gz of R.gozler) gz.bebek.setAttribute("transform", `translate(-8 14) translate(${gz.cx} ${gz.cy}) scale(.92) translate(${-gz.cx} ${-gz.cy})`);
      const agik = dilVar && uzan > 0.15 && geri < 0.9;
      for (const sk of AGIZ_SEKIL) R.agiz[sk] && R.agiz[sk].setAttribute("opacity", agik && sk === "O" ? 1 : 0);
      for (const sk of DINLEN_AGIZ) R.dinlen[sk] && R.dinlen[sk].setAttribute("opacity", !agik && sk === "duz" ? 1 : 0);
    }
    // ---- dil çizimi (dünya koordinatı) ----
    const [mx, my] = kafaDan(-4, 114);
    const alt = teldan(-10, -168), ust = teldan(-6, -212);   // normal dil boyu: telefon çenenin dibinde, dil ekranın üst kısmını yalar
    let tip;
    if (!dilVar) tip = [mx, my];
    else if (d < -0.06) tip = [L2(mx, alt[0], uzan), L2(my, alt[1], uzan)];
    else if (d < 0.2) tip = [L2(alt[0], ust[0], cek), L2(alt[1], ust[1], cek)];
    else tip = [L2(ust[0], mx, geri), L2(ust[1], my, geri)];
    const dl = el("ygDil"), boy = Math.hypot(tip[0] - mx, tip[1] - my);
    dl.setAttribute("opacity", dilVar && boy > 8 ? 1 : 0);
    const kx = (mx + tip[0]) / 2 + 8, ky = (my + tip[1]) / 2;
    const yol = `M${mx.toFixed(1)} ${my.toFixed(1)} Q${kx.toFixed(1)} ${ky.toFixed(1)} ${tip[0].toFixed(1)} ${tip[1].toFixed(1)}`;
    dl.querySelector(".d1").setAttribute("d", yol); dl.querySelector(".d2").setAttribute("d", yol);
    dl.querySelector(".d3").setAttribute("d", `M${mx.toFixed(1)} ${(my + 10).toFixed(1)} Q${kx.toFixed(1)} ${ky.toFixed(1)} ${L2(mx, tip[0], 0.75).toFixed(1)} ${L2(my, tip[1], 0.75).toFixed(1)}`);
    dl.querySelector(".d4").setAttribute("transform", `translate(${(tip[0] - 8).toFixed(1)} ${(tip[1] - 14).toFixed(1)}) rotate(-20)`);
    // dokunma çizgileri + ekranda ıslak iz
    const dk = dilVar && d > -0.1 && d < 0.1 ? 1 - Math.abs(d) / 0.1 : 0;
    el("ygDokun").setAttribute("opacity", dk.toFixed(3));
    el("ygDokun").setAttribute("transform", `translate(${alt[0].toFixed(1)} ${alt[1].toFixed(1)}) scale(${(0.8 + 0.4 * dk).toFixed(3)})`);
    const izU = k >= 0 ? (d < -0.06 ? 0 : d < 0.2 ? cek : 1) : 0, izO = k >= 0 && d > -0.06 ? Math.max(0, 1 - Math.max(0, d - 0.2) / 1.0) * 0.32 : 0;
    const iz = el("ygIz");
    iz.setAttribute("opacity", izO.toFixed(3));
    iz.setAttribute("d", `M-8 -160 L${(-8 + 2 * izU).toFixed(1)} ${(-160 - 50 * izU).toFixed(1)}`);
    // ---- ekran akışı ----
    el("ygAkis").setAttribute("transform", `translate(0 ${(-Math.max(0, kaydi) * SH).toFixed(1)})`);
    const aktif = Math.round(Math.max(0, kaydi)), yerel = k >= 0 ? s - YALA[k] : s;
    document.querySelectorAll("#ygDunya .rl").forEach(g => {
      const i = +g.dataset.i, rt = i === aktif ? Math.max(0, yerel) : 0;
      g.querySelector(".ilerle").setAttribute("width", (SW * Math.min(1, rt / 1.8)).toFixed(1));
      if (i === 0) g.querySelector(".r0gozluk").setAttribute("transform", `translate(0 ${(Math.sin(t * 5) * 4).toFixed(1)})`);
      if (i === 1) g.querySelectorAll(".bc").forEach((b, j) => b.setAttribute("transform", `rotate(${(Math.sin(t * 9 + j) * 12).toFixed(1)})`)), g.querySelector(".r1").setAttribute("transform", `translate(0 ${(Math.abs(Math.sin(t * 9)) * -8).toFixed(1)})`);
      if (i === 2) g.querySelector(".r2buhar").setAttribute("transform", `translate(0 ${(-((t * 30) % 20)).toFixed(1)})`);
      if (i === 3) g.querySelectorAll(".alev").forEach((f, j) => f.setAttribute("transform", `translate(0 ${(Math.sin(t * 14 + j) * 2).toFixed(1)})`));
      if (i === 4) { const u = ar(0.1, 0.9, rt); g.querySelector(".r4top").setAttribute("transform", `translate(${L2(60, 170, u).toFixed(1)} ${L2(400, 150, u).toFixed(1)}) rotate(${(u * 400).toFixed(0)})`);
        g.querySelector(".r4gol").setAttribute("opacity", rt > 0.9 ? 1 : 0); }
      if (i === 5) g.querySelector(".r5gunes").setAttribute("cy", L2(300, 210, ar(0, 1.6, rt)).toFixed(1));
      if (i === 6) g.querySelector(".r6dil").setAttribute("d", `M-4 26 L-4 ${(40 + Math.abs(Math.sin(t * 5)) * 40).toFixed(1)}`);
      g.querySelector(".kalp").setAttribute("fill", i === aktif && rt > 0.8 ? "#ff3a5a" : "#fff");
    });
    // telefon ışığı yüze vurur; reel rengine göre
    const isik = el("ygIsik"), renk = ["#ffb0d0", "#b08aff", "#ffb070", "#80e0ff", "#80ff90", "#ffd080", "#8ab0ff"][Math.min(6, aktif)];
    isik.setAttribute("transform", `translate(${PX - 30} ${PY - 250})`); isik.setAttribute("opacity", (0.16 + 0.04 * Math.sin(t * 3)).toFixed(3));
    el("ygParilti") && el("ygParilti").querySelector("stop").setAttribute("stop-color", renk);
    // ---- kar, termometre, saat ----
    el("ygKar").querySelectorAll(".kr").forEach((c, i) => {
      const y = ((+c.dataset.h + t * +c.dataset.v) % 680) - 20, x = +c.dataset.x + Math.sin(t * 1.2 + i) * 14;
      c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1));
    });
    const der = -5 - Math.floor(Math.min(s, 10.5) / 1.8);
    el("ygDerece").textContent = `${der}°C`;
    el("ygCiva").setAttribute("y", (300 + (-5 - der) * 22).toFixed(1)); el("ygCiva").setAttribute("height", (80 - (-5 - der) * 22 + 20).toFixed(1));
    el("ygYelkovan").setAttribute("transform", `rotate(${(270 + t * 2).toFixed(1)})`);
    // ---- nefes buharı (soğuk!) ----
    const [nx, ny] = kafaDan(30, 120);
    const BUH = [1.15, 2.75, 4.3, 8.0, 10.0, 11.6];
    el("ygBuhar").querySelectorAll(".bh").forEach((c, j) => {
      let o = 0, x = nx, y = ny, r = 10;
      for (const b of BUH) { const u = (s - b - j * 0.08) / 1.1; if (u >= 0 && u < 1) { o = 0.55 * Math.sin(u * Math.PI); x = nx + 20 + u * 140 + j * 22; y = ny + 20 + u * 70 + j * 12; r = 14 + u * 50 + j * 8; } }
      c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1)); c.setAttribute("r", r.toFixed(1)); c.setAttribute("opacity", o.toFixed(3));
    });
    // ---- el denemesi: 5.75 çıkar → buz tutar, titrer → BRRR → 6.85'te geri kaçar ----
    const ec = ar(5.75, 6.1, s) * (1 - ar(6.75, 6.95, s)), buz = ar(6.05, 6.35, s) * (1 - ar(6.8, 6.95, s));
    const titre = buz > 0 ? Math.sin(t * 70) * 5 * buz : 0;
    el("ygEl").setAttribute("transform", `translate(${(805 + 200 * (1 - ec) + titre).toFixed(1)} ${(1200 + titre * 0.4).toFixed(1)}) rotate(-6) scale(1.3)`);
    el("ygEl").setAttribute("opacity", ec > 0.01 ? 1 : 0);
    el("ygEl").querySelector(".buz").setAttribute("opacity", buz.toFixed(3));
    const br = ar(6.2, 6.35, s) * (1 - ar(6.95, 7.1, s));
    el("ygBrrr").setAttribute("opacity", br.toFixed(3));
    el("ygBrrr").setAttribute("transform", `translate(${(920 + Math.sin(t * 50) * 6 * br).toFixed(1)} 1040) scale(${pp(ar(6.2, 6.4, s)).toFixed(3)})`);

    // ---- kamera ----
    const GENIS = [560, 820, 0.6], ORTA = [540, 900, 0.95], YAKIN = [520, 980, 1.18], YUZ = [470, 800, 1.65];
    const TEL = [PX, PY - 10, 1.75];
    let P;
    if (s < 1.45) P = [{ r: TAM, k: kam([560, 860, 0.74], ORTA, ar(0, 1.45, s)) }];
    else if (s < 3.0) P = [{ r: TAM, k: kam(YAKIN, [520, 960, 1.26], ar(1.45, 3.0, s)) }];
    else if (s < 4.55) P = [{ r: UST, k: [455 + Math.sin(t) * 3, 735, 1.55 * (1 + 0.03 * (s - 3))] }, { r: ALT, k: [PX - 10, PY - 40, 1.6 * (1 + 0.03 * (s - 3))] }];
    else if (s < 5.7) P = [{ r: TAM, k: kam(TEL, [PX - 20, PY - 90, 1.95], ar(4.55, 5.7, s)) }];
    else if (s < 7.55) P = [{ r: TAM, k: kam([640, 1080, 1.05], [660, 1060, 1.12], ar(5.7, 7.55, s)) }];
    else if (s < 8.95) P = [{ r: TAM, k: kam(YUZ, [480, 830, 1.8], ar(7.55, 8.95, s)) }];
    else if (s < 11) P = [{ r: TAM, k: kam([520, 920, 1.05], GENIS, ar(8.95, 10.4, s)) }];
    else P = [{ r: TAM, k: GENIS }];
    for (let i = 0; i < 2; i++) panelKoy(i, P[i]);
    el("ygCizgi").setAttribute("opacity", P.length > 1 ? 1 : 0);
    // ---- kaydırma sayacı ----
    const n = Math.max(0, Math.floor(kaydi + 0.5) + (kaydi >= 0 ? 0 : 0));
    const sy = el("ygSayac");
    sy.setAttribute("opacity", (ar(0.45, 0.7, s) * (ad === "kapanis" ? 1 - ar(11.2, 11.6, s) : 1)).toFixed(3));
    el("ygSayacY").textContent = `KAYDIRMA: ${Math.min(6, n)}`;
    const pop = k >= 0 && d > 0.1 && d < 0.4 ? Math.sin((d - 0.1) / 0.3 * Math.PI) * 0.14 : 0;
    sy.querySelector(".ic").setAttribute("transform", `scale(${(1 + pop).toFixed(3)})`);
    return 0;
  };
})();
