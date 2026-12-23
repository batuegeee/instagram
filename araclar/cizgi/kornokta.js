// Stand-up hikâyesi "Cipli abinin kör noktası": sinematik gece sürüşü.
//  kn_yol   — arkadan takip çekimi: gece yolunda bizim eski köşeli araba, cılız farlar (kısa/uzun), arkadan gelen ışıkla önüne düşen gölge
//  kn_on    — önden çekim: ön camdan görünen sürücü, arkadan yaklaşan güçlü farlar ve selektör
//  kn_sehir — şehirde kırmızı ışık: beyaz büyük cip, yanına yanaşma, yan aynada yanan kör nokta ışığı (ayna yakın çekimi)
//  kn_ic    — araç camından yakın plan: sürücü (yeşil araba) ya da cipli abi (beyaz cip, cam iner)
//  kn_ust   — kuşbakışı: cipin kör noktasında kalma oyunu, "adam gidiyor, ben gidiyorum"
// Replik numaraları (a.replik) bölümün senaryosuna göredir: bolumler/033-kornokta.  sahne.html: kornoktaKur / kornoktaKare
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const el = id => document.getElementById(id);
  const rnd = i => { const x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return x - Math.floor(x); };
  const C = 'stroke="#14100c" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  const pp = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * 0.3 - (1 - u) * 0.5;
  const SAHNELER = ["kn_yol", "kn_on", "kn_sehir", "kn_ic", "kn_ust", "kn3d"];
  const YESIL = "#3f8f7c", YESIL_K = "#2c6b5c", YESIL_A = "#6cb8a2";
  const goster = (id, o, sc = 1) => { const e = el(id); if (!e) return; e.setAttribute("opacity", Math.max(0, Math.min(1, o)).toFixed(3));
    const m = e.getAttribute("transform").match(/translate\([^)]*\)/)[0]; e.setAttribute("transform", `${m} scale(${sc.toFixed(3)})`); };
  function yarim(r, x, y, sc, egim = 0) {
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${sc})`);
    r.bacakKok.forEach(b => b && (b.style.display = "none"));
  }
  const kam = (id, sc, dx = 0, dy = 0, rot = 0) => el(id).setAttribute("transform",
    `translate(${(540 + dx).toFixed(1)} ${(960 + dy).toFixed(1)}) rotate(${rot.toFixed(3)}) scale(${sc.toFixed(4)}) translate(-540 -960)`);
  const el_ = (t, f = 1) => [Math.sin(t * 0.7 * f) * 4 + Math.sin(t * 1.9 * f) * 2, Math.cos(t * 0.6 * f) * 3 + Math.sin(t * 2.3 * f) * 1.5];  // omuz kamerası

  // ---------------- ortak parçalar ----------------
  const DEF = `<defs>
    <radialGradient id="knSari"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset=".55" stop-color="#ffd36a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd36a" stop-opacity="0"/></radialGradient>
    <radialGradient id="knBeyaz"><stop offset="0" stop-color="#ffffff" stop-opacity="1"/><stop offset=".35" stop-color="#e6f2ff" stop-opacity=".6"/><stop offset="1" stop-color="#cfe4ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="knKirmizi"><stop offset="0" stop-color="#ff5a4a" stop-opacity=".9"/><stop offset="1" stop-color="#ff2a1a" stop-opacity="0"/></radialGradient>
    <radialGradient id="knTuruncu"><stop offset="0" stop-color="#ffb02a" stop-opacity="1"/><stop offset="1" stop-color="#ff8a00" stop-opacity="0"/></radialGradient>
    <radialGradient id="knYesilI"><stop offset="0" stop-color="#5aff9a" stop-opacity=".9"/><stop offset="1" stop-color="#2aff6a" stop-opacity="0"/></radialGradient>
    <radialGradient id="knBokeh1"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".75"/><stop offset=".7" stop-color="#ffb24a" stop-opacity=".35"/><stop offset="1" stop-color="#ffb24a" stop-opacity="0"/></radialGradient>
    <radialGradient id="knBokeh2"><stop offset="0" stop-color="#ff6a5a" stop-opacity=".7"/><stop offset=".7" stop-color="#ff4a3a" stop-opacity=".3"/><stop offset="1" stop-color="#ff4a3a" stop-opacity="0"/></radialGradient>
    <radialGradient id="knBokeh3"><stop offset="0" stop-color="#8ac8ff" stop-opacity=".6"/><stop offset=".7" stop-color="#6aa8ff" stop-opacity=".25"/><stop offset="1" stop-color="#6aa8ff" stop-opacity="0"/></radialGradient>
    <linearGradient id="knGece" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b16"/><stop offset=".7" stop-color="#16203a"/><stop offset="1" stop-color="#24304e"/></linearGradient>
    <linearGradient id="knAsfalt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14161c"/><stop offset="1" stop-color="#2a2d35"/></linearGradient>
    <linearGradient id="knCam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c2a38"/><stop offset="1" stop-color="#0a1018"/></linearGradient>
    <linearGradient id="knAynaCam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1420"/><stop offset=".55" stop-color="#1e2840"/><stop offset="1" stop-color="#2a2a30"/></linearGradient>
    <linearGradient id="knBeyazGovde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset="1" stop-color="#cfd5dd"/></linearGradient>
    <linearGradient id="knYesilGovde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fa48e"/><stop offset="1" stop-color="#2f7262"/></linearGradient>
    <linearGradient id="knArkaIsik" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#eaf4ff" stop-opacity=".75"/><stop offset=".6" stop-color="#cfe2ff" stop-opacity=".25"/><stop offset="1" stop-color="#cfe2ff" stop-opacity="0"/></linearGradient>
  </defs>`;
  const yildizlar = (n, h) => `<g fill="#fff" stroke="none">${Array.from({ length: n }, (_, i) => `<circle cx="${(rnd(i) * 1080).toFixed(0)}" cy="${(90 + rnd(i + 50) * h).toFixed(0)}" r="${(1.5 + rnd(i + 9) * 2.5).toFixed(1)}" opacity="${(0.3 + rnd(i + 3) * 0.6).toFixed(2)}"/>`).join("")}</g>`;
  const bokeh = (n, y0, y1, seed = 0) => Array.from({ length: n }, (_, i) => { const j = i + seed;
    return `<circle cx="${(rnd(j) * 1180 - 50).toFixed(0)}" cy="${(y0 + rnd(j + 31) * (y1 - y0)).toFixed(0)}" r="${(30 + rnd(j + 7) * 70).toFixed(0)}" fill="url(#knBokeh${1 + (j % 3)})" stroke="none"/>`; }).join("");
  // HUD rozeti
  const rozet = (id, x, y, ikon, metin, renk, gen = 400) => `<g id="${id}" opacity="0" transform="translate(${x} ${y})">
      <rect x="${-gen / 2}" y="-46" width="${gen}" height="92" rx="46" fill="#0b1118" fill-opacity=".88" stroke="${renk}" stroke-width="5"/>
      <g transform="translate(${-gen / 2 + 62} 0)">${ikon}</g><text class="m" x="${38}" y="16" text-anchor="middle" ${F} font-size="44" fill="#fff" stroke="none">${metin}</text></g>`;
  const farIkon = (renk, uzun) => `<g stroke="${renk}" stroke-width="6" fill="none" stroke-linecap="round"><path d="M-4 -24 Q34 -24 34 0 Q34 24 -4 24 Z" fill="${renk}"/>
      ${[-18, -6, 6, 18].map(y => `<line x1="-14" y1="${y}" x2="-40" y2="${y + (uzun ? 0 : 9)}"/>`).join("")}</g>`;
  const bsIkon = (renk, s = 1) => `<g transform="scale(${s})"><g fill="${renk}" stroke="none"><rect x="-40" y="-30" width="44" height="60" rx="12"/><rect x="-32" y="-18" width="28" height="15" rx="4" fill="#000" opacity=".35"/></g>
      <g fill="none" stroke="${renk}" stroke-width="7" stroke-linecap="round"><path d="M14 -22 Q30 0 14 22"/><path d="M30 -34 Q52 0 30 34"/></g></g>`;
  const etiket = (id, x, y, metin, renk, ok) => `<g id="${id}" opacity="0" transform="translate(${x} ${y})">${ok || ""}
      <text x="0" y="0" text-anchor="middle" ${F} font-size="76" fill="${renk}" stroke="#0a0a0a" stroke-width="12" paint-order="stroke">${metin}</text></g>`;

  // ---------------- araçlar ----------------
  // bizim araba: eski, köşeli yeşil sedan — arkadan (yerde, orta alt köken, 560 genişlik)
  const bizimArka = () => `<g ${C}>
      <ellipse cx="0" cy="6" rx="320" ry="30" fill="#000" opacity=".55" stroke="none"/>
      <rect x="-262" y="-66" width="76" height="70" rx="14" fill="#111"/><rect x="186" y="-66" width="76" height="70" rx="14" fill="#111"/>
      <path d="M-206 -204 L-168 -334 Q-160 -348 -140 -348 L140 -348 Q160 -348 168 -334 L206 -204Z" fill="url(#knYesilGovde)"/>
      <path d="M-176 -214 L-146 -322 L146 -322 L176 -214Z" fill="url(#knCam)"/>
      <g fill="#05070a" stroke="none"><circle cx="-70" cy="-262" r="42"/><circle cx="-104" cy="-250" r="24"/><circle cx="-38" cy="-286" r="22"/><circle cx="-88" cy="-292" r="22"/><rect x="-130" y="-238" width="120" height="30" rx="12"/></g>
      <path d="M-120 -310 L-150 -222 M-80 -314 L-110 -222" stroke="#fff" stroke-width="7" opacity=".1"/>
      <rect x="-284" y="-216" width="568" height="166" rx="28" fill="url(#knYesilGovde)"/>
      <path d="M-276 -150 L276 -150" stroke="${YESIL_K}" stroke-width="5"/><path d="M-200 -206 L200 -206" stroke="${YESIL_A}" stroke-width="5" opacity=".7"/>
      <g class="stop"><rect x="-270" y="-200" width="82" height="54" rx="8" fill="#a81e22"/><rect x="188" y="-200" width="82" height="54" rx="8" fill="#a81e22"/>
        <rect x="-262" y="-192" width="30" height="38" rx="5" fill="#ff8a5a" stroke="none" opacity=".7"/><rect x="232" y="-192" width="30" height="38" rx="5" fill="#ff8a5a" stroke="none" opacity=".7"/>
        <ellipse class="gl" cx="-229" cy="-173" rx="120" ry="70" fill="url(#knKirmizi)" stroke="none" opacity=".55"/><ellipse class="gl" cx="229" cy="-173" rx="120" ry="70" fill="url(#knKirmizi)" stroke="none" opacity=".55"/></g>
      <rect x="-84" y="-136" width="168" height="44" rx="6" fill="#f2f2ec" stroke-width="4"/><rect x="-84" y="-136" width="22" height="44" rx="4" fill="#2a4aa8" stroke="none"/>
      <text x="10" y="-104" text-anchor="middle" ${F} font-size="30" fill="#111" stroke="none">06 FK 1985</text>
      <rect x="-298" y="-72" width="596" height="30" rx="12" fill="#c9ced3"/><path d="M-290 -64 L290 -64" stroke="#fff" stroke-width="4" opacity=".6"/>
      <rect x="140" y="-46" width="40" height="18" rx="8" fill="#555"/>
    </g>`;
  // beyaz büyük cip — arkadan (680 genişlik)
  const cipArka = () => `<g ${C}>
      <ellipse cx="0" cy="8" rx="380" ry="34" fill="#000" opacity=".6" stroke="none"/>
      <rect x="-334" y="-96" width="96" height="100" rx="18" fill="#111"/><rect x="238" y="-96" width="96" height="100" rx="18" fill="#111"/>
      <path d="M-306 -330 L-276 -548 Q-266 -568 -236 -568 L236 -568 Q266 -568 276 -548 L306 -330Z" fill="url(#knBeyazGovde)"/>
      <path d="M-262 -352 L-238 -526 L238 -526 L262 -352Z" fill="url(#knCam)"/>
      <path d="M-160 -516 L-200 -362 M-110 -516 L-150 -362" stroke="#fff" stroke-width="9" opacity=".12"/>
      <path d="M-200 -560 L-200 -584 L-110 -584 L-110 -568 M200 -560 L200 -584 L110 -584 L110 -568" fill="none" stroke="#8a9098" stroke-width="8"/>
      <path d="M-150 -540 L150 -540" stroke="#cfd5dd" stroke-width="10"/>
      <rect x="-346" y="-346" width="692" height="276" rx="44" fill="url(#knBeyazGovde)"/>
      <path d="M-330 -250 Q0 -232 330 -250" stroke="#aab2bc" stroke-width="5" fill="none"/>
      <g class="stop"><path d="M-342 -330 L-200 -330 L-200 -292 L-330 -280Z" fill="#a81418"/><path d="M342 -330 L200 -330 L200 -292 L330 -280Z" fill="#a81418"/>
        <rect x="-200" y="-322" width="400" height="12" rx="6" fill="#d8262a" stroke="none"/>
        <path d="M-332 -320 L-214 -320 M332 -320 L214 -320" stroke="#ff9a7a" stroke-width="6" opacity=".9"/>
        <ellipse class="gl" cx="-270" cy="-306" rx="170" ry="80" fill="url(#knKirmizi)" stroke="none" opacity=".6"/><ellipse class="gl" cx="270" cy="-306" rx="170" ry="80" fill="url(#knKirmizi)" stroke="none" opacity=".6"/>
        <ellipse class="gl" cx="0" cy="-316" rx="260" ry="40" fill="url(#knKirmizi)" stroke="none" opacity=".4"/></g>
      <rect x="-100" y="-236" width="200" height="50" rx="7" fill="#f4f4ee" stroke-width="4"/><rect x="-100" y="-236" width="26" height="50" rx="5" fill="#2a4aa8" stroke="none"/>
      <text x="12" y="-198" text-anchor="middle" ${F} font-size="34" fill="#111" stroke="none">34 CİP 034</text>
      <rect x="-356" y="-122" width="712" height="60" rx="20" fill="#3a3f47"/><rect x="-170" y="-96" width="340" height="22" rx="8" fill="#b8bec6" stroke-width="4"/>
      <rect x="-300" y="-110" width="40" height="16" rx="6" fill="#ff5a3a" stroke-width="3"/><rect x="260" y="-110" width="40" height="16" rx="6" fill="#ff5a3a" stroke-width="3"/>
    </g>`;
  // bizim araba önden (620 genişlik); sürücü ön camın arkasında: <g id=...Sof> yuvası
  const bizimOnArka = () => `<g ${C}><path d="M-250 -296 L-196 -506 Q-190 -522 -170 -522 L170 -522 Q190 -522 196 -506 L250 -296Z" fill="#0d151c"/>
      <rect x="-160" y="-500" width="70" height="120" rx="20" fill="#1a2430" stroke="none"/></g>`;
  const bizimOn = () => `<g ${C}>
      <path d="M-250 -296 L-196 -506 Q-190 -522 -170 -522 L170 -522 Q190 -522 196 -506 L250 -296 Z M-226 -306 L-178 -494 L178 -494 L226 -306Z" fill="url(#knYesilGovde)" fill-rule="evenodd"/>
      <path d="M-226 -306 L-178 -494 L178 -494 L226 -306Z" fill="#8ab4c8" opacity=".12" stroke="none"/>
      <path d="M-120 -490 L-200 -312 M-70 -490 L-150 -312 M150 -490 L120 -420" stroke="#fff" stroke-width="10" opacity=".14" fill="none"/>
      <path d="M-262 -300 L-196 -296 M262 -300 L196 -296" stroke-width="8"/>
      <path d="M-264 -380 L-310 -372 L-312 -330 L-266 -334Z M264 -380 L310 -372 L312 -330 L266 -334Z" fill="url(#knYesilGovde)"/>
      <path d="M-300 -296 L300 -296 L310 -236 L-310 -236Z" fill="#4fa48e"/>
      <rect x="-312" y="-240" width="624" height="190" rx="24" fill="url(#knYesilGovde)"/>
      <rect x="-170" y="-210" width="340" height="86" rx="10" fill="#1a1e22"/>${[-190, -166, -142].map(y => `<path d="M-162 ${y} L162 ${y}" stroke="#b8bec6" stroke-width="7"/>`).join("")}
      <g class="far">${[-236, 236].map(x => `<circle cx="${x}" cy="-168" r="46" fill="#d8cf9a"/><circle cx="${x}" cy="-168" r="28" fill="#fff6c8" stroke="none" opacity=".9"/>`).join("")}</g>
      <rect x="-326" y="-86" width="652" height="34" rx="14" fill="#c9ced3"/><path d="M-316 -78 L316 -78" stroke="#fff" stroke-width="4" opacity=".6"/>
      <rect x="-80" y="-120" width="160" height="38" rx="6" fill="#f2f2ec" stroke-width="4"/><text x="0" y="-92" text-anchor="middle" ${F} font-size="26" fill="#111" stroke="none">06 FK 1985</text>
      <rect x="-300" y="-56" width="84" height="60" rx="14" fill="#111"/><rect x="216" y="-56" width="84" height="60" rx="14" fill="#111"/>
    </g>`;
  // kuşbakışı araçlar (yukarı bakar; merkez köken)
  const bizimUst = () => `<g ${C} stroke-width="5">
      <rect x="-112" y="-206" width="224" height="412" rx="40" fill="#000" opacity=".4" stroke="none" transform="translate(10 12)"/>
      ${[[-112, -130], [112, -130], [-112, 120], [112, 120]].map(([x, y]) => `<rect x="${x - 16}" y="${y - 34}" width="32" height="68" rx="10" fill="#111"/>`).join("")}
      <rect x="-104" y="-200" width="208" height="400" rx="36" fill="url(#knYesilGovde)"/>
      <path d="M-84 -96 Q0 -120 84 -96 L74 -40 L-74 -40Z" fill="url(#knCam)"/><rect x="-74" y="-40" width="148" height="140" rx="12" fill="${YESIL}"/>
      <path d="M-74 100 L74 100 L84 150 Q0 168 -84 150Z" fill="url(#knCam)"/>
      <path d="M-118 -70 L-140 -62 L-138 -44 L-110 -50Z M118 -70 L140 -62 L138 -44 L110 -50Z" fill="${YESIL}"/>
      <rect x="-96" y="-200" width="40" height="18" rx="6" fill="#fff6c8"/><rect x="56" y="-200" width="40" height="18" rx="6" fill="#fff6c8"/>
      <rect x="-98" y="184" width="44" height="16" rx="5" fill="#c81e22"/><rect x="54" y="184" width="44" height="16" rx="5" fill="#c81e22"/>
    </g>`;
  const cipUst = () => `<g ${C} stroke-width="5">
      <rect x="-130" y="-246" width="260" height="492" rx="50" fill="#000" opacity=".4" stroke="none" transform="translate(12 14)"/>
      ${[[-128, -150], [128, -150], [-128, 150], [128, 150]].map(([x, y]) => `<rect x="${x - 18}" y="${y - 42}" width="36" height="84" rx="12" fill="#111"/>`).join("")}
      <rect x="-122" y="-240" width="244" height="480" rx="48" fill="url(#knBeyazGovde)"/>
      <path d="M-100 -120 Q0 -146 100 -120 L90 -56 L-90 -56Z" fill="url(#knCam)"/><rect x="-90" y="-56" width="180" height="200" rx="16" fill="#e8ecf0"/>
      <rect x="-62" y="-36" width="124" height="150" rx="12" fill="#1a2230"/>
      <path d="M-96 -40 L-96 130 M96 -40 L96 130" stroke="#8a9098" stroke-width="8"/>
      <path d="M-90 144 L90 144 L100 196 Q0 212 -100 196Z" fill="url(#knCam)"/>
      <g class="ayna"><path d="M-134 -84 L-162 -74 L-160 -50 L-128 -58Z" fill="#f4f6f8"/><circle class="bs" cx="-150" cy="-66" r="8" fill="#5a5a5a" stroke="none"/></g>
      <path d="M134 -84 L162 -74 L160 -50 L128 -58Z" fill="#f4f6f8"/>
      <path d="M-110 -236 L-40 -228 L-40 -216 L-112 -220Z M110 -236 L40 -228 L40 -216 L112 -220Z" fill="#eaf6ff"/>
      <path d="M-116 222 L-44 230 L-44 238 L-114 236Z M116 222 L44 230 L44 238 L114 236Z" fill="#d8262a"/>
    </g>`;

  // ---------------- perspektif yol (arkadan / önden) ----------------
  const HOR = 640, KZ = 4300;
  const py = Z => HOR + KZ / Z, px = (X, Z) => 540 + 470 * X * 5 / Z;
  const dortgen = (X0, X1, Z0, Z1) => `M${px(X0, Z0).toFixed(1)} ${py(Z0).toFixed(1)} L${px(X1, Z0).toFixed(1)} ${py(Z0).toFixed(1)} L${px(X1, Z1).toFixed(1)} ${py(Z1).toFixed(1)} L${px(X0, Z1).toFixed(1)} ${py(Z1).toFixed(1)}Z`;
  const seritler = (X, off, uz = 3, ara = 9, w = 0.07) => { let d = ""; for (let k = 0; k < 14; k++) { const Z0 = 2.2 + ((k * ara - off) % (14 * ara) + 14 * ara) % (14 * ara); if (Z0 > 120) continue; d += dortgen(X - w, X + w, Z0, Z0 + uz); } return d; };
  const direkler = (X, off, ara = 14, h = 9) => { let d = ""; for (let k = 0; k < 10; k++) { const Z = 2.6 + ((k * ara - off) % (10 * ara) + 10 * ara) % (10 * ara); if (Z > 110) continue;
      const x = px(X, Z), y = py(Z), w = 300 / Z, hh = KZ * h / 5.4 / Z / 8; d += `M${(x - w).toFixed(1)} ${y.toFixed(1)} L${(x + w).toFixed(1)} ${y.toFixed(1)} L${(x + w * 0.6).toFixed(1)} ${(y - hh).toFixed(1)} L${(x - w * 0.6).toFixed(1)} ${(y - hh).toFixed(1)}Z `; } return d; };
  const gokyuzu = () => `<rect x="-200" y="-200" width="1480" height="${HOR + 220}" fill="url(#knGece)"/>${yildizlar(60, HOR - 200)}
      <circle cx="830" cy="300" r="46" fill="#f4f0dc" stroke="none" opacity=".9"/><circle cx="830" cy="300" r="120" fill="#f4f0dc" stroke="none" opacity=".07"/>
      <path d="M-200 ${HOR + 4} ${Array.from({ length: 24 }, (_, i) => `Q${-150 + i * 62} ${HOR - 40 - (i % 3) * 26 - rnd(i) * 40} ${-120 + i * 62} ${HOR - 10}`).join(" ")} L1300 ${HOR + 4}Z" fill="#06080e"/>`;

  // =============================== kn_yol: arkadan takip ===============================
  function yol() {
    return `${DEF}<g id="knKam">${gokyuzu()}
      <rect x="-200" y="${HOR}" width="1480" height="1400" fill="#07090c"/>
      <path d="${dortgen(-3.3, 1.5, 1.6, 400)}" fill="url(#knAsfalt)"/>
      <path id="knKenarSol" d="${dortgen(-3.25, -3.17, 1.6, 400)}" fill="#cfd2d6" opacity=".6"/>
      <path d="${dortgen(1.22, 1.3, 1.6, 400)}" fill="#cfd2d6" opacity=".7"/>
      <path id="knSerit" d="" fill="#e8d27a" opacity=".85"/>
      <path id="knDirekSag" d="" fill="#05070a"/><path id="knDirekSol" d="" fill="#05070a"/>
      <g id="knGolge" opacity="0"><path d="M${540 - 250} 1500 L${540 + 250} 1500 L${540 + 120} 700 L${540 - 120} 700Z" fill="#000" opacity=".78" stroke="none"/>
        <path d="M${540 - 170} 1180 L${540 + 170} 1180 L${540 + 100} 760 L${540 - 100} 760Z" fill="#000" opacity=".5" stroke="none"/></g>
      <path id="knArkaIsikYol" d="${dortgen(-3.3, 1.5, 1.6, 60)}" fill="url(#knArkaIsik)" opacity="0"/>
      <g id="knFarKisa" opacity="0"><ellipse cx="540" cy="${py(8.6)}" rx="190" ry="34" fill="url(#knSari)" stroke="none"/></g>
      <g id="knFarUzun" opacity="0"><ellipse cx="540" cy="${py(7.6)}" rx="270" ry="50" fill="url(#knSari)" stroke="none"/><ellipse cx="540" cy="${py(9)}" rx="150" ry="22" fill="url(#knSari)" stroke="none" opacity=".6"/></g>
      <g id="knBizim" transform="translate(540 1500) scale(.9)">${bizimArka()}<g id="knBizimParla" opacity="0"><path d="M-284 -216 L284 -216 L284 -40 L-284 -40Z M-206 -204 L-168 -334 L168 -334 L206 -204Z" fill="#eaf4ff" opacity=".45" stroke="none"/></g></g>
      ${etiket("knEtFar", 540, 980, "FAR", "#ffd36a", `<path d="M0 18 L0 60" stroke="#ffd36a" stroke-width="10" stroke-linecap="round"/><path d="M-16 46 L0 66 L16 46" fill="none" stroke="#ffd36a" stroke-width="10" stroke-linecap="round"/>`)}
      ${etiket("knEtGolge", 540, 830, "GÖLGEM", "#ffffff", "")}
    </g>
    <g id="knFlarlar" opacity="0"><ellipse cx="80" cy="1900" rx="520" ry="300" fill="url(#knBeyaz)" stroke="none"/><ellipse cx="1000" cy="1900" rx="520" ry="300" fill="url(#knBeyaz)" stroke="none"/></g>
    ${rozet("knRozKisa", 540, 210, farIkon("#3ad16a", false), "KISA FAR", "#3ad16a")}
    ${rozet("knRozUzun", 540, 210, farIkon("#3a8aff", true), "UZUN FAR", "#3a8aff")}
    <g id="knMenzil" opacity="0" transform="translate(540 300)"><text class="m" x="0" y="0" text-anchor="middle" ${F} font-size="40" fill="#ffd36a" stroke="#000" stroke-width="7" paint-order="stroke">MENZİL: 50 cm</text></g>`;
  }

  // =============================== kn_on: önden çekim ===============================
  function on() {
    const HOR2 = 600;
    return `${DEF}<g id="knKam">
      <rect x="-200" y="-200" width="1480" height="${HOR2 + 220}" fill="url(#knGece)"/>${yildizlar(50, HOR2 - 200)}
      <path d="M-200 ${HOR2 + 4} ${Array.from({ length: 24 }, (_, i) => `Q${-150 + i * 62} ${HOR2 - 40 - (i % 3) * 26 - rnd(i + 5) * 40} ${-120 + i * 62} ${HOR2 - 10}`).join(" ")} L1300 ${HOR2 + 4}Z" fill="#06080e"/>
      <rect x="-200" y="${HOR2}" width="1480" height="1500" fill="#07090c"/>
      <path d="M520 ${HOR2} L560 ${HOR2} L1500 2000 L-420 2000Z" fill="url(#knAsfalt)"/>
      <path id="knOnSerit" d="" fill="#e8d27a" opacity=".85"/>
      <g id="knArkaFar" transform="translate(540 700)"><ellipse cx="0" cy="40" rx="900" ry="260" fill="url(#knBeyaz)" stroke="none" opacity=".35"/>
        <circle cx="-60" cy="0" r="80" fill="url(#knBeyaz)" stroke="none"/><circle cx="60" cy="0" r="80" fill="url(#knBeyaz)" stroke="none"/>
        <circle cx="-60" cy="0" r="12" fill="#fff" stroke="none"/><circle cx="60" cy="0" r="12" fill="#fff" stroke="none"/>
        <path d="M-90 -6 L-30 -6 M30 -6 L90 -6" stroke="#dff0ff" stroke-width="6" stroke-linecap="round"/></g>
      <g id="knOnAraba" transform="translate(540 1560) scale(1.08)">
        <ellipse cx="0" cy="8" rx="360" ry="34" fill="#000" opacity=".55" stroke="none"/>
        <g class="farIsik"><ellipse cx="-236" cy="-30" rx="160" ry="60" fill="url(#knSari)" stroke="none" opacity=".5"/><ellipse cx="236" cy="-30" rx="160" ry="60" fill="url(#knSari)" stroke="none" opacity=".5"/></g>
        ${bizimOnArka()}<g id="knKarOn"></g>
        <g transform="translate(70 -330)" ${C}><ellipse cx="0" cy="0" rx="92" ry="30" fill="none" stroke="#14100c" stroke-width="18"/></g>
        ${bizimOn()}
        <g id="knOnArkaParla" opacity="0"><path d="M-178 -494 L178 -494 L226 -306 L-226 -306Z" fill="#eaf4ff" opacity=".75" stroke="none"/></g>
      </g>
    </g>
    <rect id="knFlas" x="-50" y="-50" width="1180" height="2020" fill="#f4faff" opacity="0"/>
    <g id="knFlasCizgi" opacity="0"><ellipse cx="540" cy="700" rx="900" ry="22" fill="#fff" stroke="none" opacity=".8"/><ellipse cx="540" cy="700" rx="420" ry="420" fill="url(#knBeyaz)" stroke="none"/></g>
    ${etiket("knSelektor", 540, 380, "SELEKTÖR!", "#eaf6ff", "")}`;
  }

  // =============================== kn_sehir: kırmızı ışık ===============================
  const HOR3 = 820;
  const py3 = Z => HOR3 + 3600 / Z, px3 = (X, Z) => 540 + 470 * X * 5 / Z;
  const dortgen3 = (X0, X1, Z0, Z1) => `M${px3(X0, Z0).toFixed(1)} ${py3(Z0).toFixed(1)} L${px3(X1, Z0).toFixed(1)} ${py3(Z0).toFixed(1)} L${px3(X1, Z1).toFixed(1)} ${py3(Z1).toFixed(1)} L${px3(X0, Z1).toFixed(1)} ${py3(Z1).toFixed(1)}Z`;
  function binalar() {
    const bina = (x, w, h, renk, seed) => { let p = `<rect x="${x}" y="${HOR3 - h}" width="${w}" height="${h + 6}" fill="${renk}"/>`;
      for (let r = 0; r < Math.floor(h / 70); r++) for (let c = 0; c < Math.floor(w / 56); c++) { const q = rnd(seed + r * 13 + c * 7);
        if (q > 0.45) p += `<rect x="${x + 16 + c * 56}" y="${HOR3 - h + 22 + r * 70}" width="30" height="40" rx="3" fill="${q > 0.8 ? "#ffd98a" : q > 0.6 ? "#f6b860" : "#c8d8f0"}" opacity="${(0.55 + q * 0.4).toFixed(2)}" stroke="none"/>`; }
      return p; };
    return `<g stroke="#05070a" stroke-width="4">${bina(-180, 300, 640, "#1a1f2e", 1)}${bina(110, 230, 470, "#222838", 40)}${bina(330, 160, 360, "#1d2232", 80)}
      ${bina(600, 170, 380, "#1f2434", 120)}${bina(760, 240, 560, "#1a1f2e", 160)}${bina(990, 260, 700, "#222838", 200)}</g>`;
  }
  function trafikIsik(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})" ${C}>
      <rect x="-12" y="0" width="24" height="1100" fill="#23272e"/><rect x="-14" y="40" width="-200" height="0"/>
      <rect x="-62" y="-330" width="124" height="340" rx="22" fill="#1a1d22"/>
      <circle cx="0" cy="-262" r="40" fill="#ff3a2a"/><circle cx="0" cy="-262" r="22" fill="#ffd0c8" stroke="none" opacity=".8"/>
      <circle cx="0" cy="-160" r="40" fill="#3a2e10"/><circle class="yesil" cx="0" cy="-58" r="40" fill="#0e2a16"/>
      <circle cx="0" cy="-262" r="170" fill="url(#knKirmizi)" stroke="none" opacity=".75"/><circle class="yesilI" cx="0" cy="-58" r="170" fill="url(#knYesilI)" stroke="none" opacity="0"/></g>`;
  }
  function sehir() {
    return `${DEF}<g id="knKam"><rect x="-200" y="-200" width="1480" height="${HOR3 + 220}" fill="url(#knGece)"/>${yildizlar(30, 300)}
      ${binalar()}
      <rect x="-200" y="${HOR3}" width="1480" height="1400" fill="#0c0e12"/>
      <path d="${dortgen3(-3.4, 3.4, 1.4, 300)}" fill="url(#knAsfalt)"/>
      <path d="${dortgen3(-3.6, -3.4, 1.4, 300)} ${dortgen3(3.4, 3.6, 1.4, 300)}" fill="#3a3e46"/>
      ${[-0.5, 0.5].map(X => Array.from({ length: 8 }, (_, k) => `<path d="${dortgen3(X - 0.04, X + 0.04, 2 + k * 6, 4.5 + k * 6)}" fill="#e8e8e0" opacity=".75"/>`).join("")).join("")}
      ${Array.from({ length: 9 }, (_, k) => `<path d="${dortgen3(-3 + k * 0.7, -2.7 + k * 0.7, 12, 16)}" fill="#e8e8e0" opacity=".55"/>`).join("")}
      <g opacity=".5">${[[-2.8, "#ffd98a"], [-1.6, "#ff6a5a"], [1.2, "#ffd98a"], [2.6, "#8ac8ff"]].map(([X, c], i) => `<path d="${dortgen3(X - 0.2, X + 0.2, 2, 40)}" fill="${c}" opacity=".18"/>`).join("")}</g>
      ${[[-3.7, 22], [3.7, 22], [-3.7, 60], [3.7, 60]].map(([X, Z]) => `<g transform="translate(${px3(X, Z).toFixed(0)} ${py3(Z).toFixed(0)}) scale(${(6 / Z).toFixed(3)})"><rect x="-10" y="-900" width="20" height="900" fill="#1a1d22"/><path d="M0 -900 Q0 -960 ${X > 0 ? -120 : 120} -960" stroke="#1a1d22" stroke-width="20" fill="none"/>
        <circle cx="${X > 0 ? -120 : 120}" cy="-940" r="200" fill="url(#knBokeh1)" stroke="none"/></g>`).join("")}
      ${trafikIsik(960, 640, 1)}
      <g id="knBizimS" transform="translate(-300 1700) scale(.86)">${bizimArka()}</g>
      <g id="knCipS" transform="translate(540 1600) scale(1)">${cipArka()}<g id="knParilti" opacity="0"><path d="M-60 -560 L60 -560 L-80 -80 L-200 -80Z" fill="#fff" opacity=".35" stroke="none"/></g></g>
    </g>
    ${rozet("knRozKor", 540, 210, bsIkon("#ff9a1a", 0.8), "KÖR NOKTA ALGILAYICI", "#ff9a1a", 640)}
    ${ayna()}`;
  }
  // kör nokta aynası yakın çekim (tam ekran kat)
  function ayna() {
    return `<g id="knAyna" opacity="0"><g id="knAynaKam">
      <rect x="-100" y="-100" width="1280" height="2120" fill="#10141c"/>
      ${bokeh(16, 120, 1000, 3)}
      <path d="M-100 1080 Q300 1040 1180 1000 L1180 2100 L-100 2100Z" fill="url(#knBeyazGovde)" stroke="#0a0a0a" stroke-width="6"/>
      <path d="M-100 1220 Q400 1180 1180 1150" stroke="#9aa2ac" stroke-width="6" fill="none"/>
      <path d="M-100 380 L1180 300 L1180 1000 Q300 1040 -100 1080Z" fill="#0b1018" stroke="#0a0a0a" stroke-width="6"/>
      ${bokeh(10, 420, 980, 41)}
      <path d="M760 1000 L1180 900 L1180 1100 L800 1130Z" fill="#20242a" stroke="#0a0a0a" stroke-width="6"/>
      <g transform="translate(520 850) rotate(-4)" stroke="#0a0a0a" stroke-width="7" stroke-linejoin="round">
        <path d="M-420 -250 Q-440 -290 -380 -300 L360 -310 Q440 -300 450 -220 L460 170 Q450 270 340 280 L-330 300 Q-430 300 -440 200Z" fill="url(#knBeyazGovde)"/>
        <path d="M-380 -230 L370 -240 Q410 -236 410 -190 L414 160 Q410 222 350 226 L-320 240 Q-384 240 -390 180Z" fill="url(#knAynaCam)"/>
        <g clip-path="url(#knAynaKes)" stroke="none">
          <path d="M-380 40 L414 20 L414 240 L-380 240Z" fill="#1a1c22"/>
          <path d="M-60 40 L20 40 L300 240 L-420 240Z" fill="#26282e"/><path d="M-12 46 L-2 46 L40 240 L0 240Z" fill="#e8d27a" opacity=".6"/>
          ${bokeh(6, -220, 20, 77)}
          <g id="knAynaBizim" transform="translate(-120 120) scale(.36)">${bizimOn()}<g transform="translate(0 0)"><ellipse cx="-236" cy="-168" rx="70" ry="50" fill="url(#knSari)"/><ellipse cx="236" cy="-168" rx="70" ry="50" fill="url(#knSari)"/></g></g>
        </g>
        <clipPath id="knAynaKes"><path d="M-380 -230 L370 -240 Q410 -236 410 -190 L414 160 Q410 222 350 226 L-320 240 Q-384 240 -390 180Z"/></clipPath>
        <path d="M-300 -200 L-100 -210 L-260 120Z" fill="#fff" opacity=".07" stroke="none"/>
        <g id="knBsi" transform="translate(290 -140)"><circle r="150" fill="url(#knTuruncu)" stroke="none" opacity="0" class="gl"/>
          <g class="ik">${bsIkon("#5a5048", 1.3)}</g><g class="ikY" opacity="0">${bsIkon("#ffa21a", 1.3)}</g></g>
      </g>
    </g>${etiket("knYandi", 540, 1420, "YANDI!", "#ffa21a", "")}</g>`;
  }

  // =============================== kn_ic: araç camından yakın plan ===============================
  function ic() {
    const pencere = "M110 420 Q120 360 200 352 L880 330 Q980 330 990 420 L1000 1170 L90 1190Z";
    return `${DEF}<g id="knKam">
      <rect x="-200" y="-200" width="1480" height="2320" fill="#0c1018"/>
      <g id="knIcArka"><rect x="-200" y="200" width="1480" height="1100" fill="#141a24"/>
        <path d="M200 440 L860 420 L880 860 L190 880Z" fill="#0d121c"/>${bokeh(14, 460, 860, 11)}
        <rect x="520" y="400" width="70" height="560" fill="#1c222c"/>
        <path d="M200 440 L860 420 L880 860 L190 880Z" fill="none" stroke="#2a303a" stroke-width="18"/>
        <path d="M640 760 Q640 640 760 630 Q880 640 880 760 L880 1300 L640 1300Z" fill="#232831"/>
        <rect x="-200" y="200" width="1480" height="140" fill="#1e232c"/></g>
      <g id="knKarIc"></g>
      <g id="knDireksiyon" transform="translate(250 1160) rotate(-18)"><ellipse rx="70" ry="210" fill="none" stroke="#111" stroke-width="34"/><ellipse rx="70" ry="210" fill="none" stroke="#2a2a2a" stroke-width="10"/></g>
      <g id="knCipCam" opacity="0"><path class="cam" d="${pencere}" fill="#1c2c3c" opacity=".62"/><path class="yan" d="M200 380 L360 372 L160 1180 L60 1180Z M420 370 L470 368 L270 1180 L220 1180Z" fill="#fff" opacity=".13"/></g>
      <g id="knKapiYesil">
        <path d="M-200 -200 L1280 -200 L1280 2120 L-200 2120Z ${pencere}" fill="url(#knYesilGovde)" fill-rule="evenodd" stroke="#0a0a0a" stroke-width="8"/>
        <path d="${pencere}" fill="none" stroke="#14181c" stroke-width="34"/>
        <path d="M-200 1290 L1280 1270" stroke="${YESIL_K}" stroke-width="10"/><path d="M-200 1320 L1280 1300" stroke="${YESIL_A}" stroke-width="6" opacity=".6"/>
        <rect x="700" y="1360" width="200" height="40" rx="18" fill="#c9ced3" stroke="#0a0a0a" stroke-width="5"/>
        <path d="M-200 250 L1280 230" stroke="#c9ced3" stroke-width="16"/>
        <path d="M60 1210 L-60 1220 L-80 1330 L40 1330Z" fill="${YESIL}" stroke="#0a0a0a" stroke-width="6"/>
      </g>
      <g id="knKapiBeyaz" opacity="0">
        <path d="M-200 -200 L1280 -200 L1280 2120 L-200 2120Z ${pencere}" fill="url(#knBeyazGovde)" fill-rule="evenodd" stroke="#0a0a0a" stroke-width="8"/>
        <path d="${pencere}" fill="none" stroke="#111" stroke-width="40"/>
        <path d="M-200 1300 Q540 1260 1280 1290" stroke="#aab2bc" stroke-width="8" fill="none"/>
        <rect x="690" y="1380" width="230" height="44" rx="20" fill="#c9ced3" stroke="#0a0a0a" stroke-width="5"/>
        <path d="M-200 250 L1280 230" stroke="#2a2a2e" stroke-width="20"/>
        <g transform="translate(-30 1160)"><path d="M0 0 L-150 20 L-160 170 L40 150Z" fill="url(#knBeyazGovde)" stroke="#0a0a0a" stroke-width="6"/>
          <g id="knIcBs" transform="translate(-70 90) scale(.6)"><circle r="120" fill="url(#knTuruncu)" opacity="0" class="gl"/>${bsIkon("#ffa21a")}</g></g>
      </g>
      <g id="knIsikYansi" opacity=".0"><rect x="-200" y="-200" width="1480" height="2320" fill="#ff3a2a" opacity=".06"/></g>
    </g>
    ${oyunHud()}${ayna()}`;
  }
  function oyunHud() {
    return `<g id="knOyun" opacity="0" transform="translate(540 330)">
      <rect x="-420" y="-110" width="840" height="220" rx="28" fill="#0b0f1e" fill-opacity=".9" stroke="#ffa21a" stroke-width="8"/>
      <rect x="-404" y="-94" width="808" height="188" rx="20" fill="none" stroke="#ffa21a" stroke-width="3" opacity=".5"/>
      <g transform="translate(-320 0)">${bsIkon("#ffa21a", 1.1)}</g>
      <text x="40" y="-14" text-anchor="middle" ${F} font-size="64" fill="#ffd36a" stroke="none">KÖR NOKTA</text>
      <text x="40" y="66" text-anchor="middle" ${F} font-size="64" fill="#fff" stroke="none">OYUNU</text>
      <g class="basla" transform="translate(0 190)"><rect x="-150" y="-44" width="300" height="88" rx="44" fill="#3ad16a" stroke="#0a0a0a" stroke-width="6"/>
        <text x="0" y="18" text-anchor="middle" ${F} font-size="50" fill="#0a2a14" stroke="none">▶ BAŞLA</text></g></g>`;
  }

  // =============================== kn_ust: kuşbakışı oyun ===============================
  function ust() {
    return `${DEF}<g id="knKam">
      <rect x="-200" y="-200" width="1480" height="2320" fill="#22252b"/>
      <rect x="-200" y="-200" width="400" height="2320" fill="#3a3d45"/><rect x="880" y="-200" width="400" height="2320" fill="#3a3d45"/>
      <path d="M200 -200 L200 2120 M880 -200 L880 2120" stroke="#8a8e96" stroke-width="14"/>
      <path d="M232 -200 L232 2120 M848 -200 L848 2120" stroke="#e8e8e0" stroke-width="8" opacity=".75"/>
      <g id="knUstSerit"></g><g id="knUstYan"></g>
      <g id="knKorBolge" opacity="0"><rect x="-110" y="0" width="220" height="430" rx="20" fill="#ff9a1a" opacity=".22" stroke="#ffa21a" stroke-width="5" stroke-dasharray="20 14"/>
        <text x="0" y="62" text-anchor="middle" ${F} font-size="36" fill="#ffd36a" opacity=".95">KÖR NOKTA</text></g>
      <g id="knCipFar"><path d="M-110 0 L110 0 L220 -620 L-220 -620Z" fill="url(#knBeyaz)" opacity=".5" stroke="none"/></g>
      <g id="knBizFar"><path d="M-90 0 L90 0 L110 -90 L-110 -90Z" fill="url(#knSari)" opacity=".6" stroke="none"/></g>
      <g id="knCipU">${cipUst()}</g>
      <g id="knBizU">${bizimUst()}</g>
      <g id="knHizCizgi" opacity="0" stroke="#fff" stroke-width="6" stroke-linecap="round">${Array.from({ length: 14 }, (_, i) => `<line class="hc" x1="${80 + rnd(i) * 920}" y1="0" x2="${80 + rnd(i) * 920}" y2="${90 + rnd(i + 4) * 120}" opacity="${(0.25 + rnd(i + 9) * 0.4).toFixed(2)}"/>`).join("")}</g>
    </g>
    <g id="knUstHud">
      <g transform="translate(240 200)"><rect x="-160" y="-50" width="320" height="100" rx="24" fill="#0b0f1e" fill-opacity=".88" stroke="#ffa21a" stroke-width="5"/>
        <text x="-130" y="-10" ${F} font-size="28" fill="#ffd36a" stroke="none">SKOR</text><text id="knSkor" x="-130" y="36" ${F} font-size="48" fill="#fff" stroke="none">0000</text></g>
      <g id="knIsikRoz" transform="translate(830 200)"><rect x="-170" y="-50" width="340" height="100" rx="24" fill="#0b0f1e" fill-opacity=".88" stroke="#5a5048" stroke-width="5" class="cer"/>
        <g transform="translate(-100 0) scale(.85)" class="ikK">${bsIkon("#5a5048")}</g><g transform="translate(-100 0) scale(.85)" class="ikY" opacity="0">${bsIkon("#ffa21a")}</g>
        <text class="m" x="40" y="16" text-anchor="middle" ${F} font-size="40" fill="#fff" stroke="none">KAPALI</text></g>
      <g id="knArti" opacity="0" transform="translate(240 300)"><text x="0" y="0" text-anchor="middle" ${F} font-size="52" fill="#3ad16a" stroke="#0a0a0a" stroke-width="8" paint-order="stroke">+10</text></g>
      ${etiket("knAdam", 760, 1560, "ADAM GİDİYOR", "#ffffff", "")}${etiket("knBen", 330, 1560, "BEN GİDİYORUM", "#ffd36a", "")}
    </g>`;
  }


  // =============================== kn3d: 3D görsellerle sinematik kurgu ===============================
  // Her replik bir plan (görsel) + kamera hareketi + üst katman efektleri.
  // plan: [görsel, zoom başı, zoom sonu, odak x, odak y, kayma x, kayma y]
  const PLAN = {
    1: ["komedyen", 1.0, 1.07, 540, 820, 0, 0], 2: ["yol_arka", 1.04, 1.14, 540, 1250, 0, -20], 3: ["yol_arka", 1.14, 1.24, 540, 1230, 0, -20],
    4: ["yol_on", 1.02, 1.12, 560, 900, -20, 0], 5: ["yol_on", 1.12, 1.18, 600, 760, 0, 0], 6: ["yol_golge", 1.0, 1.1, 560, 900, 0, 30],
    7: ["komedyen", 1.12, 1.18, 560, 760, 0, 0], 8: ["sehir_cip", 1.0, 1.08, 540, 1000, 0, 0], 9: ["sehir_cip", 1.08, 1.18, 540, 900, 0, 0],
    10: ["sehir_yan", 1.0, 1.1, 620, 900, -30, 0], 11: ["sehir_yan", 1.1, 1.14, 620, 900, -30, 0],
    12: ["surucu_sok", 1.0, 1.08, 640, 760, 0, 0], 13: ["surucu_sok", 1.12, 1.22, 680, 720, 0, 0], 14: ["ayna", 1.08, 1.16, 380, 760, 0, 0],
    15: ["surucu_sinsi", 1.0, 1.1, 640, 760, 0, 0], 16: ["ust", 1.0, 1.08, 600, 900, 0, 40], 17: ["ust", 1.08, 1.16, 600, 860, 0, -30],
    18: ["cipli_kizgin2", 1.0, 1.06, 700, 700, 0, 0], 19: ["cipli_kizgin2", 1.08, 1.2, 740, 640, 0, 0], 20: ["surucu_sinsi", 1.06, 1.24, 660, 700, 0, 0],
    21: ["komedyen", 1.06, 1.12, 540, 800, 0, 0], 22: ["komedyen", 1.06, 1.06, 540, 800, 0, 0],
  };
  const CIP_CAM = "M20 1215 L20 1190 L285 380 Q300 300 420 285 L1080 236 L1080 1215Z";
  function uc() {
    return `${DEF}<clipPath id="k3CamKes"><path d="${CIP_CAM}"/></clipPath>
      <g id="k3A" opacity="1">${resimler()}
        <g id="k3Cam" clip-path="url(#k3CamKes)" opacity="0"><g class="cm"><path d="${CIP_CAM}" fill="#0e1a26" opacity=".72"/>
          <path d="M300 300 L420 290 L120 1215 L20 1215Z M520 282 L580 278 L300 1215 L240 1215Z" fill="#fff" opacity=".14"/>
          <path d="M1080 236 L780 260 L560 1215 L1080 1215Z" fill="#9ab8d8" opacity=".08"/></g></g></g>
      <g id="k3B" opacity="0">${resimler()}</g>
      <ellipse id="k3ArkaFar" cx="610" cy="600" rx="260" ry="120" fill="url(#knBeyaz)" opacity="0"/>
      <g id="k3FarIsik" opacity="0"><ellipse cx="300" cy="1640" rx="300" ry="160" fill="url(#knSari)"/><ellipse cx="900" cy="1640" rx="300" ry="160" fill="url(#knSari)"/></g>
      <g id="k3Bsi" opacity="0" transform="translate(310 570)"><circle r="150" fill="url(#knTuruncu)"/><circle r="60" fill="url(#knTuruncu)"/></g>
      <g id="k3Hiz" opacity="0" stroke="#fff" stroke-linecap="round">${Array.from({ length: 18 }, (_, i) => `<line class="hc" x1="${(60 + rnd(i) * 960).toFixed(0)}" y1="0" x2="${(60 + rnd(i) * 960).toFixed(0)}" y2="${(140 + rnd(i + 4) * 200).toFixed(0)}" stroke-width="${(3 + rnd(i + 2) * 5).toFixed(1)}" opacity="${(0.2 + rnd(i + 9) * 0.35).toFixed(2)}"/>`).join("")}</g>
      <g id="k3Bolge" opacity="0"><path d="M235 760 L500 760 L500 1310 L235 1310Z" fill="#ff9a1a" opacity=".2" stroke="#ffa21a" stroke-width="6" stroke-dasharray="22 14"/>
        <text x="368" y="745" text-anchor="middle" ${F} font-size="40" fill="#ffd36a" stroke="#000" stroke-width="7" paint-order="stroke">KÖR NOKTA</text></g>
      <rect id="k3Flas" x="-50" y="-50" width="1180" height="2020" fill="#f4faff" opacity="0"/>
      <rect id="k3Kirmizi" x="-50" y="-50" width="1180" height="2020" fill="#ff2a1a" opacity="0"/>
      ${rozet("knRozKisa", 540, 250, farIkon("#3ad16a", false), "KISA FAR", "#3ad16a")}
      ${rozet("knRozUzun", 540, 250, farIkon("#3a8aff", true), "UZUN FAR", "#3a8aff")}
      <g id="knMenzil" opacity="0" transform="translate(540 345)"><text class="m" x="0" y="0" text-anchor="middle" ${F} font-size="44" fill="#ffd36a" stroke="#000" stroke-width="8" paint-order="stroke">MENZİL: 50 cm</text></g>
      ${etiket("knSelektor", 540, 330, "SELEKTÖR!", "#eaf6ff", "")}
      ${etiket("knEtGolge", 590, 720, "GÖLGEM", "#ffffff", "")}
      ${etiket("knEtFar", 590, 1110, "FARIM", "#ffd36a", `<path d="M0 -70 L0 -112" stroke="#ffd36a" stroke-width="10" stroke-linecap="round"/><path d="M-16 -96 L0 -118 L16 -96" fill="none" stroke="#ffd36a" stroke-width="10" stroke-linecap="round"/>`)}
      ${rozet("knRozKor", 540, 250, bsIkon("#ff9a1a", 0.8), "KÖR NOKTA ALGILAYICI", "#ff9a1a", 640)}
      ${etiket("knYandi", 560, 980, "YANDI!", "#ffa21a", "")}
      ${oyunHud()}
      <g id="knUstHud" opacity="0">
        <g transform="translate(240 250)"><rect x="-160" y="-50" width="320" height="100" rx="24" fill="#0b0f1e" fill-opacity=".88" stroke="#ffa21a" stroke-width="5"/>
          <text x="-130" y="-10" ${F} font-size="28" fill="#ffd36a" stroke="none">SKOR</text><text id="knSkor" x="-130" y="36" ${F} font-size="48" fill="#fff" stroke="none">0000</text></g>
        <g id="knIsikRoz" transform="translate(830 250)"><rect x="-170" y="-50" width="340" height="100" rx="24" fill="#0b0f1e" fill-opacity=".88" stroke="#ffa21a" stroke-width="5" class="cer"/>
          <g transform="translate(-100 0) scale(.85)" class="ikK" opacity="0">${bsIkon("#5a5048")}</g><g transform="translate(-100 0) scale(.85)" class="ikY">${bsIkon("#ffa21a")}</g>
          <text class="m" x="40" y="16" text-anchor="middle" ${F} font-size="40" fill="#ffd36a" stroke="none">YANIK</text></g>
        <g id="knArti" opacity="0" transform="translate(470 250)"><text x="0" y="0" text-anchor="middle" ${F} font-size="52" fill="#3ad16a" stroke="#0a0a0a" stroke-width="8" paint-order="stroke">+10</text></g>
      </g>
      ${etiket("knAdam", 760, 560, "ADAM GİDİYOR", "#ffffff", "")}${etiket("knBen", 330, 560, "BEN GİDİYORUM", "#ffd36a", "")}`;
  }
  const resimler = () => Object.entries(window.KN3D || {}).map(([ad, v]) => `<image class="im" data-ad="${ad}" x="0" y="0" width="1080" height="1920" preserveAspectRatio="xMidYMid slice" href="${v}" style="display:none"/>`).join("");
  const resim = (g, ad) => g.querySelectorAll(".im").forEach(im => { im.style.display = im.dataset.ad === ad ? "" : "none"; });
  const kenBurns = (g, pl, u, t, sars = 0) => { const [, z0, z1, fx, fy, kx, ky] = pl, z = L2(z0, z1, yum(u)), [ex, ey] = el_(t, 0.8);
    const dx = kx * u + ex * 0.8 + (sars ? (Math.sin(t * 61) * sars) : 0), dy = ky * u + ey * 0.8 + (sars ? Math.cos(t * 47) * sars : 0);
    g.setAttribute("transform", `translate(${(fx + dx).toFixed(1)} ${(fy + dy).toFixed(1)}) scale(${z.toFixed(4)}) translate(${-fx} ${-fy})`); };
  function ucKare(a) {
    const e = a.efekt || {}, s = e.t ?? 0, sure = e.sure || 2, t = a.t, rp = a.replik || 0, u = Math.min(1, s / sure);
    let pl = PLAN[rp] || PLAN[1];
    if (rp === 11 && s >= 1.05) pl = ["ayna", 1.06, 1.14, 360, 720, 0, 0];
    const ab = el("k3A"), bb = el("k3B");
    const sars = rp === 5 ? 6 * Math.max(0, 1 - s / 0.9) : rp === 19 ? 3 * Math.max(0, 1 - s / 0.8) : 0;
    resim(ab, pl[0]); kenBurns(ab, pl, rp === 11 && s >= 1.05 ? (s - 1.05) / (sure - 1.05) : u, t, sars);
    // önceki plandan yumuşak geçiş (farklı görsele geçerken 0.25 sn)
    const once = PLAN[rp - 1], gecis = once && once[0] !== pl[0] && s < 0.25 && !(rp === 11);
    bb.setAttribute("opacity", gecis ? (1 - s / 0.25).toFixed(3) : 0);
    if (gecis) { resim(bb, once[0]); kenBurns(bb, once, 1, t); }
    const im = pl[0];
    // yol: kısa/uzun far rozetleri
    goster("knRozKisa", rp === 2 ? ar(0.4, 0.7, s) : 0, rp === 2 ? pp(ar(0.4, 0.8, s)) : 1);
    goster("knRozUzun", rp === 3 ? ar(0.0, 0.3, s) : 0, rp === 3 ? pp(ar(0.0, 0.4, s)) : 1);
    const mz = el("knMenzil"); mz.setAttribute("opacity", rp === 2 ? ar(1.6, 1.9, s) : rp === 3 ? ar(1.0, 1.3, s) : 0);
    mz.querySelector(".m").textContent = rp === 2 ? "MENZİL: 50 cm" : "MENZİL: 1 metre";
    el("k3FarIsik").setAttribute("opacity", im === "yol_arka" ? 0 : 0);
    // önden: arkadan gelen farlar parlar, selektör
    el("k3ArkaFar").setAttribute("opacity", im === "yol_on" ? (rp === 4 ? 0.25 + 0.45 * ar(0.5, sure, s) : 0.7) : 0);
    const fl = rp === 5 ? Math.max(s < 0.35 ? Math.sin(Math.PI * ar(0.03, 0.33, s)) : 0, s > 0.45 && s < 0.8 ? Math.sin(Math.PI * ar(0.45, 0.78, s)) : 0) : 0;
    el("k3Flas").setAttribute("opacity", (fl * 0.75).toFixed(3));
    goster("knSelektor", rp === 5 ? ar(0.1, 0.3, s) : 0, rp === 5 ? pp(ar(0.1, 0.4, s)) * (1 + 0.04 * Math.sin(t * 20)) : 1);
    // gölge
    goster("knEtFar", rp === 6 ? ar(0.8, 1.1, s) * (1 - ar(1.7, 1.9, s)) : 0, rp === 6 ? 0.7 * pp(ar(0.8, 1.2, s)) : 1);
    goster("knEtGolge", rp === 6 ? ar(1.8, 2.1, s) : 0, rp === 6 ? pp(ar(1.8, 2.2, s)) : 1);
    // şehir: kör nokta rozeti, kırmızı ışık nabzı
    goster("knRozKor", rp === 8 ? ar(0.6, 0.9, s) : rp === 9 ? 1 - ar(sure - 0.3, sure, s) : 0, rp === 8 ? pp(ar(0.6, 1.0, s)) : 1);
    el("k3Kirmizi").setAttribute("opacity", ["sehir_cip", "sehir_yan", "surucu_sok", "surucu_sinsi", "cipli_kizgin2"].includes(im) ? (0.03 + 0.025 * Math.sin(t * 1.3)).toFixed(3) : 0);
    // ayna: kör nokta ışığı yanıp söner
    const aynada = im === "ayna", t0 = rp === 11 ? 1.05 : 0, yan = aynada && ((s - t0) % 0.7) < 0.45;
    el("k3Bsi").setAttribute("opacity", aynada ? (yan ? 0.95 : 0.15) : 0);
    goster("knYandi", aynada ? ar(t0, t0 + 0.2, s) : 0, aynada ? 0.9 * pp(ar(t0, t0 + 0.35, s)) : 1);
    // oyun ekranı
    goster("knOyun", rp === 15 ? ar(1.0, 1.3, s) : 0, rp === 15 ? 0.8 * pp(ar(1.0, 1.4, s)) : 0.8);
    el("knOyun").querySelector(".basla").setAttribute("opacity", rp === 15 && s > 1.6 ? (Math.sin(t * 8) > -0.3 ? 1 : 0.4) : 0);
    // kuşbakışı: HUD, kör nokta bölgesi, hız çizgileri, adam gidiyor / ben gidiyorum
    const ust = im === "ust";
    el("knUstHud").setAttribute("opacity", ust ? (rp === 16 ? ar(0.2, 0.5, s) : 1) : 0);
    el("k3Bolge").setAttribute("opacity", ust ? (rp === 16 ? ar(0.4, 0.8, s) * (0.75 + 0.25 * Math.sin(t * 5)) : 0.8) : 0);
    let hiz = 0, sapma = false;
    if (rp === 17) { hiz = Math.sin(Math.PI * ar(0.05, 0.75, s)) + Math.sin(Math.PI * ar(0.9, 1.45, s)) + Math.sin(Math.PI * ar(1.5, 2.05, s)) + Math.sin(Math.PI * ar(2.12, 2.7, s));
      sapma = (s > 0.35 && s < 0.95) || (s > 1.75 && s < 2.15); }
    if (rp === 16) sapma = s > 2.2 && s < 2.75;
    el("k3Hiz").setAttribute("opacity", ust ? (0.25 + hiz * 0.6).toFixed(3) : 0);
    el("k3Hiz").querySelectorAll(".hc").forEach((l, i) => l.setAttribute("transform", `translate(0 ${(((t * (1800 + hiz * 2600) + i * 397) % 2300) - 300).toFixed(1)})`));
    const roz = el("knIsikRoz");
    roz.querySelector(".ikY").setAttribute("opacity", sapma ? 0 : 1); roz.querySelector(".ikK").setAttribute("opacity", sapma ? 1 : 0);
    roz.querySelector(".cer").setAttribute("stroke", sapma ? "#5a5048" : "#ffa21a");
    roz.querySelector(".m").textContent = sapma ? "SÖNDÜ!" : "YANIK"; roz.querySelector(".m").setAttribute("fill", sapma ? "#ff6a5a" : "#ffd36a");
    const T0 = rp === 16 ? s : 4.4 + s;
    el("knSkor").textContent = String(Math.max(0, Math.floor(Math.max(0, T0 - 0.5) * 4) * 10 - (sapma ? 0 : 0))).padStart(4, "0");
    const a10 = (T0 * 4) % 1;
    el("knArti").setAttribute("opacity", ust && !sapma && T0 > 0.5 ? (1 - a10).toFixed(3) : 0);
    el("knArti").setAttribute("transform", `translate(470 ${(260 - a10 * 40).toFixed(1)})`);
    goster("knAdam", rp === 17 ? Math.max(Math.sin(Math.PI * ar(0.0, 0.95, s)), Math.sin(Math.PI * ar(1.5, 2.15, s))) : 0, 0.8);
    goster("knBen", rp === 17 ? Math.max(Math.sin(Math.PI * ar(0.9, 1.55, s)), Math.sin(Math.PI * ar(2.1, 3.0, s))) : 0, 0.8);
    // cipli abinin camı: rp 18 kapalı (füme cam), rp 19 başında iner
    const camA = im === "cipli_kizgin2", cam = rp === 18 ? 0 : rp === 19 ? ar(0.0, 0.7, s) : 1;
    el("k3Cam").setAttribute("opacity", camA ? (1 - ar(0.9, 1, cam)).toFixed(3) : 0);
    el("k3Cam").querySelector(".cm").setAttribute("transform", `translate(0 ${(cam * 980).toFixed(1)})`);
    return rp === 5 ? 8 * fl : 0;
  }

  window.kornoktaKur = (ids, sahne) => {
    const arka = el("arkaKornokta");
    const v = SAHNELER.includes(sahne);
    arka.style.display = v ? "" : "none";
    arka.innerHTML = "";
    if (!v) return;
    const tasi = (id, kap) => { if (el(id) && el(kap)) el(kap).appendChild(el(id)); };
    if (sahne === "kn_yol") arka.innerHTML = yol();
    if (sahne === "kn_on") { arka.innerHTML = on(); tasi("surucu", "knKarOn"); }
    if (sahne === "kn_sehir") arka.innerHTML = sehir();
    if (sahne === "kn_ic") { arka.innerHTML = ic(); tasi("surucu", "knKarIc"); tasi("cipli", "knKarIc"); }
    if (sahne === "kn_ust") arka.innerHTML = ust();
    if (sahne === "kn3d") arka.innerHTML = uc();
  };

  // ---------------- zaman çizelgesi (replik numaraları) ----------------
  const CIPLI_IC = new Set([18, 19]);

  window.kornoktaKare = (a, xi) => {
    const S = a.sahne;
    if (!SAHNELER.includes(S)) return 0;
    const e = a.efekt || {}, s = e.t ?? 0, sure = e.sure || 2, t = a.t, R = KARE_REF, rp = a.replik || 0;
    const [ex, ey] = el_(t);
    if (S === "kn3d") return ucKare(a);

    if (S === "kn_yol") {
      const golge = rp === 6;
      const ilerle = (rp - 2) + s / sure;
      kam("knKam", 1.0 + 0.03 * Math.min(1, ilerle / 2) + (golge ? 0.04 * ar(0, sure, s) : 0), ex * 0.6, ey * 0.6 + (golge ? -40 * ar(0, sure, s) : 0), Math.sin(t * 0.5) * 0.25);
      const off = t * 26;
      el("knSerit").setAttribute("d", seritler(-1, off));
      el("knDirekSag").setAttribute("d", direkler(2.3, off));
      el("knDirekSol").setAttribute("d", direkler(-4.6, off + 7));
      el("knBizim").setAttribute("transform", `translate(${(540 + Math.sin(t * 1.3) * 6).toFixed(1)} ${(1500 + Math.sin(t * 9) * 2).toFixed(1)}) scale(.9)`);
      // farlar: rp 2 kısa, rp 3 uzun (ikisi de cılız)
      const kisa = rp === 2 ? ar(0.4, 0.8, s) : 0, uzun = rp === 3 ? ar(0.2, 0.5, s) : 0;
      el("knFarKisa").setAttribute("opacity", (kisa * (0.75 + 0.15 * Math.sin(t * 13))).toFixed(3));
      el("knFarUzun").setAttribute("opacity", (uzun * (0.85 + 0.1 * Math.sin(t * 11)) + (golge ? 0.6 : 0)).toFixed(3));
      goster("knRozKisa", rp === 2 ? ar(0.5, 0.8, s) : 0, rp === 2 ? pp(ar(0.5, 0.9, s)) : 1);
      goster("knRozUzun", rp === 3 ? ar(0.0, 0.3, s) : 0, rp === 3 ? pp(ar(0.0, 0.4, s)) : 1);
      const mz = el("knMenzil");
      mz.setAttribute("opacity", rp === 2 ? ar(1.6, 1.9, s) : rp === 3 ? ar(1.0, 1.3, s) : 0);
      mz.querySelector(".m").textContent = rp === 2 ? "MENZİL: 50 cm" : "MENZİL: 1 metre";
      // arkadan güçlü ışık: rp 6 — yol aydınlanır, önümüze gölgemiz düşer
      const isik = golge ? ar(0, 0.4, s) : 0;
      el("knArkaIsikYol").setAttribute("opacity", (isik * 0.9).toFixed(3));
      el("knGolge").setAttribute("opacity", (golge ? ar(1.5, 2.0, s) : 0).toFixed(3));
      el("knBizimParla").setAttribute("opacity", (isik * 0.9).toFixed(3));
      el("knFlarlar").setAttribute("opacity", (isik * (0.7 + 0.1 * Math.sin(t * 5))).toFixed(3));
      goster("knEtFar", golge ? ar(0.7, 1.0, s) * (1 - ar(1.6, 1.8, s)) : 0, golge ? 0.7 * pp(ar(0.7, 1.1, s)) : 1);
      goster("knEtGolge", golge ? ar(1.8, 2.1, s) : 0, golge ? pp(ar(1.8, 2.2, s)) : 1);
      el("knBizim").querySelectorAll(".gl").forEach(g => g.setAttribute("opacity", golge ? 0.3 : 0.55));
      return 0;
    }

    if (S === "kn_on") {
      const u = rp === 4 ? s / sure : 1;
      kam("knKam", 1.0 + 0.04 * ((rp - 4) + s / sure) / 2, ex * 0.8, ey * 0.8, Math.sin(t * 0.6) * 0.3);
      const off = t * 26;
      // orta şerit (önden çekim: yol bize doğru akar)
      let d = ""; for (let k = 0; k < 12; k++) { const q = ((k / 12 + t * 0.55) % 1), y0 = 600 + 1400 * q * q, y1 = 600 + 1400 * Math.min(1, (q + 0.035)) ** 2, w0 = 4 + 40 * q * q, w1 = 4 + 40 * Math.min(1, q + 0.035) ** 2;
        const x0 = 540 + (-380) * q * q, x1 = 540 + (-380) * Math.min(1, q + 0.035) ** 2; d += `M${(x0 - w0).toFixed(1)} ${y0.toFixed(1)} L${(x0 + w0).toFixed(1)} ${y0.toFixed(1)} L${(x1 + w1).toFixed(1)} ${y1.toFixed(1)} L${(x1 - w1).toFixed(1)} ${y1.toFixed(1)}Z `; }
      el("knOnSerit").setAttribute("d", d);
      // arkadan gelen araba yaklaşır
      const yak = rp === 4 ? ar(0.4, sure, s) : 1;
      el("knArkaFar").setAttribute("transform", `translate(${(560 - 40 * yak).toFixed(1)} ${(690 + 40 * yak).toFixed(1)}) scale(${(0.35 + 0.65 * yak).toFixed(3)})`);
      el("knOnAraba").setAttribute("transform", `translate(${(540 + Math.sin(t * 1.2) * 6).toFixed(1)} ${(1560 + Math.sin(t * 8) * 2).toFixed(1)}) scale(1.08)`);
      const k = R.surucu;
      if (k) yarim(k, 70, -400, 0.4, Math.sin(t * 1.4) * 1.5);
      // selektör: rp 5 başında iki kez çakar
      const fl = rp === 5 ? Math.max(Math.sin(Math.PI * ar(0.05, 0.35, s)) * (s < 0.35 ? 1 : 0), Math.sin(Math.PI * ar(0.45, 0.8, s)) * (s > 0.45 && s < 0.8 ? 1 : 0)) : 0;
      el("knFlas").setAttribute("opacity", (fl * 0.7).toFixed(3));
      el("knFlasCizgi").setAttribute("opacity", (rp === 5 ? Math.max(fl, 0.35) : 0).toFixed(3));
      el("knOnArkaParla").setAttribute("opacity", (rp === 5 ? 0.25 + fl * 0.6 : 0).toFixed(3));
      goster("knSelektor", rp === 5 ? ar(0.1, 0.3, s) : 0, rp === 5 ? pp(ar(0.1, 0.4, s)) * (1 + 0.04 * Math.sin(t * 20)) : 1);
      return fl > 0.3 ? 10 * fl : 0;
    }

    if (S === "kn_sehir") {
      const yan = rp >= 10, aynaCek = rp === 11;
      const u = rp <= 9 ? ((rp - 8) + s / sure) / 2 : 0;
      kam("knKam", yan ? 0.92 + 0.02 * s / sure : 1.0 + 0.08 * yum(u), ex * 0.5 + (yan ? 60 : 0), ey * 0.5 + (yan ? 40 : -30 * yum(u)), 0);
      // cip ortada; rp 10'da sağ şeride kayar görünür (kamera sola), bizim araba sol şeride yanaşır
      const yg = rp === 10 ? ar(0.0, 1.4, s) : yan ? 1 : 0;
      el("knCipS").setAttribute("transform", `translate(${L2(540, 720, yg).toFixed(1)} ${L2(1600, 1560, yg).toFixed(1)}) scale(${L2(1, 0.86, yg).toFixed(3)})`);
      el("knBizimS").setAttribute("transform", `translate(${L2(-360, 290, yg).toFixed(1)} ${L2(1820, 1580, yg).toFixed(1)}) scale(${L2(1.0, 0.7, yg).toFixed(3)})`);
      el("knParilti").setAttribute("opacity", rp === 9 ? (Math.sin(Math.PI * ar(0.6, 1.6, s)) * 0.9).toFixed(3) : 0);
      el("knParilti").setAttribute("transform", `translate(${rp === 9 ? L2(-280, 560, ar(0.6, 1.6, s)).toFixed(1) : 0} 0)`);
      goster("knRozKor", rp === 8 ? ar(0.6, 0.9, s) : rp === 9 ? 1 - ar(sure - 0.3, sure, s) : 0, rp === 8 ? pp(ar(0.6, 1.0, s)) : 1);
      aynaKare(aynaCek, s, t, 1.1);
      return 0;
    }

    if (S === "kn_ic") {
      const cip = CIPLI_IC.has(rp);
      const it = cip ? ((rp - 18) + s / sure) : rp + s / sure;
      kam("knKam", 1.02 + 0.03 * ((it % 2) / 2), ex, ey, Math.sin(t * 0.4) * 0.3);
      el("knKapiYesil").setAttribute("opacity", cip ? 0 : 1);
      el("knKapiBeyaz").setAttribute("opacity", cip ? 1 : 0);
      el("knDireksiyon").setAttribute("opacity", cip ? 0 : 1);
      const ks = R.surucu, kc = R.cipli;
      if (ks) yarim(ks, 560, 860 + Math.sin(t * 1.6) * 3, 1.08, Math.sin(t * 0.9) * 1.5);
      if (kc) yarim(kc, 560, 860 + Math.sin(t * 1.4) * 3, 1.08, Math.sin(t * 0.8) * 1.2);
      // cipli abinin camı: rp 18 kapalı, rp 19 başında iner
      const cam = rp === 18 ? 0 : rp === 19 ? ar(0.0, 0.7, s) : 1;
      el("knCipCam").setAttribute("opacity", cip ? (1 - ar(0.85, 1, cam)) : 0);
      el("knCipCam").setAttribute("transform", `translate(0 ${(cam * 820).toFixed(1)})`);
      const bs = el("knIcBs").querySelector(".gl"); bs.setAttribute("opacity", cip ? (0.6 + 0.4 * Math.sin(t * 6)).toFixed(3) : 0);
      el("knIsikYansi").setAttribute("opacity", (0.6 + 0.4 * Math.sin(t * 0.8)).toFixed(3));
      // rp 15: oyun HUD'u
      const oy = rp === 15 ? ar(1.0, 1.3, s) : 0;
      goster("knOyun", oy, rp === 15 ? 0.8 * pp(ar(1.0, 1.4, s)) : 0.8);
      el("knOyun").querySelector(".basla").setAttribute("opacity", rp === 15 && s > 1.6 ? (Math.sin(t * 8) > -0.3 ? 1 : 0.4) : 0);
      // rp 14: "yapmışlar" — aynaya kesme
      aynaKare(rp === 14, rp === 14 ? s + 1.2 : 0, t, 0);
      return 0;
    }

    if (S === "kn_ust") {
      kam("knKam", 1.0, ex * 0.4, ey * 0.4, 0);
      // göreli konumlar: A = adam önde, B = ben yetiştim (rp 17)
      let A = 0, B = 0, hiz = 1;
      if (rp === 17) { A = ar(0.05, 0.75, s) + ar(1.5, 2.05, s); B = ar(0.9, 1.45, s) + ar(2.12, 2.7, s);
        hiz = 1 + 0.9 * (Math.sin(Math.PI * ar(0.05, 0.75, s)) + Math.sin(Math.PI * ar(0.9, 1.45, s)) + Math.sin(Math.PI * ar(1.5, 2.05, s)) + Math.sin(Math.PI * ar(2.12, 2.7, s))); }
      const D = 330, cy = 0.5 * D * (A + B);
      let sapma = 0; if (rp === 16) sapma = 230 * Math.sin(Math.PI * ar(2.0, 2.9, s));
      const cipY = 820 - D * A + cy, bizY = 1180 - D * B + cy + sapma + Math.sin(t * 2.1) * 10;
      const cipX = 690 + Math.sin(t * 0.7) * 6, bizX = 390 + Math.sin(t * 1.3) * 10;
      el("knCipU").setAttribute("transform", `translate(${cipX.toFixed(1)} ${cipY.toFixed(1)})`);
      el("knBizU").setAttribute("transform", `translate(${bizX.toFixed(1)} ${bizY.toFixed(1)})`);
      el("knCipFar").setAttribute("transform", `translate(${cipX.toFixed(1)} ${(cipY - 240).toFixed(1)})`);
      el("knBizFar").setAttribute("transform", `translate(${bizX.toFixed(1)} ${(bizY - 200).toFixed(1)})`);
      el("knKorBolge").setAttribute("transform", `translate(${(cipX - 300).toFixed(1)} ${(cipY - 40).toFixed(1)})`);
      el("knKorBolge").setAttribute("opacity", (rp === 16 ? ar(0.3, 0.8, s) : 1) * 0.95);
      // yol akışı (şerit çizgileri, kaldırımdaki ağaç ve direkler)
      const yolKay = (t * 900 + (rp === 17 ? 380 * (A + B) : 0)) % 320;
      let sr = ""; for (let k = -1; k < 8; k++) { const y = k * 320 + yolKay - 200; sr += `<rect x="532" y="${y.toFixed(1)}" width="16" height="170" rx="6" fill="#e8e8e0" opacity=".85"/>`; }
      el("knUstSerit").innerHTML = sr;
      const yanKay = (t * 900 + (rp === 17 ? 380 * (A + B) : 0)) % 640;
      let yn = ""; for (let k = -1; k < 5; k++) { const y = k * 640 + yanKay - 300;
        yn += `<circle cx="100" cy="${y.toFixed(1)}" r="170" fill="url(#knBokeh1)" opacity=".55"/><circle cx="100" cy="${y.toFixed(1)}" r="18" fill="#f4e8c0" stroke="#111" stroke-width="4"/>
               <circle cx="980" cy="${(y + 320).toFixed(1)}" r="170" fill="url(#knBokeh1)" opacity=".55"/><circle cx="980" cy="${(y + 320).toFixed(1)}" r="18" fill="#f4e8c0" stroke="#111" stroke-width="4"/>
               <circle cx="40" cy="${(y + 320).toFixed(1)}" r="90" fill="#1c3a26" stroke="#0a140c" stroke-width="5"/><circle cx="20" cy="${(y + 300).toFixed(1)}" r="50" fill="#244a30" stroke="none"/>
               <circle cx="1040" cy="${y.toFixed(1)}" r="90" fill="#1c3a26" stroke="#0a140c" stroke-width="5"/><circle cx="1020" cy="${(y - 20).toFixed(1)}" r="50" fill="#244a30" stroke="none"/>`; }
      el("knUstYan").innerHTML = yn;
      el("knHizCizgi").setAttribute("opacity", (Math.max(0, hiz - 1.2) * 0.8).toFixed(3));
      el("knHizCizgi").querySelectorAll(".hc").forEach((l, i) => l.setAttribute("transform", `translate(0 ${(((t * 2400 + i * 397) % 2200) - 200).toFixed(1)})`));
      // kör noktada mıyız? (bizim ön tampon cipin ayna hizası ile arka tamponu + 180 arasında)
      const d = bizY - cipY, icinde = (rp === 16 ? s > 0.5 : true) && d > 150 && d < 560;
      el("knCipU").querySelector(".bs").setAttribute("fill", icinde ? "#ffa21a" : "#5a5a5a");
      const roz = el("knIsikRoz");
      roz.querySelector(".ikY").setAttribute("opacity", icinde ? 1 : 0); roz.querySelector(".ikK").setAttribute("opacity", icinde ? 0 : 1);
      roz.querySelector(".cer").setAttribute("stroke", icinde ? "#ffa21a" : "#5a5048");
      roz.querySelector(".m").textContent = icinde ? "YANIK" : "SÖNDÜ!";
      roz.querySelector(".m").setAttribute("fill", icinde ? "#ffd36a" : "#ff6a5a");
      // skor: içerideyken artar
      const T0 = rp === 16 ? s : 4.4 + s;
      const skor = Math.floor(Math.max(0, T0 - 0.5) * 4) * 10 - (rp === 16 && s > 2.3 ? Math.floor((Math.min(s, 2.75) - 2.3) * 4) * 10 : 0) - (rp === 17 ? 0 : 0);
      el("knSkor").textContent = String(Math.max(0, skor)).padStart(4, "0");
      const ar10 = (T0 * 4) % 1;
      el("knArti").setAttribute("opacity", icinde && T0 > 0.5 ? (1 - ar10).toFixed(3) : 0);
      el("knArti").setAttribute("transform", `translate(470 ${(215 - ar10 * 40).toFixed(1)})`);
      goster("knAdam", rp === 17 ? Math.max(Math.sin(Math.PI * ar(0.0, 0.95, s)), Math.sin(Math.PI * ar(1.5, 2.15, s))) : 0, 0.75);
      goster("knBen", rp === 17 ? Math.max(Math.sin(Math.PI * ar(0.9, 1.55, s)), Math.sin(Math.PI * ar(2.1, 3.0, s))) : 0, 0.75);
      return 0;
    }
    return 0;
  };

  // ayna yakın çekimi: s0 anından ~1.1 sn sonra kör nokta ışığı yanar, yanıp söner
  function aynaKare(acik, s, t, yanma) {
    const ay = el("knAyna"); if (!ay) return;
    ay.setAttribute("opacity", acik ? 1 : 0);
    if (!acik) return;
    el("knAynaKam").setAttribute("transform", `translate(540 960) scale(${(1.0 + 0.05 * Math.min(1, s / 2.5)).toFixed(4)}) translate(-540 -960)`);
    el("knAynaBizim").setAttribute("transform", `translate(${(-120 + 40 * Math.min(1, s / 1.5)).toFixed(1)} ${(130 - 10 * Math.min(1, s / 1.5)).toFixed(1)}) scale(${(0.3 + 0.08 * Math.min(1, s / 1.5)).toFixed(3)})`);
    const yan = s >= yanma, yanip = yan && ((s - yanma) % 0.7) < 0.5;
    const bs = el("knBsi");
    bs.querySelector(".ikY").setAttribute("opacity", yanip ? 1 : 0);
    bs.querySelector(".gl").setAttribute("opacity", yanip ? 0.95 : 0);
    goster("knYandi", yan ? ar(yanma, yanma + 0.2, s) : 0, yan ? pp(ar(yanma, yanma + 0.35, s)) : 1);
  }
})();
