// "Üstü açık araba": baba oğluna hayalini sorar, "Gel." der; oğlan kendini sarımsakçı kamyonetinin kasasında bulur.
// Sokak dünyası (evler, kaldırım, yol) + kamyonet (kasa yan panelinde TİPLERSAHADAÇİZGİ REELS reklamı, tavanda hoparlörler).
// Hayal balonu (kırmızı üstü açık araba) önce belirir, sonra kamyonette PAT diye patlar.
// sahne.html: kamyonKur(ids, sahne), kamyonKare(a, xi)
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const rnd = i => ((i * 9301 + 49297) % 233280) / 233280;
  const el = id => document.getElementById(id);
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  const S = 0.55, G = 1480;                    // karakter ölçeği, kaldırımda ayak hizası
  const BX = 760, OX = 1060;                   // kaldırımda baba / oğlan
  const TY = 1900;                             // kamyonetin tekerlerinin bastığı yol
  const ADAM_BOY = 1230, COCUK_BOY = 910;      // ayak → kafa merkezi (karakter birimi)

  // ---------------- dünya ----------------
  function ev(x, w, duvar, cati, kapi) {
    const h = 560, y = 1330 - h;
    return `<g ${C}>
      <path d="M${x - 40} ${y + 10} L${x + w / 2} ${y - 260} L${x + w + 40} ${y + 10}Z" fill="${cati}"/>
      <path d="M${x - 10} ${y - 4} L${x + w / 2} ${y - 236} L${x + w + 10} ${y - 4}" fill="none" stroke="#00000030" stroke-width="10"/>
      <rect x="${x + w * 0.68}" y="${y - 210}" width="60" height="150" fill="#9a5a3a"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${duvar}"/>
      <g stroke="#0000001a" stroke-width="4">${Array.from({ length: 9 }, (_, i) => `<line x1="${x + 4}" y1="${y + 50 + i * 58}" x2="${x + w - 4}" y2="${y + 50 + i * 58}"/>`).join("")}</g>
      ${[0.18, 0.62].map(f => `<rect x="${x + w * f}" y="${y + 90}" width="${w * 0.2}" height="170" fill="#bfe0f4"/><path d="M${x + w * (f + 0.1)} ${y + 90} L${x + w * (f + 0.1)} ${y + 260} M${x + w * f} ${y + 175} L${x + w * (f + 0.2)} ${y + 175}" stroke-width="5"/>
        <rect x="${x + w * f - 14}" y="${y + 256}" width="${w * 0.2 + 28}" height="22" fill="#f4f1ea"/>`).join("")}
      <rect x="${x + w * 0.42}" y="${y + 320}" width="${w * 0.16}" height="240" fill="${kapi}"/><circle cx="${x + w * 0.55}" cy="${y + 450}" r="8" fill="#e0b440"/>
      <rect x="${x + w * 0.38}" y="${y + 548}" width="${w * 0.24}" height="16" fill="#b8b0a4"/></g>`;
  }
  function agac(x, y, sc) {
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${C}><path d="M-22 0 L-14 -260 L14 -260 L22 0Z" fill="#7a4a2a"/>
      <g class="yaprak"><circle cx="-80" cy="-300" r="110" fill="#5aa84a"/><circle cx="70" cy="-320" r="120" fill="#62b452"/><circle cx="0" cy="-420" r="130" fill="#6cbe5a"/>
      <circle cx="-30" cy="-360" r="40" fill="#7ccc6a" stroke="none"/></g></g>`;
  }
  function sokak() {
    const bulut = (x, y, s) => `<g class="bl" data-x="${x}" transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".95"><ellipse cx="0" cy="0" rx="120" ry="60"/><ellipse cx="90" cy="-30" rx="90" ry="70"/><ellipse cx="-90" cy="-10" rx="80" ry="50"/></g>`;
    return `<rect x="-1500" y="-1600" width="7000" height="3000" fill="url(#kmGok)"/>
      <circle cx="2300" cy="-500" r="130" fill="#ffe58a"/><circle cx="2300" cy="-500" r="200" fill="#ffe58a" opacity=".25"/>
      <g id="kmBulut">${bulut(-200, -700, 1.2)}${bulut(900, -900, 1)}${bulut(1900, -650, 1.3)}${bulut(3000, -850, 1)}${bulut(4000, -700, 1.1)}</g>
      <rect x="-1500" y="1050" width="7000" height="300" fill="#8cc870"/>
      ${ev(-900, 560, "#f2d6a8", "#b8573a", "#6a3e22")}${agac(-150, 1330, 1.1)}
      ${ev(230, 640, "#cfe3c8", "#7a5a8a", "#a8442a")}${agac(1080, 1330, 1.25)}
      ${ev(1350, 600, "#f4e0c0", "#5a7aa8", "#3a6a3a")}${agac(2120, 1330, 1)}
      ${ev(2400, 620, "#e8c8c8", "#8a6a3a", "#4a3a6a")}${agac(3200, 1330, 1.2)}${ev(3450, 580, "#d8e0f0", "#a8503a", "#7a4a2a")}
      <g ${C} stroke-width="5">${Array.from({ length: 70 }, (_, i) => `<rect x="${-1400 + i * 90}" y="1230" width="22" height="110" rx="4" fill="#f4f1ea"/>`).join("")}
        <rect x="-1400" y="1255" width="6300" height="16" fill="#f4f1ea"/></g>
      <g transform="translate(980 1330)" ${C}><rect x="-8" y="-170" width="16" height="170" fill="#6a4a2a"/><rect x="-50" y="-240" width="100" height="74" rx="30" fill="#3a6ab0"/><rect x="40" y="-236" width="10" height="44" fill="#e3242b"/></g>
      <g id="kmKedi" transform="translate(2050 1236)" ${C} stroke-width="4"><ellipse cx="0" cy="-20" rx="44" ry="30" fill="#f09a3a"/><circle cx="40" cy="-52" r="26" fill="#f09a3a"/><path d="M24 -70 L28 -92 L42 -76 M48 -76 L62 -90 L62 -68" fill="#f09a3a"/>
        <circle cx="36" cy="-54" r="3" fill="#000"/><circle cx="50" cy="-54" r="3" fill="#000"/><path class="kuyruk" d="M-40 -20 Q-80 -40 -70 -90" fill="none" stroke="#f09a3a" stroke-width="12"/></g>
      <rect x="-1500" y="1330" width="7000" height="200" fill="#d4d0c8"/>
      <g stroke="#b8b2a8" stroke-width="5">${Array.from({ length: 60 }, (_, i) => `<line x1="${-1500 + i * 120}" y1="1330" x2="${-1540 + i * 120}" y2="1530"/>`).join("")}</g>
      <rect x="-1500" y="1520" width="7000" height="36" fill="#a8a29a"/><rect x="-1500" y="1556" width="7000" height="900" fill="#6a6e78"/>
      <g fill="#f4f1ea">${Array.from({ length: 40 }, (_, i) => `<rect x="${-1500 + i * 260}" y="2060" width="150" height="22" rx="6"/>`).join("")}</g>
      <rect x="-1500" y="2300" width="7000" height="300" fill="#8cc870"/>`;
  }
  // kamyonet (yerel: tekerlerin bastığı yerde orijin, burun sağa)
  function orgu(x, y, n, i) {   // sarımsak örgüsü
    return `<g class="org" data-i="${i}" transform="translate(${x} ${y})"><path d="M0 0 L0 ${n * 34}" stroke="#c9a96a" stroke-width="8"/>
      ${Array.from({ length: n }, (_, k) => `<g transform="translate(${k % 2 ? 10 : -10} ${20 + k * 34})"><path d="M-22 6 Q-24 -18 0 -22 Q24 -18 22 6 Q12 24 0 24 Q-12 24 -22 6Z" fill="#f6f0e2" stroke="#2a1a10" stroke-width="4"/>
        <path d="M-8 -16 Q-12 4 -6 20 M8 -16 Q12 4 6 20" stroke="#b07ab0" stroke-width="4" fill="none"/></g>`).join("")}</g>`;
  }
  function kamyonArka() {
    const bas = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-22 6 Q-24 -18 0 -22 Q24 -18 22 6 Q12 24 0 24 Q-12 24 -22 6Z" fill="#f6f0e2" stroke="#2a1a10" stroke-width="4"/><path d="M-8 -16 Q-12 4 -6 20 M8 -16 Q12 4 6 20" stroke="#b07ab0" stroke-width="4" fill="none"/></g>`;
    return `<g id="kmTA" ${C}>
      <rect x="-790" y="-470" width="950" height="240" fill="#2f5a3a"/>
      <!-- çuvallar ve karton tabela -->
      <path d="M-760 -420 Q-770 -560 -690 -580 Q-610 -560 -620 -420Z" fill="#c9a26a"/><path d="M-720 -560 L-700 -600 L-670 -560" fill="none"/>
      <path d="M-30 -420 Q-40 -540 40 -560 Q120 -540 110 -420Z" fill="#c9a26a"/>
      ${[[-730, -585], [-690, -600], [-655, -582], [10, -566], [50, -580], [85, -562]].map(([x, y]) => bas(x, y)).join("")}
      <g transform="translate(-540 -430) rotate(-7)"><rect x="-150" y="-250" width="300" height="250" fill="#d8b47a"/><path d="M-150 -250 L-130 -230 L150 -244" fill="none" stroke="#b08a50" stroke-width="5"/>
        <text x="0" y="-180" text-anchor="middle" ${F} font-size="46" fill="#c0202a" stroke="none">KASTAMONU</text><text x="0" y="-120" text-anchor="middle" ${F} font-size="50" fill="#2a1a10" stroke="none">SARIMSAĞI</text>
        <text x="0" y="-52" text-anchor="middle" ${F} font-size="44" fill="#2a6a3a" stroke="none">KG 150 TL</text></g>
      <!-- kabin içi (karanlık) -->
      <path d="M150 -130 L150 -650 Q150 -680 180 -680 L540 -680 Q590 -680 610 -620 L640 -420 L640 -130Z" fill="#20252c"/></g>`;
  }
  function kamyonOn() {
    const teker = x => `<g transform="translate(${x} -125)"><circle r="128" fill="#1c1c22"/><g class="teker"><circle r="70" fill="#c8ccd4"/>
      ${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 42).toFixed(0)}" cy="${(Math.sin(a * Math.PI / 180) * 42).toFixed(0)}" r="11" fill="#7a7e88"/>`).join("")}<circle r="16" fill="#5a5e68"/></g></g>`;
    return `<g id="kmTO" ${C}>
      <!-- kasa yan paneli: reklam -->
      <path d="M-800 -440 L160 -440 L160 -150 L-800 -150Z" fill="#3a7a4a"/>
      <rect x="-800" y="-452" width="960" height="26" rx="8" fill="#5a9a6a"/>
      <g stroke="none"><rect x="-770" y="-405" width="900" height="225" rx="18" fill="#fff6dc"/>
        <rect x="-770" y="-405" width="900" height="225" rx="18" fill="none" stroke="#e8a020" stroke-width="8"/>
        <g transform="translate(-700 -292)"><circle r="44" fill="#e3242b"/><path d="M-12 -22 L24 0 L-12 22Z" fill="#fff"/></g>
        <text x="-150" y="-300" text-anchor="middle" ${F} font-size="50" fill="#2a1a10">TİPLERSAHADAÇİZGİ</text>
        <text x="-150" y="-222" text-anchor="middle" ${F} font-size="56" fill="#f28a1a" letter-spacing="6">REELS</text></g>
      ${orgu(-790, -440, 6, 0)}${orgu(150, -440, 5, 1)}
      <!-- kabin -->
      <path fill-rule="evenodd" d="M150 -150 L150 -650 Q150 -690 190 -690 L540 -690 Q600 -690 620 -620 L660 -420 L660 -150Z M190 -640 L520 -640 Q556 -640 568 -600 L600 -430 L190 -430Z" fill="#3a7a4a"/>
      <path d="M190 -640 L520 -640 Q556 -640 568 -600 L600 -430 L190 -430Z" fill="#9fd0ec" fill-opacity=".28"/>
      <path d="M210 -620 L280 -620 L220 -470Z" fill="#fff" opacity=".35" stroke="none"/>
      <rect x="190" y="-420" width="410" height="250" rx="10" fill="#357248"/><rect x="250" y="-380" width="70" height="16" rx="8" fill="#c8ccd4"/>
      <text x="400" y="-260" text-anchor="middle" ${F} font-size="46" fill="#ffe36a" stroke="none">SARIMSAKÇI</text>
      <!-- kaput, far, tampon -->
      <path d="M650 -430 Q860 -430 900 -360 L920 -170 L650 -150Z" fill="#3a7a4a"/>
      <circle cx="880" cy="-320" r="34" fill="#fff6b0"/><rect x="620" y="-170" width="330" height="54" rx="20" fill="#c8ccd4"/>
      <rect x="-830" y="-170" width="140" height="54" rx="18" fill="#c8ccd4"/><rect x="-810" y="-300" width="30" height="60" fill="#e3242b"/>
      <!-- çamurluk + tekerler -->
      <path d="M-690 -150 Q-690 -290 -520 -290 Q-350 -290 -350 -150Z" fill="#2f6a3e"/><path d="M260 -150 Q260 -290 430 -290 Q600 -290 600 -150Z" fill="#2f6a3e"/>
      ${teker(-520)}${teker(430)}
      <!-- tavanda hoparlörler -->
      <rect x="240" y="-740" width="300" height="50" rx="10" fill="#8a8e98"/>
      <g id="kmHop1" transform="translate(290 -760)"><path d="M0 -20 L-120 -80 L-120 40 L0 20Z" fill="#d8dce4"/><ellipse cx="-120" cy="-20" rx="20" ry="60" fill="#5a5e68"/><rect x="0" y="-26" width="40" height="52" rx="8" fill="#8a8e98"/></g>
      <g id="kmHop2" transform="translate(490 -760)"><path d="M0 -20 L120 -80 L120 40 L0 20Z" fill="#d8dce4"/><ellipse cx="120" cy="-20" rx="20" ry="60" fill="#5a5e68"/><rect x="-40" y="-26" width="40" height="52" rx="8" fill="#8a8e98"/></g>
      <g id="kmDalga" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity="0">
        ${[0, 1, 2].map(i => `<path class="dl" data-i="${i}" d="M${-160 + 290} -820 Q${-200 + 290} -780 ${-160 + 290} -700 M${160 + 490} -820 Q${200 + 490} -780 ${160 + 490} -700"/>`).join("")}</g>
      <!-- babanın elindeki mikrofon (kafa penceredeyken ağzına yakın) -->
      <g id="kmMik" transform="translate(330 -470) rotate(-30)"><rect x="-16" y="-10" width="32" height="90" rx="12" fill="#2a2a30"/><ellipse cx="0" cy="-16" rx="22" ry="26" fill="#5a5e68"/>
        <path d="M0 80 Q20 120 -10 140 Q-40 160 -10 180" fill="none" stroke="#2a2a30" stroke-width="6"/></g></g>`;
  }
  // ---------------- arayüz ----------------
  function hayal() {   // düşünce balonu: kırmızı üstü açık araba, sahil yolu
    return `<g id="kmHayal" opacity="0" transform="translate(640 560)"><g class="ic">
      <circle cx="-250" cy="330" r="30" fill="#fff" stroke="#2a1a10" stroke-width="6"/><circle cx="-300" cy="410" r="18" fill="#fff" stroke="#2a1a10" stroke-width="6"/>
      <g fill="#fff" stroke="#2a1a10" stroke-width="8">${[[-260, -60, 110], [-160, -170, 120], [0, -200, 130], [160, -170, 120], [260, -60, 110], [190, 120, 120], [0, 170, 130], [-190, 120, 120]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
      <g fill="#fff">${[[-260, -60, 104], [-160, -170, 114], [0, -200, 124], [160, -170, 114], [260, -60, 104], [190, 120, 114], [0, 170, 124], [-190, 120, 114]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}<ellipse rx="330" ry="250"/></g>
      <clipPath id="kmHayalK"><rect x="-300" y="-230" width="600" height="410" rx="60"/></clipPath>
      <g clip-path="url(#kmHayalK)"><rect x="-300" y="-230" width="600" height="410" fill="#7ac8f4"/><circle cx="200" cy="-150" r="50" fill="#ffe36a"/>
        <rect x="-300" y="-20" width="600" height="80" fill="#2a8ad0"/><path d="M-300 -20 Q-200 -34 -100 -20 Q0 -6 100 -20 Q200 -34 300 -20" fill="#5aaee8"/>
        <rect x="-300" y="60" width="600" height="130" fill="#5a5e68"/><g fill="#fff">${[-260, -120, 20, 160].map(x => `<rect class="hs" data-x="${x}" x="${x}" y="116" width="70" height="12" rx="4"/>`).join("")}</g>
        <g transform="translate(-230 40)" stroke="#2a1a10" stroke-width="5"><path d="M0 0 L6 -150" stroke="#7a4a2a" stroke-width="14"/><path d="M6 -150 Q-60 -170 -90 -120 M6 -150 Q60 -180 100 -130 M6 -150 Q-20 -210 -70 -210 M6 -150 Q40 -210 90 -200" fill="none" stroke="#3a9a3a" stroke-width="16"/></g>
        <g id="kmCabrio" transform="translate(30 110)" stroke="#2a1a10" stroke-width="5" stroke-linejoin="round">
          <circle cx="-40" cy="-86" r="34" fill="#f4c9a2"/><rect x="-66" y="-96" width="52" height="16" rx="6" fill="#1a1a22"/><path d="M-12 -110 L28 -150 M-66 -110 L-100 -146" stroke="#f4c9a2" stroke-width="12"/>
          <path d="M-170 -10 Q-170 -50 -120 -54 L150 -50 Q190 -46 190 -10 L190 10 L-170 10Z" fill="#e3242b"/><path d="M-150 -30 L170 -28" stroke="#ff7a7a" stroke-width="6"/>
          <path d="M40 -54 L64 -104 L74 -104 L58 -54Z" fill="#bfe8ff"/>
          <circle cx="-100" cy="12" r="30" fill="#1c1c22"/><circle cx="120" cy="12" r="30" fill="#1c1c22"/><circle cx="-100" cy="12" r="12" fill="#c8ccd4"/><circle cx="120" cy="12" r="12" fill="#c8ccd4"/></g>
        <g class="yildiz" fill="#ffe36a" stroke="none">${[[-120, -160], [120, -60], [250, 40]].map(([x, y]) => `<path d="M${x} ${y - 22} L${x + 6} ${y - 6} L${x + 22} ${y} L${x + 6} ${y + 6} L${x} ${y + 22} L${x - 6} ${y + 6} L${x - 22} ${y} L${x - 6} ${y - 6}Z"/>`).join("")}</g></g>
      <g id="kmCatlak" opacity="0" fill="none" stroke="#2a1a10" stroke-width="7" stroke-linecap="round"><path d="M-40 -230 L-10 -120 L-70 -40 L10 40 L-30 180 M-10 -120 L80 -90 M-70 -40 L-170 -10 M10 40 L120 70"/></g></g>
      <g id="kmParca" opacity="0">${Array.from({ length: 14 }, (_, i) => `<path class="pc" data-a="${(i / 14 * Math.PI * 2).toFixed(3)}" d="M-30 -20 L30 -26 L18 30 L-24 22Z" fill="#fff" stroke="#2a1a10" stroke-width="5"/>`).join("")}</g></g>`;
  }
  const yazi = (id, x, y, t, fs, renk, rot) => `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><text x="0" y="0" text-anchor="middle" ${F} font-size="${fs}" fill="${renk}" stroke="#2a1a10" stroke-width="${Math.round(fs / 9)}" paint-order="stroke" transform="rotate(${rot})">${t}</text></g>`;

  window.kamyonKur = (ids, sahne) => {
    const arka = el("arkaKamyon");
    arka.style.display = sahne === "kamyon" ? "" : "none";
    arka.innerHTML = "";
    if (sahne !== "kamyon") return;
    arka.innerHTML = `<defs><linearGradient id="kmGok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ab0e8"/><stop offset=".55" stop-color="#a8dcf4"/><stop offset="1" stop-color="#d8f0f8"/></linearGradient>
      <g id="kmDunya">${sokak()}<g id="kmTAk">${kamyonArka()}</g><g id="kmKarB"></g><g id="kmKarO"></g><g id="kmTOk">${kamyonOn()}</g>
        <g id="kmToz">${Array.from({ length: 8 }, (_, i) => `<circle class="tz" r="30" fill="#e8e2d6" opacity="0"/>`).join("")}</g></g></defs>
      <rect x="-200" y="-200" width="1480" height="2320" fill="#1a1a22"/>
      ${[0, 1].map(i => `<clipPath id="kmK${i}"><rect id="kmKR${i}" x="0" y="0" width="0" height="0"/></clipPath>
        <g clip-path="url(#kmK${i})"><use id="kmU${i}" href="#kmDunya"/></g>`).join("")}
      <g id="kmHiz" opacity="0" stroke="#fff" stroke-width="14" stroke-linecap="round">${Array.from({ length: 16 }, (_, i) => `<line x1="${-100 + rnd(i * 5) * 600}" y1="${150 + i * 110}" x2="${700 + rnd(i * 9) * 600}" y2="${150 + i * 110}" opacity="${(0.4 + rnd(i * 3) * 0.6).toFixed(2)}"/>`).join("")}</g>
      <rect id="kmFlas" x="-200" y="-200" width="1480" height="2320" fill="#fff" opacity="0"/>
      <g id="kmUI">${hayal()}${yazi("kmPat", 640, 400, "PAT!", 170, "#f2c744", -8)}${yazi("kmUnlem", 0, 0, "!!", 120, "#f2c744", 10)}</g>`;
    if (el("baba")) el("kmKarB").appendChild(el("baba"));
    if (el("oglan")) el("kmKarO").appendChild(el("oglan"));
    const o = el("oglan") && el("oglan").querySelector(".kafa");
    if (o && !o.querySelector(".kmYas")) o.insertAdjacentHTML("beforeend", `<g class="kmYas" opacity="0"><path class="y1" d="M-58 40 Q-70 60 -58 72 Q-46 60 -58 40Z" fill="#8fd0ff" stroke="#3a7ab0" stroke-width="3"/>
      <path class="y2" d="M58 40 Q46 60 58 72 Q70 60 58 40Z" fill="#8fd0ff" stroke="#3a7ab0" stroke-width="3"/><path d="M-90 34 Q-58 44 -28 34 M28 34 Q58 44 90 34" stroke="#8fd0ff" stroke-width="6" fill="none" opacity=".8"/></g>`);
  };

  function panelKoy(i, p) {
    const r = el("kmKR" + i), u = el("kmU" + i);
    if (!p) { r.setAttribute("width", 0); r.setAttribute("height", 0); return; }
    const [x, y, w, h] = p.r, [cx, cy, z] = p.k;
    r.setAttribute("x", x); r.setAttribute("y", y); r.setAttribute("width", w); r.setAttribute("height", h);
    u.setAttribute("transform", `translate(${(x + w / 2).toFixed(1)} ${(y + h / 2).toFixed(1)}) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})`);
  }
  const TAM = [0, 0, 1080, 1920];
  function koy(r, id, x, ayak, sc, egim = 0, bacak = true) {   // ayakları (x, ayak) noktasına basacak şekilde
    const k = KARAKTERLER[id], boy = k.kalca + k.uyluk + k.baldir + 30;
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${(ayak - boy * sc).toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${sc})`);
    r.bacakKok.forEach(b => b && (b.style.display = bacak ? "" : "none"));
    const ox = k.kalca > 700 ? 78 : 62;
    r.bacakKok[0].setAttribute("transform", `translate(${-ox} ${k.kalca})`); r.bacakKok[1].setAttribute("transform", `translate(${ox} ${k.kalca})`);
    for (const b of [r.bacakSol, r.bacakSag]) { b.uyluk.setAttribute("transform", "rotate(0)"); b.diz.setAttribute("transform", `translate(0 ${k.uyluk}) rotate(0)`); }
  }
  const bebek = (r, bx, by, sc = 1) => r && r.gozler.forEach(gz => gz.bebek.setAttribute("transform", `translate(${bx} ${by}) translate(${gz.cx} ${gz.cy}) scale(${sc}) translate(${-gz.cx} ${-gz.cy})`));
  const goster = (id, o, sc = 1, ek = "") => { const e = el(id); if (!e) return; e.setAttribute("opacity", Math.max(0, Math.min(1, o)).toFixed(3));
    const m = e.getAttribute("transform").match(/translate\([^)]*\)/)[0]; e.setAttribute("transform", `${m} scale(${sc.toFixed(3)})${ek}`); };
  const pp = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * 0.3 - (1 - u) * 0.5;
  const kam = (a, b, u) => [L2(a[0], b[0], u), L2(a[1], b[1], u), a[2] * Math.pow(b[2] / a[2], u)];
  const BABA_KAFA = G - ADAM_BOY * S, OGLAN_KAFA = G - COCUK_BOY * S;

  window.kamyonKare = (a, xi) => {
    if (a.sahne !== "kamyon") return 0;
    const e = a.efekt || {}, s = e.t ?? 0, ad = e.ad || "km_soru", t = a.t, R = KARE_REF;
    const B = R.baba, O = R.oglan;
    let sars = 0;
    const kamyonda = ad === "km_megafon" || ad === "km_sokak" || ad === "kapanis";
    // kamyonet konumu
    let TX = -3000;
    if (ad === "km_megafon") TX = 700 + 18 * s;
    else if (ad === "km_sokak") TX = 780 + 300 * s;
    else if (ad === "kapanis") TX = 780 + 300 * (2.9 + s);
    const zip = kamyonda ? Math.abs(Math.sin(t * 9)) * 3 : 0;
    for (const g of ["kmTAk", "kmTOk"]) el(g).setAttribute("transform", `translate(${TX.toFixed(1)} ${(TY - zip).toFixed(1)})`);
    el("kmTOk").querySelectorAll(".teker").forEach(w => w.setAttribute("transform", `rotate(${(TX / 70 * 57.3).toFixed(1)})`));
    el("kmTOk").querySelectorAll(".org").forEach(g => g.setAttribute("transform", g.getAttribute("transform").replace(/ rotate\([^)]*\)/, "") + ` rotate(${(Math.sin(t * 4 + +g.dataset.i) * (ad === "km_sokak" ? 7 : 3)).toFixed(2)})`));
    // karakterler
    if (kamyonda) {
      if (O) { koy(O, "oglan", TX - 330, TY - 240 - zip, S, Math.sin(t * 2.2) * 2); }
      if (B) { koy(B, "baba", TX + 380, TY - 525 - zip + ADAM_BOY * S * 0.92, S * 0.92, 0, false); }
    } else {
      if (B) koy(B, "baba", BX, G, S);
      let oy = G, oe = 0;
      if (ad === "km_gel" && s > 0.45) { const j = s - 0.45; oy = G - Math.abs(Math.sin(j * 9)) * 60 * Math.max(0, 1 - j / 1.3); oe = Math.sin(j * 9) * 3; }
      if (O) koy(O, "oglan", OX, oy, S, oe);
    }
    // bakışlar + gözyaşı
    if (!kamyonda) { bebek(O, -14, -14, 1); bebek(B, 14, 8, 1); }
    else { bebek(O, 0, 16, 0.9); bebek(B, 14, 0, 1); }
    if (ad === "km_hayal") bebek(O, 10, -20, 1.05);
    const yas = O && O.g.querySelector(".kmYas");
    if (yas) {
      const yo = kamyonda ? ar(0.6, 1.4, ad === "km_megafon" ? s : 5) : 0;
      yas.setAttribute("opacity", yo.toFixed(3));
      yas.querySelectorAll(".y1,.y2").forEach((y, i) => y.setAttribute("transform", `translate(0 ${(((t * 60 + i * 50) % 110)).toFixed(1)})`));
    }
    // hoparlör dalgaları + titreşim
    const bag = (ad === "km_megafon" || ad === "km_sokak");
    el("kmDalga").setAttribute("opacity", bag ? 1 : 0);
    el("kmDalga").querySelectorAll(".dl").forEach(p => {
      const i = +p.dataset.i, u = ((t * 2.2 + i / 3) % 1);
      p.setAttribute("transform", `translate(${(u * 0).toFixed(1)} 0)`);
      p.setAttribute("opacity", (1 - u).toFixed(3));
      p.setAttribute("d", `M${130 - 40 - u * 120} ${-830 - u * 50} Q${130 - 80 - u * 150} -770 ${130 - 40 - u * 120} ${-700 + u * 50} M${650 + 40 + u * 120} ${-830 - u * 50} Q${650 + 80 + u * 150} -770 ${650 + 40 + u * 120} ${-700 + u * 50}`);
    });
    const tit = bag ? Math.sin(t * 60) * 2 : 0;
    el("kmHop1").setAttribute("transform", `translate(${(290 + tit).toFixed(1)} -760)`);
    el("kmHop2").setAttribute("transform", `translate(${(490 - tit).toFixed(1)} -760)`);
    el("kmMik").setAttribute("opacity", kamyonda ? 1 : 0);
    // bulutlar, kedi kuyruğu, egzoz tozu
    el("kmBulut").querySelectorAll(".bl").forEach(b => b.setAttribute("transform", b.getAttribute("transform").replace(/translate\([^)]*\)/, m => { const y = m.match(/ ([-\d.]+)\)/)[1]; return `translate(${(+b.dataset.x + t * 12).toFixed(1)} ${y})`; })));
    el("kmKedi").querySelector(".kuyruk").setAttribute("transform", `rotate(${(Math.sin(t * 3) * 12).toFixed(1)} -40 -20)`);
    el("kmToz").querySelectorAll(".tz").forEach((c, i) => {
      const u = ((t * 1.4 + i / 8) % 1);
      c.setAttribute("cx", (TX - 860 - u * 260).toFixed(1)); c.setAttribute("cy", (TY - 200 - u * 120 + Math.sin(i) * 20).toFixed(1));
      c.setAttribute("r", (18 + u * 50).toFixed(1)); c.setAttribute("opacity", kamyonda ? (0.6 * (1 - u)).toFixed(3) : 0);
    });

    // ---- kamera ----
    const IKILI = [910, 1000, 1.22];
    const OGLAN_Y = [OX + 55, OGLAN_KAFA + 60, 2.2], BABA_Y = [BX - 10, BABA_KAFA + 420 / 2.1, 2.1];
    let P;
    switch (ad) {
      case "km_soru": P = [{ r: TAM, k: kam([900, 960, 1.05], IKILI, ar(0, 1.8, s)) }]; break;
      case "km_hayal": P = [{ r: TAM, k: [OGLAN_Y[0] + Math.sin(t) * 3, OGLAN_Y[1], OGLAN_Y[2] * (1 + 0.04 * s)] }]; break;
      case "km_gel": P = s < 0.45 ? [{ r: TAM, k: [BABA_Y[0], BABA_Y[1], 2.1 * (1 + 0.05 * s)] }] : [{ r: TAM, k: kam([910, 1020, 1.3], [940, 1000, 1.2], ar(0.45, 1.6, s)) }]; break;
      case "km_megafon": {
        if (s < 1.15) P = [{ r: TAM, k: kam([TX + 400, TY - 600, 2.0], [TX + 390, TY - 560, 1.75], ar(0, 1.15, s)) }];
        else P = [{ r: TAM, k: kam([TX - 170, TY - 540, 1.3], [TX - 270 + Math.sin(t) * 3, TY - 560, 0.86], ar(1.15, 1.7, s)) }];
        break;
      }
      case "km_sokak": P = [{ r: TAM, k: kam([TX - 270, TY - 560, 0.86], [TX + 60, 1500, 0.72], ar(0, 2.2, s)) }]; break;
      case "kapanis": P = [{ r: TAM, k: [780 + 300 * 2.9 + 60, 1500, 0.72] }]; break;
      default: P = [{ r: TAM, k: IKILI }];
    }
    for (let i = 0; i < 2; i++) panelKoy(i, P[i]);

    // ---- hayal balonu: "üstü açık araba" belirir; kamyonette yeniden belirip PAT diye patlar ----
    let ho = 0, hc = 1, catlak = 0, pat = -1;
    if (ad === "km_hayal") { ho = ar(0.45, 0.75, s); hc = 0.4 + 0.6 * pp(ar(0.45, 0.85, s)); }
    if (ad === "km_gel") { ho = 1 - ar(0.0, 0.3, s); }
    if (ad === "km_megafon") { ho = ar(1.6, 1.85, s) * (s < 2.55 ? 1 : 0); hc = 0.5 + 0.5 * pp(ar(1.6, 1.95, s)); catlak = ar(2.15, 2.3, s); pat = s - 2.55; }
    const hy = el("kmHayal");
    hy.setAttribute("opacity", ho.toFixed(3));
    hy.setAttribute("transform", ad === "km_megafon" ? `translate(640 400) scale(${(hc * 0.8).toFixed(3)})` : `translate(640 560) scale(${hc.toFixed(3)})`);
    hy.querySelector(".ic").setAttribute("transform", catlak > 0 ? `translate(${(Math.sin(t * 70) * 6 * catlak).toFixed(1)} 0)` : "");
    el("kmCatlak").setAttribute("opacity", catlak.toFixed(3));
    el("kmCabrio").setAttribute("transform", `translate(${(30 + Math.sin(t * 3) * 10).toFixed(1)} ${(110 - Math.abs(Math.sin(t * 8)) * 4).toFixed(1)})`);
    hy.querySelectorAll(".hs").forEach(h => h.setAttribute("x", (((+h.dataset.x - t * 240) % 560 + 860) % 560 - 300).toFixed(1)));
    hy.querySelector(".yildiz").setAttribute("opacity", (0.5 + 0.5 * Math.sin(t * 8)).toFixed(3));
    const pr = el("kmParca");
    if (pat >= 0 && pat < 0.8) {
      pr.setAttribute("opacity", (1 - pat / 0.8).toFixed(3));
      pr.querySelectorAll(".pc").forEach((p, i) => { const a = +p.dataset.a, d = 80 + pat * 900; p.setAttribute("transform", `translate(${(640 + Math.cos(a) * d).toFixed(1)} ${(400 + Math.sin(a) * d + pat * pat * 600).toFixed(1)}) rotate(${(pat * 500 + i * 40).toFixed(0)})`); });
    } else pr.setAttribute("opacity", 0);
    goster("kmPat", pat >= 0 && pat < 0.9 ? (pat < 0.7 ? 1 : 1 - (pat - 0.7) / 0.2) : 0, 0.6 + 0.5 * Math.min(1, Math.max(0, pat) * 6));
    if (pat >= 0 && pat < 0.25) sars = 10 * (1 - pat / 0.25);
    // "Gel." → oğlan sevinçten zıplar: !!
    const un = ad === "km_gel" && s > 0.5 ? ar(0.5, 0.7, s) * (1 - ar(1.4, 1.6, s)) : 0;
    el("kmUnlem").setAttribute("transform", `translate(780 560) scale(${pp(ar(0.5, 0.75, s)).toFixed(3)})`);
    el("kmUnlem").setAttribute("opacity", un.toFixed(3));
    // sahne geçişi: hız çizgileri + beyaz parlama (gel → kamyonet)
    const hz = ad === "km_gel" ? ar(1.35, 1.6, s) : ad === "km_megafon" ? 1 - ar(0, 0.2, s) : 0;
    el("kmHiz").setAttribute("opacity", hz.toFixed(3));
    el("kmHiz").setAttribute("transform", `translate(${(-((t * 3000) % 600)).toFixed(1)} 0)`);
    el("kmFlas").setAttribute("opacity", ad === "km_megafon" && s < 0.15 ? (0.7 * (1 - s / 0.15)).toFixed(3) : 0);
    return sars;
  };
})();
