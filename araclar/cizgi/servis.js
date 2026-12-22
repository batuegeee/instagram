// "Ben Erzurumluyum!": bölünmüş çağrı ekranı. Üstte yetkili servis müşteri hizmetleri — Dilek, MÜŞTERİ KAYDI formu
// (küfür sayacıyla), duvarda hiç yerinde olmayan Nil Hanım'ın durum tabelası; altta Erzurum'da karlı bir akşam, sobalı oda:
// Dadaş Amca. Öfkesi arttıkça sobadaki çaydanlık kaynar, düdük çalar. Sonunda Nil Hanım'ın tabelası not kâğıdına gömülür.
// Replik numaraları (a.replik) bölümün senaryosuna göredir: bolumler/031-erzurum.  sahne.html: servisKur / servisKare
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const el = id => document.getElementById(id);
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  const pp = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * 0.3 - (1 - u) * 0.5;
  const AYAK = 905, HX = 200, OX = 560, SC = 0.5;
  const AYAKTA = new Set([9, 10, 12, 13, 14, 18, 20, 22, 23, 24, 25, 27, 28, 29, 30, 32, 33, 36, 37, 38, 39, 40]);   // sinirlenince kalkar
  const KUFUR = { 22: [1.6], 23: [1.4], 25: [0.7, 3.2], 27: [1.4], 28: [1.2], 29: [1.3], 33: [3.8], 37: [2.2], 39: [2.0] };   // küfür anları (replik içi sn)
  const ARA = new Set([1, 3, 5, 8, 11, 17, 19, 21, 26, 31, 34, 35]);   // Dilek'in replikleri
  const DURUMLAR = ["TOPLANTIDA", "ÇAY MOLASI", "YERİNDE YOK", "ÖĞLE ARASI", "BİRAZDAN DÖNER", "YERİNDE YOK"];

  // ---------------- alt panel: Erzurum, sobalı oda (panel yerel koordinatı 1080 x 954) ----------------
  function oda() {
    return `<g ${C}>
      <rect x="-300" y="-300" width="1680" height="1000" fill="#d8c8a8"/>
      <g fill="#c8b490" stroke="none">${Array.from({ length: 60 }, (_, i) => `<path d="M${-260 + (i % 15) * 110} ${-40 + Math.floor(i / 15) * 170} l14 -24 l14 24 l-14 24Z"/>`).join("")}</g>
      <rect x="-300" y="560" width="1680" height="100" fill="#b89a70"/><rect x="-300" y="556" width="1680" height="12" fill="#8a6a4a"/>
      <!-- pencere: Erzurum karı -->
      <g transform="translate(40 70)"><rect x="0" y="0" width="320" height="380" fill="#3a4a7a"/>
        <clipPath id="svPenK"><rect x="0" y="0" width="320" height="380"/></clipPath>
        <g clip-path="url(#svPenK)"><path d="M-20 300 L60 200 L120 260 L200 150 L280 240 L340 190 L340 400 L-20 400Z" fill="#e8eef8" stroke="none"/>
          <path d="M-20 340 Q160 300 340 340 L340 400 L-20 400Z" fill="#fff" stroke="none"/>
          <g id="svKar" fill="#fff" stroke="none">${Array.from({ length: 40 }, (_, i) => `<circle class="kr" data-i="${i}" r="${3 + (i % 3)}"/>`).join("")}</g></g>
        <rect x="0" y="0" width="320" height="380" fill="none"/><path d="M160 0 L160 380 M0 190 L320 190" stroke-width="10"/>
        <path d="M-40 -20 Q-10 200 -40 420 L30 420 Q10 200 30 -20Z" fill="#a8323a"/><path d="M360 -20 Q330 200 360 420 L290 420 Q310 200 290 -20Z" fill="#a8323a"/>
        <rect x="-60" y="-34" width="440" height="20" rx="8" fill="#5a3a24"/>
</g>
        <!-- termometre (duvarda) -->
        <g transform="translate(470 240)"><rect x="-16" y="-80" width="32" height="130" rx="14" fill="#fff"/><rect x="-6" y="10" width="12" height="34" fill="#3a8ae8" stroke="none"/><circle cx="0" cy="48" r="14" fill="#3a8ae8"/>
          <text x="0" y="-92" text-anchor="middle" ${F} font-size="30" fill="#fff" stroke="#2a1a10" stroke-width="5" paint-order="stroke">-27°</text></g>
      <!-- duvarda halı / tablo -->
      <g transform="translate(560 90)"><rect x="0" y="0" width="200" height="150" rx="6" fill="#a8323a"/><rect x="14" y="14" width="172" height="122" fill="none" stroke="#e8c060" stroke-width="5"/>
        <path d="M100 30 L150 75 L100 120 L50 75Z" fill="#2a4a7a" stroke="#e8c060" stroke-width="4"/><circle cx="100" cy="75" r="14" fill="#e8c060" stroke-width="3"/></g>
      <!-- koltuk (berjer) arkalığı: kilim desenli kumaş -->
      <g transform="translate(560 0)"><rect x="-190" y="440" width="380" height="420" rx="50" fill="#9a3a2e"/>
        <rect x="-160" y="470" width="320" height="320" rx="34" fill="#b84a3a"/>
        ${[-90, 0, 90].map(x => `<path d="M${x} 520 L${x + 26} 566 L${x} 612 L${x - 26} 566Z" fill="#e8c060" stroke-width="4"/>`).join("")}</g>
      <!-- soba, boru, çaydanlık -->
      <g transform="translate(870 0)"><rect x="-14" y="-300" width="28" height="580" fill="#3a3a40"/><path d="M-14 -40 L-60 -40 L-60 -300" fill="none" stroke="#3a3a40" stroke-width="24"/>
        <rect x="-110" y="400" width="220" height="250" rx="14" fill="#2a2a30"/><rect x="-120" y="390" width="240" height="24" rx="6" fill="#3a3a42"/>
        <rect x="-70" y="470" width="140" height="110" rx="10" fill="#1a1a1e"/><rect id="svAtes" x="-60" y="480" width="120" height="90" rx="8" fill="#ff8a2a" stroke="none"/>
        <path id="svAlev" d="M-40 570 Q-50 520 -20 500 Q-10 530 0 490 Q14 530 26 504 Q50 530 40 570Z" fill="#ffd24a" stroke="none"/>
        <rect x="-100" y="650" width="24" height="30" fill="#2a2a30"/><rect x="76" y="650" width="24" height="30" fill="#2a2a30"/>
        <g id="svCaydanlik"><path d="M-70 390 Q-80 310 0 300 Q80 310 70 390Z" fill="#c8ccd4"/><path d="M60 330 Q110 320 120 280" fill="none" stroke="#a8acb4" stroke-width="16"/>
          <g id="svKapak"><path d="M-36 306 Q0 280 36 306Z" fill="#a8acb4"/><circle cx="0" cy="284" r="9" fill="#2a2a30"/></g>
          <path d="M-60 330 Q-100 330 -100 370" fill="none" stroke="#2a2a30" stroke-width="10"/>
          <g transform="translate(0 -60)"><path d="M-40 360 Q-46 300 0 294 Q46 300 40 360Z" fill="#d8dce2"/><circle cx="0" cy="290" r="8" fill="#2a2a30"/></g></g>
        <g id="svBuhar" fill="#fff" stroke="none">${Array.from({ length: 8 }, (_, i) => `<circle class="bh" data-i="${i}" r="18"/>`).join("")}</g></g>
      <!-- zemin, kilim -->
      <rect x="-300" y="662" width="1680" height="400" fill="#8a6440"/>
      <g stroke="#7a5634" stroke-width="5">${Array.from({ length: 6 }, (_, i) => `<line x1="-300" y1="${700 + i * 50}" x2="1380" y2="${700 + i * 50}"/>`).join("")}</g>
      <g transform="translate(560 880)"><rect x="-420" y="-60" width="840" height="120" rx="6" fill="#b8323a"/><rect x="-400" y="-44" width="800" height="88" fill="none" stroke="#e8c060" stroke-width="6"/>
        ${[-300, -150, 0, 150, 300].map(x => `<path d="M${x} -36 L${x + 40} 0 L${x} 36 L${x - 40} 0Z" fill="#2a4a7a" stroke="#e8c060" stroke-width="4"/>`).join("")}</g></g>`;
  }
  function koltukOn() {   // kolçaklar ve oturağın önü: oturan amcanın alt gövdesini örter
    return `<g transform="translate(560 0)" ${C}>
      <rect x="-170" y="770" width="340" height="120" rx="22" fill="#a8402f"/><path d="M-150 800 L150 800" stroke="#8a3024" stroke-width="6"/>
      <rect x="-240" y="650" width="84" height="250" rx="34" fill="#8a3024"/><rect x="156" y="650" width="84" height="250" rx="34" fill="#8a3024"/>
      <ellipse cx="-198" cy="664" rx="42" ry="16" fill="#a8402f"/><ellipse cx="198" cy="664" rx="42" ry="16" fill="#a8402f"/>
      <rect x="-220" y="890" width="24" height="40" fill="#5a3a24"/><rect x="196" y="890" width="24" height="40" fill="#5a3a24"/></g>`;
  }
  function balon() {
    const isk = (x, y, s, sac) => `<g transform="translate(${x} ${y}) scale(${s})" ${C} stroke-width="4"><path d="M-44 110 Q-48 40 0 34 Q48 40 44 110Z" fill="#24365e"/>
      <circle r="34" fill="#f0c4a0"/><path d="M-34 -6 Q-30 -40 0 -40 Q30 -40 34 -6 Q20 -24 0 -22 Q-20 -24 -34 -6Z" fill="${sac}"/></g>`;
    return `<g id="svBalon" opacity="0" transform="translate(760 250)"><g class="ic">
      <circle cx="-260" cy="220" r="22" fill="#fff" stroke="#2a1a10" stroke-width="6"/><circle cx="-310" cy="290" r="13" fill="#fff" stroke="#2a1a10" stroke-width="6"/>
      <g fill="#fff" stroke="#2a1a10" stroke-width="8">${[[-180, -40, 90], [-100, -130, 100], [30, -150, 104], [150, -110, 96], [210, 10, 90], [140, 120, 96], [0, 150, 104], [-140, 110, 96]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
      <g fill="#fff">${[[-180, -40, 84], [-100, -130, 94], [30, -150, 98], [150, -110, 90], [210, 10, 84], [140, 120, 90], [0, 150, 98], [-140, 110, 90]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}<ellipse rx="240" ry="190"/></g>
      <clipPath id="svBalonK"><rect x="-230" y="-170" width="460" height="320" rx="50"/></clipPath>
      <g clip-path="url(#svBalonK)">
        <!-- 1: Nil Hanım'ın boş sandalyesi, alevler içinde -->
        <g class="b1"><rect x="-230" y="-170" width="460" height="320" fill="#3a1a1a"/>
          <g class="alev" fill="#ff7a2a" stroke="#2a1a10" stroke-width="4">${[-190, -120, -50, 20, 90, 160].map((x, i) => `<path d="M${x} 150 Q${x - 30} 60 ${x + 10} ${-10 - (i % 2) * 40} Q${x + 50} 60 ${x + 30} 150Z"/>`).join("")}</g>
          <g ${C} stroke-width="5"><rect x="-60" y="-40" width="120" height="120" rx="16" fill="#2a2a34"/><rect x="-70" y="70" width="140" height="30" rx="10" fill="#2a2a34"/><path d="M0 100 L0 140 M-40 150 L40 150" stroke-width="8"/></g>
          <g transform="translate(0 -110)"><rect x="-130" y="-34" width="260" height="68" rx="10" fill="#fff" stroke="#2a1a10" stroke-width="5"/>
            <text x="0" y="14" text-anchor="middle" ${F} font-size="38" fill="#d42a2a">YERİNDE YOK</text></g></g>
        <!-- 2: genel müdürlük kulesi -->
        <g class="b2"><rect x="-230" y="-170" width="460" height="320" fill="#a8d8f0"/>
          <g class="bulut" fill="#fff">${[[-160, -120], [150, -90], [-60, -60]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="60" ry="24"/>`).join("")}</g>
          <g ${C} stroke-width="5"><rect x="-70" y="-200" width="140" height="350" fill="#7a8aa8"/>
            ${Array.from({ length: 16 }, (_, i) => `<rect x="${-56 + (i % 3) * 40}" y="${-190 + Math.floor(i / 3) * 56}" width="28" height="34" fill="#cfe8f8" stroke-width="3"/>`).join("")}</g>
          <text class="lbl" x="0" y="120" text-anchor="middle" ${F} font-size="34" fill="#fff" stroke="#2a1a10" stroke-width="6" paint-order="stroke">GENEL MÜDÜR?</text>
          <text class="soru" x="150" y="20" text-anchor="middle" ${F} font-size="120" fill="#f2c744" stroke="#2a1a10" stroke-width="8" paint-order="stroke">?</text></g>
        <!-- 3: Erzurum -->
        <g class="b3"><rect x="-230" y="-170" width="460" height="320" fill="#7aa8d8"/>
          <path d="M-230 60 L-120 -90 L-60 -20 L40 -140 L140 -40 L230 -100 L230 150 L-230 150Z" fill="#f4f8ff" stroke="#2a1a10" stroke-width="5"/>
          <path d="M-120 -90 L-100 -60 L-140 -64Z M40 -140 L70 -96 L10 -100Z" fill="#c8d8ea" stroke="none"/>
          <g class="kar" fill="#fff">${Array.from({ length: 24 }, (_, i) => `<circle cx="${-220 + (i * 37) % 440}" cy="${-160 + (i * 53) % 300}" r="5"/>`).join("")}</g>
          <rect x="-150" y="60" width="300" height="80" rx="12" fill="#1f5aa8" stroke="#2a1a10" stroke-width="5"/>
          <text x="0" y="116" text-anchor="middle" ${F} font-size="54" fill="#fff">ERZURUM</text>
          <text x="150" y="-110" text-anchor="middle" ${F} font-size="46" fill="#fff" stroke="#1f5aa8" stroke-width="7" paint-order="stroke">-27°C</text></g>
        <!-- 4: yüzüne kapatılan telefon -->
        <g class="b4"><rect x="-230" y="-170" width="460" height="320" fill="#2a2f44"/>
          <g transform="translate(-60 0)"><rect x="-80" y="-150" width="160" height="290" rx="26" fill="#1a1a20" stroke="#2a1a10" stroke-width="6"/><rect x="-66" y="-128" width="132" height="244" rx="10" fill="#e8eef4"/>
            <circle cx="0" cy="-60" r="34" fill="#9aa4b4"/><text x="0" y="10" text-anchor="middle" ${F} font-size="22" fill="#2a1a10">NİL HANIM</text>
            <circle cx="0" cy="74" r="28" fill="#e8302a"/><path d="M-16 76 Q0 64 16 76" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/></g>
          <text class="kp" x="120" y="0" text-anchor="middle" ${F} font-size="46" fill="#e8302a" stroke="#fff" stroke-width="7" paint-order="stroke" transform="rotate(-10 120 0)">KAPATTI!</text></g>
        <!-- 5: satılan araç -->
        <g class="b5"><rect x="-230" y="-170" width="460" height="320" fill="#e8e2d0"/><rect x="-230" y="100" width="460" height="50" fill="#a8a4ae"/>
          <g class="araba" ${C} stroke-width="5"><path d="M-170 80 L-170 30 Q-160 0 -120 -6 L-70 -60 Q-50 -76 20 -76 Q70 -76 100 -40 L150 -6 Q180 0 180 30 L180 80Z" fill="#d8dce4"/>
            <path d="M-60 -50 L-10 -50 L-10 -10 L-100 -10Z M10 -50 Q60 -50 90 -10 L10 -10Z" fill="#9fd0e8"/>
            <circle cx="-100" cy="86" r="34" fill="#2a2a30"/><circle cx="110" cy="86" r="34" fill="#2a2a30"/><circle cx="-100" cy="86" r="12" fill="#c8ccd4"/><circle cx="110" cy="86" r="12" fill="#c8ccd4"/></g>
          <g transform="translate(120 -110) rotate(10)"><rect x="-90" y="-34" width="180" height="68" rx="10" fill="#e8302a" stroke="#2a1a10" stroke-width="5"/>
            <text x="0" y="16" text-anchor="middle" ${F} font-size="42" fill="#fff">SATILDI</text></g>
          ${isk(-170, -70, 0.7, "#c4501e")}</g>
      </g></g></g>`;
  }
  function altUI() {
    const yazi = (id, x, y, t, fs, renk, rot = 0) => `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><text x="0" y="0" text-anchor="middle" ${F} font-size="${fs}" fill="${renk}" stroke="#2a1a10" stroke-width="${Math.round(fs / 9)}" paint-order="stroke" transform="rotate(${rot})">${t}</text></g>`;
    return `<g id="svIsim" opacity="0" transform="translate(30 820)"><rect x="0" y="-60" width="560" height="110" rx="16" fill="#1e1a24" fill-opacity=".85" stroke="#5a8a3a" stroke-width="5"/>
        <text x="24" y="-8" ${F} font-size="46" fill="#fff">DADAŞ AMCA</text><text x="24" y="34" ${F} font-size="30" fill="#a8d878">Erzurum · Her gün arıyor</text></g>
      <g id="svPlaka" opacity="0" transform="translate(640 330)"><g transform="rotate(-4)"><rect x="-230" y="-56" width="460" height="112" rx="14" fill="#fff" stroke="#2a1a10" stroke-width="8"/>
        <rect x="-230" y="-56" width="64" height="112" rx="10" fill="#1f4ab0"/><text x="-198" y="30" text-anchor="middle" ${F} font-size="30" fill="#fff">TR</text>
        <text x="36" y="26" text-anchor="middle" ${F} font-size="72" fill="#1a1a20">25 DDŞ 25</text></g></g>
      <g id="svCentik" opacity="0" transform="translate(640 300)"><rect x="-190" y="-90" width="380" height="180" rx="12" fill="#2a3a2a" stroke="#6a4a2a" stroke-width="12"/>
        <text x="0" y="-46" text-anchor="middle" ${F} font-size="28" fill="#e8f0e0">ARADIĞIM GÜNLER</text>
        <g stroke="#f4f4ea" stroke-width="7" stroke-linecap="round">${Array.from({ length: 10 }, (_, g) => `<g class="grp" data-i="${g}">${[0, 1, 2, 3].map(j => `<line x1="${-160 + g * 32 + j * 6}" y1="-10" x2="${-160 + g * 32 + j * 6}" y2="60"/>`).join("")}<line x1="${-166 + g * 32}" y1="40" x2="${-136 + g * 32}" y2="10"/></g>`).join("")}</g></g>
      ${yazi("svElli", 650, 300, "50 DEFA!", 120, "#f2c744", -6)}
      ${yazi("svSansur", 330, 210, "#!@%", 90, "#e8302a", -6)}${yazi("svSansur2", 640, 380, "$%&!", 80, "#e8302a", 8)}
      ${yazi("svDuduk", 760, 230, "FIIIIT!", 80, "#fff", 8)}${yazi("svSok", 300, 220, "?!", 110, "#f2c744", 6)}
      <g id="svTer" opacity="0"><path d="M0 -30 Q-18 0 0 14 Q18 0 0 -30Z" fill="#9fd8f8" stroke="#2a1a10" stroke-width="4"/></g>`;
  }
  // üst panel: MÜŞTERİ KAYDI formu ve not kâğıtları (ekran koordinatı)
  function formSVG() {
    const satir = (i, ad) => `<text x="-265" y="${-44 + i * 62}" ${F} font-size="30" fill="#5a6a7a">${ad}</text>
      <rect x="-80" y="${-76 + i * 62}" width="365" height="46" rx="8" fill="#eef4f6" stroke="#9ab" stroke-width="3"/>
      <text class="d0" x="-66" y="${-42 + i * 62}" ${F} font-size="30" fill="#2a1a10"></text>`;
    return `<g id="svForm" opacity="0" transform="translate(830 660)">
      <rect x="-290" y="-190" width="590" height="400" rx="24" fill="#fff" stroke="#2a1a10" stroke-width="7"/>
      <rect x="-290" y="-190" width="590" height="70" rx="24" fill="#24365e"/><rect x="-290" y="-146" width="590" height="26" fill="#24365e"/>
      <text x="5" y="-140" text-anchor="middle" ${F} font-size="36" fill="#fff">MÜŞTERİ KAYDI</text>
      ${["ARAYAN", "ARANAN", "ARAMA", "KÜFÜR", "DURUM"].map((a, i) => `<g class="sat" data-i="${i}">${satir(i, a)}</g>`).join("")}
      <rect id="svImlec" x="0" y="0" width="5" height="34" fill="#2a1a10"/></g>`;
  }
  // ofis duvarı (ofis koordinatı; üst panel kamerasıyla birlikte ölçeklenir)
  function duvar() {
    const not = (i) => { const x = -70 + (i * 47) % 140, y = -30 + (i * 31) % 120, r = ((i * 37) % 30) - 15;
      return `<g class="not" data-i="${i}" transform="translate(${x} ${y}) rotate(${r})"><rect x="-34" y="-30" width="68" height="60" fill="${["#ffe66a", "#ffd23a", "#fff08a", "#ffb4c8"][i % 4]}" stroke="#2a1a10" stroke-width="3"/>
        <path d="M-22 -10 L22 -10 M-22 4 L16 4 M-22 18 L10 18" stroke="#8a6a2a" stroke-width="3"/></g>`; };
    return `<g ${C}>
      <g transform="translate(-20 360)"><rect x="-100" y="0" width="200" height="560" rx="10" fill="#24365e"/><rect x="-100" y="0" width="200" height="30" fill="#1a2848"/>
        <g transform="translate(0 120)"><circle r="62" fill="#fff"/><path d="M-40 14 L-40 -2 Q-34 -12 -24 -14 L-12 -30 Q-6 -36 10 -36 Q22 -36 30 -24 L40 -14 Q46 -10 46 0 L46 14Z" fill="#c4501e" stroke-width="4"/>
          <circle cx="-22" cy="16" r="9" fill="#2a2a30" stroke-width="3"/><circle cx="26" cy="16" r="9" fill="#2a2a30" stroke-width="3"/></g>
        <text x="0" y="244" text-anchor="middle" ${F} font-size="38" fill="#fff" stroke="none">YETKİLİ</text><text x="0" y="288" text-anchor="middle" ${F} font-size="38" fill="#fff" stroke="none">SERVİS</text>
        <rect x="-80" y="316" width="160" height="4" fill="#fff" stroke="none"/><text x="0" y="370" text-anchor="middle" ${F} font-size="26" fill="#f0965a" stroke="none">MÜŞTERİ</text><text x="0" y="404" text-anchor="middle" ${F} font-size="26" fill="#f0965a" stroke="none">HİZMETLERİ</text></g>
      <g id="svNil" transform="translate(990 540) scale(.92)"><rect x="-130" y="-110" width="260" height="230" rx="14" fill="#f4f1ea"/><rect x="-130" y="-110" width="260" height="56" rx="14" fill="#c4501e"/><rect x="-130" y="-74" width="260" height="20" fill="#c4501e"/>
        <text x="0" y="-70" text-anchor="middle" ${F} font-size="30" fill="#fff" stroke="none">NİL HANIM</text>
        <text x="0" y="-26" text-anchor="middle" ${F} font-size="20" fill="#7a6a5a" stroke="none">Birim Sorumlusu</text>
        <circle id="svNilLed" cx="-108" cy="34" r="12" fill="#e8302a" stroke-width="3"/>
        <text id="svNilDurum" x="16" y="46" text-anchor="middle" ${F} font-size="30" fill="#d42a2a" stroke="none">YERİNDE YOK</text>
        <g id="svNotlar" transform="translate(0 20)">${Array.from({ length: 14 }, (_, i) => not(i)).join("")}</g></g></g>`;
  }
  window.servisKur = (ids, sahne) => {
    const arka = el("arkaServis");
    arka.style.display = sahne === "cagri_servis" ? "" : "none";
    arka.innerHTML = "";
    if (sahne !== "cagri_servis") return;
    const O = window.CAGRI_OFIS;
    arka.innerHTML = `<clipPath id="svUstKes"><rect x="0" y="0" width="1080" height="954"/></clipPath>
      <clipPath id="svAltKes"><rect x="0" y="966" width="1080" height="954"/></clipPath>
      <g clip-path="url(#svUstKes)"><g id="svUst">${O.ofisArka()}${O.bolSaat()}${duvar()}${O.ofisSandalye()}<g id="svUstK"></g>${O.ofisOn()}</g>${formSVG()}</g>
      <g clip-path="url(#svAltKes)"><g transform="translate(0 966)"><g id="svKam">${oda()}<g id="svKarA"></g>${koltukOn()}</g>${balon()}${altUI()}</g></g>
      <rect x="-10" y="952" width="1100" height="16" fill="#1e1a24"/>`;
    if (el("dilek")) el("svUstK").appendChild(el("dilek"));
    if (el("dadas")) el("svKarA").appendChild(el("dadas"));
  };

  function koy(r, id, x, ayak, sc, egim = 0) {
    const k = KARAKTERLER[id], boy = k.kalca + k.uyluk + k.baldir + 30;
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${(ayak - boy * sc).toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${sc})`);
    r.bacakKok.forEach(b => b && (b.style.display = ""));
    const ox = k.kalca > 700 ? 78 : 62;
    r.bacakKok[0].setAttribute("transform", `translate(${-ox} ${k.kalca})`); r.bacakKok[1].setAttribute("transform", `translate(${ox} ${k.kalca})`);
  }
  const goster = (id, o, sc = 1) => { const e = el(id); if (!e) return; e.setAttribute("opacity", Math.max(0, Math.min(1, o)).toFixed(3));
    const m = e.getAttribute("transform").match(/translate\([^)]*\)/)[0]; e.setAttribute("transform", `${m} scale(${sc.toFixed(3)})`); };
  function alan(i, d0, renk) {
    const g = document.querySelector(`#svForm .sat[data-i="${i}"] .d0`);
    g.textContent = d0; g.setAttribute("fill", renk || "#2a1a10");
  }
  const yaz = (m, u) => m.slice(0, Math.round(m.length * Math.max(0, Math.min(1, u))));
  // o ana kadarki küfür sayısı ve son küfürden bu yana geçen süre
  function kufur(rp, s) {
    let n = 0, son = 99;
    for (const [r, ts] of Object.entries(KUFUR)) ts.forEach(t0 => { if (+r < rp || (+r === rp && s >= t0)) { n++; if (+r === rp) son = Math.min(son, s - t0); } });
    return { n, son };
  }

  window.servisKare = (a, xi) => {
    if (a.sahne !== "cagri_servis") return 0;
    const e = a.efekt || {}, s = e.t ?? 0, ad = e.ad || "sv_a", t = a.t, R = KARE_REF, rp = a.replik || 0, sure = e.sure || 2;
    const D = R.dilek, A = R.dadas;
    const kon = ad === "sv_d" ? "D" : ad === "sv_a" ? "A" : "-";
    let sars = 0;
    const kf = kufur(rp, s);
    const ofke = rp < 9 ? 0.15 : rp < 22 ? 0.45 : rp < 34 ? 1 : rp < 36 ? 0.35 : 1;
    // ---- üst panel: ofis, Dilek masada ----
    const zU = kon === "D" ? 1.08 + 0.04 * Math.min(s, 3) / 3 : 1;
    el("svUst").setAttribute("transform", `translate(540 520) scale(${(0.8 * zU).toFixed(4)}) translate(-540 -880)`);
    if (D) { D.g.setAttribute("transform", `translate(540 880) scale(.74) rotate(${kf.son < 0.6 ? (-6 * (1 - kf.son / 0.6)).toFixed(2) : 0})`); D.bacakKok.forEach(b => b && (b.style.display = "none")); D.yanak && D.yanak.forEach(y => y.setAttribute("opacity", 0.12)); }
    const sa = t * 0.05;
    el("ofSaatY") && el("ofSaatY").setAttribute("transform", `rotate(${(sa * 30) % 360} 960 120)`);
    el("ofSaatK") && el("ofSaatK").setAttribute("transform", `rotate(${(sa * 360) % 360} 960 120)`);
    el("ofBuhar") && el("ofBuhar").setAttribute("transform", `translate(0 ${-(t * 20) % 20})`);
    el("ofBitki") && el("ofBitki").setAttribute("transform", `rotate(${Math.sin(t * 0.8) * 2})`);
    el("bolSaatS") && el("bolSaatS").setAttribute("transform", `rotate(${(Math.floor(t) * 6 + 120) % 360})`);
    const uzgun = rp >= 22 && rp <= 33 || rp >= 37;
    el("ofEkranUzgun") && el("ofEkranUzgun").setAttribute("opacity", uzgun ? 1 : 0);
    el("ofEkranNormal") && el("ofEkranNormal").setAttribute("opacity", uzgun ? 0 : 0.85);
    // Nil Hanım tabelası: durumu sürekli değişir, hep "yok"; rp 35'ten sonra not kâğıtlarına gömülür
    const di = Math.floor(t / 3.2) % DURUMLAR.length;
    el("svNilDurum").textContent = DURUMLAR[di];
    el("svNilDurum").setAttribute("font-size", DURUMLAR[di].length > 12 ? 22 : DURUMLAR[di].length > 10 ? 26 : 30);
    el("svNilLed").setAttribute("fill", Math.sin(t * 6) > 0 ? "#e8302a" : "#8a1a1a");
    const notN = rp < 35 ? 0 : rp === 35 ? Math.floor(14 * ar(2.0, 4.2, s)) : 14;
    el("svNotlar").querySelectorAll(".not").forEach(n => n.setAttribute("opacity", +n.dataset.i < notN ? 1 : 0));
    // ---- müşteri kaydı formu ----
    const fo = rp < 4 ? 0 : rp === 4 ? ar(0.2, 0.6, s) : 1;
    el("svForm").setAttribute("opacity", fo.toFixed(3));
    el("svForm").setAttribute("transform", `translate(810 660) scale(${(0.6 * (0.8 + 0.2 * fo)).toFixed(3)})`);
    alan(0, yaz("ERZURUMLU AMCA", rp > 6 ? 1 : rp === 6 ? ar(0.6, 1.6, s) : 0));
    alan(1, yaz("NİL HANIM", rp > 4 ? 1 : rp === 4 ? ar(0.4, 1.0, s) : 0));
    alan(2, rp >= 20 && (rp > 20 || s > 0.5) ? "50+ (HER GÜN)" : rp >= 14 && (rp > 14 || s > 0.4) ? "HER GÜN" : "", rp >= 20 ? "#d42a2a" : "#2a1a10");
    alan(3, kf.n ? `${kf.n} KEZ ⚠` : "", "#d42a2a");
    alan(4, rp >= 35 ? yaz("NİL HANIM'A İLETİLECEK", rp > 35 ? 1 : ar(0.8, 2.4, s)) : "", "#24365e");
    el("svImlec").setAttribute("opacity", fo > 0.5 && Math.sin(t * 8) > 0 ? 1 : 0);
    const sat = rp <= 4 ? 1 : rp <= 13 ? 0 : rp <= 21 ? 2 : rp <= 34 ? 3 : 4;
    el("svImlec").setAttribute("transform", `translate(-62 ${-76 + 6 + sat * 62})`);
    const kfSat = document.querySelector('#svForm .sat[data-i="3"]');
    kfSat.setAttribute("transform", kf.son < 0.4 ? `translate(0 ${(-8 * (1 - kf.son / 0.4)).toFixed(1)})` : "");

    // ---- alt panel: Dadaş Amca ----
    let ax = HX, egim = Math.sin(t * 1.1) * 1.2;
    if (kf.son < 0.8) { ax += Math.sin(t * 50) * 5 * (1 - kf.son / 0.8); egim += Math.sin(t * 18) * 3 * (1 - kf.son / 0.8); }
    if (rp === 20) egim += Math.sin(t * 20) * 2 * ar(0, 0.3, s);
    // oturuş: u = 0 koltukta oturur, u = 1 ayakta, koltuğun soluna geçmiş; kalkış önce doğrulur, sonra yana adım atar
    const simdi = AYAKTA.has(rp), once = AYAKTA.has(rp - 1);
    const u = simdi ? (once ? 1 : ar(0.0, 0.55, s)) : (once ? 1 - ar(0.0, 0.6, s) : 0);
    const uy = simdi ? ar(0, 0.4, u) : ar(0.6, 1, u), ux = simdi ? ar(0.25, 1, u) : ar(0, 0.7, u);
    const dus = (1 - uy) * 150;
    const yuru = u > 0.05 && u < 0.95;
    const axx = OX + (ax - HX) + (HX - OX) * ux;
    if (A) {
      koy(A, "dadas", axx, AYAK + dus, SC, egim * (0.4 + 0.6 * u));
      const k = KARAKTERLER.dadas, sy = 1 - 0.55 * (1 - uy), ac = 30 * (1 - uy), ad = yuru ? Math.sin(t * 16) * 16 : 0;
      A.bacakKok[0].setAttribute("transform", `translate(-78 ${k.kalca})`); A.bacakKok[1].setAttribute("transform", `translate(78 ${k.kalca})`);
      A.bacakSol.uyluk.setAttribute("transform", `rotate(${(ac + ad).toFixed(1)}) scale(1 ${sy.toFixed(3)})`);
      A.bacakSol.diz.setAttribute("transform", `translate(0 ${k.uyluk}) scale(1 ${(1 / sy).toFixed(3)}) rotate(${(-ac).toFixed(1)})`);
      A.bacakSag.uyluk.setAttribute("transform", `rotate(${(-ac - ad).toFixed(1)}) scale(1 ${sy.toFixed(3)})`);
      A.bacakSag.diz.setAttribute("transform", `translate(0 ${k.uyluk}) scale(1 ${(1 / sy).toFixed(3)}) rotate(${ac.toFixed(1)})`);
    }
    // kar
    el("svKar").querySelectorAll(".kr").forEach(k => { const i = +k.dataset.i, u = (t * (0.12 + (i % 5) * 0.03) + i / 40) % 1;
      k.setAttribute("cx", ((i * 83) % 340 - 10 + Math.sin(t * 1.5 + i) * 12).toFixed(1)); k.setAttribute("cy", (u * 400 - 10).toFixed(1)); });
    // soba ve çaydanlık: öfkeyle kaynar
    el("svAlev").setAttribute("transform", `translate(0 ${(Math.sin(t * 11) * 4).toFixed(1)}) scale(1 ${(1 + 0.08 * Math.sin(t * 13)).toFixed(3)})`);
    el("svAlev").style.transformOrigin = "0px 570px";
    el("svAtes").setAttribute("opacity", (0.75 + 0.2 * Math.sin(t * 9)).toFixed(3));
    const kaynar = Math.min(1, ofke + (kf.son < 1.2 ? 0.4 : 0));
    el("svKapak").setAttribute("transform", `translate(0 ${(-Math.abs(Math.sin(t * 22)) * 14 * Math.max(0, kaynar - 0.4)).toFixed(1)})`);
    el("svCaydanlik").setAttribute("transform", `translate(${(Math.sin(t * 40) * 3 * Math.max(0, kaynar - 0.6)).toFixed(1)} 0)`);
    el("svBuhar").querySelectorAll(".bh").forEach(b => { const i = +b.dataset.i, u = (t * (0.6 + kaynar) + i / 8) % 1;
      b.setAttribute("cx", (120 + u * 60 * (i % 2 ? 1 : 0.6) + Math.sin(t * 3 + i) * 10).toFixed(1)); b.setAttribute("cy", (270 - u * 220).toFixed(1));
      b.setAttribute("r", (10 + u * 26 * (0.5 + kaynar)).toFixed(1)); b.setAttribute("opacity", ((1 - u) * (0.45 + 0.55 * kaynar)).toFixed(3)); });
    const duduk = (rp === 25 && s > 3.2) || (rp === 29 && s > 1.3) || (rp === 39 && s > 2.0) || rp === 40;
    goster("svDuduk", duduk ? 1 : 0, 1 + 0.08 * Math.sin(t * 30));
    // kamera: konuşan amcaysa hafifçe ona yaklaşır; küfürde sarsıntı
    const zA = kon === "A" ? 1.03 + 0.03 * Math.min(s, 3) / 3 : 1;
    const cx = kon === "A" ? 470 : 540;
    el("svKam").setAttribute("transform", `translate(540 477) scale(${zA.toFixed(4)}) translate(${-cx} -477)`);
    if (kf.son < 0.25) sars = Math.max(sars, 7 * (1 - kf.son / 0.25));
    // sansür bulutları
    goster("svSansur", kf.son < 1.0 ? 1 - ar(0.7, 1.0, kf.son) : 0, 0.8 + 0.3 * pp(Math.min(1, kf.son / 0.3)));
    goster("svSansur2", kf.son < 1.0 && kf.n % 2 === 0 ? 1 - ar(0.7, 1.0, kf.son) : 0, 0.8 + 0.3 * pp(Math.min(1, kf.son / 0.3)));
    // isim bandı
    const isim = rp === 6 ? ar(0.3, 0.7, s) : rp === 7 ? 1 : rp === 8 ? 1 - ar(0.4, 0.8, s) : 0;
    el("svIsim").setAttribute("opacity", isim.toFixed(3));
    el("svIsim").setAttribute("transform", `translate(${(30 - 600 * (1 - yum(Math.min(1, isim * 1.5)))).toFixed(1)} 820)`);
    // plaka (rp 11), arama çentikleri (rp 14 ve 20), 50 DEFA (rp 20), şok (rp 35)
    goster("svPlaka", rp === 11 ? ar(2.8, 3.1, s) * (1 - ar(sure - 0.3, sure, s)) : 0, rp === 11 ? 0.7 + 0.3 * pp(ar(2.8, 3.2, s)) : 1);
    const cn = rp === 14 ? ar(0.0, 0.25, s) * (1 - ar(sure - 0.25, sure, s)) : 0;
    goster("svCentik", cn, 1);
    el("svCentik").querySelectorAll(".grp").forEach(g => g.setAttribute("opacity", +g.dataset.i < Math.ceil(10 * ar(0.1, 1.2, s)) ? 1 : 0));
    goster("svElli", rp === 20 ? ar(0.4, 0.55, s) : 0, pp(ar(0.4, 0.8, s)) * (1 + 0.05 * Math.sin(t * 20)));
    if (rp === 20 && s > 0.4 && s < 0.6) sars = Math.max(sars, 6);
    goster("svSok", rp === 35 ? ar(2.0, 2.2, s) : rp === 36 ? 1 - ar(0.3, 0.6, s) : 0, 1 + 0.05 * Math.sin(t * 10));
    el("svTer").setAttribute("opacity", (rp >= 22 && rp <= 33) || rp >= 36 ? 1 : 0);
    el("svTer").setAttribute("transform", `translate(${(axx + 80).toFixed(1)} ${(130 + dus + ((t * 40) % 50)).toFixed(1)})`);
    // düşünce balonu: 1 cehennem/boş sandalye (rp 9), 2 kule (rp 10, 24, 38), 3 Erzurum (rp 13), 4 kapattı (rp 16, 32), 5 satılan araç (rp 37)
    const no = rp === 9 ? 1 : (rp === 10 || rp === 24 || rp === 38) ? 2 : rp === 13 ? 3 : (rp === 16 || rp === 32) ? 4 : rp === 37 ? 5 : 0;
    const bo = no ? ar(0.1, 0.35, s) * (1 - ar(Math.max(0.5, sure - 0.3), sure, s)) : 0;
    const bl = el("svBalon");
    bl.setAttribute("opacity", bo.toFixed(3));
    bl.setAttribute("transform", `translate(760 250) scale(${(0.8 * (no ? 0.6 + 0.4 * pp(ar(0.1, 0.5, s)) : 1)).toFixed(3)})`);
    for (let i = 1; i <= 5; i++) bl.querySelector(".b" + i).setAttribute("opacity", no === i ? 1 : 0);
    if (no === 1) bl.querySelector(".alev").setAttribute("transform", `translate(0 ${(Math.sin(t * 12) * 6).toFixed(1)}) scale(1 ${(1 + 0.06 * Math.sin(t * 9)).toFixed(3)})`);
    if (no === 2) { bl.querySelector(".lbl").textContent = rp === 10 ? "GENEL MÜDÜR?" : rp === 24 ? "YETKİLİ KİM?" : "EN ÜSTÜ KİM?";
      bl.querySelector(".soru").setAttribute("transform", `translate(0 ${(Math.sin(t * 4) * 6).toFixed(1)})`);
      bl.querySelector(".bulut").setAttribute("transform", `translate(${(Math.sin(t * 0.8) * 14).toFixed(1)} 0)`); }
    if (no === 3) bl.querySelector(".kar").setAttribute("transform", `translate(0 ${((t * 40) % 60).toFixed(1)})`);
    if (no === 4) bl.querySelector(".kp").setAttribute("opacity", s > 0.8 ? 1 : 0);
    if (no === 5) bl.querySelector(".araba").setAttribute("transform", `translate(${(Math.sin(t * 2) * 6).toFixed(1)} 0)`);
    return sars;
  };
})();
