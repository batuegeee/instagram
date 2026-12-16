// "Şortum nerede Seda": mahkeme salonu. Yüksek hakim kürsüsü, ADALET MÜLKÜN TEMELİDİR yazısı, bayrak,
// zabıt katibi masası, delil masası (poşette şort), sanık kürsüsü, izleyici sıraları, pencerelerden ışık hüzmeleri ve toz.
// Tek dünya çizilir; her plan bu dünyayı <use> ile bir ya da iki panelde farklı kameralardan gösterir.
// sahne.html: kur() → mahkemeKur(ids, sahne), kare() → mahkemeKare(a, xi)
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const rnd = i => ((i * 9301 + 49297) % 233280) / 233280;
  const el = id => document.getElementById(id);
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  const ZEMIN = 1460, S = 0.55;
  const HX = 800, H_AYAK = ZEMIN - 220, HY = H_AYAK - 1240 * S;     // hakim kürsüde (yükseltilmiş)
  const EX = 2420, EY = ZEMIN - 1240 * S;                            // sanık kürsüsü
  const DX = 1900;                                                   // delil masası
  const TX = 5200, TY = 1000;                                        // tokmak yakın planı (ayrı köşe)
  const MASA_Y = HY + 400 * S;                                       // kürsü masasının üstü

  // ---------------- dünya ----------------
  function duvar() {
    const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#7a4a2a" stroke="#4a2a16" stroke-width="5"/>
      <rect x="${x + 14}" y="${y + 14}" width="${w - 28}" height="${h - 28}" rx="4" fill="#84522e" stroke="#5a3418" stroke-width="3"/>
      <path d="M${x + 14} ${y + 14} L${x + w - 14} ${y + 14}" stroke="#a06a3e" stroke-width="3" opacity=".7"/>`;
    const paneller = [];
    for (let x = -600; x < 3400; x += 200) { paneller.push(panel(x + 10, 340, 180, 420)); paneller.push(panel(x + 10, 780, 180, 560)); }
    return `<rect x="-800" y="-2800" width="4400" height="3140" fill="#e9dcc2"/>
      <rect x="-800" y="-2800" width="4400" height="1500" fill="#d8c8a8"/><g stroke="#c4b08c" stroke-width="8">${Array.from({ length: 12 }, (_, i) => `<line x1="${-800 + i * 400}" y1="-2800" x2="${-800 + i * 400}" y2="-1300"/>`).join("")}<line x1="-800" y1="-1700" x2="3600" y2="-1700"/></g>
      <g opacity=".5">${Array.from({ length: 30 }, (_, i) => `<rect x="${-800 + i * 150}" y="-1260" width="2" height="1560" fill="#d8c8aa"/>`).join("")}</g>
      <rect x="-800" y="-1220" width="4400" height="40" fill="#cdb894"/><rect x="-800" y="300" width="4400" height="44" fill="#5a3418"/>
      <rect x="-800" y="290" width="4400" height="14" fill="#8a5a34"/>
      <rect x="-800" y="340" width="4400" height="${ZEMIN - 340}" fill="#6a3e22"/>
      ${paneller.join("")}
      <rect x="-800" y="${ZEMIN - 40}" width="4400" height="40" fill="#4a2a16"/>`;
  }
  function pencere(x) {   // yüksek kemerli pencere, dışarıda gökyüzü
    return `<g ${C}><path d="M${x} 280 L${x} -700 Q${x} -900 ${x + 150} -900 Q${x + 300} -900 ${x + 300} -700 L${x + 300} 280Z" fill="#cfe8f6"/>
      <path d="M${x} 280 L${x} -700 Q${x} -900 ${x + 150} -900 Q${x + 300} -900 ${x + 300} -700 L${x + 300} 280Z" fill="none" stroke="#5a3418" stroke-width="16"/>
      <path d="M${x + 150} -900 L${x + 150} 280 M${x} -400 L${x + 300} -400 M${x} -60 L${x + 300} -60" stroke="#5a3418" stroke-width="10"/>
      <path d="M${x + 20} 200 Q${x + 80} 150 ${x + 150} 170 Q${x + 220} 140 ${x + 280} 190 L${x + 280} 270 L${x + 20} 270Z" fill="#9fc8a0" stroke="none"/>
      <rect x="${x - 20}" y="270" width="340" height="26" fill="#8a5a34"/></g>`;
  }
  function isiklar() {   // pencerelerden süzülen ışık hüzmeleri
    return `<g id="mhIsik" opacity=".16" style="mix-blend-mode:screen">
      <path d="M-300 -700 L0 -700 L1300 ${ZEMIN + 200} L500 ${ZEMIN + 200}Z" fill="#fff4d0"/>
      <path d="M2700 -700 L3000 -700 L3500 ${ZEMIN + 200} L2500 ${ZEMIN + 200}Z" fill="#fff4d0"/></g>`;
  }
  function tozlar() {
    return `<g id="mhToz">${Array.from({ length: 70 }, (_, i) => `<circle class="tz" data-x="${(-200 + rnd(i * 7 + 1) * 3400).toFixed(0)}" data-y="${(-300 + rnd(i * 11 + 3) * 1700).toFixed(0)}" r="${(2 + rnd(i * 5) * 4).toFixed(1)}" fill="#fff8e0" opacity="${(0.25 + rnd(i * 13) * 0.5).toFixed(2)}"/>`).join("")}</g>`;
  }
  function lambalar() {
    return [200, 1450, 2700].map(x => `<g ${C} stroke-width="5"><line x1="${x}" y1="-1200" x2="${x}" y2="-520"/>
      <path d="M${x - 120} -440 Q${x - 110} -540 ${x} -540 Q${x + 110} -540 ${x + 120} -440Z" fill="#3a4a3a"/>
      <ellipse cx="${x}" cy="-440" rx="120" ry="16" fill="#fff3c0"/><ellipse cx="${x}" cy="-430" rx="260" ry="60" fill="#fff3c0" opacity=".18" stroke="none"/></g>`).join("");
  }
  function bayrak(x) {   // Türk bayrağı, direkte hafif dalgalı
    return `<g id="mhBayrak" transform="translate(${x} 0)">
      <line x1="0" y1="${-60}" x2="0" y2="${H_AYAK}" stroke="#c9a24a" stroke-width="14"/><circle cx="0" cy="-70" r="18" fill="#e0b440" stroke="#2a1a10" stroke-width="4"/>
      <g class="dalga"><path d="M6 -40 Q80 -60 160 -36 Q240 -14 300 -36 L300 170 Q240 192 160 170 Q80 148 6 168Z" fill="#e30a17" stroke="#7a0a10" stroke-width="5"/>
        <circle cx="112" cy="64" r="46" fill="#fff"/><circle cx="126" cy="64" r="37" fill="#e30a17"/>
        <path d="M172 64 L210 52 L186 84 L186 44 L210 76Z" fill="#fff"/></g>
      <path d="M6 168 Q60 230 30 300" stroke="#c9a24a" stroke-width="5" fill="none"/></g>`;
  }
  function kursu() {   // hakim kürsüsü: arka pano, yazı, terazi, deri koltuk
    return `<g ${C}>
      <path d="M${HX - 560} 360 L${HX - 560} -80 Q${HX} -260 ${HX + 560} -80 L${HX + 560} 360Z" fill="#5a3418"/>
      <path d="M${HX - 520} 340 L${HX - 520} -50 Q${HX} -214 ${HX + 520} -50 L${HX + 520} 340Z" fill="#6e4024" stroke="#4a2a16"/>
      <g transform="translate(${HX} -40)"><g fill="none" stroke="#d9b24a" stroke-width="8">
        <line x1="0" y1="-60" x2="0" y2="80"/><line x1="-110" y1="-30" x2="110" y2="-30"/>
        <path d="M-110 -30 L-150 40 M-110 -30 L-70 40 M110 -30 L70 40 M110 -30 L150 40"/></g>
        <path d="M-160 40 Q-110 80 -60 40Z M60 40 Q110 80 160 40Z" fill="#d9b24a" stroke="#8a6a1a" stroke-width="4"/>
        <circle cx="0" cy="-66" r="14" fill="#d9b24a" stroke="#8a6a1a" stroke-width="4"/><path d="M-40 80 L40 80 L24 96 L-24 96Z" fill="#d9b24a" stroke="#8a6a1a" stroke-width="4"/></g>
      <rect x="${HX - 420}" y="110" width="840" height="150" rx="12" fill="#3a2010" stroke="#c9a24a" stroke-width="6"/>
      <text x="${HX}" y="178" text-anchor="middle" ${F} font-size="62" fill="#e8c45a" stroke="none" letter-spacing="3">ADALET MÜLKÜN</text>
      <text x="${HX}" y="240" text-anchor="middle" ${F} font-size="62" fill="#e8c45a" stroke="none" letter-spacing="3">TEMELİDİR</text>
      <!-- deri koltuk -->
      <path d="M${HX - 170} ${H_AYAK - 60} L${HX - 180} ${HY - 230} Q${HX - 170} ${HY - 300} ${HX} ${HY - 306} Q${HX + 170} ${HY - 300} ${HX + 180} ${HY - 230} L${HX + 170} ${H_AYAK - 60}Z" fill="#5a1a1e"/>
      <g fill="#7a2a2e" stroke="none">${[-110, -40, 40, 110].map(dx => [0, 1, 2].map(r => `<circle cx="${HX + dx}" cy="${HY - 230 + r * 80}" r="9"/>`).join("")).join("")}</g>
      <path d="M${HX - 170} ${HY - 230} Q${HX} ${HY - 250} ${HX + 170} ${HY - 230}" stroke="#3a0a0e" stroke-width="6" fill="none"/></g>`;
  }
  function kursuOn() {   // hakimin önündeki yüksek masa (bacakları ve gövdenin altını örter)
    const y = MASA_Y;
    return `<g ${C}>
      <rect x="${HX - 560}" y="${y}" width="1120" height="${ZEMIN - y}" fill="#6e4024"/>
      <rect x="${HX - 600}" y="${y - 30}" width="1200" height="44" rx="8" fill="#8a5430"/>
      ${[-420, -140, 140].map(dx => `<rect x="${HX + dx}" y="${y + 60}" width="250" height="${ZEMIN - y - 120}" rx="6" fill="#7a4a2a" stroke="#4a2a16" stroke-width="4"/>
        <rect x="${HX + dx + 18}" y="${y + 78}" width="214" height="${ZEMIN - y - 156}" rx="4" fill="#84522e" stroke="#5a3418" stroke-width="3"/>`).join("")}
      <rect x="${HX - 120}" y="${y + 120}" width="240" height="70" rx="8" fill="#e8d49a" stroke="#8a6a1a" stroke-width="5"/>
      <text x="${HX}" y="${y + 170}" text-anchor="middle" ${F} font-size="44" fill="#3a2010" stroke="none">HAKİM</text>
      <!-- masa üstü: dosyalar, su bardağı, mikrofon, tokmak -->
      <g transform="translate(${HX - 400} ${y - 30})"><rect x="0" y="-36" width="150" height="20" fill="#2a6ab8"/><rect x="6" y="-56" width="146" height="20" fill="#e0b440"/><rect x="-4" y="-76" width="150" height="20" fill="#c9503a"/></g>
      <g transform="translate(${HX + 330} ${y - 30})"><path d="M-22 -90 L22 -90 L16 0 L-16 0Z" fill="#dff2fb" fill-opacity=".8"/><path d="M-18 -50 L18 -50 L16 0 L-16 0Z" fill="#9fd3ef" stroke="none" opacity=".7"/></g>
      <g transform="translate(${HX + 200} ${y - 30})"><ellipse cx="0" cy="0" rx="36" ry="10" fill="#2a2a30"/><path d="M0 0 Q10 -80 -40 -130" stroke="#2a2a30" stroke-width="8" fill="none"/><ellipse cx="-44" cy="-136" rx="14" ry="20" fill="#3a3a44" transform="rotate(-40 -44 -136)"/></g>
      <g transform="translate(${HX + 440} ${y - 30})"><ellipse cx="0" cy="0" rx="48" ry="12" fill="#5a3418"/><rect x="-46" y="-22" width="92" height="22" fill="#7a4a2a"/>
        <g transform="rotate(-12)"><rect x="-110" y="-48" width="130" height="14" rx="6" fill="#8a5430"/><rect x="10" y="-70" width="50" height="58" rx="10" fill="#5a3418"/></g></g></g>`;
  }
  function katip() {   // zabıt katibi masası: monitör kameraya dönük
    const x = 1500, y = ZEMIN - 330;
    return `<g ${C}>
      <path d="M${x - 70} ${y - 230} L${x - 80} ${y + 20} L${x + 80} ${y + 20} L${x + 70} ${y - 230} Q${x} ${y - 260} ${x - 70} ${y - 230}Z" fill="#3a3a44"/>
      <rect x="${x - 220}" y="${y}" width="440" height="${ZEMIN - y}" fill="#7a4a2a"/><rect x="${x - 240}" y="${y - 24}" width="480" height="36" rx="6" fill="#8a5430"/>
      <rect x="${x - 120}" y="${y - 210}" width="240" height="160" rx="10" fill="#2a2a30"/><rect id="mhEkran" x="${x - 106}" y="${y - 196}" width="212" height="132" rx="4" fill="#dfefff"/>
      <g id="mhEkranYazi" stroke="none">${[0, 1, 2, 3, 4].map(r => `<rect x="${x - 94}" y="${y - 182 + r * 24}" width="${[170, 140, 180, 120, 150][r]}" height="10" rx="4" fill="#8aa4c0"/>`).join("")}</g>
      <path d="M${x - 20} ${y - 50} L${x + 20} ${y - 50} L${x + 30} ${y - 24} L${x - 30} ${y - 24}Z" fill="#2a2a30"/>
      <rect x="${x - 110}" y="${y - 34}" width="180" height="16" rx="4" fill="#cfcfd8"/>
      <rect x="${x - 110}" y="${y + 70}" width="220" height="56" rx="6" fill="#e8d49a" stroke="#8a6a1a" stroke-width="4"/>
      <text x="${x}" y="${y + 108}" text-anchor="middle" ${F} font-size="26" fill="#3a2010" stroke="none">ZABIT KATİBİ</text></g>`;
  }
  function delil() {   // delil masası: şeffaf poşette çizgili şort, kırmızı DELİL etiketi
    const y = ZEMIN - 300;
    return `<g ${C}>
      <rect x="${DX - 190}" y="${y}" width="380" height="30" rx="6" fill="#8a5430"/><path d="M${DX - 170} ${y + 30} L${DX - 180} ${ZEMIN} M${DX + 170} ${y + 30} L${DX + 180} ${ZEMIN}" stroke-width="16" stroke="#5a3418"/>
      <g id="mhDelil" transform="translate(${DX} ${y})"><g class="dl">
        <path d="M-130 0 L-120 -230 L120 -230 L130 0Z" fill="#e8f4fa" fill-opacity=".55" stroke="#8aa4b4" stroke-width="5"/>
        <rect x="-126" y="-244" width="252" height="22" rx="4" fill="#c9302a" stroke="#2a1a10" stroke-width="4"/>
        <g transform="translate(0 -110)">
          <path d="M-92 -70 L92 -70 L100 60 L20 60 L0 -10 L-20 60 L-100 60Z" fill="#3a6ab8" stroke="#2a1a10" stroke-width="5"/>
          <g stroke="#f4f1ea" stroke-width="9">${[-70, -40, -10, 20, 50, 80].map(dx => `<line x1="${dx}" y1="-66" x2="${dx * 1.06}" y2="56"/>`).join("")}</g>
          <path d="M-92 -70 L92 -70 L92 -50 L-92 -50Z" fill="#f4f1ea" stroke="#2a1a10" stroke-width="4"/>
          <path d="M-10 -60 Q0 -40 10 -60" stroke="#c9302a" stroke-width="4" fill="none"/>
          <path d="M-92 -70 L92 -70 L100 60 L20 60 L0 -10 L-20 60 L-100 60Z" fill="none" stroke="#2a1a10" stroke-width="5"/></g>
        <path d="M-110 -200 Q-60 -220 -20 -200" stroke="#fff" stroke-width="8" fill="none" opacity=".7"/>
        <g class="etk" transform="translate(-110 -290) rotate(-8)"><path d="M160 10 Q190 40 200 30" stroke="#2a1a10" stroke-width="3" fill="none"/>
          <rect x="-10" y="-30" width="170" height="80" rx="8" fill="#fff" stroke="#c9302a" stroke-width="6"/>
          <text x="75" y="0" text-anchor="middle" ${F} font-size="26" fill="#c9302a" stroke="none">DELİL NO: 1</text>
          <text x="75" y="34" text-anchor="middle" ${F} font-size="24" fill="#2a1a10" stroke="none">ŞORT</text></g></g></g></g>`;
  }
  function seyirci(i, x, y, sc) {   // izleyici: farklı tipler; göz kırpar, tepki verir (ağız: .sa düz / .so şaşkın / .sg gülen)
    const tipler = [
      { ten: "#f0c4a0", sac: "#f2c744", tip: "kadinUzun", ust: "#e8463a" },
      { ten: "#e0a878", sac: "#3a2418", tip: "biyik", ust: "#3a6ab8" },
      { ten: "#f3c9a6", sac: "#4aa8e8", tip: "kadinKisa", ust: "#f2c744" },
      { ten: "#c48a5c", sac: "#1a1a20", tip: "sakal", ust: "#4ab04a" },
      { ten: "#efc39c", sac: "#b4b4ba", tip: "kel", ust: "#8a5a9a" },
      { ten: "#f0c4a0", sac: "#e8a030", tip: "kadinTopuz", ust: "#2bb3a3" },
      { ten: "#e0a878", sac: "#5a3a28", tip: "kasket", ust: "#c9661e" },
      { ten: "#f3c9a6", sac: "#4aa8e8", tip: "kadinUzun", ust: "#e85a9a" },
      { ten: "#d8a47e", sac: "#2a1a10", tip: "gozluk", ust: "#5a6a7a" },
      { ten: "#f0c4a0", sac: "#f2c744", tip: "kadinKisa", ust: "#3a9ad8" },
    ];
    const T = tipler[i % tipler.length], c = 'stroke="#2a1a10" stroke-width="5" stroke-linejoin="round"';
    let arkaS = "", onS = "", ek = "";
    if (T.tip === "kadinUzun") arkaS = `<path ${c} d="M-58 -10 Q-70 70 -50 110 L50 110 Q70 70 58 -10Z" fill="${T.sac}"/>`;
    if (T.tip.startsWith("kadin")) onS = `<path ${c} d="M-56 10 Q-64 -64 0 -66 Q64 -64 56 10 Q46 -24 20 -34 Q-10 -20 -40 -30 Q-52 -10 -56 10Z" fill="${T.sac}"/>`;
    if (T.tip === "kadinTopuz") onS += `<circle ${c} cx="0" cy="-70" r="22" fill="${T.sac}"/>`;
    if (T.tip === "biyik" || T.tip === "gozluk" || T.tip === "sakal") onS = `<path ${c} d="M-54 -6 Q-60 -62 0 -64 Q60 -62 54 -6 Q40 -40 0 -44 Q-40 -40 -54 -6Z" fill="${T.sac}"/>`;
    if (T.tip === "kel") { onS = `<path ${c} d="M-54 0 Q-60 -30 -50 -40 L-44 4Z M54 0 Q60 -30 50 -40 L44 4Z" fill="${T.sac}"/>`; ek += `<ellipse cx="-14" cy="-40" rx="18" ry="7" fill="#fff" opacity=".5"/>`; }
    if (T.tip === "kasket") onS = `<path ${c} d="M-58 -10 Q-60 -66 0 -68 Q60 -66 60 -10 Q20 -26 -58 -10Z" fill="#6a5a48"/><path ${c} d="M-58 -10 Q10 -26 60 -10 Q80 -4 88 6 Q40 -4 -58 0Z" fill="#54463a"/>`;
    if (T.tip === "biyik") ek += `<path ${c} stroke-width="3" d="M-26 22 Q-12 12 0 18 Q12 12 26 22 Q12 30 0 24 Q-12 30 -26 22Z" fill="${T.sac}"/>`;
    if (T.tip === "sakal") ek += `<path ${c} stroke-width="3" d="M-50 10 Q-46 62 0 70 Q46 62 50 10 Q40 40 20 38 Q0 50 -20 38 Q-40 40 -50 10Z" fill="${T.sac}"/>`;
    if (T.tip === "gozluk") ek += `<g fill="#fff" fill-opacity=".25" stroke="#2a1a10" stroke-width="4"><circle cx="-20" cy="-4" r="15"/><circle cx="20" cy="-4" r="15"/></g><line x1="-5" y1="-4" x2="5" y2="-4" stroke="#2a1a10" stroke-width="4"/>`;
    return `<g class="sy" data-i="${i}" transform="translate(${x} ${y}) scale(${sc})"><g class="syk">
      ${arkaS}<path ${c} d="M-74 150 Q-74 76 0 74 Q74 76 74 150Z" fill="${T.ust}"/>
      <ellipse ${c} cx="0" cy="6" rx="52" ry="58" fill="${T.ten}"/>
      <circle cx="-20" cy="-4" r="6" fill="#2a1a10" class="gz"/><circle cx="20" cy="-4" r="6" fill="#2a1a10" class="gz"/>
      <path class="kp" d="M-30 -6 L-10 -6 M10 -6 L30 -6" stroke="#2a1a10" stroke-width="4" opacity="0"/>
      <path d="M-30 -22 Q-20 -28 -10 -22 M10 -22 Q20 -28 30 -22" stroke="#2a1a10" stroke-width="4" fill="none"/>
      <circle cx="-30" cy="18" r="9" fill="#e88a8a" opacity=".35"/><circle cx="30" cy="18" r="9" fill="#e88a8a" opacity=".35"/>
      <path class="sa" d="M-12 32 Q0 38 12 32" stroke="#2a1a10" stroke-width="4" fill="none"/>
      <ellipse class="so" cx="0" cy="34" rx="8" ry="11" fill="#5a1a14" opacity="0"/>
      <path class="sg" d="M-18 28 Q0 50 18 28Z" fill="#5a1a14" stroke="#2a1a10" stroke-width="3" opacity="0"/>
      ${onS}${ek}</g></g>`;
  }
  function sanikArka() {   // izleyici sıraları (yüzlü, farklı tipler) ve parmaklık (sanığın arkasında)
    const kisiler = [];
    for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) kisiler.push(seyirci(r * 9 + i + r * 3, 2040 + i * 140 + r * 70, 900 + r * 90, 0.82 + r * 0.06));
    return `<g ${C} stroke-width="4">
      <rect x="1960" y="990" width="1300" height="40" rx="6" fill="#6e4024"/>
      ${kisiler.slice(0, 9).join("")}
      <rect x="1960" y="1080" width="1300" height="40" rx="6" fill="#6e4024"/>
      ${kisiler.slice(9).join("")}
      <rect x="1960" y="1180" width="1300" height="30" fill="#8a5430"/>
      ${Array.from({ length: 22 }, (_, i) => `<rect x="${1980 + i * 58}" y="1210" width="20" height="250" fill="#7a4a2a"/>`).join("")}
      <rect x="1960" y="1440" width="1300" height="20" fill="#5a3418"/></g>`;
  }
  function sanikOn() {   // sanık kürsüsü (Eda'nın önünde)
    const y = EY + 560 * S;
    return `<g ${C}>
      <path d="M${EX - 200} ${y} L${EX + 200} ${y} L${EX + 180} ${ZEMIN} L${EX - 180} ${ZEMIN}Z" fill="#6e4024"/>
      <rect x="${EX - 230}" y="${y - 30}" width="460" height="40" rx="8" fill="#8a5430"/>
      <rect x="${EX - 150}" y="${y + 50}" width="300" height="${ZEMIN - y - 100}" rx="6" fill="#7a4a2a" stroke="#4a2a16" stroke-width="4"/>
      <rect x="${EX - 90}" y="${y + 90}" width="180" height="60" rx="8" fill="#e8d49a" stroke="#8a6a1a" stroke-width="5"/>
      <text x="${EX}" y="${y + 133}" text-anchor="middle" ${F} font-size="38" fill="#3a2010" stroke="none">SANIK</text>
      <g transform="translate(${EX + 120} ${y - 30})"><ellipse cx="0" cy="0" rx="30" ry="9" fill="#2a2a30"/><path d="M0 0 Q6 -90 -50 -150" stroke="#2a2a30" stroke-width="7" fill="none"/><ellipse cx="-54" cy="-156" rx="13" ry="19" fill="#3a3a44" transform="rotate(-45 -54 -156)"/></g></g>`;
  }
  function zemin() {
    const k = [];
    for (let r = 0; r < 34; r++) for (let c = -6; c < 30; c++) k.push(`<rect x="${c * 140 + (r % 2) * 70}" y="${ZEMIN + r * 90}" width="140" height="90" fill="${(c + r) % 2 ? "#e6dccb" : "#d4c6ae"}"/>`);
    return `<g stroke="#bfae92" stroke-width="2">${k.join("")}</g>`;
  }
  function tokmakYakin() {   // tokmak yakın planı: masa yüzeyi, ses bloğu, cüppe kolu ve el
    return `<g transform="translate(${TX} ${TY})">
      <rect x="-900" y="-1300" width="1800" height="2600" fill="#4a2a16"/>
      <rect x="-900" y="-1300" width="1800" height="1200" fill="#3a2010"/>
      <g opacity=".25" stroke="#2a1408" stroke-width="6">${Array.from({ length: 12 }, (_, i) => `<path d="M-900 ${-60 + i * 90} Q0 ${-40 + i * 90} 900 ${-70 + i * 90}"/>`).join("")}</g>
      <ellipse cx="0" cy="200" rx="260" ry="60" fill="#2a1408" opacity=".5"/>
      <g ${C}><ellipse cx="0" cy="190" rx="240" ry="56" fill="#5a3418"/><rect x="-236" y="90" width="472" height="100" fill="#7a4a2a"/><ellipse cx="0" cy="90" rx="236" ry="54" fill="#8a5430"/>
        <ellipse cx="0" cy="90" rx="150" ry="32" fill="none" stroke="#a06a3e" stroke-width="5"/></g>
      <g id="mhTokmak"><g ${C}>
        <rect x="-40" y="-60" width="560" height="56" rx="24" fill="#8a5430"/>
        <rect x="-170" y="-150" width="200" height="236" rx="40" fill="#6a3a1c"/><rect x="-170" y="-80" width="200" height="22" fill="#c9a24a"/><rect x="-170" y="10" width="200" height="22" fill="#c9a24a"/>
        <path d="M420 -110 Q470 -130 540 -110 L580 40 Q520 70 450 50Z" fill="#efc39c"/><path d="M430 -96 Q400 -60 420 -20 M440 -10 Q410 20 440 50" stroke="#d6a47c" stroke-width="5" fill="none"/>
        <path d="M520 -170 L900 -260 L960 80 L560 90Z" fill="#1d1d24"/><path d="M520 -170 L560 90" stroke="#b01f2a" stroke-width="22"/></g></g>
      <g id="mhTakCizgi" opacity="0" stroke="#fff4c8" stroke-width="14" stroke-linecap="round">${[-150, -110, -70, 70, 110, 150].map((a, i) => { const r = a * Math.PI / 180; return `<line x1="${(Math.sin(r) * 300).toFixed(0)}" y1="${(60 - Math.cos(r) * 180).toFixed(0)}" x2="${(Math.sin(r) * 420).toFixed(0)}" y2="${(60 - Math.cos(r) * 260).toFixed(0)}"/>`; }).join("")}</g></g>`;
  }
  // ---------------- arayüz ----------------
  const yazi = (id, x, y, t, fs, renk, rot) => `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><text x="0" y="0" text-anchor="middle" ${F} font-size="${fs}" fill="${renk}" stroke="#2a1a10" stroke-width="${Math.round(fs / 10)}" paint-order="stroke" transform="rotate(${rot})">${t}</text></g>`;
  function isimSVG() {   // SEDA → S üstü çizilir → EDA ✓
    return `<g id="mhIsim" opacity="0" transform="translate(540 1220)">
      <rect x="-330" y="-110" width="660" height="200" rx="30" fill="#1a1a24" fill-opacity=".72" stroke="#fff" stroke-width="6"/>
      <g ${F} font-size="150" text-anchor="middle" stroke="#2a1a10" stroke-width="14" paint-order="stroke">
        <g id="mhS"><text x="-180" y="48" fill="#fff">S</text><path id="mhSCiz" d="M-250 -60 L-110 60" stroke="#e8302a" stroke-width="20" stroke-linecap="round" opacity="0"/></g>
        <g id="mhEDA"><text x="60" y="48" fill="#fff">EDA</text></g></g>
      <g id="mhTik" opacity="0"><circle cx="270" cy="-100" r="44" fill="#2a9a4a" stroke="#fff" stroke-width="6"/><path d="M248 -100 L264 -84 L292 -118" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/></g></g>`;
  }
  function delilEtiket() {
    return `<g id="mhDelilUI" opacity="0" transform="translate(540 1500)"><g transform="rotate(-4)">
      <rect x="-300" y="-64" width="600" height="128" rx="16" fill="#fff" fill-opacity=".92" stroke="#c9302a" stroke-width="10"/>
      <text x="0" y="24" text-anchor="middle" ${F} font-size="68" fill="#c9302a">DELİL NO: 1</text></g></g>`;
  }

  window.mahkemeKur = (ids, sahne) => {
    const arka = el("arkaMahkeme");
    arka.style.display = sahne === "mahkeme" ? "" : "none";
    arka.innerHTML = "";
    if (sahne !== "mahkeme") return;
    arka.innerHTML = `<defs><g id="mhDunya">${duvar()}${pencere(-260)}${pencere(2780)}${lambalar()}${isiklar()}
        <circle cx="1700" cy="120" r="66" fill="#fff" stroke="#2a1a10" stroke-width="8"/><line id="mhSaatY" x1="1700" y1="120" x2="1700" y2="80" stroke="#2a1a10" stroke-width="8" stroke-linecap="round"/><line id="mhSaatK" x1="1700" y1="120" x2="1730" y2="132" stroke="#2a1a10" stroke-width="6" stroke-linecap="round"/>
        ${kursu()}${bayrak(300)}${sanikArka()}${zemin()}${katip()}${delil()}
        <g id="mhKarH"></g>${kursuOn()}<g id="mhKarE"></g>${sanikOn()}${tozlar()}${tokmakYakin()}</g></defs>
      <rect x="-200" y="-200" width="1480" height="2320" fill="#1a120c"/>
      ${[0, 1].map(i => `<clipPath id="mhK${i}"><rect id="mhKR${i}" x="0" y="0" width="0" height="0"/></clipPath>
        <g clip-path="url(#mhK${i})"><use id="mhU${i}" href="#mhDunya"/></g>`).join("")}
      <rect id="mhCizgi" x="0" y="954" width="1080" height="12" fill="#1a120c" opacity="0"/>
      <rect id="mhFlas" x="-200" y="-200" width="1480" height="2320" fill="#fff" opacity="0"/>
      <g id="mhUI">${isimSVG()}${delilEtiket()}${yazi("mhTak", 540, 700, "TAK!", 190, "#f2c744", -8)}</g>`;
    if (el("hakim")) el("mhKarH").appendChild(el("hakim"));
    if (el("eda")) el("mhKarE").appendChild(el("eda"));
  };

  function panelKoy(i, p) {
    const r = el("mhKR" + i), u = el("mhU" + i);
    if (!p) { r.setAttribute("width", 0); r.setAttribute("height", 0); return; }
    const [x, y, w, h] = p.r, [cx, cy, z] = p.k;
    r.setAttribute("x", x); r.setAttribute("y", y); r.setAttribute("width", w); r.setAttribute("height", h);
    u.setAttribute("transform", `translate(${(x + w / 2).toFixed(1)} ${(y + h / 2).toFixed(1)}) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`);
  }
  const TAM = [0, 0, 1080, 1920], UST = [0, 0, 1080, 954], ALT = [0, 966, 1080, 954];
  function ayakta(r, x, y, egim = 0) {
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${S})`);
    r.bacakKok.forEach(b => b && (b.style.display = ""));
    r.bacakKok[0].setAttribute("transform", `translate(-60 760)`); r.bacakKok[1].setAttribute("transform", `translate(60 760)`);
    for (const b of [r.bacakSol, r.bacakSag]) { b.uyluk.setAttribute("transform", "rotate(0)"); b.diz.setAttribute("transform", "translate(0 230) rotate(0)"); }
  }
  const goster = (id, o, sc = 1, ek = "") => { const e = el(id); if (!e) return; e.setAttribute("opacity", Math.max(0, Math.min(1, o)).toFixed(3));
    const m = e.getAttribute("transform").match(/translate\([^)]*\)/)[0]; e.setAttribute("transform", `${m} scale(${sc.toFixed(3)})${ek}`); };
  const pp = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * 0.3 - (1 - u) * 0.5;
  // kamera: kafa ekranın ~%30'unda, yavaş yaklaşma + hafif el kamerası salınımı
  const yakin = (x, ky, s, z0, t) => { const z = z0 * (1 + 0.04 * Math.min(s, 3)); return [x + Math.sin(t * 0.9) * 6 / z, ky + 420 / z + Math.sin(t * 1.3) * 5 / z, z]; };
  const hakimYakin = (s, t, z0 = 2.3) => yakin(HX, HY, s, z0, t);
  const edaYakin = (s, t, z0 = 2.3) => yakin(EX, EY, s, z0, t);
  const GENIS = [1580, 760, 0.46];

  window.mahkemeKare = (a, xi) => {
    if (a.sahne !== "mahkeme") return 0;
    const e = a.efekt || {}, s = e.t ?? 0, ad = e.ad || "mh_hakim", R = KARE_REF, t = a.t;
    const H = R.hakim, E = R.eda;
    let sars = 0;
    if (H) ayakta(H, HX, HY);
    if (E) ayakta(E, EX, EY);
    // bayrak dalgalanır, toz uçuşur, saat işler
    el("mhBayrak").querySelector(".dalga").setAttribute("transform", `skewY(${(Math.sin(t * 1.6) * 2).toFixed(2)})`);
    el("mhToz").querySelectorAll(".tz").forEach((c, i) => {
      const x = +c.dataset.x + Math.sin(t * 0.4 + i) * 40, y = +c.dataset.y - ((t * (12 + (i % 5) * 4)) % 300) + 150;
      c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1));
    });
    el("mhIsik").setAttribute("opacity", (0.14 + Math.sin(t * 0.7) * 0.03).toFixed(3));
    el("mhSaatK").setAttribute("transform", `rotate(${(t * 6) % 360} 1700 120)`);
    // hakimin gözlüğü: "Yani şortum nerede dediği için mi" → burnunun ucuna kayar, üstünden bakar
    if (H) {
    const gz = H.g.querySelector(".gozluk");
      const kay = ad === "mh_hakim" ? ar(0.2, 0.7, s) : ad === "mh_isim" || ad === "mh_beraat" ? 1 : 0;
      if (gz) gz.setAttribute("transform", `translate(0 ${(-34 + kay * 22).toFixed(1)})`);
      if (ad === "mh_hakim") H.kafa.setAttribute("transform", `rotate(${(-4 * ar(0.2, 0.7, s)).toFixed(2)} 0 160)`);
      if (ad === "mh_beraat") { const v = s < 0.7 ? Math.sin(s / 0.7 * Math.PI) : 0; H.kafa.setAttribute("transform", `translate(0 ${(v * 18).toFixed(1)})`); }
    }
    // Eda: "Hayır, benim ismim Eda" → hafifçe başını yana eğer
    if (E && ad === "mh_isim") E.kafa.setAttribute("transform", `rotate(${(5 * ar(1.6, 2.0, s)).toFixed(2)} 0 160)`);

    // ---- kamera planları ----
    let P;
    switch (ad) {
      case "mh_acilis": {   // geniş açılış → hakime doğru yavaş ve kesintisiz yaklaşma
        const u = ar(1.0, 2.8, s), hk = hakimYakin(0, t, 2.1);
        P = [{ r: TAM, k: [L2(GENIS[0], hk[0], u), L2(GENIS[1], hk[1], u), GENIS[2] * Math.pow(hk[2] / GENIS[2], u)] }]; break;
      }
      case "mh_eda": P = [{ r: TAM, k: edaYakin(s, t, 2.2) }]; break;
      case "mh_delil": P = [{ r: UST, k: [EX + Math.sin(t * 0.9) * 3, EY + 150 / 2.0, 2.0 * (1 + 0.04 * s)] }, { r: ALT, k: [DX, ZEMIN - 470 + Math.sin(t) * 3, 2.2 * (1 + 0.05 * s)] }]; break;
      case "mh_hakim": P = [{ r: TAM, k: hakimYakin(s, t, 2.3) }]; break;
      case "mh_isim": P = [{ r: TAM, k: edaYakin(s, t, 2.5) }]; break;
      case "mh_beraat": {
        if (s < 0.75) P = [{ r: TAM, k: hakimYakin(0, t, 2.9) }];
        else if (s < 1.5) P = [{ r: TAM, k: [TX + 60, TY + 60, 0.95 + 0.06 * (s - 0.75)] }];
        else { const u = ar(1.5, 2.4, s); P = [{ r: TAM, k: [L2(HX + 300, 1400, u), L2(760, 720, u), L2(0.75, 0.5, u)] }]; }
        break;
      }
      case "kapanis": P = [{ r: TAM, k: [1400, 720, 0.5] }]; break;
      default: P = [{ r: TAM, k: hakimYakin(s, t) }];
    }
    for (let i = 0; i < 2; i++) panelKoy(i, P[i]);
    el("mhCizgi").setAttribute("opacity", P.length > 1 ? 1 : 0);

    // ---- şakalar / grafikler ----
    // delil poşeti: "şortum" denince parlar, DELİL NO: 1 etiketi düşer
    const dl = ad === "mh_delil" ? ar(0.35, 0.6, s) : 0;
    el("mhDelil").querySelector(".dl").setAttribute("transform", ad === "mh_delil" ? `rotate(${(Math.sin(t * 2) * 1.2).toFixed(2)})` : "");
    goster("mhDelilUI", 0);
    el("mhDelil").querySelector(".etk").setAttribute("transform", `translate(-110 -290) rotate(-8) translate(75 10) scale(${(1 + 0.25 * dl + (dl > 0.99 ? Math.sin(t * 6) * 0.04 : 0)).toFixed(3)}) translate(-75 -10)`);
    // SEDA → EDA
    const ib = ad === "mh_isim" ? ar(0.9, 1.2, s) : 0;
    goster("mhIsim", ib, 0.6 + 0.4 * pp(ad === "mh_isim" ? ar(0.9, 1.3, s) : 0));
    const ciz = ad === "mh_isim" ? ar(1.75, 1.95, s) : 0, dus = ad === "mh_isim" ? ar(2.05, 2.5, s) : 0;
    el("mhSCiz").setAttribute("opacity", ciz > 0 ? 1 : 0);
    el("mhSCiz").setAttribute("stroke-dasharray", `${(186 * ciz).toFixed(1)} 400`);
    el("mhS").setAttribute("transform", `translate(${(-30 * dus).toFixed(1)} ${(260 * dus * dus).toFixed(1)}) rotate(${(-40 * dus).toFixed(1)} -180 0)`);
    el("mhS").setAttribute("opacity", (1 - dus).toFixed(3));
    el("mhEDA").setAttribute("transform", `translate(${(-60 * ar(2.2, 2.5, s)).toFixed(1)} 0)`);
    el("mhEDA").querySelector("text").setAttribute("fill", dus > 0.6 ? "#f2c744" : "#fff");
    el("mhTik").setAttribute("opacity", dus > 0.8 ? 1 : 0);
    el("mhTik").setAttribute("transform", `translate(270 -100) scale(${pp(ar(2.35, 2.55, s)).toFixed(3)}) translate(-270 100)`);
    // tokmak: kalkar, iner, TAK!
    const ti = s - 0.75, tok = el("mhTokmak");
    let ang = 26;
    if (ad === "mh_beraat" && ti >= 0) ang = ti < 0.25 ? L2(26, 40, ar(0, 0.25, ti)) : ti < 0.36 ? L2(40, 0, ar(0.25, 0.36, ti)) : 0;
    tok.setAttribute("transform", `rotate(${ang.toFixed(2)} 520 -30)`);
    const vur = ad === "mh_beraat" && ti >= 0.36;
    const vu = vur ? ti - 0.36 : -1;
    el("mhTakCizgi").setAttribute("opacity", vu >= 0 && vu < 0.35 ? 1 - vu / 0.35 : 0);
    const [to, tc] = vu >= 0 && vu < 1.2 ? [vu < 0.9 ? 1 : 1 - (vu - 0.9) / 0.3, 0.5 + 0.6 * Math.min(1, vu * 6)] : [0, 1];
    goster("mhTak", to, tc);
    el("mhFlas").setAttribute("opacity", vu >= 0 && vu < 0.12 ? (0.55 * (1 - vu / 0.12)).toFixed(3) : 0);
    if (vu >= 0 && vu < 0.3) sars = 14 * (1 - vu / 0.3);
    // izleyiciler: ara ara göz kırpar, sallanır; "Eda" anında şaşırır, "Beraat!"te güler
    document.querySelectorAll("#mhDunya .sy").forEach(g => {
      const i = +g.dataset.i, kirp = ((t + i * 0.37) % 3.4) < 0.12;
      g.querySelectorAll(".gz").forEach(z => z.setAttribute("opacity", kirp ? 0 : 1)); g.querySelector(".kp").setAttribute("opacity", kirp ? 1 : 0);
      const sok = (ad === "mh_isim" && s > 2.0) || (ad === "mh_beraat" && s < 1.5) || (ad === "mh_hakim" && s > 2.2 && i % 3 === 0);
      const gul = (ad === "mh_beraat" && s >= 1.5) || ad === "kapanis" || (ad === "mh_delil" && i % 2 === 0 && s > 1.0);
      g.querySelector(".sa").setAttribute("opacity", sok || gul ? 0 : 1); g.querySelector(".so").setAttribute("opacity", sok && !gul ? 1 : 0); g.querySelector(".sg").setAttribute("opacity", gul ? 1 : 0);
      const zip = gul ? Math.abs(Math.sin(t * 7 + i)) * 10 : 0;
      g.querySelector(".syk").setAttribute("transform", `translate(0 ${(-zip).toFixed(1)}) rotate(${(Math.sin(t * 0.8 + i * 1.7) * 3).toFixed(2)})`);
    });
    // katip ekranı: yazı satırları kayar
    el("mhEkranYazi").setAttribute("transform", `translate(0 ${(-((t * 6) % 24)).toFixed(1)})`);
    return sars;
  };
})();
