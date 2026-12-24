// Stand-up hikâyesi "Narkoz bana işlemedi": iki sahne.
//  nz_ameliyat — ameliyathane: masada oturan tombul çocuk (sisko), iğne vuran hemşire, sonradan gelen doçent,
//                iki asistan, ilaç dolabı (yeşil şişe), kalp monitörü
//  nz_koridor  — sedyede giden çocuk, yanında yürüyen doçent; akan koridor, "fil devrilir" balonu
// Replik numaraları (a.replik) bölümün senaryosuna göredir: bolumler/034-narkoz.  sahne.html: narkozKur / narkozKare
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const el = id => document.getElementById(id);
  const rnd = i => { const x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return x - Math.floor(x); };
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  const pp = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * 0.3 - (1 - u) * 0.5;   // pıt diye büyüme
  const SAHNELER = ["nz_ameliyat", "nz_koridor"];
  const kolKoy = (k, ust, alt) => { k.ust.setAttribute("transform", `rotate(${ust.toFixed(1)})`); k.alt.setAttribute("transform", `translate(0 165) rotate(${alt.toFixed(1)})`); };
  const goster = (id, o, sc = 1) => { const e = el(id); if (!e) return; e.setAttribute("opacity", Math.max(0, Math.min(1, o)).toFixed(3));
    const m = e.getAttribute("transform").match(/translate\([^)]*\)/)[0]; e.setAttribute("transform", `${m} scale(${sc.toFixed(3)})`); };
  // hap şeklinde etiket
  const etiket = (id, x, y, t, fs, renk, zemin, rot = 0) => { const w = Math.round(t.length * fs * 0.6 + fs * 1.4);
    return `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><g transform="rotate(${rot})"><rect x="${-w / 2}" y="${-fs * 0.95}" width="${w}" height="${fs * 1.6}" rx="${fs * 0.5}" fill="${zemin}" stroke="#2a1a10" stroke-width="5"/>
      <text x="0" y="${(fs * 0.36).toFixed(0)}" text-anchor="middle" ${F} font-size="${fs}" fill="${renk}">${t}</text></g></g>`; };
  // patlama yıldızı + yazı
  const patlama = (id, x, y, t, fs, renk, zemin, r = 120) => { const n = 12, d = Array.from({ length: n * 2 }, (_, i) => { const a = i / (n * 2) * Math.PI * 2, rr = i % 2 ? r * 0.62 : r;
      return `${(Math.cos(a) * rr * 1.25).toFixed(1)} ${(Math.sin(a) * rr * 0.8).toFixed(1)}`; }).join(" L");
    return `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><path d="M${d}Z" fill="${zemin}" stroke="#2a1a10" stroke-width="6" stroke-linejoin="round"/>
      <text x="0" y="${(fs * 0.36).toFixed(0)}" text-anchor="middle" ${F} font-size="${fs}" fill="${renk}" stroke="#2a1a10" stroke-width="${Math.round(fs / 9)}" paint-order="stroke">${t}</text></g>`; };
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
  // yürürken bacaklar adım atar
  function adim(r, faz, genlik = 1) {
    const a = Math.sin(faz) * 22 * genlik;
    if (r.bacakSol.uyluk) r.bacakSol.uyluk.setAttribute("transform", `rotate(${a.toFixed(1)})`);
    if (r.bacakSag.uyluk) r.bacakSag.uyluk.setAttribute("transform", `rotate(${(-a).toFixed(1)})`);
    if (r.bacakSol.diz) r.bacakSol.diz.setAttribute("transform", `rotate(${Math.max(0, -a * 0.8).toFixed(1)})`);
    if (r.bacakSag.diz) r.bacakSag.diz.setAttribute("transform", `rotate(${Math.max(0, a * 0.8).toFixed(1)})`);
  }
  function esyaGoster(r, ad, ust, alt) {
    if (!r) return;
    Object.entries(r.esyaTurleri).forEach(([n, g]) => g.setAttribute("opacity", n === ad ? 1 : 0));
    if (ad) { kolKoy(r.kolSol, ust, alt); r.esya.setAttribute("transform", `rotate(${(-(ust + alt)).toFixed(1)})`); }
  }
  // kamera: odak noktası (fx, fy) ve yakınlık
  const kamera = (id, fx, fy, z) => el(id).setAttribute("transform", `translate(540 960) scale(${z.toFixed(4)}) translate(${(-fx).toFixed(1)} ${(-fy).toFixed(1)})`);

  // ilaç şişesi
  const sise = (x, y, renk, sc = 1, cls = "") => `<g class="${cls}" transform="translate(${x} ${y}) scale(${sc})">
      <path d="M-22 0 L-22 -70 Q-22 -84 -10 -90 L-10 -110 L10 -110 L10 -90 Q22 -84 22 -70 L22 0Z" fill="${renk}" stroke="#2a1a10" stroke-width="5" stroke-linejoin="round"/>
      <rect x="-14" y="-122" width="28" height="16" rx="4" fill="#e8e8ec" stroke="#2a1a10" stroke-width="4"/>
      <rect x="-16" y="-60" width="32" height="34" rx="3" fill="#fff" opacity=".85"/><path d="M-10 -50 L10 -50 M-10 -40 L6 -40" stroke="#6a6a72" stroke-width="3"/>
      <path d="M-14 -80 L-14 -6" stroke="#fff" stroke-width="5" opacity=".35"/></g>`;

  // =============================== AMELİYATHANE ===============================
  function ameliyathane() {
    const renkler = [["#e84a5a", "#4a8ae8", "#f2c744", "#9a5ae8", "#e8884a"], ["#4ac8e8", "#e84a9a", "GREEN", "#f2c744", "#e84a5a"], ["#9a5ae8", "#e8884a", "#4a8ae8", "#e84a5a", "#4ac8e8"]];
    return `<g ${C}>
      <rect x="-400" y="-400" width="1880" height="2700" fill="#d6ebe4" stroke="none"/>
      <g stroke="#c2dcd4" stroke-width="4">${Array.from({ length: 22 }, (_, i) => `<line x1="${-400 + i * 90}" y1="-400" x2="${-400 + i * 90}" y2="1330"/>`).join("")}${Array.from({ length: 20 }, (_, i) => `<line x1="-400" y1="${-400 + i * 90}" x2="1480" y2="${-400 + i * 90}"/>`).join("")}</g>
      <rect x="-400" y="1320" width="1880" height="1000" fill="#b8ccc6" stroke="none"/><rect x="-400" y="1316" width="1880" height="16" fill="#9ab4ac" stroke="none"/>
      <g stroke="#a8c0b8" stroke-width="3">${Array.from({ length: 12 }, (_, i) => `<line x1="${540 + (i - 6) * 60}" y1="1332" x2="${540 + (i - 6) * 300}" y2="2300"/>`).join("")}</g>
      <!-- ameliyat lambası -->
      <g transform="translate(540 120)"><line x1="0" y1="-500" x2="0" y2="40" stroke-width="16"/>
        <ellipse cx="0" cy="80" rx="190" ry="70" fill="#e8eef0"/><ellipse cx="0" cy="96" rx="150" ry="44" fill="#fffbe0" stroke-width="4"/>
        ${[-90, -30, 30, 90].map(x => `<circle cx="${x}" cy="96" r="20" fill="#fff6b0" stroke-width="3"/>`).join("")}
        <path d="M-150 110 L-420 1100 L420 1100 L150 110Z" fill="#fffbe0" opacity=".16" stroke="none"/></g>
      <!-- kalp monitörü -->
      <g id="nzMonitor" transform="translate(170 520)"><line x1="0" y1="90" x2="0" y2="800" stroke-width="12"/><path d="M-60 800 L60 800" stroke-width="12"/>
        <rect x="-130" y="-100" width="260" height="190" rx="16" fill="#3a4450"/><rect x="-112" y="-84" width="224" height="150" rx="8" fill="#0e1a14"/>
        <path class="ekg" d="" stroke="#3ae86a" stroke-width="5" fill="none"/><text class="bpm" x="96" y="-50" text-anchor="end" ${F} font-size="34" fill="#3ae86a" stroke="none">88</text>
        <circle class="led" cx="-92" cy="-62" r="7" fill="#e8302a" stroke="none"/></g>
      <!-- ilaç dolabı -->
      <g id="nzDolap" transform="translate(880 380)"><rect x="-200" y="-40" width="400" height="760" rx="14" fill="#f4f6f8"/>
        <rect x="-180" y="-20" width="175" height="720" rx="8" fill="#e4f2f4"/><rect x="5" y="-20" width="175" height="720" rx="8" fill="#e4f2f4"/>
        ${[160, 400, 640].map((y, r) => `<rect x="-184" y="${y}" width="368" height="14" fill="#c8d0d8"/>
          ${renkler[r].map((c, i) => c === "GREEN" ? `<g id="nzYesilSise"><ellipse cx="${-140 + i * 70}" cy="${y - 55}" rx="60" ry="80" fill="#6aff5a" opacity="0" class="hale" stroke="none"/>${sise(-140 + i * 70, y, "#3ad13a", 1.0, "sv")}</g>` : sise(-140 + i * 70, y, c, 0.9)).join("")}`).join("")}
        <path d="M-160 0 L-60 0 L-140 300Z M30 0 L120 0 L40 260Z" fill="#fff" opacity=".35" stroke="none"/>
        <circle cx="-14" cy="340" r="9" fill="#9aa4ac"/><circle cx="14" cy="340" r="9" fill="#9aa4ac"/>
        <rect x="-90" y="-100" width="180" height="50" rx="10" fill="#e84a5a"/><text x="0" y="-64" text-anchor="middle" ${F} font-size="32" fill="#fff" stroke="none">İLAÇ</text></g>
      <g id="nzKarArka"></g>
      <!-- ameliyat masası -->
      <g transform="translate(540 0)"><rect x="-70" y="1200" width="140" height="160" fill="#9aa4ac"/><rect x="-200" y="1350" width="400" height="26" rx="10" fill="#7a848c"/>
        <circle cx="-170" cy="1394" r="20" fill="#3a3a44"/><circle cx="170" cy="1394" r="20" fill="#3a3a44"/>
        <rect x="-230" y="1130" width="460" height="74" rx="22" fill="#4a8a9a"/><rect x="-230" y="1130" width="460" height="22" rx="10" fill="#6aaabb" stroke="none"/></g>
      <g id="nzKarMasa"></g>
      <rect x="300" y="1136" width="480" height="78" rx="24" fill="#4a8a9a"/><rect x="300" y="1136" width="480" height="24" rx="12" fill="#6aaabb" stroke="none"/>
      <!-- çocuğun bacakları (masanın kenarından sarkar) -->
      <g id="nzBacaklar">${[[-56, "nzBacakSol"], [56, "nzBacakSag"]].map(([x, id]) => `<g id="${id}" transform="translate(${540 + x} 1180)">
        <ellipse cx="0" cy="20" rx="58" ry="46" fill="#a8c4e0"/>
        <path d="M-40 40 L-36 170 Q-36 190 -14 190 L14 190 Q36 190 36 170 L40 40Z" fill="#a8c4e0"/><rect x="-28" y="176" width="56" height="50" fill="#f0c098"/>
        <path d="M-34 220 Q-40 266 -6 270 L36 270 Q52 266 46 244 L32 222Z" fill="#f4f4f6"/></g>`).join("")}</g>
      <g id="nzKarOn"></g>
    </g>`;
  }
  function ameliyatUst() {   // ekran üstü katman (kameradan bağımsız değil: kamera grubunun içinde, karakterlerin üstünde)
    const bulut = Array.from({ length: 9 }, (_, i) => { const a = i / 9 * Math.PI * 2; return `<circle cx="${(Math.cos(a) * 70).toFixed(0)}" cy="${(Math.sin(a) * 34).toFixed(0)}" r="${40 + (i % 3) * 8}"/>`; }).join("");
    return `
      ${patlama("nzCit", 560, 820, "ÇIT!", 44, "#fff", "#e84a5a", 80)}
      ${patlama("nzTak", 700, 1080, "TAK!", 60, "#2a1a10", "#f2c744", 110)}
      ${etiket("nzDoz", 300, 520, "DOZ: 1", 40, "#fff", "#4a8ae8")}
      ${etiket("nzYas", 540, 470, "15 YAŞINDA", 46, "#2a1a10", "#f2c744", -4)}
      ${etiket("nzDocentMi", 840, 400, "DOÇENT Mİ, NE?", 42, "#fff", "#4a5a8a", -3)}
      ${etiket("nzUzman", 840, 480, "ANESTEZİ UZMANI", 34, "#2a1a10", "#e8eef4", 2)}
      ${etiket("nzUyusmuyor", 540, 540, "UYUŞMUYOR!", 54, "#fff", "#e84a5a", -4)}
      <g id="nzKara" opacity="0" transform="translate(850 380)"><g fill="#3a3a44" stroke="#1a1a20" stroke-width="5">${bulut}</g>
        <g class="cz" stroke="#8a8a94" stroke-width="5" fill="none">${[0, 1, 2].map(i => `<path d="M${-60 + i * 50} -10 q20 -24 30 0 t30 0"/>`).join("")}</g>
        <g class="yag">${Array.from({ length: 6 }, (_, i) => `<path class="d" data-i="${i}" d="M${-70 + i * 28} 40 l-6 18" stroke="#6a8ab4" stroke-width="6" stroke-linecap="round"/>`).join("")}</g></g>
      <g id="nzPeynir" opacity="0" transform="translate(1010 560)"><g transform="rotate(-10)">
        <path d="M-120 -40 L60 -90 L130 -30 L130 70 L-120 110Z" fill="#fbfbf4" stroke="#2a1a10" stroke-width="6" stroke-linejoin="round"/>
        <path d="M-120 -40 L-50 20 L130 -30 M-50 20 L-50 160" stroke="#2a1a10" stroke-width="5" fill="none" opacity=".25"/>
        <g fill="#e8e8dc">${[[0, 40, 14], [70, 10, 10], [-60, 70, 9], [90, 60, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
        <text x="10" y="180" text-anchor="middle" ${F} font-size="54" fill="#fff" stroke="#2a1a10" stroke-width="8" paint-order="stroke">EZİNE</text></g></g>
      ${etiket("nzBembeyaz", 840, 330, "BEMBEYAZ!", 48, "#4a5a8a", "#ffffff", -3)}
      <g id="nzYesilIsik" opacity="0" transform="translate(0 0)"><rect x="-400" y="-400" width="1880" height="2700" fill="#3ad13a" opacity=".28" stroke="none"/>
        <g opacity=".5">${Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<path d="M720 820 L${(720 + Math.cos(a) * 1400).toFixed(0)} ${(820 + Math.sin(a) * 1400).toFixed(0)} L${(720 + Math.cos(a + 0.12) * 1400).toFixed(0)} ${(820 + Math.sin(a + 0.12) * 1400).toFixed(0)}Z" fill="#b8ffb0" stroke="none"/>`; }).join("")}</g></g>
      ${patlama("nzYesil", 540, 430, "YEŞİL!", 62, "#fff", "#2a9a2a", 130)}
      ${patlama("nzFelc", 540, 470, "FELÇ!", 74, "#fff", "#4a4a5a", 140)}
      <g id="nzUnlem" opacity="0">${[[715, 600], [1030, 600]].map(([x, y], i) => `<text class="u" data-i="${i}" x="${x}" y="${y}" text-anchor="middle" ${F} font-size="90" fill="#e84a5a" stroke="#2a1a10" stroke-width="8" paint-order="stroke">!</text>`).join("")}</g>`;
  }

  // =============================== KORİDOR ===============================
  function koridor() {
    return `<g ${C}>
      <rect x="-400" y="-400" width="1880" height="2700" fill="#e4efe8" stroke="none"/>
      <rect x="-400" y="-400" width="1880" height="560" fill="#f4f8f6" stroke="none"/>
      <rect x="-400" y="900" width="1880" height="40" fill="#9ac4b4" stroke="none"/>
      <rect x="-400" y="1320" width="1880" height="1000" fill="#c8d4d0" stroke="none"/><rect x="-400" y="1314" width="1880" height="14" fill="#8aa49c" stroke="none"/>
      <g id="nzAkis">${Array.from({ length: 6 }, (_, i) => `<g class="ak" data-i="${i}">
        <rect x="-150" y="560" width="300" height="760" rx="10" fill="#b8d4e4"/><rect x="-120" y="600" width="240" height="250" rx="8" fill="#e8f4f8"/>
        <path d="M-100 620 L-20 620 L-90 820Z" fill="#fff" opacity=".5" stroke="none"/><circle cx="100" cy="960" r="14" fill="#9aa4ac"/>
        <rect x="-60" y="470" width="120" height="60" rx="10" fill="#fff"/><text x="0" y="514" text-anchor="middle" ${F} font-size="40" fill="#4a6a8a" stroke="none">${101 + i}</text>
        <rect x="-110" y="40" width="220" height="30" rx="12" fill="#fffbe0" stroke-width="4"/></g>`).join("")}</g>
      <g id="nzHizCizgi" stroke="#9ab4ac" stroke-width="6" opacity=".5">${Array.from({ length: 8 }, (_, i) => `<line class="hc" data-i="${i}" x1="0" y1="${1360 + i * 60}" x2="120" y2="${1360 + i * 60}"/>`).join("")}</g>
      <!-- sedye -->
      <g id="nzSedye"><g transform="translate(540 0)"><rect x="-300" y="1220" width="600" height="20" rx="8" fill="#9aa4ac"/>
        <path d="M-260 1240 L-260 1380 M260 1240 L260 1380 M-260 1300 L260 1300" stroke="#7a848c" stroke-width="12" fill="none"/>
        <g class="tek"><circle cx="-260" cy="1400" r="24" fill="#3a3a44"/><path d="M-276 1400 L-244 1400" stroke="#8a8a94" stroke-width="5"/></g>
        <g class="tek"><circle cx="260" cy="1400" r="24" fill="#3a3a44"/><path d="M244 1400 L276 1400" stroke="#8a8a94" stroke-width="5"/></g>
        <rect x="-300" y="1170" width="600" height="60" rx="20" fill="#f4f4f6"/>
        <path d="M-300 1170 L-330 1000 L-310 990 L-276 1170Z" fill="#c8ccd4"/></g></g>
      <g id="nzKarSedye"></g>
      <!-- çarşaf -->
      <path d="M260 1080 Q540 1040 830 1090 L850 1240 L240 1240Z" fill="#f8fbff"/>
      <path d="M330 1110 Q540 1080 780 1120" stroke="#c8d4e4" stroke-width="5" fill="none"/>
      <g id="nzKarYuru"></g>
    </g>`;
  }
  function koridorUst() {
    return `
      <g id="nzOlum" opacity="0" transform="translate(860 420)"><circle r="120" fill="#2a2a34" stroke="#1a1a20" stroke-width="6"/>
        <g transform="translate(-40 0)"><ellipse cx="0" cy="-10" rx="44" ry="48" fill="#f4f4f0" stroke="#2a1a10" stroke-width="5"/><circle cx="-16" cy="-14" r="11" fill="#2a2a34"/><circle cx="16" cy="-14" r="11" fill="#2a2a34"/>
          <path d="M-18 30 L-18 46 M0 32 L0 48 M18 30 L18 46" stroke="#2a1a10" stroke-width="5"/></g>
        <g class="eld" transform="translate(52 10)"><path d="M-30 -30 Q-36 20 0 34 Q36 30 34 -12 Q30 -40 0 -40 Q-24 -40 -30 -30Z" fill="#e84a5a" stroke="#2a1a10" stroke-width="5"/><rect x="-22" y="28" width="44" height="22" rx="6" fill="#fff" stroke="#2a1a10" stroke-width="4"/></g>
        <text x="0" y="170" text-anchor="middle" ${F} font-size="44" fill="#fff" stroke="#2a1a10" stroke-width="8" paint-order="stroke">ÖLÜMLE KAPIŞMA</text></g>
      <g id="nzFil" opacity="0" transform="translate(540 420)">
        <path d="M-280 -190 Q-310 -250 -250 -260 L250 -260 Q310 -250 280 -190 L280 230 Q280 270 240 270 L80 270 L40 330 L30 270 L-240 270 Q-280 270 -280 230Z" fill="#fff" stroke="#2a1a10" stroke-width="6" stroke-linejoin="round"/>
        <g class="fg" transform="translate(0 40) scale(.85)">
          <g class="fb"><ellipse cx="0" cy="0" rx="120" ry="76" fill="#9aa4b4" stroke="#2a1a10" stroke-width="6"/>
            <circle cx="110" cy="-40" r="58" fill="#9aa4b4" stroke="#2a1a10" stroke-width="6"/><path d="M80 -70 Q40 -40 70 10 Q100 -10 100 -40Z" fill="#b8c0cc" stroke="#2a1a10" stroke-width="5"/>
            <path d="M160 -30 Q200 20 180 80 Q170 100 156 86 Q170 40 140 0Z" fill="#9aa4b4" stroke="#2a1a10" stroke-width="6" stroke-linejoin="round"/>
            <circle class="gz" cx="124" cy="-56" r="7" fill="#2a1a10"/><path class="gx" d="M114 -66 L134 -46 M134 -66 L114 -46" stroke="#2a1a10" stroke-width="6" opacity="0"/>
            ${[-80, -30, 30, 80].map(x => `<rect x="${x - 18}" y="50" width="36" height="60" rx="10" fill="#9aa4b4" stroke="#2a1a10" stroke-width="5"/>`).join("")}
            <path d="M-120 -10 Q-150 0 -146 30" stroke="#2a1a10" stroke-width="6" fill="none"/></g>
          <g class="ig" transform="translate(-40 -160) rotate(30)"><rect x="-12" y="-90" width="24" height="90" rx="5" fill="#eef4f8" stroke="#2a1a10" stroke-width="4"/><rect x="-8" y="-70" width="16" height="60" fill="#3ad13a"/><path d="M0 0 L0 40" stroke="#6a7078" stroke-width="5"/></g>
        </g>
        ${patlama("nzGum", 200, -150, "GÜM!", 56, "#2a1a10", "#f2c744", 100)}
        <text x="-60" y="-200" text-anchor="middle" ${F} font-size="38" fill="#4a5a8a" stroke="none">FİLE VURSAM...</text></g>
      ${etiket("nzFilBile", 540, 150, "FİL BİLE DEVRİLİR!", 44, "#fff", "#9a5ae8", -3)}
      ${etiket("nzMoral", 400, 470, "BU NE MORAL?!", 46, "#fff", "#e84a5a", -4)}
      ${patlama("nzSedyedeyim", 420, 450, "SEDYEDEYİM!", 52, "#fff", "#e84a5a", 150)}
      ${etiket("nzAmeliyat", 860, 420, "AMELİYATA GİDİYOR", 38, "#fff", "#2a6a9a", 3)}`;
  }

  window.narkozKur = (ids, sahne) => {
    const arka = el("arkaNarkoz");
    const v = SAHNELER.includes(sahne);
    arka.style.display = v ? "" : "none";
    arka.innerHTML = "";
    ["sisko", "hemsire", "docent", "asistan1", "asistan2"].forEach(id => { const g = el(id); if (g) g.style.filter = ""; });
    if (!v) return;
    const tasi = (id, kap) => { if (el(id) && el(kap)) el(kap).appendChild(el(id)); };
    if (sahne === "nz_ameliyat") {
      arka.innerHTML = `<g id="nzKam">${ameliyathane()}${ameliyatUst()}</g>`;
      tasi("asistan1", "nzKarArka"); tasi("asistan2", "nzKarArka"); tasi("sisko", "nzKarMasa"); tasi("hemsire", "nzKarOn"); tasi("docent", "nzKarOn");
    }
    if (sahne === "nz_koridor") {
      arka.innerHTML = `<g id="nzKam">${koridor()}${koridorUst()}</g>`;
      tasi("sisko", "nzKarSedye"); tasi("docent", "nzKarYuru");
    }
  };

  // ---------------- kamera odakları: replik → [x, y, yakınlık] ----------------
  const ODAK = {
    2: [500, 880, 1.1], 3: [420, 900, 1.0], 4: [330, 840, 1.15], 5: [560, 1000, 1.05], 6: [420, 900, 1.0], 7: [560, 1000, 1.05],
    8: [600, 920, 0.95], 9: [840, 780, 1.12], 10: [840, 800, 1.12], 11: [740, 820, 1.1], 12: [940, 820, 1.1],
    14: [860, 740, 1.2], 15: [880, 720, 1.25], 16: [870, 740, 1.1], 17: [640, 900, 0.95], 18: [740, 820, 1.15], 19: [960, 820, 1.15],
    20: [860, 760, 1.15], 21: [640, 900, 1.0], 22: [540, 860, 1.15],
    23: [600, 900, 0.95], 24: [820, 760, 1.15], 25: [800, 720, 1.15], 26: [560, 640, 1.0], 27: [500, 820, 1.2], 28: [500, 800, 1.1],
  };

  window.narkozKare = (a, xi) => {
    const S = a.sahne;
    if (!SAHNELER.includes(S)) return 0;
    const e = a.efekt || {}, s = e.t ?? 0, sure = e.sure || 2, t = a.t, R = KARE_REF, rp = a.replik || 0, u = Math.min(1, s / sure);
    let sars = 0;
    const [fx, fy, z] = ODAK[rp] || [540, 900, 1.0];

    if (S === "nz_ameliyat") {
      let kfx = fx, kfy = fy, kz = z * (1 + 0.035 * yum(u));
      if (rp === 16) { const k = ar(0.6, 1.3, s); kfx = L2(fx, 870, k); kfy = L2(fy, 480, k); kz = L2(1.1, 1.4, k); }
      kamera("nzKam", kfx, kfy, kz);
      // monitör: EKG çizgisi akar; felçte nabız fırlar
      const hiz = rp >= 21 ? 2.2 : rp >= 14 ? 1.5 : 1;
      const ekg = Array.from({ length: 45 }, (_, i) => { const x = -106 + i * 4.8, f = ((i / 45) * 2 + t * 0.9 * hiz) % 1;
        const yy = f > 0.42 && f < 0.46 ? -40 : f > 0.46 && f < 0.5 ? 30 : f > 0.5 && f < 0.53 ? -8 : Math.sin(f * 30) * 2; return `${i ? "L" : "M"}${x.toFixed(1)} ${(-4 + yy).toFixed(1)}`; }).join(" ");
      el("nzMonitor").querySelector(".ekg").setAttribute("d", ekg);
      el("nzMonitor").querySelector(".bpm").textContent = String(Math.round((rp >= 21 ? 140 : rp >= 14 ? 112 : 88) + Math.sin(t * 2) * 2));
      el("nzMonitor").querySelector(".led").setAttribute("opacity", Math.sin(t * 6 * hiz) > 0 ? 1 : 0.2);

      // --- çocuk: masada oturur
      const k = R.sisko;
      const felc = rp >= 22 ? (rp === 22 ? ar(0.4, 0.6, s) : 1) : 0;
      if (k) {
        yarim(k, 540, 706 + Math.sin(t * 1.4) * 3 * (1 - felc), 0.6, Math.sin(t * 0.8) * 1.5 * (1 - felc));
        k.g.style.filter = felc ? `saturate(${(1 - 0.6 * felc).toFixed(2)}) brightness(${(1 - 0.08 * felc).toFixed(2)})` : "";
        if (felc) { kolKoy(k.kolSol, 4, 0); kolKoy(k.kolSag, 4, 0); }
      }
      // bacak "TAK" (rp 5, 7): sağ bacak yana-yukarı kalkar; felçte sallanmaz
      const tak = rp === 5 ? Math.sin(Math.PI * ar(0.55, 1.6, s)) : rp === 7 ? Math.sin(Math.PI * ar(0.0, 0.9, s)) : 0;
      const sal = (1 - felc) * Math.sin(t * 2.2) * 4;
      el("nzBacakSag").setAttribute("transform", `translate(596 1180) rotate(${(-78 * tak + sal).toFixed(1)})`);
      el("nzBacakSol").setAttribute("transform", `translate(484 1180) rotate(${(-sal).toFixed(1)})`);
      const takO = rp === 5 ? ar(0.7, 0.8, s) * (1 - ar(1.6, 1.9, s)) : rp === 7 ? ar(0.15, 0.25, s) * (1 - ar(0.9, 1.1, s)) : 0;
      goster("nzTak", takO, (rp === 5 ? pp(ar(0.7, 1.0, s)) : pp(ar(0.15, 0.45, s))) * (1 + 0.04 * Math.sin(t * 20)));
      if ((rp === 5 && s > 0.7 && s < 0.9) || (rp === 7 && s > 0.15 && s < 0.35)) sars = 4;

      // --- hemşire: iğne vurur (rp 3, 6), konuşur (rp 4)
      const h = R.hemsire;
      if (h) {
        const vur = rp === 3 ? ar(0.2, 0.9, s) * (1 - ar(1.3, 1.6, s)) : rp === 6 ? ar(0.0, 0.5, s) * (1 - ar(0.9, 1.2, s)) : 0;
        koy(h, "hemsire", L2(230, 330, vur), 1440, 0.6, 0);
        if (rp >= 2 && rp <= 7) esyaGoster(h, "igne", L2(40, 96, vur), L2(30, 20, vur));
        else esyaGoster(h, null);
      }
      const cit = rp === 3 ? ar(0.85, 0.95, s) * (1 - ar(1.3, 1.5, s)) : rp === 6 ? ar(0.45, 0.55, s) * (1 - ar(0.9, 1.1, s)) : 0;
      goster("nzCit", cit, rp === 3 ? pp(ar(0.85, 1.1, s)) : pp(ar(0.45, 0.7, s)));
      const dz = el("nzDoz"); dz.setAttribute("opacity", rp === 3 ? ar(1.0, 1.2, s) : rp >= 4 && rp <= 7 ? 1 : 0);
      dz.querySelector("text").textContent = rp >= 6 && !(rp === 6 && s < 0.5) ? "DOZ: 2" : "DOZ: 1";
      dz.setAttribute("transform", `translate(300 520) scale(${(0.8 * (rp === 6 && s > 0.5 && s < 0.9 ? 1 + 0.25 * Math.sin((s - 0.5) / 0.4 * Math.PI) : 1)).toFixed(3)})`);
      goster("nzYas", rp === 2 ? ar(0.5, 0.7, s) * (1 - ar(sure - 0.25, sure, s)) : 0, rp === 2 ? 0.8 * pp(ar(0.5, 0.9, s)) : 0.8);

      // --- doçent: rp 8'de sağdan yürüyerek gelir
      const d = R.docent;
      if (d) {
        const gel = rp < 8 ? 0 : rp === 8 ? ar(0.0, 1.0, s) : 1;
        const yaklas = rp === 21 ? ar(0.0, 0.5, s) * (1 - ar(1.2, 1.5, s)) : 0;
        const x = L2(1300, 880, gel) - 120 * yaklas, yuruyor = rp === 8 && s < 1.0;
        koy(d, "docent", x, 1450 - (yuruyor ? Math.abs(Math.sin(t * 9)) * 10 : 0), 0.62, yuruyor ? Math.sin(t * 9) * 2 : 0);
        if (yuruyor) adim(d, t * 9); else adim(d, 0, 0);
        d.g.style.opacity = rp < 8 ? 0 : 1;
        const beyaz = rp === 15 ? ar(0.9, 1.6, s) : rp === 16 ? 1 - ar(0.4, 1.2, s) : 0;
        d.g.style.filter = beyaz > 0 ? `grayscale(${beyaz.toFixed(2)}) brightness(${(1 + 0.55 * beyaz).toFixed(2)})` : "";
        if (rp === 21) esyaGoster(d, "yesil_igne", L2(20, 100, ar(0, 0.5, s)), L2(20, 30, ar(0, 0.5, s)));
        else esyaGoster(d, null);
      }
      goster("nzDocentMi", rp === 9 ? ar(0.1, 0.3, s) : 0, rp === 9 ? 0.85 * pp(ar(0.1, 0.5, s)) : 0.85);
      goster("nzUzman", rp === 9 ? ar(1.4, 1.6, s) : 0, rp === 9 ? 0.85 * pp(ar(1.4, 1.8, s)) : 0.85);
      goster("nzUyusmuyor", rp === 11 ? ar(0.5, 0.7, s) : rp === 12 ? 1 - ar(sure - 0.3, sure, s) : 0,
        (rp === 11 ? pp(ar(0.5, 0.9, s)) : 1) * (rp === 12 ? 1 + 0.05 * Math.sin(t * 16) : 1) * 0.85);
      // kara kara düşünür (rp 14): başının üstünde kara bulut
      const kb = rp === 14 ? ar(0.3, 0.7, s) : rp === 15 ? 1 - ar(0.6, 1.0, s) : 0;
      el("nzKara").setAttribute("opacity", kb.toFixed(3));
      el("nzKara").setAttribute("transform", `translate(${(850 + Math.sin(t * 1.3) * 6).toFixed(1)} ${(400 + Math.sin(t * 2) * 4).toFixed(1)}) scale(${(0.6 + 0.4 * kb).toFixed(3)})`);
      el("nzKara").querySelectorAll(".d").forEach(p => { const i = +p.dataset.i, f = (t * 1.6 + i * 0.37) % 1; p.setAttribute("transform", `translate(${(-f * 8).toFixed(1)} ${(f * 70).toFixed(1)})`); p.setAttribute("opacity", (1 - f).toFixed(2)); });
      // Ezine peyniri, bembeyaz (rp 15)
      goster("nzPeynir", rp === 15 ? ar(0.1, 0.3, s) * (1 - ar(sure - 0.3, sure, s)) : 0, rp === 15 ? 0.75 * pp(ar(0.1, 0.5, s)) : 0.75);
      goster("nzBembeyaz", rp === 15 ? ar(1.3, 1.5, s) * (1 - ar(sure - 0.25, sure, s)) : 0, rp === 15 ? 0.9 * pp(ar(1.3, 1.7, s)) : 0.9);
      // yeşil şişe parlar (rp 16-20)
      const ys = el("nzYesilSise");
      const hale = rp === 16 ? ar(0.8, 1.2, s) : rp >= 17 && rp <= 20 ? 0.6 : 0;
      ys.querySelector(".hale").setAttribute("opacity", (hale * (0.45 + 0.25 * Math.sin(t * 7))).toFixed(3));
      ys.querySelector(".sv").setAttribute("opacity", rp >= 21 ? 0.15 : 1);
      // diğerleri telaşlı (rp 17-19): ünlemler
      el("nzUnlem").setAttribute("opacity", rp === 17 ? ar(0.3, 0.5, s) : 0);
      el("nzUnlem").querySelectorAll(".u").forEach(q => { const i = +q.dataset.i; q.setAttribute("transform", `translate(0 ${(Math.abs(Math.sin(t * 10 + i)) * -14).toFixed(1)})`); });
      // yeşili koydu (rp 21): yeşil flaş
      const yf = rp === 21 ? Math.max(ar(0.9, 1.0, s) * (1 - ar(1.0, 1.8, s)), ar(1.0, 1.1, s) * 0.5 * (1 - ar(sure - 0.4, sure, s))) : 0;
      el("nzYesilIsik").setAttribute("opacity", yf.toFixed(3));
      goster("nzYesil", rp === 21 ? ar(0.9, 1.0, s) * (1 - ar(sure - 0.3, sure, s)) : 0, rp === 21 ? 0.9 * pp(ar(0.9, 1.2, s)) * (1 + 0.04 * Math.sin(t * 18)) : 0.9);
      if (rp === 21 && s > 0.9 && s < 1.25) sars = 7;
      // felç (rp 22)
      goster("nzFelc", rp === 22 ? ar(0.5, 0.6, s) : 0, rp === 22 ? 0.95 * pp(ar(0.5, 0.8, s)) : 0.95);
      if (rp === 22 && s > 0.5 && s < 0.7) sars = 6;
      // asistanlar: arkada, masanın sağında
      const a1 = R.asistan1, a2 = R.asistan2;
      const tel = rp === 17 ? 1 : 0;
      if (a1) koy(a1, "asistan1", 715, 1330 - tel * Math.abs(Math.sin(t * 10)) * 8, 0.5);
      if (a2) koy(a2, "asistan2", 1030, 1330 - tel * Math.abs(Math.sin(t * 10 + 1)) * 8, 0.5);
    }

    if (S === "nz_koridor") {
      kamera("nzKam", fx, fy, z * (1 + 0.035 * yum(u)));
      // koridor akar (sedye sağdan sola değil: arka plan sola kayar)
      const yol = t * 260;
      el("nzAkis").querySelectorAll(".ak").forEach(g => { const i = +g.dataset.i, x = ((i * 420 - yol) % 2520 + 2520) % 2520 - 500;
        g.setAttribute("transform", `translate(${x.toFixed(1)} 0)`); });
      el("nzHizCizgi").querySelectorAll(".hc").forEach(l => { const i = +l.dataset.i, x = ((rnd(i) * 1400 - yol * 1.4) % 1400 + 1400) % 1400 - 200;
        l.setAttribute("transform", `translate(${x.toFixed(1)} 0)`); });
      el("nzSedye").querySelectorAll(".tek").forEach((w, i) => { const cx = i ? 800 : 280; w.setAttribute("transform", `rotate(${(-yol * 1.2 % 360).toFixed(1)} ${cx} 1400)`); });
      const tit = Math.sin(t * 17) * 1.5;
      el("nzSedye").setAttribute("transform", `translate(0 ${tit.toFixed(1)})`);
      const k = R.sisko;
      if (k) {
        const kiz = rp === 27 ? Math.sin(t * 14) * 2 : 0;
        yarim(k, 520, 770 + tit, 0.58, -6 + kiz);
        k.g.style.filter = "";
      }
      const d = R.docent;
      if (d) {
        koy(d, "docent", 860, 1460 - Math.abs(Math.sin(t * 8)) * 10, 0.62, Math.sin(t * 8) * 1.5);
        adim(d, t * 8);
        d.g.style.filter = ""; d.g.style.opacity = 1;
        esyaGoster(d, null);
      }
      goster("nzAmeliyat", rp === 24 ? ar(0.6, 0.8, s) * (1 - ar(sure - 0.25, sure, s)) : 0, rp === 24 ? 0.75 * pp(ar(0.6, 1.0, s)) : 0.75);
      const ol = rp === 25 ? ar(0.2, 0.45, s) * (1 - ar(sure - 0.25, sure, s)) : 0;
      goster("nzOlum", ol, rp === 25 ? 0.75 * pp(ar(0.2, 0.6, s)) : 0.75);
      el("nzOlum").querySelector(".eld").setAttribute("transform", `translate(${(52 - Math.max(0, Math.sin(t * 9)) * 26).toFixed(1)} 10)`);
      // fil (rp 26): balonda iğne filin sırtına iner, fil devrilir, GÜM
      const fo = rp === 26 ? ar(0.4, 0.65, s) * (1 - ar(sure - 0.25, sure, s)) : 0;
      goster("nzFil", fo, rp === 26 ? 0.8 * pp(ar(0.4, 0.8, s)) : 0.8);
      const f = el("nzFil"), vur = ar(0.9, 1.2, s), dev = ar(1.35, 1.75, s);
      f.querySelector(".ig").setAttribute("transform", `translate(${L2(-40, -10, vur).toFixed(1)} ${L2(-200, -110, vur).toFixed(1)}) rotate(30)`);
      f.querySelector(".ig").setAttribute("opacity", 1 - ar(1.3, 1.5, s));
      f.querySelector(".fb").setAttribute("transform", `translate(0 ${(-Math.sin(dev * Math.PI) * 60 + dev * 30).toFixed(1)}) rotate(${(dev * 180 + (s > 1.75 ? Math.sin(t * 30) * 4 * (1 - ar(1.75, 2.2, s)) : 0)).toFixed(1)} 0 0)`);
      f.querySelector(".gx").setAttribute("opacity", dev > 0.9 ? 1 : 0); f.querySelector(".gz").setAttribute("opacity", dev > 0.9 ? 0 : 1);
      goster("nzGum", rp === 26 ? ar(1.65, 1.75, s) : 0, rp === 26 ? pp(ar(1.65, 1.95, s)) : 1);
      if (rp === 26 && s > 1.7 && s < 1.95) sars = 6;
      goster("nzFilBile", rp === 26 ? ar(1.9, 2.1, s) * (1 - ar(sure - 0.2, sure, s)) : 0, rp === 26 ? 0.8 * pp(ar(1.9, 2.3, s)) : 0.8);
      goster("nzMoral", rp === 27 ? ar(0.8, 1.0, s) * (1 - ar(sure - 0.2, sure, s)) : 0, rp === 27 ? 0.85 * pp(ar(0.8, 1.2, s)) : 0.85);
      goster("nzSedyedeyim", rp === 28 ? ar(0.2, 0.3, s) : 0, rp === 28 ? 0.75 * pp(ar(0.2, 0.5, s)) * (1 + 0.04 * Math.sin(t * 16)) : 0.75);
    }
    return sars;
  };
})();
