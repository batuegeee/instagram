// "Araba mı kıymetli, ben mi?": Hüsnü, Nermin'e araba kapısının nasıl kapatılacağını gösterir.
// Tek sahne (kp_sokak): 035'teki kâğıt dokulu mahalle + kapısı açılıp kapanan yeni araba (metalik petrol yeşili).
// Grafik katmanlar: kapı yolu yayı + YAVAŞÇA, ✔ / ✖ rozetleri, GÜM patlaması, gürültü metresi, yaralı araba kalbi,
// sepya "geçen gün" hatırası (bulut çerçeve), kıymet terazisi (taç, ışıltı), sinek ve leke hayali.
// Replik numaraları bolumler/036-kapi senaryosuna göredir. sahne.html: kapiKur / kapiKare
(function () {
  const G = window.GL_ORTAK;
  const { yum, ar, L2, koy, kolKoy, goster, kamera, don, pp, rnd, C, CI, F } = G;
  const el = id => document.getElementById(id);
  const SAHNELER = ["kp_sokak"];
  const AX = 560, AY = 1296, AS = 1.25;          // arabanın dünya konumu ve ölçeği
  const MENTESE = -182;                            // ön kapı menteşesi (araba yerel x)

  function araba() {
    return `<g id="kpAraba" transform="translate(${AX} ${AY}) scale(${AS})">
      <ellipse cx="0" cy="66" rx="350" ry="22" fill="#3a2416" opacity=".25"/>
      <g id="kpGovde">
        <path ${C} d="M-200 -70 L-140 -200 Q-128 -222 -100 -222 L120 -222 Q150 -222 168 -196 L230 -70Z" fill="#eef2ee"/>
        <path ${CI} d="M10 -74 L10 -204 L116 -204 Q138 -204 150 -186 L204 -74Z" fill="#a8c8cc" opacity=".65"/>
        <path d="M30 -196 L56 -196 L30 -130Z" fill="#fff" opacity=".5"/>
        <path ${C} d="M-330 -10 Q-334 -64 -290 -72 L290 -72 Q330 -66 334 -16 L336 30 Q330 44 310 44 L-310 44 Q-332 44 -332 26Z" fill="#1f7a86"/>
        <path d="M-300 20 Q0 34 300 20 L310 40 L-310 40Z" fill="#0f4a52" opacity=".55"/>
        <path d="M-280 -60 L280 -60" stroke="#fff" stroke-width="7" opacity=".45" stroke-linecap="round"/>
        <path d="M-320 -28 L326 -28" stroke="#d8e8e4" stroke-width="6" opacity=".8"/>
        <rect ${CI} x="-346" y="10" width="40" height="22" rx="8" fill="#dfe3e6"/><rect ${CI} x="306" y="10" width="40" height="22" rx="8" fill="#dfe3e6"/>
        <ellipse ${CI} cx="-322" cy="-40" rx="12" ry="18" fill="#fff6c8"/><rect ${CI} x="314" y="-48" width="16" height="26" rx="4" fill="#e83a2a"/>
        <rect ${CI} x="60" y="-50" width="34" height="10" rx="4" fill="#dfe3e6"/>
        <!-- kapı boşluğu (kapı açılınca görünür) -->
        <g id="kpBosluk" opacity="0"><path d="M${MENTESE} 40 L${MENTESE} -70 L-176 -74 L-126 -190 Q-118 -204 -98 -204 L-4 -204 L-4 40Z" fill="#2a2420" stroke="#3a2416" stroke-width="5"/>
          <path d="M-120 30 L-110 -100 Q-100 -130 -70 -126 L-40 -120 L-50 30Z" fill="#8a4a2a"/><path d="M-150 -40 L-40 -40 L-44 10 L-154 10Z" fill="#a85a32"/></g>
        <!-- yaralı araba: lekeler -->
        <g id="kpLeke" opacity="0" fill="#6a4226" stroke="#3a2416" stroke-width="3">${[[-250, -20, 34], [120, -10, 40], [230, -40, 26], [-60, -150, 24], [60, 0, 20]].map(([x, y, r], i) =>
          `<path d="M${x - r} ${y} Q${x - r} ${y - r} ${x} ${y - r * 0.9} Q${x + r * 1.1} ${y - r} ${x + r} ${y} Q${x + r * 0.9} ${y + r * 0.8} ${x} ${y + r * 0.7} Q${x - r * 1.2} ${y + r} ${x - r} ${y}Z"/><circle cx="${x + r * 1.3}" cy="${y + r * 0.4}" r="${r * 0.22}"/>`).join("")}</g>
      </g>
      <!-- kapı -->
      <g id="kpKapi"><g id="kpKapiDis">
        <path ${C} d="M${MENTESE} -70 L-176 -74 L-126 -196 Q-118 -210 -98 -210 L-4 -210 L-4 -70Z" fill="#eef2ee"/>
        <path ${CI} d="M-170 -74 L-124 -186 Q-116 -200 -98 -200 L-14 -200 L-14 -74Z" fill="#a8c8cc" opacity=".8"/>
        <path d="M-150 -90 L-120 -180 L-96 -180 L-130 -90Z" fill="#fff" opacity=".45"/>
        <path ${C} d="M${MENTESE} -72 L-4 -72 L-4 40 L${MENTESE + 6} 40 Q${MENTESE} 10 ${MENTESE} -20Z" fill="#1f7a86"/>
        <path d="M${MENTESE} -28 L-4 -28" stroke="#d8e8e4" stroke-width="6"/>
        <path d="M${MENTESE + 10} -60 L-14 -60" stroke="#fff" stroke-width="6" opacity=".45" stroke-linecap="round"/>
        <rect ${CI} x="-70" y="-50" width="34" height="10" rx="4" fill="#dfe3e6"/></g>
        <g id="kpKapiIc" opacity="0"><path ${C} d="M${MENTESE} -72 L-4 -72 L-4 40 L${MENTESE + 6} 40 Q${MENTESE} 10 ${MENTESE} -20Z" fill="#9a9490"/>
          <rect ${CI} x="-150" y="-40" width="110" height="20" rx="10" fill="#6a625c"/><rect x="-170" y="0" width="150" height="26" rx="6" fill="#7e7670" stroke="#3a2416" stroke-width="3"/></g>
      </g>
      ${[-200, 200].map((x, i) => `<g class="teker" transform="translate(${x} 40)"><circle ${C} r="62" fill="#2a2420"/><g class="${i ? "" : "kpJantK"}"><circle r="40" fill="#cfd3d6" ${CI}/>
        <g>${[0, 72, 144, 216, 288].map(a => `<rect x="-4" y="-38" width="8" height="18" fill="#8a8a90" transform="rotate(${a})"/>`).join("")}<circle r="14" fill="#1f7a86" ${CI}/></g></g></g>`).join("")}
      <!-- araba kalbi (yaralı) -->
      <g id="kpKalp" opacity="0" transform="translate(0 -300)"><path ${C} d="M0 40 Q-70 -10 -56 -50 Q-40 -84 0 -56 Q40 -84 56 -50 Q70 -10 0 40Z" fill="#e8463a"/>
        <path d="M0 -56 L-10 -30 L8 -14 L-6 10 L0 40" stroke="#3a2416" stroke-width="6" fill="none"/>
        <g transform="rotate(-30)"><rect ${CI} x="-46" y="-14" width="92" height="28" rx="12" fill="#f2c8a0"/><rect x="-14" y="-10" width="28" height="20" fill="#e8b890"/></g></g>
    </g>
    <!-- fırlayan jant kapağı (dünya koordinatı) -->
    <g id="kpJantUcan" opacity="0"><circle r="${40 * AS}" fill="#cfd3d6" ${CI}/><circle r="${14 * AS}" fill="#1f7a86" ${CI}/></g>`;
  }

  function sokak() {
    return `<g id="kpSahne"><g id="kpKam">${G.evler()}${G.kedi("kpKedi", 990, 1110, 0.42)}
      ${araba()}
      <!-- kapı yolu yayı -->
      <g id="kpYay" opacity="0"><path d="" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="4 18" stroke-linecap="round"/><path class="uc" d="M0 -18 L28 0 L0 18Z" fill="#fff" stroke="#3a2416" stroke-width="4"/></g>
      <g id="kpKarAna"></g>
      <g id="kpSinek" opacity="0">${Array.from({ length: 7 }, (_, i) => `<g class="sn" data-i="${i}"><ellipse rx="9" ry="7" fill="#1a1a1a"/><ellipse cx="-6" cy="-9" rx="8" ry="5" fill="#fff" opacity=".8" stroke="#3a2416" stroke-width="2"/><ellipse cx="6" cy="-9" rx="8" ry="5" fill="#fff" opacity=".8" stroke="#3a2416" stroke-width="2"/></g>`).join("")}</g>
      ${G.patlama("kpGum", 440, 1020, "GÜM!", 74, "#fff", "#e8463a", 150)}
      ${G.patlama("kpKut", 440, 1020, "KÜT!", 74, "#3a2416", "#f2c744", 150)}
      <g id="kpTik" opacity="0" transform="translate(600 1160)"><text x="0" y="0" text-anchor="middle" ${F} font-size="46" fill="#fff" stroke="#3a2416" stroke-width="8" paint-order="stroke" font-style="italic">tık</text></g>
      ${G.etiket("kpYavas", 440, 930, "YAVAŞÇA...", 40, "#3a2416", "#fbf2e0", -4)}
      </g>
      <!-- ekran katmanları -->
      <g id="kpOnay" opacity="0" transform="translate(190 560)"><circle r="78" fill="#3aa84a" stroke="#fff" stroke-width="12"/><circle r="78" fill="none" stroke="#3a2416" stroke-width="5"/><path d="M-36 2 L-10 28 L40 -26" stroke="#fff" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g id="kpRet" opacity="0" transform="translate(190 560)"><circle r="78" fill="#e8463a" stroke="#fff" stroke-width="12"/><circle r="78" fill="none" stroke="#3a2416" stroke-width="5"/><path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke="#fff" stroke-width="20" stroke-linecap="round"/></g>
      <g id="kpMetre" opacity="0" transform="translate(905 470)"><rect x="-70" y="-30" width="140" height="470" rx="26" fill="#2a2420" opacity=".88" stroke="#fbf2e0" stroke-width="5"/>
        ${Array.from({ length: 10 }, (_, i) => `<rect class="mt" data-i="${i}" x="-44" y="${360 - i * 38}" width="88" height="30" rx="8" fill="${i < 4 ? "#3aa84a" : i < 7 ? "#f2c744" : "#e8463a"}" opacity=".15"/>`).join("")}
        <text x="0" y="12" text-anchor="middle" ${F} font-size="26" fill="#fbf2e0">dB</text><text class="mx" x="0" y="432" text-anchor="middle" ${F} font-size="30" fill="#e8463a" opacity="0">MAX!</text></g>
      <!-- sepya hatıra çerçevesi -->
      <g id="kpHatira" opacity="0"><path fill-rule="evenodd" d="M-20 -20 L1100 -20 L1100 1940 L-20 1940Z ${bulutYol(540, 1000, 470, 700, 28)}" fill="#f4e6c8" stroke="#3a2416" stroke-width="8"/>
        <g transform="translate(540 330) rotate(-3)"><rect x="-190" y="-44" width="380" height="80" rx="24" fill="#6a4226" stroke="#3a2416" stroke-width="5"/><text x="0" y="14" text-anchor="middle" ${F} font-size="40" fill="#fbf2e0">GEÇEN GÜN...</text></g></g>
      <!-- kıymet terazisi -->
      <g id="kpTerazi" opacity="0">
        <path fill-rule="evenodd" d="M-20 -20 L1100 -20 L1100 1940 L-20 1940Z ${bulutYol(540, 980, 500, 760, 30)}" fill="#2a2420" opacity=".55"/>
        <clipPath id="kpTrzKes"><path d="${bulutYol(540, 980, 500, 760, 30)}"/></clipPath>
        <g clip-path="url(#kpTrzKes)"><rect id="kpTrzZemin" x="0" y="0" width="1080" height="1920" fill="#b8c4e8"/>
          <g opacity=".35">${Array.from({ length: 18 }, (_, i) => { const a = i / 18 * Math.PI * 2; return `<path d="M540 900 L${(540 + Math.cos(a) * 1400).toFixed(0)} ${(900 + Math.sin(a) * 1400).toFixed(0)} L${(540 + Math.cos(a + 0.17) * 1400).toFixed(0)} ${(900 + Math.sin(a + 0.17) * 1400).toFixed(0)}Z" fill="#fff"/>`; }).join("")}</g>
          <rect x="0" y="1500" width="1080" height="500" fill="#000" opacity=".12"/>
          <path ${C} d="M500 1500 L580 1500 L560 1460 L520 1460Z" fill="#d8a838"/><rect ${C} x="528" y="700" width="24" height="770" fill="#e0b440"/>
          <g id="kpKiris"><rect ${C} x="200" y="686" width="680" height="28" rx="14" fill="#e0b440"/><circle ${C} cx="540" cy="700" r="30" fill="#f2c744"/>
            <g id="kpKefeSol" transform="translate(220 700)"><path d="M0 0 L-100 230 M0 0 L100 230" stroke="#3a2416" stroke-width="4"/><path ${C} d="M-140 230 L140 230 Q120 290 0 290 Q-120 290 -140 230Z" fill="#e0b440"/>
              <g transform="translate(0 196) scale(0.36)"><path ${C} d="M-200 -70 L-140 -200 Q-128 -222 -100 -222 L120 -222 Q150 -222 168 -196 L230 -70Z" fill="#eef2ee"/><path ${C} d="M-330 -10 Q-334 -64 -290 -72 L290 -72 Q330 -66 334 -16 L336 30 Q330 44 310 44 L-310 44 Q-332 44 -332 26Z" fill="#1f7a86"/><circle ${C} cx="-200" cy="40" r="60" fill="#2a2420"/><circle ${C} cx="200" cy="40" r="60" fill="#2a2420"/></g></g>
            <g id="kpKefeSag" transform="translate(860 700)"><path d="M0 0 L-100 230 M0 0 L100 230" stroke="#3a2416" stroke-width="4"/><g id="kpKarKefe"></g><path ${C} d="M-140 230 L140 230 Q120 290 0 290 Q-120 290 -140 230Z" fill="#e0b440"/>
              <g id="kpTac" opacity="0" transform="translate(0 -150)"><path ${C} d="M-50 20 L-56 -34 L-26 -4 L0 -46 L26 -4 L56 -34 L50 20Z" fill="#f2c744"/><circle cx="0" cy="-8" r="8" fill="#e8463a"/></g></g></g>
          <g id="kpIsilti" opacity="0">${[[760, 560], [960, 640], [700, 820], [990, 880]].map(([x, y]) => `<path class="is" d="M${x} ${y - 30} L${x + 8} ${y - 8} L${x + 30} ${y} L${x + 8} ${y + 8} L${x} ${y + 30} L${x - 8} ${y + 8} L${x - 30} ${y} L${x - 8} ${y - 8}Z" fill="#fff"/>`).join("")}</g>
          <g id="kpKarPanel"></g>
          <g id="kpKiymetli" opacity="0" transform="translate(540 470)"><rect x="-260" y="-56" width="520" height="96" rx="30" fill="#e8467a" stroke="#fff" stroke-width="6"/><text x="0" y="12" text-anchor="middle" ${F} font-size="50" fill="#fff">EN KIYMETLİ: SEN ♥</text></g>
        </g>
        <path fill="none" stroke="#fbf2e0" stroke-width="14" d="${bulutYol(540, 980, 500, 760, 30)}"/>
      </g></g>`;
  }
  // bulut kenarlı kapalı eğri (dalgalı elips)
  function bulutYol(cx, cy, rx, ry, n) {
    let d = "";
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
      if (!i) { d += `M${x.toFixed(1)} ${y.toFixed(1)}`; continue; }
      const am = (i - 0.5) / n * Math.PI * 2, qx = cx + Math.cos(am) * (rx + 38), qy = cy + Math.sin(am) * (ry + 38);
      d += ` Q${qx.toFixed(1)} ${qy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return d + "Z";
  }

  window.kapiKur = (ids, sahne) => {
    const kok = el("arkaKapi");
    const v = SAHNELER.includes(sahne);
    kok.style.display = v ? "" : "none";
    kok.innerHTML = "";
    if (!v) return;
    kok.innerHTML = sokak() + `<g id="kpDoku">${G.doku()}</g>`;
    for (const id of ["husnu", "nermin"]) if (el(id)) el("kpKarAna").appendChild(el(id));
  };

  // kapı açısı (derece; 0 kapalı, 75 açık) — replik ve repliğin başından geçen süreye göre
  function kapiAci(rp, s) {
    if (rp === 1) return L2(72, 0, ar(0.15, 1.25, s));
    if (rp === 2) return s < 0.35 ? L2(0, 72, ar(0, 0.3, s)) : L2(72, 0, ar(0.5, 1.3, s));
    if (rp === 3) return s < 1.6 ? L2(0, 72, ar(0, 0.4, s)) : L2(72, 0, ar(1.6, 1.72, s));
    if (rp === 5) return s < 0.7 ? L2(0, 82, ar(0.15, 0.32, s)) : L2(82, 0, ar(0.75, 0.86, s));
    return 0;
  }

  window.kapiKare = (a, xi) => {
    const S = a.sahne;
    if (!SAHNELER.includes(S)) return 0;
    const e = a.efekt || {}, s = e.t ?? 0, sure = e.sure || 2, t = a.t, R = KARE_REF, rp = a.replik || 0, u = Math.min(1, s / sure);
    let sars = 0;
    const hs = R.husnu, nr = R.nermin;
    const kedi = el("kpKedi");
    if (kedi) { kedi.querySelector(".kuyruk").setAttribute("transform", `rotate(${(Math.sin(t * 2.2) * 10).toFixed(1)} 50 0)`);
      const kirp = (t % 3.2) < 0.14; kedi.querySelector(".gz").setAttribute("opacity", kirp ? 0 : 1); kedi.querySelector(".gk").setAttribute("opacity", kirp ? 1 : 0); }
    document.querySelectorAll("#arkaKapi .camasir").forEach(c => { const i = +c.dataset.i; const m = c.getAttribute("transform").match(/translate\([^)]*\)/)[0];
      c.setAttribute("transform", `${m} rotate(${(Math.sin(t * 1.8 + i) * 5).toFixed(1)})`); });

    // ---- kapı ----
    const th = kapiAci(rp, s), rad = th * Math.PI / 180, cs = Math.cos(rad);
    el("kpKapi").setAttribute("transform", `translate(${MENTESE} 0) skewY(${(-th * 0.1).toFixed(2)}) scale(${Math.max(0.06, cs).toFixed(3)} ${(1 + th / 900).toFixed(3)}) translate(${-MENTESE} 0)`);
    el("kpKapiIc").setAttribute("opacity", ar(25, 55, th).toFixed(3));
    el("kpBosluk").setAttribute("opacity", ar(0, 8, th).toFixed(3));
    const kenarX = AX + (MENTESE + 178 * Math.max(0.06, cs)) * AS;     // kapının serbest kenarı (dünya x)
    // çarpma anı: araba sarsılır, jant kapağı fırlar
    const carpma = rp === 3 ? s - 1.72 : rp === 5 ? s - 0.86 : -1;
    const sok = carpma >= 0 ? Math.exp(-carpma * 5) : 0;
    el("kpGovde").setAttribute("transform", `translate(0 ${(Math.sin(carpma * 60) * 7 * sok).toFixed(1)}) rotate(${(Math.sin(carpma * 40) * 1.2 * sok).toFixed(2)})`);
    if (carpma >= 0 && carpma < 0.25) sars = 8;
    const jantU = rp === 3 && carpma >= 0 ? carpma : rp === 4 ? 1.4 + s : -1;
    const jk = el("kpJantUcan"), jp = jantU >= 0 ? Math.min(jantU, 2.2) : 0;
    jk.setAttribute("opacity", jantU >= 0 ? 1 : 0);
    jk.setAttribute("transform", `translate(${(AX - 200 * AS - jp * 260).toFixed(1)} ${(AY + 40 * AS - Math.max(0, 520 * jp - 420 * jp * jp) - 0).toFixed(1)}) rotate(${(-jp * 500).toFixed(0)})`);
    document.querySelector("#kpAraba .kpJantK").setAttribute("opacity", jantU >= 0 || rp > 4 ? 0 : 1);

    // ---- karakterler ----
    const gecmis = rp === 5;                 // sepya hatıra: yalnızca Nermin kapıda
    const terazi = (rp === 6 && s > 1.15) || rp === 7;
    const panel = el("kpKarPanel"), ana = el("kpKarAna");
    if (hs) {
      (rp === 7 ? panel : ana).appendChild(hs.g);
      hs.g.style.opacity = gecmis || (rp === 6 && terazi) ? 0 : 1;
      if (rp === 7) { koy(hs, "husnu", 380, 1600, 0.3); kolKoy(hs.kolSag, 120, 20); don(hs, 40, -8); }
      else {
        koy(hs, "husnu", 700, 1420, 0.36, Math.sin(t * 1.3) * 0.8);
        // kapıyı iterken sol kol kapının kenarına uzanır; çarparken geri kurup savurur
        if ((rp === 1 || rp === 2) && th > 2) { kolKoy(hs.kolSol, 80, 6); }
        if (rp === 3) { const kur = ar(0.5, 1.4, s) * (1 - ar(1.6, 1.75, s)); kolKoy(hs.kolSol, L2(80, 160, kur), L2(6, 50, kur)); }
        if (rp === 8) { kolKoy(hs.kolSol, 120, 40); kolKoy(hs.kolSag, 120, 40); }
        don(hs, -40, 4);
      }
    }
    if (nr) {
      (terazi ? panel : ana).appendChild(nr.g);
      nr.g.style.opacity = rp === 7 || terazi || true ? 1 : 1;
      if (terazi) {
        const [kx, ky] = kefeSag(rp, s);
        koy(nr, "nermin", kx, ky + 232, 0.2); don(nr, 0, 0);
      } else if (gecmis) {
        koy(nr, "nermin", Math.max(360, kenarX + 70), 1420, 0.34); kolKoy(nr.kolSol, 80, 6); don(nr, -40, 0);
      } else { koy(nr, "nermin", 190, 1424, 0.34); don(nr, 44, 0); }
    }

    // ---- kamera ----
    let fx = 500, fy = 1190, z = 1.2;
    if (rp === 2) { fx = L2(500, 520, u); fy = 1240; z = 1.5 + 0.05 * u; }
    if (rp === 3 || rp === 4) { fx = 520; fy = 1200; z = 1.25 + (rp === 4 ? 0.06 * u : 0); }
    if (rp === 5) { fx = 460; fy = 1230; z = 1.35; }
    if (rp === 6) { fx = 330; fy = 1160; z = 1.6; }
    if (rp === 8) { fx = 520; fy = 1200; z = 1.25 + 0.05 * u; }
    kamera("kpKam", fx, fy, z);
    el("kpKam").style.filter = gecmis ? "sepia(.85) saturate(.8) contrast(1.05)" : "";

    // ---- grafikler ----
    // kapı yolu yayı (yavaşça kapanış)
    const yay = el("kpYay"), yayO = rp === 1 ? ar(0.1, 0.3, s) * (1 - ar(1.2, 1.38, s)) : rp === 2 ? ar(0.45, 0.6, s) * (1 - ar(1.3, 1.45, s)) : 0;
    yay.setAttribute("opacity", yayO.toFixed(3));
    if (yayO > 0) {
      const hx = AX + MENTESE * AS, r0 = 178 * AS, pts = [];
      for (let k = 0; k <= 12; k++) { const aa = (72 - k * 6) * Math.PI / 180; pts.push(`${(hx + Math.cos(aa) * r0).toFixed(1)} ${(AY - 60 + Math.sin(aa) * r0 * 0.38).toFixed(1)}`); }
      yay.querySelector("path").setAttribute("d", "M" + pts.join(" L"));
      yay.querySelector(".uc").setAttribute("transform", `translate(${(hx + r0 + 10).toFixed(1)} ${(AY - 60).toFixed(1)}) rotate(-90)`);
    }
    goster("kpYavas", rp === 1 ? ar(0.2, 0.4, s) * (1 - ar(1.2, 1.38, s)) : 0, rp === 1 ? pp(ar(0.2, 0.6, s)) : 1);
    goster("kpTik", rp === 1 ? ar(1.2, 1.26, s) : rp === 2 ? ar(1.25, 1.3, s) * (1 - ar(1.4, 1.46, s)) : 0, 1 + 0.2 * Math.sin(t * 12));
    const onay = el("kpOnay"), onO = rp === 2 ? ar(1.1, 1.25, s) : 0;
    onay.setAttribute("opacity", onO.toFixed(3)); onay.setAttribute("transform", `translate(190 560) scale(${(rp === 2 ? pp(ar(1.1, 1.45, s)) : 1).toFixed(3)})`);
    const ret = el("kpRet"), reO = rp === 4 ? ar(0.1, 0.25, s) : 0;
    ret.setAttribute("opacity", reO.toFixed(3)); ret.setAttribute("transform", `translate(190 560) scale(${(rp === 4 ? pp(ar(0.1, 0.45, s)) : 1).toFixed(3)}) rotate(${rp === 4 ? Math.sin(t * 20) * 4 * (1 - ar(0.3, 0.8, s)) : 0})`);
    goster("kpGum", rp === 3 ? ar(1.72, 1.8, s) : rp === 4 ? 1 - ar(0.3, 0.5, s) : 0, rp === 3 ? pp(ar(1.72, 2.0, s)) : 1);
    goster("kpKut", rp === 5 ? ar(0.86, 0.92, s) * (1 - ar(sure - 0.2, sure, s)) : 0, rp === 5 ? pp(ar(0.86, 1.1, s)) : 1);
    // gürültü metresi
    const mt = el("kpMetre"), mO = rp === 3 ? ar(1.5, 1.7, s) : rp === 4 ? 1 - ar(sure - 0.3, sure, s) : 0;
    mt.setAttribute("opacity", mO.toFixed(3));
    const seviye = rp === 3 ? (s < 1.72 ? 1.5 : L2(1.5, 10, ar(1.72, 1.9, s))) : rp === 4 ? 10 - Math.abs(Math.sin(t * 9)) * 1.2 : 0;
    mt.querySelectorAll(".mt").forEach(r => r.setAttribute("opacity", +r.dataset.i < seviye ? 1 : 0.15));
    mt.querySelector(".mx").setAttribute("opacity", seviye > 9 && Math.sin(t * 14) > -0.3 ? 1 : 0);
    // yaralı araba kalbi
    const kalp = el("kpKalp"), kO = rp === 4 ? ar(0.5, 0.7, s) * (1 - ar(sure - 0.25, sure, s)) : 0;
    kalp.setAttribute("opacity", kO.toFixed(3)); kalp.setAttribute("transform", `translate(0 ${(-300 - 10 * Math.sin(t * 3)).toFixed(1)}) scale(${(rp === 4 ? pp(ar(0.5, 0.9, s)) : 1).toFixed(3)})`);
    // sepya hatıra çerçevesi
    el("kpHatira").setAttribute("opacity", (gecmis ? ar(0, 0.15, s) * (1 - ar(sure - 0.12, sure, s)) : 0).toFixed(3));
    // terazi
    el("kpTerazi").setAttribute("opacity", (terazi ? (rp === 6 ? ar(1.15, 1.35, s) : 1 - ar(sure - 0.15, sure, s)) : 0).toFixed(3));
    if (terazi) {
      const aci = teraziAci(rp, s);
      el("kpKiris").setAttribute("transform", `rotate(${aci.toFixed(2)} 540 700)`);
      const rr = aci * Math.PI / 180;
      el("kpKefeSol").setAttribute("transform", `translate(${(540 - 320 * Math.cos(rr)).toFixed(1)} ${(700 - 320 * Math.sin(rr)).toFixed(1)}) rotate(${(-aci).toFixed(2)})`);
      el("kpKefeSag").setAttribute("transform", `translate(${(540 + 320 * Math.cos(rr)).toFixed(1)} ${(700 + 320 * Math.sin(rr)).toFixed(1)}) rotate(${(-aci).toFixed(2)})`);
      const pembe = rp === 7 ? ar(0.2, 0.7, s) : 0;
      el("kpTrzZemin").setAttribute("fill", pembe > 0.5 ? "#f4b8cc" : "#b8c4e8");
      el("kpTac").setAttribute("opacity", (rp === 7 ? ar(0.6, 0.75, s) : 0).toFixed(3));
      el("kpTac").setAttribute("transform", `translate(0 ${(-150 + 8 * Math.sin(t * 5)).toFixed(1)}) scale(${(rp === 7 ? pp(ar(0.6, 0.95, s)) : 1).toFixed(3)})`);
      const is = el("kpIsilti"); is.setAttribute("opacity", (rp === 7 ? ar(0.6, 0.8, s) : 0).toFixed(3));
      is.querySelectorAll(".is").forEach((p, i) => p.setAttribute("opacity", (0.4 + 0.6 * Math.abs(Math.sin(t * 4 + i))).toFixed(2)));
      goster("kpKiymetli", rp === 7 ? ar(0.7, 0.85, s) : 0, rp === 7 ? pp(ar(0.7, 1.05, s)) : 1);
    }
    // sinek ve leke hayali
    const hayal = rp === 8 ? ar(0.9, 1.1, s) : 0;
    el("kpLeke").setAttribute("opacity", hayal.toFixed(3));
    const sn = el("kpSinek"); sn.setAttribute("opacity", hayal.toFixed(3));
    sn.querySelectorAll(".sn").forEach(f => { const i = +f.dataset.i, a2 = t * (3 + i * 0.4) + i;
      f.setAttribute("transform", `translate(${(AX - 150 + i * 60 + Math.cos(a2) * 60).toFixed(1)} ${(AY - 300 + Math.sin(a2 * 1.3) * 50 - (i % 3) * 30).toFixed(1)}) rotate(${(Math.sin(a2 * 3) * 30).toFixed(0)})`); });
    return sars;
  };
  // terazi kirişi eğimi (+: sağ kefe aşağı). rp6: araba ağır (sol aşağı); rp7: Nermin ağır basar.
  const teraziAci = (rp, s) => rp === 6 ? -14 + Math.sin(s * 6) * 1.2 : L2(-14, 16, ar(0.2, 0.7, s)) + Math.sin(s * 9) * 2 * (1 - ar(0.7, 1.2, s));
  function kefeSag(rp, s) { const rr = teraziAci(rp, s) * Math.PI / 180; return [540 + 320 * Math.cos(rr), 700 + 320 * Math.sin(rr)]; }
})();
