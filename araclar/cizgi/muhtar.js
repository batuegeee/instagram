// "34 yokum ama 35 varım": bölünmüş çağrı ekranı. Üstte çağrı merkezi (Gözde, SAĞLIK KAYIT FORMU),
// altta muhtar Yırvahim Yanbasan'ın köy evindeki odası; anlattıkları altta canlanır
// (yan yan basma, yan basan hanım, 34/35, Kınada'ya giden Medine, muhtar kuşağı ve mühür, bir torba şeker, şeker dansı).
// Replik numaraları (a.replik) bölümün senaryosuna göredir: bolumler/027-otuzbes.  sahne.html: muhtarKur / muhtarKare
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const el = id => document.getElementById(id);
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  const pp = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * 0.3 - (1 - u) * 0.5;
  const AYAK = 905, YX = 380, NX = 150, SC = 0.5;

  // ---------------- alt panel: muhtarın odası (panel yerel koordinatı 1080 x 954) ----------------
  function oda() {
    return `<g ${C}>
      <rect x="-300" y="-300" width="1680" height="960" fill="#ecd9a8" stroke="none"/>
      <g fill="#e2cb92" stroke="none">${Array.from({ length: 12 }, (_, i) => Array.from({ length: 6 }, (_, j) => `<path d="M${-40 + i * 100 + (j % 2) * 50} ${30 + j * 90} l14 -14 l14 14 l-14 14Z"/>`).join("")).join("")}</g>
      <rect x="-300" y="520" width="1680" height="130" fill="#9a6a3e"/><rect x="-300" y="510" width="1680" height="18" fill="#7a4e2a"/>
      <g stroke="#7a4e2a" stroke-width="4">${Array.from({ length: 16 }, (_, i) => `<line x1="${-300 + i * 110}" y1="528" x2="${-300 + i * 110}" y2="650"/>`).join("")}</g>
      <rect x="-300" y="650" width="1680" height="400" fill="#b88654"/>
      <g stroke="#9a6c40" stroke-width="5">${[700, 760, 830, 910].map(y => `<line x1="-300" y1="${y}" x2="1380" y2="${y}"/>`).join("")}</g>
      <!-- kilim -->
      <g transform="translate(400 800)"><path d="M-300 -60 L300 -60 L340 70 L-340 70Z" fill="#b8322a"/><path d="M-270 -40 L270 -40 L300 50 L-300 50Z" fill="none" stroke="#f2c744" stroke-width="6"/>
        ${[-180, -60, 60, 180].map(x => `<path d="M${x} -24 L${x + 30} 4 L${x} 32 L${x - 30} 4Z" fill="#1f4a7a" stroke="#f4f1ea" stroke-width="4"/>`).join("")}</g>
      <!-- pencere: köy, tepeler, minare -->
      <rect x="420" y="90" width="250" height="300" fill="#a8d8f0"/>
      <g stroke="none"><path d="M420 300 Q500 230 580 270 Q630 240 670 260 L670 390 L420 390Z" fill="#8cc070"/><path d="M420 340 Q520 300 670 330 L670 390 L420 390Z" fill="#6aa850"/>
        <rect x="600" y="190" width="14" height="110" fill="#f4f1ea"/><path d="M596 190 L607 160 L618 190Z" fill="#7a8aa0"/><rect x="594" y="230" width="26" height="8" fill="#f4f1ea"/>
        <rect x="455" y="300" width="60" height="44" fill="#f4e0c0"/><path d="M448 302 L485 276 L522 302Z" fill="#b8573a"/></g>
      <path d="M545 90 L545 390 M420 240 L670 240" stroke-width="8"/><rect x="400" y="380" width="290" height="22" rx="6" fill="#f4f1ea"/>
      <path d="M396 76 Q440 240 410 400 L440 400 Q460 240 444 76Z M694 76 Q650 240 680 400 L650 400 Q630 240 646 76Z" fill="#e8f0f4" opacity=".9"/>
      <rect x="380" y="64" width="330" height="18" rx="6" fill="#7a4e2a"/>
      <!-- kapı (Nine buradan girer) -->
      <rect x="40" y="150" width="220" height="510" fill="#5a3418"/>
      <rect id="muKapiAc" x="52" y="162" width="196" height="498" fill="#1e140c"/>
      <g id="muKapi"><rect x="52" y="162" width="196" height="498" fill="#8a5a30"/><rect x="76" y="190" width="148" height="190" fill="#7a4e28"/><rect x="76" y="410" width="148" height="220" fill="#7a4e28"/>
        <circle cx="226" cy="420" r="11" fill="#e0b440"/></g>
      <!-- duvar saati, takvim, muhtar fotoğrafı -->
      <g transform="translate(830 120)"><circle r="62" fill="#f4f1ea"/><circle r="50" fill="#fff" stroke-width="3"/><line id="muSaatY" x1="0" y1="0" x2="0" y2="-28" stroke-width="7"/><line id="muSaatK" x1="0" y1="0" x2="0" y2="-40" stroke-width="5"/></g>
      <g transform="translate(330 150)"><rect x="-56" y="-40" width="112" height="140" fill="#fff"/><rect x="-56" y="-40" width="112" height="36" fill="#c0202a"/>
        <text x="0" y="-12" text-anchor="middle" ${F} font-size="22" fill="#fff" stroke="none">2026</text><text x="0" y="70" text-anchor="middle" ${F} font-size="64" fill="#2a1a10" stroke="none">17</text></g>
      <g transform="translate(980 260)"><rect x="-70" y="-80" width="140" height="170" fill="#c9a24a"/><rect x="-56" y="-66" width="112" height="142" fill="#9ad0e8"/>
        <circle cx="0" cy="-10" r="30" fill="#e4a87a" stroke-width="4"/><path d="M-34 -20 Q0 -56 34 -20Z" fill="#3e4a38" stroke-width="4"/><path d="M-22 6 Q0 -4 22 6" stroke="#f4f1ea" stroke-width="9"/>
        <path d="M-50 76 Q0 30 50 76Z" fill="#6a4628" stroke-width="4"/><path d="M-30 40 L30 76" stroke="#c0202a" stroke-width="10"/></g></g>`;
  }
  function masa() {   // ekose örtülü masa: kırmızı çevirmeli telefon, çay bardağı, MUHTAR isimliği, eski tüplü TV
    return `<g ${C} transform="translate(-70 0)">
      <g transform="translate(960 430)"><path d="M-30 -110 L-70 -190 M30 -110 L80 -200" stroke-width="5"/><rect x="-110" y="-120" width="220" height="190" rx="22" fill="#7a5a3a"/>
        <rect x="-86" y="-98" width="150" height="130" rx="18" fill="#4a5a68"/><rect id="muTvEkran" x="-86" y="-98" width="150" height="130" rx="18" fill="#9fc8e0" opacity=".25" stroke="none"/>
        <circle cx="88" cy="-60" r="10" fill="#c9a24a"/><circle cx="88" cy="-20" r="10" fill="#c9a24a"/><rect x="-90" y="70" width="180" height="20" fill="#5a3a20"/></g>
      <rect x="680" y="600" width="420" height="22" fill="#fff"/>
      <path d="M680 600 L1100 600 L1100 760 Q1080 776 1060 760 Q1040 776 1020 760 Q1000 776 980 760 Q960 776 940 760 Q920 776 900 760 Q880 776 860 760 Q840 776 820 760 Q800 776 780 760 Q760 776 740 760 Q720 776 700 760 Q690 770 680 760Z" fill="#fff"/>
      <g fill="#d83030" opacity=".85" stroke="none">${Array.from({ length: 11 }, (_, i) => Array.from({ length: 4 }, (_, j) => (i + j) % 2 ? "" : `<rect x="${682 + i * 38}" y="${604 + j * 38}" width="38" height="38"/>`).join("")).join("")}</g>
      <path d="M700 760 L700 905 M1080 760 L1080 905" stroke-width="16"/>
      <g transform="translate(760 590)"><path d="M-60 0 Q-64 -50 -40 -60 L40 -60 Q64 -50 60 0Z" fill="#d42a2a"/><circle cx="0" cy="-30" r="22" fill="#f4f1ea"/><circle cx="0" cy="-30" r="8" fill="#2a1a10"/>
        <path d="M-70 -66 Q-70 -90 -44 -90 L44 -90 Q70 -90 70 -66 L56 -60 L-56 -60Z" fill="#b82020"/></g>
      <g id="muCay" transform="translate(820 600)"><path d="M-18 -60 Q-8 -32 -16 -4 L16 -4 Q8 -32 18 -60Z" fill="#b8401e" opacity=".9"/><ellipse cx="0" cy="0" rx="34" ry="8" fill="#f4f1ea"/></g>
      <g transform="translate(1000 598)"><path d="M-80 0 L-60 -56 L60 -56 L80 0Z" fill="#5a3418"/><text x="0" y="-16" text-anchor="middle" ${F} font-size="34" fill="#f2c744" stroke="none">MUHTAR</text></g>
      <g transform="translate(700 600)"><line x1="0" y1="0" x2="0" y2="-120" stroke-width="5"/><path d="M2 -120 L80 -104 L2 -84Z" fill="#e30a17" stroke-width="4"/><circle cx="30" cy="-102" r="8" fill="#fff" stroke="none"/></g>
      <!-- bir torba şeker -->
      <g id="muSeker" opacity="0"><g class="sk"><path d="M-110 0 Q-130 -130 -80 -170 L80 -170 Q130 -130 110 0Z" fill="#f4f1ea"/><path d="M-80 -170 Q0 -200 80 -170" fill="none"/>
        <text x="0" y="-96" text-anchor="middle" ${F} font-size="46" fill="#1f5ab0" stroke="none">ŞEKER</text><text x="0" y="-46" text-anchor="middle" ${F} font-size="34" fill="#c0202a" stroke="none">5 KG</text></g></g>
      <!-- mühür + kağıt -->
      <g id="muMuhur" opacity="0"><rect x="-90" y="-16" width="180" height="16" fill="#fff" stroke-width="4"/>
        <g class="dmg" opacity="0"><ellipse cx="0" cy="-8" rx="58" ry="8" fill="#5a3ab0" opacity=".8" stroke="none"/></g>
        <g class="mh"><rect x="-40" y="-60" width="80" height="34" rx="8" fill="#c9a24a"/><rect x="-14" y="-140" width="28" height="84" rx="12" fill="#7a4e2a"/><circle cx="0" cy="-150" r="22" fill="#7a4e2a"/></g></g>
      <g id="muToz" opacity="0" fill="#e8e2d6" stroke="none">${[-120, -60, 60, 120].map((x, i) => `<circle class="tz" cx="${x}" cy="0" r="18"/>`).join("")}</g></g>`;
  }
  // düşünce balonu: Medine sahneleri (panel yerel koordinatı, kameradan bağımsız)
  function balon() {
    const medine = (x, y, s, ek = "") => `<g transform="translate(${x} ${y}) scale(${s})" ${C} stroke-width="4">
      <path d="M-60 120 Q-70 40 0 30 Q70 40 60 120Z" fill="#e85a8a"/><circle cx="0" cy="-10" r="44" fill="#f0c4a0"/>
      <path d="M-50 -10 Q-60 -70 0 -66 Q60 -70 50 -10 Q48 -40 30 -44 Q0 -30 -30 -44 Q-48 -40 -50 -10Z" fill="#7a3a1e"/>
      ${[-46, 46].map(x => `<circle cx="${x}" cy="10" r="7" fill="#f2c744" stroke-width="3"/>`).join("")}
      <circle cx="-15" cy="-10" r="5" fill="#000" stroke="none"/><circle cx="15" cy="-10" r="5" fill="#000" stroke="none"/><path d="M-16 14 Q0 24 16 14" fill="none" stroke="#c0304a"/>${ek}</g>`;
    const ucak = `<g class="ucak"><path d="M-90 0 Q-90 -20 -60 -20 L80 -20 Q110 -18 120 0 Q110 18 80 20 L-60 20 Q-90 20 -90 0Z" fill="#f4f1ea"/>
      <path d="M-10 -18 L-50 -70 L-24 -70 L30 -18Z M-10 18 L-50 70 L-24 70 L30 18Z" fill="#c8ccd4"/><path d="M-80 -16 L-100 -56 L-74 -56 L-56 -18Z" fill="#c0202a"/>
      ${[-40, -10, 20, 50].map(x => `<circle cx="${x}" cy="-4" r="7" fill="#9ad0e8" stroke-width="3"/>`).join("")}</g>`;
    const akcaagac = `<path d="M0 -26 L6 -12 L18 -16 L14 -2 L24 2 L6 12 L8 24 L0 18 L-8 24 L-6 12 L-24 2 L-14 -2 L-18 -16 L-6 -12Z" fill="#d42a2a" stroke="#2a1a10" stroke-width="3"/>`;
    return `<g id="muBalon" opacity="0" transform="translate(770 230)"><g class="ic">
      <circle cx="-250" cy="230" r="22" fill="#fff" stroke="#2a1a10" stroke-width="6"/><circle cx="-300" cy="300" r="13" fill="#fff" stroke="#2a1a10" stroke-width="6"/>
      <g fill="#fff" stroke="#2a1a10" stroke-width="8">${[[-180, -40, 90], [-100, -130, 100], [30, -150, 104], [150, -110, 96], [210, 10, 90], [140, 120, 96], [0, 150, 104], [-140, 110, 96]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
      <g fill="#fff">${[[-180, -40, 84], [-100, -130, 94], [30, -150, 98], [150, -110, 90], [210, 10, 84], [140, 120, 90], [0, 150, 98], [-140, 110, 90]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}<ellipse rx="240" ry="190"/></g>
      <clipPath id="muBalonK"><rect x="-230" y="-170" width="460" height="320" rx="50"/></clipPath>
      <g clip-path="url(#muBalonK)">
        <!-- 1: Medine portresi -->
        <g class="b1"><rect x="-230" y="-170" width="460" height="320" fill="#fde8f0"/>${medine(0, -10, 1.6)}
          <rect x="-120" y="96" width="240" height="56" rx="14" fill="#c0304a"/><text x="0" y="138" text-anchor="middle" ${F} font-size="44" fill="#fff">MEDİNE</text></g>
        <!-- 2: Kınada'ya gidiş -->
        <g class="b2"><rect x="-230" y="-170" width="460" height="320" fill="#a8d8f0"/><rect x="-230" y="70" width="460" height="80" fill="#8a8e98"/>
          <g class="ucak2" transform="translate(70 -60)">${ucak}</g>
          <g class="md2">${medine(-120, 10, 0.9, `<rect x="40" y="40" width="70" height="80" rx="10" fill="#7a4ab0" stroke-width="4"/><path d="M60 40 Q75 20 90 40" fill="none"/>`)}</g>
          <g transform="translate(150 60)"><line x1="0" y1="0" x2="0" y2="-110" stroke="#2a1a10" stroke-width="5"/><rect x="0" y="-110" width="90" height="56" fill="#fff" stroke="#2a1a10" stroke-width="4"/><rect x="0" y="-110" width="22" height="56" fill="#d42a2a"/><rect x="68" y="-110" width="22" height="56" fill="#d42a2a"/><g transform="translate(45 -82) scale(.9)">${akcaagac}</g></g>
          <text x="-70" y="-110" text-anchor="middle" ${F} font-size="46" fill="#d42a2a" stroke="#fff" stroke-width="8" paint-order="stroke">KINADA</text></g>
        <!-- 3: yedi bitirdi -->
        <g class="b3"><rect x="-230" y="-170" width="460" height="320" fill="#fff2d8"/>${medine(-90, -20, 1.2)}
          <g transform="translate(110 60)"><ellipse rx="110" ry="30" fill="#fff" stroke="#2a1a10" stroke-width="5"/><g class="yemek">${[[-60, -14], [-20, -22], [20, -18], [60, -12], [-40, -40], [0, -44], [40, -36]].map(([x, y]) => `<ellipse class="ym" cx="${x}" cy="${y}" rx="26" ry="16" fill="#e0a040" stroke="#2a1a10" stroke-width="4"/>`).join("")}</g></g>
          <text class="ham" x="100" y="-90" text-anchor="middle" ${F} font-size="50" fill="#c0304a" stroke="#fff" stroke-width="8" paint-order="stroke">HAM HUM!</text></g>
        <!-- 4: her sabah çay -->
        <g class="b4"><rect x="-230" y="-170" width="460" height="320" fill="#ffe8c0"/><circle cx="160" cy="-110" r="46" fill="#ffd040" stroke="#2a1a10" stroke-width="4"/>${medine(-100, -10, 1.2)}
          <g transform="translate(60 60)"><path d="M-18 -60 Q-8 -32 -16 -4 L16 -4 Q8 -32 18 -60Z" fill="#b8401e" stroke="#2a1a10" stroke-width="4"/><ellipse cx="0" cy="0" rx="34" ry="8" fill="#f4f1ea" stroke="#2a1a10" stroke-width="4"/>
            <path class="buh" d="M-6 -70 Q-16 -90 -4 -110 M8 -70 Q-2 -90 10 -110" stroke="#fff" stroke-width="5" fill="none"/></g>
          <g transform="translate(150 70)"><rect x="-60" y="-34" width="120" height="68" rx="14" fill="#fff" stroke="#2a1a10" stroke-width="4"/><text class="cay" x="0" y="14" text-anchor="middle" ${F} font-size="40" fill="#b8401e">×1</text></g>
          <text x="-30" y="-120" text-anchor="middle" ${F} font-size="40" fill="#b8401e" stroke="#fff" stroke-width="7" paint-order="stroke">HER SABAH</text></g>
        <!-- 5: kendini kurtardı (uçak uzaklaşır) -->
        <g class="b5"><rect x="-230" y="-170" width="460" height="320" fill="#a8d8f0"/><circle cx="-150" cy="-100" r="40" fill="#ffe36a"/>
          <g class="ucak5">${ucak}<text x="0" y="-36" text-anchor="middle" ${F} font-size="32" fill="#2a1a10">BAY BAY</text></g>
          <path d="M-230 120 Q-100 80 0 110 Q120 80 230 120 L230 150 L-230 150Z" fill="#8cc070"/></g>
      </g></g></g>`;
  }
  function altUI() {
    return `<g id="muIsim" opacity="0" transform="translate(30 820)"><rect x="0" y="-60" width="620" height="110" rx="16" fill="#1e1a24" fill-opacity=".85" stroke="#f2c744" stroke-width="5"/>
        <text x="24" y="-8" ${F} font-size="46" fill="#fff">YIRVAHİM YANBASAN</text><text x="24" y="34" ${F} font-size="30" fill="#f2c744">Köy Muhtarı · 35 (!)</text></g>
      <g id="muYan" opacity="0" transform="translate(380 150)"><text x="0" y="0" text-anchor="middle" ${F} font-size="60" fill="#fff" stroke="#2a1a10" stroke-width="9" paint-order="stroke">◄ YAN YAN ►</text></g>
      <g id="mu35" opacity="0" transform="translate(640 250)"><g class="k34"><rect x="-120" y="-70" width="240" height="120" rx="18" fill="#fff" stroke="#2a1a10" stroke-width="6"/>
        <text x="-20" y="24" text-anchor="middle" ${F} font-size="84" fill="#2a1a10">34</text><path d="M60 -30 L110 20 M110 -30 L60 20" stroke="#d42a2a" stroke-width="14" stroke-linecap="round"/></g>
        <g class="k35"><rect x="-120" y="-70" width="240" height="120" rx="18" fill="#f2c744" stroke="#2a1a10" stroke-width="6"/>
        <text x="-20" y="24" text-anchor="middle" ${F} font-size="84" fill="#2a1a10">35</text><path d="M58 -6 L78 16 L112 -30" stroke="#2a9a4a" stroke-width="14" fill="none" stroke-linecap="round"/></g></g>
      <g id="muNota" opacity="0" ${F} font-size="70" fill="#f2c744" stroke="#2a1a10" stroke-width="7" paint-order="stroke"><text class="n1" x="230" y="260">♪</text><text class="n2" x="540" y="220">♫</text><text class="n3" x="200" y="400">♪</text></g>
      <g id="muSoru" opacity="0" transform="translate(500 180)"><text x="0" y="0" text-anchor="middle" ${F} font-size="130" fill="#f2c744" stroke="#2a1a10" stroke-width="10" paint-order="stroke">?</text></g>
      <g id="muKalp" opacity="0" transform="translate(560 260)"><path d="M0 40 Q-80 -10 -50 -60 Q-20 -90 0 -50 Q20 -90 50 -60 Q80 -10 0 40Z" fill="#e8302a" stroke="#2a1a10" stroke-width="6"/>
        <text x="0" y="96" text-anchor="middle" ${F} font-size="44" fill="#fff" stroke="#2a1a10" stroke-width="7" paint-order="stroke">%100</text></g>
      <g id="muKut" opacity="0" transform="translate(860 470)"><text x="0" y="0" text-anchor="middle" ${F} font-size="90" fill="#5a3ab0" stroke="#fff" stroke-width="10" paint-order="stroke" transform="rotate(-8)">KÜT!</text></g>
      <g id="muOfke" opacity="0" transform="translate(220 230)"><text x="0" y="0" text-anchor="middle" ${F} font-size="110" fill="#e8302a" stroke="#2a1a10" stroke-width="9" paint-order="stroke">?!</text></g>
      <g id="muTer" opacity="0"><path d="M0 -30 Q-18 0 0 14 Q18 0 0 -30Z" fill="#9fd8f8" stroke="#2a1a10" stroke-width="4"/></g>`;
  }
  // üst panel: sağlık kayıt formu (ekran koordinatı)
  function formSVG() {
    const satir = (i, ad) => `<text x="-265" y="${-44 + i * 62}" ${F} font-size="32" fill="#5a6a7a">${ad}</text>
      <rect x="-60" y="${-76 + i * 62}" width="345" height="46" rx="8" fill="#eef4f6" stroke="#9ab" stroke-width="3"/>
      <text class="d0" x="-46" y="${-42 + i * 62}" ${F} font-size="34" fill="#2a1a10"></text><path class="ciz" d="M-40 ${-54 + i * 62} L${120} ${-54 + i * 62}" stroke="#d42a2a" stroke-width="7" opacity="0"/>
      <text class="d1" x="128" y="${-42 + i * 62}" ${F} font-size="34" fill="#d42a2a"></text>`;
    return `<g id="muForm" opacity="0" transform="translate(830 660)">
      <rect x="-290" y="-190" width="590" height="400" rx="24" fill="#fff" stroke="#2a1a10" stroke-width="7"/>
      <rect x="-290" y="-190" width="590" height="70" rx="24" fill="#2c4a8a"/><rect x="-290" y="-146" width="590" height="26" fill="#2c4a8a"/>
      <text x="5" y="-140" text-anchor="middle" ${F} font-size="36" fill="#fff">SAĞLIK KAYIT FORMU</text>
      ${["ADI", "SOYADI", "YAŞ", "MEDENİ HAL", "ŞEKER"].map((a, i) => `<g class="sat" data-i="${i}">${satir(i, a)}</g>`).join("")}
      <rect id="muImlec" x="0" y="0" width="5" height="36" fill="#2a1a10"/></g>`;
  }

  window.muhtarKur = (ids, sahne) => {
    const arka = el("arkaMuhtar");
    arka.style.display = sahne === "cagri_muhtar" ? "" : "none";
    arka.innerHTML = "";
    if (sahne !== "cagri_muhtar") return;
    const O = window.CAGRI_OFIS;
    arka.innerHTML = `<clipPath id="muUstKes"><rect x="0" y="0" width="1080" height="954"/></clipPath>
      <clipPath id="muAltKes"><rect x="0" y="966" width="1080" height="954"/></clipPath>
      <g clip-path="url(#muUstKes)"><g id="muUst">${O.ofisArka()}${O.bolSaat()}${O.ofisSandalye()}<g id="muUstK"></g>${O.ofisOn()}</g>${formSVG()}</g>
      <g clip-path="url(#muAltKes)"><g transform="translate(0 966)"><g id="muKam">${oda()}<g id="muKarN"></g><g id="muKarY"></g>${masa()}</g>${balon()}${altUI()}</g></g>
      <rect x="-10" y="952" width="1100" height="16" fill="#1e1a24"/>`;
    if (el("gozde")) el("muUstK").appendChild(el("gozde"));
    if (el("yirvahim")) el("muKarY").appendChild(el("yirvahim"));
    if (el("nine")) el("muKarN").appendChild(el("nine"));
  };

  function koy(r, id, x, ayak, sc, egim = 0) {
    const k = KARAKTERLER[id], boy = k.kalca + k.uyluk + k.baldir + 30;
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${(ayak - boy * sc).toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${sc})`);
    r.bacakKok.forEach(b => b && (b.style.display = ""));
    const ox = k.kalca > 700 ? 78 : 62;
    r.bacakKok[0].setAttribute("transform", `translate(${-ox} ${k.kalca})`); r.bacakKok[1].setAttribute("transform", `translate(${ox} ${k.kalca})`);
    return k;
  }
  function yanAdim(r, k, faz, gen) {   // yan yan yürüyüş: bacaklar açılıp kapanır
    const a = Math.abs(Math.sin(faz)) * gen;
    r.bacakSol.uyluk.setAttribute("transform", `rotate(${a.toFixed(1)})`); r.bacakSag.uyluk.setAttribute("transform", `rotate(${(-a).toFixed(1)})`);
    r.bacakSol.diz.setAttribute("transform", `translate(0 ${k.uyluk}) rotate(${(-a * 0.4).toFixed(1)})`); r.bacakSag.diz.setAttribute("transform", `translate(0 ${k.uyluk}) rotate(${(a * 0.4).toFixed(1)})`);
  }
  const goster = (id, o, sc = 1) => { const e = el(id); if (!e) return; e.setAttribute("opacity", Math.max(0, Math.min(1, o)).toFixed(3));
    const m = e.getAttribute("transform").match(/translate\([^)]*\)/)[0]; e.setAttribute("transform", `${m} scale(${sc.toFixed(3)})`); };
  function alan(i, d0, d1, ciz) {   // form satırı: d0 yazısı (yazılma oranıyla), üstü çizili mi, kırmızı düzeltme
    const g = document.querySelector(`#muForm .sat[data-i="${i}"]`);
    g.querySelector(".d0").textContent = d0; g.querySelector(".d1").textContent = d1 || "";
    const c = g.querySelector(".ciz"); c.setAttribute("opacity", ciz > 0 ? 1 : 0);
    c.setAttribute("d", `M-50 ${-54 + i * 62} L${(-50 + 170 * ciz).toFixed(1)} ${-54 + i * 62}`);
  }
  const yaz = (m, u) => m.slice(0, Math.round(m.length * Math.max(0, Math.min(1, u))));

  window.muhtarKare = (a, xi) => {
    if (a.sahne !== "cagri_muhtar") return 0;
    const e = a.efekt || {}, s = e.t ?? 0, ad = e.ad || "mu_y", t = a.t, R = KARE_REF, rp = a.replik || 0;
    const G = R.gozde, Y = R.yirvahim, N = R.nine;
    const kon = ad === "mu_g" ? "G" : ad === "mu_y" ? "Y" : "-";
    let sars = 0;
    // ---- üst panel: ofis, Gözde masada ----
    const zU = kon === "G" ? 1.08 + 0.04 * Math.min(s, 3) / 3 : 1;
    el("muUst").setAttribute("transform", `translate(540 520) scale(${(0.8 * zU).toFixed(4)}) translate(-540 -880)`);
    if (G) { G.g.setAttribute("transform", "translate(540 880) scale(.74)"); G.bacakKok.forEach(b => b && (b.style.display = "none")); }
    const sa = t * 0.05;
    el("ofSaatY") && el("ofSaatY").setAttribute("transform", `rotate(${(sa * 30) % 360} 960 120)`);
    el("ofSaatK") && el("ofSaatK").setAttribute("transform", `rotate(${(sa * 360) % 360} 960 120)`);
    el("ofBuhar") && el("ofBuhar").setAttribute("transform", `translate(0 ${-(t * 20) % 20})`);
    el("ofBitki") && el("ofBitki").setAttribute("transform", `rotate(${Math.sin(t * 0.8) * 2})`);
    el("bolSaatS") && el("bolSaatS").setAttribute("transform", `rotate(${(Math.floor(t) * 6 + 120) % 360})`);
    el("ofEkranUzgun") && el("ofEkranUzgun").setAttribute("opacity", rp >= 39 && rp <= 41 ? 1 : 0);
    el("ofEkranNormal") && el("ofEkranNormal").setAttribute("opacity", rp >= 39 && rp <= 41 ? 0 : 0.85);
    // ---- sağlık kayıt formu ----
    const fo = rp < 5 ? 0 : rp === 5 ? ar(0.2, 0.6, s) : rp >= 42 ? 1 - ar(0.3, 0.8, s) : 1;
    el("muForm").setAttribute("opacity", fo.toFixed(3));
    el("muForm").setAttribute("transform", `translate(810 660) scale(${(0.6 * (0.8 + 0.2 * fo)).toFixed(3)})`);
    const adU = rp > 6 ? 1 : rp === 6 ? ar(0.2, 0.7, s) : 0, adC = rp > 7 ? 1 : rp === 7 ? ar(1.0, 1.25, s) : 0;
    alan(0, yaz("İBRAHİM", adU), adC >= 1 ? (rp === 7 ? yaz("YIRVAHİM", ar(1.3, 1.9, s)) : "YIRVAHİM") : "", adC);
    alan(1, yaz("YANBASAN", rp > 10 ? 1 : rp === 10 ? ar(0.1, 0.7, s) : 0), "", 0);
    const y35 = rp > 15 ? 1 : rp === 15 ? ar(1.0, 1.5, s) : 0, y61 = rp > 17 ? 1 : rp === 17 ? ar(0.1, 0.35, s) : 0;
    alan(2, yaz("35", y35), y61 >= 1 ? "61 !" : "", y61);
    const md = rp > 20 ? 1 : rp === 20 ? ar(0.4, 1.2, s) : 0, mdC = rp > 22 ? 1 : rp === 22 ? ar(0.5, 0.8, s) : 0;
    const bk = rp > 30 ? 1 : rp === 30 ? ar(0.6, 1.0, s) : 0;
    alan(3, bk > 0 ? yaz("BEKAR", bk) : yaz("MEDİNE?", md), bk > 0 ? (rp > 30 || s > 2.6 ? "?!" : "") : "", bk > 0 ? 0 : mdC);
    const sk = rp > 38 ? 1 : rp === 38 ? ar(0.8, 1.4, s) : 0, skC = rp > 39 ? 1 : rp === 39 ? ar(0.2, 0.5, s) : 0;
    alan(4, yaz("1 TORBA", sk), skC >= 1 ? "HASTALIK!" : "", skC);
    el("muImlec").setAttribute("opacity", fo > 0.5 && Math.sin(t * 8) > 0 ? 1 : 0);
    el("muImlec").setAttribute("transform", `translate(${-46 + 4} ${-76 + 5 + Math.min(4, Math.max(0, rp < 10 ? 0 : rp < 15 ? 1 : rp < 19 ? 2 : rp < 36 ? 3 : 4)) * 62})`);

    // ---- alt panel: muhtar ----
    let yx = YX, yEgim = Math.sin(t * 1.1) * 1.2, yanY = 0, yAdim = 0;
    if (rp === 9) { const u = ar(0.25, 2.1, s); yx = YX + Math.sin(u * Math.PI * 2) * 150; yAdim = u > 0 && u < 1 ? 1 : 0; yEgim = Math.sin(u * Math.PI * 2) * 6; yanY = u > 0 && u < 1 ? 1 : 0; }
    if (rp === 11 && s > 1.0) { const u = (s - 1.0); yx = YX + Math.sin(u * 4) * 70; yAdim = 1; yEgim = Math.cos(u * 4) * 5; }
    const dans = rp === 41 ? ar(0.4, 0.7, s) : 0;
    if (dans) { yx = YX + Math.sin(t * 6) * 40 * dans; yEgim = Math.sin(t * 6) * 8 * dans; yAdim = dans; }
    if (Y) {
      const k = koy(Y, "yirvahim", yx, AYAK - (dans ? Math.abs(Math.sin(t * 6)) * 16 : 0), SC, yEgim);
      yanAdim(Y, k, yAdim ? t * (dans ? 6 : 9) : 0, yAdim ? (dans ? 10 : 16) : 0);
      const ks = Y.g.querySelector(".muhtarKusak"); if (ks) ks.setAttribute("opacity", rp > 31 || (rp === 31 && s > 1.0) ? 1 : 0);
    }
    // Nine: "karım da yan basıyor" → kapıdan yan yan girer, gider; "bekarım" deyince kapıda oklavayla belirir
    let nx = -200, nAc = 0;
    if (rp === 11) { const u = ar(0.6, 1.6, s); nx = L2(NX - 40, NX + 60, u); nAc = ar(0.3, 0.6, s); }
    if (rp === 12) { nx = NX + 60 + Math.sin(s * 4) * 40; nAc = 1; }
    if (rp === 13) { nx = L2(NX + 60, NX - 40, ar(1.6, 2.8, s)); nAc = 1 - ar(2.8, 3.2, s); if (s > 3.0) nx = -200; }
    const kizgin = rp === 30 && s > 1.0 || rp === 31;
    if (kizgin) { nx = NX + 10; nAc = 1; }
    if (N) {
      const k = koy(N, "nine", nx, AYAK - 10, SC * 0.92, Math.sin(t * 9) * (rp >= 11 && rp <= 13 ? 5 : 0));
      yanAdim(N, k, rp >= 11 && rp <= 13 ? t * 9 + 1 : 0, rp >= 11 && rp <= 13 ? 14 : 0);
      N.g.style.opacity = nx > -100 ? 1 : 0;
    }
    el("muKapi").setAttribute("transform", `translate(52 0) scale(${(1 - 0.75 * nAc).toFixed(3)} 1) translate(-52 0)`);
    // kamera: konuşan muhtarsa hafifçe ona yaklaşır
    const zA = kon === "Y" ? 1.03 + 0.03 * Math.min(s, 3) / 3 : 1;
    const cx = kon === "Y" ? 515 : 540;
    el("muKam").setAttribute("transform", `translate(540 477) scale(${zA.toFixed(4)}) translate(${-cx} -477)`);
    // saat
    el("muSaatK").setAttribute("transform", `rotate(${(t * 6) % 360})`); el("muSaatY").setAttribute("transform", `rotate(${(t * 0.5 + 200) % 360})`);
    el("muTvEkran").setAttribute("opacity", (0.2 + 0.1 * Math.sin(t * 13)).toFixed(3));
    // isim bandı
    const isim = rp === 5 ? ar(0.4, 0.8, s) : rp >= 6 && rp <= 8 ? 1 - (rp === 8 ? ar(1.6, 2.2, s) : 0) : 0;
    el("muIsim").setAttribute("opacity", isim.toFixed(3));
    el("muIsim").setAttribute("transform", `translate(${(30 - 640 * (1 - yum(Math.min(1, isim * 1.5)))).toFixed(1)} 820)`);
    goster("muYan", yanY || (rp === 11 && s > 1.0) ? 1 : 0, 1 + 0.06 * Math.sin(t * 9));
    // 34 / 35
    const k35 = rp === 15 ? ar(1.0, 1.3, s) : rp === 16 ? 1 : rp === 17 ? 1 - ar(0.9, 1.2, s) : 0;
    goster("mu35", k35, pp(rp === 15 ? ar(1.0, 1.4, s) : 1));
    const yok = rp === 16 && s < 1.25;
    el("mu35").querySelector(".k34").setAttribute("opacity", rp === 16 && yok || rp === 15 ? (rp === 15 ? 0 : 1) : 0);
    el("mu35").querySelector(".k35").setAttribute("opacity", rp === 15 || (rp === 16 && !yok) || rp === 17 ? 1 : 0);
    // 61 → muhtarın şakağından ter damlası
    const ter = rp === 17 || rp === 18 ? 1 : 0;
    el("muTer").setAttribute("opacity", ter);
    el("muTer").setAttribute("transform", `translate(${(yx + 70 * 1.06).toFixed(1)} ${(250 + ((t * 40) % 50)).toFixed(1)})`);
    // Medine düşünce balonu
    const sahneNo = rp === 20 ? 1 : rp === 21 || rp === 23 || rp === 24 || rp === 25 ? 2 : rp === 26 ? 3 : rp === 27 ? 4 : rp === 28 ? 5 : rp === 22 ? 1 : 0;
    const bo = sahneNo ? (rp === 20 ? ar(0.2, 0.5, s) : rp === 28 ? 1 - ar(1.8, 2.1, s) : 1) : 0;
    const bl = el("muBalon");
    bl.setAttribute("opacity", bo.toFixed(3));
    bl.setAttribute("transform", `translate(770 230) scale(${(0.8 * (rp === 20 ? 0.6 + 0.4 * pp(ar(0.2, 0.6, s)) : 1)).toFixed(3)})`);
    for (let i = 1; i <= 5; i++) bl.querySelector(".b" + i).setAttribute("opacity", sahneNo === i ? 1 : 0);
    if (sahneNo === 2) {
      const yurU = rp === 21 ? ar(0.8, 2.4, s) : 1;
      bl.querySelector(".md2").setAttribute("transform", `translate(${(yurU * 150).toFixed(1)} 0)`);
      bl.querySelector(".ucak2").setAttribute("transform", `translate(${(70 + (rp >= 23 ? (t * 40) % 60 : 0)).toFixed(1)} ${(-60 + Math.sin(t * 2) * 6).toFixed(1)})`);
    }
    if (sahneNo === 3) {
      const yu = ar(0.3, 2.4, s);
      bl.querySelectorAll(".ym").forEach((m, i) => m.setAttribute("opacity", i / 7 < 1 - yu ? 1 : 0));
      bl.querySelector(".ham").setAttribute("transform", `translate(0 ${(Math.sin(t * 12) * 4).toFixed(1)})`);
    }
    if (sahneNo === 4) { bl.querySelector(".cay").textContent = `×${1 + Math.floor(ar(0.2, 1.9, s) * 8)}`; bl.querySelector(".buh").setAttribute("transform", `translate(0 ${(-(t * 20) % 16).toFixed(1)})`); }
    if (sahneNo === 5) { const u = ar(0.1, 1.9, s); bl.querySelector(".ucak5").setAttribute("transform", `translate(${L2(-80, 300, u).toFixed(1)} ${L2(40, -150, u).toFixed(1)}) rotate(-18) scale(${L2(1, 0.5, u).toFixed(3)})`); }
    // "Ben bekarım" → Nine kapıda: ?!
    goster("muOfke", kizgin ? ar(1.1, 1.3, rp === 30 ? s : 9) : 0, 1 + 0.08 * Math.sin(t * 14));
    // muhtar kuşağı + mühür KÜT
    const mOn = rp > 31 ? 1 : rp === 31 ? ar(1.0, 1.3, s) : 0;
    el("muMuhur").setAttribute("opacity", mOn.toFixed(3));
    el("muMuhur").setAttribute("transform", "translate(910 600)"); if (rp > 35) el("muMuhur").setAttribute("opacity", 0);
    const vur = rp === 31 ? s - 2.4 : -1;
    const mz = vur < 0 ? -60 : vur < 0.12 ? L2(-60, 0, vur / 0.12) : vur < 0.5 ? 0 : -L2(0, 60, Math.min(1, (vur - 0.5) / 0.3));
    el("muMuhur").querySelector(".mh").setAttribute("transform", `translate(0 ${(rp > 31 ? -60 : mz).toFixed(1)})`);
    el("muMuhur").querySelector(".dmg").setAttribute("opacity", rp > 31 || vur > 0.1 ? 1 : 0);
    goster("muKut", vur > 0.1 && vur < 1.0 ? 1 - ar(0.8, 1.0, vur) : 0, pp(ar(0.1, 0.3, vur)));
    if (vur > 0.1 && vur < 0.3) sars = 8 * (1 - (vur - 0.1) / 0.2);
    // sağlık %100
    goster("muKalp", rp === 34 ? ar(0.2, 0.5, s) : rp === 35 ? 1 - ar(0.4, 0.8, s) : 0, 1 + 0.1 * Math.abs(Math.sin(t * 6)));
    // "Ne? Şeker?"
    goster("muSoru", rp === 37 ? ar(0.1, 0.3, s) * (1 - ar(2.6, 3.0, s)) : rp === 39 || rp === 40 ? 1 : 0, 1 + 0.05 * Math.sin(t * 5));
    // bir torba şeker masaya iner
    const sd = rp > 38 ? 1 : rp === 38 ? ar(0.4, 0.75, s) : 0;
    el("muSeker").setAttribute("opacity", sd > 0 ? 1 : 0);
    el("muSeker").setAttribute("transform", `translate(960 ${(L2(-200, 600, sd * sd)).toFixed(1)}) rotate(${(-6 * (1 - sd)).toFixed(1)})`);
    const ti = rp === 38 ? s - 0.75 : -1;
    el("muToz").setAttribute("opacity", ti > 0 && ti < 0.6 ? (1 - ti / 0.6).toFixed(3) : 0);
    el("muToz").setAttribute("transform", `translate(960 600) scale(${(1 + Math.max(0, ti) * 2).toFixed(3)})`);
    if (ti > 0 && ti < 0.2) sars = Math.max(sars, 6 * (1 - ti / 0.2));
    // şeker dansı
    el("muNota").setAttribute("opacity", dans.toFixed(3));
    ["n1", "n2", "n3"].forEach((c, i) => el("muNota").querySelector("." + c).setAttribute("transform", `translate(0 ${(-((t * 60 + i * 40) % 120)).toFixed(1)})`));
    return sars;
  };
})();
