// Çağrı merkezi bölümü: operatör ofisi, Hüseyin Bey'in odası (gündüz), gece yatak, yer döşeği.
// sahne.html: kur() → cagriKur(ids, sahne), kare() → cagriKare(a, xi)
(function () {
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const rnd = i => ((i * 9301 + 49297) % 233280) / 233280;
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const el = id => document.getElementById(id);
  const UST = ["operator", "gamze", "mehtap", "belgin"], ALT = ["huseyin", "hasan", "biyikli", "mehmet", "ahmet"];   // bölünmüş ekran: üstte çağrı merkezi, altta müşteri
  const SAHNELER = ["cagri_ofis", "cagri_bol", "ev_oda", "ev_gece", "ev_dosek"];

  // ---------------- OFİS ----------------
  function ofisArka() {
    const pencere = Array.from({ length: 4 }, (_, c) => Array.from({ length: 3 }, (_, r) =>
      `<rect x="${110 + c * 210}" y="${250 + r * 190}" width="190" height="170" fill="url(#ofGok)"/>`).join("")).join("");
    const binalar = [[120, 120, 380], [260, 150, 300], [430, 110, 420], [560, 170, 260], [760, 130, 360], [900, 110, 300]]
      .map(([x, w, h]) => `<rect x="${x}" y="${820 - h}" width="${w}" height="${h}" fill="#b9cde0" opacity=".9"/>` +
        Array.from({ length: Math.floor(h / 60) }, (_, r) => Array.from({ length: Math.floor(w / 40) }, (_, c) => `<rect x="${x + 10 + c * 40}" y="${830 - h + r * 60}" width="20" height="30" fill="#e8f2fa"/>`).join("")).join("")).join("");
    return `<defs><linearGradient id="ofGok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d8f4"/><stop offset="1" stop-color="#e2f3fc"/></linearGradient>
      <linearGradient id="ofDuvar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe8ee"/><stop offset="1" stop-color="#c9d6de"/></linearGradient></defs>
    <g stroke="#2a1a10" stroke-width="5" stroke-linejoin="round">
      <rect x="-300" y="-300" width="1680" height="2400" fill="url(#ofDuvar)" stroke="none"/>
      <rect x="90" y="230" width="880" height="610" fill="#2a3a4a"/>
      <g stroke="none">${pencere}</g>
      <g stroke="none" clip-path="url(#ofPencereKes)">${binalar}</g>
      <clipPath id="ofPencereKes"><rect x="100" y="240" width="860" height="590"/></clipPath>
      <rect x="90" y="830" width="880" height="26" fill="#9aa8b4"/>
      <!-- tabela -->
      <rect x="300" y="60" width="480" height="120" rx="18" fill="#f4f1ea"/>
      <text x="540" y="118" text-anchor="middle" font-family="Baloo 2 ExtraBold, DejaVu Sans" font-weight="800" font-size="50" fill="#e07a2a" stroke="none">MOBİLYA</text>
      <text x="540" y="160" text-anchor="middle" font-family="Baloo 2 ExtraBold, DejaVu Sans" font-weight="700" font-size="28" fill="#4a5a6a" stroke="none">Müşteri Hizmetleri</text>
      <!-- saat -->
      <circle cx="960" cy="120" r="56" fill="#fff"/><line id="ofSaatY" x1="960" y1="120" x2="960" y2="84"/><line id="ofSaatK" x1="960" y1="120" x2="986" y2="130"/>
      <!-- bölme panoları ve bitki -->
      <rect x="-300" y="1040" width="1680" height="40" fill="#8a9aa8"/>
      <rect x="-300" y="1080" width="1680" height="900" fill="#b4c2cc" stroke="none"/>
      <g transform="translate(110 1040)"><path d="M-50 0 L50 0 L40 120 L-40 120Z" fill="#c9661e"/>
        <g id="ofBitki"><path d="M0 0 Q-60 -120 -110 -150 Q-50 -90 0 -10 M0 0 Q10 -150 -10 -230 Q30 -140 6 -4 M0 0 Q70 -110 130 -140 Q60 -70 4 -2" stroke="#2a6a30" stroke-width="5" fill="#4f9a3e"/></g></g>
      <!-- pano: memnuniyet çizelgesi -->
      <g transform="translate(860 960)"><rect x="-90" y="-150" width="180" height="150" rx="8" fill="#fff"/>
        <path d="M-70 -30 L-30 -70 L10 -50 L60 -120" stroke="#3aa65a" stroke-width="8" fill="none"/>
        <g stroke="none" fill="#f2c744">${[-60, -30, 0, 30, 60].map(x => `<path transform="translate(${x} -130) scale(.5)" d="M0 -22 L6 -7 22 -7 9 3 14 19 0 9 -14 19 -9 3 -22 -7 -6 -7Z"/>`).join("")}</g></g>
    </g>`;
  }
  function ofisOn() {
    return `<g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <!-- masa -->
      <rect x="-300" y="1290" width="1680" height="50" fill="#d8b888"/>
      <rect x="-300" y="1340" width="1680" height="700" fill="#c4a272"/>
      <rect x="640" y="1400" width="300" height="160" rx="10" fill="#b8956a"/><circle cx="790" cy="1480" r="10" fill="#6a4a2a"/>
      <!-- bilgisayar -->
      <g transform="translate(250 0)"><rect x="-150" y="1010" width="300" height="200" rx="14" fill="#2c2c34"/><rect x="-134" y="1026" width="268" height="168" rx="6" fill="#4fa0d8"/>
        <g id="ofEkranNormal" stroke="none" fill="#fff" opacity=".85"><rect x="-110" y="1046" width="140" height="14" rx="7"/><rect x="-110" y="1072" width="200" height="10" rx="5"/><rect x="-110" y="1092" width="170" height="10" rx="5"/>
          <g fill="#f2c744">${[0, 1, 2, 3, 4].map(i => `<path transform="translate(${-90 + i * 40} 1140) scale(.7)" d="M0 -22 L6 -7 22 -7 9 3 14 19 0 9 -14 19 -9 3 -22 -7 -6 -7Z"/>`).join("")}</g></g>
        <g id="ofEkranUzgun" opacity="0"><rect x="-134" y="1026" width="268" height="168" rx="6" fill="#3a6a9a" stroke="none"/>
          <g id="ofUzgunYuz"><circle cx="0" cy="1110" r="66" fill="#f2c744" stroke-width="5"/>
          <path d="M-36 1086 L-14 1096 M36 1086 L14 1096" stroke-width="6" stroke-linecap="round"/>
          <circle cx="-24" cy="1106" r="8" fill="#2a1a10"/><circle cx="24" cy="1106" r="8" fill="#2a1a10"/>
          <path d="M-30 1150 Q0 1124 30 1150" fill="none" stroke-width="7" stroke-linecap="round"/>
          <path d="M-24 1118 Q-30 1134 -24 1140 Q-18 1134 -24 1118Z" fill="#7cc8f4" stroke-width="3"/></g></g>
        <rect x="-20" y="1210" width="40" height="60" fill="#2c2c34"/><rect x="-80" y="1266" width="160" height="26" rx="8" fill="#2c2c34"/></g>
      <rect x="380" y="1262" width="260" height="34" rx="8" fill="#e8e8ec"/>
      <!-- anket panosu, kalem, kupa -->
      <g transform="translate(830 1180) rotate(-6)"><rect x="-80" y="-100" width="160" height="210" rx="10" fill="#8a5a34"/><rect x="-64" y="-80" width="128" height="176" fill="#fff"/>
        <rect x="-26" y="-112" width="52" height="26" rx="6" fill="#9aa8b4"/>
        <g stroke-width="4">${[-50, -10, 30, 70].map(y => `<rect x="-50" y="${y - 14}" width="20" height="20" fill="#fff"/><line x1="-20" y1="${y - 4}" x2="50" y2="${y - 4}"/>`).join("")}</g>
        <path id="ofTik" d="M-48 -54 L-40 -44 L-26 -66" stroke="#3aa65a" stroke-width="7" fill="none"/></g>
      <g transform="translate(990 1220)"><rect x="-40" y="-60" width="80" height="90" rx="10" fill="#e85a4a"/><path d="M40 -40 Q70 -30 60 0 Q54 14 40 10" fill="none"/>
        <path id="ofBuhar" d="M-10 -80 Q-24 -100 -8 -120 M14 -80 Q0 -104 18 -128" stroke="#fff" stroke-width="6" fill="none" opacity=".8"/></g>
    </g>`;
  }

  // ---------------- EV (oda, gece, döşek) ----------------
  function odaArka(gece) {
    const duvar = gece ? "#4a4870" : "#f0dcc0", serit = gece ? "#3e3c62" : "#e6cca8";
    return `<g stroke="#2a1a10" stroke-width="5" stroke-linejoin="round">
      <rect x="-300" y="-300" width="1680" height="1700" fill="${duvar}" stroke="none"/>
      <g stroke="none" fill="${serit}">${Array.from({ length: 22 }, (_, i) => `<rect x="${-300 + i * 80}" y="-300" width="34" height="1700"/>`).join("")}</g>
      <!-- pencere -->
      <rect x="60" y="230" width="300" height="380" fill="${gece ? "#1c2448" : "#bfe6fb"}"/>
      ${gece ? `<circle cx="270" cy="320" r="44" fill="#fff4c8" stroke="none"/><circle cx="252" cy="306" r="40" fill="#1c2448" stroke="none"/>${Array.from({ length: 9 }, (_, i) => `<circle cx="${90 + rnd(i) * 240}" cy="${260 + rnd(i + 5) * 300}" r="3" fill="#fff" stroke="none"/>`).join("")}` :
        `<circle cx="300" cy="300" r="40" fill="#fff6c8" stroke="none"/><path d="M60 520 Q160 470 240 500 Q300 470 360 500 L360 610 L60 610Z" fill="#7cc864" stroke="none"/>`}
      <path d="M210 230 L210 610 M60 420 L360 420" stroke-width="8"/>
      <rect x="40" y="210" width="340" height="24" rx="8" fill="#8a5a34"/>
      <path d="M20 200 Q60 420 30 640 L90 640 Q70 420 100 200Z M400 200 Q360 420 390 640 L330 640 Q350 420 320 200Z" fill="${gece ? "#6a4a6a" : "#e8a24a"}"/>
      <!-- tablo -->
      <rect x="560" y="260" width="200" height="160" fill="#f4f1ea"/><rect x="574" y="274" width="172" height="132" fill="${gece ? "#5a6a8a" : "#9ad0e8"}"/>
      <path d="M574 406 L640 330 L690 380 L720 350 L746 406Z" fill="${gece ? "#3a5a4a" : "#5aa05a"}"/>
      <!-- tavan lambası -->
      <line x1="540" y1="-300" x2="540" y2="90"/><path d="M460 150 Q540 70 620 150Z" fill="${gece ? "#8a8aa0" : "#f2c744"}"/>
      <!-- zemin -->
      <rect x="-300" y="1400" width="1680" height="700" fill="${gece ? "#5a4636" : "#c9a070"}"/>
      <g stroke="${gece ? "#4a3828" : "#b08a5e"}" stroke-width="4">${Array.from({ length: 6 }, (_, i) => `<line x1="-300" y1="${1460 + i * 80}" x2="1380" y2="${1460 + i * 80}"/>`).join("")}</g>
      <ellipse cx="540" cy="1700" rx="460" ry="70" fill="${gece ? "#6a4a6a" : "#d86a5a"}" opacity=".9"/>
    </g>`;
  }
  // gündüz odası: arkada yatak (bazalı), komodin
  function odaYatak(gece, cokme = 0) {
    return `<g id="odaYatak" stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <path d="M180 1400 L180 1020 Q180 960 240 960 L840 960 Q900 960 900 1020 L900 1400Z" fill="#8a5a34"/>
      <path d="M220 1360 L220 1040 Q220 1000 260 1000 L820 1000 Q860 1000 860 1040 L860 1360Z" fill="#a06a40"/>
      <rect x="150" y="1300" width="780" height="140" rx="16" fill="#7a4a2a"/>
      <g stroke-width="4"><rect x="190" y="1330" width="330" height="80" rx="8" fill="#8e5a34"/><rect x="560" y="1330" width="330" height="80" rx="8" fill="#8e5a34"/></g>
      <path d="M150 1300 Q540 ${1250 + cokme * 120} 930 1300 L930 1240 Q540 ${1180 + cokme * 120} 150 1240Z" fill="#f4f1ea"/>
      <rect x="230" y="1170" width="250" height="90" rx="40" fill="#fff"/><rect x="600" y="1170" width="250" height="90" rx="40" fill="#fff"/>
      <path d="M150 1260 Q540 ${1210 + cokme * 120} 930 1260 L930 1320 Q540 ${1290 + cokme * 120} 150 1320Z" fill="${gece ? "#9a6aa8" : "#d86a7a"}"/>
    </g>
    <g transform="translate(1000 1400)" stroke="#2a1a10" stroke-width="5"><rect x="-80" y="-200" width="160" height="200" fill="#8a5a34"/><rect x="-64" y="-180" width="128" height="70" rx="6" fill="#a06a40"/>
      <path d="M-20 -200 L-30 -260 L30 -260 L20 -200Z M-50 -300 L50 -300 L30 -260 L-30 -260Z" fill="${gece ? "#c9b060" : "#f2c744"}"/></g>`;
  }
  // gece yatağı (önden, büyük): yorgan ve ayakucu karakterlerin önünde, başlık arkada
  function geceBaslik() {
    return `<g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <path d="M120 1300 L120 860 Q120 780 200 780 L880 780 Q960 780 960 860 L960 1300Z" fill="#7a4a2a"/>
      <path d="M170 1260 L170 880 Q170 830 220 830 L860 830 Q910 830 910 880 L910 1260Z" fill="#9a6238"/>
      <g id="geceYastik"><rect x="230" y="1010" width="270" height="110" rx="50" fill="#f4f1ea"/><rect x="580" y="1010" width="270" height="110" rx="50" fill="#f4f1ea"/></g>
    </g>`;
  }
  function geceOn() {
    return `<g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <path id="geceYorgan" fill="#9a6aa8"/>
      <g id="geceYorganDesen" fill="#c9a0d8" stroke="none"></g>
      <path id="geceAyakucu" fill="#7a4a2a"/>
      <g id="geceBacak" fill="#5a3a22"><rect id="geceBacakS" x="140" width="40" height="80"/><rect id="geceBacakG" x="900" width="40" height="80"/></g>
      <g id="geceToz" fill="#e8d8b0" stroke="none" opacity="0"></g>
      <g id="geceGicirti" opacity="0" font-family="Baloo 2 ExtraBold, DejaVu Sans" font-weight="800" font-size="56" fill="#fff" stroke="#2a1a10" stroke-width="8" paint-order="stroke">
        <text x="110" y="1240" transform="rotate(-12 110 1240)">gıcırt</text><text x="820" y="1220" transform="rotate(10 820 1220)">gıcırt</text></g>
    </g>`;
  }
  // yer döşeği sahnesi: arkada boş baza, önde yerde döşek
  function dosekOn() {
    return `<g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <path d="M40 1700 Q540 1680 1040 1700 L1060 1880 Q540 1910 20 1880Z" fill="#e8d8b0"/>
      <path id="dosekYorgan" d="M70 1640 Q300 1590 540 1612 Q780 1590 1010 1640 L1040 1830 Q540 1860 40 1830Z" fill="#d8784a"/>
      <g fill="#f2b080" stroke="none">${Array.from({ length: 14 }, (_, i) => `<circle cx="${120 + (i % 7) * 130}" cy="${1680 + Math.floor(i / 7) * 70}" r="16"/>`).join("")}</g>
    </g>`;
  }


  // ---------------- BÖLÜNMÜŞ EKRAN: üstte ofis (Merve oturur), altta salon (Hüseyin koltukta) ----------------
  // ofis sandalyesi: oturan Merve'nin omuzlarının arkasında görünen arkalık
  function bolSaat() {   // duvar saati: pencerenin sağındaki boş duvarda
    return `<g transform="translate(1100 420)" stroke="#2a1a10" stroke-linecap="round">
      <circle r="78" fill="#2c2c34" stroke-width="6"/><circle r="64" fill="#fbfaf6" stroke-width="3"/>
      <g stroke-width="5">${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="-52" x2="0" y2="${i % 3 ? -46 : -40}" transform="rotate(${i * 30})"/>`).join("")}</g>
      <line id="bolSaatY" x1="0" y1="6" x2="0" y2="-30" stroke-width="8"/><line id="bolSaatK" x1="0" y1="8" x2="0" y2="-46" stroke-width="5"/>
      <line id="bolSaatS" x1="0" y1="12" x2="0" y2="-50" stroke="#d8403a" stroke-width="3"/><circle r="6" fill="#2a1a10"/></g>`;
  }
  function ofisSandalye() {
    return `<g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <rect x="350" y="975" width="380" height="330" rx="60" fill="#3a3f4a"/>
      <rect x="380" y="1000" width="320" height="120" rx="40" fill="#4a505c" stroke="none"/>
    </g>`;
  }
  // salon duvarı, pencere, tablo, lambader, çay sehpası (panel içi yerel koordinat: 1080 x 960)
  function salonArka() {
    return `<g stroke="#2a1a10" stroke-width="5" stroke-linejoin="round">
      <rect x="-400" y="-400" width="1880" height="1100" fill="#e9d3b2" stroke="none"/>
      <g stroke="none" fill="#e0c7a2">${Array.from({ length: 26 }, (_, i) => `<rect x="${-400 + i * 74}" y="-400" width="30" height="1100"/>`).join("")}</g>
      <rect x="-400" y="640" width="1880" height="24" fill="#a77a4e"/>
      <rect x="-400" y="664" width="1880" height="700" fill="#b98a5a"/>
      <g stroke="#a4774a" stroke-width="4">${[730, 810, 900, 1000].map(y => `<line x1="-400" y1="${y}" x2="1480" y2="${y}"/>`).join("")}</g>
      <ellipse cx="540" cy="800" rx="470" ry="70" fill="#c25a4a" opacity=".9"/>
      <ellipse cx="540" cy="800" rx="400" ry="50" fill="none" stroke="#e8c07a" stroke-width="6"/>
      <!-- pencere -->
      <rect x="40" y="120" width="250" height="330" fill="#bfe6fb"/>
      <circle cx="210" cy="200" r="34" fill="#fff6c8" stroke="none"/>
      <path d="M40 380 Q120 340 190 360 Q240 340 290 360 L290 450 L40 450Z" fill="#7cc864" stroke="none"/>
      <path d="M165 120 L165 450 M40 290 L290 290" stroke-width="7"/>
      <rect x="22" y="100" width="286" height="22" rx="8" fill="#8a5a34"/>
      <path d="M8 92 Q40 280 18 470 L70 470 Q56 280 80 92Z M322 92 Q290 280 312 470 L260 470 Q274 280 250 92Z" fill="#c9503a"/>
      <!-- tablo -->
      <rect x="760" y="110" width="200" height="150" fill="#f4f1ea"/><rect x="774" y="124" width="172" height="122" fill="#9ad0e8"/>
      <path d="M774 246 L836 176 L884 222 L912 196 L946 246Z" fill="#5aa05a"/>
      <!-- lambader -->
      <line x1="980" y1="300" x2="980" y2="700" stroke-width="10"/><ellipse cx="980" cy="704" rx="56" ry="14" fill="#4a3a2a"/>
      <path d="M920 300 L1040 300 L1010 210 L950 210Z" fill="#f2c744"/>
      <!-- çay sehpası ve ince belli çay bardağı -->
      <g transform="translate(150 0)">
        <rect x="-80" y="560" width="160" height="22" rx="6" fill="#8a5a34"/><path d="M-60 582 L-70 700 M60 582 L70 700" stroke-width="10"/>
        <path d="M-18 504 Q-8 530 -16 556 L16 556 Q8 530 18 504Z" fill="#b8401e" opacity=".9"/>
        <ellipse cx="0" cy="560" rx="34" ry="8" fill="#f4f1ea"/>
      </g>
    </g>`;
  }
  // koltuk (hafif yandan): arkalık ve sağ kolçak karakterin arkasında, bacaklar kolçağın üstünden sarkar
  function koltukArka() {
    return `<g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <path d="M300 660 L290 330 Q290 250 380 240 L660 230 Q740 236 744 320 L740 660Z" fill="#5d7f4a"/>
      <g fill="#4a6a3a" stroke="none">${[[400, 330], [520, 320], [640, 330], [460, 420], [580, 420]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join("")}</g>
      <path d="M250 600 L250 500 Q250 450 300 450 Q350 450 350 500 L350 700 L250 700Z" fill="#6a8f54"/>
      <path d="M690 590 Q690 540 750 536 L800 536 Q850 540 850 590 L850 720 L690 720Z" fill="#6a8f54"/>
      <ellipse cx="770" cy="552" rx="80" ry="22" fill="#7aa362"/>
      <path d="M250 640 L850 640 L850 720 L250 720Z" fill="#5d7f4a"/>
      <path d="M270 720 L262 770 M830 720 L838 770" stroke-width="12"/>
    </g>`;
  }
  function koltukOn() {   // sol kolçağın önü: gövdenin altını örter, oturduğu anlaşılır
    return `<g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <path d="M240 720 L240 610 Q240 560 300 560 Q360 560 360 610 L360 720Z" fill="#6a8f54"/>
      <ellipse cx="300" cy="580" rx="62" ry="20" fill="#7aa362"/>
    </g>`;
  }

  // --- Çağrı merkezi 3 şakaları: PITI patlamaları, konuşma hızı göstergesi, 0.5x yavaşlatma rozeti ---
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  const patla = (id, x, y, r) => `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><g class="pk" data-o="1"><path d="${Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, q = i % 2 ? 0.62 : 1; return `${i ? "L" : "M"}${(Math.cos(a) * 90 * q).toFixed(1)} ${(Math.sin(a) * 64 * q).toFixed(1)}`; }).join(" ")}Z" fill="#f7a8d0" stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" transform="rotate(${r})"/>
      <text x="0" y="14" text-anchor="middle" ${F} font-size="40" fill="#fff" stroke="#2a1a10" stroke-width="8" paint-order="stroke" transform="rotate(${r / 2})">PITI!</text></g></g>`;
  // --- Kumbara bölümü: domuz kumbara, kimlik kartı ("mış"), puan rozeti, soru işaretleri, işlem damgası ---
  const kumbaraSVG = () => `<g id="kumbara" transform="translate(176 548)"><g class="kb">
      <ellipse cx="0" cy="0" rx="58" ry="44" fill="#f4a4b4" stroke="#2a1a10" stroke-width="5"/><ellipse cx="54" cy="2" rx="16" ry="14" fill="#f8bcc8" stroke="#2a1a10" stroke-width="4"/>
      <circle cx="50" cy="0" r="3" fill="#2a1a10"/><circle cx="58" cy="0" r="3" fill="#2a1a10"/><circle cx="28" cy="-14" r="5" fill="#2a1a10"/>
      <path d="M14 -38 L24 -56 L32 -36Z" fill="#f4a4b4" stroke="#2a1a10" stroke-width="4" stroke-linejoin="round"/><rect x="-22" y="-46" width="30" height="7" rx="3" fill="#2a1a10"/>
      <path d="M-30 40 L-30 54 M20 40 L20 54" stroke="#2a1a10" stroke-width="10" stroke-linecap="round"/><path d="M-58 -4 Q-74 -14 -66 -24" stroke="#2a1a10" stroke-width="4" fill="none"/></g>
      <g id="kumbaraSoru" opacity="0"><text x="0" y="-74" text-anchor="middle" ${F} font-size="58" fill="#f2c744" stroke="#2a1a10" stroke-width="8" paint-order="stroke">100 ₺ ?</text></g></g>`;
  const kimlikSVG = () => `<g id="kimlik" opacity="0" transform="translate(800 330)"><g class="kk" transform="rotate(-6)">
      <rect x="-200" y="-125" width="400" height="250" rx="22" fill="#dcecf6" stroke="#2a1a10" stroke-width="6"/>
      <path d="M-200 -80 L-200 -103 Q-200 -125 -178 -125 L178 -125 Q200 -125 200 -103 L200 -80Z" fill="#c43a3a"/>
      <text x="0" y="-92" text-anchor="middle" ${F} font-size="30" fill="#fff">KİMLİK KARTI</text>
      <rect x="-180" y="-60" width="110" height="140" rx="10" fill="#fff" stroke="#2a1a10" stroke-width="4"/>
      <circle cx="-125" cy="-10" r="34" fill="#ecc29c" stroke="#2a1a10" stroke-width="4"/><path d="M-160 -22 Q-150 -56 -122 -52 Q-94 -56 -90 -22 Q-110 -40 -125 -34 Q-140 -40 -160 -22Z" fill="#5a3a24"/>
      <path d="M-140 4 Q-125 -4 -110 4" stroke="#4a2e1c" stroke-width="5" fill="none"/><path d="M-170 70 Q-125 30 -80 70" fill="#6e8a4a" stroke="#2a1a10" stroke-width="4"/>
      <g ${F} fill="#2a1a10"><text x="-50" y="-44" font-size="18" fill="#5a6a7a">Adı</text><text x="-50" y="-18" font-size="28">MEHMET</text>
        <text x="-50" y="12" font-size="18" fill="#5a6a7a">Soyadı</text><text x="-50" y="38" font-size="28">KARABULUT</text>
        <text x="-50" y="66" font-size="18" fill="#5a6a7a">Doğum tarihi</text></g>
      <g id="kimlikTarih"><text x="-50" y="96" ${F} font-size="28" fill="#2a1a10">__ . __ . ____</text></g>
      <g id="kimlikMis" opacity="0"><rect x="-56" y="68" width="150" height="40" rx="8" fill="#f2e27a"/><text x="-44" y="98" ${F} font-size="32" fill="#c43a3a">- mış -</text></g></g></g>`;

  // --- Belgin bölümü: küfürsüz çağrı sayacı, son 3 harf kutuları, KESİK + makas, guguklu saat, HAAA?, ONAYLANDI ---
  // guguklu saat: Ahmet Bey her şehir söylediğinde kuş fırlar
  const harita = () => `<g id="bgHarita" transform="translate(860 70)">
      <g id="bgSarkac"><line x1="0" y1="200" x2="0" y2="285" stroke="#2a1a10" stroke-width="5"/><circle cx="0" cy="292" r="16" fill="#e0b040" stroke="#2a1a10" stroke-width="4"/></g>
      <line x1="-50" y1="200" x2="-50" y2="262" stroke="#2a1a10" stroke-width="3"/><line x1="50" y1="200" x2="50" y2="248" stroke="#2a1a10" stroke-width="3"/>
      <path d="M-62 262 Q-62 242 -50 240 Q-38 242 -38 262 L-38 292 Q-50 304 -62 292Z" fill="#6a4020" stroke="#2a1a10" stroke-width="4"/>
      <path d="M38 248 Q38 228 50 226 Q62 228 62 248 L62 278 Q50 290 38 278Z" fill="#6a4020" stroke="#2a1a10" stroke-width="4"/>
      <rect x="-92" y="40" width="184" height="162" rx="8" fill="#8a5a34" stroke="#2a1a10" stroke-width="6"/>
      <path d="M-122 50 L0 -34 L122 50 Z" fill="#5a3418" stroke="#2a1a10" stroke-width="6" stroke-linejoin="round"/>
      <path d="M-72 40 L-52 24 M72 40 L52 24 M-30 10 L-14 -2 M30 10 L14 -2" stroke="#3a2010" stroke-width="5"/>
      <path d="M-40 200 L-30 222 L-10 210 L0 228 L10 210 L30 222 L40 200" fill="#4a7a32" stroke="#2a1a10" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="0" cy="138" r="48" fill="#f6efd8" stroke="#2a1a10" stroke-width="5"/>
      ${[0,1,2,3,4,5,6,7,8,9,10,11].map(i => `<circle cx="${(Math.sin(i*Math.PI/6)*38).toFixed(1)}" cy="${(138-Math.cos(i*Math.PI/6)*38).toFixed(1)}" r="${i%3?2.5:4.5}" fill="#2a1a10"/>`).join("")}
      <line x1="0" y1="138" x2="16" y2="112" stroke="#2a1a10" stroke-width="6" stroke-linecap="round"/><line id="bgYelkovan" x1="0" y1="138" x2="0" y2="102" stroke="#2a1a10" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="138" r="5" fill="#c0392b"/>
      <rect x="-24" y="46" width="48" height="40" rx="4" fill="#1a0e06" stroke="#2a1a10" stroke-width="4"/>
      <g id="bgKus" opacity="0" transform="translate(0 70)"><g class="ku">
        <line x1="0" y1="10" x2="0" y2="30" stroke="#8a5a34" stroke-width="6"/>
        <ellipse cx="0" cy="0" rx="26" ry="18" fill="#f2c744" stroke="#2a1a10" stroke-width="4"/><path d="M-22 -4 L-40 -12 L-34 4Z" fill="#e8a020" stroke="#2a1a10" stroke-width="3" stroke-linejoin="round"/>
        <path id="bgGaga" d="M22 -6 L42 -2 L22 4Z" fill="#e8463a" stroke="#2a1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="10" cy="-6" r="4" fill="#2a1a10"/>
      </g><text id="bgGuguk" x="-150" y="-40" text-anchor="end" ${F} font-size="54" fill="#fff" stroke="#2a1a10" stroke-width="10" paint-order="stroke" transform="rotate(-8)">GUGUK!</text></g>
      <path id="bgKapakSol" d="M-24 46 L-24 86 L-44 92 L-44 40Z" fill="#a8703e" stroke="#2a1a10" stroke-width="3" opacity="0"/>
      <path id="bgKapakSag" d="M24 46 L24 86 L44 92 L44 40Z" fill="#a8703e" stroke="#2a1a10" stroke-width="3" opacity="0"/>
      <rect id="bgKapakKapali" x="-24" y="46" width="48" height="40" rx="4" fill="#a8703e" stroke="#2a1a10" stroke-width="4"/><line id="bgKapakCizgi" x1="0" y1="46" x2="0" y2="86" stroke="#2a1a10" stroke-width="3"/>
    </g>`;
  const kesikSVG = () => `<g id="bgKesik" opacity="0" transform="translate(760 360)"><g class="ks">
      <g id="bgKE"><text x="-70" y="0" text-anchor="middle" ${F} font-size="110" fill="#f2c744" stroke="#2a1a10" stroke-width="12" paint-order="stroke">KE</text></g>
      <g id="bgSIK"><text x="80" y="0" text-anchor="middle" ${F} font-size="110" fill="#f2c744" stroke="#2a1a10" stroke-width="12" paint-order="stroke"><tspan id="bgSIKt">SİK</tspan></text></g>
      <g id="bgMakas" opacity="0" transform="translate(0 -40)"><text x="0" y="0" text-anchor="middle" font-size="110">✂️</text></g></g></g>`;
  const haaSVG = () => `<g id="bgHaa" opacity="0" transform="translate(760 330)"><g class="hs">
      <g fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"><path d="M-160 -40 Q-130 0 -160 40"/><path d="M-130 -70 Q-80 0 -130 70"/><path d="M-100 -100 Q-30 0 -100 100"/></g>
      <text x="60" y="30" text-anchor="middle" ${F} font-size="120" fill="#f2c744" stroke="#2a1a10" stroke-width="12" paint-order="stroke">HAAA?</text></g></g>`;
  const sayacSVG = () => `<g id="bgSayac" transform="translate(320 430)">
      <rect x="-200" y="-110" width="400" height="220" rx="16" fill="#fff" stroke="#2a1a10" stroke-width="7"/>
      <rect x="-200" y="-110" width="400" height="62" rx="16" fill="#2a8a4a"/><rect x="-200" y="-70" width="400" height="22" fill="#2a8a4a"/>
      <text x="0" y="-66" text-anchor="middle" ${F} font-size="34" fill="#fff">KÜFÜRSÜZ ÇAĞRI</text>
      <rect x="-150" y="-34" width="300" height="110" rx="10" fill="#1a1a22"/>
      <text id="bgSayacNo" x="-10" y="56" text-anchor="middle" ${F} font-size="96" fill="#4ad46a" letter-spacing="4">247</text>
      <text x="116" y="56" text-anchor="middle" ${F} font-size="30" fill="#4ad46a" id="bgSayacGun">GÜN</text></g>`;
  const kutuSVG = () => `<g id="bgKutu" opacity="0" transform="translate(540 960)">
      <rect x="-250" y="-96" width="500" height="192" rx="26" fill="#1c2346" stroke="#fff" stroke-width="7"/>
      <text x="0" y="-52" text-anchor="middle" ${F} font-size="34" fill="#f2c744">SON 3 HARF?</text>
      ${[-140, 0, 140].map((x, i) => `<rect x="${x - 56}" y="-30" width="112" height="108" rx="14" fill="#fff" stroke="#2a1a10" stroke-width="5"/>
        <g id="bgH${i}" opacity="0" transform="translate(${x} 52)"><text class="ht" x="0" y="0" text-anchor="middle" ${F} font-size="84" fill="#2a1a10">${["S", "✱", "✱"][i]}</text></g>`).join("")}
      <g id="bgOnay" opacity="0" transform="translate(0 0) rotate(-8)"><rect x="-260" y="-64" width="520" height="128" rx="16" fill="#fff" fill-opacity=".9" stroke="#2a9a4a" stroke-width="12"/>
        <text x="0" y="30" text-anchor="middle" ${F} font-size="80" fill="#2a9a4a">ONAYLANDI ✓</text></g></g>`;
  function altGag() { return harita() + kesikSVG() + haaSVG() + kumbaraSVG() + kimlikSVG() + patla("piti1", 260, 130, -8) + patla("piti2", 160, 300, 6) + patla("piti3", 300, 450, -4); }
  function ustGag() {
    return sayacSVG() + `<g id="hizGosterge" opacity="0" transform="translate(250 520) scale(1.6)">
        <rect x="-150" y="-120" width="300" height="200" rx="40" fill="#fff" stroke="#2a1a10" stroke-width="6"/>
        <g fill="none" stroke-width="30"><path d="M-100 40 A100 100 0 0 1 -70 -30" stroke="#4fb04a"/><path d="M-70 -30 A100 100 0 0 1 0 -60" stroke="#f2c744"/><path d="M0 -60 A100 100 0 0 1 70 -30" stroke="#f08a2a"/><path d="M70 -30 A100 100 0 0 1 100 40" stroke="#e0302a"/></g>
        <g id="hizIbre"><path d="M-7 40 L0 -80 L7 40Z" fill="#2a1a10"/></g><circle cx="0" cy="40" r="13" fill="#2a1a10"/>
        <text x="0" y="74" text-anchor="middle" ${F} font-size="26" fill="#2a1a10">KONUŞMA HIZI</text></g>
      <g id="puanRozet" opacity="0" transform="translate(830 640)"><rect x="-150" y="-56" width="300" height="112" rx="56" fill="#f2c744" stroke="#2a1a10" stroke-width="6"/>
        <text x="0" y="20" text-anchor="middle" ${F} font-size="54" fill="#fff" stroke="#2a1a10" stroke-width="8" paint-order="stroke">100 PUAN ⭐</text></g>
      <g id="soruIsaret" opacity="0" ${F} font-size="150" fill="#f2c744" stroke="#2a1a10" stroke-width="9" paint-order="stroke"><text x="330" y="620">?</text><text x="720" y="580">?</text><text x="790" y="690" font-size="80">?</text></g>
      <g id="islemDamga" opacity="0" transform="translate(540 820)"><g class="dg" transform="rotate(-10)">
        <rect x="-330" y="-100" width="660" height="200" rx="18" fill="#fff" fill-opacity=".85" stroke="#d42a2a" stroke-width="14"/>
        <text x="0" y="-8" text-anchor="middle" ${F} font-size="76" fill="#d42a2a">İŞLEM</text><text x="0" y="70" text-anchor="middle" ${F} font-size="76" fill="#d42a2a">YAPILAMADI</text></g></g>
      <g id="yavasRozet" opacity="0" transform="translate(860 700)">
        <rect x="-110" y="-56" width="220" height="112" rx="56" fill="#5b8cc4" stroke="#2a1a10" stroke-width="6"/>
        <text x="-20" y="22" text-anchor="middle" ${F} font-size="62" fill="#fff" stroke="#2a1a10" stroke-width="8" paint-order="stroke">0.5x</text>
        <text x="66" y="24" text-anchor="middle" font-size="60">🐌</text></g>`;
  }
  window.cagriKur = (ids, sahne) => {
    const goster = (id, v) => { const e = el(id); if (e) e.style.display = v ? "" : "none"; };
    goster("arkaCagri", SAHNELER.includes(sahne)); goster("onCagri", SAHNELER.includes(sahne));
    const arka = el("arkaCagri"), on = el("onCagri");
    arka.innerHTML = ""; on.innerHTML = "";   // önceki sahneden taşınmış karakter kopyası kalmasın
    if (!SAHNELER.includes(sahne)) return;
    if (sahne === "cagri_bol") {
      arka.innerHTML = `<clipPath id="bolUstKes"><rect x="0" y="0" width="1080" height="954"/></clipPath>
        <clipPath id="bolAltKes"><rect x="0" y="966" width="1080" height="954"/></clipPath>
        <g clip-path="url(#bolUstKes)"><g id="bolUst">${ofisArka()}${bolSaat()}${ofisSandalye()}<g id="bolUstK"></g>${ofisOn()}${ustGag()}</g></g>
        <g clip-path="url(#bolAltKes)"><g id="bolAlt">${salonArka()}${koltukArka()}<g id="bolAltK"></g>${koltukOn()}${altGag()}</g></g>
        <rect x="-10" y="952" width="1100" height="16" fill="#1e1a24"/>${kutuSVG()}`;
      for (const id of UST) if (el(id)) el("bolUstK").appendChild(el(id));
      for (const id of ALT) if (el(id)) el("bolAltK").appendChild(el(id));
      return;
    }
    if (sahne === "cagri_ofis") { arka.innerHTML = ofisArka(); on.innerHTML = ofisOn(); }
    if (sahne === "ev_oda") { arka.innerHTML = odaArka(false) + odaYatak(false); on.innerHTML = ""; }
    if (sahne === "ev_gece") { arka.innerHTML = odaArka(true) + geceBaslik(); on.innerHTML = geceOn(); }
    if (sahne === "ev_dosek") {
      arka.innerHTML = odaArka(true) + `<g transform="translate(560 1318) scale(.62) translate(-540 -1300)">${odaYatak(true)}</g>` +
        `<rect x="-300" y="-300" width="1680" height="2400" fill="#0a0a30" opacity=".18" stroke="none"/>`;
      on.innerHTML = dosekOn();
      arka.insertAdjacentHTML("beforeend", `<g stroke="#2a1a10" stroke-width="6"><rect x="200" y="1590" width="680" height="64" rx="30" fill="#fff"/></g>`);
    }
  };

  // yataktaki kişi: baş yastıkta, gövde yorganın altında; dus: 0..1 kenardan yere düşme (yon -1 sol, 1 sağ)
  function yataktaKoy(id, x, y, S, egim, dus, yon) {
    const r = KARE_REF[id]; if (!r) return;
    let tx = x, ty = y, rot = egim;
    if (dus > 0) {   // kenardan kayar, yere yan yatar (gövde dışa doğru uzanır)
      const u = yum(dus);
      tx = x + yon * (190 * u + 50 * Math.sin(u * Math.PI));
      ty = y + 600 * u * u - 110 * Math.sin(u * Math.PI);
      rot = egim - yon * 80 * u;
    }
    r.bacakKok.forEach(b => b && (b.style.display = dus > 0.3 ? "" : "none"));   // yorganın altındayken bacaklar gizli
    r.g.setAttribute("transform", `translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${S})`);
    r.g.style.opacity = 1;
  }

  window.cagriKare = (a, xi) => {
    const S = a.sahne, e = a.efekt || {}, s = e.t ?? 0, ad = e.ad, R = KARE_REF;
    if (S === "cagri_ofis") {
      const sa = a.t * 0.05;
      el("ofSaatY").setAttribute("transform", `rotate(${(sa * 360 / 12) % 360} 960 120)`);
      el("ofSaatK").setAttribute("transform", `rotate(${(sa * 360) % 360} 960 120)`);
      el("ofBitki").setAttribute("transform", `rotate(${Math.sin(a.t * 0.8) * 2})`);
      el("ofBuhar").setAttribute("transform", `translate(0 ${-(a.t * 20) % 20})`);
      el("ofBuhar").setAttribute("opacity", (0.5 + 0.3 * Math.sin(a.t * 2)).toFixed(2));
      return 0;
    }

    if (S === "cagri_bol") {
      const sa = a.t * 0.05;
      el("ofSaatY").setAttribute("transform", `rotate(${(sa * 360 / 12) % 360} 960 120)`);
      el("ofSaatK").setAttribute("transform", `rotate(${(sa * 360) % 360} 960 120)`);
      el("ofBitki").setAttribute("transform", `rotate(${Math.sin(a.t * 0.8) * 2})`);
      el("ofBuhar").setAttribute("transform", `translate(0 ${-(a.t * 20) % 20})`);
      // yakın plan isteği: konuşanın paneli kendi içinde hafifçe yaklaşır
      const z = Math.max(1, Math.min(1.25, 1 + (a.kamera.zoom - 1) * 0.5));
      const altId = ALT.find(id => R[id]), ustId = UST.find(id => R[id]);
      const ak = altId && a.k[altId], konusan = ak && (ak.agiz !== "X" || ak.m > 0.05) ? "H" : "O";
      const zU = konusan === "O" ? z : 1, zA = konusan === "H" ? z : 1;
      el("bolUst").setAttribute("transform", `translate(540 520) scale(${(0.8 * zU).toFixed(4)}) translate(-540 -880)`);
      el("bolAlt").setAttribute("transform", `translate(500 ${960 + 250}) scale(${zA.toFixed(4)}) translate(-500 -250)`);
      if (ustId) {   // operatör masada oturur: bacaklar masanın altında
        R[ustId].g.setAttribute("transform", "translate(540 880) scale(.74)");
        R[ustId].bacakKok.forEach(b => b && (b.style.display = "none"));
      }
      // duvar saati: saniye ibresi tık tık ilerler
      el("bolSaatS").setAttribute("transform", `rotate(${(Math.floor(a.t) * 6 + 120) % 360})`);
      el("bolSaatK").setAttribute("transform", `rotate(${(a.t * 0.1 + 48) % 360})`);
      el("bolSaatY").setAttribute("transform", `rotate(${(a.t / 120 + 305) % 360})`);
      // müşteri kızınca operatörün ekranında üzgün surat belirir
      const kiz = ak && ak.ifade === "kizgin" ? 1 : 0;
      el("ofEkranUzgun").setAttribute("opacity", kiz); el("ofEkranNormal").setAttribute("opacity", kiz ? 0 : 0.85);
      el("ofUzgunYuz").setAttribute("transform", `translate(0 ${(Math.sin(a.t * 3) * 3).toFixed(1)})`);
      if (altId === "biyikli") {
        // bağdaş kurmuş oturur: dizler iki yana açık, baldırlar önde çapraz; dizler hafifçe sallanır
        const r = R[altId], sal = Math.sin(a.t * 2.4) * 4;
        r.g.setAttribute("transform", `translate(520 226) rotate(${(Math.sin(a.t * 1.2) * 1.5).toFixed(2)}) scale(.52)`);
        const nf = r.g.querySelector(".nefes");
        r.bacakKok.forEach(b => { b.style.display = ""; if (b.parentNode === nf && nf.lastElementChild !== r.bacakKok[1]) nf.appendChild(b); });
        if (nf.lastElementChild !== r.bacakKok[1]) nf.appendChild(r.bacakKok[1]);
        r.bacakKok[0].setAttribute("transform", "translate(-80 730)"); r.bacakKok[1].setAttribute("transform", "translate(80 730)");
        r.bacakSol.uyluk.setAttribute("transform", `rotate(${(66 + sal).toFixed(1)}) scale(1 .75)`);
        r.bacakSol.diz.setAttribute("transform", `translate(0 230) scale(1 ${1 / 0.75}) rotate(${(-164 - sal).toFixed(1)})`);
        r.bacakSag.uyluk.setAttribute("transform", `rotate(${(-66 - sal).toFixed(1)}) scale(1 .75)`);
        r.bacakSag.diz.setAttribute("transform", `translate(0 230) scale(1 ${1 / 0.75}) rotate(${(156 + sal).toFixed(1)})`);
      } else if (altId === "mehmet") {
        // önce sağ kolçağın üstünde oturur; "kimliğe bakıp söyleyeyim" deyince kalkıp sağdan çıkar,
        // kimlikle geri gelir ve koltuğa normal oturur
        const r = R[altId], t = a.t, sal = Math.sin(t * 3) * 10;
        const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u), Lr = (p, q, u) => p + (q - p) * u;
        const T1 = 36.6, T2 = 37.2, T3 = 39.6, T4 = 43.4, T5 = 45.4, T6 = 46.0, AY = 145;
        const bac = (k0, k1, u0, d0, u1, d1, sy = 1) => {
          r.bacakKok[0].setAttribute("transform", `translate(${k0} 760)`); r.bacakKok[1].setAttribute("transform", `translate(${k1} 760)`);
          r.bacakSol.uyluk.setAttribute("transform", `rotate(${u0.toFixed(1)}) scale(1 ${sy.toFixed(3)})`);
          r.bacakSol.diz.setAttribute("transform", `translate(0 230) scale(1 ${(1 / sy).toFixed(3)}) rotate(${d0.toFixed(1)})`);
          r.bacakSag.uyluk.setAttribute("transform", `rotate(${u1.toFixed(1)}) scale(1 ${sy.toFixed(3)})`);
          r.bacakSag.diz.setAttribute("transform", `translate(0 230) scale(1 ${(1 / sy).toFixed(3)}) rotate(${d1.toFixed(1)})`);
        };
        const yuru = (x, faz) => {   // ayakta yürüyüş: bacaklar salınır, hafif zıplar
          const zip = -Math.abs(Math.sin(faz)) * 14;
          r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${(AY + zip).toFixed(1)}) rotate(${(Math.sin(faz) * 2).toFixed(2)}) scale(.52)`);
          const a1 = Math.sin(faz) * 32;
          bac(-60, 60, a1, -Math.max(0, -Math.sin(faz)) * 50, -a1, -Math.max(0, Math.sin(faz)) * 50);
        };
        r.bacakKok.forEach(b => b && (b.style.display = ""));
        r.g.style.opacity = 1;
        if (t < T1) {   // kolçakta: uyluklar öne (kısalır), baldırlar kolçağın önünden sarkar, ayaklar sallanır
          r.g.setAttribute("transform", `translate(800 ${AY - 12}) rotate(${(-4 + Math.sin(t * 1.3) * 1.5).toFixed(2)}) scale(.52)`);
          bac(-56, 40, 62, -58 + sal * 0.6, 50, -50 - sal * 0.6);
        } else if (t < T2) {   // kolçaktan atlar
          const u = yum((t - T1) / (T2 - T1));
          r.g.setAttribute("transform", `translate(${Lr(800, 900, u).toFixed(1)} ${(Lr(AY - 12, AY, u) - Math.sin(u * Math.PI) * 50).toFixed(1)}) rotate(${Lr(-4, 0, u).toFixed(2)}) scale(.52)`);
          bac(Lr(-56, -60, u), Lr(40, 60, u), Lr(62, 0, u), Lr(-58, 0, u), Lr(50, 0, u), Lr(-50, 0, u));
        } else if (t < T3) {   // sağdan çıkar
          yuru(Lr(900, 1260, (t - T2) / (T3 - T2)), (t - T2) * 9);
        } else if (t < T4) {   // sahne dışında (kimliği arıyor)
          r.g.style.opacity = 0;
        } else if (t < T5) {   // kimlikle geri gelir
          yuru(Lr(1260, 880, (t - T4) / (T5 - T4)), (t - T4) * 9);
        } else {   // zıplayıp koltuğa normal oturur
          const u = yum((t - T5) / (T6 - T5));
          r.g.setAttribute("transform", `translate(${Lr(880, 500, u).toFixed(1)} ${(Lr(AY, 236, u) - Math.sin(u * Math.PI) * 60).toFixed(1)}) rotate(${Lr(0, 1, u).toFixed(2)}) scale(.52)`);
          r.bacakKok[0].setAttribute("transform", `translate(${Lr(-60, -70, u)} ${Lr(760, 720, u)})`); r.bacakKok[1].setAttribute("transform", `translate(${Lr(60, 70, u)} ${Lr(760, 720, u)})`);
          const sy = Lr(1, 0.42, u);
          r.bacakSol.uyluk.setAttribute("transform", `rotate(${Lr(0, 34, u).toFixed(1)}) scale(1 ${sy.toFixed(3)})`);
          r.bacakSol.diz.setAttribute("transform", `translate(0 230) scale(1 ${(1 / sy).toFixed(3)}) rotate(${Lr(0, -34, u).toFixed(1)})`);
          r.bacakSag.uyluk.setAttribute("transform", `rotate(${Lr(0, -34, u).toFixed(1)}) scale(1 ${sy.toFixed(3)})`);
          r.bacakSag.diz.setAttribute("transform", `translate(0 230) scale(1 ${(1 / sy).toFixed(3)}) rotate(${Lr(0, 34, u).toFixed(1)})`);
        }
      } else if (altId) {
        // müşteri: önce koltukta bacak bacak üstüne atmış rahat oturur; "bacak_indir" ile bacağını indirip
        // dik, gergin oturuşa geçer ("kizgin_otur" ve kapanışta bu oturuş sürer)
        const r = R[altId];
        const u = ad === "bacak_indir" ? ar(0.1, 0.55, s) : (ad === "kizgin_otur" || (ad === "kapanis" && altId === "hasan")) ? 1 : 0;
        const L = (p, q) => p + (q - p) * u, sy = L(1, 0.5);   // oturuşta uyluk kameraya doğru: kısalır
        const zip = ad === "bacak_indir" ? Math.sin(ar(0.1, 0.55, s) * Math.PI) * -18 : 0;   // indirirken hafifçe sıçrar
        r.g.setAttribute("transform", `translate(${L(490, 500).toFixed(1)} ${(L(252, 262) + zip).toFixed(1)}) rotate(${L(-8, 1).toFixed(2)}) scale(.52)`);
        r.bacakKok.forEach(b => b && (b.style.display = ""));
        const sallaA = Math.sin(a.t * 4.2) * 9 * (1 - u);
        const tik = u >= 1 ? Math.max(0, Math.sin(a.t * 9)) * 7 : 0;   // gergin oturuşta ayak sinirli sinirli yere vurur
        r.bacakKok[0].setAttribute("transform", `translate(${L(120, -70).toFixed(1)} ${L(700, 720).toFixed(1)})`);
        r.bacakSol.uyluk.setAttribute("transform", `rotate(${L(-80, 48).toFixed(1)}) scale(1 ${sy.toFixed(3)})`);
        r.bacakSol.diz.setAttribute("transform", `translate(0 230) scale(1 ${(1 / sy).toFixed(3)}) rotate(${L(78, -48).toFixed(1)})`);
        r.bacakKok[1].setAttribute("transform", `translate(${L(150, 70).toFixed(1)} ${L(660, 720).toFixed(1)})`);
        r.bacakSag.uyluk.setAttribute("transform", `rotate(${L(-96, -48).toFixed(1)}) scale(1 ${sy.toFixed(3)})`);
        r.bacakSag.diz.setAttribute("transform", `translate(0 230) scale(1 ${(1 / sy).toFixed(3)}) rotate(${(L(62, 48) + sallaA - tik).toFixed(1)})`);
      }
      // çağrı 3 şakaları
      if (el("piti1")) {
        [["piti1", 0.05], ["piti2", 0.32], ["piti3", 0.6]].forEach(([id, t0]) => {
          const g = el(id), u = ad === "piti" ? (s - t0) / 0.18 : -1;
          g.setAttribute("opacity", u > 0 ? 1 : 0);
          g.querySelector(".pk").setAttribute("transform", `scale(${u > 0 ? (1.35 * Math.min(1, u) * (1 + 0.15 * Math.sin(Math.min(1, u) * Math.PI))).toFixed(3) : 0})`);
        });
        const hiz = ad === "silah";
        el("hizGosterge").setAttribute("opacity", hiz ? Math.min(1, s / 0.2).toFixed(2) : 0);
        el("hizIbre").setAttribute("transform", `rotate(${(-80 + 165 * ar(0.1, 0.7, s) + (s > 0.7 ? Math.sin(a.t * 40) * 5 : 0)).toFixed(1)} 0 40)`);
        // kumbara bölümü
        el("kumbara").style.display = altId === "mehmet" ? "" : "none";
        // Belgin bölümü
        const BG = ustId === "belgin", rp = a.replik || 0, gor = (id, v) => { const e2 = el(id); if (e2) e2.style.display = v ? "" : "none"; };
        ["bgSayac", "bgKutu"].forEach(id => gor(id, BG)); ["bgHarita", "bgKesik", "bgHaa"].forEach(id => gor(id, altId === "ahmet"));
        if (BG) {
          const pop = (u) => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * 0.35 - (1 - u) * 0.6;
          // küfürsüz çağrı sayacı: son sözde sıfırlanır
          const sif = rp >= 16, no = el("bgSayacNo");
          if (!sif) { no.textContent = "247"; no.setAttribute("fill", "#4ad46a"); el("bgSayacGun").setAttribute("fill", "#4ad46a"); }
          else {
            const ilk = rp === 16 && s < 0.45;
            no.textContent = ilk ? String(100 + Math.floor((a.t * 37) % 900)).slice(0, 3) : "000";
            const kirmizi = ilk || Math.sin(a.t * 10) > -0.3 ? "#ff4a3a" : "#6a1a14";
            no.setAttribute("fill", kirmizi); el("bgSayacGun").setAttribute("fill", kirmizi);
          }
          el("bgSayac").setAttribute("transform", `translate(320 430) rotate(${sif && rp === 16 && s < 0.6 ? (Math.sin(a.t * 40) * 4).toFixed(1) : 0})`);
          // son 3 harf kutuları
          const ko = rp === 1 ? ar(2.5, 2.9, s) : rp >= 2 ? 1 : 0;
          const dolu = rp === 11 || rp >= 12;
          el("bgKutu").setAttribute("opacity", ko.toFixed(3));
          el("bgKutu").setAttribute("transform", `translate(838 690) scale(${(0.7 * (rp === 11 ? 1.1 : 1) * (0.7 + 0.3 * ko)).toFixed(3)})`);
          [1.2, 1.84, 2.48].forEach((t0, i) => {
            const u = rp > 11 ? 1 : rp === 11 ? Math.min(1, Math.max(0, (s - t0) / 0.3)) : 0;
            const h = el("bgH" + i); h.setAttribute("opacity", u > 0 ? 1 : 0);
            h.setAttribute("transform", `translate(${[-140, 0, 140][i]} 52) scale(${pop(u).toFixed(3)})`);
            h.querySelector(".ht").setAttribute("fill", i && rp >= 16 ? "#e8463a" : "#2a1a10");
          });
          const on = rp >= 17 ? ar(0.15, 0.4, rp === 17 ? s : 9) : 0;
          el("bgOnay").setAttribute("opacity", on.toFixed(3));
          el("bgOnay").setAttribute("transform", `scale(${(1.6 - 0.6 * on).toFixed(3)}) rotate(-8)`);
        }
        if (altId === "ahmet") {
          // guguklu saat: sarkaç sallanır, her şehirde kuş fırlar
          el("bgSarkac").setAttribute("transform", `rotate(${(Math.sin(a.t * 3.2) * 14).toFixed(1)} 0 200)`);
          el("bgYelkovan").setAttribute("transform", `rotate(${((a.t * 6) % 360).toFixed(1)} 0 138)`);
          let gk = 0, kn = -1;
          if (rp === 11) [1.2, 1.84, 2.48].forEach((t0, i) => { const d = s - t0; if (d >= 0 && d < 0.6) { gk = Math.sin(Math.min(1, d / 0.6) * Math.PI); kn = i; } });
          if (rp === 14 && s < 1.2) { gk = Math.sin(Math.min(1, s / 1.2) * Math.PI); kn = 9; }
          const acik = gk > 0.02;
          el("bgKus").setAttribute("opacity", acik ? 1 : 0);
          el("bgKus").querySelector(".ku").setAttribute("transform", `translate(${(-gk * 70).toFixed(1)} ${(gk * 20).toFixed(1)}) scale(${(-(0.5 + gk * 1.4)).toFixed(3)} ${(0.5 + gk * 1.4).toFixed(3)})`);
          el("bgGuguk").setAttribute("opacity", gk > 0.5 ? 1 : 0);
          el("bgGuguk").textContent = kn === 9 ? "GUGUK?!" : "GUGUK!";
          ["bgKapakSol", "bgKapakSag"].forEach(id => gor(id, acik)); ["bgKapakKapali", "bgKapakCizgi"].forEach(id => gor(id, !acik));
          // KESİK / makas
          const kes = [2, 4, 7, 8].includes(rp), ku = kes ? Math.min(1, s / 0.25) : 0;
          el("bgKesik").setAttribute("opacity", ku.toFixed(3));
          el("bgKesik").setAttribute("transform", `translate(760 360) scale(${(0.6 + 0.4 * ku + (kes && s < 0.4 ? Math.sin(s / 0.4 * Math.PI) * 0.15 : 0)).toFixed(3)})`);
          const mk = rp === 8 ? s : -1, kesildi = mk > 0.9;
          el("bgMakas").setAttribute("opacity", mk > 0.2 && mk < 1.4 ? 1 : 0);
          el("bgMakas").setAttribute("transform", `translate(${(-40 + Math.min(1, Math.max(0, (mk - 0.2) / 0.7)) * 40).toFixed(1)} -10) rotate(${(Math.sin(a.t * 30) * 12).toFixed(1)})`);
          const dus = kesildi ? (mk - 0.9) : 0;
          el("bgKE").setAttribute("transform", `translate(${(-dus * 120).toFixed(1)} ${(dus * dus * 900).toFixed(1)}) rotate(${(-dus * 90).toFixed(1)})`);
          el("bgKE").setAttribute("opacity", dus > 1 ? 0 : 1);
          el("bgSIKt").textContent = kesildi ? "S✱✱" : "SİK";
          el("bgSIK").setAttribute("transform", `translate(${(-ar(1.2, 1.6, mk) * 80).toFixed(1)} 0)`);
          // HAAA?
          const hu = rp === 14 ? Math.min(1, s / 0.2) : 0;
          el("bgHaa").setAttribute("opacity", hu.toFixed(3));
          el("bgHaa").setAttribute("transform", `translate(760 330) scale(${(0.7 + 0.3 * hu + Math.sin(a.t * 9) * 0.04 * hu).toFixed(3)})`);
        }
        const kb = ad === "kumbara";
        el("kumbara").querySelector(".kb").setAttribute("transform", kb ? `rotate(${(Math.sin(a.t * 18) * 8 * (s < 1.2 ? 1 : 0.3)).toFixed(1)})` : "");
        el("kumbaraSoru").setAttribute("opacity", kb ? Math.min(1, s / 0.25).toFixed(2) : 0);
        const kim = ad === "kimlik" || ad === "mis";
        el("kimlik").setAttribute("opacity", kim ? Math.min(1, s / 0.2).toFixed(2) : 0);
        el("kimlik").querySelector(".kk").setAttribute("transform", `rotate(-6) scale(${kim ? (0.6 + 0.4 * ar(0, 0.25, s)).toFixed(3) : 1})`);
        el("kimlikMis").setAttribute("opacity", ad === "mis" ? 1 : 0); el("kimlikTarih").setAttribute("opacity", ad === "mis" ? 0 : 1);
        el("puanRozet").setAttribute("opacity", ad === "puan" ? Math.min(1, s / 0.25).toFixed(2) : 0);
        el("puanRozet").setAttribute("transform", `translate(830 ${(640 + Math.sin(a.t * 2) * 8).toFixed(1)}) scale(${ad === "puan" ? (1.5 * (0.7 + 0.3 * ar(0, 0.25, s))).toFixed(3) : 1})`);
        el("soruIsaret").setAttribute("opacity", ad === "karabuyuk" ? Math.min(1, s / 0.2).toFixed(2) : 0);
        el("soruIsaret").setAttribute("transform", `translate(0 ${(Math.sin(a.t * 6) * 8).toFixed(1)})`);
        const dg = ad === "islem" ? ar(0.15, 0.35, s) : 0;
        el("islemDamga").setAttribute("opacity", dg > 0 ? 1 : 0);
        el("islemDamga").querySelector(".dg").setAttribute("transform", `rotate(-10) scale(${(2.2 - 1.2 * dg).toFixed(3)})`);
        const yv = ad === "yavas";
        el("yavasRozet").setAttribute("opacity", yv ? Math.min(1, s / 0.3).toFixed(2) : 0);
        el("yavasRozet").setAttribute("transform", `translate(830 ${(640 + Math.sin(a.t * 1.5) * 8).toFixed(1)}) scale(1.7)`);
      }
      return 0;
    }
    if (S === "ev_gece") {
      // yatak çökmesi: orta kısım yere doğru iner
      const cok = ad === "yatak_cok" ? ar(0.35, 1.6, s) : ad === "dandik" ? 1 : 0;
      const gicir = ad === "yatak_cok" && s > 0.3 && s < 1.7 || ad === "kimilda" || ad === "duruyor" || (ad === "sarsil_dus" && s < 1.7);
      let sallan = 0;
      if (ad === "kimilda") sallan = Math.sin(a.t * 7) * 5;
      if (ad === "duruyor") sallan = Math.sin(a.t * 3.2) * 9;
      if (ad === "sarsil_dus") sallan = Math.sin(a.t * 26) * 7 * (s < 1.68 ? 1 : 0);
      const sag = cok * 230;
      const ust = (x0, x1, y, cy) => `M${x0} ${y} Q540 ${cy} ${x1} ${y}`;
      el("geceYorgan").setAttribute("d", `${ust(150, 930, 1180, 1150 + sag * 1.6)} L960 1460 Q540 ${1500 + sag * 0.4} 120 1460Z`);
      el("geceAyakucu").setAttribute("d", `M100 1420 Q540 ${1390 + sag} 980 1420 L980 1640 Q540 ${1640 + sag * 0.3} 100 1640Z`);
      el("geceBacakS").setAttribute("y", 1640); el("geceBacakG").setAttribute("y", 1640);
      el("geceBacak").setAttribute("transform", `translate(0 ${-cok * 60}) scale(1 ${1 - cok * 0.6})`);
      el("geceGicirti").setAttribute("opacity", gicir ? (0.6 + 0.4 * Math.abs(Math.sin(a.t * 9))).toFixed(2) : 0);
      const yatakG = el("onCagri").firstElementChild;
      yatakG.setAttribute("transform", `rotate(${sallan.toFixed(2)} 540 1640)`);
      // kişiler: Hüseyin solda, hanım sağda
      let dH = 0, dK = 0;
      if (ad === "dus_iki") { dK = ar(0.35, 1.0, s); dH = ar(1.45, 2.1, s); }
      if (ad === "dus_sirayla") { dK = ar(0.45, 1.05, s); dH = ar(1.65, 2.25, s); }
      if (ad === "sarsil_dus") { dK = dH = ar(1.55, 2.1, s); }
      const kayH = ad === "duruyor" ? Math.sin(a.t * 3.2) * 30 : ad === "kimilda" ? Math.sin(a.t * 7) * 10 : 0;
      yataktaKoy("huseyin", 380 + kayH + cok * 70, 1065 + sag * 0.9 + (ad === "sarsil_dus" ? Math.abs(Math.sin(a.t * 26)) * -14 : 0), 0.5, sallan + cok * 14, dH, -1);
      yataktaKoy("karisi", 700 - kayH - cok * 70, 1075 + sag * 0.9 + (ad === "sarsil_dus" ? Math.abs(Math.sin(a.t * 26 + 1)) * -14 : 0), 0.5, sallan - cok * 14, dK, 1);
      // düşenler yorganın arkasından değil önünden görünür: düşerken karakter katmanını öne al
      const kat = el("karakterler");
      const onK = el("onCagri");
      if ((dH > 0.25 || dK > 0.25) && onK.nextSibling !== null) {
        // düşmeye başlayan kişiyi yorganın önüne taşı (kopya üretmeden): karakter katmanını on katmanın arkasına koy
        el("geceDusus") || onK.insertAdjacentHTML("beforeend", `<g id="geceDusus"></g>`);
      }
      const dg = el("geceDusus");
      if (dg) [["huseyin", dH], ["karisi", dK]].forEach(([id, d]) => {
        const g = document.getElementById(id); if (!g) return;
        if (d > 0.25 && g.parentNode !== dg) dg.appendChild(g);
        if (d <= 0.25 && g.parentNode === dg) kat.appendChild(g);
      });
      // düşüşte toz
      const toz = el("geceToz");
      if (toz.children.length !== 16) toz.innerHTML = Array.from({ length: 16 }, () => `<ellipse rx="30" ry="16"/>`).join("");
      const vurus = [];
      if (ad === "dus_iki") vurus.push([1.0, 1], [2.1, -1]);
      if (ad === "dus_sirayla") vurus.push([1.05, 1], [2.25, -1]);
      if (ad === "sarsil_dus") vurus.push([2.1, 1], [2.1, -1]);
      let tg = 0;
      [...toz.children].forEach((c, j) => {
        const v = vurus[j % Math.max(1, vurus.length)];
        if (!v || s < v[0]) { c.setAttribute("opacity", 0); return; }
        const u = Math.min(1, (s - v[0]) / 0.8), k = j / 16;
        c.setAttribute("opacity", ((1 - u) * 0.8).toFixed(2));
        c.setAttribute("cx", (540 + v[1] * 560 + (k - 0.5) * 300 * u).toFixed(1));
        c.setAttribute("cy", (1720 - u * 60 * rnd(j)).toFixed(1));
        if (s - v[0] < 0.25) tg = Math.max(tg, 14 * (1 - (s - v[0]) / 0.25));
      });
      toz.setAttribute("opacity", 1);
      return tg;
    }
    if (S === "ev_dosek") {
      const nefes = Math.sin(a.t * 1.2) * 4;
      yataktaKoy("huseyin", 390, 1560 + nefes, 0.42, -4, 0, -1);
      yataktaKoy("karisi", 690, 1566 - nefes, 0.42, 4, 0, 1);
      return 0;
    }
    if (S === "ev_oda") {
      // servisçi: "yalandan" yatağa bir göz atar, eğilip hemen doğrulur
      if (ad === "yalandan" && R.servisci) {
        const e2 = Math.sin(ar(0.1, 0.7, s) * Math.PI) * (s < 0.8 ? 1 : 0);
        R.servisci.g.setAttribute("transform", R.servisci.g.getAttribute("transform") + ` rotate(${(-e2 * 12).toFixed(1)} 0 1200)`);
      }
      return 0;
    }
    return 0;
  };
})();
