// "Yeni yıl bizi kutlasın": yılbaşı gecesi, karlı kıraathane önünde sokak röportajı.
// Tek sahne (yy_kahve): gece mavisi gökyüzü, yağan kar, sıcak ışıklı kıraathane camları, renkli ampul dizisi,
// duvar takvimi (2026 ARALIK 31), karlı parke kaldırım. Kâğıt dokusu 035'ten (GL_ORTAK).
// Ara katmanlar: çatlayan takvim + fırlayan yapraklar (rp3), kahkaha balonları (rp4),
// "2027" bebek yıl gelir ve dedeye "2026 GAZİSİ" madalyası takar (rp5).
// Replik numaraları bolumler/037-yeniyil senaryosuna göredir. sahne.html: yeniyilKur / yeniyilKare
(function () {
  const G = window.GL_ORTAK;
  const { yum, ar, L2, koy, kolKoy, goster, kamera, don, pp, rnd, C, CI, F } = G;
  const el = id => document.getElementById(id);
  const SAHNELER = ["yy_kahve"];
  const DX = 360, MX = 740, AYAK = 1560, OLC = 0.5;     // dede / muhabir konumu, ayak hizası, ölçek

  const pencere = (x, y, w, h) => `<g>
      <rect ${C} x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#yyCam)"/>
      <g opacity=".55">${Array.from({ length: 3 }, (_, r) => `<rect x="${x + 14}" y="${y + 60 + r * 70}" width="${w - 28}" height="8" fill="#8a4a1a"/>` +
        Array.from({ length: Math.floor((w - 40) / 26) }, (_, i) => `<path d="M${x + 24 + i * 26} ${y + 58 + r * 70} l-6 -30 l16 0 l-6 30Z" fill="#fff4d8" opacity=".7"/>`).join("")).join("")}</g>
      <g opacity=".5" fill="#6a3010"><circle cx="${x + w * 0.3}" cy="${y + h - 40}" r="34"/><rect x="${x + w * 0.3 - 40}" y="${y + h - 14}" width="80" height="20"/><circle cx="${x + w * 0.72}" cy="${y + h - 46}" r="30"/><rect x="${x + w * 0.72 - 36}" y="${y + h - 20}" width="72" height="26"/></g>
      <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" ${CI}/><line x1="${x}" y1="${y + h * 0.42}" x2="${x + w}" y2="${y + h * 0.42}" ${CI}/>
      <path d="M${x + 10} ${y + 10} L${x + 60} ${y + 10} L${x + 10} ${y + 120}Z" fill="#fff" opacity=".25"/>
      <path ${CI} d="M${x - 14} ${y + h} L${x + w + 14} ${y + h} L${x + w + 6} ${y + h + 20} L${x - 6} ${y + h + 20}Z" fill="#e8e4f0"/>
      <path d="M${x - 14} ${y + h} Q${x + w / 2} ${y + h - 22} ${x + w + 14} ${y + h}" fill="#fff" stroke="#c8c4dc" stroke-width="3"/></g>`;

  function takvim(x, y, sc, id = "") {
    return `<g ${id ? `id="${id}"` : ""} transform="translate(${x} ${y}) scale(${sc})">
      <rect ${C} x="-100" y="-130" width="200" height="250" rx="10" fill="#fbf6ea"/>
      <path ${C} d="M-100 -130 L100 -130 L100 -50 L-100 -50Z" fill="#c8302e"/>
      <text x="0" y="-74" text-anchor="middle" ${F} font-size="52" fill="#fff">2026</text>
      <rect x="-64" y="-42" width="128" height="34" rx="6" fill="#c8302e"/><text x="0" y="-16" text-anchor="middle" ${F} font-size="26" fill="#fff">ARALIK</text>
      <text class="gun" x="0" y="96" text-anchor="middle" ${F} font-size="118" fill="#1e1e2a">31</text>
      <g fill="#3a2416">${[-60, -20, 20, 60].map(cx => `<rect x="${cx - 6}" y="-146" width="12" height="32" rx="6"/>`).join("")}</g></g>`;
  }

  function sahne() {
    return `<defs>
        <linearGradient id="yyGok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a3a"/><stop offset="1" stop-color="#34306a"/></linearGradient>
        <linearGradient id="yyCam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd77a"/><stop offset=".6" stop-color="#f2a040"/><stop offset="1" stop-color="#c8641e"/></linearGradient>
        <radialGradient id="yyIsik" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffc870" stop-opacity=".45"/><stop offset="1" stop-color="#ffc870" stop-opacity="0"/></radialGradient>
        <radialGradient id="yyAmpul" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      </defs>
      <g id="yyKam">
        <rect x="-500" y="-600" width="2080" height="900" fill="url(#yyGok)"/>
        ${Array.from({ length: 30 }, (_, i) => `<circle cx="${(-400 + rnd(i) * 1900).toFixed(0)}" cy="${(-560 + rnd(i + 7) * 700).toFixed(0)}" r="${(2 + rnd(i + 3) * 3).toFixed(1)}" fill="#fff" opacity="${(0.4 + rnd(i + 1) * 0.5).toFixed(2)}"/>`).join("")}
        <!-- komşu binalar -->
        <path ${C} d="M-500 60 L-500 -260 L-160 -260 L-160 60Z" fill="#5a4a6a"/><path ${C} d="M1240 60 L1240 -300 L1600 -300 L1600 60Z" fill="#4a5a7a"/>
        <path d="M-500 -260 L-160 -260 L-160 -236 L-500 -236Z M1240 -300 L1600 -300 L1600 -276 L1240 -276Z" fill="#fff"/>
        ${[[-420, -200], [-280, -200], [-420, -80], [-280, -80], [1300, -220], [1440, -220], [1300, -100], [1440, -100]].map(([x, y], i) => `<rect ${CI} x="${x}" y="${y}" width="80" height="90" fill="${i % 3 ? "#ffd77a" : "#3a3a5a"}"/>`).join("")}
        <!-- kıraathane cephesi -->
        <rect ${C} x="-200" y="-120" width="1480" height="1400" fill="#2f6a5e"/>
        <g opacity=".25">${Array.from({ length: 30 }, (_, i) => `<line x1="-200" y1="${-100 + i * 46}" x2="1280" y2="${-100 + i * 46}" stroke="#1e4a40" stroke-width="3"/>`).join("")}</g>
        <path d="M-200 -120 L1280 -120 L1280 -80 L-200 -80Z" fill="#fff" stroke="#3a2416" stroke-width="5"/>
        <!-- tabela -->
        <g transform="translate(540 60)"><rect ${C} x="-420" y="-70" width="840" height="130" rx="10" fill="#a8282a"/><rect x="-404" y="-56" width="808" height="102" rx="6" fill="none" stroke="#f2d8a0" stroke-width="5"/>
          <text x="0" y="28" text-anchor="middle" font-family="DejaVu Serif" font-weight="700" font-size="82" fill="#f6e6c0" letter-spacing="6">KIRAATHANE</text>
          <path d="M-420 -70 Q-300 -96 -180 -70 Q-60 -96 60 -70 Q180 -96 300 -70 Q380 -90 420 -70" fill="#fff" stroke="#c8c4dc" stroke-width="3"/></g>
        <!-- ampul dizisi -->
        <path d="M-200 190 Q60 260 300 200 Q560 270 800 200 Q1040 260 1280 190" stroke="#2a2a2a" stroke-width="4" fill="none"/>
        <g id="yyAmpuller">${Array.from({ length: 22 }, (_, i) => { const x = -180 + i * 68, yy = 190 + Math.sin(((x + 200) % 500) / 500 * Math.PI) * 52 + 10;
          const c = ["#ff5a4a", "#ffd23a", "#4ad86a", "#4ab8ff", "#ff8ad8"][i % 5];
          return `<g class="amp" data-i="${i}" transform="translate(${x} ${yy.toFixed(0)})"><circle class="hale" r="34" fill="${c}" opacity=".35"/><rect x="-6" y="-14" width="12" height="10" fill="#3a3a3a"/><ellipse cx="0" cy="6" rx="11" ry="15" fill="${c}" stroke="#3a2416" stroke-width="3"/><ellipse cx="-3" cy="2" rx="3" ry="5" fill="#fff" opacity=".7"/></g>`; }).join("")}</g>
        <!-- camlar -->
        ${pencere(260, 300, 300, 560)}${pencere(600, 300, 300, 560)}
        <!-- eski televizyon (camın ardında) -->
        <g transform="translate(790 420)" opacity=".9"><rect ${CI} x="-70" y="-50" width="140" height="100" rx="14" fill="#5a4a3a"/><rect x="-54" y="-38" width="96" height="74" rx="10" fill="#8ad8d0"/><path d="M-30 -50 L-50 -80 M20 -50 L40 -84" stroke="#3a2416" stroke-width="4"/></g>
        <!-- kapı -->
        <rect ${C} x="950" y="340" width="230" height="560" fill="#5a3222"/><rect ${CI} x="976" y="370" width="178" height="230" fill="url(#yyCam)"/><circle cx="1150" cy="660" r="10" fill="#e0b440"/>
        <path ${CI} d="M960 380 L1170 380" stroke-width="3" opacity=".4"/>
        ${takvim(120, 480, 0.9, "yyTakvimDuvar")}
        <!-- çelenk -->
        <g transform="translate(1065 300)"><circle r="56" fill="none" stroke="#2e6a2a" stroke-width="26"/>${Array.from({ length: 8 }, (_, i) => `<circle cx="${(Math.cos(i / 8 * 6.28) * 56).toFixed(0)}" cy="${(Math.sin(i / 8 * 6.28) * 56).toFixed(0)}" r="8" fill="#e83a3a"/>`).join("")}<path d="M-20 40 L0 70 L20 40Z" fill="#c8302e"/></g>
        <!-- pencere ışığı dışarı vurur -->
        <ellipse cx="580" cy="1180" rx="640" ry="260" fill="url(#yyIsik)"/>
        <!-- kaldırım -->
        <rect x="-300" y="1240" width="1680" height="40" fill="#e8e4f0" stroke="#3a2416" stroke-width="5"/>
        <rect x="-300" y="1280" width="1680" height="420" fill="#6a6482"/>
        ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 20 }, (_, c) => { const x = -300 + c * 90 + (r % 2) * 45, y = 1290 + r * 68;
          return `<rect x="${x + 4}" y="${y}" width="82" height="60" rx="14" fill="${["#7a7494", "#847ea0", "#726c8c"][(r + c) % 3]}" stroke="#4a4462" stroke-width="3"/>`; }).join("")).join("")}
        <path d="M-300 1280 Q-100 1250 100 1282 Q300 1256 500 1284 Q700 1250 900 1282 Q1100 1258 1380 1280 L1380 1310 L-300 1310Z" fill="#f4f2fa" stroke="#c8c4dc" stroke-width="3"/>
        <rect x="-300" y="1700" width="1680" height="60" fill="#f4f2fa"/><rect x="-300" y="1760" width="1680" height="600" fill="#3a3a5a"/>
        <g fill="#f4f2fa" opacity=".8">${Array.from({ length: 14 }, (_, i) => `<ellipse cx="${(-250 + rnd(i + 30) * 1600).toFixed(0)}" cy="${(1330 + rnd(i + 40) * 340).toFixed(0)}" rx="${(30 + rnd(i) * 40).toFixed(0)}" ry="8"/>`).join("")}</g>
        <!-- tabure ve masacık -->
        <g transform="translate(140 1270)"><rect ${C} x="-70" y="0" width="140" height="22" rx="6" fill="#8a5a32"/><rect ${CI} x="-60" y="22" width="14" height="150" fill="#6a4226"/><rect ${CI} x="46" y="22" width="14" height="150" fill="#6a4226"/>
          <ellipse cx="0" cy="-2" rx="70" ry="8" fill="#fff" opacity=".9"/></g>
        <g id="yyKar"></g>
        <g id="yyKarAna"></g>
        <!-- 2027 bebek yıl -->
        <g id="yyBebek" opacity="0">${bebekYil()}</g>
        <!-- dedenin madalyası -->
        <g id="yyMadalya" opacity="0">${madalya()}</g>
        <g id="yyHaha" opacity="0">${[[250, 700, -12], [470, 640, 8], [800, 700, -6], [980, 640, 10]].map(([x, y, r], i) => `<g class="hh" data-i="${i}" transform="translate(${x} ${y}) rotate(${r})"><text x="0" y="0" text-anchor="middle" ${F} font-size="64" fill="#ffd23a" stroke="#3a2416" stroke-width="9" paint-order="stroke">${i % 2 ? "HA HA!" : "KİH KİH"}</text></g>`).join("")}</g>
      </g>
      <!-- yağan kar (ekran) -->
      <g id="yyKarYagis">${Array.from({ length: 70 }, (_, i) => `<circle class="kt" data-i="${i}" r="${(3 + rnd(i + 90) * 6).toFixed(1)}" fill="#fff" opacity="${(0.5 + rnd(i + 91) * 0.5).toFixed(2)}"/>`).join("")}</g>
      <!-- takvim ara katmanı -->
      <g id="yyPanel" opacity="0">
        <rect x="-10" y="-10" width="1100" height="1940" fill="#2a1a4a"/>
        <g id="yyIsinlar" opacity=".5">${Array.from({ length: 20 }, (_, i) => { const a = i / 20 * Math.PI * 2; return `<path d="M540 900 L${(540 + Math.cos(a) * 1500).toFixed(0)} ${(900 + Math.sin(a) * 1500).toFixed(0)} L${(540 + Math.cos(a + 0.15) * 1500).toFixed(0)} ${(900 + Math.sin(a + 0.15) * 1500).toFixed(0)}Z" fill="#6a4aa8"/>`; }).join("")}</g>
        <g id="yyBuyukTakvim">${takvim(0, 0, 1, "")}
          <g id="yyCatlak" fill="none" stroke="#1e1e2a" stroke-width="5" stroke-linecap="round"><path d="M10 -20 L-6 16 L14 40 L-4 80 L8 118"/><path d="M-6 16 L-40 30 L-60 20"/><path d="M14 40 L46 50 L70 38"/><path d="M-4 80 L-34 98"/></g></g>
        <g id="yyYapraklar">${Array.from({ length: 16 }, (_, i) => `<g class="yp" data-i="${i}"><rect x="-44" y="-52" width="88" height="104" rx="6" fill="#fbf6ea" stroke="#3a2416" stroke-width="4"/><rect x="-44" y="-52" width="88" height="26" fill="#c8302e"/>
          <text x="0" y="38" text-anchor="middle" ${F} font-size="46" fill="#1e1e2a">${[1, 29, 13, 30, 7, 20, 31, 15, 3, 24, 9, 18, 26, 5, 11, 22][i]}</text></g>`).join("")}</g>
        <g id="yyKarPanel"></g>
        <g id="yyDamga" opacity="0" transform="translate(540 400) rotate(-8)"><rect x="-300" y="-64" width="600" height="120" rx="16" fill="none" stroke="#4ad86a" stroke-width="12"/>
          <text x="0" y="22" text-anchor="middle" ${F} font-size="64" fill="#4ad86a">SAĞ ÇIKTI ✔</text></g>
      </g>`;
  }

  function bebekYil() {
    return `<g class="bb"><g class="bbGovde">
      <ellipse cx="0" cy="10" rx="70" ry="14" fill="#1a1a2a" opacity=".3"/>
      <rect ${C} x="-40" y="-90" width="30" height="96" rx="14" fill="#2e4a9a"/><rect ${C} x="10" y="-90" width="30" height="96" rx="14" fill="#2e4a9a"/>
      <ellipse ${C} cx="-26" cy="6" rx="30" ry="14" fill="#f2f2f4"/><ellipse ${C} cx="26" cy="6" rx="30" ry="14" fill="#f2f2f4"/>
      <path ${C} d="M-80 -240 Q-100 -120 -86 -70 L86 -70 Q100 -120 80 -240 Q0 -270 -80 -240Z" fill="#fbf2dc"/>
      <path d="M-80 -240 L-86 -70 M80 -240 L86 -70" stroke="#d8c8a0" stroke-width="10"/>
      <path ${CI} d="M-82 -230 L86 -110 L80 -80 L-86 -200Z" fill="#c8302e"/>
      <text x="0" y="-150" text-anchor="middle" ${F} font-size="38" fill="#fff" transform="rotate(35 0 -150)">2027</text>
      <g class="bbKol"><rect ${C} x="60" y="-236" width="30" height="110" rx="14" fill="#fbf2dc" transform="rotate(-150 75 -230)"/><circle ${C} cx="108" cy="-330" r="20" fill="#f4cfae"/></g>
      <rect ${C} x="-100" y="-236" width="30" height="110" rx="14" fill="#fbf2dc" transform="rotate(20 -85 -230)"/><circle ${C} cx="-118" cy="-130" r="20" fill="#f4cfae"/>
      <circle ${C} cx="0" cy="-330" r="92" fill="#f4cfae"/>
      <path d="M40 -380 Q90 -330 50 -260" stroke="#000" stroke-width="30" opacity=".08" fill="none"/>
      <circle cx="-32" cy="-330" r="12" fill="#1e1410"/><circle cx="32" cy="-330" r="12" fill="#1e1410"/><circle cx="-28" cy="-334" r="4" fill="#fff"/><circle cx="36" cy="-334" r="4" fill="#fff"/>
      <path d="M-30 -290 Q0 -262 30 -290" stroke="#3a2416" stroke-width="6" fill="#c8302e"/>
      <ellipse cx="-58" cy="-300" rx="14" ry="9" fill="#f08a7a" opacity=".5"/><ellipse cx="58" cy="-300" rx="14" ry="9" fill="#f08a7a" opacity=".5"/>
      <path ${C} d="M-96 -380 Q-60 -420 0 -418 Q60 -420 96 -380 L20 -560 Z" fill="#2e4a9a"/>
      <g fill="#ffd23a">${[[-30, -410], [20, -450], [-6, -490], [34, -400]].map(([x, y]) => `<path d="M${x} ${y - 10} L${x + 3} ${y - 3} L${x + 10} ${y} L${x + 3} ${y + 3} L${x} ${y + 10} L${x - 3} ${y + 3} L${x - 10} ${y} L${x - 3} ${y - 3}Z"/>`).join("")}</g>
      <path ${CI} d="M20 -590 L28 -570 L50 -568 L34 -554 L40 -532 L20 -544 L0 -532 L6 -554 L-10 -568 L12 -570Z" fill="#ffd23a"/>
      <path ${C} d="M-100 -380 Q0 -410 100 -380 L100 -360 Q0 -390 -100 -360Z" fill="#f2f2f4"/>
      <g class="bbMadalya" transform="translate(108 -350)">${madalya()}</g></g></g>`;
  }
  function madalya() {
    return `<path ${CI} d="M-22 -70 L-6 -10 L6 -10 L22 -70Z" fill="#e83a3a"/><path d="M-8 -70 L0 -10 L8 -70" fill="#fff"/>
      <circle ${C} cx="0" cy="14" r="30" fill="#f2c744"/><circle cx="0" cy="14" r="20" fill="none" stroke="#c8941a" stroke-width="4"/>
      <text x="0" y="22" text-anchor="middle" ${F} font-size="20" fill="#8a5a10">2026</text><circle cx="-10" cy="4" r="6" fill="#fff" opacity=".6"/>`;
  }

  window.yeniyilKur = (ids, sahne) => {
    const kok = el("arkaYeniyil");
    const v = SAHNELER.includes(sahne);
    kok.style.display = v ? "" : "none";
    kok.innerHTML = "";
    if (!v) return;
    kok.innerHTML = sahne_() + `<g id="yyDoku">${G.doku()}</g>`;
    for (const id of ["dede", "muhabir"]) if (el(id)) el("yyKarAna").appendChild(el(id));
  };
  const sahne_ = sahne;

  const KB = (OLC) => 1230 * OLC;     // ayaktan başa kadar (kalca+uyluk+baldir+30)
  window.yeniyilKare = (a, xi) => {
    const S = a.sahne;
    if (!SAHNELER.includes(S)) return 0;
    const e = a.efekt || {}, s = e.t ?? 0, sure = e.sure || 2, t = a.t, R = KARE_REF, rp = a.replik || 0, u = Math.min(1, s / sure);
    let sars = 0;
    const dd = R.dede, mh = R.muhabir;
    // ampuller yanıp söner, kar yağar
    document.querySelectorAll("#yyAmpuller .amp").forEach(g => { const i = +g.dataset.i, v = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7);
      g.querySelector(".hale").setAttribute("opacity", (0.15 + 0.35 * v).toFixed(2)); });
    document.querySelectorAll("#yyKarYagis .kt").forEach(k => { const i = +k.dataset.i, hz = 60 + rnd(i) * 90;
      const y = ((rnd(i + 5) * 2100 + t * hz) % 2100) - 100, x = (rnd(i + 9) * 1180 - 50) + Math.sin(t * 1.2 + i) * 30;
      k.setAttribute("cx", x.toFixed(1)); k.setAttribute("cy", y.toFixed(1)); });

    const panel = rp === 3;
    // ---- karakterler ----
    if (dd) {
      (panel ? el("yyKarPanel") : el("yyKarAna")).appendChild(dd.g);
      if (panel) { dd.g.style.opacity = s > 0.8 ? 1 : 0; koy(dd, "dede", 540, L2(1900, 1640, ar(0.8, 1.1, s)), 0.5, Math.sin(t * 9) * 2 * ar(0.8, 1.0, s)); don(dd, 0, 0); }
      else {
        dd.g.style.opacity = 1; koy(dd, "dede", DX, AYAK, OLC, 0);
        don(dd, 34, rp === 4 || rp === 5 ? -4 : 0);
        // çay bardağı göğüs hizasında
        kolKoy(dd.kolSol, 8, -62);
        if (dd.esya) dd.esya.setAttribute("transform", "rotate(54)");
        if (rp === 2) { const k2 = ar(0.5, 0.9, s); kolKoy(dd.kolSag, L2(10, 40, k2), L2(10, 130, k2)); }     // işaret parmağı havada
        if (rp === 4) { kolKoy(dd.kolSag, 24, -120); }                                                         // elini göbeğine koyar
        if (rp === 5) { kolKoy(dd.kolSag, 40, 150 + Math.sin(t * 8) * 6); }                                     // gözyaşını siler
      }
    }
    if (mh) {
      mh.g.style.opacity = panel ? 0 : 1;
      koy(mh, "muhabir", MX, AYAK, OLC * 0.96, 0);
      don(mh, -36, 0);
      // dede konuşurken mikrofonu dedeye uzatır
      if (rp === 2 || rp === 4 || rp === 5) { kolKoy(mh.kolSol, 76, 20); if (mh.esya) mh.esya.setAttribute("transform", "rotate(-96)"); }
    }
    el("yyDoku").style.opacity = 1;

    // ---- kamera ----
    let fx = 545, fy = 930, z = 1.0;
    if (rp === 1) { fx = L2(400, 545, ar(0.1, 1.2, s)); z = L2(1.9, 1.0, ar(0.1, 1.2, s)); fy = L2(1060, 930, ar(0.1, 1.2, s)); }
    if (rp === 2) { fx = 400; fy = 1070; z = 1.9 + 0.08 * u; }
    if (rp === 4) { fx = 545; fy = 960; z = 1.05 + 0.04 * u; }
    if (rp === 5) { fx = L2(545, 480, ar(1.6, 2.8, s)); fy = L2(960, 1110, ar(1.6, 2.8, s)); z = L2(1.05, 1.5, ar(1.6, 2.8, s)); }
    kamera("yyKam", fx, fy, z);

    // ---- takvim ara katmanı ----
    el("yyPanel").setAttribute("opacity", (panel ? ar(0, 0.12, s) * (1 - ar(sure - 0.12, sure, s)) : 0).toFixed(3));
    if (panel) {
      const kir = ar(0.25, 0.7, s), pat = ar(0.78, 0.86, s);
      const bt = el("yyBuyukTakvim");
      bt.setAttribute("transform", `translate(${540 + Math.sin(t * 50) * 6 * kir * (1 - pat)} 880) scale(${(3.2 * (1 - pat) + 0.0001).toFixed(3)})`);
      bt.setAttribute("opacity", (1 - pat).toFixed(3));
      el("yyCatlak").setAttribute("stroke-dasharray", `${(kir * 260).toFixed(0)} 400`);
      el("yyIsinlar").setAttribute("transform", `rotate(${(t * 12).toFixed(1)} 540 900)`);
      document.querySelectorAll("#yyYapraklar .yp").forEach(y => { const i = +y.dataset.i, a2 = i / 16 * Math.PI * 2 + 0.3, d = Math.max(0, s - 0.8);
        const r = 60 + d * (700 + rnd(i) * 300), x = 540 + Math.cos(a2) * r, yy = 880 + Math.sin(a2) * r * 0.9 + d * d * 300;
        y.setAttribute("transform", `translate(${x.toFixed(1)} ${yy.toFixed(1)}) rotate(${(d * (200 + i * 40) * (i % 2 ? 1 : -1)).toFixed(0)}) scale(${(0.6 + rnd(i + 2) * 0.6).toFixed(2)})`);
        y.setAttribute("opacity", s > 0.8 ? 1 : 0); });
      goster("yyDamga", ar(1.25, 1.35, s), pp(ar(1.25, 1.55, s)));
      if (s > 0.78 && s < 0.95) sars = 8;
    }
    // ---- kahkaha ----
    const hh = el("yyHaha"), hO = rp === 4 ? ar(0.2, 0.4, s) : rp === 5 ? 1 - ar(0.8, 1.2, s) : 0;
    hh.setAttribute("opacity", hO.toFixed(3));
    hh.querySelectorAll(".hh").forEach(g => { const i = +g.dataset.i; const m = g.getAttribute("transform").replace(/ scale\([^)]*\)/, "");
      g.setAttribute("transform", `${m} scale(${(1 + 0.12 * Math.sin(t * 10 + i * 2)).toFixed(3)})`); });
    // ---- 2027 bebek yıl ve madalya ----
    const bb = el("yyBebek");
    if (rp === 5) {
      const gel = ar(0.6, 2.0, s), bx = L2(1250, 560, gel), takma = ar(2.2, 2.7, s);
      bb.setAttribute("opacity", 1);
      bb.setAttribute("transform", `translate(${bx.toFixed(1)} ${(AYAK + 10 - Math.abs(Math.sin(s * 9)) * 14 * (gel < 1 ? 1 : 0)).toFixed(1)}) scale(0.66)`);
      bb.querySelector(".bbKol").setAttribute("transform", `rotate(${L2(0, -60, takma).toFixed(1)} 75 -230)`);
      bb.querySelector(".bbMadalya").setAttribute("opacity", takma < 1 ? 1 : 0);
      // madalya dedenin göğsüne
      const gx = DX + 70 * OLC, gy = AYAK - KB(OLC) + 420 * OLC;
      const md = el("yyMadalya"); md.setAttribute("opacity", takma >= 1 ? 1 : 0);
      md.setAttribute("transform", `translate(${gx.toFixed(1)} ${gy.toFixed(1)}) scale(${(0.9 * pp(ar(2.7, 3.0, s))).toFixed(3)}) rotate(${(Math.sin(t * 4) * 6).toFixed(1)})`);
    } else { bb.setAttribute("opacity", 0); el("yyMadalya").setAttribute("opacity", rp > 5 ? 1 : 0); }
    return sars;
  };
})();
