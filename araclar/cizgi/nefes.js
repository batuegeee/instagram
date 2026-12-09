// Stand-up hikâyesi "Böyle nefes alıp verme": çocuk odası, mutfak (sinir skalası, badem, su), yatak odası.
// sahne.html: kur() → nefesKur(ids, sahne), kare() → nefesKare(a, xi)
(function () {
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const rnd = i => ((i * 9301 + 49297) % 233280) / 233280;
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const el = id => document.getElementById(id);
  const kolKoy = (k, ust, alt) => { k.ust.setAttribute("transform", `rotate(${ust.toFixed(1)})`); k.alt.setAttribute("transform", `translate(0 165) rotate(${alt.toFixed(1)})`); };
  const SAHNELER = ["ev_cocuk", "ev_mutfak", "ev_yatak"];
  const yazi = (id, x, y, metin, boy, renk, aci) => `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><text x="0" y="0" text-anchor="middle" transform="rotate(${aci})"
      font-family="Baloo2EB, DejaVu Sans" font-weight="800" font-size="${boy}" fill="${renk}" stroke="#2a1a10" stroke-width="10" paint-order="stroke">${metin}</text></g>`;

  // ---------------- ortak: gece duvarı, pencere ----------------
  function geceOda(duvar, serit, zemin) {
    return `<g stroke="#2a1a10" stroke-width="5" stroke-linejoin="round">
      <rect x="-300" y="-300" width="1680" height="1720" fill="${duvar}" stroke="none"/>
      <g stroke="none" fill="${serit}">${Array.from({ length: 22 }, (_, i) => `<rect x="${-300 + i * 80}" y="-300" width="34" height="1720"/>`).join("")}</g>
      <rect x="-300" y="1400" width="1680" height="760" fill="${zemin}"/>
      <g stroke="#000" stroke-opacity=".15" stroke-width="4">${Array.from({ length: 6 }, (_, i) => `<line x1="-300" y1="${1470 + i * 80}" x2="1380" y2="${1470 + i * 80}"/>`).join("")}</g>
    </g>`;
  }
  const pencere = (x, y, w, h) => `<g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1c2448"/>
      <circle cx="${x + w * 0.7}" cy="${y + h * 0.28}" r="34" fill="#fff4c8" stroke="none"/><circle cx="${x + w * 0.7 - 14}" cy="${y + h * 0.28 - 10}" r="30" fill="#1c2448" stroke="none"/>
      ${Array.from({ length: 8 }, (_, i) => `<circle cx="${x + 20 + rnd(i) * (w - 40)}" cy="${y + 20 + rnd(i + 9) * (h - 40)}" r="3" fill="#fff" stroke="none"/>`).join("")}
      <path d="M${x + w / 2} ${y} L${x + w / 2} ${y + h} M${x} ${y + h / 2} L${x + w} ${y + h / 2}" stroke-width="8"/>
      <rect x="${x - 16}" y="${y - 18}" width="${w + 32}" height="20" rx="8" fill="#8a5a34"/></g>`;

  // ---------------- ÇOCUK ODASI ----------------
  function cocukArka() {
    return geceOda("#3c4a7c", "#364472", "#6a5244") + pencere(640, 300, 260, 300) + `
    <g stroke="#2a1a10" stroke-width="5" stroke-linejoin="round">
      <!-- yıldızlı dönence -->
      <line x1="300" y1="-300" x2="300" y2="420"/><path d="M200 430 L400 430" stroke-width="6"/>
      ${[[200, 500, "#f2c744"], [300, 520, "#e8773a"], [400, 500, "#7cc8f4"]].map(([x, y, r]) => `<line x1="${x}" y1="430" x2="${x}" y2="${y - 30}" stroke-width="3"/><path transform="translate(${x} ${y}) scale(1.3)" d="M0 -22 L6 -7 22 -7 9 3 14 19 0 9 -14 19 -9 3 -22 -7 -6 -7Z" fill="${r}"/>`).join("")}
      <!-- gece lambası -->
      <g transform="translate(960 1400)"><rect x="-60" y="-170" width="120" height="170" fill="#8a5a34"/><path d="M-30 -170 L-40 -230 L40 -230 L30 -170Z M-60 -300 L60 -300 L40 -230 L-40 -230Z" fill="#ffd98a"/></g>
      <ellipse cx="960" cy="1130" rx="200" ry="160" fill="#ffd98a" opacity=".16" stroke="none"/>
      <!-- çocuk yatağı -->
      <g transform="translate(270 0)">
        <path d="M-230 1460 L-230 1100 Q-230 1060 -190 1060 L-150 1060 Q-110 1060 -110 1100 L-110 1240 L230 1240 L230 1460Z" fill="#e8a24a"/>
        <rect x="-240" y="1300" width="480" height="150" rx="14" fill="#c8823a"/>
        <rect x="-210" y="1210" width="150" height="70" rx="30" fill="#fff"/>
        <!-- uyuyan çocuk: yastıkta yüz, battaniye -->
        <g id="cocukBas"><circle cx="-130" cy="1205" r="58" fill="#f2c6a2"/><path d="M-188 1200 Q-190 1140 -130 1140 Q-74 1140 -72 1196 Q-100 1166 -130 1170 Q-160 1166 -188 1200Z" fill="#6a4430"/>
          <path d="M-152 1210 Q-142 1218 -132 1210 M-124 1210 Q-114 1218 -104 1210" fill="none" stroke-width="4"/><circle cx="-160" cy="1230" r="10" fill="#ea7f63" opacity=".4" stroke="none"/></g>
        <path id="cocukBattaniye" d="M-200 1250 Q-80 1220 220 1236 L226 1320 Q0 1340 -206 1320Z" fill="#7cc8f4"/>
        <g fill="#fff" stroke="none" opacity=".7">${[-120, -40, 40, 120, 190].map((x, i) => `<circle cx="${x}" cy="${1270 + (i % 2) * 20}" r="9"/>`).join("")}</g>
        <!-- oyuncak ayı -->
        <g transform="translate(160 1180)"><circle cx="0" cy="40" r="46" fill="#b07a4a"/><circle cx="0" cy="-20" r="36" fill="#b07a4a"/><circle cx="-28" cy="-48" r="14" fill="#b07a4a"/><circle cx="28" cy="-48" r="14" fill="#b07a4a"/>
          <circle cx="-12" cy="-24" r="4" fill="#2a1a10"/><circle cx="12" cy="-24" r="4" fill="#2a1a10"/><ellipse cx="0" cy="-10" rx="10" ry="7" fill="#e8c8a0"/></g>
      </g>
      <g id="cocukZ" font-family="Baloo2EB, DejaVu Sans" font-weight="800" fill="#cfe0ff" stroke="none">
        <text class="z" x="0" y="0" font-size="44">z</text><text class="z" x="0" y="0" font-size="56">z</text><text class="z" x="0" y="0" font-size="70">Z</text></g>
    </g>`;
  }

  // ---------------- MUTFAK ----------------
  function mutfakArka() {
    const fayans = Array.from({ length: 12 }, (_, c) => Array.from({ length: 5 }, (_, r) => `<rect x="${-120 + c * 110}" y="${760 + r * 80}" width="104" height="74" rx="4" fill="${(c + r) % 2 ? "#efe6d2" : "#e6dcc4"}"/>`).join("")).join("");
    return geceOda("#e8d6b0", "#e0cca2", "#7a5a40") + `
    <g stroke="#2a1a10" stroke-width="5" stroke-linejoin="round">
      <g stroke="none">${fayans}</g>
      <!-- üst dolaplar -->
      ${[-120, 110, 700, 930].map(x => `<rect x="${x}" y="260" width="210" height="330" rx="10" fill="#8fb39a"/><rect x="${x + 20}" y="280" width="170" height="290" rx="6" fill="#9cc2a8" stroke-width="3"/><circle cx="${x + 105}" cy="560" r="8" fill="#d8c090"/>`).join("")}
      ${pencere(390, 300, 300, 320)}
      <path d="M370 280 Q400 470 380 650 L420 650 Q430 470 410 280Z M710 280 Q680 470 700 650 L660 650 Q650 470 670 280Z" fill="#d8573a"/>
      <!-- tezgâh ve ocak (arkada) -->
      <rect x="-300" y="1160" width="1680" height="30" fill="#c9a070"/>
      <rect x="-300" y="1190" width="1680" height="230" fill="#8fb39a"/>
      ${[-120, 110, 340, 570, 800, 1030].map(x => `<rect x="${x}" y="1210" width="200" height="190" rx="8" fill="#9cc2a8" stroke-width="3"/>`).join("")}
      <g transform="translate(980 1160)"><path d="M-60 0 L-50 -70 Q0 -96 50 -70 L60 0Z" fill="#d8403a"/><path d="M50 -50 Q90 -60 100 -30" fill="none" stroke-width="8"/><rect x="-16" y="-96" width="32" height="14" rx="6" fill="#2a1a10"/></g>
      <!-- tavan lambası: sıcak ışık -->
      <line x1="540" y1="-300" x2="540" y2="620"/><path d="M420 700 Q540 600 660 700Z" fill="#f2c744"/>
      <ellipse cx="540" cy="1100" rx="560" ry="460" fill="#ffd98a" opacity=".14" stroke="none"/>
      <!-- sandalye arkalıkları -->
      <g fill="#a06a40">${[300, 780].map(x => `<rect x="${x - 150}" y="1030" width="300" height="300" rx="30"/><rect x="${x - 120}" y="1060" width="240" height="40" rx="12" fill="#b47a4a" stroke-width="3"/>`).join("")}</g>
    </g>`;
  }
  function skalaSVG() {
    return `<!-- sinir skalası -->
      <g id="skala" opacity="0" transform="translate(300 600)">
        <path d="M-222 60 Q-252 -90 -160 -176 Q-60 -246 60 -232 Q226 -212 240 -60 Q250 70 130 100 Q0 118 -130 104 Q-212 96 -222 60Z" fill="#fff"/>
        <circle cx="-150" cy="130" r="20" fill="#fff"/><circle cx="-120" cy="176" r="12" fill="#fff"/>
        <text x="0" y="-136" text-anchor="middle" font-family="Baloo2EB, DejaVu Sans" font-weight="800" font-size="34" textLength="236" lengthAdjust="spacingAndGlyphs" fill="#2a1a10" stroke="none">SİNİR SKALASI</text>
        <g fill="none" stroke-width="36" stroke-linecap="butt">
          <path d="M-130 40 A130 130 0 0 1 -92 -52" stroke="#4fb04a"/><path d="M-92 -52 A130 130 0 0 1 0 -90" stroke="#f2c744"/>
          <path d="M0 -90 A130 130 0 0 1 92 -52" stroke="#f08a2a"/><path d="M92 -52 A130 130 0 0 1 130 40" stroke="#e0302a"/></g>
        <path d="M-148 40 A148 148 0 0 1 148 40" fill="none" stroke-width="5"/>
        <g id="skalaIbre"><path d="M-8 40 L0 -100 L8 40Z" fill="#2a1a10" stroke-width="3"/></g><circle cx="0" cy="40" r="16" fill="#2a1a10"/>
        <g id="skalaBuhar" opacity="0" fill="#f2f2f2" stroke-width="4"><circle cx="-190" cy="-150" r="28"/><circle cx="-215" cy="-180" r="20"/><circle cx="190" cy="-150" r="28"/><circle cx="215" cy="-180" r="20"/></g>
      </g>`;
  }
  function mutfakOn() {
    return `<g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <!-- masa -->
      <path d="M-40 1290 L1120 1290 L1160 1380 L-80 1380Z" fill="#f4f1ea"/>
      <g fill="#d8573a" stroke="none" opacity=".85">${Array.from({ length: 13 }, (_, i) => `<rect x="${-60 + i * 96}" y="1296" width="48" height="80" transform="skewX(${(i - 6) * 3})"/>`).join("")}</g>
      <path d="M-80 1380 L1160 1380 L1160 1560 L-80 1560Z" fill="#b07a4a"/><path d="M0 1560 L0 1920 M1080 1560 L1080 1920" stroke-width="24"/>
      <!-- badem kâsesi -->
      <g transform="translate(640 1290)"><path d="M-80 -40 Q-80 20 0 24 Q80 20 80 -40Z" fill="#e8e0d0"/><ellipse cx="0" cy="-40" rx="80" ry="16" fill="#d8cdb8"/>
        <g fill="#c8864a" stroke-width="3">${Array.from({ length: 9 }, (_, i) => `<ellipse cx="${-56 + i * 14}" cy="${-46 - (i % 3) * 8}" rx="12" ry="8" transform="rotate(${(i * 37) % 60 - 30} ${-56 + i * 14} ${-46 - (i % 3) * 8})"/>`).join("")}</g></g>
      <!-- su bardağı -->
      <g id="mutfakBardak" transform="translate(900 1290)"><path d="M-34 -110 L-28 0 L28 0 L34 -110Z" fill="#cfeaf8" opacity=".9"/><path id="mutfakSu" d="M-31 -70 L-28 0 L28 0 L31 -70Z" fill="#7cc8f4" opacity=".8" stroke="none"/></g>
      <!-- uçan video simgeleri -->
      <g id="mutfakVideo" opacity="0"><rect x="-44" y="-44" width="88" height="88" rx="24" fill="#e8406a"/><path d="M-14 -20 L22 0 L-14 20Z" fill="#fff" stroke="none"/><text x="0" y="98" text-anchor="middle" font-family="Baloo2EB, DejaVu Sans" font-weight="800" font-size="50" fill="#fff" stroke="#2a1a10" stroke-width="9" paint-order="stroke">Reels</text></g>
      ${skalaSVG()}
      ${yazi("kitir1", 860, 820, "KITIR!", 64, "#f2c744", -10)}${yazi("kitir2", 900, 940, "KUTUR!", 58, "#f2c744", 8)}
      ${yazi("gluk1", 880, 800, "GLUK", 60, "#7cc8f4", -8)}${yazi("gluk2", 950, 900, "GLUK", 56, "#7cc8f4", 6)}${yazi("gluk3", 860, 700, "GLUK!", 68, "#7cc8f4", -4)}
    </g>`;
  }

  // ---------------- YATAK ODASI ----------------
  function yatakArka() {
    return geceOda("#5a4a7a", "#544472", "#5a4636") + pencere(70, 240, 260, 320) + `
    <g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <!-- duvar saati -->
      <g transform="translate(870 360)"><circle r="78" fill="#fbfaf6"/><line id="yatakSaatY" x1="0" y1="0" x2="0" y2="-36" stroke-width="8"/><line id="yatakSaatK" x1="0" y1="0" x2="0" y2="-56" stroke-width="5"/><circle r="6" fill="#2a1a10"/></g>
      <!-- komodinler ve abajur -->
      ${[60, 1020].map(x => `<g transform="translate(${x} 1400)"><rect x="-80" y="-200" width="160" height="200" fill="#8a5a34"/><rect x="-64" y="-180" width="128" height="70" rx="6" fill="#a06a40"/>
        <path d="M-20 -200 L-30 -260 L30 -260 L20 -200Z M-50 -300 L50 -300 L30 -260 L-30 -260Z" fill="#c9b060"/></g>`).join("")}
      <!-- yatak başlığı, yastıklar -->
      <path d="M120 1300 L120 860 Q120 780 200 780 L880 780 Q960 780 960 860 L960 1300Z" fill="#7a4a2a"/>
      <path d="M170 1260 L170 880 Q170 830 220 830 L860 830 Q910 830 910 880 L910 1260Z" fill="#9a6238"/>
      <rect x="230" y="1010" width="270" height="110" rx="50" fill="#f4f1ea"/><rect x="580" y="1010" width="270" height="110" rx="50" fill="#f4f1ea"/>
      <rect x="-300" y="-300" width="1680" height="2400" fill="#0a0a30" opacity=".16" stroke="none"/>
    </g>`;
  }
  function yatakOn() {
    return `<g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round">
      <path id="yatakYorgan" fill="#5a8ac8"/>
      <g id="yatakDesen" fill="#8ab0e0" stroke="none">${Array.from({ length: 10 }, (_, i) => `<circle cx="${190 + (i % 5) * 170}" cy="${1260 + Math.floor(i / 5) * 110}" r="16"/>`).join("")}</g>
      <path d="M100 1420 Q540 1400 980 1420 L980 1640 Q540 1650 100 1640Z" fill="#7a4a2a"/>
      <rect x="140" y="1640" width="40" height="80" fill="#5a3a22"/><rect x="900" y="1640" width="40" height="80" fill="#5a3a22"/>
      <g id="nefesPuf" fill="#eef4ff" stroke-width="4" opacity="0"><circle cx="0" cy="0" r="26"/><circle cx="34" cy="-12" r="20"/><circle cx="62" cy="-2" r="14"/></g>
      ${yazi("nefesYazi", 330, 880, "FUUUH", 60, "#eef4ff", -8)}
      ${skalaSVG()}
    </g>`;
  }

  window.nefesKur = (ids, sahne) => {
    const arka = el("arkaNefes"), on = el("onNefes");
    const v = SAHNELER.includes(sahne);
    arka.style.display = on.style.display = v ? "" : "none";
    arka.innerHTML = ""; on.innerHTML = "";
    if (!v) return;
    if (sahne === "ev_cocuk") arka.innerHTML = cocukArka();
    if (sahne === "ev_mutfak") { arka.innerHTML = mutfakArka(); on.innerHTML = mutfakOn(); }
    if (sahne === "ev_yatak") { arka.innerHTML = yatakArka(); on.innerHTML = yatakOn(); }
  };

  // sinir skalası seviyesi: efekt adı → [başlangıç, bitiş] (efekt süresince yükselir)
  const SKALA = { skala_gir: [0.12, 0.2], skala_olc: [0.2, 0.28], gulmedi: [0.3, 0.55], badem: [0.55, 0.62], katir: [0.62, 0.74], su_ic: [0.74, 0.76],
                  uc_ses: [0.76, 0.86], icme: [0.86, 0.9], yapma: [0.92, 0.95], neyi: [0.95, 0.96], nefes: [0.96, 1.12] };
  function skalaCiz(a, ad, s, x, y) {
    const sk = el("skala"); if (!sk) return;
    const d = SKALA[ad];
    if (!d) { sk.setAttribute("opacity", 0); return; }
    const gir = ad === "skala_gir" ? ar(0.0, 0.4, s) : 1;
    const v = L2(d[0], d[1], ar(0.1, 1.2, s)), titre = v > 0.85 ? Math.sin(a.t * 40) * (v - 0.85) * 30 : 0;
    const aci = -90 + Math.min(1.08, v) * 180 + titre;
    sk.setAttribute("opacity", gir.toFixed(3));
    sk.setAttribute("transform", `translate(${x} ${y + (1 - gir) * 30}) scale(${(0.8 + 0.2 * gir).toFixed(3)}) rotate(${(v > 1 ? Math.sin(a.t * 30) * 3 : 0).toFixed(2)})`);
    el("skalaIbre").setAttribute("transform", `translate(0 40) rotate(${aci.toFixed(1)}) translate(0 -40)`);
    el("skalaBuhar").setAttribute("opacity", v > 0.98 ? 1 : 0);
    el("skalaBuhar").setAttribute("transform", `translate(0 ${-((a.t * 60) % 30).toFixed(1)})`);
  }
  const goster = (id, o, sc) => { const e = el(id); if (!e) return; e.setAttribute("opacity", o.toFixed(3));
    const m = e.getAttribute("transform").match(/translate\([^)]*\)/)[0]; e.setAttribute("transform", `${m} scale(${(sc ?? 1).toFixed(3)})`); };
  const pat = (s, t0) => { const u = (s - t0) / 0.55; return u < 0 || u > 1 ? [0, 1] : [u < 0.7 ? 1 : 1 - (u - 0.7) / 0.3, 0.5 + 0.7 * Math.min(1, u * 4) - 0.2 * Math.max(0, u * 4 - 1) / 3]; };

  // yatakta: baş yastıkta, gövde yorganın altında
  function yatir(r, x, y, S, egim) {
    r.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${egim.toFixed(1)}) scale(${S})`);
    r.bacakKok.forEach(b => b && (b.style.display = "none"));
  }

  window.nefesKare = (a, xi) => {
    const S = a.sahne, e = a.efekt || {}, s = e.t ?? 0, ad = e.ad, R = KARE_REF;
    if (S === "ev_cocuk") {
      [...el("cocukZ").children].forEach((z, i) => {
        const u = ((a.t * 0.5 + i / 3) % 1);
        z.setAttribute("x", (180 + u * 90 + Math.sin(u * 6 + i) * 10).toFixed(1)); z.setAttribute("y", (1150 - u * 200).toFixed(1));
        z.setAttribute("opacity", (Math.sin(u * Math.PI) * 0.9).toFixed(2));
      });
      el("cocukBattaniye").setAttribute("transform", `translate(0 ${(Math.sin(a.t * 1.6) * 3).toFixed(1)})`);
      return 0;
    }
    if (S === "ev_mutfak") {
      // ikisi masada oturur: hanım solda, koca sağda; bacaklar masanın altında
      for (const [id, x] of [["esi", 300], ["koca", 780]]) if (R[id]) {
        R[id].g.setAttribute("transform", `translate(${x} 1010) scale(.66)`);
        R[id].bacakKok.forEach(b => b && (b.style.display = "none"));
      }
      const k = R.koca;
      // telefonla video gönderme: video simgesi kocanın telefonundan hanımın telefonuna uçar
      const vid = el("mutfakVideo");
      if (ad === "video_gonder" || ad === "skala_gir") {
        const u = ad === "video_gonder" ? ((s * 0.8) % 1) : ar(0.0, 0.9, s);
        vid.setAttribute("opacity", (Math.sin(u * Math.PI) * 1).toFixed(2));
        vid.setAttribute("transform", `translate(${L2(720, 360, u).toFixed(1)} ${(1080 - Math.sin(u * Math.PI) * 220).toFixed(1)}) scale(${(0.8 + 0.4 * Math.sin(u * Math.PI)).toFixed(2)})`);
      } else vid.setAttribute("opacity", 0);
      // badem: koca kâseden alır, ağzına atar, çiğner; KITIR KUTUR
      ["kitir1", "kitir2", "gluk1", "gluk2", "gluk3"].forEach(id => goster(id, 0));
      if (k && (ad === "badem" || ad === "katir")) {
        const dongu = (s * 1.1) % 1, el2 = Math.sin(dongu * Math.PI);
        kolKoy(k.kolSag, L2(10, 150, el2), L2(-10, 128, el2));
        const [o1, c1] = pat((s * 1.1) % 1, 0.45), [o2, c2] = pat((s * 1.1) % 1, 0.6);
        goster("kitir1", o1, c1); goster("kitir2", o2, c2);
      }
      // su: bardak ağza kalkar; üç kez GLUK
      const bardak = el("mutfakBardak");
      let bx = 900, by = 1290, br = 0;
      if (k && (ad === "su_ic" || ad === "uc_ses")) {
        const kalk = ad === "su_ic" ? ar(0.2, 0.7, s) : 1;
        kolKoy(k.kolSag, L2(10, 146, kalk), L2(-10, 124, kalk));
        bx = L2(900, 840, kalk); by = L2(1290, 1110, kalk); br = L2(0, -55, kalk) + (ad === "uc_ses" ? Math.sin(s * 6) * 4 : 0);
        if (ad === "uc_ses") [["gluk1", 0.15], ["gluk2", 0.6], ["gluk3", 1.05]].forEach(([id, t0]) => { const [o, c] = pat(s, t0); goster(id, o, c); });
        el("mutfakSu").setAttribute("transform", `scale(1 ${ad === "uc_ses" ? Math.max(0.15, 1 - s * 0.5).toFixed(2) : 1})`);
      } else el("mutfakSu").setAttribute("transform", "");
      bardak.setAttribute("transform", `translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${br.toFixed(1)})`);
      skalaCiz(a, ad, s, 300, 600);
      return ad === "icme" && s < 0.4 ? 6 * (1 - s / 0.4) : 0;
    }
    if (S === "ev_yatak") {
      el("yatakSaatY").setAttribute("transform", `rotate(${(a.t * 2 + 40) % 360})`);
      el("yatakSaatK").setAttribute("transform", `rotate(${(a.t * 24) % 360})`);
      // koca solda yatar; hanım "esi_gel" ile sağdan gelip yatar
      const nefes = ad === "nefes" ? 1 : ad === "yapma" || ad === "neyi" ? 0.55 : 0.35;
      const nf = Math.sin(a.t * (ad === "nefes" ? 3.2 : 2.2));
      if (R.koca) yatir(R.koca, 380, 1062 + nf * 3, 0.5, -4);
      if (R.esi) {
        const gel = ad === "esi_gel" ? ar(0.35, 0.8, s) : ad === "yatak_tek" ? 0 : 1;
        R.esi.g.style.opacity = gel > 0.02 ? 1 : 0;
        yatir(R.esi, L2(1180, 700, gel), L2(980, 1072, gel), 0.5, L2(20, 4, gel));
      }
      const sag = nf * 22 * nefes;   // nefesle yorgan kabarır
      el("yatakYorgan").setAttribute("d", `M150 1180 Q330 ${1120 - sag} 540 1160 Q760 1150 930 1180 L960 1460 Q540 1500 120 1460Z`);
      el("yatakDesen").setAttribute("transform", `translate(0 ${(-sag * 0.5).toFixed(1)})`);
      const puf = el("nefesPuf");
      const pu = ad === "nefes" || ad === "yapma" || ad === "neyi" ? Math.max(0, nf) : 0;
      puf.setAttribute("opacity", (pu * (ad === "nefes" ? 1 : 0.6)).toFixed(2));
      puf.setAttribute("transform", `translate(${(440 + pu * 50).toFixed(1)} ${(1000 - pu * 40).toFixed(1)}) scale(${(0.6 + pu * (ad === "nefes" ? 0.9 : 0.4)).toFixed(2)})`);
      goster("nefesYazi", ad === "nefes" ? Math.max(0, nf) : 0, 0.8 + Math.max(0, nf) * 0.4);
      skalaCiz(a, ad, s, 740, 640);
      return ad === "nefes" && s > 1.0 ? 4 : 0;
    }
    return 0;
  };
})();
