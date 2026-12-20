// "Maç izlerken elektrik kesilirse": bölünmüş çağrı ekranı. Üstte elektrik ARIZA HATTI 186 — Meltem, ARIZA KAYDI formu,
// kesinti haritası; altta Doğancı'da elektriği kesik, mum ışığında salon: sarı-kırmızı formalı taraftar abi.
// Anlattıkları altta canlanır (az önceki maç ve kesinti, 10 dakika sayacı, arıza ekibi, öfke bulutu, pankart,
// şalter komplosu, elektrik kabına tırmanma); çağrı kapanınca elektrik gelir ama maç bitmiştir.
// Replik numaraları (a.replik) bölümün senaryosuna göredir: bolumler/030-elektrik.  sahne.html: elektrikKur / elektrikKare
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const el = id => document.getElementById(id);
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  const pp = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * 0.3 - (1 - u) * 0.5;
  const AYAK = 905, HX = 290, SC = 0.5;
  const SARI = "#f6c21a", KIRMIZI = "#c8102e";

  // ---------------- alt panel: salon (panel yerel koordinatı 1080 x 954) ----------------
  function salon() {
    const bina = (x, w, h) => `<rect x="${x}" y="${420 - h}" width="${w}" height="${h}" fill="#20264a" stroke="none"/>
      ${Array.from({ length: Math.floor(h / 46) * 2 }, (_, i) => `<rect class="pen" x="${x + 10 + (i % 2) * (w / 2 - 4)}" y="${420 - h + 14 + Math.floor(i / 2) * 46}" width="${w / 2 - 20}" height="24" fill="#ffd56a" stroke="none"/>`).join("")}`;
    return `<g ${C}>
      <rect x="-300" y="-300" width="1680" height="1000" fill="#c9b48e"/>
      <g stroke="#b8a27a" stroke-width="10" opacity=".7">${Array.from({ length: 16 }, (_, i) => `<line x1="${-260 + i * 100}" y1="-300" x2="${-260 + i * 100}" y2="700"/>`).join("")}</g>
      <rect x="-300" y="640" width="1680" height="22" fill="#8a6a4a"/>
      <!-- pencere: dışarısı da karanlık (bütün mahalle kesik) -->
      <g transform="translate(40 70)"><rect x="0" y="0" width="320" height="380" fill="#1a2048"/>
        <clipPath id="elPenK"><rect x="0" y="0" width="320" height="380"/></clipPath>
        <g clip-path="url(#elPenK)"><circle cx="250" cy="70" r="34" fill="#fff3c4" stroke="none"/>
          <g fill="#fff" stroke="none">${[[40, 40], [120, 90], [190, 30], [290, 150], [70, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g>
          ${bina(-10, 90, 230)}${bina(90, 70, 160)}${bina(170, 100, 270)}${bina(280, 70, 190)}</g>
        <rect x="0" y="0" width="320" height="380" fill="none"/><path d="M160 0 L160 380 M0 190 L320 190" stroke-width="10"/>
        <path d="M-40 -20 Q-10 200 -40 420 L30 420 Q10 200 30 -20Z" fill="#8a2a3a"/><path d="M360 -20 Q330 200 360 420 L290 420 Q310 200 290 -20Z" fill="#8a2a3a"/>
        <rect x="-60" y="-34" width="440" height="20" rx="8" fill="#5a3a24"/></g>
      <!-- tablo -->
      <g transform="translate(520 110)"><rect x="0" y="0" width="170" height="120" fill="#8a5a30"/><rect x="14" y="14" width="142" height="92" fill="#a8d0e8" stroke-width="4"/>
        <path d="M14 106 L60 50 L90 80 L120 40 L156 106Z" fill="#4a8a4a" stroke-width="4"/></g>
      <!-- tv ünitesi ve televizyon -->
      <g transform="translate(790 0)"><rect x="-190" y="600" width="380" height="110" rx="8" fill="#7a5034"/><path d="M-190 650 L190 650 M0 600 L0 710" stroke-width="5"/>
        <rect x="-170" y="590" width="340" height="16" fill="#5a3a24"/><rect x="-24" y="560" width="48" height="34" fill="#2a2a30"/>
        <rect x="-180" y="350" width="360" height="216" rx="12" fill="#1a1a20"/>
        <g id="elTv"><rect x="-164" y="364" width="328" height="188" rx="4" fill="#0c0e14" stroke="none"/>
          <path d="M-150 380 L-60 380" stroke="#2a2e3a" stroke-width="8" opacity=".8"/>
          <clipPath id="elTvK"><rect x="-164" y="364" width="328" height="188" rx="4"/></clipPath>
          <g id="elMac" clip-path="url(#elTvK)" opacity="0"><rect x="-170" y="360" width="340" height="200" fill="#2e9a46" stroke="none"/>
            <g stroke="#bff0c8" stroke-width="4" fill="none"><rect x="-150" y="376" width="300" height="164"/><line x1="0" y1="376" x2="0" y2="540"/><circle cx="0" cy="458" r="30"/><rect x="100" y="420" width="50" height="76"/></g>
            <g stroke="#2a8a3e" stroke-width="18" opacity=".5">${[-120, -60, 0, 60, 120].map(x => `<line x1="${x}" y1="360" x2="${x}" y2="560"/>`).join("")}</g>
            <g id="elOyuncu" stroke="#1a1a20" stroke-width="3">${[[-60, 440, 0], [-20, 490, 0], [30, 430, 0], [60, 470, 1], [100, 450, 1], [130, 480, 1]].map(([x, y, b], i) => `<g class="oy" data-i="${i}" data-x="${x}" data-y="${y}">${b ? `<circle r="12" fill="#f4f4f8"/><path d="M-12 0 L12 0" stroke="#2a4ab0" stroke-width="6"/>` : `<path d="M0 -12 A12 12 0 0 0 0 12Z" fill="${SARI}"/><path d="M0 -12 A12 12 0 0 1 0 12Z" fill="${KIRMIZI}"/><circle r="12" fill="none"/>`}</g>`).join("")}
              <circle id="elTop" r="7" fill="#fff"/></g>
            <rect x="-160" y="368" width="128" height="30" rx="6" fill="#1a1a20" stroke="none" opacity=".85"/>
            <text id="elSkor" x="-96" y="391" text-anchor="middle" ${F} font-size="22" fill="#fff" stroke="none">1-1  89'</text>
            <text id="elGol" x="0" y="470" text-anchor="middle" ${F} font-size="34" fill="${SARI}" stroke="#2a1a10" stroke-width="5" paint-order="stroke" opacity="0">GOL POZİSYONU!</text></g>
          <g id="elBitti" opacity="0"><rect x="-164" y="364" width="328" height="188" rx="4" fill="#14264a" stroke="none"/>
            <text x="0" y="420" text-anchor="middle" ${F} font-size="34" fill="${SARI}" stroke="none">MAÇ SONUCU</text>
            <text x="0" y="486" text-anchor="middle" ${F} font-size="58" fill="#fff" stroke="none">2 - 1</text>
            <text x="0" y="532" text-anchor="middle" ${F} font-size="26" fill="#9ab8f0" stroke="none">KAÇIRDIN ABİ...</text></g>
          <rect id="elZzt" x="-164" y="364" width="328" height="188" fill="#fff" stroke="none" opacity="0"/></g></g>
      <!-- lambader -->
      <g transform="translate(470 0)"><rect x="-6" y="300" width="12" height="345" fill="#3a3a40"/><ellipse cx="0" cy="645" rx="46" ry="10" fill="#3a3a40"/>
        <path d="M-60 300 L-36 220 L36 220 L60 300Z" fill="#e8d8b0"/><ellipse id="elLamba" cx="0" cy="360" rx="150" ry="120" fill="#fff2b0" opacity="0" stroke="none"/></g>
      <!-- koltuk -->
      <g transform="translate(560 0)"><rect x="-140" y="470" width="280" height="200" rx="40" fill="#4a7a52"/><rect x="-170" y="560" width="70" height="140" rx="26" fill="#3e6a46"/><rect x="100" y="560" width="70" height="140" rx="26" fill="#3e6a46"/>
        <rect x="-100" y="620" width="200" height="70" rx="20" fill="#5a8a62"/><rect x="-140" y="700" width="20" height="30" fill="#3a2a20"/><rect x="120" y="700" width="20" height="30" fill="#3a2a20"/></g>
      <!-- zemin, halı -->
      <rect x="-300" y="662" width="1680" height="400" fill="#7a5638"/>
      <g stroke="#6a4a2e" stroke-width="5">${Array.from({ length: 6 }, (_, i) => `<line x1="-300" y1="${700 + i * 50}" x2="1380" y2="${700 + i * 50}"/>`).join("")}</g>
      <ellipse cx="560" cy="860" rx="420" ry="70" fill="#8a2a34"/><ellipse cx="560" cy="860" rx="360" ry="50" fill="none" stroke="#c8a040" stroke-width="5"/></g>`;
  }
  function sehpa() {   // önde sehpa, mum ve çay bardağı (karakterin önünde değil, sağında)
    return `<g transform="translate(700 0)" ${C}><rect x="-110" y="830" width="220" height="24" rx="8" fill="#8a5a30"/><rect x="-96" y="852" width="16" height="70" fill="#6a4020"/><rect x="80" y="852" width="16" height="70" fill="#6a4020"/>
      <g transform="translate(-40 830)"><rect x="-14" y="-70" width="28" height="70" rx="4" fill="#f4ecd8"/><path d="M0 -70 L0 -82" stroke-width="4"/>
        <path id="elAlev" d="M0 -120 Q-14 -96 -8 -84 Q0 -78 8 -84 Q14 -96 0 -120Z" fill="#ffb030" stroke="#c86a10" stroke-width="3"/></g>
      <g transform="translate(50 830)"><path d="M-16 -54 L16 -54 L12 0 L-12 0Z" fill="#c8502a" fill-opacity=".85" stroke-width="4"/><ellipse cx="0" cy="2" rx="22" ry="6" fill="#e8e0d0" stroke-width="4"/></g></g>`;
  }
  function balon() {
    const kisi = (x, y, s, sapka) => `<g transform="translate(${x} ${y}) scale(${s})" ${C} stroke-width="4">
      <path d="M-40 110 Q-44 40 0 34 Q44 40 40 110Z" fill="${sapka ? "#ef7d2a" : SARI}"/>${sapka ? `<path d="M-40 70 L40 70 M-40 86 L40 86" stroke="#e8e8e8" stroke-width="7"/>` : `<path d="M0 34 L0 110 L40 110 Q44 40 0 34Z" fill="${KIRMIZI}"/>`}
      <circle cx="0" cy="0" r="34" fill="#e2a97c"/>${sapka ? `<path d="M-38 -6 Q-36 -46 0 -46 Q36 -46 38 -6Z" fill="${SARI}"/><rect x="-44" y="-10" width="88" height="10" rx="4" fill="${SARI}"/>` : `<path d="M-30 -18 Q0 -40 30 -18 Q0 -28 -30 -18Z" fill="#1c1612"/><path d="M-24 18 Q-12 10 0 16 Q12 10 24 18 Q12 26 0 20 Q-12 26 -24 18Z" fill="#1c1612"/>`}
      <circle cx="-12" cy="2" r="4" fill="#000" stroke="none"/><circle cx="12" cy="2" r="4" fill="#000" stroke="none"/></g>`;
    const kivilcim = (x, y) => `<g transform="translate(${x} ${y})" class="kv"><path d="M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6Z" fill="#fff36a" stroke="#c87a10" stroke-width="3"/></g>`;
    return `<g id="elBalon" opacity="0" transform="translate(760 250)"><g class="ic">
      <circle cx="-260" cy="220" r="22" fill="#fff" stroke="#2a1a10" stroke-width="6"/><circle cx="-310" cy="290" r="13" fill="#fff" stroke="#2a1a10" stroke-width="6"/>
      <g fill="#fff" stroke="#2a1a10" stroke-width="8">${[[-180, -40, 90], [-100, -130, 100], [30, -150, 104], [150, -110, 96], [210, 10, 90], [140, 120, 96], [0, 150, 104], [-140, 110, 96]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
      <g fill="#fff">${[[-180, -40, 84], [-100, -130, 94], [30, -150, 98], [150, -110, 90], [210, 10, 84], [140, 120, 90], [0, 150, 98], [-140, 110, 90]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}<ellipse rx="240" ry="190"/></g>
      <clipPath id="elBalonK"><rect x="-230" y="-170" width="460" height="320" rx="50"/></clipPath>
      <g clip-path="url(#elBalonK)">
        <!-- 1: saat kaçta? -->
        <g class="b1"><rect x="-230" y="-170" width="460" height="320" fill="#ffe9c0"/>
          <g transform="translate(-70 -10)" stroke="#2a1a10" stroke-width="6"><circle r="110" fill="#fff"/>
            ${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<line x1="${(Math.sin(a) * 80).toFixed(0)}" y1="${(-Math.cos(a) * 80).toFixed(0)}" x2="${(Math.sin(a) * 94).toFixed(0)}" y2="${(-Math.cos(a) * 94).toFixed(0)}" stroke-width="5"/>`; }).join("")}
            <line class="yk" x1="0" y1="0" x2="0" y2="-80" stroke-width="6"/><line class="ak" x1="0" y1="0" x2="0" y2="-54" stroke-width="10"/><circle r="9" fill="#2a1a10"/></g>
          <text class="sr" x="130" y="40" text-anchor="middle" ${F} font-size="170" fill="#ef7d2a" stroke="#2a1a10" stroke-width="10" paint-order="stroke">?</text></g>
        <!-- 2: arıza ekibi direkte -->
        <g class="b2"><rect x="-230" y="-170" width="460" height="320" fill="#a8d8f0"/><rect x="-230" y="100" width="460" height="50" fill="#a8a4ae"/>
          <g stroke="#2a1a10" stroke-width="5"><rect x="-14" y="-170" width="28" height="280" fill="#7a5a3a"/><rect x="-110" y="-130" width="220" height="16" fill="#7a5a3a"/>
            <path d="M-230 -100 Q-150 -80 -100 -122 M100 -122 Q160 -80 230 -100" fill="none" stroke-width="4"/>
            <rect x="60" y="-20" width="140" height="120" rx="8" fill="#f4f1ea"/><rect x="60" y="-20" width="140" height="34" rx="8" fill="#ef7d2a"/></g>
          <text x="130" y="6" text-anchor="middle" ${F} font-size="22" fill="#fff">ARIZA EKİBİ</text>
          <path d="M110 40 L100 66 L118 62 L108 92" stroke="#ef7d2a" stroke-width="7" fill="none"/><text x="160" y="76" text-anchor="middle" ${F} font-size="30" fill="#2a1a10">186</text>
          <g class="isci">${kisi(-60, -40, 0.85, 1)}</g>${kisi(-150, 40, 0.85, 1)}</g>
        <!-- 3: pankart -->
        <g class="b3"><rect x="-230" y="-170" width="460" height="320" fill="#20264a"/>
          ${[-150, 150].map((x, i) => `<g class="bay" data-i="${i}" transform="translate(${x} 40)"><line x1="0" y1="80" x2="0" y2="-120" stroke="#6a4a2a" stroke-width="8"/>
            <path d="M0 -120 L80 -100 L0 -70Z" fill="${i ? KIRMIZI : SARI}" stroke="#2a1a10" stroke-width="4"/></g>`).join("")}
          <g class="pk"><rect x="-170" y="-110" width="340" height="150" rx="12" fill="#fff" stroke="#2a1a10" stroke-width="6"/>
            <rect x="-170" y="-110" width="170" height="20" fill="${SARI}"/><rect x="0" y="-110" width="170" height="20" fill="${KIRMIZI}"/>
            <text x="0" y="-36" text-anchor="middle" ${F} font-size="42" fill="#2a1a10">MAÇ VARSA</text>
            <text x="0" y="18" text-anchor="middle" ${F} font-size="46" fill="${KIRMIZI}">KESİNTİ YOK!</text></g>
          <rect x="-230" y="110" width="460" height="40" fill="#1a1a20"/></g>
        <!-- 4: şalter komplosu -->
        <g class="b4"><rect x="-230" y="-170" width="460" height="320" fill="#e8e2d0"/>
          <g transform="translate(-90 -10)" stroke="#2a1a10" stroke-width="5"><rect x="-80" y="-120" width="160" height="230" rx="10" fill="#9aa0aa"/>
            <path d="M-20 -80 L10 -80 L-10 -40 L16 -40 L-24 20 L-8 -28 L-30 -28Z" fill="${SARI}" stroke-width="3"/>
            <rect x="-14" y="20" width="28" height="70" rx="6" fill="#3a3a40"/><g class="kol"><rect x="-8" y="-10" width="16" height="70" rx="6" fill="${KIRMIZI}" transform="translate(0 55)"/><circle cx="0" cy="55" r="12" fill="#2a1a10"/></g>
            <text x="0" y="-94" text-anchor="middle" ${F} font-size="22" fill="#fff" stroke="none">ŞALTER</text></g>
          ${kisi(40, 0, 0.95, 1)}
          <g transform="translate(150 -100)"><rect x="-70" y="-44" width="140" height="88" rx="8" fill="#1a1a20" stroke="#2a1a10" stroke-width="5"/><rect x="-60" y="-34" width="120" height="68" fill="#2e9a46"/>
            <text x="0" y="8" text-anchor="middle" ${F} font-size="20" fill="#fff">MAÇ BAŞLADI</text></g>
          <text class="hh" x="130" y="110" text-anchor="middle" ${F} font-size="44" fill="#ef7d2a" stroke="#2a1a10" stroke-width="6" paint-order="stroke">HEH HEH</text></g>
        <!-- 5: elektrik kabına tırmanan taraftar -->
        <g class="b5"><rect x="-230" y="-170" width="460" height="320" fill="#20264a"/><rect x="-230" y="100" width="460" height="50" fill="#5a5a66"/>
          <g stroke="#2a1a10" stroke-width="6"><rect x="-130" y="-110" width="260" height="210" rx="8" fill="#a8b0a0"/><path d="M0 -110 L0 100" stroke-width="4"/>
            <path d="M-60 -70 L60 -70 L0 30Z" fill="${SARI}" stroke-width="5"/><path d="M-6 -48 L8 -48 L-4 -20 L10 -20 L-12 16 L-4 -10 L-16 -10Z" fill="#2a1a10" stroke="none"/></g>
          <text x="-30" y="74" text-anchor="middle" ${F} font-size="24" fill="#c8102e">YÜKSEK GERİLİM</text>
          <g class="tr">${kisi(0, 0, 0.9, 0)}</g>
          ${kivilcim(-150, -110)}${kivilcim(150, -60)}${kivilcim(120, 60)}</g>
      </g></g></g>`;
  }
  function altUI() {
    const yazi = (id, x, y, t, fs, renk, rot = 0) => `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><text x="0" y="0" text-anchor="middle" ${F} font-size="${fs}" fill="${renk}" stroke="#2a1a10" stroke-width="${Math.round(fs / 9)}" paint-order="stroke" transform="rotate(${rot})">${t}</text></g>`;
    return `<g id="elIsim" opacity="0" transform="translate(30 820)"><rect x="0" y="-60" width="560" height="110" rx="16" fill="#1e1a24" fill-opacity=".85" stroke="${SARI}" stroke-width="5"/>
        <text x="24" y="-8" ${F} font-size="46" fill="#fff">TARAFTAR ABİ</text><text x="24" y="34" ${F} font-size="30" fill="${SARI}">Doğancı · maçın en kritik anı</text></g>
      <g id="elKesinti" opacity="0" transform="translate(790 110)"><g transform="rotate(-4)"><rect x="-200" y="-42" width="400" height="84" rx="14" fill="#1a1a20" stroke="${SARI}" stroke-width="5"/>
        <path d="M-170 -26 L-150 -26 L-164 2 L-146 2 L-176 36 L-166 8 L-184 8Z" fill="${SARI}"/>
        <text x="16" y="14" text-anchor="middle" ${F} font-size="38" fill="#fff">ELEKTRİK KESİNTİSİ</text></g></g>
      <g id="elAzOnce" opacity="0" transform="translate(170 110)"><rect x="-130" y="-40" width="260" height="80" rx="40" fill="#ffffff" stroke="#2a1a10" stroke-width="6"/>
        <text x="0" y="14" text-anchor="middle" ${F} font-size="40" fill="#5a4ab0">AZ ÖNCE...</text></g>
      <g id="elSayacA" opacity="0" transform="translate(800 150)"><rect x="-170" y="-70" width="340" height="140" rx="20" fill="#0e141c" stroke="#ef7d2a" stroke-width="8"/>
        <text x="0" y="-26" text-anchor="middle" ${F} font-size="26" fill="#9ab8c8">ELEKTRİK GELMESİNE</text>
        <text id="elSayacY" x="0" y="48" text-anchor="middle" ${F} font-size="74" fill="#ff6a4a">10:00</text></g>
      <g id="elBulut" opacity="0"><g fill="#4a4e5e" stroke="#2a1a10" stroke-width="6"><circle cx="-60" cy="0" r="46"/><circle cx="0" cy="-26" r="58"/><circle cx="62" cy="0" r="46"/><rect x="-100" y="0" width="200" height="40" rx="20"/></g>
        <g fill="#4a4e5e"><circle cx="-60" cy="0" r="40"/><circle cx="0" cy="-26" r="52"/><circle cx="62" cy="0" r="40"/><rect x="-96" y="0" width="192" height="36" rx="18"/></g>
        <path class="simsek" d="M-10 36 L-34 96 L-6 92 L-26 150 L30 74 L2 78 L20 36Z" fill="#fff36a" stroke="#2a1a10" stroke-width="5"/></g>
      ${yazi("elOfke", 290, 230, "?!", 110, "#e8302a")}${yazi("elSansur", 330, 220, "#!@%", 90, "#e8302a", -6)}
      ${yazi("elBagir", 640, 330, "DOĞANCI!", 96, SARI, -6)}${yazi("elZztY", 860, 330, "ZZZT!", 90, "#fff36a", 8)}
      ${yazi("elDut", 500, 200, "düt... düt... düt...", 56, "#fff", -4)}${yazi("elSok", 300, 220, "!!!", 100, SARI, 6)}
      <g id="elTer" opacity="0"><path d="M0 -30 Q-18 0 0 14 Q18 0 0 -30Z" fill="#9fd8f8" stroke="#2a1a10" stroke-width="4"/></g>`;
  }
  // üst panel: ARIZA KAYDI formu (ekran koordinatı)
  function formSVG() {
    const satir = (i, ad) => `<text x="-265" y="${-44 + i * 62}" ${F} font-size="30" fill="#5a6a7a">${ad}</text>
      <rect x="-80" y="${-76 + i * 62}" width="365" height="46" rx="8" fill="#eef4f6" stroke="#9ab" stroke-width="3"/>
      <text class="d0" x="-66" y="${-42 + i * 62}" ${F} font-size="30" fill="#2a1a10"></text><text class="d1" x="150" y="${-42 + i * 62}" ${F} font-size="30" fill="#d42a2a"></text>`;
    return `<g id="elForm" opacity="0" transform="translate(830 660)">
      <rect x="-290" y="-190" width="590" height="400" rx="24" fill="#fff" stroke="#2a1a10" stroke-width="7"/>
      <rect x="-290" y="-190" width="590" height="70" rx="24" fill="#ef7d2a"/><rect x="-290" y="-146" width="590" height="26" fill="#ef7d2a"/>
      <text x="5" y="-140" text-anchor="middle" ${F} font-size="36" fill="#fff">⚡ ARIZA KAYDI</text>
      ${["BÖLGE", "ARIZA", "TAHMİNİ", "NOT", "DURUM"].map((a, i) => `<g class="sat" data-i="${i}">${satir(i, a)}</g>`).join("")}
      <rect id="elImlec" x="0" y="0" width="5" height="34" fill="#2a1a10"/></g>
      <g id="elDamga" opacity="0" transform="translate(540 470)"><g transform="rotate(-8)"><rect x="-300" y="-62" width="600" height="124" rx="18" fill="#fff" fill-opacity=".85" stroke="#d42a2a" stroke-width="14"/>
        <text x="0" y="26" text-anchor="middle" ${F} font-size="72" fill="#d42a2a">ÇAĞRI SONLANDI</text></g></g>`;
  }
  // ofis duvarı (ofis koordinatı; üst panel kamerasıyla birlikte ölçeklenir)
  function duvar() {
    return `<g ${C}>
      <g transform="translate(-20 360)"><rect x="-100" y="0" width="200" height="560" rx="10" fill="${SARI}"/><rect x="-100" y="0" width="200" height="30" fill="#d8a810"/>
        <g fill="#1a1a20" stroke="none">${Array.from({ length: 7 }, (_, i) => `<path d="M${-100 + i * 34} 530 L${-80 + i * 34} 530 L${-100 + i * 34 + 40} 560 L${-120 + i * 34 + 40} 560Z"/>`).join("")}</g>
        <circle cx="0" cy="120" r="62" fill="#1a1a20"/><path d="M-10 70 L24 70 L4 112 L30 112 L-18 176 L-4 126 L-30 126Z" fill="${SARI}" stroke="none"/>
        <text x="0" y="244" text-anchor="middle" ${F} font-size="46" fill="#1a1a20" stroke="none">ARIZA</text><text x="0" y="292" text-anchor="middle" ${F} font-size="46" fill="#1a1a20" stroke="none">HATTI</text>
        <text x="0" y="380" text-anchor="middle" ${F} font-size="86" fill="#c8102e" stroke="none">186</text>
        <text x="0" y="440" text-anchor="middle" ${F} font-size="30" fill="#1a1a20" stroke="none">7/24</text></g>
      <g transform="translate(1000 520) scale(.9)"><rect x="-120" y="-80" width="240" height="190" rx="14" fill="#1e2430"/><rect x="-106" y="-66" width="212" height="162" rx="8" fill="#0e141c" stroke="none"/>
        <text x="0" y="-36" text-anchor="middle" ${F} font-size="20" fill="#9ab8c8" stroke="none">KESİNTİ HARİTASI</text>
        <path d="M-90 -10 Q-40 -30 0 -14 Q50 -36 90 -8 L84 70 Q30 86 -10 74 Q-60 90 -88 66Z" fill="#26324a" stroke="#4a5a7a" stroke-width="3"/>
        <circle cx="-40" cy="20" r="9" fill="#3ac86a" stroke="none"/><circle cx="50" cy="40" r="9" fill="#3ac86a" stroke="none"/><circle cx="-10" cy="56" r="9" fill="#3ac86a" stroke="none"/>
        <circle id="elHaritaN" cx="20" cy="10" r="13" fill="#ff3a3a" stroke="#fff" stroke-width="3"/><text x="20" y="-14" text-anchor="middle" ${F} font-size="16" fill="#fff" stroke="none">DOĞANCI</text></g></g>`;
  }
  window.elektrikKur = (ids, sahne) => {
    const arka = el("arkaElektrik");
    arka.style.display = sahne === "cagri_elektrik" ? "" : "none";
    arka.innerHTML = "";
    if (sahne !== "cagri_elektrik") return;
    const O = window.CAGRI_OFIS;
    arka.innerHTML = `<defs><radialGradient id="elMum" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf6a" stop-opacity=".55"/><stop offset=".5" stop-color="#ff9a30" stop-opacity=".18"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient></defs>
      <clipPath id="elUstKes"><rect x="0" y="0" width="1080" height="954"/></clipPath>
      <clipPath id="elAltKes"><rect x="0" y="966" width="1080" height="954"/></clipPath>
      <g clip-path="url(#elUstKes)"><g id="elUst">${O.ofisArka()}${O.bolSaat()}${duvar()}${O.ofisSandalye()}<g id="elUstK"></g>${O.ofisOn()}</g>${formSVG()}</g>
      <g clip-path="url(#elAltKes)"><g transform="translate(0 966)"><g id="elKam">${salon()}
        <rect id="elKaranlik" x="-300" y="-300" width="1680" height="1400" fill="#080a1c" opacity=".62"/>
        <g id="elKarA"></g>${sehpa()}
        <rect id="elKaranlik2" x="-300" y="-300" width="1680" height="1400" fill="#080a1c" opacity=".2"/>
        <ellipse id="elMumIsik" cx="660" cy="720" rx="420" ry="360" fill="url(#elMum)"/>
        <rect id="elFlas" x="-300" y="-300" width="1680" height="1400" fill="#fff" opacity="0"/></g>${balon()}${altUI()}</g></g>
      <rect x="-10" y="952" width="1100" height="16" fill="#1e1a24"/>`;
    if (el("meltem")) el("elUstK").appendChild(el("meltem"));
    if (el("taraftar")) el("elKarA").appendChild(el("taraftar"));
  };

  function koy(r, id, x, ayak, sc, egim = 0) {
    const k = KARAKTERLER[id], boy = k.kalca + k.uyluk + k.baldir + 30;
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${(ayak - boy * sc).toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${sc})`);
    r.bacakKok.forEach(b => b && (b.style.display = ""));
    const ox = k.kalca > 700 ? 78 : 62;
    r.bacakKok[0].setAttribute("transform", `translate(${-ox} ${k.kalca})`); r.bacakKok[1].setAttribute("transform", `translate(${ox} ${k.kalca})`);
    return k;
  }
  const goster = (id, o, sc = 1) => { const e = el(id); if (!e) return; e.setAttribute("opacity", Math.max(0, Math.min(1, o)).toFixed(3));
    const m = e.getAttribute("transform").match(/translate\([^)]*\)/)[0]; e.setAttribute("transform", `${m} scale(${sc.toFixed(3)})`); };
  function alan(i, d0, d1) {
    const g = document.querySelector(`#elForm .sat[data-i="${i}"]`);
    g.querySelector(".d0").textContent = d0; g.querySelector(".d1").textContent = d1 || "";
  }
  const yaz = (m, u) => m.slice(0, Math.round(m.length * Math.max(0, Math.min(1, u))));

  window.elektrikKare = (a, xi) => {
    if (a.sahne !== "cagri_elektrik") return 0;
    const e = a.efekt || {}, s = e.t ?? 0, ad = e.ad || "el_a", t = a.t, R = KARE_REF, rp = a.replik || 0, sure = e.sure || 2;
    const M = R.meltem, A = R.taraftar;
    const kon = ad === "el_m" ? "M" : ad === "el_a" ? "A" : "-";
    let sars = 0;
    // elektrik durumu: rp 7 = geri dönüş (maç açık, sonunda kesilir); rp 14 sonunda elektrik gelir, maç bitmiş
    const geri = rp === 7 && s < sure - 0.45;
    const gelir = rp === 14 ? (s < sure - 1.7 ? 0 : s < sure - 1.5 ? (Math.sin(t * 40) > 0 ? 1 : 0) : 1) : rp >= 15 ? 1 : 0;
    const isik = geri ? 1 : gelir;
    // ---- üst panel: ofis, Meltem masada ----
    const zU = kon === "M" ? 1.08 + 0.04 * Math.min(s, 3) / 3 : 1;
    el("elUst").setAttribute("transform", `translate(540 520) scale(${(0.8 * zU).toFixed(4)}) translate(-540 -880)`);
    if (M) { M.g.setAttribute("transform", "translate(540 880) scale(.74)"); M.bacakKok.forEach(b => b && (b.style.display = "none")); M.yanak && M.yanak.forEach(y => y.setAttribute("opacity", 0.12)); }
    const sa = t * 0.05;
    el("ofSaatY") && el("ofSaatY").setAttribute("transform", `rotate(${(sa * 30) % 360} 960 120)`);
    el("ofSaatK") && el("ofSaatK").setAttribute("transform", `rotate(${(sa * 360) % 360} 960 120)`);
    el("ofBuhar") && el("ofBuhar").setAttribute("transform", `translate(0 ${-(t * 20) % 20})`);
    el("ofBitki") && el("ofBitki").setAttribute("transform", `rotate(${Math.sin(t * 0.8) * 2})`);
    el("bolSaatS") && el("bolSaatS").setAttribute("transform", `rotate(${(Math.floor(t) * 6 + 120) % 360})`);
    const uzgun = rp >= 8 && rp <= 13;
    el("ofEkranUzgun") && el("ofEkranUzgun").setAttribute("opacity", uzgun ? 1 : 0);
    el("ofEkranNormal") && el("ofEkranNormal").setAttribute("opacity", uzgun ? 0 : 0.85);
    el("elHaritaN").setAttribute("fill", isik >= 1 && rp >= 14 ? "#3ac86a" : Math.sin(t * 8) > 0 ? "#ff3a3a" : "#8a1a1a");
    // ---- arıza kaydı formu ----
    const fo = rp < 2 ? 0 : rp === 2 ? ar(0.3, 0.7, s) : 1;
    el("elForm").setAttribute("opacity", fo.toFixed(3));
    el("elForm").setAttribute("transform", `translate(810 660) scale(${(0.6 * (0.8 + 0.2 * fo)).toFixed(3)})`);
    alan(0, yaz("DOĞANCI", rp > 4 ? 1 : rp === 4 ? ar(0.5, 1.4, s) : 0));
    alan(1, yaz("ELEKTRİK KESİNTİSİ", rp > 2 ? 1 : rp === 2 ? ar(0.6, 1.8, s) : 0));
    alan(2, yaz("10 DAKİKA", rp > 5 ? 1 : rp === 5 ? ar(0.3, 1.0, s) : 0));
    alan(3, yaz("GS MAÇI!", rp > 7 ? 1 : rp === 7 ? ar(0.5, 1.3, s) : 0), rp > 8 || (rp === 8 && s > 1.8) ? "TEHDİT!" : "");
    alan(4, rp >= 14 ? yaz("KAPATILDI", ar(0.3, 1.0, s) + (rp > 14 ? 1 : 0)) : yaz("BEKLEMEDE", rp >= 6 ? 1 : 0));
    el("elImlec").setAttribute("opacity", fo > 0.5 && Math.sin(t * 8) > 0 ? 1 : 0);
    const sat = rp <= 3 ? 1 : rp === 4 ? 0 : rp <= 6 ? 2 : rp <= 13 ? 3 : 4;
    el("elImlec").setAttribute("transform", `translate(-62 ${-76 + 6 + sat * 62})`);
    goster("elDamga", rp === 14 ? ar(0.9, 1.05, s) : rp > 14 ? 1 : 0, rp === 14 ? 0.7 + 0.3 * pp(ar(0.9, 1.25, s)) : 1);
    if (rp === 14 && s > 0.9 && s < 1.1) sars = 6 * (1 - (s - 0.9) / 0.2);

    // ---- alt panel: taraftar abi ----
    let ax = HX, egim = Math.sin(t * 1.1) * 1.2;
    if (rp === 4) egim += Math.sin(t * 22) * 2.5 * ar(0, 0.3, s);
    if (rp === 8 || rp === 10) { ax += Math.sin(t * 50) * 4; egim += Math.sin(t * 16) * 2; }
    if (rp === 7 && s > sure - 0.45) ax += Math.sin(t * 60) * 6;
    if (A) koy(A, "taraftar", ax, AYAK, SC, egim);
    // ışık ve karanlık
    el("elKaranlik").setAttribute("opacity", (0.62 * (1 - isik)).toFixed(3));
    el("elKaranlik2").setAttribute("opacity", (0.2 * (1 - isik)).toFixed(3));
    const tit = 0.85 + 0.1 * Math.sin(t * 13) + 0.05 * Math.sin(t * 31) + (rp === 10 ? 0.15 * Math.sin(t * 45) : 0);
    el("elMumIsik").setAttribute("opacity", ((1 - isik) * tit).toFixed(3));
    el("elAlev").setAttribute("transform", `scale(${(1 + 0.08 * Math.sin(t * 17) + (rp === 10 ? 0.25 * Math.abs(Math.sin(t * 25)) : 0)).toFixed(3)} ${(1 + 0.1 * Math.sin(t * 13)).toFixed(3)})`);
    el("elAlev").style.transformOrigin = "0px -84px";
    el("elLamba").setAttribute("opacity", (0.22 * isik).toFixed(3));
    document.querySelectorAll("#elKam .pen").forEach((p, i) => p.setAttribute("opacity", isik ? (0.5 + 0.5 * ((i * 7) % 3 > 0 ? 1 : 0)).toFixed(2) : 0));
    // televizyon: maç (rp 7), kesinti anında ZZZT, sonunda maç bitti
    el("elMac").setAttribute("opacity", geri ? 1 : 0);
    el("elBitti").setAttribute("opacity", gelir >= 1 && (rp > 14 || s > sure - 1.4) ? 1 : 0);
    if (geri) {
      const u = ar(0.2, sure - 0.6, s);
      document.querySelectorAll("#elOyuncu .oy").forEach(o => { const i = +o.dataset.i, x = +o.dataset.x, y = +o.dataset.y;
        o.setAttribute("transform", `translate(${(x + u * (i < 3 ? 70 : 30) + Math.sin(t * 6 + i) * 5).toFixed(1)} ${(y + Math.sin(t * 5 + i * 2) * 6).toFixed(1)})`); });
      el("elTop").setAttribute("cx", (L2(-20, 120, u)).toFixed(1)); el("elTop").setAttribute("cy", (L2(470, 455, u) - Math.sin(u * Math.PI) * 30).toFixed(1));
      el("elGol").setAttribute("opacity", s > 0.9 ? (Math.sin(t * 12) > -0.3 ? 1 : 0.6) : 0);
    }
    const zz = rp === 7 ? ar(sure - 0.45, sure - 0.38, s) * (1 - ar(sure - 0.2, sure, s)) : 0;
    el("elZzt").setAttribute("opacity", (zz * (Math.sin(t * 70) > 0 ? 0.9 : 0.3)).toFixed(3));
    el("elFlas").setAttribute("opacity", (rp === 7 ? 0.5 * ar(sure - 0.45, sure - 0.4, s) * (1 - ar(sure - 0.4, sure - 0.15, s)) : rp === 14 ? 0.35 * ar(sure - 1.6, sure - 1.55, s) * (1 - ar(sure - 1.55, sure - 1.3, s)) : 0).toFixed(3));
    if (rp === 7 && s > sure - 0.45) sars = Math.max(sars, 8);
    goster("elZztY", rp === 7 ? ar(sure - 0.45, sure - 0.38, s) : rp === 8 ? 1 - ar(0.3, 0.6, s) : 0, 1 + 0.1 * Math.sin(t * 30));
    goster("elAzOnce", rp === 7 ? ar(0.0, 0.2, s) * (1 - ar(sure - 0.45, sure - 0.35, s)) : 0, 1);
    // kamera: konuşan taraftarsa hafifçe ona yaklaşır
    const zA = kon === "A" ? 1.03 + 0.03 * Math.min(s, 3) / 3 : 1;
    const cx = kon === "A" ? 470 : 540;
    el("elKam").setAttribute("transform", `translate(540 477) scale(${zA.toFixed(4)}) translate(${-cx} -477)`);
    // isim bandı, kesinti bandı
    const isim = rp === 1 ? ar(0.2, 0.6, s) : rp === 2 ? 1 : rp === 3 ? 1 - ar(0.4, 0.8, s) : 0;
    el("elIsim").setAttribute("opacity", isim.toFixed(3));
    el("elIsim").setAttribute("transform", `translate(${(30 - 600 * (1 - yum(Math.min(1, isim * 1.5)))).toFixed(1)} 820)`);
    goster("elKesinti", rp >= 1 && rp <= 4 ? (Math.sin(t * 9) > -0.6 ? 1 : 0.35) * (rp === 4 ? 1 - ar(sure - 0.4, sure, s) : 1) : 0, 1);
    goster("elBagir", rp === 4 ? ar(0.4, 0.55, s) : 0, pp(ar(0.4, 0.75, s)) * (1 + 0.05 * Math.sin(t * 20)));
    if (rp === 4 && s > 0.4 && s < 0.6) sars = Math.max(sars, 6);
    // 10 dakika sayacı (rp 5-6)
    const sy = rp === 5 ? ar(0.4, 0.7, s) : rp === 6 ? 1 - ar(sure - 0.4, sure, s) : 0;
    goster("elSayacA", sy, rp === 5 ? 0.7 + 0.3 * pp(ar(0.4, 0.8, s)) : 1);
    const kalan = Math.max(0, 600 - Math.floor((rp === 5 ? Math.max(0, s - 0.7) : rp === 6 ? 1.6 + s : 0) * 1));
    el("elSayacY").textContent = `${String(Math.floor(kalan / 60)).padStart(2, "0")}:${String(kalan % 60).padStart(2, "0")}`;
    // öfke bulutu (rp 8), sansür
    const bu = rp === 8 ? ar(0.1, 0.4, s) * (1 - ar(sure - 0.3, sure, s)) : 0;
    const bl0 = el("elBulut"); bl0.setAttribute("opacity", bu.toFixed(3));
    bl0.setAttribute("transform", `translate(${(ax + 190 + Math.sin(t * 30) * 3).toFixed(1)} ${(125 + Math.sin(t * 3) * 6).toFixed(1)}) scale(.95)`);
    bl0.querySelector(".simsek").setAttribute("opacity", Math.sin(t * 9) > 0.2 ? 1 : 0);
    goster("elSansur", rp === 8 ? ar(sure - 1.0, sure - 0.85, s) : 0, 1 + 0.06 * Math.sin(t * 16));
    goster("elOfke", rp === 10 ? ar(0.1, 0.3, s) : rp === 2 ? 0 : 0, 1 + 0.08 * Math.sin(t * 14));
    goster("elDut", rp === 14 ? ar(0.6, 0.8, s) * (1 - ar(sure - 1.7, sure - 1.5, s)) : 0, 1);
    goster("elSok", rp === 14 ? ar(sure - 1.2, sure - 1.05, s) : rp > 14 ? 1 : 0, pp(ar(sure - 1.2, sure - 0.9, s)));
    // ter
    el("elTer").setAttribute("opacity", rp === 8 || rp === 10 || (rp === 14 && s > sure - 1.2) ? 1 : 0);
    el("elTer").setAttribute("transform", `translate(${(ax + 72).toFixed(1)} ${(130 + ((t * 40) % 50)).toFixed(1)})`);
    // düşünce balonu: 1 saat kaçta (rp 2), 2 arıza ekibi (rp 6), 3 pankart (rp 9), 4 şalter (rp 11), 5 elektrik kabı (rp 13)
    const no = rp === 2 ? 1 : rp === 6 ? 2 : rp === 9 ? 3 : rp === 11 ? 4 : rp === 13 ? 5 : 0;
    const bo = no ? ar(0.1, 0.35, s) * (1 - ar(Math.max(0.5, sure - 0.3), sure, s)) : 0;
    const bl = el("elBalon");
    bl.setAttribute("opacity", bo.toFixed(3));
    bl.setAttribute("transform", `translate(760 250) scale(${(0.8 * (no ? 0.6 + 0.4 * pp(ar(0.1, 0.5, s)) : 1)).toFixed(3)})`);
    for (let i = 1; i <= 5; i++) bl.querySelector(".b" + i).setAttribute("opacity", no === i ? 1 : 0);
    if (no === 1) { const u = s * 1.5; bl.querySelector(".yk").setAttribute("transform", `rotate(${(u * 360).toFixed(1)})`); bl.querySelector(".ak").setAttribute("transform", `rotate(${(u * 30 + 250).toFixed(1)})`);
      bl.querySelector(".sr").setAttribute("transform", `rotate(${(Math.sin(t * 6) * 8).toFixed(1)} 130 0)`); }
    if (no === 2) bl.querySelector(".isci").setAttribute("transform", `translate(0 ${(Math.sin(t * 5) * 6).toFixed(1)})`);
    if (no === 3) { bl.querySelector(".pk").setAttribute("transform", `translate(0 ${(-Math.abs(Math.sin(t * 5)) * 16).toFixed(1)}) rotate(${(Math.sin(t * 5) * 3).toFixed(1)})`);
      bl.querySelectorAll(".bay").forEach(b => { const i = +b.dataset.i; b.setAttribute("transform", `translate(${i ? 150 : -150} 40) rotate(${(Math.sin(t * 6 + i * 2) * 10).toFixed(1)} 0 80)`); }); }
    if (no === 4) { const u = ar(0.6, 0.9, s); bl.querySelector(".kol").setAttribute("transform", `rotate(${(180 * u).toFixed(1)} 0 55)`);
      bl.querySelector(".hh").setAttribute("opacity", s > 0.9 ? 1 : 0); }
    if (no === 5) { bl.querySelector(".tr").setAttribute("transform", `translate(${(165 + Math.sin(t * 8) * 6).toFixed(1)} ${(L2(80, -60, ar(0.2, sure - 0.3, s)) + Math.abs(Math.sin(t * 8)) * 6).toFixed(1)})`);
      bl.querySelectorAll(".kv").forEach((k, i) => k.setAttribute("opacity", Math.sin(t * 14 + i * 2) > 0 ? 1 : 0.2)); }
    return sars;
  };
})();
