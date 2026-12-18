// "Çekiciyi dolmuş sandı": arabada uyuyakalan delikanlı, arabası çekiciye bağlanmış giderken
// çekicinin üstündeki numarayı arayıp "fırın köşede indir" der. Şoför (bıyıklı) yarım saattir
// arkasındaki arabanın neden selektör yapıp geçmediğini anlamaz.
// Çekimler: ck_genis (sokak, çekici + çekilen beyaz araba), ck_ic (çekilen arabanın içi, delikanlı),
// ck_kabin (çekici kabini, bıyıklı; arka camda çekilen araba), ck_ayna (yan ayna), ck_kenar (sağa çekiş).
// sahne.html: cekiciKur(ids, sahne), cekiciKare(a, xi)
(function () {
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const ar = (u0, u1, v) => yum((v - u0) / (u1 - u0));
  const L2 = (p, q, u) => p + (q - p) * u;
  const rnd = i => ((i * 9301 + 49297) % 233280) / 233280;
  const el = id => document.getElementById(id);
  const C = 'stroke="#2a1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'font-family="Baloo2EB, DejaVu Sans" font-weight="800"';
  const SARI = "#f4b81c", SARI2 = "#d99a10", BEYAZ = "#f4f2ec", BEYAZ2 = "#cfccc2";
  const TX0 = 1500, TY = 1900;      // çekicinin dünyadaki yeri (tekerlerin bastığı yol)
  const ACI = -7;                   // çekilen arabanın burun yukarı eğimi
  const PER = 2400;                 // arka plan tekrar boyu
  const HIZ = 520;                  // arka planın akma hızı (px/sn)

  // ---------------- sokak dünyası ----------------
  function bina(x, w, h, duvar, pencere, dukkan) {
    const y = 1330 - h;
    const satir = Math.floor((h - 260) / 130), sut = Math.max(2, Math.floor(w / 120));
    let p = "";
    for (let r = 0; r < satir; r++) for (let c = 0; c < sut; c++) {
      const px = x + 30 + c * ((w - 60) / sut), py = y + 50 + r * 130, pw = (w - 60) / sut - 30;
      p += `<rect x="${px.toFixed(0)}" y="${py}" width="${pw.toFixed(0)}" height="80" fill="${pencere}"/><path d="M${(px + pw / 2).toFixed(0)} ${py} L${(px + pw / 2).toFixed(0)} ${py + 80}" stroke-width="4"/>`;
    }
    const tabela = dukkan ? `<rect x="${x + 30}" y="${1330 - 250}" width="${w - 60}" height="70" fill="${dukkan[1]}"/><text x="${x + w / 2}" y="${1330 - 198}" text-anchor="middle" ${F} font-size="48" fill="#fff" stroke="none">${dukkan[0]}</text>
      <rect x="${x + 50}" y="${1330 - 170}" width="${w - 100}" height="170" fill="#9fd0ec"/><path d="M${x + w / 2} ${1330 - 170} L${x + w / 2} 1330" stroke-width="5"/>
      <path d="M${x + 20} ${1330 - 180} L${x + w - 20} ${1330 - 180} L${x + w - 50} ${1330 - 130} L${x + 50} ${1330 - 130}Z" fill="${dukkan[2]}"/>` :
      `<rect x="${x + w * 0.4}" y="${1330 - 170}" width="${w * 0.2}" height="170" fill="#6a4a30"/>`;
    return `<g ${C}><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${duvar}"/><rect x="${x - 10}" y="${y - 24}" width="${w + 20}" height="28" fill="#00000030" stroke="none"/>${p}${tabela}</g>`;
  }
  function seritBinalar() {   // bir periyotluk bina sırası (x: 0..PER)
    return bina(0, 420, 900, "#e8a878", "#bfe0f4") + bina(440, 380, 1150, "#c8b8a0", "#d8eef8") +
      bina(840, 460, 760, "#f2d6a8", "#bfe0f4", ["FIRIN", "#c0502a", "#e8c070"]) + bina(1320, 400, 1050, "#a8c0c8", "#e8f4f8") +
      bina(1740, 300, 820, "#e0c8d8", "#bfe0f4", ["BAKKAL", "#3a7a4a", "#9ad0a0"]) + bina(2060, 330, 980, "#d8c088", "#d8eef8");
  }
  function sokak() {
    const kopya = f => [-1, 0, 1, 2].map(k => `<g transform="translate(${k * PER} 0)">${f}</g>`).join("");
    return `<rect x="-2000" y="-1600" width="8000" height="3000" fill="url(#ckGok)"/>
      <circle cx="2600" cy="-300" r="130" fill="#ffe58a"/><circle cx="2600" cy="-300" r="210" fill="#ffe58a" opacity=".25"/>
      <g id="ckUzak" opacity=".55">${kopya(`<g transform="translate(0 -260) scale(1 1.15)">${seritBinalar()}</g>`)}</g>
      <g id="ckBina">${kopya(seritBinalar())}</g>
      <rect x="-2000" y="1330" width="8000" height="200" fill="#d4d0c8"/>
      <g id="ckKaldirim" stroke="#b8b2a8" stroke-width="5">${Array.from({ length: 100 }, (_, i) => `<line x1="${-2000 + i * 120}" y1="1330" x2="${-2040 + i * 120}" y2="1530"/>`).join("")}</g>
      <g id="ckDirek">${Array.from({ length: 8 }, (_, i) => `<g transform="translate(${-2000 + i * 1200} 1330)" ${C}><rect x="-10" y="-520" width="20" height="520" fill="#5a5e68"/><path d="M0 -520 Q0 -560 60 -560 L120 -560" fill="none" stroke="#5a5e68" stroke-width="14"/><rect x="100" y="-572" width="70" height="26" rx="8" fill="#ffe9a0"/></g>`).join("")}</g>
      <rect x="-2000" y="1520" width="8000" height="36" fill="#a8a29a"/><rect x="-2000" y="1556" width="8000" height="900" fill="#6a6e78"/>
      <g id="ckSerit" fill="#f4f1ea">${Array.from({ length: 50 }, (_, i) => `<rect x="${-2000 + i * 260}" y="2060" width="150" height="22" rx="6"/>`).join("")}</g>
      <rect x="-2000" y="2300" width="8000" height="120" fill="#a8a29a"/><rect x="-2000" y="2420" width="8000" height="200" fill="#d4d0c8"/><rect x="-2000" y="2620" width="8000" height="2000" fill="#8cc870"/>`;
  }
  const teker = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#1c1c22"/><g class="teker"><circle r="${r * 0.55}" fill="#c8ccd4"/>
      ${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * r * 0.33).toFixed(0)}" cy="${(Math.sin(a * Math.PI / 180) * r * 0.33).toFixed(0)}" r="${(r * 0.09).toFixed(0)}" fill="#7a7e88"/>`).join("")}<circle r="${r * 0.13}" fill="#5a5e68"/></g></g>`;
  // çekici (yerel: yol hizası y=0, burun sağa)
  function cekici() {
    return `<g ${C}>
      <!-- vinç kolu + kaldırma çatalı -->
      <path d="M-420 -330 L-640 -560 L-600 -590 L-360 -340Z" fill="${SARI2}"/>
      <path d="M-620 -575 L-760 -300" stroke="#2a2a30" stroke-width="10" fill="none"/>
      <path d="M-560 -250 L-800 -230 L-800 -195 L-560 -200Z" fill="#3a3a42"/>
      <!-- kasa -->
      <rect x="-580" y="-360" width="790" height="150" rx="10" fill="${SARI}"/>
      <rect x="-580" y="-372" width="790" height="26" rx="8" fill="${SARI2}"/>
      <g stroke="none"><rect x="-540" y="-330" width="700" height="90" rx="10" fill="#2a2a30"/>
        <text x="-190" y="-268" text-anchor="middle" ${F} font-size="56" fill="${SARI}" letter-spacing="4">7/24 ÇEKİCİ</text></g>
      <!-- kabin -->
      <path fill-rule="evenodd" d="M200 -180 L200 -640 Q200 -680 240 -680 L520 -680 Q580 -680 600 -620 L640 -400 L640 -180Z M240 -630 L500 -630 Q536 -630 548 -590 L578 -420 L240 -420Z" fill="${SARI}"/>
      <path d="M240 -630 L500 -630 Q536 -630 548 -590 L578 -420 L240 -420Z" fill="#20252c"/>
      <path d="M240 -630 L500 -630 Q536 -630 548 -590 L578 -420 L240 -420Z" fill="#9fd0ec" fill-opacity=".3"/>
      <g id="ckSoforMini"><circle cx="420" cy="-500" r="48" fill="#d9a06e"/><path d="M372 -520 Q380 -570 430 -572 Q474 -566 470 -520Z" fill="#4a3a2a"/><path d="M400 -478 Q420 -466 446 -478" stroke="#14100c" stroke-width="12" fill="none"/></g>
      <path d="M260 -610 L320 -610 L268 -470Z" fill="#fff" opacity=".3" stroke="none"/>
      <rect x="240" y="-400" width="360" height="200" rx="10" fill="${SARI2}"/>
      <g stroke="none"><text x="420" y="-318" text-anchor="middle" ${F} font-size="54" fill="#2a1a10">ÇEKİCİ</text>
        <text x="420" y="-248" text-anchor="middle" ${F} font-size="38" fill="#2a1a10">0555 000 00 00</text></g>
      <path d="M630 -420 Q820 -420 860 -350 L880 -190 L630 -180Z" fill="${SARI}"/>
      <rect id="ckSinyal" x="840" y="-300" width="34" height="34" rx="8" fill="#ffb020"/>
      <circle cx="840" cy="-350" r="30" fill="#fff6b0"/><rect x="600" y="-200" width="310" height="50" rx="18" fill="#c8ccd4"/>
      <!-- tepe lambası -->
      <rect x="320" y="-712" width="160" height="34" rx="10" fill="#5a5e68"/>
      <g id="ckTepe"><path d="M350 -712 L360 -770 L440 -770 L450 -712Z" fill="#ff9a1a"/><ellipse id="ckTepeIsik" cx="400" cy="-742" rx="140" ry="70" fill="#ffb84a" opacity=".4" stroke="none"/></g>
      <!-- çamurluk + tekerler -->
      <path d="M-500 -200 Q-500 -330 -360 -330 Q-220 -330 -220 -200Z" fill="${SARI2}"/><path d="M300 -180 Q300 -320 440 -320 Q580 -320 580 -180Z" fill="${SARI2}"/>
      ${teker(-360, -110, 110)}${teker(440, -110, 110)}</g>`;
  }
  // çekilen beyaz araba (yerel: arka teker yol hizasında orijin, burun sağa)
  function araba() {
    return `<g ${C}>
      <path d="M-170 -120 L-180 -250 Q-170 -280 -120 -290 L-10 -300 L90 -440 Q110 -460 150 -460 L400 -460 Q440 -460 460 -430 L560 -300 L760 -280 Q800 -270 800 -230 L800 -130 Q800 -110 780 -110 L-150 -110Z" fill="${BEYAZ}"/>
      <path d="M20 -300 L110 -430 L240 -430 L240 -300Z" fill="#9fd0ec"/><path d="M270 -430 L410 -430 Q430 -430 444 -410 L520 -300 L270 -300Z" fill="#9fd0ec"/>
      <g id="ckArabaIcMini"><circle cx="330" cy="-360" r="44" fill="#efbf98"/><path d="M286 -372 Q290 -420 336 -420 Q378 -416 376 -372 Q360 -392 330 -388 Q300 -392 286 -372Z" fill="#3a2414"/>
        <circle cx="348" cy="-364" r="6" fill="#1a1410" stroke="none"/><rect x="362" y="-382" width="16" height="40" rx="5" fill="#2a2a30" stroke-width="3"/>
        <g id="ckMiniEl"><path d="M290 -320 L250 -400" stroke="#efbf98" stroke-width="18"/><circle cx="246" cy="-410" r="18" fill="#efbf98"/></g></g>
      <path d="M20 -300 L110 -430 L240 -430 L240 -300Z M270 -430 L410 -430 Q430 -430 444 -410 L520 -300 L270 -300Z" fill="none"/>
      <path d="M-160 -200 L780 -200" stroke="#cfccc2" stroke-width="8"/>
      <rect x="250" y="-240" width="40" height="12" rx="5" fill="#a8a49a" stroke-width="3"/>
      <rect x="770" y="-260" width="34" height="50" rx="10" fill="#fff6b0" id="ckFarYan"/><rect x="-186" y="-250" width="26" height="50" rx="8" fill="#e3242b"/>
      <rect x="-200" y="-150" width="140" height="44" rx="14" fill="#c8ccd4"/><rect x="700" y="-150" width="120" height="44" rx="14" fill="#c8ccd4"/>
      <path d="M-120 -110 Q-120 -230 0 -230 Q120 -230 120 -110Z" fill="${BEYAZ2}"/><path d="M480 -110 Q480 -230 600 -230 Q720 -230 720 -110Z" fill="${BEYAZ2}"/>
      ${teker(0, -85, 85)}${teker(600, -85, 85)}
      <g id="ckFarIsik" opacity="0" stroke="none"><path d="M800 -235 L1100 -330 L1100 -140Z" fill="#fff6b0" opacity=".7"/><circle cx="790" cy="-235" r="60" fill="#fffbe0"/></g></g>`;
  }
  // önden görünüş: beyaz araba (arka camdan / aynadan görünen), merkez (0,0), içinde el sallayan delikanlı
  function arabaOn(id) {
    return `<g id="${id}" ${C}>
      <path d="M-300 120 L-280 -60 Q-270 -110 -200 -120 L200 -120 Q270 -110 280 -60 L300 120Z" fill="${BEYAZ}"/>
      <path d="M-220 -110 L-170 -300 Q-160 -330 -120 -330 L120 -330 Q160 -330 170 -300 L220 -110Z" fill="${BEYAZ}"/>
      <path d="M-196 -120 L-150 -290 L150 -290 L196 -120Z" fill="#7ab8dc"/>
      <g class="icAdam"><path d="M-110 -120 Q-100 -170 -40 -176 Q20 -170 30 -120Z" fill="#3a6a4a"/>
        <circle cx="-40" cy="-215" r="44" fill="#efbf98"/><path d="M-84 -226 Q-80 -272 -36 -272 Q6 -268 4 -226 Q-14 -246 -40 -242 Q-66 -246 -84 -226Z" fill="#3a2414"/>
        <circle cx="-56" cy="-216" r="6" fill="#1a1410" stroke="none"/><circle cx="-24" cy="-216" r="6" fill="#1a1410" stroke="none"/><path class="agz" d="M-52 -194 Q-40 -184 -28 -194" fill="none" stroke-width="4"/>
        <rect x="-10" y="-236" width="16" height="40" rx="5" fill="#2a2a30" stroke-width="3"/>
        <g class="el"><path d="M60 -130 L90 -220" stroke="#efbf98" stroke-width="22"/><circle cx="94" cy="-232" r="22" fill="#efbf98"/></g></g>
      <path d="M-196 -120 L-150 -290 L150 -290 L196 -120Z" fill="#fff" fill-opacity=".12"/><path d="M-170 -150 L-130 -270 L-100 -270 L-140 -150Z" fill="#fff" opacity=".35" stroke="none"/>
      <rect x="-150" y="-40" width="300" height="80" rx="14" fill="#3a3a42"/><g stroke="#8a8e98" stroke-width="5">${[-120, -80, -40, 0, 40, 80, 120].map(x => `<line x1="${x}" y1="-30" x2="${x}" y2="30"/>`).join("")}</g>
      <g class="far">${[-1, 1].map(k => `<rect x="${k > 0 ? 170 : -260}" y="-50" width="90" height="56" rx="16" fill="#fff6b0"/>`).join("")}</g>
      <rect x="-90" y="60" width="180" height="46" rx="6" fill="#fff"/><text x="0" y="96" text-anchor="middle" ${F} font-size="34" fill="#1a1a22" stroke="none">TS 2026</text>
      <g class="isik" opacity="0" stroke="none">${[-1, 1].map(k => `<circle cx="${k * 215}" cy="-22" r="110" fill="#fffbe0" opacity=".85"/><circle cx="${k * 215}" cy="-22" r="220" fill="#fff6b0" opacity=".35"/>
        ${Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<path d="M${k * 215} -22 L${(k * 215 + Math.cos(a - 0.08) * 320).toFixed(0)} ${(-22 + Math.sin(a - 0.08) * 320).toFixed(0)} L${(k * 215 + Math.cos(a + 0.08) * 320).toFixed(0)} ${(-22 + Math.sin(a + 0.08) * 320).toFixed(0)}Z" fill="#fff6b0" opacity=".5"/>`; }).join("")}`).join("")}</g></g>`;
  }
  // ---------------- iç mekânlar (ekran koordinatı) ----------------
  function seritManzara(id, y0, h, kucuk) {   // arka camdan akan şehir şeridi
    const k = kucuk || 0.32;
    return `<g id="${id}"><rect x="-200" y="${y0}" width="1480" height="${h}" fill="url(#ckGok)"/>
      <g class="akan">${[-1, 0, 1, 2, 3].map(i => `<g transform="translate(${i * PER * k} ${y0 + h * 0.72 - 1330 * k}) scale(${k})">${seritBinalar()}</g>`).join("")}</g>
      <rect x="-200" y="${y0 + h * 0.72}" width="1480" height="${h * 0.3}" fill="#6a6e78"/>
      <g class="yolCizgi" fill="#f4f1ea">${Array.from({ length: 14 }, (_, i) => `<rect x="${-200 + i * 160}" y="${y0 + h * 0.86}" width="90" height="10" rx="4"/>`).join("")}</g></g>`;
  }
  function direksiyon(y) {
    return `<g ${C}><path d="M-200 ${y + 140} Q540 ${y - 40} 1280 ${y + 140} L1280 2200 L-200 2200Z" fill="#2a2a30"/>
      <path d="M-200 ${y + 140} Q540 ${y - 40} 1280 ${y + 140}" fill="none" stroke="#4a4a52" stroke-width="16"/>
      <ellipse cx="540" cy="${y + 120}" rx="400" ry="170" fill="none" stroke="#2a1a10" stroke-width="64"/>
      <ellipse cx="540" cy="${y + 120}" rx="400" ry="170" fill="none" stroke="#3a3a42" stroke-width="48"/>
      <path d="M140 ${y + 120} L940 ${y + 120}" stroke="#3a3a42" stroke-width="40"/><ellipse cx="540" cy="${y + 140}" rx="90" ry="60" fill="#3a3a42"/></g>`;
  }
  // direksiyonu kavrayan el (parmaklar jantın üstünde)
  function tutan(id, ten) {
    return `<g id="${id}" transform="translate(740 1353) rotate(14)" stroke="#2a1a10" stroke-width="5" stroke-linejoin="round">
      ${[-30, -10, 10, 30].map(x => `<rect x="${x - 11}" y="-30" width="22" height="54" rx="11" fill="${ten}"/>`).join("")}
      <path d="M-44 -22 Q-48 -44 -20 -46 L30 -46 Q48 -44 44 -22Z" fill="${ten}"/></g>`;
  }
  // sağ kolu (aynalı) omuzdan hedef noktaya uzatır: iki parçalı ters kinematik
  function kolHedef(r, id, hx, hy, sc, ex, ey) {
    if (!r) return;
    const k = KARAKTERLER[id], om = k.omuz || 118;
    const dx = (ex - hx) / sc - om, dy = (ey - hy) / sc - 245;      // omuza göre: dışa (+x), aşağı (+y)
    const L1 = 165, L2 = 182, d = Math.min(L1 + L2 - 1, Math.hypot(dx, dy));
    const t2 = Math.acos(Math.max(-1, Math.min(1, (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2))));
    const taban = Math.atan2(dx, dy), ofs = Math.atan2(L2 * Math.sin(t2), L1 + L2 * Math.cos(t2));
    const a1 = (taban + ofs) * 180 / Math.PI, a2 = -t2 * 180 / Math.PI;
    r.kolSag.ust.setAttribute("transform", `rotate(${a1.toFixed(1)})`);
    r.kolSag.alt.setAttribute("transform", `translate(0 165) rotate(${a2.toFixed(1)})`);
  }
  function icArac() {   // çekilen arabanın içi: delikanlı koltukta, arkasında arka cam
    return `<g id="ckIc">
      <rect x="-200" y="-200" width="1480" height="2320" fill="#4a4540"/>
      <clipPath id="ckIcCam"><path d="M150 330 Q160 250 260 240 L820 240 Q920 250 930 330 L960 820 L120 820Z"/></clipPath>
      <g clip-path="url(#ckIcCam)">${seritManzara("ckIcManzara", 230, 600, 0.3)}<g opacity=".2"><rect x="0" y="0" width="1080" height="1000" fill="#9fd0ec"/></g></g>
      <path d="M150 330 Q160 250 260 240 L820 240 Q920 250 930 330 L960 820 L120 820Z" fill="none" ${C} stroke-width="18"/>
      <path d="M-200 -200 L1280 -200 L1280 200 Q540 120 -200 200Z" fill="#5a544c" ${C}/>
      <path d="M-200 200 L130 260 L90 1500 L-200 1500Z M1280 200 L950 260 L990 1500 L1280 1500Z" fill="#3a3530" ${C}/>
      <!-- koltuk -->
      <path d="M220 1700 L250 820 Q260 700 400 690 L680 690 Q820 700 830 820 L860 1700Z" fill="#7a5a3a" ${C}/>
      <path d="M380 700 L390 560 Q400 500 540 498 Q680 500 690 560 L700 700Z" fill="#8a6a48" ${C}/>
      <g stroke="#5a4028" stroke-width="6" fill="none">${[880, 1060, 1240, 1420].map(y => `<path d="M270 ${y} Q540 ${y - 30} 810 ${y}"/>`).join("")}</g>
      <g id="ckKarY"></g>
      <g id="ckIcDir">${direksiyon(1380)}${tutan("ckElY", "#efbf98")}</g>
      <!-- dikiz aynası + koku ağacı -->
      <g ${C}><rect x="420" y="40" width="240" height="70" rx="20" fill="#2a2a30"/><rect x="436" y="52" width="208" height="46" rx="12" fill="#8ab0c4"/>
        <g id="ckKoku" transform="translate(540 110)"><path d="M0 0 L0 60" stroke="#ddd" stroke-width="4"/><path d="M0 60 L-34 120 L-14 120 L-40 170 L40 170 L14 120 L34 120Z" fill="#4aa84a"/></g></g>
      <g id="ckZzz" opacity="0">${[0, 1, 2].map(i => `<text class="z" data-i="${i}" x="0" y="0" ${F} font-size="${70 + i * 24}" fill="#fff" stroke="#2a1a10" stroke-width="8" paint-order="stroke">Z</text>`).join("")}</g></g>`;
  }
  function kabin() {   // çekici kabini: bıyıklı, arkasındaki camdan çekilen beyaz araba
    return `<g id="ckKabin">
      <rect x="-200" y="-200" width="1480" height="2320" fill="#c88a18"/>
      <clipPath id="ckKbCam"><rect x="130" y="250" width="820" height="560" rx="50"/></clipPath>
      <g clip-path="url(#ckKbCam)">${seritManzara("ckKbManzara", 240, 580, 0.28)}
        <g id="ckKbAraba" transform="translate(540 760) scale(.95)">${arabaOn("ckOn1")}</g>
        <path d="M80 800 L1000 800 L1000 900 L80 900Z" fill="#3a3a42"/><path d="M380 800 L700 800 L660 700 L420 700Z" fill="#2a2a30"/>
        <rect x="0" y="0" width="1080" height="1000" fill="#9fd0ec" opacity=".14"/></g>
      <rect x="130" y="250" width="820" height="560" rx="50" fill="none" ${C} stroke-width="20"/>
      <path d="M190 280 L300 280 L200 520Z" fill="#fff" opacity=".18"/>
      <path d="M-200 -200 L1280 -200 L1280 190 Q540 130 -200 190Z" fill="#a87010" ${C}/>
      <rect id="ckTepeYansima" x="-200" y="-200" width="1480" height="420" fill="#ff9a1a" opacity="0"/>
      <path d="M-200 190 L110 250 L80 1500 L-200 1500Z M1280 190 L970 250 L1000 1500 L1280 1500Z" fill="#a87010" ${C}/>
      <g ${C}><rect x="-60" y="900" width="190" height="300" rx="30" fill="#8a5a10"/><text x="35" y="1060" text-anchor="middle" ${F} font-size="40" fill="#ffd56a" stroke="none" transform="rotate(-90 35 1060)">ÇEKİCİ</text></g>
      <!-- koltuk -->
      <path d="M220 1700 L250 840 Q260 720 400 710 L680 710 Q820 720 830 840 L860 1700Z" fill="#3a3a42" ${C}/>
      <path d="M380 720 L390 590 Q400 530 540 528 Q680 530 690 590 L700 720Z" fill="#4a4a52" ${C}/>
      <g stroke="#2a2a30" stroke-width="6" fill="none">${[900, 1080, 1260, 1440].map(y => `<path d="M270 ${y} Q540 ${y - 30} 810 ${y}"/>`).join("")}</g>
      <g id="ckKarD"></g>
      ${direksiyon(1380)}${tutan("ckElD", "#d9a06e")}
      <g ${C}><rect x="740" y="1560" width="230" height="130" rx="16" fill="#1a1a22"/><text x="855" y="1640" text-anchor="middle" ${F} font-size="38" fill="#4aff8a" stroke="none">90 km</text></g>
      <g id="ckKbKoku" transform="translate(220 230)" ${C}><path d="M0 0 L0 60" stroke="#ddd" stroke-width="4"/><path d="M0 60 L-34 120 L-14 120 L-40 170 L40 170 L14 120 L34 120Z" fill="#e8c020"/></g></g>`;
  }
  function ayna() {   // yan ayna yakın çekim
    return `<g id="ckAyna">
      <rect x="-200" y="-200" width="1480" height="2320" fill="#8ab0c8"/>
      <g id="ckAynaArka" opacity=".55">${seritManzara("ckAyManzara", 200, 1300, 0.6)}</g>
      <rect x="-200" y="-200" width="1480" height="2320" fill="#fff" opacity=".15"/>
      <g ${C}><path d="M-200 1500 L1280 1380 L1280 2200 L-200 2200Z" fill="${SARI}"/><path d="M-200 1560 L1280 1440" stroke="${SARI2}" stroke-width="14"/>
        <text x="340" y="1790" ${F} font-size="110" fill="#2a1a10" stroke="none" transform="rotate(-5 340 1790)">ÇEKİCİ</text>
        <path d="M720 1430 L840 1200 L900 1210 L800 1420Z" fill="#2a2a30"/></g>
      <g id="ckAynaG" transform="translate(540 820)">
        <clipPath id="ckAyK"><rect x="-330" y="-430" width="660" height="820" rx="70"/></clipPath>
        <g clip-path="url(#ckAyK)"><rect x="-400" y="-500" width="800" height="1000" fill="url(#ckGok)"/>
          <g transform="translate(-540 -480) scale(.5)" opacity=".8"><g class="akan">${[-1, 0, 1, 2].map(i => `<g transform="translate(${i * PER} 0)">${seritBinalar()}</g>`).join("")}</g></g>
          <path d="M-400 200 L400 200 L400 500 L-400 500Z" fill="#6a6e78"/>
          <path d="M-60 200 L60 200 L240 500 L-240 500Z" fill="#7a7e88"/>
          <g class="yolCizgi" fill="#f2c744">${[0, 1, 2, 3].map(i => `<rect class="yc" data-i="${i}" x="-8" y="0" width="16" height="40"/>`).join("")}</g>
          <g id="ckAyArabaK" transform="translate(0 210) scale(1.05)">${arabaOn("ckOn2")}</g>
          <rect id="ckAyFlas" x="-400" y="-500" width="800" height="1000" fill="#fffbe0" opacity="0"/>
          <path d="M-330 -430 L-120 -430 L-330 -60Z" fill="#fff" opacity=".18"/></g>
        <rect x="-330" y="-430" width="660" height="820" rx="70" fill="none" stroke="#1a1a22" stroke-width="44"/>
        <rect x="-330" y="-430" width="660" height="820" rx="70" fill="none" stroke="#2a1a10" stroke-width="6"/>
        <text x="0" y="360" text-anchor="middle" ${F} font-size="24" fill="#fff" stroke="none" opacity=".85">AYNADAKİ NESNELER GÖRÜNDÜĞÜNDEN YAKINDIR</text></g></g>`;
  }
  const yazi = (id, x, y, t, fs, renk, rot) => `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><text x="0" y="0" text-anchor="middle" ${F} font-size="${fs}" fill="${renk}" stroke="#2a1a10" stroke-width="${Math.round(fs / 9)}" paint-order="stroke" transform="rotate(${rot})">${t}</text></g>`;

  window.cekiciKur = (ids, sahne) => {
    const arka = el("arkaCekici");
    arka.style.display = sahne === "cekici" ? "" : "none";
    arka.innerHTML = "";
    if (sahne !== "cekici") return;
    arka.innerHTML = `<defs><linearGradient id="ckGok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2b46a"/><stop offset=".5" stop-color="#f8d8a0"/><stop offset="1" stop-color="#fbe8c4"/></linearGradient>
      <g id="ckDunya">${sokak()}<g id="ckArabaK">${araba()}</g><g id="ckCekiciK">${cekici()}</g>
        <g id="ckToz">${Array.from({ length: 8 }, () => `<circle class="tz" r="30" fill="#e8e2d6" opacity="0"/>`).join("")}</g></g></defs>
      <rect x="-200" y="-200" width="1480" height="2320" fill="#1a1a22"/>
      <g id="ckGenis"><clipPath id="ckK0"><rect x="0" y="0" width="1080" height="1920"/></clipPath><g clip-path="url(#ckK0)"><use id="ckU0" href="#ckDunya"/></g></g>
      ${icArac()}${kabin()}${ayna()}
      <g id="ckUI">${yazi("ckSoruUnlem", 760, 520, "?!", 170, "#f2c744", 8)}${yazi("ckSoru", 780, 520, "?", 190, "#f2c744", 10)}
        ${yazi("ckSelektor", 540, 300, "SELEKTÖR!", 110, "#fff6b0", -6)}${yazi("ckDolmus", 540, 330, "DOLMUŞ?!", 120, "#f2c744", -6)}</g>
      <rect id="ckFlas" x="-200" y="-200" width="1480" height="2320" fill="#fff" opacity="0"/>`;
    if (el("safi")) el("ckKarY").appendChild(el("safi"));
    if (el("biyikli")) el("ckKarD").appendChild(el("biyikli"));
  };

  function yerles(r, id, hx, hy, sc, egim = 0) {   // kafa merkezi (hx, hy), bacaklar gizli (oturuyor)
    if (!r) return;
    const k = KARAKTERLER[id];
    r.g.setAttribute("transform", `translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${egim.toFixed(2)}) scale(${sc})`);
    r.bacakKok.forEach(b => b && (b.style.display = "none"));
    const ox = k.kalca > 700 ? 78 : 62;
    r.bacakKok[0].setAttribute("transform", `translate(${-ox} ${k.kalca})`); r.bacakKok[1].setAttribute("transform", `translate(${ox} ${k.kalca})`);
  }
  const bebek = (r, bx, by, sc = 1) => r && r.gozler.forEach(gz => gz.bebek.setAttribute("transform", `translate(${bx} ${by}) translate(${gz.cx} ${gz.cy}) scale(${sc}) translate(${-gz.cx} ${-gz.cy})`));
  const goster = (id, o, sc = 1) => { const e = el(id); if (!e) return; e.setAttribute("opacity", Math.max(0, Math.min(1, o)).toFixed(3));
    const m = e.getAttribute("transform").match(/translate\([^)]*\)/)[0]; e.setAttribute("transform", `${m} scale(${sc.toFixed(3)})`); };
  const pp = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + Math.sin(u * Math.PI) * 0.3 - (1 - u) * 0.5;
  const kam = (a, b, u) => [L2(a[0], b[0], u), L2(a[1], b[1], u), a[2] * Math.pow(b[2] / a[2], u)];
  const kaydir = (sel, dx) => document.querySelectorAll(sel).forEach(g => g.setAttribute("transform", `translate(${dx.toFixed(1)} 0)`));

  window.cekiciKare = (a, xi) => {
    if (a.sahne !== "cekici") return 0;
    const e = a.efekt || {}, s = e.t ?? 0, ad = e.ad || "ck_genis", t = a.t, R = KARE_REF, rp = a.replik || 0;
    const Y = R.safi, D = R.biyikli;
    let sars = 0;
    if (Y) Y.yanak.forEach(y => y.setAttribute("opacity", 0));   // Safi'de allık yok
    // hangi çekim
    let cek = ad === "ck_ic" ? "ic" : ad === "ck_kabin" ? "kabin" : ad === "ck_ayna" ? "ayna" : "genis";
    if (ad === "ck_ic" && rp === 1 && s < 1.3) cek = "genis";
    for (const [id, c] of [["ckGenis", "genis"], ["ckIc", "ic"], ["ckKabin", "kabin"], ["ckAyna", "ayna"]]) el(id).style.display = cek === c ? "" : "none";

    // ---- sokak dünyası: arka plan akar, çekici sabit (kapanışta uzaklaşır) ----
    let yavas = 1;                                  // sağa çekerken yavaşlar
    if (ad === "ck_kenar") yavas = 1 - 0.75 * ar(0.6, 1.6, s);
    const yol = t * HIZ - (ad === "ck_kenar" ? HIZ * (s - (0.6 + (1 - 0.25) * 0) ) * 0 : 0);
    const akis = ((yol * (ad === "ck_kenar" ? 1 : 1)) % PER);
    el("ckBina").setAttribute("transform", `translate(${(-akis).toFixed(1)} 0)`);
    el("ckUzak").setAttribute("transform", `translate(${(-(yol * 0.4) % PER).toFixed(1)} 0)`);
    el("ckSerit").setAttribute("transform", `translate(${(-((yol * 1.0) % 260)).toFixed(1)} 0)`);
    el("ckKaldirim").setAttribute("transform", `translate(${(-((yol) % 120)).toFixed(1)} 0)`);
    el("ckDirek").setAttribute("transform", `translate(${(-((yol) % 1200)).toFixed(1)} 0)`);
    let TX = TX0, kenar = 0;
    if (ad === "ck_kenar") kenar = ar(0.3, 1.4, s);
    if (ad === "kapanis") { TX = TX0 + 380 * s * s; kenar = 1; }
    const zip = Math.abs(Math.sin(t * 9)) * 3;
    const ky = TY + kenar * 70;
    el("ckCekiciK").setAttribute("transform", `translate(${TX.toFixed(1)} ${(ky - zip).toFixed(1)})`);
    const CX = TX - 1294 + 0, CY = ky;
    el("ckArabaK").setAttribute("transform", `translate(${CX.toFixed(1)} ${(CY - zip * 0.6).toFixed(1)}) rotate(${(ACI + Math.sin(t * 5) * 0.6).toFixed(2)})`);
    el("ckDunya").querySelectorAll(".teker").forEach(w => w.setAttribute("transform", `rotate(${((yol + TX) / 70 * 57.3).toFixed(1)})`));
    const sinyal = (ad === "ck_kenar" || ad === "kapanis") && Math.floor(t * 3) % 2 === 0;
    el("ckSinyal").setAttribute("fill", sinyal ? "#ffdd40" : "#a86a10");
    const tepe = 0.5 + 0.5 * Math.sin(t * 10);
    el("ckTepeIsik").setAttribute("opacity", (0.15 + 0.45 * tepe).toFixed(3));
    // araba içindeki mini delikanlı: el sallar (rp 5, 7), ön far selektör (rp 11, 12)
    const elSal = rp === 5 || rp === 7 || rp === 12;
    el("ckMiniEl").setAttribute("opacity", elSal ? 1 : 0);
    el("ckMiniEl").setAttribute("transform", `rotate(${(Math.sin(t * 12) * 14).toFixed(1)} 290 -320)`);
    const selektor = (rp === 11 || rp === 12) && Math.floor(t * 4) % 2 === 0;
    el("ckFarIsik").setAttribute("opacity", selektor ? 1 : 0);
    el("ckToz").querySelectorAll(".tz").forEach((c, i) => {
      const u = ((t * 1.4 + i / 8) % 1);
      c.setAttribute("cx", (CX - 260 - u * 300).toFixed(1)); c.setAttribute("cy", (CY - 120 - u * 100 + Math.sin(i) * 20).toFixed(1));
      c.setAttribute("r", (18 + u * 50).toFixed(1)); c.setAttribute("opacity", (0.5 * (1 - u)).toFixed(3));
    });
    // geniş çekim kamerası
    if (cek === "genis") {
      let k;
      const GEN = [TX - 290, TY - 760, 0.45];
      if (ad === "ck_ic") k = kam([TX - 300, TY - 860, 0.44], GEN, ar(0, 1.3, s));
      else if (ad === "ck_genis") k = kam([TX - 500, TY - 650, 0.52], [CX + 300, CY - 330, 0.85], ar(0.2, 1.4, s));
      else if (ad === "ck_kenar") k = kam([TX - 290, TY - 760, 0.45], [TX - 290, TY - 680, 0.47], ar(0, 2.2, s));
      else if (ad === "kapanis") k = [TX0 - 290, TY - 680, 0.47];
      else k = GEN;
      k[0] += Math.sin(t * 1.3) * 4;
      el("ckU0").setAttribute("transform", `translate(540 960) scale(${k[2].toFixed(4)}) translate(${(-k[0]).toFixed(1)} ${(-k[1]).toFixed(1)})`);
    }

    // ---- arabanın içi: delikanlı ----
    if (cek === "ic") {
      const sall = Math.sin(t * 7) * 3 + Math.sin(t * 2.3) * 4;
      el("ckIc").setAttribute("transform", `rotate(${(-3 + Math.sin(t * 5) * 0.4).toFixed(2)} 540 960) translate(0 ${(Math.abs(Math.sin(t * 9)) * 4).toFixed(1)})`);
      kaydir("#ckIcManzara .akan", -((t * 160) % (PER * 0.3)));
      kaydir("#ckIcManzara .yolCizgi", -((t * 300) % 160));
      const yy = 820 + Math.abs(Math.sin(t * 9)) * 3;
      yerles(Y, "safi", 540, yy, 0.98, 0);
      const dv = Math.sin(t * 1.9) * 3;
      el("ckIcDir").setAttribute("transform", `rotate(${dv.toFixed(2)} 540 1500)`);
      kolHedef(Y, "safi", 540, yy, 0.98, 740, 1356 + dv * 3.5);
      el("ckKoku").setAttribute("transform", `translate(540 110) rotate(${(Math.sin(t * 3.1) * 14).toFixed(1)})`);
      // uyku: rp 9'da başta Zzz, gözler yarı
      const zz = rp === 9 ? 1 - ar(1.0, 1.4, s) : 0;
      el("ckZzz").setAttribute("opacity", zz.toFixed(3));
      el("ckZzz").querySelectorAll(".z").forEach(z => { const i = +z.dataset.i, u = (t * 0.8 + i / 3) % 1;
        z.setAttribute("transform", `translate(${(700 + u * 140 + i * 20).toFixed(1)} ${(560 - u * 260).toFixed(1)})`); z.setAttribute("opacity", (1 - u).toFixed(3)); });
      bebek(Y, rp === 9 && s > 1.4 ? 12 : -4, -6, 1);
      if (rp === 1) bebek(Y, 10, -14, 1);
    }

    // ---- çekici kabini: bıyıklı ----
    if (cek === "kabin") {
      el("ckKabin").setAttribute("transform", `translate(0 ${(Math.abs(Math.sin(t * 9)) * 4).toFixed(1)})`);
      kaydir("#ckKbManzara .akan", ((t * 160) % (PER * 0.28)) - PER * 0.28);
      kaydir("#ckKbManzara .yolCizgi", ((t * 300) % 160) - 160);
      const ab = el("ckKbAraba");
      ab.setAttribute("transform", `translate(${(540 + Math.sin(t * 2) * 6).toFixed(1)} ${(600 + Math.abs(Math.sin(t * 7)) * 6).toFixed(1)}) scale(.8)`);
      // arkadaki adam: el sallar (rp 6–8), selektör (rp 10–11 arası değil; sadece kabinde ışık yansıması rp 13)
      const sal = rp >= 6 && rp <= 8;
      ab.querySelector(".el").setAttribute("opacity", sal ? 1 : 0);
      ab.querySelector(".el").setAttribute("transform", `rotate(${(Math.sin(t * 12) * 16).toFixed(1)} 60 -130)`);
      const fl = (rp === 13 || rp === 10) && Math.floor(t * 4) % 2 === 0;
      ab.querySelector(".isik").setAttribute("opacity", fl ? 0.9 : 0);
      el("ckTepeYansima").setAttribute("opacity", (0.06 + 0.1 * tepe).toFixed(3));
      el("ckKbKoku").setAttribute("transform", `translate(220 230) rotate(${(Math.sin(t * 3.1) * 14).toFixed(1)})`);
      let hx = 540, hy = 860, sc = 0.98, eg = Math.sin(t * 1.7) * 1.5;
      // "Dolmuş mu lan bu?" ve "içinde miydin?!" vurgu: zoom
      let z = 1, zx = 540, zy = 820;
      if (rp === 2) z = 1 + 0.06 * ar(0, 1.3, s);
      if (rp === 3) z = 1.06 + 0.04 * ar(0, 1.2, s);
      if (rp === 4) z = s < 1.2 ? 1.1 : 1.32;
      if (rp === 6) z = 1.0 + 0.05 * ar(0, 1, s);
      if (rp === 8) { z = s < 0.55 ? 1.0 : 1.35; if (s > 0.55 && s < 0.85) sars = 14 * (1 - (s - 0.55) / 0.3); }
      if (rp === 10) z = 1.08 + 0.06 * ar(0, 1.4, s);
      if (rp === 13) z = 1.0 + 0.2 * ar(0.2, 1.4, s);
      yerles(D, "biyikli", hx, hy, sc, 0);
      kolHedef(D, "biyikli", hx, hy, sc, 740, 1356);
      el("ckKabin").setAttribute("transform", `translate(${zx} ${zy}) scale(${z.toFixed(4)}) translate(${-zx} ${-zy + Math.abs(Math.sin(t * 9)) * 4})`);
      // bakış: rp 6–8 aynaya / arkaya bakar
      if (rp >= 6 && rp <= 8) bebek(D, 18, 4, 1); else bebek(D, 0, 0, 1);
    }

    // ---- yan ayna ----
    if (cek === "ayna") {
      el("ckAyna").setAttribute("transform", `translate(0 ${(Math.abs(Math.sin(t * 9)) * 3).toFixed(1)})`);
      kaydir("#ckAyManzara .akan", -((t * 420) % (PER * 0.6)));
      kaydir("#ckAyManzara .yolCizgi", -((t * 600) % 160));
      el("ckAynaG").querySelector(".akan").setAttribute("transform", `translate(${((t * 300) % PER).toFixed(1)} 0)`);
      el("ckAynaG").querySelectorAll(".yc").forEach(r => { const u = ((t * 1.6 + +r.dataset.i / 4) % 1);
        r.setAttribute("y", (200 + u * u * 300).toFixed(1)); r.setAttribute("height", (20 + u * 60).toFixed(1)); r.setAttribute("x", (-6 - u * 6).toFixed(1)); r.setAttribute("width", (12 + u * 12).toFixed(1)); });
      const ab = el("ckAyArabaK");
      const yak = rp === 7 ? 1.05 + 0.15 * ar(0, 2, s) : 1.1 + 0.25 * ar(0, 1.6, s);
      ab.setAttribute("transform", `translate(${(Math.sin(t * 2) * 8).toFixed(1)} ${(210 + Math.abs(Math.sin(t * 7)) * 5).toFixed(1)}) scale(${yak.toFixed(3)})`);
      ab.querySelector(".el").setAttribute("opacity", rp === 7 ? 1 : 0);
      ab.querySelector(".el").setAttribute("transform", `rotate(${(Math.sin(t * 13) * 18).toFixed(1)} 60 -130)`);
      const fl = rp === 11 && s > 0.8 && Math.floor((s - 0.8) * 5) % 2 === 0;
      ab.querySelector(".isik").setAttribute("opacity", fl ? 1 : 0);
      el("ckAyFlas").setAttribute("opacity", fl ? 0.35 : 0);
      ab.querySelector(".agz").setAttribute("d", rp === 7 ? "M-56 -196 Q-40 -176 -24 -196" : "M-52 -194 Q-40 -184 -28 -194");
      const z = rp === 7 ? 1 + 0.08 * ar(0, 2, s) : 1.04 + 0.1 * ar(0, 1.6, s);
      el("ckAynaG").setAttribute("transform", `translate(540 820) scale(${z.toFixed(4)})`);
    }

    // ---- yazılar ----
    goster("ckSelektor", rp === 11 && cek === "ayna" ? ar(0.85, 1.0, s) : 0, 0.6 + 0.4 * pp(ar(0.85, 1.15, s)));
    goster("ckDolmus", rp === 4 && cek === "kabin" ? ar(1.2, 1.35, s) : 0, 0.5 + 0.5 * pp(ar(1.2, 1.45, s)));
    goster("ckSoruUnlem", rp === 8 ? ar(0.6, 0.75, s) : 0, 0.5 + 0.5 * pp(ar(0.6, 0.9, s)));
    goster("ckSoru", rp === 13 ? ar(0.8, 1.0, s) : 0, 0.5 + 0.5 * pp(ar(0.8, 1.1, s)));
    // çekim geçişinde kısa beyaz parlama
    el("ckFlas").setAttribute("opacity", (rp === 1 && s >= 1.3 && s < 1.45) ? (0.6 * (1 - (s - 1.3) / 0.15)).toFixed(3) : 0);
    return sars;
  };
})();
