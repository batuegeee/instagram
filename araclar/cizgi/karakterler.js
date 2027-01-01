// Karakter SVG kurucuları. Yerel koordinat: kafa merkezi (0,0).
// Ortak iskelet (göz, kaş, ağız, kollar, efektler) + karaktere özel saç/kıyafet/aksesuar.
const CIZGI = 'stroke="#3a2416" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
const INCE = 'stroke="#3a2416" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';

const KARAKTERLER = {
  husnu: {
    x: 270, y: 625, olcek: 1.05, ayakta: { y: 733, olcek: 0.8 },
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#46464f", ayakkabi: "#3b2a20",
    ten: "#f2b089", tenKoyu: "#d9906a", gozR: 36, gozX: 62, gozY: -8, agizY: 108, agizOlcek: 1,
    kol: "#5b7fb5", kolKoyu: "#4a6a9c",
    govde: (k) => `
      <path ${CIZGI} d="M-128 215 Q-160 205 -185 262 Q-232 520 -182 780 L182 780 Q232 520 185 262 Q160 205 128 215 Q0 250 -128 215Z" fill="#5b7fb5"/>
      <path d="M-40 222 L0 300 L40 222" fill="#e9eef7" ${INCE}/>
      <circle cx="0" cy="330" r="7" fill="#e9eef7"/><circle cx="0" cy="370" r="7" fill="#e9eef7"/>
      <path d="M-150 560 Q0 640 150 560" stroke="#4a6a9c" stroke-width="8" fill="none" opacity=".6"/>`,
    sacArka: ``,
    sacOn: `
      <path ${CIZGI} d="M-146 -40 Q-160 -150 -60 -175 Q0 -188 60 -175 Q160 -150 146 -40 Q130 -95 95 -118 Q40 -100 0 -135 Q-40 -100 -95 -118 Q-130 -95 -146 -40Z" fill="#4a3426"/>
      <path d="M-146 -40 Q-150 -90 -128 -115 Q-122 -70 -132 -30Z" fill="#c9c9c9"/>
      <path d="M146 -40 Q150 -90 128 -115 Q122 -70 132 -30Z" fill="#c9c9c9"/>
      <path d="M-70 -165 Q-40 -150 -20 -170 M30 -172 Q60 -150 90 -160" stroke="#bdbdbd" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    ekstra: `
      <path ${CIZGI} d="M-95 82 Q-60 40 0 58 Q60 40 95 82 Q75 104 45 92 Q20 108 0 88 Q-20 108 -45 92 Q-75 104 -95 82Z" fill="#4a3426"/>
      <path d="M-60 70 Q-30 60 -10 68 M10 68 Q30 60 60 70" stroke="#8a7a70" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  },
  nermin: {
    x: 810, y: 640, olcek: 1.03, ayakta: { y: 757, olcek: 0.78 },
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#f6c4a0", ayakkabi: "#ff6f91", etek: true,
    ten: "#f6c4a0", tenKoyu: "#e0a07c", gozR: 38, gozX: 60, gozY: -10, agizY: 96, agizOlcek: 0.9, kirpik: true, ruj: true,
    kol: "#d35d7a", kolKoyu: "#b84a66",
    govde: (k) => `
      <path ${CIZGI} d="M-118 215 Q-150 210 -170 262 Q-200 520 -205 780 L205 780 Q200 520 170 262 Q150 210 118 215 Q0 245 -118 215Z" fill="#d35d7a"/>
      <g fill="#fff" opacity=".85"><circle cx="-120" cy="320" r="10"/><circle cx="-60" cy="420" r="10"/><circle cx="110" cy="300" r="10"/><circle cx="140" cy="460" r="10"/><circle cx="-150" cy="560" r="10"/></g>
      <path ${CIZGI} d="M-110 330 Q0 300 110 330 L130 780 L-130 780Z" fill="#fff6e6"/>
      <path ${INCE} d="M-55 520 L55 520 L50 600 L-50 600Z" fill="#f4d9b0"/>
      <path d="M-110 330 Q-150 250 -95 218 M110 330 Q150 250 95 218" stroke="#fff6e6" stroke-width="16" fill="none"/>`,
    sacArka: `<path ${CIZGI} d="M-160 -20 Q-200 120 -150 210 Q-120 120 -130 40Z M160 -20 Q200 120 150 210 Q120 120 130 40Z" fill="#7a3b22"/>`,
    sacOn: `
      <path ${CIZGI} d="M-156 10 Q-175 -150 -40 -185 Q80 -200 150 -110 Q172 -50 156 10 Q140 -60 90 -95 Q30 -80 -20 -110 Q-90 -80 -156 10Z" fill="#7a3b22"/>
      <g ${INCE}>
        <rect x="-110" y="-215" width="60" height="44" rx="20" fill="#ff8fb3"/>
        <rect x="-35" y="-232" width="60" height="44" rx="20" fill="#8fd3ff"/>
        <rect x="40" y="-222" width="60" height="44" rx="20" fill="#ffd36b"/>
      </g>
      <g stroke="#fff" stroke-width="4" opacity=".7"><line x1="-95" y1="-205" x2="-95" y2="-180"/><line x1="-80" y1="-205" x2="-80" y2="-180"/><line x1="-20" y1="-222" x2="-20" y2="-197"/><line x1="-5" y1="-222" x2="-5" y2="-197"/><line x1="55" y1="-212" x2="55" y2="-187"/><line x1="70" y1="-212" x2="70" y2="-187"/></g>`,
    ekstra: `<circle cx="-152" cy="62" r="11" fill="#ffd36b" ${INCE}/><circle cx="152" cy="62" r="11" fill="#ffd36b" ${INCE}/>`,
  },
  mucahit: {
    x: 540, y: 1010, olcek: 0.86, ayakta: { y: 986, olcek: 0.7 },
    kalca: 680, uyluk: 175, baldir: 160, pantolon: "#2f4f7f", ayakkabi: "#f4f4f4",
    ten: "#f7c8a2", tenKoyu: "#e2a27c", gozR: 46, gozX: 60, gozY: 0, agizY: 100, agizOlcek: 0.85, eksikDis: true, cil: true,
    kol: "#e8433d", kolKoyu: "#c4322d",
    govde: (k) => `
      <path ${CIZGI} d="M-112 215 Q-140 210 -160 262 Q-180 480 -165 700 L165 700 Q180 480 160 262 Q140 210 112 215 Q0 240 -112 215Z" fill="#e8433d"/>
      <path ${CIZGI} d="M0 300 L22 345 L72 350 L34 382 L46 432 L0 405 L-46 432 L-34 382 L-72 350 L-22 345Z" fill="#ffd84d"/>`,
    sacArka: ``,
    sacOn: `
      <path ${CIZGI} d="M-150 -10 Q-170 -140 -60 -178 Q40 -205 120 -150 Q165 -110 150 -10 Q140 -70 105 -92 L95 -60 L70 -98 L40 -70 L30 -108 L0 -78 L-20 -112 L-50 -80 L-75 -110 L-100 -72 L-120 -100 Q-145 -60 -150 -10Z" fill="#1f1a17"/>
      <path ${CIZGI} d="M10 -190 Q30 -250 70 -240 Q40 -225 35 -190" fill="#1f1a17"/>`,
    ekstra: ``,
  },
  sofor: {
    x: 330, y: 830, olcek: 1.12,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#1f1f26", ayakkabi: "#111",
    ten: "#e9b48c", tenKoyu: "#cf9670", gozR: 37, gozX: 62, gozY: -6, agizY: 104, agizOlcek: 1,
    kol: "#23232b", kolKoyu: "#16161c",
    govde: (k) => `
      <path ${CIZGI} d="M-120 215 Q-150 205 -175 262 Q-205 520 -175 780 L175 780 Q205 520 175 262 Q150 205 120 215 Q0 248 -120 215Z" fill="#23232b"/>
      <path ${INCE} d="M-62 218 L0 330 L62 218 L40 212 L0 260 L-40 212Z" fill="#f4f4f4"/>
      <path d="M-30 236 Q0 300 30 236" stroke="#e8b923" stroke-width="7" fill="none"/>
      <path ${INCE} d="M-120 225 L-40 330 L-20 520 M120 225 L40 330 L20 520" fill="none" stroke="#3a3a46"/>`,
    sacArka: ``,
    sacOn: `
      <path ${CIZGI} d="M-150 -30 Q-170 -120 -110 -160 Q-20 -200 70 -185 Q150 -160 152 -40 Q132 -100 80 -122 Q20 -112 -40 -128 Q-110 -110 -150 -30Z" fill="#141414"/>
      <path ${CIZGI} d="M-140 -150 Q0 -250 140 -150 L150 -118 Q0 -150 -150 -118Z" fill="#1d2a4a"/>
      <path ${CIZGI} d="M-158 -122 Q0 -160 158 -122 Q170 -100 150 -92 Q0 -128 -150 -92 Q-170 -100 -158 -122Z" fill="#111"/>
      <rect x="-120" y="-150" width="240" height="12" rx="6" fill="#e8b923"/>
      <circle cx="0" cy="-185" r="14" fill="#e8b923" stroke="#3a2416" stroke-width="4"/>`,
    ekstra: `<g fill="#9c7a62" opacity=".35"><circle cx="-60" cy="120" r="4"/><circle cx="-40" cy="135" r="4"/><circle cx="60" cy="120" r="4"/><circle cx="40" cy="135" r="4"/><circle cx="0" cy="145" r="4"/></g>`,
  },
  ozgur: {
    x: 790, y: 600, olcek: 0.8,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#222", ayakkabi: "#111",
    ten: "#f0b48a", tenKoyu: "#d6946c", gozR: 32, gozX: 58, gozY: -4, agizY: 100, agizOlcek: 0.95,
    kol: "#7a1f2b", kolKoyu: "#5e1620",
    govde: (k) => `
      <path ${CIZGI} d="M-135 215 Q-170 205 -195 262 Q-240 520 -190 780 L190 780 Q240 520 195 262 Q170 205 135 215 Q0 250 -135 215Z" fill="#7a1f2b"/>
      <path ${INCE} d="M-55 218 L0 320 L55 218Z" fill="#1d1d1d"/>
      <path d="M-42 230 Q0 330 42 230" stroke="#e8b923" stroke-width="9" fill="none"/>
      <circle cx="0" cy="318" r="12" fill="#e8b923" stroke="#3a2416" stroke-width="3"/>`,
    sacArka: ``,
    sacOn: `
      <path d="M-150 -20 Q-158 40 -140 70 L-128 60 Q-140 20 -132 -20Z M150 -20 Q158 40 140 70 L128 60 Q140 20 132 -20Z" fill="#3b2d24"/>
      <g ${CIZGI}>
        <rect x="-118" y="-120" width="96" height="52" rx="22" fill="#222"/>
        <rect x="22" y="-120" width="96" height="52" rx="22" fill="#222"/>
        <path d="M-22 -100 Q0 -112 22 -100" fill="none"/>
      </g>
      <path d="M-100 -108 L-70 -108 M44 -108 L74 -108" stroke="#fff" stroke-width="6" opacity=".5" stroke-linecap="round"/>`,
    ekstra: `<path ${CIZGI} d="M-28 140 Q0 200 28 140 Q0 158 -28 140Z" fill="#3b2d24"/>
      <path d="M-70 84 Q-36 70 0 78 Q36 70 70 84" stroke="#3b2d24" stroke-width="10" fill="none" stroke-linecap="round"/>`,
  },
  gorevli: {
    x: 420, y: 330, olcek: 0.66,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#222", ayakkabi: "#111",
    ten: "#f5c6a2", tenKoyu: "#dea07c", gozR: 38, gozX: 60, gozY: -8, agizY: 98, agizOlcek: 0.9, kirpik: true, ruj: true,
    kol: "#2e5aa8", kolKoyu: "#244a8c",
    govde: (k) => `
      <path ${CIZGI} d="M-118 215 Q-150 210 -170 262 Q-198 520 -190 780 L190 780 Q198 520 170 262 Q150 210 118 215 Q0 245 -118 215Z" fill="#2e5aa8"/>
      <path ${INCE} d="M-48 218 L0 300 L48 218Z" fill="#fff"/>
      <rect ${INCE} x="-82" y="306" width="164" height="70" rx="10" fill="#fff"/>
      <text x="0" y="355" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="42" fill="#2e5aa8">Merve</text>`,
    sacArka: `<path ${CIZGI} d="M120 -60 Q230 -40 220 90 Q205 170 160 200 Q190 100 150 20Z" fill="#3b2418"/>`,
    sacOn: `
      <path ${CIZGI} d="M-156 10 Q-172 -150 -30 -182 Q110 -196 160 -90 Q170 -40 156 10 Q130 -80 60 -110 Q-40 -86 -156 10Z" fill="#3b2418"/>
      <circle ${INCE} cx="150" cy="-60" r="16" fill="#e8433d"/>`,
    ekstra: `
      <path d="M-162 -10 Q-170 -190 0 -200 Q170 -190 162 -10" stroke="#2b2b33" stroke-width="16" fill="none"/>
      <rect ${INCE} x="-186" y="-40" width="46" height="80" rx="18" fill="#2b2b33"/>
      <rect ${INCE} x="140" y="-40" width="46" height="80" rx="18" fill="#2b2b33"/>
      <path d="M-170 30 Q-170 120 -70 128" stroke="#2b2b33" stroke-width="9" fill="none" stroke-linecap="round"/>
      <circle cx="-64" cy="128" r="12" fill="#2b2b33"/>`,
  },
  arayan: {
    x: 540, y: 1290, olcek: 0.72,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#4b3b2a", ayakkabi: "#2a1d14",
    ten: "#f0ad86", tenKoyu: "#d48d66", gozR: 32, gozX: 58, gozY: -4, agizY: 108, agizOlcek: 1,
    kol: "#6b4a2b", kolKoyu: "#573b21",
    govde: (k) => `
      <path ${CIZGI} d="M-140 215 Q-190 205 -220 270 Q-290 520 -230 780 L230 780 Q290 520 220 270 Q190 205 140 215 Q0 250 -140 215Z" fill="#6b4a2b"/>
      <path ${CIZGI} d="M-70 300 Q-150 470 -110 700 L110 700 Q150 470 70 300 Q0 330 -70 300Z" fill="#e9b48c"/>
      <ellipse cx="0" cy="560" rx="10" ry="14" fill="#b9714f"/>
      <path ${CIZGI} d="M-150 210 Q0 280 150 210 L160 260 Q0 330 -160 260Z" fill="#c0392b"/>
      <path ${CIZGI} d="M70 250 L110 420 L60 430 L40 270Z" fill="#c0392b"/>
      <g stroke="#f4d03f" stroke-width="8"><line x1="-120" y1="248" x2="-80" y2="268"/><line x1="0" y1="282" x2="40" y2="276"/><line x1="80" y1="350" x2="96" y2="390"/></g>`,
    sacArka: ``,
    sacOn: `
      <path ${CIZGI} d="M-158 -40 Q-160 -210 0 -220 Q160 -210 158 -40 Q0 -70 -158 -40Z" fill="#c0392b"/>
      <path ${CIZGI} d="M-166 -46 Q0 -82 166 -46 L170 -10 Q0 -44 -170 -10Z" fill="#f4d03f"/>
      <circle ${CIZGI} cx="0" cy="-232" r="34" fill="#f4d03f"/>
      <path d="M-120 -170 Q-40 -205 40 -200 Q100 -190 130 -160 Q60 -175 0 -172 Q-70 -170 -120 -170Z" fill="#fff"/>
      <circle cx="-10" cy="-250" r="16" fill="#fff"/>`,
    ekstra: `
      <ellipse cx="0" cy="56" rx="34" ry="26" fill="#e3242b" opacity=".55"/>
      <path ${CIZGI} d="M-104 84 Q-60 32 0 54 Q60 32 104 84 Q80 112 44 98 Q20 116 0 92 Q-20 116 -44 98 Q-80 112 -104 84Z" fill="#3a2a20"/>
      <path d="M-60 76 Q-60 92 -50 100 M60 76 Q60 92 50 100" stroke="#fff" stroke-width="5" opacity=".6"/>`,
  },
  polis: {
    x: 760, y: 733, olcek: 0.8, ayakta: { y: 733, olcek: 0.8 },
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#1f2d4f", ayakkabi: "#111",
    ten: "#eeb48e", tenKoyu: "#d4946e", gozR: 36, gozX: 60, gozY: -6, agizY: 104, agizOlcek: 1,
    kol: "#1f2d4f", kolKoyu: "#16213b",
    govde: (k) => `
      <path ${CIZGI} d="M-126 215 Q-158 205 -180 262 Q-212 520 -182 780 L182 780 Q212 520 180 262 Q158 205 126 215 Q0 248 -126 215Z" fill="#1f2d4f"/>
      <path ${INCE} d="M-46 218 L0 290 L46 218Z" fill="#cfe1ff"/>
      <path d="M-14 236 L14 236 L8 330 L0 345 L-8 330Z" fill="#111"/>
      <path ${CIZGI} d="M-150 300 Q-150 240 -96 228 L-40 300 L-30 760 L-170 760 Q-180 520 -150 300Z" fill="#c8f03c"/>
      <path ${CIZGI} d="M150 300 Q150 240 96 228 L40 300 L30 760 L170 760 Q180 520 150 300Z" fill="#c8f03c"/>
      <g fill="#e6e6e6" stroke="#9a9a9a" stroke-width="3">
        <rect x="-166" y="560" width="132" height="26"/><rect x="34" y="560" width="132" height="26"/>
        <rect x="-160" y="640" width="126" height="26"/><rect x="34" y="640" width="126" height="26"/></g>
      <text x="-98" y="400" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="34" fill="#1f2d4f">TRAFİK</text>
      <text x="98" y="400" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="34" fill="#1f2d4f">POLİSİ</text>
      <path d="M-120 452 l14 26 28 4 -20 20 5 28 -27 -14 -27 14 5 -28 -20 -20 28 -4Z" fill="#e8b923" stroke="#3a2416" stroke-width="3" transform="translate(22 0)"/>`,
    sacArka: ``,
    sacOn: `
      <path ${CIZGI} d="M-150 -40 Q-160 -100 -120 -120 L120 -120 Q160 -100 150 -40 Q120 -70 0 -66 Q-120 -70 -150 -40Z" fill="#2a1d14"/>
      <path ${CIZGI} d="M-168 -118 Q-150 -230 0 -244 Q150 -230 168 -118 Z" fill="#fafafa"/>
      <path ${CIZGI} d="M-172 -122 L172 -122 L166 -92 L-166 -92Z" fill="#1d1d24"/>
      <path ${CIZGI} d="M-150 -96 Q0 -40 150 -96 Q130 -70 0 -56 Q-130 -70 -150 -96Z" fill="#111"/>
      <rect x="-172" y="-130" width="344" height="12" fill="#e8b923"/>
      <path ${INCE} d="M0 -206 l12 18 20 -2 -12 16 8 18 -20 -8 -16 14 0 -22 -18 -10 20 -6Z" fill="#e8b923"/>`,
    ekstra: `<path ${CIZGI} d="M-86 82 Q-44 50 0 64 Q44 50 86 82 Q60 100 30 90 Q14 102 0 86 Q-14 102 -30 90 Q-60 100 -86 82Z" fill="#2a1d14"/>`,
  },
  koylu: {
    x: 200, y: 733, olcek: 0.8, ayakta: { y: 733, olcek: 0.8 },
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#5a4636", ayakkabi: "#3a2416",
    ten: "#f1b994", tenKoyu: "#d99a72", gozR: 38, gozX: 60, gozY: -6, agizY: 106, agizOlcek: 1,
    kol: "#b03a2e", kolKoyu: "#8e2c23",
    govde: (k) => `
      <clipPath id="koyluGovde"><path d="M-126 215 Q-160 205 -182 262 Q-220 520 -186 780 L186 780 Q220 520 182 262 Q160 205 126 215 Q0 248 -126 215Z"/></clipPath>
      <g clip-path="url(#koyluGovde)">
        <rect x="-240" y="180" width="480" height="620" fill="#b03a2e"/>
        <g stroke="#7d241c" stroke-width="16" opacity=".75">${[-150,-90,-30,30,90,150].map(x => `<line x1="${x}" y1="180" x2="${x}" y2="800"/>`).join("")}</g>
        <g stroke="#7d241c" stroke-width="14" opacity=".55">${[270,340,410,480,550,620,690].map(y => `<line x1="-240" y1="${y}" x2="240" y2="${y}"/>`).join("")}</g>
        <g stroke="#f2d0a0" stroke-width="3" opacity=".5">${[-120,-60,0,60,120].map(x => `<line x1="${x}" y1="180" x2="${x}" y2="800"/>`).join("")}</g>
        <rect x="-240" y="712" width="480" height="90" fill="#5a4636"/>
      </g>
      <path ${CIZGI} d="M-126 215 Q-160 205 -182 262 Q-220 520 -186 780 L186 780 Q220 520 182 262 Q160 205 126 215 Q0 248 -126 215Z" fill="none"/>
      <path ${CIZGI} d="M-170 300 Q-160 236 -104 226 L-34 320 L-42 640 L-196 640 Q-206 460 -170 300Z" fill="#3e4a3a"/>
      <path ${CIZGI} d="M170 300 Q160 236 104 226 L34 320 L42 640 L196 640 Q206 460 170 300Z" fill="#3e4a3a"/>
      <rect ${INCE} x="-200" y="696" width="400" height="30" fill="#3a2416"/>
      <rect ${INCE} x="-24" y="692" width="48" height="38" rx="6" fill="#d9b25e"/>
      <path ${INCE} d="M-44 222 L0 290 L44 222" fill="#f4e1c8"/>`,
    sacArka: ``,
    sacOn: `
      <path ${CIZGI} d="M-154 -30 Q-166 -90 -142 -118 L-122 -40Z M154 -30 Q166 -90 142 -118 L122 -40Z" fill="#1d1612"/>
      <path ${CIZGI} d="M-170 -96 Q-160 -206 10 -212 Q170 -204 176 -110 Q120 -134 -10 -130 Q-120 -126 -170 -96Z" fill="#4b4f58"/>
      <path ${CIZGI} d="M-176 -92 Q-60 -134 120 -118 Q200 -110 216 -84 Q140 -62 -10 -74 Q-120 -74 -176 -92Z" fill="#3a3d45"/>
      <g stroke="#6a6f7a" stroke-width="5" opacity=".7"><path d="M-120 -150 l20 -20 M-60 -172 l20 -20 M0 -184 l20 -20 M60 -180 l20 -20 M120 -160 l20 -20"/></g>`,
    ekstra: `
      <path ${CIZGI} d="M-80 84 Q-40 52 0 66 Q40 52 80 84 Q56 100 28 92 Q12 104 0 88 Q-12 104 -28 92 Q-56 100 -80 84Z" fill="#1d1612"/>`,
  },
  genc: {
    x: 540, y: 900, olcek: 0.8, ayakta: { y: 717, olcek: 0.8 },
    kalca: 760, uyluk: 240, baldir: 220, pantolon: "#121318", ayakkabi: "#0b0b0e",
    ten: "#eec3a4", tenKoyu: "#d3a283", gozR: 34, gozX: 58, gozY: -4, agizY: 104, agizOlcek: 0.95,
    kol: "#17181e", kolKoyu: "#101115",
    govde: (k) => `
      <path ${CIZGI} d="M-122 215 Q-158 205 -180 262 Q-212 560 -200 1010 L200 1010 Q212 560 180 262 Q158 205 122 215 Q0 248 -122 215Z" fill="#17181e"/>
      <path ${INCE} d="M-60 222 L-8 420 L-110 300Z M60 222 L8 420 L110 300Z" fill="#22242c"/>
      <path d="M0 420 L0 1010" stroke="#0b0b0e" stroke-width="6"/>
      <circle cx="-26" cy="520" r="9" fill="#2c2e36"/><circle cx="-26" cy="640" r="9" fill="#2c2e36"/><circle cx="-26" cy="760" r="9" fill="#2c2e36"/>
      <path d="M-150 640 L-80 640 M80 640 L150 640" stroke="#0b0b0e" stroke-width="7"/>
      <path ${CIZGI} d="M-96 212 Q0 262 96 212 L104 268 Q0 320 -104 268Z" fill="#0d0d10"/>
      <path ${CIZGI} d="M30 270 L70 470 L28 482 L4 290Z" fill="#0d0d10"/>
      <g stroke="#2a2a32" stroke-width="5"><line x1="36" y1="440" x2="66" y2="436"/><line x1="40" y1="456" x2="68" y2="452"/></g>`,
    sacArka: `<path ${CIZGI} d="M-156 -50 Q-170 20 -150 70 Q-134 40 -134 -10Z M156 -50 Q170 20 150 70 Q134 40 134 -10Z" fill="#0f0f12"/>`,
    sacOn: `
      <path ${CIZGI} d="M-156 -10 Q-176 -150 -50 -190 Q80 -212 156 -120 Q178 -60 158 -6 Q146 -72 118 -96 Q110 -56 76 -40 Q78 -84 50 -100 Q28 -46 -16 -30 Q4 -78 -10 -100 Q-46 -56 -94 -48 Q-74 -84 -86 -104 Q-120 -76 -134 -40 Q-144 -30 -156 -10Z" fill="#0f0f12"/>
      <path d="M-150 -20 Q-156 30 -148 60 L-136 50 Q-142 10 -138 -24Z M150 -20 Q156 30 148 60 L136 50 Q142 10 138 -24Z" fill="#0f0f12"/>
      <path d="M-70 -160 Q-20 -180 40 -164 M-110 -128 Q-80 -148 -50 -142" stroke="#3a3a44" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    ekstra: `<g fill="#9c7a62" opacity=".28"><circle cx="-60" cy="128" r="4"/><circle cx="-40" cy="142" r="4"/><circle cx="-20" cy="150" r="4"/><circle cx="0" cy="154" r="4"/><circle cx="20" cy="150" r="4"/><circle cx="40" cy="142" r="4"/><circle cx="60" cy="128" r="4"/></g>`,
  },
  anlatici: {
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 },
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#3d5a80", ayakkabi: "#f1f1f1",
    ten: "#f1c6a0", tenKoyu: "#d9a27e", gozR: 28, gozX: 58, gozY: -6, agizY: 106, agizOlcek: 0.95,
    kol: "#2a9d8f", kolKoyu: "#21867a",
    govde: (k) => `
      <path ${CIZGI} d="M-120 215 Q-156 205 -178 262 Q-210 520 -182 780 L182 780 Q210 520 178 262 Q156 205 120 215 Q0 250 -120 215Z" fill="#2a9d8f"/>
      <path ${CIZGI} d="M-110 214 Q-60 280 0 282 Q60 280 110 214 Q60 246 0 248 Q-60 246 -110 214Z" fill="#21867a"/>
      <path d="M-26 270 L-30 380 M26 270 L30 380" stroke="#f4f1ea" stroke-width="7" stroke-linecap="round"/>
      <circle cx="-30" cy="386" r="9" fill="#f4f1ea"/><circle cx="30" cy="386" r="9" fill="#f4f1ea"/>
      <path ${INCE} d="M-110 560 L110 560 L130 690 L-130 690Z" fill="#21867a"/>
      <rect x="-180" y="740" width="360" height="40" fill="#21867a"/>`,
    sacArka: `<g fill="#7a3a1a" stroke="#3a2416" stroke-width="5"><circle cx="-130" cy="-60" r="44"/><circle cx="-100" cy="-120" r="50"/><circle cx="-40" cy="-160" r="54"/><circle cx="30" cy="-168" r="54"/><circle cx="95" cy="-130" r="50"/><circle cx="135" cy="-70" r="44"/><circle cx="-150" cy="-6" r="34"/><circle cx="150" cy="-6" r="34"/><circle cx="-70" cy="-110" r="40"/><circle cx="0" cy="-128" r="44"/><circle cx="70" cy="-112" r="40"/><circle cx="-20" cy="-190" r="34"/><circle cx="60" cy="-186" r="30"/></g>`,
    sacOn: `<g fill="#8a4422"><circle cx="-110" cy="-110" r="34"/><circle cx="-50" cy="-140" r="38"/><circle cx="20" cy="-146" r="38"/><circle cx="86" cy="-118" r="34"/><circle cx="-136" cy="-60" r="24"/><circle cx="136" cy="-60" r="24"/></g>
      <g fill="none" stroke="#5e2a12" stroke-width="4" opacity=".7"><path d="M-60 -150 q12 10 0 22 M10 -154 q12 10 0 22 M80 -126 q12 10 0 22"/></g>`,
    ekstra: `<g fill="none" stroke="#2a2a33" stroke-width="7"><circle cx="-58" cy="-6" r="48"/><circle cx="58" cy="-6" r="48"/><path d="M-12 -14 Q0 -24 12 -14"/><path d="M-106 -12 L-146 -22 M106 -12 L146 -22"/></g>
      <path d="M-84 -36 Q-70 -46 -52 -42" stroke="#fff" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/><g fill="#c9805a" opacity=".55"><circle cx="-70" cy="58" r="4"/><circle cx="-56" cy="66" r="4"/><circle cx="-84" cy="68" r="4"/><circle cx="70" cy="58" r="4"/><circle cx="56" cy="66" r="4"/><circle cx="84" cy="68" r="4"/></g>`,
  },
  asker: {
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 },
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#55652f", ayakkabi: "#16161a",
    ten: "#f1c6a0", tenKoyu: "#d9a27e", gozR: 28, gozX: 58, gozY: -6, agizY: 106, agizOlcek: 0.95,
    kol: "#5a6b35", kolKoyu: "#4a5a2a",
    govde: (k) => `
      <path ${CIZGI} d="M-124 215 Q-160 205 -182 262 Q-214 520 -184 780 L184 780 Q214 520 182 262 Q160 205 124 215 Q0 250 -124 215Z" fill="#5a6b35"/>
      <path ${CIZGI} d="M-60 220 L0 290 L60 220 L40 214 L0 256 L-40 214Z" fill="#4a5a2a"/>
      <g fill="#33401c"><circle cx="0" cy="330" r="9"/><circle cx="0" cy="410" r="9"/><circle cx="0" cy="490" r="9"/><circle cx="0" cy="570" r="9"/></g>
      <path ${INCE} d="M-140 330 L-50 330 L-50 410 L-140 410Z M140 330 L50 330 L50 410 L140 410Z" fill="#4f5f2c"/>
      <rect ${INCE} x="-186" y="640" width="372" height="44" fill="#3a2a1a"/><rect ${INCE} x="-26" y="636" width="52" height="52" rx="6" fill="#b89a4a"/>`,
    sacArka: ``,
    sacOn: `
      <path ${CIZGI} d="M-150 -46 Q-152 -176 0 -186 Q152 -176 150 -46 Q80 -70 0 -72 Q-80 -70 -150 -46Z" fill="#5a6b35"/>
      <path ${CIZGI} d="M-158 -40 Q0 -78 158 -40 L170 -18 Q0 -52 -170 -18Z" fill="#46552a"/>
      <circle cx="0" cy="-104" r="16" fill="#c9a24a" stroke="#3a2416" stroke-width="4"/>
      <path d="M-150 -30 L-150 10 M150 -30 L150 10" stroke="#5a3a22" stroke-width="10" stroke-linecap="round" opacity=".6"/>`,
    ekstra: `<g fill="none" stroke="#2a2a33" stroke-width="7"><circle cx="-58" cy="-6" r="48"/><circle cx="58" cy="-6" r="48"/><path d="M-12 -14 Q0 -24 12 -14"/><path d="M-106 -12 L-146 -22 M106 -12 L146 -22"/></g>
      <path d="M-84 -36 Q-70 -46 -52 -42" stroke="#fff" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/><g fill="#c9805a" opacity=".55"><circle cx="-70" cy="58" r="4"/><circle cx="-56" cy="66" r="4"/><circle cx="-84" cy="68" r="4"/><circle cx="70" cy="58" r="4"/><circle cx="56" cy="66" r="4"/><circle cx="84" cy="68" r="4"/></g>`,
  },
  komutan: {
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 156, kafaRy: 164, omuz: 128,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#47562a", ayakkabi: "#111114",
    ten: "#e8b48e", tenKoyu: "#cd9570", gozR: 27, gozX: 60, gozY: -2, agizY: 116, agizOlcek: 0.9,
    kol: "#4f5f2c", kolKoyu: "#3f4d22",
    govde: (k) => `
      <path ${CIZGI} d="M-140 215 Q-182 205 -206 270 Q-244 520 -202 780 L202 780 Q244 520 206 270 Q182 205 140 215 Q0 252 -140 215Z" fill="#4f5f2c"/>
      <path ${CIZGI} d="M-70 220 L0 300 L70 220 L48 212 L0 262 L-48 212Z" fill="#3f4d22"/>
      <path ${INCE} d="M-14 262 L14 262 L18 280 L8 380 L0 392 L-8 380 L-18 280Z" fill="#2c3418"/>
      <g fill="#2f3a19"><circle cx="0" cy="430" r="9"/><circle cx="0" cy="510" r="9"/><circle cx="0" cy="590" r="9"/></g>
      <path ${INCE} d="M-190 232 L-96 222 L-92 252 L-186 262Z M190 232 L96 222 L92 252 L186 262Z" fill="#c9a24a"/>
      <g fill="#fff6c8" stroke="#3a2416" stroke-width="2"><path d="M-160 236 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1Z M-126 232 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1Z M160 236 l-4 8 -9 1 7 6 -2 9 8 -5 8 5 -2 -9 7 -6 -9 -1Z M126 232 l-4 8 -9 1 7 6 -2 9 8 -5 8 5 -2 -9 7 -6 -9 -1Z"/></g>
      <g stroke="#3a2416" stroke-width="2"><rect x="-150" y="320" width="26" height="14" fill="#c0392b"/><rect x="-124" y="320" width="26" height="14" fill="#2e86c1"/><rect x="-98" y="320" width="26" height="14" fill="#f1c40f"/>
        <rect x="-150" y="334" width="26" height="14" fill="#27ae60"/><rect x="-124" y="334" width="26" height="14" fill="#ecf0f1"/><rect x="-98" y="334" width="26" height="14" fill="#c0392b"/></g>
      <rect ${INCE} x="-206" y="640" width="412" height="44" fill="#2c2418"/><rect ${INCE} x="-28" y="636" width="56" height="52" rx="6" fill="#c9a24a"/>`,
    sacArka: ``,
    sacOn: `
      <path d="M-154 -20 Q-162 -70 -146 -96 L-128 -30Z M154 -20 Q162 -70 146 -96 L128 -30Z" fill="#b8b8b8" stroke="#3a2416" stroke-width="5"/>
      <path ${CIZGI} d="M-178 -96 Q-170 -196 0 -204 Q170 -196 178 -96 Q90 -112 0 -112 Q-90 -112 -178 -96Z" fill="#4f5f2c"/>
      <path ${CIZGI} d="M-166 -104 Q0 -124 166 -104 L162 -70 Q0 -88 -162 -70Z" fill="#2c3418"/>
      <path ${CIZGI} d="M-150 -72 Q0 -94 150 -72 Q120 -36 0 -40 Q-120 -36 -150 -72Z" fill="#111114"/>
      <path d="M-120 -66 Q0 -84 120 -66" stroke="#fff" stroke-width="5" fill="none" opacity=".35"/>
      <g transform="translate(0 -150)"><circle r="26" fill="#c9a24a" stroke="#3a2416" stroke-width="5"/><path d="M0 -14 L4 -4 14 -4 6 3 9 13 0 7 -9 13 -6 3 -14 -4 -4 -4Z" fill="#c0392b"/></g>
      <path d="M-132 -98 Q-60 -112 0 -110 M20 -110 Q80 -112 132 -98" stroke="#c9a24a" stroke-width="7" fill="none"/>`,
    ekstra: `
      <path ${CIZGI} d="M-104 96 Q-64 48 0 70 Q64 48 104 96 Q84 122 52 108 Q24 126 0 102 Q-24 126 -52 108 Q-84 122 -104 96Z" fill="#9a9a9a"/>
      <path d="M-70 84 Q-40 72 -14 82 M14 82 Q40 72 70 84" stroke="#d6d6d6" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M-92 26 Q-60 40 -30 28 M30 28 Q60 40 92 26" stroke="#b07a58" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M-128 70 Q-118 110 -98 130 M128 70 Q118 110 98 130" stroke="#b07a58" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`,
  },
  kerem: {
    x: 540, y: 930, olcek: 0.92, ayakta: { y: 986, olcek: 0.72 }, kafaRx: 164, kafaRy: 156, omuz: 150,
    kalca: 680, uyluk: 175, baldir: 160, pantolon: "#2b3f6b", ayakkabi: "#8a3b1f",
    ten: "#f6c6a0", tenKoyu: "#e0a079", gozR: 44, gozX: 62, gozY: 6, agizY: 104, agizOlcek: 0.88,
    kol: "#2f86c9", kolKoyu: "#256fa8",
    burun: `<ellipse stroke="#3a2416" stroke-width="6" cx="0" cy="58" rx="26" ry="20" fill="#e98f74"/><ellipse cx="-8" cy="51" rx="8" ry="5" fill="#fff" opacity=".5"/>`,
    govde: (k) => `
      <path ${CIZGI} d="M-140 212 Q-196 206 -212 290 Q-236 500 -200 700 L200 700 Q236 500 212 290 Q196 206 140 212 Q0 244 -140 212Z" fill="#2f86c9"/>
      <g stroke="#256fa8" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9">
        <path d="M-196 360 Q-100 384 -14 364 M14 364 Q100 384 196 360"/><path d="M-206 500 Q-100 526 -14 504 M14 504 Q100 526 206 500"/><path d="M-200 630 Q-100 654 -14 634 M14 634 Q100 654 200 630"/></g>
      <path d="M0 250 L0 700" stroke="#1d4f7a" stroke-width="8"/>
      <rect ${INCE} x="-9" y="282" width="18" height="34" rx="5" fill="#d9d9d9"/>
      <path ${INCE} d="M-120 560 L-60 560 L-60 640 L-120 640Z M120 560 L60 560 L60 640 L120 640Z" fill="#256fa8"/>
      <g transform="translate(0 -38)">
      <!-- atkı: boyna dolanır, bir ucu öne sarkar -->
      <path ${CIZGI} d="M-150 196 Q0 262 150 196 Q160 236 140 262 Q0 322 -140 262 Q-160 236 -150 196Z" fill="#e2a72e"/>
      <g stroke="#c0392b" stroke-width="12" fill="none"><path d="M-110 226 Q-104 254 -100 280 M-40 244 Q-38 272 -36 300 M40 244 Q38 272 36 300 M110 226 Q104 254 100 280"/></g>
      <path ${CIZGI} d="M54 270 L104 270 L112 470 L62 474Z" fill="#e2a72e"/>
      <path d="M58 330 L108 328 M60 400 L110 398" stroke="#c0392b" stroke-width="12"/>
      <path d="M64 474 L64 500 M78 474 L78 504 M92 472 L92 502 M106 470 L106 498" stroke="#e2a72e" stroke-width="6" stroke-linecap="round"/></g>`,
    sacArka: ``,
    sacOn: `<g transform="translate(0 -78)">
      <!-- ponponlu bere -->
      <path ${CIZGI} d="M-168 -30 Q-176 -190 0 -206 Q176 -190 168 -30 Q90 -54 0 -56 Q-90 -54 -168 -30Z" fill="#d6413a"/>
      <g fill="#f4f1ea"><path d="M-160 -100 Q0 -126 160 -100 L156 -76 Q0 -100 -156 -76Z"/><path d="M-120 -160 Q0 -184 120 -160 L106 -142 Q0 -164 -106 -142Z"/></g>
      <path ${CIZGI} d="M-178 -40 Q0 -76 178 -40 L184 6 Q0 -32 -184 6Z" fill="#f4f1ea"/>
      <g stroke="#d9d2c4" stroke-width="5"><line x1="-140" y1="-40" x2="-142" y2="-2"/><line x1="-90" y1="-50" x2="-90" y2="-14"/><line x1="-40" y1="-56" x2="-40" y2="-20"/><line x1="10" y1="-56" x2="10" y2="-20"/><line x1="60" y1="-52" x2="60" y2="-16"/><line x1="110" y1="-46" x2="112" y2="-8"/></g>
      <g fill="#f4f1ea" stroke="#3a2416" stroke-width="5"><circle cx="0" cy="-226" r="42"/><circle cx="-26" cy="-246" r="22"/><circle cx="24" cy="-250" r="24"/><circle cx="0" cy="-262" r="22"/></g>
      <!-- kayak gözlüğü alına itilmiş -->
      <path d="M-170 -62 Q0 -96 170 -62" stroke="#1e1e24" stroke-width="18" fill="none"/>
      <path ${CIZGI} d="M-128 -110 Q-130 -54 -70 -50 Q-30 -48 -10 -70 Q0 -78 10 -70 Q30 -48 70 -50 Q130 -54 128 -110 Q0 -128 -128 -110Z" fill="#ff8a1e"/>
      <path d="M-112 -104 Q0 -120 112 -104 Q110 -66 70 -64 Q30 -64 12 -84 Q0 -92 -12 -84 Q-30 -64 -70 -64 Q-110 -66 -112 -104Z" fill="#7c4dd1"/>
      <path d="M-96 -100 Q-60 -108 -30 -104 L-40 -86 Q-70 -90 -92 -84Z" fill="#fff" opacity=".55"/></g>`,
    ekstra: `<g fill="#e07a5f" opacity=".35"><ellipse cx="-104" cy="70" rx="40" ry="26"/><ellipse cx="104" cy="70" rx="40" ry="26"/></g>`,
  },
  osmanli: {
    x: 230, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 150, kafaRy: 166, omuz: 150,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#3b2f2a", ayakkabi: "#2a1d16",
    ten: "#d9a074", tenKoyu: "#b87e55", gozR: 27, gozX: 58, gozY: -4, agizY: 118, agizOlcek: 0.85,
    kol: "#d9a074", kolKoyu: "#b87e55", kasRenk: "#1d1410",
    govde: (k) => `
      <path ${CIZGI} d="M-140 212 Q-196 206 -214 290 Q-246 470 -214 620 L-200 780 L200 780 L214 620 Q246 470 214 290 Q196 206 140 212 Q0 244 -140 212Z" fill="#d9a074"/>
      <path d="M-120 330 Q-70 372 -14 344 M14 344 Q70 372 120 330" stroke="#b87e55" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M-150 470 Q0 560 150 470 Q170 560 120 610 Q0 650 -120 610 Q-170 560 -150 470Z" fill="#cf9468" opacity=".7"/>
      <ellipse cx="0" cy="540" rx="9" ry="13" fill="#9a6440"/>
      <g stroke="#5a3a28" stroke-width="3" opacity=".55" fill="none" stroke-linecap="round"><path d="M-30 300 q6 10 0 18 M-6 310 q6 10 0 18 M20 300 q6 10 0 18 M-14 400 q6 10 0 18 M8 420 q6 10 0 18"/></g>
      <path d="M-70 216 Q0 290 70 216" stroke="#2a1a10" stroke-width="5" fill="none"/>
      <path ${INCE} d="M0 286 L-12 304 L0 322 L12 304Z" fill="#c9a24a"/>
      <path ${CIZGI} d="M-212 640 Q0 668 212 640 L208 780 L-208 780Z" fill="#3b2f2a"/>
      <rect ${INCE} x="-214" y="628" width="428" height="34" fill="#5a3a22"/><rect ${INCE} x="-26" y="622" width="52" height="46" rx="6" fill="#b89a4a"/>`,
    sirtGovde: `
      <path ${CIZGI} d="M-140 212 Q-196 206 -214 290 Q-246 470 -214 620 L-200 780 L200 780 L214 620 Q246 470 214 290 Q196 206 140 212 Q0 236 -140 212Z" fill="#d4996c"/>
      <path d="M0 236 Q-8 420 0 620" stroke="#b07a50" stroke-width="6" fill="none"/>
      <path d="M-140 300 Q-80 290 -60 380 Q-100 420 -150 400 M140 300 Q80 290 60 380 Q100 420 150 400" stroke="#b07a50" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M-210 560 Q-170 600 -120 590 M210 560 Q170 600 120 590" stroke="#b07a50" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M-70 220 Q0 250 70 220" stroke="#2a1a10" stroke-width="5" fill="none"/>
      <path ${CIZGI} d="M-212 640 Q0 668 212 640 L214 790 Q110 850 0 800 Q-110 850 -214 790Z" fill="#3b2f2a"/>
      <path d="M0 668 L0 800 M-170 760 Q-90 800 -14 772 M170 760 Q90 800 14 772" stroke="#24201c" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect ${INCE} x="-214" y="628" width="428" height="34" fill="#5a3a22"/>`,
    sirtKafa: `<ellipse ${CIZGI} cx="-148" cy="10" rx="30" ry="44" fill="#b87e55"/><ellipse ${CIZGI} cx="148" cy="10" rx="30" ry="44" fill="#b87e55"/>
      <ellipse ${CIZGI} cx="0" cy="0" rx="150" ry="166" fill="#d4996c"/>
      <ellipse cx="30" cy="-100" rx="56" ry="26" fill="#fff" opacity=".25" transform="rotate(10 30 -100)"/>
      <path d="M-120 110 Q0 150 120 110" stroke="#b07a50" stroke-width="6" fill="none"/>
      <g fill="#3a2a20" opacity=".35"><circle cx="-90" cy="60" r="3"/><circle cx="-60" cy="80" r="3"/><circle cx="60" cy="80" r="3"/><circle cx="90" cy="60" r="3"/><circle cx="0" cy="90" r="3"/></g>`,
    sacArka: ``,
    sacOn: `<g fill="#2a1d16" opacity=".35"><path d="M-150 -30 Q-148 40 -138 70 L-128 66 Q-136 20 -134 -26Z M150 -30 Q148 40 138 70 L128 66 Q136 20 134 -26Z"/></g>
      <ellipse cx="-30" cy="-112" rx="58" ry="24" fill="#fff" opacity=".3" transform="rotate(-10 -30 -112)"/>`,
    ekstra: `
      <path ${CIZGI} d="M-6 92 Q-60 70 -110 92 Q-150 108 -158 76 Q-150 120 -110 122 Q-60 118 -8 104 Q0 98 8 104 Q60 118 110 122 Q150 120 158 76 Q150 108 110 92 Q60 70 6 92 Q0 88 -6 92Z" fill="#1d1410"/>
      <path d="M-90 92 Q-60 86 -30 94 M30 94 Q60 86 90 92" stroke="#4a3a30" stroke-width="4" fill="none" stroke-linecap="round"/>
      <g fill="#2a1d16" opacity=".22"><circle cx="-60" cy="150" r="3"/><circle cx="-36" cy="160" r="3"/><circle cx="-12" cy="164" r="3"/><circle cx="12" cy="164" r="3"/><circle cx="36" cy="160" r="3"/><circle cx="60" cy="150" r="3"/><circle cx="-80" cy="136" r="3"/><circle cx="80" cy="136" r="3"/></g>`,
  },
  serif: {
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 146, kafaRy: 160, omuz: 136,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#2b2b30", ayakkabi: "#1a1410",
    ten: "#eab894", tenKoyu: "#cf9874", gozR: 26, gozX: 56, gozY: 0, agizY: 112, agizOlcek: 0.85,
    kol: "#f4f1ea", kolKoyu: "#d9d4c8", kasRenk: "#9a9a9a",
    govde: (k) => `
      <path ${CIZGI} d="M-130 212 Q-180 206 -200 280 Q-232 520 -196 780 L196 780 Q232 520 200 280 Q180 206 130 212 Q0 246 -130 212Z" fill="#f4f1ea"/>
      <path ${CIZGI} d="M-130 212 Q-180 206 -200 280 Q-232 520 -196 780 L-40 780 L-30 330 L-70 226Z M130 212 Q180 206 200 280 Q232 520 196 780 L40 780 L30 330 L70 226Z" fill="#1e1e24"/>
      <path d="M-56 218 L0 280 L56 218" stroke="#3a2416" stroke-width="5" fill="#f4f1ea"/>
      <path ${INCE} d="M0 262 L-40 250 L-34 280Z M0 262 L40 250 L34 280Z" fill="#111"/><path d="M-6 268 L-26 380 M6 268 L26 380" stroke="#111" stroke-width="6"/>
      <g fill="#d9d4c8"><circle cx="0" cy="420" r="6"/><circle cx="0" cy="500" r="6"/></g>
      <g transform="translate(-130 400)"><path d="M0 -36 L10 -12 36 -12 16 4 24 30 0 14 -24 30 -16 4 -36 -12 -10 -12Z" fill="#e1ad01" stroke="#3a2416" stroke-width="4"/><circle r="6" fill="#fff1a8"/></g>`,
    sacArka: ``,
    sacOn: `<path d="M-146 -30 Q-150 30 -140 70 L-124 64 Q-130 20 -128 -26Z M146 -30 Q150 30 140 70 L124 64 Q130 20 128 -26Z" fill="#c8c8c8" stroke="#3a2416" stroke-width="4"/>
      <g transform="translate(0 -96)">
        <path ${CIZGI} d="M-200 0 Q-0 -58 200 0 Q236 -6 262 -40 Q250 30 170 44 Q0 70 -170 44 Q-250 30 -262 -40 Q-236 -6 -200 0Z" fill="#1c1a1c"/>
        <path ${CIZGI} d="M-132 -10 Q-150 -120 -110 -172 Q-60 -150 0 -186 Q60 -150 110 -172 Q150 -120 132 -10 Q0 -34 -132 -10Z" fill="#1c1a1c"/>
        <path d="M-40 -170 Q0 -130 40 -170" stroke="#000" stroke-width="5" fill="none" opacity=".35"/>
        <path ${INCE} d="M-134 -24 Q0 -48 134 -24 L132 -2 Q0 -26 -132 -2Z" fill="#3a3438"/>
        <path d="M-180 26 Q0 52 180 26" stroke="#fff" stroke-width="4" fill="none" opacity=".12"/>
      </g>`,
    ekstra: `<path ${CIZGI} d="M-80 88 Q-40 66 0 80 Q40 66 80 88 Q60 104 30 96 Q12 106 0 94 Q-12 106 -30 96 Q-60 104 -80 88Z" fill="#cfcfcf"/>
      <path d="M-100 30 Q-80 44 -60 36 M60 36 Q80 44 100 30" stroke="#b07a58" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  },
  kovboy: {
    x: 860, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 148, kafaRy: 164, omuz: 140,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#3a3328", ayakkabi: "#4a2e1a",
    ten: "#dfae88", tenKoyu: "#c08e68", gozR: 26, gozX: 58, gozY: -2, agizY: 110, agizOlcek: 0.85, kasRenk: "#1a1410",
    kol: "#2e3a3a", kolKoyu: "#243030",
    govde: (k) => `
      <path ${CIZGI} d="M-132 212 Q-184 206 -204 280 Q-236 520 -198 780 L198 780 Q236 520 204 280 Q184 206 132 212 Q0 246 -132 212Z" fill="#2e3a3a"/>
      <path ${CIZGI} d="M-110 214 Q0 300 110 214 L60 330 Q0 360 -60 330Z" fill="#8a2f22"/>
      <path d="M-20 340 L-30 420 M20 340 L34 410" stroke="#8a2f22" stroke-width="18" stroke-linecap="round"/>
      <path d="M0 360 L0 780" stroke="#1d2626" stroke-width="5"/>
      <path ${INCE} d="M-150 380 L-60 380 L-60 450 L-150 450Z M150 380 L60 380 L60 450 L150 450Z" fill="#283232"/>
      <rect ${INCE} x="-200" y="640" width="400" height="40" fill="#4a2e1a"/><rect ${INCE} x="-30" y="634" width="60" height="52" rx="8" fill="#b8b8c0"/>
      <rect ${INCE} x="140" y="660" width="60" height="120" rx="10" fill="#5a3a22"/><rect ${INCE} x="156" y="620" width="28" height="60" rx="6" fill="#6e5a40"/>`,
    sacArka: `<path ${CIZGI} d="M-150 -40 Q-176 80 -150 150 Q-128 100 -132 20Z M150 -40 Q176 80 150 150 Q128 100 132 20Z" fill="#1a1410"/>`,
    sacOn: `<g transform="translate(0 -96)">
        <path ${CIZGI} d="M-200 0 Q-0 -58 200 0 Q236 -6 262 -40 Q250 30 170 44 Q0 70 -170 44 Q-250 30 -262 -40 Q-236 -6 -200 0Z" fill="#141214"/>
        <path ${CIZGI} d="M-132 -10 Q-150 -120 -110 -172 Q-60 -150 0 -186 Q60 -150 110 -172 Q150 -120 132 -10 Q0 -34 -132 -10Z" fill="#141214"/>
        <path d="M-40 -170 Q0 -130 40 -170" stroke="#000" stroke-width="5" fill="none" opacity=".35"/>
        <path ${INCE} d="M-134 -24 Q0 -48 134 -24 L132 -2 Q0 -26 -132 -2Z" fill="#2a2628"/><g fill="#c9c9d1" stroke="#3a2416" stroke-width="2"><circle cx="-90" cy="-14" r="7"/><circle cx="-45" cy="-21" r="7"/><circle cx="0" cy="-24" r="7"/><circle cx="45" cy="-21" r="7"/><circle cx="90" cy="-14" r="7"/></g>
        <path d="M-180 26 Q0 52 180 26" stroke="#fff" stroke-width="4" fill="none" opacity=".12"/>
      </g>`,
    ekstra: `
      <path d="M-128 60 Q-120 160 -40 190 Q0 200 40 190 Q120 160 128 60 Q110 120 60 140 Q0 160 -60 140 Q-110 120 -128 60Z" fill="#2a1d16" opacity=".55"/>
      <path ${CIZGI} d="M-80 92 Q-40 74 0 86 Q40 74 80 92 Q60 104 30 98 Q12 106 0 98 Q-12 106 -30 98 Q-60 104 -80 92Z" fill="#1a1410"/>
      <path d="M-4 140 L-4 168 M8 140 L8 166" stroke="#1a1410" stroke-width="10" stroke-linecap="round"/>`,
  },
  sarhos: {
    x: 300, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 140, kafaRy: 166, omuz: 134,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#6a5a44", ayakkabi: "#3a2414",
    ten: "#efc29c", tenKoyu: "#d4a27c", gozR: 25, gozX: 56, gozY: 0, agizY: 112, agizOlcek: 0.85, kasRenk: "#a8742c",
    kol: "#f3ede0", kolKoyu: "#dcd3c0",
    govde: (k) => `
      <path ${CIZGI} d="M-130 212 Q-186 206 -206 284 Q-238 520 -200 780 L200 780 Q238 520 206 284 Q186 206 130 212 Q0 246 -130 212Z" fill="#f3ede0"/>
      <path d="M-150 330 Q-120 420 -150 520 M150 330 Q120 430 150 540 M-60 560 Q-20 600 -70 660 M70 600 Q30 650 80 700" stroke="#cfc4ae" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path ${CIZGI} d="M-130 212 Q-186 206 -206 284 Q-238 520 -200 780 L-70 780 L-60 360 L-80 226Z M130 212 Q186 206 206 284 Q238 520 200 780 L70 780 L60 360 L80 226Z" fill="#5a3a24"/>
      <path ${CIZGI} d="M-80 214 Q0 290 80 214 L40 300 Q0 320 -40 300Z" fill="#9a3a22"/>
      <path d="M-14 300 L-30 380 M14 300 L26 372" stroke="#9a3a22" stroke-width="16" stroke-linecap="round"/>
      <g fill="#c9a24a"><circle cx="-62" cy="430" r="7"/><circle cx="-62" cy="520" r="7"/><circle cx="-62" cy="610" r="7"/></g>
      <path d="M-30 470 L-14 520 M10 590 L30 640" stroke="#b8a888" stroke-width="5" stroke-linecap="round"/>
      <rect ${INCE} x="-202" y="700" width="404" height="34" fill="#3a2414"/>`,
    sacArka: `<path ${CIZGI} d="M-150 -40 Q-178 60 -156 130 Q-130 90 -132 20Z M150 -40 Q178 60 156 130 Q130 90 132 20Z" fill="#c8963c"/>`,
    sacOn: `<path ${CIZGI} d="M-150 -20 Q-176 -110 -110 -160 Q-60 -200 0 -190 Q70 -204 120 -158 Q176 -110 150 -20 Q136 -70 110 -86 Q120 -40 96 -30 Q86 -80 50 -100 Q40 -60 10 -60 Q0 -96 -30 -104 Q-40 -60 -80 -60 Q-80 -96 -110 -90 Q-130 -60 -150 -20Z" fill="#d6a446"/>
      <path d="M-90 -150 Q-60 -170 -20 -160 M40 -170 Q80 -164 110 -140" stroke="#f1cf7a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M-40 -188 Q-50 -230 -20 -236 M30 -196 Q40 -232 70 -226" stroke="#3a2416" stroke-width="6" fill="#d6a446" stroke-linecap="round"/>`,
    ekstra: `<path d="M-120 70 Q-110 170 -40 196 Q0 206 40 196 Q110 170 120 70 Q100 130 50 146 Q0 160 -50 146 Q-100 130 -120 70Z" fill="#b8884a" opacity=".45"/>
      <path ${INCE} d="M-60 92 Q-30 80 0 88 Q30 80 60 92 Q40 100 0 96 Q-40 100 -60 92Z" fill="#c8963c"/>
      <ellipse cx="0" cy="62" rx="26" ry="16" fill="#e8705a" opacity=".55"/>`,
  },
  kumarbaz: {
    x: 760, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 132, kafaRy: 170, omuz: 134,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#1a1a20", ayakkabi: "#0e0e10",
    ten: "#e6b48e", tenKoyu: "#c9946e", gozR: 24, gozX: 54, gozY: -2, agizY: 112, agizOlcek: 0.82, kasRenk: "#141012",
    kol: "#1c1c22", kolKoyu: "#141418",
    govde: (k) => `
      <path ${CIZGI} d="M-128 212 Q-184 206 -204 284 Q-236 520 -214 840 L214 840 Q236 520 204 284 Q184 206 128 212 Q0 246 -128 212Z" fill="#1c1c22"/>
      <path ${CIZGI} d="M-58 218 L0 470 L58 218 Q0 246 -58 218Z" fill="#f4f1ea"/>
      <path ${CIZGI} d="M-22 236 Q0 252 22 236 L14 262 L-14 262Z" fill="#7a1420"/>
      <path ${INCE} d="M-58 218 L-110 214 L-136 330 L-90 350 L-110 400 L0 520Z M58 218 L110 214 L136 330 L90 350 L110 400 L0 520Z" fill="#26262e"/>
      <path d="M-30 300 L-40 320 M30 300 L40 320" stroke="#3a2416" stroke-width="3"/>
      <path d="M90 430 Q120 440 130 470" stroke="#c9a24a" stroke-width="5" fill="none"/><circle cx="130" cy="476" r="9" fill="#c9a24a"/>
      <path d="M-200 640 L-150 840 M200 640 L150 840" stroke="#0e0e12" stroke-width="5" opacity=".7"/>`,
    sacArka: `<path ${CIZGI} d="M-140 -60 Q-200 120 -180 300 Q-150 330 -120 300 Q-130 140 -120 40Z M140 -60 Q200 120 180 300 Q150 330 120 300 Q130 140 120 40Z" fill="#141012"/>`,
    sacOn: `<path ${CIZGI} d="M-140 30 Q-160 -100 -90 -160 Q0 -206 90 -160 Q160 -100 140 30 Q130 -50 60 -110 Q20 -80 -10 -116 Q-60 -80 -110 -60 Q-130 -20 -140 30Z" fill="#141012"/>
      <path d="M-70 -150 Q-20 -176 40 -160" stroke="#4a4048" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    ekstra: `<path ${INCE} d="M-56 90 Q-28 78 0 86 Q28 78 56 90 Q60 110 70 120 Q40 104 0 98 Q-40 104 -70 120 Q-60 110 -56 90Z" fill="#141012"/>
      <path d="M-4 150 L-4 180 M6 150 L6 178" stroke="#141012" stroke-width="7" stroke-linecap="round"/>`,
  },
  velet: {
    x: 760, y: 625, olcek: 0.9, ayakta: { y: 1110, olcek: 0.62 }, kafaRx: 146, kafaRy: 158, omuz: 128, cil: true,
    kalca: 640, uyluk: 170, baldir: 150, pantolon: "#5a4a36", ayakkabi: "#3a2414",
    ten: "#f0c6a0", tenKoyu: "#d4a27c", gozR: 30, gozX: 56, gozY: 4, agizY: 104, agizOlcek: 0.8, kasRenk: "#5a3a1e",
    kol: "#7a96b8", kolKoyu: "#5e7a9a",
    govde: (k) => `
      <path ${CIZGI} d="M-122 212 Q-170 206 -188 274 Q-212 450 -184 660 L184 660 Q212 450 188 274 Q170 206 122 212 Q0 244 -122 212Z" fill="#7a96b8"/>
      <path ${CIZGI} d="M-122 212 Q-170 206 -188 274 Q-212 450 -184 660 L-50 660 L-44 330 L-66 224Z M122 212 Q170 206 188 274 Q212 450 184 660 L50 660 L44 330 L66 224Z" fill="#7a5232"/>
      <path d="M-50 222 L0 270 L50 222" stroke="#3a2416" stroke-width="5" fill="#7a96b8"/>
      <g fill="#c9a24a"><circle cx="-48" cy="400" r="6"/><circle cx="-48" cy="480" r="6"/></g>
      <rect ${INCE} x="-186" y="600" width="372" height="30" fill="#3a2414"/><rect ${INCE} x="-22" y="596" width="44" height="38" rx="6" fill="#c9a24a"/>`,
    sacArka: ``,
    sacOn: `<path d="M-146 -10 Q-150 -60 -120 -80 L-110 -20Z M146 -10 Q150 -60 120 -80 L110 -20Z" fill="#7a4a20" stroke="#3a2416" stroke-width="4"/>
      <g class="sapka"><g transform="translate(0 -92)">
        <path ${CIZGI} d="M-196 0 Q0 -50 196 0 Q226 -6 248 -34 Q236 26 166 40 Q0 64 -166 40 Q-236 26 -248 -34 Q-226 -6 -196 0Z" fill="#8a5a30"/>
        <path ${CIZGI} d="M-126 -8 Q-140 -110 -104 -156 Q-56 -138 0 -170 Q56 -138 104 -156 Q140 -110 126 -8 Q0 -30 -126 -8Z" fill="#8a5a30"/>
        <path d="M-36 -156 Q0 -120 36 -156" stroke="#000" stroke-width="5" fill="none" opacity=".3"/>
        <path ${INCE} d="M-128 -22 Q0 -44 128 -22 L126 -2 Q0 -24 -126 -2Z" fill="#4a2e16"/>
      </g></g>`,
    ekstra: `<path d="M-30 150 Q0 160 30 150" stroke="#c9946e" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`,
  },
  sakalli: {
    x: 860, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 150, kafaRy: 164, omuz: 144,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#4a3a2a", ayakkabi: "#2a1a10",
    ten: "#dca684", tenKoyu: "#bf8a66", gozR: 24, gozX: 58, gozY: -4, agizY: 112, agizOlcek: 0.85, kasRenk: "#2a1a10",
    kol: "#d9cfba", kolKoyu: "#bfb49c",
    govde: (k) => `
      <path ${CIZGI} d="M-136 212 Q-190 206 -210 284 Q-242 520 -204 780 L204 780 Q242 520 210 284 Q190 206 136 212 Q0 246 -136 212Z" fill="#d9cfba"/>
      <path ${CIZGI} d="M-136 212 Q-190 206 -210 284 Q-242 520 -204 780 L-46 780 L-40 330 L-70 226Z M136 212 Q190 206 210 284 Q242 520 204 780 L46 780 L40 330 L70 226Z" fill="#3e2a1c"/>
      <g fill="#c9a24a"><circle cx="-44" cy="420" r="6"/><circle cx="-44" cy="520" r="6"/><circle cx="-44" cy="620" r="6"/></g>
      <rect ${INCE} x="-206" y="680" width="412" height="38" fill="#2a1a10"/><rect ${INCE} x="-24" y="676" width="48" height="46" rx="6" fill="#9a9aa2"/>`,
    sacArka: ``,
    sacOn: `<g transform="translate(0 -96)">
        <path ${CIZGI} d="M-200 0 Q0 -54 200 0 Q232 -6 256 -36 Q244 28 170 42 Q0 66 -170 42 Q-244 28 -256 -36 Q-232 -6 -200 0Z" fill="#6e4a2a"/>
        <path ${CIZGI} d="M-130 -10 Q-146 -116 -108 -166 Q-58 -146 0 -180 Q58 -146 108 -166 Q146 -116 130 -10 Q0 -32 -130 -10Z" fill="#6e4a2a"/>
        <path ${INCE} d="M-132 -24 Q0 -46 132 -24 L130 -2 Q0 -24 -130 -2Z" fill="#2a1a10"/>
      </g>`,
    ekstra: `<path ${CIZGI} d="M-140 30 Q-150 150 -90 220 Q-40 270 0 272 Q40 270 90 220 Q150 150 140 30 Q120 110 70 120 Q30 100 0 108 Q-30 100 -70 120 Q-120 110 -140 30Z" fill="#3a2414"/>
      <path ${CIZGI} d="M-84 92 Q-40 70 0 84 Q40 70 84 92 Q60 108 30 100 Q12 110 0 98 Q-12 110 -30 100 Q-60 108 -84 92Z" fill="#2a1a10"/>`,
  },
  komedyen: {
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 162, kafaRy: 152, omuz: 140,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#2c3448", ayakkabi: "#5a3a22",
    ten: "#efbf98", tenKoyu: "#d59f78", gozR: 24, gozX: 58, gozY: -8, agizY: 104, agizOlcek: 0.9, kasRenk: "#4a3324",
    kol: "#b4513a", kolKoyu: "#94402c",
    govde: (k) => `
      <path ${CIZGI} d="M-128 212 Q-184 206 -206 282 Q-262 540 -212 780 L212 780 Q262 540 206 282 Q184 206 128 212 Q0 246 -128 212Z" fill="#b4513a"/>
      <g stroke="#94402c" stroke-width="4" opacity=".55" fill="none">${[300, 380, 460, 540, 620].map(y => `<path d="M-220 ${y} Q0 ${y + 18} 220 ${y}"/>`).join("")}</g>
      <rect ${INCE} x="-214" y="740" width="428" height="40" rx="10" fill="#94402c"/>
      <g stroke="#7a3424" stroke-width="4" opacity=".6">${[-180, -140, -100, -60, -20, 20, 60, 100, 140, 180].map(x => `<line x1="${x}" y1="744" x2="${x}" y2="776"/>`).join("")}</g>
      <path ${CIZGI} d="M-74 214 Q0 262 74 214 L62 248 Q0 290 -62 248Z" fill="#94402c"/>
      <path d="M-44 230 Q0 262 44 230" stroke="#3a2416" stroke-width="4" fill="#f4f1ea"/>`,
    sacArka: ``,
    // orta yaşlı, tepesi kel (parlak), yanlarda kırlaşmış saç; tombul yanaklar, kısa bıyık ve kısa sakal
    sacOn: `<ellipse cx="-30" cy="-118" rx="58" ry="20" fill="#fff" opacity=".45" transform="rotate(-14 -30 -118)"/>
      <path d="M-50 -88 Q0 -100 50 -88 M-36 -70 Q0 -78 36 -70" stroke="#c98e6a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
      <path ${CIZGI} d="M-166 40 Q-182 -30 -160 -82 Q-146 -104 -120 -100 Q-132 -60 -128 -20 Q-140 10 -150 52Z" fill="#5a4030"/>
      <path ${CIZGI} d="M166 40 Q182 -30 160 -82 Q146 -104 120 -100 Q132 -60 128 -20 Q140 10 150 52Z" fill="#5a4030"/>
      <path d="M-164 -40 Q-156 -70 -138 -86 M164 -40 Q156 -70 138 -86" stroke="#a8a8a8" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    ekstra: `<ellipse cx="-104" cy="66" rx="40" ry="30" fill="#e8a888" opacity=".25"/><ellipse cx="104" cy="66" rx="40" ry="30" fill="#e8a888" opacity=".25"/>
      <path d="M-156 50 Q-150 150 -80 176 Q0 198 80 176 Q150 150 156 50 Q140 124 96 148 Q50 166 0 166 Q-50 166 -96 148 Q-140 124 -156 50Z" fill="#4a3324" opacity=".55"/>
      <path ${CIZGI} d="M-66 84 Q-34 66 0 76 Q34 66 66 84 Q52 98 26 92 Q12 100 0 90 Q-12 100 -26 92 Q-52 98 -66 84Z" fill="#5a4030"/>`,
  },
  oglan: {
    x: 470, y: 625, olcek: 0.9, ayakta: { y: 1220, olcek: 0.55 }, kafaRx: 150, kafaRy: 156, omuz: 124, cil: true,
    kalca: 600, uyluk: 150, baldir: 130, pantolon: "#3b5ea8", ayakkabi: "#e34a3a",
    ten: "#f4c9a2", tenKoyu: "#dba882", gozR: 31, gozX: 58, gozY: 6, agizY: 102, agizOlcek: 0.85, kasRenk: "#3a2416",
    kol: "#f2c230", kolKoyu: "#d9aa20",
    govde: (k) => `
      <path ${CIZGI} d="M-118 212 Q-166 206 -182 270 Q-204 440 -178 620 L178 620 Q204 440 182 270 Q166 206 118 212 Q0 242 -118 212Z" fill="#f2c230"/>
      <path d="M-56 220 Q0 260 56 220" stroke="#3a2416" stroke-width="5" fill="#d9aa20"/>
      <path ${INCE} d="M0 360 L22 412 L78 414 L34 448 L50 502 L0 470 L-50 502 L-34 448 L-78 414 L-22 412Z" fill="#e34a3a"/>
      <rect ${INCE} x="-180" y="590" width="360" height="50" rx="12" fill="#3b5ea8"/>`,
    sacArka: ``,
    sacOn: `<path ${CIZGI} d="M-150 0 Q-170 -80 -120 -130 Q-140 -170 -90 -160 Q-70 -200 -20 -176 Q10 -214 50 -178 Q100 -196 110 -150 Q160 -150 150 -90 Q176 -50 150 0 Q130 -60 100 -76 Q100 -40 70 -40 Q60 -80 20 -86 Q10 -50 -30 -54 Q-30 -90 -70 -86 Q-90 -50 -120 -40 Q-130 -20 -150 0Z" fill="#6a3a1a"/>`,
    ekstra: `<path d="M-24 150 Q0 160 24 150" stroke="#dba882" stroke-width="4" fill="none" opacity=".6"/>`,
  },
  baba: {
    x: 300, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 160, kafaRy: 156, omuz: 150,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#6b6f78", ayakkabi: "#2a2a30",
    ten: "#d9a07a", tenKoyu: "#bf845e", gozR: 24, gozX: 60, gozY: 0, agizY: 110, agizOlcek: 0.9, kasRenk: "#14100e",
    kol: "#d89a2a", kolKoyu: "#b97f1c",
    govde: (k) => `
      <path ${CIZGI} d="M-142 212 Q-200 206 -222 290 Q-258 530 -212 780 L212 780 Q258 530 222 290 Q200 206 142 212 Q0 250 -142 212Z" fill="#d89a2a"/>
      <path ${CIZGI} d="M-120 210 Q-150 250 -110 280 Q0 320 110 280 Q150 250 120 210 Q0 262 -120 210Z" fill="#b97f1c"/>
      <path d="M-34 286 L-40 400 M34 286 L40 400" stroke="#f4f1ea" stroke-width="7" stroke-linecap="round"/>
      <circle cx="-40" cy="404" r="9" fill="#f4f1ea" stroke="#3a2416" stroke-width="3"/><circle cx="40" cy="404" r="9" fill="#f4f1ea" stroke="#3a2416" stroke-width="3"/>
      <path ${CIZGI} d="M-130 560 L130 560 L150 700 L-150 700Z" fill="#c98c22"/>
      <rect ${INCE} x="-214" y="740" width="428" height="40" rx="10" fill="#b97f1c"/>`,
    sacArka: ``,
    sacOn: `<g fill="#17120f" stroke="#3a2416" stroke-width="5">${[[-140, -40, 42], [-120, -100, 46], [-70, -140, 48], [-10, -158, 50], [50, -150, 48], [104, -120, 46], [140, -60, 42], [-40, -112, 40], [30, -116, 40]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
      <g fill="#2c241f" stroke="none">${[[-100, -120], [-20, -160], [60, -140], [120, -90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14"/>`).join("")}</g>`,
    ekstra: `<g fill="#fff" fill-opacity=".12" stroke="#1a1a1e" stroke-width="9"><circle cx="-60" cy="0" r="46"/><circle cx="60" cy="0" r="46"/></g>
      <path d="M-14 -4 Q0 -14 14 -4 M-106 -6 L-154 -16 M106 -6 L154 -16" stroke="#1a1a1e" stroke-width="9" fill="none" stroke-linecap="round"/>`,
  },
  komsu: {
    x: 780, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 150, kafaRy: 162, omuz: 146,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#4a6a9a", ayakkabi: "#5a3a22",
    ten: "#e4ad86", tenKoyu: "#c78e68", gozR: 25, gozX: 58, gozY: 0, agizY: 112, agizOlcek: 0.88, kasRenk: "#2a1a10",
    kol: "#b0302a", kolKoyu: "#8e2620",
    govde: (k) => `
      <clipPath id="komsuGovde"><path d="M-136 212 Q-194 206 -214 286 Q-252 530 -206 780 L206 780 Q252 530 214 286 Q194 206 136 212 Q0 248 -136 212Z"/></clipPath>
      <g clip-path="url(#komsuGovde)"><rect x="-260" y="190" width="520" height="600" fill="#b0302a"/>
        <g stroke="#2a1a1a" stroke-width="14" opacity=".55">${[-210, -140, -70, 0, 70, 140, 210].map(x => `<line x1="${x}" y1="190" x2="${x}" y2="790"/>`).join("")}${[270, 340, 410, 480, 550, 620, 690, 760].map(y => `<line x1="-260" y1="${y}" x2="260" y2="${y}"/>`).join("")}</g></g>
      <path ${CIZGI} d="M-136 212 Q-194 206 -214 286 Q-252 530 -206 780 L206 780 Q252 530 214 286 Q194 206 136 212 Q0 248 -136 212Z" fill="none"/>
      <path ${CIZGI} d="M-60 218 L0 290 L60 218" fill="#8e2620"/><path d="M0 290 L0 780" stroke="#2a1a1a" stroke-width="5"/>
      <g fill="#e8d8b0"><circle cx="0" cy="380" r="7"/><circle cx="0" cy="480" r="7"/><circle cx="0" cy="580" r="7"/><circle cx="0" cy="680" r="7"/></g>`,
    sacArka: ``,
    sacOn: `<g transform="translate(0 -100)">
        <path ${CIZGI} d="M-146 20 Q-150 -110 0 -116 Q150 -110 146 20 Q0 -10 -146 20Z" fill="#2a5a8a"/>
        <path ${CIZGI} d="M-150 18 Q-40 0 40 20 Q120 30 230 70 Q200 90 120 70 Q0 40 -150 40Z" fill="#234c74"/>
        <circle cx="0" cy="-112" r="12" fill="#234c74" stroke="#3a2416" stroke-width="4"/>
        <path d="M-60 -80 Q0 -96 60 -80" stroke="#fff" stroke-width="5" fill="none" opacity=".3"/></g>`,
    ekstra: `<path ${CIZGI} d="M-76 90 Q-38 70 0 82 Q38 70 76 90 Q56 104 28 96 Q12 106 0 94 Q-12 106 -28 96 Q-56 104 -76 90Z" fill="#5a3a22"/>`,
  },
  operator: {
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 757, olcek: 0.78 },
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#2c3448", ayakkabi: "#3a2a30", etek: true,
    ten: "#f3c9a6", tenKoyu: "#dca783", gozR: 36, gozX: 58, gozY: -8, agizY: 98, agizOlcek: 0.88, kirpik: true, ruj: true, kasRenk: "#2a1a14",
    kol: "#7d62c4", kolKoyu: "#6650a8",
    govde: (k) => `
      <path ${CIZGI} d="M-118 215 Q-152 210 -172 264 Q-200 520 -200 780 L200 780 Q200 520 172 264 Q152 210 118 215 Q0 245 -118 215Z" fill="#7d62c4"/>
      <path ${CIZGI} d="M-70 216 L0 280 L70 216 L40 214 L0 250 L-40 214Z" fill="#f4f1ea"/>
      <rect ${INCE} x="-24" y="318" width="150" height="66" rx="10" fill="#f4f1ea"/><rect x="-24" y="318" width="150" height="14" rx="6" fill="#e07a2a"/>
      <text x="51" y="370" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="36" fill="#4a3a8a">MERVE</text>`,
    sacArka: `<path ${CIZGI} d="M-158 -10 Q-176 110 -140 170 Q-118 80 -126 20Z M158 -10 Q176 110 140 170 Q118 80 126 20Z" fill="#2a1a14"/>`,
    sacOn: `<circle ${CIZGI} cx="0" cy="-200" r="62" fill="#2a1a14"/>
      <path ${CIZGI} d="M-158 20 Q-176 -150 -30 -176 Q100 -186 154 -100 Q170 -40 158 20 Q140 -70 70 -104 Q10 -96 -40 -124 Q-120 -80 -158 20Z" fill="#2a1a14"/>
      <path d="M-40 -150 Q20 -170 80 -140" stroke="#4a3228" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M-170 0 Q-176 -190 0 -196 Q176 -190 170 0" stroke="#2c2c34" stroke-width="16" fill="none"/>
      <rect ${INCE} x="-196" y="-30" width="46" height="80" rx="18" fill="#2c2c34"/><rect ${INCE} x="150" y="-30" width="46" height="80" rx="18" fill="#2c2c34"/>
      <path d="M-180 40 Q-160 140 -60 130" stroke="#2c2c34" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-56" cy="130" r="14" fill="#2c2c34"/>`,
    ekstra: `<circle cx="-150" cy="70" r="9" fill="#f2c744" ${INCE}/><circle cx="150" cy="70" r="9" fill="#f2c744" ${INCE}/>`,
  },
  gamze: {
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 757, olcek: 0.78 },
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#2a2f44", ayakkabi: "#2a1a20", etek: true,
    ten: "#f0c4a0", tenKoyu: "#d8a47e", gozR: 34, gozX: 58, gozY: -8, agizY: 98, agizOlcek: 0.86, kirpik: true, ruj: true, kasRenk: "#4a1a18",
    kol: "#2f4a78", kolKoyu: "#253c64",
    govde: (k) => `
      <path ${CIZGI} d="M-118 215 Q-152 210 -172 264 Q-200 520 -200 780 L200 780 Q200 520 172 264 Q152 210 118 215 Q0 245 -118 215Z" fill="#2f4a78"/>
      <path ${CIZGI} d="M-64 216 L0 330 L64 216 L36 214 L0 270 L-36 214Z" fill="#f7f4ee"/>
      <path ${CIZGI} d="M-64 216 L-100 300 L-60 320 L0 330Z M64 216 L100 300 L60 320 L0 330Z" fill="#253c64"/>
      <path d="M0 330 L0 780" stroke="#1a2a48" stroke-width="5"/><g fill="#d8c090"><circle cx="-16" cy="470" r="9"/><circle cx="-16" cy="600" r="9"/></g>
      <rect ${INCE} x="-24" y="318" width="150" height="66" rx="10" fill="#f4f1ea"/><rect x="-24" y="318" width="150" height="14" rx="6" fill="#e07a2a"/>
      <text x="51" y="370" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="34" fill="#2f4a78">GAMZE</text>`,
    sacArka: `<path ${CIZGI} d="M-150 -60 Q-200 60 -186 200 Q-176 260 -120 250 Q-150 160 -130 40Z M150 -60 Q200 60 186 200 Q176 260 120 250 Q150 160 130 40Z" fill="#7a2a26"/>
      <path d="M-178 110 Q-160 160 -176 210 M178 110 Q160 160 176 210" stroke="#5a1c1a" stroke-width="6" fill="none"/>`,
    sacOn: `<path ${CIZGI} d="M-160 30 Q-180 -160 -10 -182 Q150 -186 166 -40 Q170 0 160 40 Q150 -50 100 -96 Q40 -60 -60 -70 Q-120 -40 -160 30Z" fill="#7a2a26"/>
      <path d="M-60 -70 Q20 -150 110 -150" stroke="#9a3c34" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M-170 0 Q-176 -190 0 -196 Q176 -190 170 0" stroke="#2c2c34" stroke-width="16" fill="none"/>
      <rect ${INCE} x="-196" y="-30" width="46" height="80" rx="18" fill="#2c2c34"/><rect ${INCE} x="150" y="-30" width="46" height="80" rx="18" fill="#2c2c34"/>
      <path d="M-180 40 Q-160 140 -60 130" stroke="#2c2c34" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-56" cy="130" r="14" fill="#2c2c34"/>`,
    ekstra: `<path d="M-150 66 L-150 96 M150 66 L150 96" stroke="#c9c9d4" stroke-width="5"/><circle cx="-150" cy="102" r="9" fill="#e8e8f0" ${INCE}/><circle cx="150" cy="102" r="9" fill="#e8e8f0" ${INCE}/>`,
  },
  hasan: {
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 150, kafaRy: 160, omuz: 146,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#8fb0d4", ayakkabi: "#5a3424",
    ten: "#e2a57c", tenKoyu: "#c8875e", gozR: 28, gozX: 58, gozY: -6, agizY: 108, agizOlcek: 0.9, kasRenk: "#2a1a10",
    kol: "#9cbde0", kolKoyu: "#82a4c8",
    govde: (k) => `
      <path ${CIZGI} d="M-130 212 Q-190 206 -212 286 Q-260 540 -214 780 L214 780 Q260 540 212 286 Q190 206 130 212 Q0 248 -130 212Z" fill="#9cbde0"/>
      <g stroke="#3e5f8c" stroke-width="10" opacity=".55">${[-170, -110, -50, 50, 110, 170].map(x => `<line x1="${x}" y1="240" x2="${x * 1.04}" y2="776"/>`).join("")}</g>
      <path ${CIZGI} d="M-80 214 L-20 300 L0 236 L20 300 L80 214 Q0 246 -80 214Z" fill="#c8dcf0"/>
      <path d="M0 240 L0 780" stroke="#3e5f8c" stroke-width="5"/>
      <g fill="#f4f1ea" stroke="#3a2416" stroke-width="3"><circle cx="0" cy="360" r="9"/><circle cx="0" cy="470" r="9"/><circle cx="0" cy="580" r="9"/><circle cx="0" cy="690" r="9"/></g>
      <path ${INCE} d="M60 330 L150 330 L146 420 L64 420Z" fill="#b4cde8"/>`,
    sacArka: ``,
    sacOn: `<path ${CIZGI} d="M-152 30 Q-170 -120 -70 -168 Q20 -200 110 -160 Q170 -120 154 30 Q146 -40 124 -70 Q100 -40 60 -96 Q30 -60 -20 -100 Q-60 -60 -110 -90 Q-140 -50 -152 30Z" fill="#3a2418"/>
      <path d="M-40 -170 Q10 -196 70 -176" stroke="#5a3a28" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path ${INCE} d="M-152 30 L-150 80 Q-140 60 -138 30Z M152 30 L150 80 Q140 60 138 30Z" fill="#3a2418"/>`,
    ekstra: `<path d="M-120 60 Q-110 170 0 186 Q110 170 120 60 Q100 130 0 140 Q-100 130 -120 60Z" fill="#3a2418" opacity=".22"/>
      <path ${INCE} d="M-62 92 Q-30 76 0 84 Q30 76 62 92 Q40 100 0 94 Q-40 100 -62 92Z" fill="#3a2418"/>`,
  },
  koca: {
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 152, kafaRy: 160, omuz: 144,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#6a6e78", ayakkabi: "#3a3a44",
    ten: "#f0c09a", tenKoyu: "#d8a07a", gozR: 26, gozX: 56, gozY: -6, agizY: 106, agizOlcek: 0.9, kasRenk: "#2a1a12",
    kol: "#e0a83a", kolKoyu: "#c89030",
    govde: (k) => `
      <path ${CIZGI} d="M-128 212 Q-186 206 -208 286 Q-254 540 -210 780 L210 780 Q254 540 208 286 Q186 206 128 212 Q0 248 -128 212Z" fill="#e0a83a"/>
      <path d="M-56 220 Q0 262 56 220" stroke="#3a2416" stroke-width="6" fill="none"/>
      <path ${INCE} d="M-60 400 L60 400 L50 470 L-50 470Z" fill="#c89030" opacity=".7"/>
      <text x="0" y="455" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="42" fill="#fff3d0">☕</text>`,
    sacArka: ``,
    sacOn: `<path ${CIZGI} d="M-150 20 Q-168 -130 -50 -166 Q60 -190 130 -140 Q166 -100 152 20 Q140 -60 100 -90 Q20 -110 -40 -96 Q-110 -80 -136 -20 Q-146 0 -150 20Z" fill="#4a2e1e"/>
      <path d="M-50 -150 Q40 -176 110 -130" stroke="#6a4430" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    ekstra: `<path d="M-130 30 Q-124 178 0 194 Q124 178 130 30 Q114 140 0 154 Q-114 140 -130 30Z" fill="#4a2e1e" opacity=".8"/>
      <path ${INCE} d="M-60 88 Q-30 72 0 80 Q30 72 60 88 Q38 98 0 92 Q-38 98 -60 88Z" fill="#4a2e1e"/>
      <path d="M-84 32 Q-60 44 -36 36 M36 36 Q60 44 84 32" stroke="#c08a64" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
      <path d="M-150 0 Q-146 -40 -130 -60 M150 0 Q146 -40 130 -60" stroke="#9a8c84" stroke-width="10" fill="none" stroke-linecap="round"/>`,
  },
  esi: {
    x: 540, y: 640, olcek: 1.0, ayakta: { y: 757, olcek: 0.78 },
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#3a3e5a", ayakkabi: "#e8a0b0", etek: false,
    ten: "#f2c6a2", tenKoyu: "#daa682", gozR: 28, gozX: 58, gozY: -6, agizY: 100, agizOlcek: 0.86, kirpik: true, ruj: true, kasRenk: "#3a2014",
    kol: "#3a9a8e", kolKoyu: "#2e8278",
    govde: (k) => `
      <path ${CIZGI} d="M-118 215 Q-154 210 -174 264 Q-204 520 -206 780 L206 780 Q204 520 174 264 Q154 210 118 215 Q0 245 -118 215Z" fill="#3a9a8e"/>
      <g stroke="#2e8278" stroke-width="6" opacity=".7">${[300, 380, 460, 540, 620, 700].map(y => `<path d="M-180 ${y} Q-160 ${y + 14} -140 ${y} M140 ${y} Q160 ${y + 14} 180 ${y}" fill="none"/>`).join("")}</g>
      <path ${CIZGI} d="M-60 218 Q0 262 60 218 L40 214 Q0 240 -40 214Z" fill="#2e8278"/>
      <path d="M-40 240 L-40 780 M40 240 L40 780" stroke="#2e8278" stroke-width="6"/>`,
    sacArka: `<path ${CIZGI} d="M-160 -40 Q-196 120 -170 250 Q-150 290 -110 270 Q-140 150 -126 20Z M160 -40 Q196 120 170 250 Q150 290 110 270 Q140 150 126 20Z" fill="#3a2418"/>`,
    sacOn: `<path ${CIZGI} d="M-162 30 Q-178 -150 -10 -180 Q160 -182 168 -30 Q170 10 160 40 Q140 -60 60 -110 Q0 -80 -80 -100 Q-140 -50 -162 30Z" fill="#3a2418"/>
      <path d="M-70 -140 Q20 -170 100 -130" stroke="#5a3a28" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path ${INCE} d="M84 -148 L150 -118 L140 -98 L78 -128Z" fill="#f2c744"/>`,
    ekstra: `<path d="M-84 34 Q-60 44 -38 38 M38 38 Q60 44 84 34" stroke="#d09a78" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".6"/>
      <path d="M-66 76 Q-82 100 -70 124 M66 76 Q82 100 70 124" stroke="#d09a78" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".5"/>
      <g fill="#f2c744" ${INCE}><circle cx="-160" cy="84" r="11"/><circle cx="160" cy="84" r="11"/></g>`,
  },
  // --- "Vicdanımdan dolayı" stüdyo: delikanlı, Gülşah, anne, sunucu (kıyafet/saç benzerliği) ---
  delikanli: {
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 142, kafaRy: 164, omuz: 138,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#2e3a52", ayakkabi: "#1e1e22",
    ten: "#eab894", tenKoyu: "#d29a74", gozR: 29, gozX: 54, gozY: -4, agizY: 104, agizOlcek: 0.82, kasRenk: "#1a1410",
    kol: "#3e4248", kolKoyu: "#2e3136",
    govde: (k) => `
      <path ${CIZGI} d="M-124 212 Q-180 206 -202 286 Q-246 540 -204 780 L204 780 Q246 540 202 286 Q180 206 124 212 Q0 248 -124 212Z" fill="#3e4248"/>
      <path ${CIZGI} d="M-66 214 L0 300 L66 214 Q0 246 -66 214Z" fill="#22355e"/>
      <path ${CIZGI} d="M-124 212 L-70 206 L-30 330 L-60 340Z M124 212 L70 206 L30 330 L60 340Z" fill="#33363c"/>
      <path d="M0 300 L0 780" stroke="#1e2024" stroke-width="6"/>
      <g stroke="#2a2c30" stroke-width="4" opacity=".7" fill="none">${[380, 480, 580, 680].map(y => `<path d="M-196 ${y} Q-100 ${y + 14} -8 ${y} M8 ${y} Q100 ${y + 14} 196 ${y}"/>`).join("")}</g>
      <path d="M-150 300 Q-120 360 -150 420 M150 300 Q120 360 150 420" stroke="#55595f" stroke-width="5" fill="none" opacity=".8"/>`,
    sacArka: ``,
    sacOn: `<path ${CIZGI} d="M-148 0 Q-166 -112 -94 -166 Q-36 -198 14 -186 Q76 -200 120 -162 Q168 -112 150 0 Q142 -56 124 -82 Q104 -70 92 -100 Q66 -84 44 -110 Q20 -88 -6 -112 Q-30 -86 -56 -108 Q-78 -84 -100 -102 Q-130 -76 -148 0Z" fill="#1e1612"/>
      <path d="M-84 -150 Q-24 -172 30 -160 M50 -164 Q90 -168 116 -136" stroke="#3a2c24" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    ekstra: `<path d="M140 14 Q122 76 76 100" stroke="#e8c8a8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="72" cy="101" r="9" fill="#e0bc96" ${INCE}/>`,
  },
  safi: {   // saf tip yetişkin: kaküllü düz kesim, tepede dikilen tutam, sakal gölgesi, yeşil eşofman
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 156, kafaRy: 162, omuz: 142,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#2f6a44", ayakkabi: "#f2f2f2",
    ten: "#efbf98", tenKoyu: "#d69e78", gozR: 31, gozX: 56, gozY: -2, agizY: 106, agizOlcek: 0.9, kasRenk: "#3a2618",
    kol: "#2f7a4c", kolKoyu: "#24603c",
    govde: (k) => `
      <path ${CIZGI} d="M-126 212 Q-184 206 -206 286 Q-250 540 -208 780 L208 780 Q250 540 206 286 Q184 206 126 212 Q0 250 -126 212Z" fill="#2f7a4c"/>
      <path ${CIZGI} d="M-58 214 Q0 262 58 214 L48 206 Q0 240 -48 206Z" fill="#24603c"/>
      <path d="M0 236 L0 780" stroke="#1e4a30" stroke-width="7"/><rect x="-9" y="238" width="18" height="34" rx="5" fill="#d8dce4" stroke="#2a1a10" stroke-width="3"/>
      <path d="M-178 300 Q-200 540 -176 776 M178 300 Q200 540 176 776" stroke="#f4f4f0" stroke-width="12" fill="none"/>
      <path d="M-158 300 Q-178 540 -156 776 M158 300 Q178 540 156 776" stroke="#f4f4f0" stroke-width="12" fill="none"/>
      <path d="M-120 700 Q0 720 120 700" stroke="#24603c" stroke-width="5" fill="none"/>
      <ellipse cx="-110" cy="360" rx="30" ry="12" fill="#f4f4f0" opacity=".9"/>`,
    sacArka: ``,
    sacOn: `<path ${CIZGI} d="M-162 20 Q-176 -130 -60 -170 Q0 -186 60 -172 Q176 -136 162 20 Q154 -20 140 -40 L140 -66 Q90 -60 40 -64 Q-10 -58 -60 -66 Q-110 -60 -142 -66 L-142 -40 Q-156 -20 -162 20Z" fill="#3a2414"/>
      <path d="M-120 -66 L-118 -80 M-80 -66 L-78 -82 M-40 -64 L-38 -80 M0 -62 L2 -80 M40 -64 L42 -80 M80 -64 L82 -80 M120 -66 L122 -80" stroke="#5a3a22" stroke-width="6" stroke-linecap="round"/>
      <path ${CIZGI} d="M10 -176 Q0 -236 30 -252 Q16 -214 34 -178Z M30 -178 Q46 -226 80 -232 Q54 -204 52 -174Z" fill="#3a2414"/>
      <path d="M-100 -150 Q-40 -170 20 -160" stroke="#5a3a22" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    ekstra: `<g fill="#6a4a38" opacity=".35">${[[-118, 92], [-104, 120], [-86, 140], [-64, 154], [-40, 162], [-14, 166], [14, 166], [40, 162], [64, 154], [86, 140], [104, 120], [118, 92],
        [-110, 104], [-94, 132], [-74, 150], [-52, 160], [-28, 165], [0, 168], [28, 165], [52, 160], [74, 150], [94, 132], [110, 104], [-126, 76], [126, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2"/>`).join("")}</g>`,
  },
  gulsah: {
    x: 540, y: 640, olcek: 1.0, ayakta: { y: 757, olcek: 0.78 },
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#46648e", ayakkabi: "#26262c", etek: false,
    ten: "#efc2a0", tenKoyu: "#d6a280", gozR: 29, gozX: 56, gozY: -6, agizY: 100, agizOlcek: 0.84, kirpik: true, kasRenk: "#2a1a12", sasi: [-14, -4],
    kol: "#1e1e24", kolKoyu: "#141418",
    govde: (k) => `
      <path ${CIZGI} d="M-118 215 Q-156 210 -176 264 Q-206 520 -208 780 L208 780 Q206 520 176 264 Q156 210 118 215 Q0 245 -118 215Z" fill="#1e1e24"/>
      <path ${CIZGI} d="M-54 218 Q0 254 54 218 L40 214 Q0 236 -40 214Z" fill="#141418"/>
      <g stroke="#2c2c34" stroke-width="5" opacity=".9">${[-150, -90, -30, 30, 90, 150].map(x => `<line x1="${x}" y1="700" x2="${x}" y2="776"/>`).join("")}</g>
      <ellipse ${INCE} cx="88" cy="340" rx="44" ry="34" fill="#f6f6f8"/><path d="M62 336 Q88 324 114 336 M70 350 Q88 344 106 350" stroke="#9a9aa8" stroke-width="3" fill="none"/>`,
    sacArka: `<path ${CIZGI} d="M249 -14 Q244 14 235 39 Q225 64 233 94 Q240 125 219 144 Q198 163 175 177 Q153 191 139 214 Q124 238 98 241 Q72 245 48 248 Q24 251 -1 262 Q-26 273 -53 271 Q-79 268 -93 237 Q-106 205 -133 201 Q-159 198 -172 176 Q-185 154 -203 135 Q-220 116 -234 92 Q-248 69 -238 41 Q-227 14 -235 -13 Q-242 -39 -242 -69 Q-241 -98 -222 -119 Q-204 -140 -180 -153 Q-156 -166 -136 -180 Q-116 -195 -93 -202 Q-70 -210 -47 -217 Q-24 -223 -0 -223 Q24 -222 48 -219 Q72 -217 91 -200 Q109 -182 130 -172 Q152 -161 175 -148 Q197 -135 202 -108 Q206 -82 230 -62 Q253 -42 249 -14 Z" fill="#3a2a20"/>
      <path d="M-200 -40 Q-226 60 -206 160 M206 -30 Q230 70 210 170 M-150 -170 Q-80 -214 0 -214" stroke="#2a1c14" stroke-width="6" fill="none"/>`,
    sacOn: `<path ${CIZGI} d="M-176 60 Q-206 -150 -20 -200 Q180 -214 180 40 Q170 -10 156 -40 Q150 0 128 -30 Q116 -76 96 -40 Q90 -90 62 -50 Q52 -100 28 -60 Q8 -104 -10 -54 Q-30 -96 -48 -48 Q-66 -92 -84 -40 Q-100 -86 -116 -30 Q-132 -60 -146 -10 Q-150 30 -176 60Z" fill="#3a2a20"/>
      <path d="M-60 -170 Q0 -196 80 -170 M-150 -80 Q-180 -10 -172 70 M-30 -60 Q-20 -10 -40 30 M60 -50 Q76 -10 66 24 M150 -30 Q176 20 168 80" stroke="#5a4232" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    ekstra: ``,
  },
  anne: {
    x: 540, y: 640, olcek: 1.0, ayakta: { y: 757, olcek: 0.78 }, kafaRx: 156, kafaRy: 160,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#26262c", ayakkabi: "#1e1e22", etek: true,
    ten: "#eebc98", tenKoyu: "#d49e7a", gozR: 26, gozX: 58, gozY: -4, agizY: 100, agizOlcek: 0.84, kirpik: true, kasRenk: "#3a2a20",
    kol: "#24242a", kolKoyu: "#18181c",
    govde: (k) => `
      <path ${CIZGI} d="M-124 215 Q-166 210 -186 264 Q-216 520 -216 780 L216 780 Q216 520 186 264 Q166 210 124 215 Q0 245 -124 215Z" fill="#24242a"/>
      <g stroke="#7a7a86" stroke-width="3" opacity=".7">${[-170, -130, -90, -50, 50, 90, 130, 170].map(x => `<line x1="${x}" y1="${x < 0 ? 250 : 250}" x2="${x * 1.06}" y2="776"/>`).join("")}</g>
      <path d="M0 330 L0 780" stroke="#101014" stroke-width="5"/><g fill="#d8d0b0"><circle cx="-14" cy="470" r="8"/><circle cx="-14" cy="600" r="8"/></g>
      <ellipse ${INCE} cx="96" cy="350" rx="44" ry="34" fill="#f6f6f8"/><path d="M70 346 Q96 334 122 346 M78 360 Q96 354 114 360" stroke="#9a9aa8" stroke-width="3" fill="none"/>`,
    sacArka: `<path ${CIZGI} d="M-206 -40 Q-230 140 -190 250 L-150 300 Q0 330 150 300 L190 250 Q230 140 206 -40Z" fill="#7a2e6a"/>`,
    sacOn: `<path ${CIZGI} fill-rule="evenodd" d="M-212 -20 Q-214 -236 0 -238 Q214 -236 212 -20 Q216 140 196 236 Q100 300 0 296 Q-100 300 -196 236 Q-216 140 -212 -20Z
        M-144 -10 Q-148 -150 0 -154 Q148 -150 144 -10 Q150 110 96 160 Q50 196 0 196 Q-50 196 -96 160 Q-150 110 -144 -10Z" fill="#7a2e6a"/>
      <g fill="#c86aa8" opacity=".85">${[[-176, -120], [-120, -196], [-30, -214], [70, -206], [150, -150], [186, -40], [-188, -20], [-180, 100], [182, 90], [-140, 220], [130, 226], [0, 262], [-70, 250], [70, 252]].map(([x, y], i) => `<path d="M${x} ${y - 10} Q${x + 10} ${y} ${x} ${y + 10} Q${x - 10} ${y} ${x} ${y - 10}Z"/>${i % 2 ? `<circle cx="${x + 18}" cy="${y + 14}" r="5" fill="#e8b0d0"/>` : ""}`).join("")}</g>
      <path d="M-150 -60 Q-100 -150 0 -158" stroke="#9a4a88" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    ekstra: `<g fill="#fff" fill-opacity=".12" stroke="#3a2a2a" stroke-width="7">
        <rect x="-112" y="-40" width="100" height="74" rx="26"/><rect x="12" y="-40" width="100" height="74" rx="26"/></g>
      <path d="M-12 -14 Q0 -22 12 -14 M-112 -16 L-140 -24 M112 -16 L140 -24" stroke="#3a2a2a" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  },
  sunucu: {
    x: 540, y: 640, olcek: 1.0, ayakta: { y: 757, olcek: 0.78 },
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#26304e", ayakkabi: "#1e1e26", etek: false,
    ten: "#f2cba8", tenKoyu: "#dcab88", gozR: 30, gozX: 58, gozY: -8, agizY: 98, agizOlcek: 0.84, kirpik: true, ruj: true, kasRenk: "#8a6a40",
    kol: "#2c3a64", kolKoyu: "#223052",
    govde: (k) => `
      <path ${CIZGI} d="M-116 215 Q-150 210 -170 264 Q-198 520 -200 780 L200 780 Q198 520 170 264 Q150 210 116 215 Q0 245 -116 215Z" fill="#2c3a64"/>
      <path ${CIZGI} d="M-60 216 L0 290 L60 216 L36 214 L0 250 L-36 214Z" fill="#f2cba8"/>
      <path d="M0 290 L0 780" stroke="#1c2648" stroke-width="5"/>`,
    sacArka: `<path ${CIZGI} d="M-168 -40 Q-196 80 -176 160 Q-140 178 -116 150 Q-140 60 -128 0Z M168 -40 Q196 80 176 160 Q140 178 116 150 Q140 60 128 0Z" fill="#e8cf8a"/>`,
    sacOn: `<path ${CIZGI} d="M-170 40 Q-190 -170 0 -190 Q190 -170 176 30 Q150 -60 80 -100 Q40 -70 -20 -110 Q-110 -90 -150 -10 Q-164 10 -170 40Z" fill="#e8cf8a"/>
      <path d="M-60 -160 Q30 -184 120 -130 M-20 -110 Q60 -150 130 -90" stroke="#c8a860" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    ekstra: `<circle cx="-150" cy="70" r="8" fill="#e8e8f0" ${INCE}/><circle cx="150" cy="70" r="8" fill="#e8e8f0" ${INCE}/>`,
  },
  // --- Çağrı merkezi 3: kocaman bıyıklı, mavi gömlekli müşteri ---
  biyikli: {
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 154, kafaRy: 162, omuz: 148,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#4a4038", ayakkabi: "#2a1e18",
    ten: "#d9a06e", tenKoyu: "#bf8656", gozR: 27, gozX: 58, gozY: -10, agizY: 118, agizOlcek: 0.86, kasRenk: "#14100c",
    kol: "#5b8cc4", kolKoyu: "#4a78ae",
    govde: (k) => `
      <path ${CIZGI} d="M-132 212 Q-192 206 -214 286 Q-262 540 -216 780 L216 780 Q262 540 214 286 Q192 206 132 212 Q0 248 -132 212Z" fill="#5b8cc4"/>
      <path ${CIZGI} d="M-76 214 L-30 290 L0 240 L30 290 L76 214 Q0 246 -76 214Z" fill="#4a78ae"/>
      <path d="M0 240 L0 780" stroke="#3a5f8c" stroke-width="5"/>
      <g fill="#f4f1ea" stroke="#3a2416" stroke-width="3">${[320, 420, 520, 620, 720].map(y => `<circle cx="14" cy="${y}" r="7"/>`).join("")}</g>
      <path ${INCE} d="M-150 320 L-70 320 L-74 400 L-146 400Z" fill="#4a78ae"/><path d="M-150 336 L-70 336" stroke="#3a2416" stroke-width="4"/>
      <rect x="-120" y="300" width="14" height="40" rx="4" fill="#e8c040" stroke="#3a2416" stroke-width="3"/>`,
    sacArka: `<path ${CIZGI} d="M-156 -10 Q-170 50 -150 90 Q-138 40 -136 0Z M156 -10 Q170 50 150 90 Q138 40 136 0Z" fill="#141010"/>`,
    sacOn: `<path ${CIZGI} d="M-158 30 Q-176 -150 -20 -180 Q140 -186 164 -40 Q168 0 158 30 Q150 -40 120 -80 Q40 -110 -20 -96 Q-60 -130 -110 -96 Q-146 -50 -158 30Z" fill="#141010"/>
      <path d="M-20 -96 Q-30 -150 30 -170" stroke="#3a3434" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    ekstra: `<path ${CIZGI} d="M-120 104 Q-110 64 -60 70 Q-24 60 0 80 Q24 60 60 70 Q110 64 120 104 Q128 140 104 150 Q96 116 60 110 Q24 116 0 100 Q-24 116 -60 110 Q-96 116 -104 150 Q-128 140 -120 104Z" fill="#141010"/>
      <path d="M-90 92 Q-60 82 -30 88 M30 88 Q60 82 90 92" stroke="#3a3434" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  },
  // --- Kumbara: Mehmet Bey (dalgalı kahve saç, ince bıyık, açık mavi gömlek, yeşil süveter yelek) ---
  mehmet: {
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 144, kafaRy: 168, omuz: 140,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#5a4a3c", ayakkabi: "#3a2618",
    ten: "#ecc29c", tenKoyu: "#d4a47c", gozR: 32, gozX: 56, gozY: -10, agizY: 112, agizOlcek: 0.84, kasRenk: "#3a2418",
    kol: "#f5c518", kolKoyu: "#d8a80c",
    govde: (k) => `
      <path ${CIZGI} d="M-126 212 Q-184 206 -206 286 Q-252 540 -208 780 L208 780 Q252 540 206 286 Q184 206 126 212 Q0 248 -126 212Z" fill="#f5c518"/>
      <path d="M-150 300 Q-170 540 -160 770 M150 300 Q170 540 160 770" stroke="#d8a80c" stroke-width="8" fill="none" opacity=".7"/>
      <path ${CIZGI} d="M-70 212 L-4 300 L-50 330 L-96 228Z" fill="#ffe066"/><path ${CIZGI} d="M70 212 L4 300 L50 330 L96 228Z" fill="#ffe066"/>
      <path d="M0 296 L0 780" stroke="#2a1a10" stroke-width="5"/>
      <g fill="#fff6d0" stroke="#2a1a10" stroke-width="3">${[360, 450, 540, 630, 720].map(y => `<circle cx="16" cy="${y}" r="9"/>`).join("")}</g>
      <path ${CIZGI} d="M-150 380 L-70 380 L-72 450 Q-110 462 -148 450Z" fill="#f5c518"/><path d="M-150 380 L-70 380" stroke="#2a1a10" stroke-width="5"/>
      <path ${CIZGI} d="M-126 212 Q0 248 126 212" fill="none"/>`,
    sacArka: ``,
    sacOn: `<path ${CIZGI} d="M-146 -10 Q-164 -110 -96 -164 Q-40 -196 10 -186 Q70 -200 116 -164 Q166 -116 148 -10 Q140 -60 122 -84 Q96 -96 70 -104 Q40 -92 10 -108 Q-20 -94 -50 -106 Q-80 -94 -104 -100 Q-132 -80 -146 -10Z" fill="#5a3a24"/>
      <path d="M-80 -150 Q-30 -170 20 -158 M40 -164 Q80 -170 110 -140" stroke="#7a5438" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    ekstra: `<path ${INCE} d="M-50 92 Q-26 80 0 86 Q26 80 50 92 Q30 98 0 93 Q-30 98 -50 92Z" fill="#4a2e1c"/>
      <path d="M-110 70 Q-100 150 0 170 Q100 150 110 70" stroke="#5a3a24" stroke-width="3" fill="none" opacity=".35" stroke-dasharray="4 8"/>`,
  },
  huseyin: {
    x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 156, kafaRy: 160, omuz: 146,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#6e7078", ayakkabi: "#7a4a2a",
    ten: "#cf9468", tenKoyu: "#b47a52", gozR: 24, gozX: 58, gozY: -4, agizY: 112, agizOlcek: 0.9, kasRenk: "#14100e",
    kol: "#8a5a34", kolKoyu: "#74492a",
    govde: (k) => `
      <path ${CIZGI} d="M-132 212 Q-190 206 -212 286 Q-262 540 -214 780 L214 780 Q262 540 212 286 Q190 206 132 212 Q0 248 -132 212Z" fill="#8a5a34"/>
      <path ${CIZGI} d="M-70 218 Q-90 400 -96 780 L96 780 Q90 400 70 218 Q0 250 -70 218Z" fill="#f4f1ea"/>
      <path d="M-50 226 Q0 262 50 226" stroke="#3a2416" stroke-width="5" fill="none"/>
      <path ${INCE} d="M-96 230 Q-100 500 -104 780 M96 230 Q100 500 104 780" fill="none"/>
      <g fill="#c9a24a"><circle cx="-108" cy="380" r="8"/><circle cx="-110" cy="480" r="8"/><circle cx="-112" cy="580" r="8"/></g>
      <g stroke="#74492a" stroke-width="4" opacity=".7">${[300, 360, 420, 480, 540, 600, 660].map(y => `<line x1="-200" y1="${y}" x2="-110" y2="${y + 6}"/><line x1="110" y1="${y + 6}" x2="200" y2="${y}"/>`).join("")}</g>`,
    sacArka: ``,
    sacOn: `<path ${CIZGI} d="M-156 10 Q-170 -130 -60 -168 Q40 -190 120 -150 Q170 -110 158 10 Q146 -60 120 -86 Q60 -120 0 -116 Q-80 -112 -126 -70 Q-146 -40 -156 10Z" fill="#1c1612"/>
      <path d="M-150 -20 Q-146 -60 -126 -80 M150 -20 Q146 -60 126 -80" stroke="#9a9a9a" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M-60 -130 Q0 -150 70 -128" stroke="#3a302a" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    ekstra: `<path ${CIZGI} d="M-96 98 Q-50 66 0 80 Q50 66 96 98 Q90 120 60 112 Q30 122 0 104 Q-30 122 -60 112 Q-90 120 -96 98Z" fill="#14100e"/>`,
  },
  karisi: {
    x: 540, y: 640, olcek: 1.0, ayakta: { y: 757, olcek: 0.78 },
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#e2b090", ayakkabi: "#a04a6a", etek: true,
    ten: "#e8b48c", tenKoyu: "#cf9670", gozR: 32, gozX: 58, gozY: -4, agizY: 100, agizOlcek: 0.88, kirpik: true, kasRenk: "#3a2416",
    kol: "#8e4a8a", kolKoyu: "#763c72",
    govde: (k) => `
      <path ${CIZGI} d="M-120 215 Q-156 210 -176 264 Q-206 520 -210 780 L210 780 Q206 520 176 264 Q156 210 120 215 Q0 245 -120 215Z" fill="#8e4a8a"/>
      <g fill="#f2c0dc" opacity=".8">${[[-120, 320], [-40, 420], [90, 300], [130, 470], [-150, 560], [20, 600], [-80, 700], [120, 680]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12"/><circle cx="${x + 10}" cy="${y - 10}" r="6" fill="#fff"/>`).join("")}</g>
      <path d="M-56 222 Q0 260 56 222" stroke="#3a2416" stroke-width="5" fill="none"/>`,
    sacArka: `<path ${CIZGI} d="M-178 -40 Q-200 120 -150 236 Q0 270 150 236 Q200 120 178 -40Z" fill="#e8773a"/>`,
    sacOn: `<path ${CIZGI} d="M-176 40 Q-190 -150 0 -196 Q190 -150 176 40 Q160 -60 110 -110 Q0 -150 -110 -110 Q-160 -60 -176 40Z" fill="#e8773a"/>
      <g fill="#fff3c8">${[[-100, -140], [-20, -170], [70, -150], [130, -90], [-150, -60], [-60, -110], [30, -120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join("")}</g>
      <path d="M-170 60 Q-150 220 -30 250 M170 60 Q150 220 30 250" stroke="#e8773a" stroke-width="30" fill="none" stroke-linecap="round"/>
      <path ${INCE} d="M-30 236 L30 236 L52 290 L0 270 L-52 290Z" fill="#c95e28"/>`,
    ekstra: ``,
  },
  servisci: {
    x: 760, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 142, kafaRy: 160, omuz: 136,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#e07a2a", ayakkabi: "#2a2a30",
    ten: "#f2c8a4", tenKoyu: "#d8a682", gozR: 26, gozX: 54, gozY: 0, agizY: 106, agizOlcek: 0.88, kasRenk: "#6a4a20",
    kol: "#7a7f88", kolKoyu: "#666a72",
    govde: (k) => `
      <path ${CIZGI} d="M-126 212 Q-178 206 -198 282 Q-230 520 -196 780 L196 780 Q230 520 198 282 Q178 206 126 212 Q0 244 -126 212Z" fill="#7a7f88"/>
      <path ${CIZGI} d="M-120 330 L-110 780 L110 780 L120 330 Z" fill="#e07a2a"/>
      <path ${INCE} d="M-120 330 L-80 212 L-56 216 L-90 340Z M120 330 L80 212 L56 216 L90 340Z" fill="#e07a2a"/>
      <rect ${INCE} x="-60" y="400" width="120" height="90" rx="8" fill="#c9661e"/><circle cx="-100" cy="350" r="9" fill="#f2c744"/><circle cx="100" cy="350" r="9" fill="#f2c744"/>`,
    sacArka: ``,
    sacOn: `<path ${CIZGI} d="M-144 0 Q-160 -110 -100 -160 Q-40 -200 40 -186 Q120 -176 146 -90 Q154 -40 144 0 Q120 -60 90 -80 Q100 -50 70 -40 Q60 -90 20 -100 Q20 -60 -20 -60 Q-20 -100 -60 -100 Q-90 -60 -120 -40 Z" fill="#c99a4a"/>`,
    ekstra: ``,
  },
  patron: {
    x: 680, y: 640, olcek: 1.0, ayakta: { y: 901, olcek: 0.8 }, kafaRx: 162, kafaRy: 160, omuz: 158,
    kalca: 700, uyluk: 150, baldir: 140, pantolon: "#262d44", ayakkabi: "#5a3320", corapSol: "#c0392b",
    ten: "#eab38f", tenKoyu: "#d0946f", gozR: 29, gozX: 60, gozY: -6, agizY: 112, agizOlcek: 0.9,
    kol: "#2c3450", kolKoyu: "#222a40",
    govde: (k) => `
      <clipPath id="patronGovde"><path d="M-150 212 Q-206 206 -236 286 Q-292 520 -226 724 L226 724 Q292 520 236 286 Q206 206 150 212 Q0 250 -150 212Z"/></clipPath>
      <g clip-path="url(#patronGovde)">
        <rect x="-300" y="190" width="600" height="560" fill="#2c3450"/>
        <g stroke="#48527a" stroke-width="3" opacity=".7">${[-240,-200,-160,-120,-80,-40,40,80,120,160,200,240].map(x => `<line x1="${x}" y1="190" x2="${x}" y2="750"/>`).join("")}</g>
      </g>
      <path ${CIZGI} d="M-150 212 Q-206 206 -236 286 Q-292 520 -226 724 L226 724 Q292 520 236 286 Q206 206 150 212 Q0 250 -150 212Z" fill="none"/>
      <path ${CIZGI} d="M-66 222 L0 470 L66 222 Q0 250 -66 222Z" fill="#f7f4ee"/>
      <path ${INCE} d="M-14 250 L14 250 L22 268 L12 440 L0 462 L-12 440 L-22 268Z" fill="#b3202a"/>
      <path ${INCE} d="M-14 250 L14 250 L18 272 L-18 272Z" fill="#8e1820"/>
      <path ${CIZGI} d="M-66 222 L-118 214 L-150 330 L-96 352 L-120 400 L0 520 Z" fill="#232a42"/>
      <path ${CIZGI} d="M66 222 L118 214 L150 330 L96 352 L120 400 L0 520 Z" fill="#232a42"/>
      <circle cx="0" cy="560" r="10" fill="#151a2b"/><circle cx="0" cy="620" r="10" fill="#151a2b"/>
      <path ${INCE} d="M120 330 L176 322 L180 342 L124 350Z" fill="#e8b923"/>
      <path d="M-200 600 Q0 690 200 600" stroke="#1d2338" stroke-width="7" fill="none" opacity=".6"/>`,
    sacArka: ``,
    sacOn: `
      <path ${CIZGI} d="M-160 10 Q-176 -70 -140 -110 Q-130 -60 -134 -10 Q-146 20 -160 10Z M160 10 Q176 -70 140 -110 Q130 -60 134 -10 Q146 20 160 10Z" fill="#1d1714"/>
      <path d="M-120 -128 Q-40 -170 60 -150 Q110 -140 130 -116" stroke="#1d1714" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M-104 -142 Q-20 -172 80 -146" stroke="#1d1714" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="30" cy="-128" rx="44" ry="14" fill="#fff" opacity=".45" transform="rotate(-8 30 -128)"/>`,
    ekstra: `
      <path d="M-104 128 Q-60 186 0 192 Q60 186 104 128" stroke="#3a2416" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
      <path d="M-70 166 Q0 214 70 166" stroke="#3a2416" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45"/>
      <path ${CIZGI} d="M-96 92 Q-60 50 0 70 Q60 50 96 92 Q80 116 50 104 Q24 120 0 98 Q-24 120 -50 104 Q-80 116 -96 92Z" fill="#1d1714"/>
      <rect ${INCE} x="-150" y="-50" width="20" height="20" rx="4" fill="none" opacity="0"/>`,
  },
  selim: {
    x: 540, y: 625, olcek: 1.05, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 134, kafaRy: 176,
    kalca: 760, uyluk: 230, baldir: 210, pantolon: "#2b2f3a", ayakkabi: "#141416",
    ten: "#d9a37c", tenKoyu: "#bf8763", gozR: 31, gozX: 54, gozY: -10, agizY: 132, agizOlcek: 0.78,
    kol: "#17181c", kolKoyu: "#0f1013",
    burun: `<path ${CIZGI} d="M2 -26 Q-10 30 -28 72 Q-34 92 -14 98 Q0 104 16 98 Q34 92 28 70 Q14 30 2 -26Z" fill="#bf8763"/>
      <path d="M-12 90 Q-5 95 1 91 M7 91 Q13 95 20 90" stroke="#7a4a30" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    govde: (k) => `
      <path ${CIZGI} d="M-128 215 Q-162 205 -186 262 Q-226 520 -188 780 L188 780 Q226 520 186 262 Q162 205 128 215 Q0 250 -128 215Z" fill="#17181c"/>
      <path d="M-150 420 Q-120 470 -136 560 M150 420 Q120 470 136 560" stroke="#2c2e36" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M-160 690 L160 690" stroke="#0b0b0d" stroke-width="10"/>
      <path ${CIZGI} d="M-92 196 Q0 236 92 196 L100 262 Q0 300 -100 262Z" fill="#101114"/>
      <path d="M0 280 L0 780" stroke="#3a3c44" stroke-width="7"/>
      <path ${INCE} d="M-4 286 L18 286 L20 330 Q9 342 -2 330Z" fill="#ff7a1a"/>`,
    sacArka: ``,
    sacOn: `
      <path ${CIZGI} d="M-134 -30 Q-150 -150 -52 -182 Q0 -192 52 -182 Q150 -150 134 -30 Q128 -78 116 -100 Q104 -128 84 -150 Q46 -148 14 -142 L0 -134 L-14 -142 Q-46 -148 -84 -150 Q-104 -128 -116 -100 Q-128 -78 -134 -30Z" fill="#2a221d"/>
      <g fill="#5a4c42" opacity=".6">${[-96,-60,-24,12,48,84].map((x,i)=>`<circle cx="${x}" cy="${-164 + (i%2)*8}" r="3"/><circle cx="${x+16}" cy="${-156 - (i%2)*6}" r="3"/>`).join("")}</g>`,
    ekstra: `
      <path d="M-132 30 Q-128 130 -70 166 Q-30 186 0 186 Q30 186 70 166 Q128 130 132 30 Q124 104 90 124 Q74 114 60 120 Q40 158 0 158 Q-40 158 -60 120 Q-74 114 -90 124 Q-124 104 -132 30Z" fill="#241b17" opacity=".86"/>
      <g fill="#241b17" opacity=".4">${[-112,-96,-80,80,96,112].map(x=>`<circle cx="${x}" cy="${74 + Math.abs(x)/5}" r="4"/>`).join("")}</g>
      <path ${INCE} d="M-70 120 Q-66 100 -36 96 Q-14 94 0 102 Q14 94 36 96 Q66 100 70 120 Q74 136 64 146 Q56 128 30 118 Q12 122 0 114 Q-12 122 -30 118 Q-56 128 -64 146 Q-74 136 -70 120Z" fill="#1c1512"/>
      <circle cx="92" cy="40" r="6" fill="#4a2e1e"/>`,
  },
};

// Sol elde tutulan eşyalar (kol dönse de dik kalsın diye JS karşı-döndürür)
const ESYA_SVG = `
  <g class="esya"><g transform="scale(1.4)">
    <g class="e-mikrofon" opacity="0">
      <rect ${CIZGI} x="-12" y="-120" width="24" height="110" rx="10" fill="#1d1d22"/>
      <ellipse ${CIZGI} cx="0" cy="-138" rx="26" ry="30" fill="#8a8a94"/>
      <path d="M-20 -150 L20 -150 M-24 -136 L24 -136 M-20 -122 L20 -122" stroke="#4a4a52" stroke-width="3"/>
    </g>
    <g class="e-sise" opacity="0">
      <path ${CIZGI} d="M-9 -40 L9 -40 L9 20 Q30 34 30 60 L30 150 Q30 162 18 162 L-18 162 Q-30 162 -30 150 L-30 60 Q-30 34 -9 20Z" fill="#3e6a2a" transform="scale(.72)"/>
      <rect x="-14" y="50" width="28" height="50" rx="4" fill="#efe0bc" stroke="#3a2416" stroke-width="3" transform="scale(.72)"/>
      <path d="M-18 60 L-18 140" stroke="#bfe0a0" stroke-width="6" opacity=".5" transform="scale(.72)"/>
    </g>
    <g class="e-bira" opacity="0"><g transform="scale(.8)">
      <path d="M26 -110 Q62 -110 62 -76 Q62 -42 26 -42" stroke="#3a2416" stroke-width="14" fill="none"/><path d="M26 -110 Q54 -110 54 -76 Q54 -48 26 -48" stroke="#f4e8c8" stroke-width="6" fill="none"/>
      <rect ${CIZGI} x="-34" y="-140" width="64" height="130" rx="8" fill="#f2a62a"/>
      <path d="M-24 -120 L-24 -24 M-4 -120 L-4 -24 M16 -120 L16 -24" stroke="#ffd27a" stroke-width="5" opacity=".7"/>
      <path ${CIZGI} d="M-40 -136 Q-44 -164 -20 -164 Q-10 -180 8 -168 Q30 -178 36 -156 Q48 -140 34 -130 L-36 -130Z" fill="#fffaf0"/></g>
    </g>
    <g class="e-sise_kirik" opacity="0">
      <path ${CIZGI} d="M-9 -40 L9 -40 L9 20 Q24 30 26 44 L14 58 L6 40 L-4 62 L-14 42 L-26 52 Q-24 30 -9 20Z" fill="#3e6a2a" transform="scale(.72)"/>
    </g>
    <g class="e-dondurma_kutusu" opacity="0">
      <path ${CIZGI} d="M-88 -150 L88 -150 L72 -18 L-72 -18Z" fill="#fff4dc"/>
      <rect ${CIZGI} x="-96" y="-172" width="192" height="28" rx="10" fill="#ff8fb3"/>
      <circle cx="-38" cy="-92" r="22" fill="#ffb3c7" stroke="#3a2416" stroke-width="4"/>
      <circle cx="-14" cy="-104" r="20" fill="#fff0b3" stroke="#3a2416" stroke-width="4"/>
      <path d="M-50 -82 L-24 -40 L2 -82Z" fill="#e2a35b" stroke="#3a2416" stroke-width="4"/>
      <text x="34" y="-78" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="24" fill="#d64575">DON</text>
      <text x="34" y="-52" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="24" fill="#d64575">DURMA</text>
    </g>
    <g class="e-fasulye_kutusu" opacity="0">
      <path ${CIZGI} d="M-88 -150 L88 -150 L72 -18 L-72 -18Z" fill="#fff4dc"/>
      <ellipse ${CIZGI} cx="0" cy="-150" rx="88" ry="22" fill="#c8452b"/>
      <g fill="#fff7e8" stroke="#8a2a18" stroke-width="2">
        <ellipse cx="-50" cy="-152" rx="13" ry="8"/><ellipse cx="-20" cy="-158" rx="13" ry="8"/><ellipse cx="12" cy="-150" rx="13" ry="8"/>
        <ellipse cx="44" cy="-156" rx="13" ry="8"/><ellipse cx="-34" cy="-143" rx="13" ry="8"/><ellipse cx="28" cy="-142" rx="13" ry="8"/>
        <ellipse cx="60" cy="-146" rx="11" ry="7"/></g>
      <path d="M-70 -138 Q-74 -110 -68 -96" stroke="#c8452b" stroke-width="10" fill="none" stroke-linecap="round"/>
      <text x="0" y="-70" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="24" fill="#d64575">DONDURMA</text>
      <line x1="-60" y1="-80" x2="60" y2="-62" stroke="#c8452b" stroke-width="7" stroke-linecap="round"/>
    </g>
    <g class="e-telefon_arama" opacity="0">
      <rect ${CIZGI} x="-46" y="-178" width="92" height="160" rx="14" fill="#1d1d24"/>
      <rect x="-38" y="-166" width="76" height="136" rx="6" fill="#1f8f5a"/>
      <circle cx="0" cy="-130" r="18" fill="#fff" opacity=".9"/><circle cx="0" cy="-136" r="7" fill="#1f8f5a"/><path d="M-11 -118 Q0 -128 11 -118Z" fill="#1f8f5a"/>
      <text x="0" y="-92" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="17" fill="#fff">Annem</text>
      <text x="0" y="-74" text-anchor="middle" font-family="DejaVu Sans" font-size="11" fill="#d6ffe9">arıyor...</text>
      <circle cx="0" cy="-50" r="13" fill="#2ecc71" stroke="#fff" stroke-width="3"/>
    </g>
    <g class="e-ceza_defteri" opacity="0">
      <rect ${CIZGI} x="-48" y="-150" width="96" height="130" rx="8" fill="#1f4fa0"/>
      <rect x="-38" y="-140" width="76" height="110" rx="4" fill="#fffaf0"/>
      <g stroke="#9aa8c0" stroke-width="4"><line x1="-30" y1="-118" x2="30" y2="-118"/><line x1="-30" y1="-98" x2="30" y2="-98"/><line x1="-30" y1="-78" x2="20" y2="-78"/></g>
      <text x="0" y="-48" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="18" fill="#c0392b">CEZA</text>
      <path ${INCE} d="M30 -60 L70 -130 L80 -124 L40 -54Z" fill="#e8b923"/>
    </g>
    <g class="e-ayakkabi_kulak" opacity="0">
      <rect x="-44" y="22" width="44" height="26" rx="4" fill="#1a0f08" stroke="#3a2416" stroke-width="4"/>
      <path ${CIZGI} d="M-30 32 L-34 -40 Q-38 -134 -12 -166 Q14 -184 32 -156 Q44 -126 38 -64 L44 -10 Q48 22 32 32Z" fill="#5a3320"/>
      <path d="M-38 36 L-42 -40 Q-46 -138 -16 -174" stroke="#1a0f08" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M-30 -112 Q0 -98 38 -118" stroke="#2e1a0e" stroke-width="5" fill="none"/>
      <path d="M12 -58 Q32 -34 30 4 Q24 12 14 4 Q16 -28 4 -52Z" fill="#1a0f08"/>
      <g stroke="#e8d2a8" stroke-width="4" stroke-linecap="round"><line x1="6" y1="-44" x2="30" y2="-40"/><line x1="10" y1="-28" x2="32" y2="-24"/><line x1="12" y1="-12" x2="32" y2="-8"/></g>
      <path d="M-14 -150 Q4 -162 18 -146" stroke="#fff" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round"/>
    </g>
    <g class="e-kulak_telefonu" opacity="0">
      <rect ${CIZGI} x="-20" y="-80" width="40" height="96" rx="10" fill="#1d1d24"/>
      <rect x="-13" y="-70" width="26" height="70" rx="4" fill="#3fa9f5"/>
    </g>
    <g class="e-cay" opacity="0"><g transform="translate(0 -20) scale(1.1)">
      <ellipse ${CIZGI} cx="0" cy="-8" rx="52" ry="14" fill="#f2f2f4"/><ellipse cx="0" cy="-10" rx="40" ry="8" fill="#d8d8de"/>
      <path ${CIZGI} d="M-30 -140 Q-40 -110 -22 -80 Q-34 -50 -24 -16 L24 -16 Q34 -50 22 -80 Q40 -110 30 -140Z" fill="#fff" fill-opacity=".35"/>
      <path d="M-26 -118 Q-34 -104 -20 -80 Q-30 -50 -21 -20 L21 -20 Q30 -50 20 -80 Q34 -104 26 -118Z" fill="#b8321a"/>
      <path d="M-20 -112 Q-26 -100 -14 -82 L-10 -30" stroke="#fff" stroke-width="5" fill="none" opacity=".5"/>
      <ellipse cx="0" cy="-118" rx="26" ry="5" fill="#d8582a"/>
      <g class="buharCay" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"><path d="M-10 -150 Q-20 -175 -8 -195 Q4 -215 -6 -240"/><path d="M12 -152 Q4 -180 16 -200"/></g></g></g>
    <g class="e-igne" opacity="0"><g transform="rotate(-35) scale(.9)">
      <rect ${CIZGI} x="-14" y="-150" width="28" height="110" rx="5" fill="#eef4f8"/><rect x="-10" y="-120" width="20" height="74" fill="#bfe4f4"/>
      <path d="M-10 -100 L-2 -100 M-10 -80 L-2 -80 M-10 -60 L-2 -60" stroke="#5a7a8a" stroke-width="3"/>
      <path d="M0 -150 L0 -200" stroke="#9aa4ac" stroke-width="5"/><rect ${CIZGI} x="-20" y="-44" width="40" height="10" rx="3" fill="#c8ccd4"/>
      <path d="M0 -34 L0 10" stroke="#6a7078" stroke-width="10"/><rect ${CIZGI} x="-22" y="6" width="44" height="12" rx="4" fill="#c8ccd4"/></g></g>
    <g class="e-yesil_igne" opacity="0"><g transform="rotate(-35) scale(1.25)">
      <ellipse cx="0" cy="-95" rx="40" ry="90" fill="#6aff5a" opacity=".25"/>
      <rect ${CIZGI} x="-16" y="-150" width="32" height="110" rx="5" fill="#eef4f8"/><rect x="-12" y="-124" width="24" height="80" fill="#3ad13a"/>
      <path d="M-12 -100 L-3 -100 M-12 -80 L-3 -80 M-12 -60 L-3 -60" stroke="#1a6a1a" stroke-width="3"/>
      <path d="M0 -150 L0 -210" stroke="#9aa4ac" stroke-width="5"/><circle cx="0" cy="-214" r="5" fill="#6aff5a"/><rect ${CIZGI} x="-22" y="-44" width="44" height="10" rx="3" fill="#c8ccd4"/>
      <path d="M0 -34 L0 10" stroke="#6a7078" stroke-width="10"/><rect ${CIZGI} x="-24" y="6" width="48" height="12" rx="4" fill="#c8ccd4"/></g></g>
    <g class="e-telefon" opacity="0">
      <rect ${CIZGI} x="-46" y="-178" width="92" height="160" rx="14" fill="#1d1d24"/>
      <rect x="-38" y="-166" width="76" height="136" rx="6" fill="#ece5dd"/>
      <rect x="-38" y="-166" width="76" height="20" rx="6" fill="#128c7e"/>
      <circle cx="-26" cy="-156" r="6" fill="#fff"/><rect x="-16" y="-159" width="40" height="6" rx="3" fill="#fff"/>
      <rect x="-34" y="-140" width="50" height="14" rx="5" fill="#fff"/>
      <rect x="-16" y="-120" width="50" height="14" rx="5" fill="#dcf8c6"/><rect x="-30" y="-100" width="64" height="22" rx="5" fill="#dcf8c6"/>
    </g>
    <g class="e-telefon_mavi_tik" opacity="0">
      <rect ${CIZGI} x="-46" y="-178" width="92" height="160" rx="14" fill="#1d1d24"/>
      <rect x="-38" y="-166" width="76" height="136" rx="6" fill="#ece5dd"/>
      <rect x="-38" y="-166" width="76" height="20" rx="6" fill="#128c7e"/>
      <circle cx="-26" cy="-156" r="6" fill="#fff"/><rect x="-16" y="-159" width="40" height="6" rx="3" fill="#fff"/>
      <rect x="-34" y="-140" width="50" height="14" rx="5" fill="#fff"/>
      <rect x="-16" y="-120" width="50" height="14" rx="5" fill="#dcf8c6"/>
      <rect x="-30" y="-100" width="64" height="22" rx="5" fill="#dcf8c6"/>
      <path d="M8 -88 l5 5 l9 -10 M15 -88 l5 5 l9 -10" stroke="#34b7f1" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>
    <g class="e-telefon_emoji" opacity="0">
      <rect ${CIZGI} x="-46" y="-178" width="92" height="160" rx="14" fill="#1d1d24"/>
      <rect x="-38" y="-166" width="76" height="136" rx="6" fill="#ece5dd"/>
      <rect x="-38" y="-166" width="76" height="20" rx="6" fill="#128c7e"/>
      <circle cx="-26" cy="-156" r="6" fill="#fff"/><rect x="-16" y="-159" width="40" height="6" rx="3" fill="#fff"/>
      <rect x="-34" y="-140" width="50" height="14" rx="5" fill="#fff"/>
      <rect x="-16" y="-120" width="50" height="14" rx="5" fill="#dcf8c6"/>
      <rect x="-30" y="-100" width="64" height="22" rx="5" fill="#dcf8c6"/>
      <path d="M8 -88 l5 5 l9 -10 M15 -88 l5 5 l9 -10" stroke="#34b7f1" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="-34" y="-74" width="40" height="38" rx="6" fill="#fff"/>
      <circle cx="-14" cy="-55" r="14" fill="#ffd21f" stroke="#c99a00" stroke-width="2"/>
      <circle cx="-19" cy="-59" r="2.2" fill="#3a2416"/><circle cx="-9" cy="-59" r="2.2" fill="#3a2416"/>
      <path d="M-20 -51 Q-14 -47 -8 -51" stroke="#3a2416" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    </g>
  </g></g>`;

function agizlar(k) {
  const dis = k.eksikDis
    ? `<path d="M-30 -12 Q0 -19 30 -12 L28 2 Q0 -3 -28 2Z" fill="#fff"/><rect x="-6" y="-16" width="12" height="20" fill="#5a1d1d"/>`
    : `<path d="M-32 -12 Q0 -19 32 -12 L29 2 Q0 -3 -29 2Z" fill="#fff"/>`;
  const dudak = k.ruj ? 'stroke="#b8324f" stroke-width="7"' : INCE;
  return `
  <g class="m-X"><path d="M-40 6 Q0 -6 40 6" stroke="#3a2416" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  <g class="m-M"><path d="M-36 0 Q0 6 36 0" ${k.ruj ? 'stroke="#b8324f" stroke-width="12"' : 'stroke="#3a2416" stroke-width="9"'} fill="none" stroke-linecap="round"/></g>
  <g class="m-A"><g class="acik"><path ${dudak} d="M-40 -10 Q0 -22 40 -10 Q34 44 0 50 Q-34 44 -40 -10Z" fill="#5a1d1d"/>${dis}
      <path d="M-20 38 Q0 22 20 38 Q0 47 -20 38Z" fill="#e0686e"/></g></g>
  <g class="m-E"><g class="acik"><path ${dudak} d="M-48 -8 Q0 -16 48 -8 Q40 26 0 28 Q-40 26 -48 -8Z" fill="#5a1d1d"/>${dis}</g></g>
  <g class="m-O"><g class="acik"><ellipse ${dudak} cx="0" cy="12" rx="22" ry="28" fill="#5a1d1d"/><ellipse cx="0" cy="28" rx="12" ry="7" fill="#e0686e"/></g></g>
  <g class="m-S"><path ${dudak} d="M-42 -6 Q0 -14 42 -6 Q36 16 0 18 Q-36 16 -42 -6Z" fill="#5a1d1d"/>
      <path d="M-35 -7 Q0 -12 35 -7 L33 13 Q0 16 -33 13Z" fill="#fff"/><line x1="-34" y1="3" x2="34" y2="3" stroke="#bbb" stroke-width="3"/></g>
  <g class="r-duz"><path d="M-36 4 Q0 0 36 4" stroke="#3a2416" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  <g class="r-kizgin"><path ${dudak} d="M-46 -8 L46 -8 Q44 22 0 18 Q-44 22 -46 -8Z" fill="#fff"/>
      <path d="M-46 5 L46 5 M-23 -8 L-23 19 M0 -8 L0 19 M23 -8 L23 19" stroke="#999" stroke-width="3"/></g>
  <g class="r-sok"><ellipse ${dudak} cx="0" cy="40" rx="36" ry="62" fill="#5a1d1d"/><ellipse cx="0" cy="78" rx="22" ry="14" fill="#e0686e"/></g>
  <g class="r-yamuk"><path d="M-36 8 Q0 6 38 -8" stroke="#3a2416" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  <g class="r-sirit"><path ${dudak} d="M-44 -4 Q10 6 50 -22 Q40 22 0 22 Q-34 18 -44 -4Z" fill="#5a1d1d"/>
      <path d="M-36 -2 Q10 6 44 -16 L40 -4 Q8 12 -32 6Z" fill="#fff"/></g>
  <g class="r-titrek"><path d="M-40 8 Q-30 -2 -20 8 Q-10 18 0 8 Q10 -2 20 8 Q30 18 40 8" stroke="#3a2416" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  <g class="r-aglama"><path ${dudak} d="M-48 30 Q0 -30 48 30 Q0 10 -48 30Z" fill="#5a1d1d"/></g>
  <g class="r-gulumse"><path ${dudak} d="M-46 -6 Q0 50 46 -6 Q0 12 -46 -6Z" fill="#5a1d1d"/>
      <path d="M-38 -3 Q0 12 38 -3 L34 8 Q0 18 -34 8Z" fill="#fff"/></g>`;
}

function goz(k, id, taraf) {
  const cx = taraf * k.gozX, cy = k.gozY, r = k.gozR;
  const kirpik = k.kirpik ? `<path class="kirpik" d="M${cx - r} ${cy - 10} l-16 -14 M${cx - r * .6} ${cy - r * .8} l-10 -18" stroke="#3a2416" stroke-width="5" stroke-linecap="round" transform="${taraf > 0 ? `translate(${2 * cx} 0) scale(-1 1)` : ''}"/>` : '';
  return `
  <g class="goz goz${taraf > 0 ? 2 : 1}" data-cx="${cx}" data-cy="${cy}"${k.sasi && taraf < 0 ? ` data-sasi="${k.sasi.join(",")}"` : ""}>
    <clipPath id="${id}-gk${taraf}"><ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.92}"/></clipPath>
    <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.92}" fill="#fff" ${INCE}/>
    <g clip-path="url(#${id}-gk${taraf})">
      <g class="bebek"><circle cx="${cx}" cy="${cy + 4}" r="${r * 0.46}" fill="#4a2e1e"/><circle cx="${cx}" cy="${cy + 4}" r="${r * 0.24}" fill="#120a06"/>
        <circle cx="${cx + r * 0.18}" cy="${cy - r * 0.12}" r="${r * 0.14}" fill="#fff"/></g>
      <rect class="kapak" x="${cx - r - 4}" y="${cy - r - 4}" width="${2 * r + 8}" height="0" fill="${k.ten}"/>
      <rect class="altkapak" x="${cx - r - 4}" y="${cy + r}" width="${2 * r + 8}" height="0" fill="${k.ten}"/>
    </g>
    <line class="kapakCizgi" x1="${cx - r}" x2="${cx + r}" y1="${cy - r}" y2="${cy - r}" stroke="#3a2416" stroke-width="5" stroke-linecap="round"/>
    ${kirpik}
  </g>`;
}

// İnsan eli: avuç, dört parmak (hafif kıvrık, rahat duruş) ve vücuda bakan başparmak. Yerel +y = parmak ucu yönü.
function insanEli(k) {
  const parmaklar = [[-21, 54, -4], [-7, 62, -1], [7, 59, 2], [20, 48, 5]]
    .map(([x, boy, aci]) => `<rect ${INCE} x="${x - 7}" y="4" width="14" height="${boy}" rx="7" fill="${k.ten}" transform="rotate(${aci} ${x} 12)"/>`).join("");
  return `<g transform="scale(.92)">
            ${parmaklar}
            <path ${INCE} d="M-29 -26 Q-33 4 -28 20 Q0 27 28 20 Q33 4 29 -26 Q0 -33 -29 -26Z" fill="${k.ten}"/>
            <path ${INCE} d="M26 -14 Q46 -4 50 20 Q50 40 38 40 Q32 24 22 12Z" fill="${k.ten}"/>
            <path d="M-20 12 Q-13 16 -6 12 M6 12 Q13 16 20 12" stroke="${k.tenKoyu}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
          </g>`;
}

function kol(k, taraf) {
  const ad = taraf < 0 ? "kolSol" : "kolSag";
  return `
  <g class="${ad}" transform="translate(${taraf * (k.omuz || 118)} 245)${taraf > 0 ? ' scale(-1 1)' : ''}">
    <g class="ust">
      <rect ${CIZGI} x="-40" y="-26" width="80" height="200" rx="38" fill="${k.kol}"/>${k.hacim ? `<rect x="8" y="-14" width="28" height="178" rx="14" fill="${k.kolKoyu}" opacity=".7"/>` : ""}
      <g class="alt" transform="translate(0 165)">
        <rect ${CIZGI} x="-35" y="-20" width="70" height="175" rx="33" fill="${k.kol}"/>${k.hacim ? `<rect x="6" y="-8" width="25" height="155" rx="12" fill="${k.kolKoyu}" opacity=".7"/>` : ""}
        <g transform="translate(0 182)">
          ${taraf < 0 ? ESYA_SVG : ''}
          ${insanEli(k)}
          <g class="parmak" opacity="0"><rect ${CIZGI} x="-31" y="14" width="16" height="82" rx="8" fill="${k.ten}"/></g>
        </g>
      </g>
    </g>
  </g>`;
}

function bacak(k, taraf) {
  return `
  <g class="bacak${taraf < 0 ? 'Sol' : 'Sag'}" transform="translate(${taraf * (k.kalca > 700 ? 78 : 62)} ${k.kalca})">
    <g class="uyluk">
      <rect ${CIZGI} x="-52" y="-30" width="104" height="${k.uyluk + 30}" rx="44" fill="${k.pantolon}"/>${k.hacim ? `<rect x="14" y="-20" width="34" height="${k.uyluk + 10}" rx="17" fill="#000" opacity=".16"/>` : ""}
      <g class="diz" transform="translate(0 ${k.uyluk})">
        <rect ${CIZGI} x="-46" y="-20" width="92" height="${k.baldir + 20}" rx="40" fill="${k.pantolon}"/>${k.hacim ? `<rect x="12" y="-10" width="30" height="${k.baldir}" rx="15" fill="#000" opacity=".16"/>` : ""}
        ${taraf < 0 && k.corapSol ? `<ellipse ${CIZGI} cx="${taraf * 12}" cy="${k.baldir + 4}" rx="56" ry="28" fill="${k.corapSol}"/><path d="M${taraf * 12 - 30} ${k.baldir - 6} L${taraf * 12 + 30} ${k.baldir - 6}" stroke="#8e2219" stroke-width="5"/>` : `<ellipse ${CIZGI} cx="${taraf * 18}" cy="${k.baldir + 8}" rx="70" ry="34" fill="${k.ayakkabi}"/>`}
      </g>
    </g>
  </g>`;
}

function karakterSVG(id) {
  const k = KARAKTERLER[id];
  const cil = k.cil ? `<g fill="#c9805a" opacity=".7"><circle cx="-95" cy="45" r="5"/><circle cx="-80" cy="60" r="5"/><circle cx="-108" cy="62" r="5"/><circle cx="95" cy="45" r="5"/><circle cx="80" cy="60" r="5"/><circle cx="108" cy="62" r="5"/></g>` : '';
  return `
  <g class="karakter" id="${id}" transform="translate(${k.x} ${k.y}) scale(${k.olcek})">
   <g class="nefes">
    ${bacak(k, -1)}${bacak(k, 1)}
    <path ${CIZGI} d="M-34 120 L-34 225 Q0 245 34 225 L34 120Z" fill="${k.tenKoyu}"/>
    ${k.govde(k)}
    ${k.sirtGovde ? `<g class="sirt" opacity="0">${k.sirtGovde}</g>` : ''}
    <g class="kafa">
      ${k.sacArka}
      <ellipse class="kulak1" ${CIZGI} cx="${-(k.kafaRx || 152) + 2}" cy="10" rx="32" ry="46" fill="${k.tenKoyu}"/>
      <ellipse class="kulak2" ${CIZGI} cx="${(k.kafaRx || 152) - 2}" cy="10" rx="32" ry="46" fill="${k.tenKoyu}"/>
      <ellipse ${CIZGI} cx="0" cy="0" rx="${k.kafaRx || 152}" ry="${k.kafaRy || 168}" fill="${k.ten}"/>
${k.hacim ? `<clipPath id="${id}-kk"><ellipse cx="0" cy="0" rx="${(k.kafaRx || 152) - 3}" ry="${(k.kafaRy || 168) - 3}"/></clipPath>
      <g clip-path="url(#${id}-kk)">        <path d="M${(k.kafaRx || 152) * 0.45} ${-(k.kafaRy || 168)} Q${(k.kafaRx || 152) * 0.95} -10 ${(k.kafaRx || 152) * 0.2} ${(k.kafaRy || 168)} L${(k.kafaRx || 152) * 1.2} ${(k.kafaRy || 168)} L${(k.kafaRx || 152) * 1.2} ${-(k.kafaRy || 168)}Z" fill="${k.tenKoyu}" opacity=".5"/>
        <path d="M${-(k.kafaRx || 152) * 1.2} ${(k.kafaRy || 168) * 0.55} Q0 ${(k.kafaRy || 168) * 1.15} ${(k.kafaRx || 152) * 1.2} ${(k.kafaRy || 168) * 0.55} L${(k.kafaRx || 152) * 1.2} ${(k.kafaRy || 168) * 1.2} L${-(k.kafaRx || 152) * 1.2} ${(k.kafaRy || 168) * 1.2}Z" fill="${k.tenKoyu}" opacity=".35"/></g>` : ""}
      <ellipse class="kizillik" cx="0" cy="0" rx="${(k.kafaRx || 152) - 3}" ry="${(k.kafaRy || 168) - 3}" fill="#e3242b" opacity="0"/>
      <ellipse cx="-40" cy="-110" rx="50" ry="22" fill="#fff" opacity=".35" transform="rotate(-12 -40 -110)"/>
      ${k.allikYok ? "" : `<ellipse class="yanak" cx="-92" cy="62" rx="36" ry="22" fill="#ea7f63" opacity=".2"/>
      <ellipse class="yanak" cx="92" cy="62" rx="36" ry="22" fill="#ea7f63" opacity=".2"/>`}
      ${cil}
      <g class="yuz">${goz(k, id, -1)}${goz(k, id, 1)}
      <g class="kas1" transform="translate(${-k.gozX} ${k.gozY - 58})"><path ${INCE} d="M-50 8 Q-44 -22 -20 -18 Q-4 -32 16 -22 Q36 -28 46 -6 Q48 6 38 10 Q0 -4 -50 16Z" fill="${k.kasRenk ? k.kasRenk : id === 'husnu' ? '#4a3426' : id === 'nermin' ? '#6a3320' : id === 'ozgur' ? '#3b2d24' : id === 'gorevli' ? '#3b2418' : id === 'arayan' ? '#3a2a20' : id === 'koylu' ? '#3b2a20' : id === 'polis' ? '#2a1d14' : id === 'genc' ? '#0f0f12' : id === 'selim' ? '#16110e' : id === 'komutan' ? '#8f8f8f' : (id === 'anlatici' || id === 'asker') ? '#6a341a' : id === 'komutan' ? '#8f8f8f' : (id === 'anlatici' || id === 'asker') ? '#6a341a' : '#1f1a17'}"/></g>
      <g class="kas2" transform="translate(${k.gozX} ${k.gozY - 58}) scale(-1 1)"><path ${INCE} d="M-50 8 Q-44 -22 -20 -18 Q-4 -32 16 -22 Q36 -28 46 -6 Q48 6 38 10 Q0 -4 -50 16Z" fill="${k.kasRenk ? k.kasRenk : id === 'husnu' ? '#4a3426' : id === 'nermin' ? '#6a3320' : id === 'ozgur' ? '#3b2d24' : id === 'gorevli' ? '#3b2418' : id === 'arayan' ? '#3a2a20' : id === 'koylu' ? '#3b2a20' : id === 'polis' ? '#2a1d14' : id === 'genc' ? '#0f0f12' : id === 'selim' ? '#16110e' : '#1f1a17'}"/></g>
      ${k.burun || `<path ${CIZGI} d="M0 10 Q-30 60 -22 78 Q0 92 22 78 Q30 60 0 10Z" fill="${k.tenKoyu}"/>`}
      <g class="agiz" transform="translate(0 ${k.agizY}) scale(${k.agizOlcek})">${agizlar(k)}</g>
      ${k.ekstra}</g>
      <g class="ofke" opacity="0" fill="none" stroke-linecap="round">
        <path d="M-16 -88 Q-10 -66 -14 -44 M16 -88 Q10 -66 14 -44" stroke="${k.tenKoyu}" stroke-width="7"/>
        <path d="M-60 -116 Q0 -128 60 -116 M-46 -134 Q0 -144 46 -134" stroke="${k.tenKoyu}" stroke-width="5" opacity=".8"/>
        <path d="M-30 34 Q-22 26 -12 32 M30 34 Q22 26 12 32" stroke="${k.tenKoyu}" stroke-width="5"/>
        <path d="M-52 56 Q-74 92 -70 ${k.agizY + 14} M52 56 Q74 92 70 ${k.agizY + 14}" stroke="${k.tenKoyu}" stroke-width="6" opacity=".85"/>
        <ellipse cx="0" cy="20" rx="${(k.kafaRx || 152) - 10}" ry="${(k.kafaRy || 168) - 20}" fill="#d8403a" stroke="none" opacity=".12"/>
      </g>
      <g class="sacOnG">${k.sacOn}</g>
      <g class="ter" opacity="0"><path ${INCE} d="M118 -110 Q100 -80 108 -66 Q120 -58 130 -68 Q136 -82 118 -110Z" fill="#8fd6ff"/></g>
      <g class="gozyasi" opacity="0">
        <rect x="${-k.gozX - 14}" y="${k.gozY + 20}" width="28" height="160" rx="14" fill="#6cc8ff" opacity=".85"/>
        <rect x="${k.gozX - 14}" y="${k.gozY + 20}" width="28" height="160" rx="14" fill="#6cc8ff" opacity=".85"/>
        <g class="damla"><circle cx="${-k.gozX}" cy="${k.gozY + 190}" r="12" fill="#6cc8ff"/><circle cx="${k.gozX}" cy="${k.gozY + 190}" r="12" fill="#6cc8ff"/></g>
      </g>
      <g class="buhar" opacity="0">
        <g class="puf1"><circle cx="-175" cy="-40" r="26" fill="#f2f2f2"/><circle cx="-195" cy="-62" r="20" fill="#f2f2f2"/></g>
        <g class="puf2"><circle cx="175" cy="-40" r="26" fill="#f2f2f2"/><circle cx="195" cy="-62" r="20" fill="#f2f2f2"/></g>
      </g>
      ${k.sirtKafa ? `<g class="sirt" opacity="0">${k.sirtKafa}</g>` : ''}
      <g class="isaret" opacity="0" transform="translate(0 -270)">
        <text class="isaretYazi" x="0" y="0" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="150"
          fill="#ffd400" stroke="#3a2416" stroke-width="8" paint-order="stroke">!</text>
      </g>
    </g>
    ${kol(k, -1)}${kol(k, 1)}
   </g>
  </g>`;
}

// Merve ile aynı operatör çizimi, yaka kartında MEHTAP
KARAKTERLER.mehtap = { ...KARAKTERLER.operator, govde: k => KARAKTERLER.operator.govde(k).replace('font-size="36" fill="#4a3a8a">MERVE<', 'font-size="29" fill="#4a3a8a">MEHTAP<') };
if (typeof module !== "undefined") module.exports = { KARAKTERLER, karakterSVG };

// Kurye: Mehmet'in yüzü ve sarı gömleği, üstüne turuncu kurye şapkası ve yeleği
KARAKTERLER.kurye = { ...KARAKTERLER.mehmet,
  govde: k => KARAKTERLER.mehmet.govde(k) + `
      <path ${CIZGI} d="M-178 300 Q-196 540 -186 776 L-60 776 L-64 330 L-110 236 Q-160 250 -178 300Z M178 300 Q196 540 186 776 L60 776 L64 330 L110 236 Q160 250 178 300Z" fill="#f0662a"/>
      <path d="M-184 560 L-62 560 M184 560 L62 560" stroke="#fff4c8" stroke-width="16"/>
      <path d="M-184 560 L-62 560 M184 560 L62 560" stroke="#2a1a10" stroke-width="3" opacity=".25"/>`,
  sacOn: `<path ${CIZGI} d="M-146 -10 Q-160 -60 -150 -90 L150 -90 Q160 -60 148 -10 Q140 -50 122 -70 Q60 -78 0 -76 Q-60 -78 -122 -70 Q-140 -50 -146 -10Z" fill="#5a3a24"/>
      <path ${CIZGI} d="M-158 -86 Q-150 -214 0 -222 Q150 -214 158 -86Z" fill="#f0662a"/>
      <path ${CIZGI} d="M-170 -92 Q0 -120 170 -92 Q186 -60 150 -50 Q0 -74 -150 -50 Q-186 -60 -170 -92Z" fill="#d44e18"/>
      <circle cx="0" cy="-216" r="12" fill="#d44e18" ${CIZGI}/>
      <path d="M-90 -180 Q0 -206 90 -180" stroke="#ffb27a" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>`,
};

// Arap müşteri: esmer koyu ten, kıvırcık siyah saç, gür sakal ve bıyık, haki tişört
KARAKTERLER.arap = {
  x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 146, kafaRy: 166, omuz: 142,
  kalca: 760, uyluk: 230, baldir: 210, pantolon: "#2c2c34", ayakkabi: "#1a1a1e",
  ten: "#8a5634", tenKoyu: "#6a3d22", gozR: 30, gozX: 56, gozY: -10, agizY: 108, agizOlcek: 0.82, kasRenk: "#0e0a08",
  kol: "#7a8a52", kolKoyu: "#64723f",
  govde: (k) => `
      <path ${CIZGI} d="M-128 212 Q-186 206 -206 286 Q-250 540 -208 780 L208 780 Q250 540 206 286 Q186 206 128 212 Q0 248 -128 212Z" fill="#7a8a52"/>
      <path ${CIZGI} d="M-58 214 Q0 262 58 214 Q0 236 -58 214Z" fill="#64723f"/>
      <path d="M-150 320 Q-170 540 -160 770 M150 320 Q170 540 160 770" stroke="#64723f" stroke-width="8" fill="none"/>
      <path d="M-44 222 Q0 300 44 222" stroke="#e8c45a" stroke-width="6" fill="none"/><circle cx="0" cy="300" r="12" fill="#e8c45a" ${INCE}/>`,
  sacArka: `<g fill="#0e0a08" stroke="#2a1a10" stroke-width="5">${[[-150, -60, 46], [-162, 10, 40], [150, -60, 46], [162, 10, 40], [-120, -140, 52], [120, -140, 52], [-50, -186, 56], [50, -186, 56], [0, -200, 50]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`,
  sacOn: `<g fill="#0e0a08">${[[-122, -96, 34], [-80, -128, 36], [-30, -140, 36], [22, -140, 36], [72, -130, 36], [118, -100, 34], [-146, -40, 26], [146, -40, 26]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" stroke="#2a1a10" stroke-width="5"/>`).join("")}
      <path d="M-150 -80 Q0 -150 150 -80 L140 -130 Q0 -200 -140 -130Z"/></g>
      <g fill="none" stroke="#3a2c24" stroke-width="5" stroke-linecap="round">${[[-90, -150], [-20, -170], [50, -160], [100, -130]].map(([x, y]) => `<path d="M${x - 10} ${y} q10 -12 20 0"/>`).join("")}</g>`,
  ekstra: `<path ${CIZGI} fill-rule="evenodd" d="M-146 10 Q-156 150 -90 222 Q-40 268 0 270 Q40 268 90 222 Q156 150 146 10 Q132 100 96 128 Q60 156 0 160 Q-60 156 -96 128 Q-132 100 -146 10Z" fill="#0e0a08"/>
      <path ${CIZGI} d="M-82 88 Q-40 66 0 80 Q40 66 82 88 Q64 104 34 96 Q14 104 0 94 Q-14 104 -34 96 Q-64 104 -82 88Z" fill="#0e0a08"/>
      <g fill="#3a2c24">${[[-100, 190], [-40, 230], [40, 230], [100, 190], [-120, 120], [120, 120], [0, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>`,
};

// Ayşe: müşteri temsilcisi (operatör tasarımı, AYŞE yaka kartı; iç kimlik "belgin")
KARAKTERLER.belgin = { ...KARAKTERLER.operator, govde: k => KARAKTERLER.operator.govde(k).replace('font-size="36" fill="#4a3a8a">MERVE<', 'font-size="36" fill="#4a3a8a">AYŞE<') };

// Ahmet Bey: yaşlı amca. Kel tepe, kulak üstlerinde beyaz saç, yuvarlak gözlük, gür beyaz bıyık, bordo örgü yelek
KARAKTERLER.ahmet = {
  x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 150, kafaRy: 164, omuz: 140,
  kalca: 760, uyluk: 230, baldir: 210, pantolon: "#6a5a4a", ayakkabi: "#2a1a10",
  ten: "#f0c4a0", tenKoyu: "#d8a47e", gozR: 24, gozX: 58, gozY: -6, agizY: 116, agizOlcek: 0.8, kasRenk: "#e8e8ec",
  kol: "#f2ead8", kolKoyu: "#dcd2bc",
  govde: (k) => `
      <path ${CIZGI} d="M-126 212 Q-184 206 -206 286 Q-250 540 -208 780 L208 780 Q250 540 206 286 Q184 206 126 212 Q0 248 -126 212Z" fill="#f2ead8"/>
      <path ${CIZGI} d="M-116 236 Q-164 250 -172 310 Q-190 540 -176 776 L176 776 Q190 540 172 310 Q164 250 116 236 L0 420Z" fill="#8a2e36"/>
      <g stroke="#6e2028" stroke-width="5" fill="none" opacity=".85">${[0, 1, 2, 3].map(r => [-1, 1].map(sg => `<path d="M${sg * 40} ${470 + r * 80} l${sg * 50} 40 l${-sg * 50} 40 l${-sg * 50} -40Z"/>`).join("")).join("")}</g>
      <g fill="#d8b44a" stroke="#2a1a10" stroke-width="3">${[480, 560, 640, 720].map(y => `<circle cx="0" cy="${y}" r="9"/>`).join("")}</g>
      <path ${CIZGI} d="M-62 214 L-20 300 L0 262 L20 300 L62 214 Q0 240 -62 214Z" fill="#fffaf0"/>`,
  sacArka: `<path ${CIZGI} d="M-150 -30 Q-176 40 -150 104 Q-130 60 -130 0Z M150 -30 Q176 40 150 104 Q130 60 130 0Z" fill="#eeeef2"/>`,
  sacOn: `<ellipse cx="-34" cy="-118" rx="58" ry="20" fill="#fff" opacity=".5" transform="rotate(-14 -34 -118)"/>
      <path ${CIZGI} d="M-150 40 Q-172 -40 -140 -96 Q-130 -60 -120 -40 Q-124 0 -136 40Z M150 40 Q172 -40 140 -96 Q130 -60 120 -40 Q124 0 136 40Z" fill="#eeeef2"/>
      <path d="M-120 -130 Q0 -156 120 -130" stroke="#d8a47e" stroke-width="5" fill="none" opacity=".5"/>`,
  ekstra: `<g fill="#fff" fill-opacity=".18" stroke="#5a3a24" stroke-width="7"><circle cx="-58" cy="-6" r="46"/><circle cx="58" cy="-6" r="46"/></g>
      <path d="M-12 -12 Q0 -20 12 -12 M-104 -14 L-144 -24 M104 -14 L144 -24" stroke="#5a3a24" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path ${CIZGI} d="M-104 108 Q-88 76 -44 80 Q-18 70 0 84 Q18 70 44 80 Q88 76 104 108 Q90 124 70 112 Q50 128 30 112 Q14 126 0 110 Q-14 126 -30 112 Q-50 128 -70 112 Q-90 124 -104 108Z" fill="#f4f4f8"/>
      <path d="M-60 -40 Q-40 -50 -20 -40 M20 -40 Q40 -50 60 -40" stroke="#d8a47e" stroke-width="4" fill="none" opacity=".6"/>
      <path d="M-110 40 Q-100 60 -110 80 M110 40 Q100 60 110 80" stroke="#d8a47e" stroke-width="4" fill="none" opacity=".5"/>`,
};

// Melike: müşteri temsilcisi; dikkat çekici pembe saç, petrol yeşili ceket, MELİKE yaka kartı
KARAKTERLER.melike = (() => {
  const o = KARAKTERLER.operator, P = "#ff3d9a";
  const boya = s => s.replaceAll('fill="#2a1a14"', `fill="${P}"`).replace('stroke="#4a3228"', 'stroke="#ffb3dc"');
  return { ...o, kol: "#1f8f86", kolKoyu: "#16736c",
    govde: k => o.govde(k).replaceAll('fill="#7d62c4"', 'fill="#1f8f86"')
      .replace('font-size="36" fill="#4a3a8a">MERVE<', 'font-size="29" fill="#16736c">MELİKE<'),
    sacArka: boya(o.sacArka) + `<path d="M-150 30 Q-160 90 -144 140 M150 30 Q160 90 144 140" stroke="#ffb3dc" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    sacOn: boya(o.sacOn) + `<path d="M-120 -60 Q-90 -120 -30 -140" stroke="#ffb3dc" stroke-width="7" fill="none" stroke-linecap="round"/>` };
})();

// Veli Emmi: Aksaraylı köylü amca; kasket, kalın kır bıyık, beyaz gömlek üstüne lacivert yelek ve köstek
KARAKTERLER.veli = {
  x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 150, kafaRy: 160, omuz: 142,
  kalca: 760, uyluk: 230, baldir: 210, pantolon: "#5a4a3a", ayakkabi: "#2a1a10",
  ten: "#e0a878", tenKoyu: "#c48a5c", gozR: 26, gozX: 58, gozY: -4, agizY: 118, agizOlcek: 0.82, kasRenk: "#9a9a9e",
  kol: "#f4f1ea", kolKoyu: "#ddd8cc",
  govde: (k) => `
      <path ${CIZGI} d="M-126 212 Q-184 206 -206 286 Q-250 540 -208 780 L208 780 Q250 540 206 286 Q184 206 126 212 Q0 248 -126 212Z" fill="#f4f1ea"/>
      <path ${CIZGI} d="M-116 236 Q-164 250 -172 310 Q-190 540 -176 776 L-10 776 L-10 420Z M116 236 Q164 250 172 310 Q190 540 176 776 L10 776 L10 420Z" fill="#26324e"/>
      <path ${INCE} d="M-150 520 L-80 520 M80 520 L150 520" stroke="#1a2238" stroke-width="5"/>
      <path d="M90 520 Q40 580 -40 540" stroke="#e0b440" stroke-width="5" fill="none"/><circle cx="-42" cy="540" r="10" fill="#e0b440" stroke="#2a1a10" stroke-width="3"/>
      <g fill="#c9c2b0" stroke="#2a1a10" stroke-width="3">${[480, 580, 680].map(y => `<circle cx="-24" cy="${y}" r="8"/>`).join("")}</g>
      <path ${CIZGI} d="M-62 214 L-24 300 L0 258 L24 300 L62 214 Q0 240 -62 214Z" fill="#fffaf0"/>`,
  sacArka: `<path ${CIZGI} d="M-150 -10 Q-170 40 -148 96 Q-128 56 -128 6Z M150 -10 Q170 40 148 96 Q128 56 128 6Z" fill="#b8b8bc"/>`,
  sacOn: `<path ${CIZGI} d="M-168 -20 Q-178 -150 -30 -176 Q130 -190 176 -70 Q190 -30 160 -20 Q40 -70 -168 -20Z" fill="#6a5a48"/>
      <path ${CIZGI} d="M-168 -20 Q-20 -70 160 -20 Q200 -12 226 6 Q170 -4 150 -6 Q0 -36 -168 -6Z" fill="#54463a"/>
      <g stroke="#54463a" stroke-width="4" opacity=".7">${[-120, -70, -20, 30, 80, 130].map(x => `<path d="M${x} -150 L${x + 10} -40"/>`).join("")}</g>
      <circle cx="-14" cy="-168" r="9" fill="#54463a"/>`,
  ekstra: `<path ${CIZGI} d="M-112 104 Q-96 70 -48 76 Q-20 66 0 80 Q20 66 48 76 Q96 70 112 104 Q100 128 76 112 Q56 130 34 112 Q16 128 0 110 Q-16 128 -34 112 Q-56 130 -76 112 Q-100 128 -112 104Z" fill="#b8b8bc"/>
      <path d="M-66 -44 Q-42 -56 -20 -46 M20 -46 Q42 -56 66 -44" stroke="#c48a5c" stroke-width="4" fill="none" opacity=".6"/>
      <path d="M-112 34 Q-100 56 -112 78 M112 34 Q100 56 112 78" stroke="#c48a5c" stroke-width="4" fill="none" opacity=".5"/>`,
};

// Hakim: kel, yanları kır saçlı, kalın kaşlı; burnunun ucunda yarım ay okuma gözlüğü; kırmızı yakalı siyah cüppe, beyaz gömlek, siyah kravat
KARAKTERLER.hakim = {
  x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 148, kafaRy: 166, omuz: 146,
  kalca: 760, uyluk: 230, baldir: 210, pantolon: "#1d1d24", ayakkabi: "#141418",
  ten: "#efc39c", tenKoyu: "#d6a47c", gozR: 25, gozX: 56, gozY: -10, agizY: 112, agizOlcek: 0.8, kasRenk: "#5a5a62",
  kol: "#1d1d24", kolKoyu: "#141418",
  govde: (k) => `
      <path ${CIZGI} d="M-130 212 Q-192 206 -214 286 Q-262 540 -222 780 L222 780 Q262 540 214 286 Q192 206 130 212 Q0 248 -130 212Z" fill="#1d1d24"/>
      <path ${CIZGI} d="M-58 214 L-22 296 L0 262 L22 296 L58 214 Q0 238 -58 214Z" fill="#fbfaf6"/>
      <path ${INCE} d="M-14 262 L14 262 L10 286 L22 420 L0 446 L-22 420 L-10 286Z" fill="#141418"/>
      <path ${CIZGI} d="M-130 212 Q-90 232 -58 214 L-22 296 L-40 780 L-104 780 Q-120 520 -150 300Z" fill="#b01f2a"/>
      <path ${CIZGI} d="M130 212 Q90 232 58 214 L22 296 L40 780 L104 780 Q120 520 150 300Z" fill="#b01f2a"/>
      <path d="M-120 300 Q-96 520 -84 776 M120 300 Q96 520 84 776" stroke="#7e121c" stroke-width="6" fill="none" opacity=".6"/>
      <path d="M-180 520 Q-150 600 -170 700 M180 520 Q150 600 170 700" stroke="#0a0a10" stroke-width="7" fill="none" opacity=".7"/>`,
  sacArka: `<path ${CIZGI} d="M-150 -40 Q-178 40 -152 110 Q-128 70 -128 -6Z M150 -40 Q178 40 152 110 Q128 70 128 -6Z" fill="#b4b4ba"/>`,
  sacOn: `<ellipse cx="-30" cy="-120" rx="60" ry="20" fill="#fff" opacity=".45" transform="rotate(-14 -30 -120)"/>
      <path ${CIZGI} d="M-152 30 Q-174 -50 -138 -100 Q-126 -60 -120 -36 Q-124 0 -138 30Z M152 30 Q174 -50 138 -100 Q126 -60 120 -36 Q124 0 138 30Z" fill="#c4c4ca"/>
      <path d="M-110 -138 Q0 -162 110 -138" stroke="#d6a47c" stroke-width="5" fill="none" opacity=".5"/>`,
  ekstra: `<path d="M-66 -52 Q-40 -60 -18 -50 M18 -50 Q40 -60 66 -52" stroke="#d6a47c" stroke-width="4" fill="none" opacity=".6"/>
      <path d="M-46 136 Q0 150 46 136" stroke="#d6a47c" stroke-width="4" fill="none" opacity=".5"/>
      <path d="M-110 50 Q-96 80 -104 108 M110 50 Q96 80 104 108" stroke="#d6a47c" stroke-width="4" fill="none" opacity=".5"/>
      <g class="gozluk"><g fill="#fff" fill-opacity=".2" stroke="#3a2a1a" stroke-width="6"><path d="M-104 30 L-14 30 Q-16 70 -58 72 Q-100 70 -104 30Z"/><path d="M14 30 L104 30 Q100 70 58 72 Q16 70 14 30Z"/></g>
        <path d="M-14 32 Q0 22 14 32 M-104 32 L-142 14 M104 32 L142 14" stroke="#3a2a1a" stroke-width="6" fill="none" stroke-linecap="round"/></g>`,
};

// Eda: sanık; yorgun ama sakin, alçak at kuyruğu ve dağınık tutamlar, göz altı torbaları; gri hırka, hardal bluz
KARAKTERLER.eda = {
  ...KARAKTERLER.operator,
  ten: "#f0c4a0", tenKoyu: "#d8a47e", gozR: 34, kasRenk: "#2a1a10", ruj: true,
  kol: "#8c8c96", kolKoyu: "#74747e", pantolon: "#3a3a48",
  govde: (k) => `
      <path ${CIZGI} d="M-118 215 Q-152 210 -172 264 Q-200 520 -200 780 L200 780 Q200 520 172 264 Q152 210 118 215 Q0 245 -118 215Z" fill="#d8a83a"/>
      <path ${CIZGI} d="M-118 215 Q-152 210 -172 264 Q-200 520 -200 780 L-70 780 L-60 300 L-80 220Z M118 215 Q152 210 172 264 Q200 520 200 780 L70 780 L60 300 L80 220Z" fill="#8c8c96"/>
      <g stroke="#74747e" stroke-width="5" opacity=".8">${[300, 380, 460, 540, 620, 700].map(y => `<path d="M-180 ${y} L-80 ${y} M80 ${y} L180 ${y}"/>`).join("")}</g>
      <g fill="#dcdce2" stroke="#2a1a10" stroke-width="3">${[360, 470, 580, 690].map(y => `<circle cx="-72" cy="${y}" r="8"/>`).join("")}</g>
      <path d="M-62 222 Q0 262 62 222" stroke="#b88a24" stroke-width="6" fill="none"/>`,
  sacArka: `<path ${CIZGI} d="M-156 -30 Q-188 90 -160 210 Q-120 250 -110 190 Q-140 100 -128 0Z M156 -30 Q188 90 160 210 Q120 250 110 190 Q140 100 128 0Z" fill="#3a2418"/>
      <path ${CIZGI} d="M120 150 Q200 200 176 330 Q150 300 132 240Z" fill="#3a2418"/>`,
  sacOn: `<path ${CIZGI} d="M-160 20 Q-180 -160 -20 -180 Q150 -186 166 -40 Q172 10 160 40 Q140 -50 80 -100 Q30 -70 -50 -88 Q-120 -60 -160 20Z" fill="#3a2418"/>
      <path d="M-70 -150 Q0 -176 90 -150" stroke="#5a3a28" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M-128 -60 Q-150 20 -132 80 M150 -50 Q170 10 158 70 M20 -170 Q40 -210 80 -214 M-40 -176 Q-70 -214 -100 -206" stroke="#3a2418" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  ekstra: `<path d="M-90 26 Q-58 44 -26 26 M26 26 Q58 44 90 26" stroke="#c49272" stroke-width="5" fill="none" opacity=".7"/>
      <path d="M-84 38 Q-58 52 -32 38 M32 38 Q58 52 84 38" stroke="#c49272" stroke-width="4" fill="none" opacity=".45"/>`,
};

// Eda'nın yemenisi: mor çiçekli, yüzün çevresinde renkli oya, çene altında kocaman düğüm ve sarkan uçlar (hafif yamuk bağlanmış)
(() => {
  const Y = "#7a3a8a", YK = "#5e2a6e";
  const cicek = (x, y, r, c) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c}"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * r * 1.3).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * r * 1.3).toFixed(1)}" r="${(r * 0.75).toFixed(1)}" fill="#fff4d0"/>`).join("")}<circle r="${(r * 0.6).toFixed(1)}" fill="${c}"/></g>`;
  const desen = [[-120, -120], [-40, -170], [60, -168], [130, -110], [-160, -20], [165, -10], [-150, 90], [152, 96], [-60, -110], [40, -120]].map(([x, y], i) => cicek(x, y, 9, ["#f2c744", "#e8463a", "#ff8ac4"][i % 3])).join("");
  const oya = Array.from({ length: 26 }, (_, i) => { const a = Math.PI * (0.88 + i * 1.24 / 25); const x = Math.cos(a) * 140, y = 28 + Math.sin(a) * 162; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${["#e8463a", "#f2c744", "#4ab04a", "#3a9ad8"][i % 4]}" stroke="#2a1a10" stroke-width="3"/>`; }).join("");
  KARAKTERLER.eda.sacArka = `<path ${CIZGI} d="M-178 -40 Q-230 140 -214 270 Q-120 300 -60 250 L60 250 Q120 300 214 270 Q230 140 178 -40Z" fill="${YK}"/>`;
  KARAKTERLER.eda.sacOn = `<g transform="rotate(-4)">
      <path ${CIZGI} fill-rule="evenodd" fill="${Y}" d="M-192 60 Q-206 -170 0 -214 Q206 -170 192 60 Q190 150 120 196 L-120 196 Q-190 150 -192 60Z M-140 28 Q-140 -134 0 -134 Q140 -134 140 28 Q140 150 0 184 Q-140 150 -140 28Z"/>
      ${desen}
      <path d="M-70 -126 Q-40 -110 -10 -128" stroke="#3a2418" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-60 -128 Q-50 -108 -26 -118" stroke="#3a2418" stroke-width="6" fill="none"/>
      ${oya.replace(/cy="([-\d.]+)"/g, (m, v) => `cy="${(+v - 162 * 0 ).toFixed(1)}"`)}
      <g transform="translate(26 196) rotate(14)"><path ${CIZGI} d="M-20 -10 Q-80 20 -70 120 Q-40 100 -18 40Z M20 -10 Q90 30 76 130 Q46 110 18 40Z" fill="${Y}"/>
        <ellipse ${CIZGI} cx="0" cy="0" rx="38" ry="28" fill="${YK}"/><circle cx="-60" cy="110" r="9" fill="#f2c744" stroke="#2a1a10" stroke-width="3"/><circle cx="66" cy="120" r="9" fill="#e8463a" stroke="#2a1a10" stroke-width="3"/>
        ${cicek(-6, -4, 7, "#f2c744")}</g></g>`;
})();

// Gözde: sarı saçlı (dikkat çekici) çağrı merkezi temsilcisi, lacivert ceket, GÖZDE yaka kartı
KARAKTERLER.gozde = (() => {
  const o = KARAKTERLER.operator, P = "#f5c83a";
  const boya = s => s.replaceAll('fill="#2a1a14"', `fill="${P}"`).replace('stroke="#4a3228"', 'stroke="#fff1a8"');
  return { ...o, kol: "#2c4a8a", kolKoyu: "#223a6e", kasRenk: "#a07a2a",
    govde: k => o.govde(k).replaceAll('fill="#7d62c4"', 'fill="#2c4a8a"')
      .replace('font-size="36" fill="#4a3a8a">MERVE<', 'font-size="32" fill="#223a6e">GÖZDE<'),
    sacArka: boya(o.sacArka) + `<path d="M-150 30 Q-160 90 -144 140 M150 30 Q160 90 144 140" stroke="#fff1a8" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    sacOn: boya(o.sacOn) + `<path d="M-120 -60 Q-90 -120 -30 -140 M40 -150 Q90 -140 120 -100" stroke="#fff1a8" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M-20 -230 Q0 -250 30 -236" stroke="#fff1a8" stroke-width="6" fill="none" stroke-linecap="round"/>` };
})();

// Yırvahim Yanbasan: köy muhtarı. Koyu yeşil kasket, kocaman beyaz pala bıyık, gür beyaz kaşlar, kırmızı burun ucu,
// kahverengi yelek, ekose gömlek
KARAKTERLER.yirvahim = {
  ...KARAKTERLER.veli,
  ten: "#e4a87a", tenKoyu: "#c8885a", kasRenk: "#f4f1ea", agizY: 122,
  kol: "#c9a87a", kolKoyu: "#b08e60", pantolon: "#4a4038",
  govde: (k) => `
      <path ${CIZGI} d="M-126 212 Q-184 206 -206 286 Q-250 540 -208 780 L208 780 Q250 540 206 286 Q184 206 126 212 Q0 248 -126 212Z" fill="#c9a87a"/>
      <g stroke="#a8865a" stroke-width="6" opacity=".7">${[300, 380, 460, 540, 620, 700].map(y => `<line x1="-200" y1="${y}" x2="200" y2="${y}"/>`).join("")}${[-140, -70, 0, 70, 140].map(x => `<line x1="${x}" y1="230" x2="${x}" y2="776"/>`).join("")}</g>
      <path ${CIZGI} d="M-116 236 Q-164 250 -172 310 Q-190 540 -176 776 L-14 776 L-14 420Z M116 236 Q164 250 172 310 Q190 540 176 776 L14 776 L14 420Z" fill="#6a4628"/>
      <path ${INCE} d="M-150 520 L-80 520 M80 520 L150 520" stroke="#4a2e18" stroke-width="5"/>
      <g fill="#e0b440" stroke="#2a1a10" stroke-width="3">${[470, 570, 670].map(y => `<circle cx="-30" cy="${y}" r="8"/>`).join("")}</g>
      <path ${CIZGI} d="M-62 214 L-24 300 L0 258 L24 300 L62 214 Q0 240 -62 214Z" fill="#e8dcc0"/>
      <g class="muhtarKusak" opacity="0"><path ${CIZGI} d="M-170 280 L-120 250 L170 640 L130 690Z" fill="#c0202a"/>
        <text x="0" y="0" transform="translate(10 470) rotate(53)" text-anchor="middle" font-family="Baloo2EB, DejaVu Sans" font-weight="800" font-size="40" fill="#fff">MUHTAR</text></g>`,
  sacOn: `<path ${CIZGI} d="M-170 -18 Q-180 -150 -30 -178 Q130 -192 178 -70 Q192 -30 162 -18 Q40 -70 -170 -18Z" fill="#3e4a38"/>
      <path ${CIZGI} d="M-170 -18 Q-20 -70 162 -18 Q204 -10 232 10 Q172 0 150 -4 Q0 -34 -170 -4Z" fill="#2e3828"/>
      <g stroke="#2e3828" stroke-width="4" opacity=".7">${[-120, -70, -20, 30, 80, 130].map(x => `<path d="M${x} -150 L${x + 10} -40"/>`).join("")}</g>
      <circle cx="-14" cy="-170" r="9" fill="#2e3828"/>`,
  ekstra: `<path ${CIZGI} d="M-150 112 Q-140 66 -60 72 Q-24 60 0 78 Q24 60 60 72 Q140 66 150 112 Q150 132 128 126 Q120 104 96 110 Q70 132 40 112 Q18 124 0 106 Q-18 124 -40 112 Q-70 132 -96 110 Q-120 104 -128 126 Q-150 132 -150 112Z" fill="#f4f1ea"/>
      <path d="M-100 -60 Q-60 -86 -18 -62 M18 -62 Q60 -86 100 -60" stroke="#f4f1ea" stroke-width="16" fill="none" stroke-linecap="round"/>
      <ellipse cx="0" cy="56" rx="30" ry="22" fill="#e0606a" opacity=".45"/>
      <path d="M-112 34 Q-100 56 -112 78 M112 34 Q100 56 112 78" stroke="#c8885a" stroke-width="4" fill="none" opacity=".5"/>`,
};

// Nine: muhtarın hanımı. Yeşil çiçekli yemeni (Eda'nınkinin rengi değişmiş), bordo hırka, yaşlı yüz çizgileri
KARAKTERLER.nine = {
  ...KARAKTERLER.eda,
  ten: "#e8b48a", tenKoyu: "#cc9468", ruj: false, kasRenk: "#9a9a9e",
  kol: "#8a2a3a", kolKoyu: "#6e2030", pantolon: "#3a2a3a",
  govde: k => KARAKTERLER.eda.govde(k).replaceAll("#8c8c96", "#8a2a3a").replaceAll("#74747e", "#6e2030").replace('fill="#d8a83a"', 'fill="#e8d8b0"'),
  sacArka: KARAKTERLER.eda.sacArka.replaceAll("#5e2a6e", "#1f5a34"),
  sacOn: KARAKTERLER.eda.sacOn.replaceAll("#7a3a8a", "#2e7a48").replaceAll("#5e2a6e", "#1f5a34"),
  ekstra: KARAKTERLER.eda.ekstra + `<path d="M-60 60 Q-70 90 -50 110 M60 60 Q70 90 50 110 M-30 -90 Q0 -100 30 -90" stroke="#c09070" stroke-width="4" fill="none" opacity=".6"/>`,
};

// Mehmet: belediye çağrı merkezi (ALO 153) temsilcisi. Yandan ayrılmış kısa koyu saç, kulaklıklı mikrofon,
// açık mavi gömlek, lacivert kravat, gri yelek, MEHMET yaka kartı
KARAKTERLER.mehmetop = {
  x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 146, kafaRy: 164, omuz: 140,
  kalca: 760, uyluk: 230, baldir: 210, pantolon: "#2c3448", ayakkabi: "#1e1e22",
  ten: "#eebd96", tenKoyu: "#d49c74", gozR: 29, gozX: 55, gozY: -6, agizY: 104, agizOlcek: 0.84, kasRenk: "#2a1a12",
  kol: "#a8cdea", kolKoyu: "#8ab4d6",
  govde: (k) => `
      <path ${CIZGI} d="M-124 212 Q-180 206 -202 286 Q-246 540 -204 780 L204 780 Q246 540 202 286 Q180 206 124 212 Q0 248 -124 212Z" fill="#a8cdea"/>
      <path ${CIZGI} d="M-112 236 Q-160 250 -168 310 Q-186 540 -172 776 L-30 776 L-30 400Z M112 236 Q160 250 168 310 Q186 540 172 776 L30 776 L30 400Z" fill="#5a6270"/>
      <path ${CIZGI} d="M-64 212 L-22 296 L0 262 L22 296 L64 212 Q0 240 -64 212Z" fill="#cfe4f6"/>
      <path ${CIZGI} d="M-18 262 L18 262 L12 290 L-12 290Z M-12 290 L12 290 L26 520 L0 556 L-26 520Z" fill="#22355e"/>
      <path d="M-14 340 L14 330 M-18 410 L18 398 M-22 480 L22 468" stroke="#3a5a8e" stroke-width="5"/>
      <g fill="#c9ccd4" stroke="#2a1a10" stroke-width="3">${[560, 640, 720].map(y => `<circle cx="-40" cy="${y}" r="7"/>`).join("")}</g>
      <rect ${INCE} x="-166" y="316" width="136" height="70" rx="10" fill="#f4f1ea"/><rect x="-166" y="316" width="136" height="16" rx="6" fill="#1f8a8a"/>
      <text x="-98" y="372" text-anchor="middle" font-family="Baloo2EB, DejaVu Sans" font-weight="800" font-size="32" fill="#1f4a6a">MEHMET</text>`,
  sacArka: ``,
  sacOn: `<path ${CIZGI} d="M-152 10 Q-170 -120 -80 -168 Q0 -200 80 -176 Q164 -140 154 10 Q146 -50 120 -84 Q60 -70 10 -100 Q-30 -130 -50 -96 Q-100 -70 -132 -60 Q-148 -30 -152 10Z" fill="#2a1c14"/>
      <path d="M-50 -96 Q-20 -150 60 -150 M-110 -120 Q-80 -150 -40 -160" stroke="#4a3426" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M-168 0 Q-174 -192 0 -198 Q174 -192 168 0" stroke="#2c2c34" stroke-width="16" fill="none"/>
      <rect ${INCE} x="-192" y="-30" width="46" height="80" rx="18" fill="#2c2c34"/><rect ${INCE} x="146" y="-30" width="46" height="80" rx="18" fill="#2c2c34"/>
      <path d="M-176 40 Q-160 130 -70 126" stroke="#2c2c34" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-66" cy="126" r="13" fill="#2c2c34"/>`,
  ekstra: ``,
};

// Hacı Amca: Subaşı mahallesinden emekli amca. Beyaz örgü takke, ak sakal ve bıyık, kır kaşlar,
// beyaz yakasız gömlek üstüne kahverengi ceket, cebinde tespih
KARAKTERLER.haci = {
  ...KARAKTERLER.veli,
  ten: "#e2a97c", tenKoyu: "#c68a5e", kasRenk: "#e8e6e0", agizY: 116, agizOlcek: 0.8,
  kol: "#6a5440", kolKoyu: "#56432f", pantolon: "#4a4038",
  govde: (k) => `
      <path ${CIZGI} d="M-126 212 Q-184 206 -206 286 Q-250 540 -208 780 L208 780 Q250 540 206 286 Q184 206 126 212 Q0 248 -126 212Z" fill="#f2efe6"/>
      <path ${CIZGI} d="M-120 230 Q-168 246 -176 310 Q-194 540 -180 776 L-40 776 L-60 420 L-40 300Z M120 230 Q168 246 176 310 Q194 540 180 776 L40 776 L60 420 L40 300Z" fill="#6a5440"/>
      <path ${CIZGI} d="M-40 300 L-90 250 L-60 420Z M40 300 L90 250 L60 420Z" fill="#56432f"/>
      <rect ${INCE} x="90" y="520" width="70" height="14" rx="5" fill="#56432f"/>
      <g fill="#2a8a6a" stroke="#14100c" stroke-width="2">${Array.from({ length: 9 }, (_, i) => `<circle cx="${(112 + Math.sin(i * 0.7) * 16).toFixed(0)}" cy="${534 + i * 14}" r="6"/>`).join("")}</g>
      <path d="M-50 222 Q0 244 50 222" stroke="#d8d4c8" stroke-width="6" fill="none"/>
      <g fill="#d8d4c8" stroke="#2a1a10" stroke-width="3">${[300, 380, 460].map(y => `<circle cx="0" cy="${y}" r="6"/>`).join("")}</g>`,
  sacArka: `<path ${CIZGI} d="M-150 -20 Q-172 40 -150 100 Q-128 56 -128 0Z M150 -20 Q172 40 150 100 Q128 56 128 0Z" fill="#e8e6e0"/>`,
  sacOn: `<path ${CIZGI} d="M-136 -70 Q-130 -186 0 -190 Q130 -186 136 -70 Q70 -92 0 -92 Q-70 -92 -136 -70Z" fill="#fbfaf6"/>
      <g stroke="#d8d4c8" stroke-width="5" fill="none">${[-100, -60, -20, 20, 60, 100].map(x => `<path d="M${x} -82 Q${x * 0.8} -140 ${x * 0.5} -180"/>`).join("")}<path d="M-130 -96 Q0 -116 130 -96"/></g>`,
  ekstra: `<path ${CIZGI} d="M-140 40 Q-146 150 -90 216 Q-40 268 0 270 Q40 268 90 216 Q146 150 140 40 Q128 96 100 120 Q86 160 50 160 Q20 150 0 156 Q-20 150 -50 160 Q-86 160 -100 120 Q-128 96 -140 40Z" fill="#f2f0ea"/>
      <path d="M-60 190 Q-50 220 -30 236 M0 200 L0 250 M60 190 Q50 220 30 236 M-100 150 Q-96 180 -80 200 M100 150 Q96 180 80 200" stroke="#cfcac0" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path ${CIZGI} d="M-96 100 Q-80 72 -40 78 Q-16 70 0 84 Q16 70 40 78 Q80 72 96 100 Q86 112 66 104 Q40 116 20 104 Q8 110 0 100 Q-8 110 -20 104 Q-40 116 -66 104 Q-86 112 -96 100Z" fill="#f2f0ea"/>
      <path d="M-62 -44 Q-40 -54 -20 -46 M20 -46 Q40 -54 62 -44 M-112 30 Q-100 50 -112 70 M112 30 Q100 50 112 70" stroke="#c68a5e" stroke-width="4" fill="none" opacity=".6"/>`,
};

// Meltem: elektrik arıza hattı temsilcisi. Dikkat çekici mavi saç (topuz), turuncu ceket, MELTEM yaka kartı
KARAKTERLER.meltem = (() => {
  const o = KARAKTERLER.operator, P = "#2f7fe8";
  const boya = s => s.replaceAll('fill="#2a1a14"', `fill="${P}"`).replace('stroke="#4a3228"', 'stroke="#9fd6ff"');
  return { ...o, kol: "#ef7d2a", kolKoyu: "#d0661c", kasRenk: "#1f4f9a",
    govde: k => o.govde(k).replaceAll('fill="#7d62c4"', 'fill="#ef7d2a"').replace('fill="#e07a2a"', 'fill="#2f7fe8"')
      .replace('font-size="36" fill="#4a3a8a">MERVE<', 'font-size="31" fill="#1f4f9a">MELTEM<')
      .replace('x="-24" y="318" width="150" height="66"', 'x="-118" y="318" width="150" height="66"').replace('x="-24" y="318" width="150" height="14"', 'x="-118" y="318" width="150" height="14"').replace('<text x="51" y="370"', '<text x="-43" y="370"'),
    sacArka: boya(o.sacArka) + `<path d="M-150 30 Q-160 90 -144 140 M150 30 Q160 90 144 140" stroke="#9fd6ff" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    sacOn: boya(o.sacOn) + `<path d="M-120 -60 Q-90 -120 -30 -140 M40 -150 Q90 -140 120 -100" stroke="#9fd6ff" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M-30 -236 Q0 -256 34 -240" stroke="#9fd6ff" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    ekstra: `<circle cx="-150" cy="70" r="9" fill="#9fd6ff" ${INCE}/><circle cx="150" cy="70" r="9" fill="#9fd6ff" ${INCE}/>` };
})();

// Taraftar: maç izlerken elektriği kesilen abi. Geride saç çizgisi, kalın siyah bıyık, kirli sakal;
// sarı-kırmızı yarım yarım forma (logosuz), 10 numara
KARAKTERLER.taraftar = {
  ...KARAKTERLER.biyikli,
  ten: "#dca274", tenKoyu: "#c08658", kol: "#f6c21a", kolKoyu: "#d8a810", pantolon: "#3a3e4a",
  govde: (k) => `
      <clipPath id="trForma"><path d="M-132 212 Q-192 206 -214 286 Q-262 540 -216 780 L216 780 Q262 540 214 286 Q192 206 132 212 Q0 248 -132 212Z"/></clipPath>
      <g clip-path="url(#trForma)"><rect x="-300" y="150" width="300" height="700" fill="#f6c21a"/><rect x="0" y="150" width="300" height="700" fill="#c8102e"/></g>
      <path ${CIZGI} d="M-132 212 Q-192 206 -214 286 Q-262 540 -216 780 L216 780 Q262 540 214 286 Q192 206 132 212 Q0 248 -132 212Z" fill="none"/>
      <path ${CIZGI} d="M-62 214 Q0 262 62 214" fill="none" stroke-width="10"/><path d="M-62 214 Q0 262 62 214" stroke="#c8102e" stroke-width="5" fill="none"/>
      <text x="-90" y="440" text-anchor="middle" font-family="Baloo2EB, DejaVu Sans" font-weight="800" font-size="130" fill="#c8102e" stroke="#2a1a10" stroke-width="5" paint-order="stroke">1</text>
      <text x="90" y="440" text-anchor="middle" font-family="Baloo2EB, DejaVu Sans" font-weight="800" font-size="130" fill="#f6c21a" stroke="#2a1a10" stroke-width="5" paint-order="stroke">0</text>`,
  sacArka: `<path ${CIZGI} d="M-156 -10 Q-170 50 -150 90 Q-138 40 -136 0Z M156 -10 Q170 50 150 90 Q138 40 136 0Z" fill="#1c1612"/>`,
  sacOn: `<path ${CIZGI} d="M-160 40 Q-178 -110 -110 -150 Q-120 -90 -136 -40 Q-150 0 -160 40Z M160 40 Q178 -110 110 -150 Q120 -90 136 -40 Q150 0 160 40Z" fill="#1c1612"/>
      <path ${CIZGI} d="M-70 -160 Q0 -186 70 -160 Q40 -140 0 -150 Q-40 -140 -70 -160Z" fill="#1c1612"/>
      <ellipse cx="-20" cy="-110" rx="60" ry="18" fill="#fff" opacity=".35" transform="rotate(-10 -20 -110)"/>`,
  ekstra: KARAKTERLER.biyikli.ekstra.replaceAll("#141010", "#1c1612") + `
      <g fill="#5a4030" opacity=".35">${[[-110, 120], [-90, 150], [-60, 165], [60, 165], [90, 150], [110, 120], [-30, 172], [30, 172], [0, 176], [-120, 90], [120, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join("")}</g>
      <path d="M-66 -54 Q-40 -64 -18 -54 M18 -54 Q40 -64 66 -54" stroke="#c08658" stroke-width="4" fill="none" opacity=".6"/>`,
};

// Dilek: yetkili servis müşteri temsilcisi. Bakır-kızıl uzun at kuyruğu, lacivert yelek, beyaz gömlek, DİLEK yaka kartı
KARAKTERLER.dilek = (() => {
  const o = KARAKTERLER.operator, P = "#c4501e";
  const boya = s => s.replaceAll('fill="#2a1a14"', `fill="${P}"`).replace('stroke="#4a3228"', 'stroke="#f0965a"');
  return { ...o, kol: "#f4f1ea", kolKoyu: "#ddd8cc", kasRenk: "#8a3410",
    govde: k => o.govde(k).replaceAll('fill="#7d62c4"', 'fill="#24365e"').replace('fill="#e07a2a"', 'fill="#c4501e"')
      .replace('font-size="36" fill="#4a3a8a">MERVE<', 'font-size="34" fill="#24365e">DİLEK<')
      .replace('x="-24" y="318" width="150" height="66"', 'x="-118" y="318" width="150" height="66"').replace('x="-24" y="318" width="150" height="14"', 'x="-118" y="318" width="150" height="14"').replace('<text x="51" y="370"', '<text x="-43" y="370"'),
    sacArka: boya(o.sacArka) + `<path ${CIZGI} d="M120 -120 Q250 -60 210 120 Q190 220 230 300 Q150 260 160 150 Q170 20 110 -60Z" fill="${P}"/>
      <path d="M190 -20 Q215 80 190 180" stroke="#f0965a" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    sacOn: boya(o.sacOn).replace(`<circle ${CIZGI} cx="0" cy="-200" r="62" fill="${P}"/>`, `<circle ${CIZGI} cx="110" cy="-150" r="26" fill="#2fa86a"/>`)
      + `<path d="M-120 -60 Q-90 -120 -30 -140 M40 -150 Q90 -140 120 -100" stroke="#f0965a" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    ekstra: `<g fill="#d0845a" opacity=".55">${[[-96, 40], [-80, 54], [-108, 58], [96, 40], [80, 54], [108, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join("")}</g>` };
})();

// Dadaş Amca: Erzurumlu emekli. Siyah kasket, kalın kır bıyık, gür kaşlar; zeytin yeşili örgü kazak, cebinde oltu taşı tespih
KARAKTERLER.dadas = {
  ...KARAKTERLER.veli,
  ten: "#e0a070", tenKoyu: "#c48454", kasRenk: "#d8d8dc", kol: "#5a6e3a", kolKoyu: "#4a5c2e", pantolon: "#3a3630",
  govde: (k) => `
      <path ${CIZGI} d="M-126 212 Q-184 206 -206 286 Q-250 540 -208 780 L208 780 Q250 540 206 286 Q184 206 126 212 Q0 248 -126 212Z" fill="#5a6e3a"/>
      <g stroke="#4a5c2e" stroke-width="7" fill="none" opacity=".9">${[320, 420, 520, 620, 720].map(y => `<path d="M-200 ${y} ${Array.from({ length: 10 }, (_, i) => `L${-180 + i * 40} ${y + (i % 2 ? 22 : 0)}`).join(" ")}"/>`).join("")}</g>
      <path ${CIZGI} d="M-70 214 Q0 300 70 214 L56 206 Q0 262 -56 206Z" fill="#4a5c2e"/>
      <path d="M-40 230 Q0 268 40 230" stroke="#f4f1ea" stroke-width="10" fill="none"/>
      <g transform="translate(-120 470)"><path d="M0 0 Q-10 50 6 90" stroke="#1a1a1e" stroke-width="5" fill="none"/>
        ${[0, 14, 28, 42, 56, 70].map(y => `<circle cx="${(Math.sin(y / 20) * 6).toFixed(1)}" cy="${y}" r="7" fill="#1a1a1e" stroke="#4a4a52" stroke-width="2"/>`).join("")}<path d="M6 90 L0 112 L12 112Z" fill="#c8a040" stroke="#2a1a10" stroke-width="2"/></g>`,
  sacOn: `<path ${CIZGI} d="M-170 -18 Q-180 -150 -30 -178 Q130 -192 178 -70 Q192 -30 162 -18 Q40 -70 -170 -18Z" fill="#26262c"/>
      <path ${CIZGI} d="M-170 -18 Q-20 -70 162 -18 Q204 -10 232 10 Q172 0 150 -4 Q0 -34 -170 -4Z" fill="#1a1a1e"/>
      <g stroke="#1a1a1e" stroke-width="4" opacity=".7">${[-120, -70, -20, 30, 80, 130].map(x => `<path d="M${x} -150 L${x + 10} -40"/>`).join("")}</g>
      <circle cx="-14" cy="-170" r="9" fill="#1a1a1e"/>`,
  ekstra: KARAKTERLER.veli.ekstra.replace('fill="#b8b8bc"', 'fill="#d0d0d4"') + `
      <path d="M-96 -58 Q-60 -82 -20 -60 M20 -60 Q60 -82 96 -58" stroke="#d8d8dc" stroke-width="13" fill="none" stroke-linecap="round"/>
      <ellipse cx="0" cy="54" rx="26" ry="18" fill="#d86a5a" opacity=".35"/>`,
};

// --- 032 "Portakal" stand-up hikâyesi: er Cem, annesi, gece aranan Hasan Abi ve hanımı ---
// Cem: genç er. Sıfıra yakın asker tıraşı (berecik yok), kamuflajlı gömlek, boynunda künye, gözlüksüz
KARAKTERLER.cem = {
  ...KARAKTERLER.asker, ten: "#ecbc94", tenKoyu: "#d29e78", gozR: 30, gozX: 56, kasRenk: "#2a1a12",
  govde: (k) => KARAKTERLER.asker.govde(k) + `
      <g opacity=".55">${[[-140, 300, 34, "#3f4d22"], [100, 280, 28, "#6f7f44"], [-60, 470, 40, "#3f4d22"], [130, 520, 34, "#6f7f44"], [-150, 600, 30, "#6f7f44"], [60, 600, 26, "#3f4d22"], [-20, 360, 22, "#6f7f44"]].map(([x, y, r, c]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.6}" fill="${c}" transform="rotate(-20 ${x} ${y})"/>`).join("")}</g>
      <path d="M-34 222 Q0 300 34 222" stroke="#9a9aa2" stroke-width="3" fill="none"/>
      <g transform="translate(0 302)"><rect x="-17" y="-4" width="34" height="46" rx="9" fill="#c8ccd4" stroke="#3a3a44" stroke-width="3"/><path d="M-9 10 L9 10 M-9 20 L9 20 M-9 30 L4 30" stroke="#6a6e78" stroke-width="3"/></g>
      <rect x="-150" y="330" width="98" height="22" rx="4" fill="#2a3418"/><text x="-101" y="347" text-anchor="middle" font-family="Baloo2EB, DejaVu Sans" font-weight="800" font-size="17" fill="#e8e0c0">CEM</text>`,
  sacOn: `<path ${CIZGI} d="M-150 -6 Q-160 -150 -40 -176 Q80 -192 146 -110 Q162 -60 150 -6 Q140 -80 100 -110 Q0 -136 -100 -110 Q-140 -80 -150 -6Z" fill="#3a2c22"/>
      <g fill="#2a1e16" opacity=".55">${Array.from({ length: 34 }, (_, i) => `<circle cx="${(-120 + (i % 9) * 30 + (Math.floor(i / 9) % 2) * 14).toFixed(0)}" cy="${-150 + Math.floor(i / 9) * 24}" r="3"/>`).join("")}</g>
      <path d="M-150 -6 L-154 40 Q-146 20 -140 -2Z M150 -6 L154 40 Q146 20 140 -2Z" fill="#3a2c22"/>`,
  ekstra: `<path d="M-96 -56 Q-60 -74 -26 -60 M26 -60 Q60 -74 96 -56" stroke="#2a1a12" stroke-width="11" fill="none" stroke-linecap="round"/>
      <g fill="#c9805a" opacity=".5"><circle cx="-76" cy="56" r="4"/><circle cx="-60" cy="64" r="4"/><circle cx="76" cy="56" r="4"/><circle cx="60" cy="64" r="4"/></g>`,
};
// Cem'in annesi: bordo çiçekli yazma, bej pardösü
KARAKTERLER.cemanne = (() => {
  const o = KARAKTERLER.karisi;
  return { ...o, kol: "#d8c8a4", kolKoyu: "#c2b28e", pantolon: "#6a4a3a", ayakkabi: "#3a2a22", ten: "#eab894", tenKoyu: "#d29a74",
    govde: k => `
      <path ${CIZGI} d="M-120 215 Q-156 210 -176 264 Q-206 520 -210 780 L210 780 Q206 520 176 264 Q156 210 120 215 Q0 245 -120 215Z" fill="#d8c8a4"/>
      <path d="M0 240 L0 780" stroke="#b8a884" stroke-width="5"/><g fill="#8a6a4a">${[340, 450, 560, 670].map(y => `<circle cx="-24" cy="${y}" r="9"/>`).join("")}</g>
      <path ${INCE} d="M-150 520 L-70 520 L-74 590 L-146 590Z M150 520 L70 520 L74 590 L146 590Z" fill="#c8b894"/>
      <path ${CIZGI} d="M-80 214 Q0 260 80 214 L60 300 Q0 320 -60 300Z" fill="#7a2a3a"/>`,
    sacArka: o.sacArka.replace('fill="#e8773a"', 'fill="#8a2a3e"'),
    sacOn: o.sacOn.replaceAll('#e8773a', '#8a2a3e').replace('fill="#c95e28"', 'fill="#6a1e2e"').replace('fill="#fff3c8"', 'fill="#f4b8c8"'),
    ekstra: `<path d="M-90 40 Q-70 50 -50 44 M50 44 Q70 50 90 40" stroke="#c08a64" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
      <path d="M-74 -40 Q-50 -50 -30 -44 M30 -44 Q50 -50 74 -40" stroke="#c08a64" stroke-width="3" fill="none" opacity=".5"/>` };
})();
// Hasan Abi: gece 03.30'da uyandırılan adam. Tepesi açık, yanlarda dağınık saç, kalın siyah bıyık, uykusuz göz altı, çizgili pijama
KARAKTERLER.hasanabi = {
  ...KARAKTERLER.hasan, ten: "#d89a6e", tenKoyu: "#bc7e54", kasRenk: "#141010",
  kol: "#b0c890", kolKoyu: "#98b078",
  govde: (k) => KARAKTERLER.hasan.govde(k).replace('fill="#9cbde0"', 'fill="#b0c890"').replace('stroke="#3e5f8c"', 'stroke="#5a7a3e"').replace('stroke="#3e5f8c"', 'stroke="#5a7a3e"')
    .replace('fill="#c8dcf0"', 'fill="#d4e4bc"').replace('fill="#b4cde8"', 'fill="#c4d8a8"'),
  pantolon: "#98b078",
  sacOn: `<path ${CIZGI} d="M-158 50 Q-172 -10 -150 -70 Q-136 -96 -118 -84 Q-128 -50 -122 -10 Q-136 20 -140 50Z M158 50 Q172 -10 150 -70 Q136 -96 118 -84 Q128 -50 122 -10 Q136 20 140 50Z" fill="#1e1814"/>
      <path d="M-148 -60 Q-168 -76 -160 -100 M148 -60 Q170 -74 162 -100" stroke="#1e1814" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-30 -150 Q-10 -190 6 -160 M10 -156 Q24 -186 34 -150" stroke="#1e1814" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M-70 -120 Q0 -150 70 -120" stroke="#fff" stroke-width="7" fill="none" opacity=".25" stroke-linecap="round"/>`,
  ekstra: `<path d="M-120 60 Q-110 170 0 186 Q110 170 120 60 Q100 130 0 140 Q-100 130 -120 60Z" fill="#1e1814" opacity=".2"/>
      <path ${CIZGI} d="M-112 100 Q-104 62 -58 68 Q-22 58 0 78 Q22 58 58 68 Q104 62 112 100 Q118 132 98 140 Q90 110 58 106 Q22 112 0 98 Q-22 112 -58 106 Q-90 110 -98 140 Q-118 132 -112 100Z" fill="#141010"/>
      <path d="M-92 -54 Q-56 -76 -22 -58 M22 -58 Q56 -76 92 -54" stroke="#141010" stroke-width="14" fill="none" stroke-linecap="round"/>
      <path d="M-86 24 Q-58 38 -30 26 M30 26 Q58 38 86 24" stroke="#9a5a3a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`,
};
// Hasan Abi'nin hanımı: saçında bigudiler, alnında uyku bandı, pembe gecelik
KARAKTERLER.hanim = (() => {
  const o = KARAKTERLER.esi;
  return { ...o, kol: "#f2a8c0", kolKoyu: "#dc90aa", ten: "#f0c4a0",
    govde: k => o.govde(k).replace('fill="#3a9a8e"', 'fill="#f2a8c0"').replaceAll('#2e8278', '#dc90aa'),
    sacOn: o.sacOn.replace(/<path \S+ d="M84 -148[^>]*>/, "") + `
      <g ${INCE}>${[[-120, -110], [-60, -150], [0, -164], [60, -150], [120, -110], [-150, -50], [150, -50]].map(([x, y], i) => `<rect x="${x - 22}" y="${y - 14}" width="44" height="28" rx="12" fill="${i % 2 ? "#7cc8f4" : "#f2c744"}"/>`).join("")}</g>
      <path ${CIZGI} d="M-150 -78 Q0 -116 150 -78 L146 -44 Q0 -80 -146 -44Z" fill="#6a4a9a"/>
      <path d="M-100 -70 Q-70 -58 -40 -70 M40 -70 Q70 -58 100 -70" stroke="#f4f1ea" stroke-width="5" fill="none" stroke-linecap="round"/>` };
})();

// --- 033 "Kör nokta" stand-up hikâyesi (yalnızca bu bölüme özel): hacimli, yumuşak gölgeli iki tip ---
// yüzün sağ alt kenarına hacim veren gölge ve ten parlaklığı
const HACIM = (ry = 160) => `<path d="M60 ${-ry + 40} Q160 -20 120 ${ry - 60} Q60 ${ry + 6} -60 ${ry - 6} Q40 ${ry - 30} 96 ${ry - 110} Q140 0 60 ${-ry + 40}Z" fill="#3a1a08" opacity=".14"/>
      <ellipse cx="-70" cy="-60" rx="40" ry="26" fill="#fff" opacity=".16" transform="rotate(-20 -70 -60)"/>`;
// Sürücü (anlatıcının hikâyedeki hâli): kıvırcık gür saç, kalın bıyık, sakal gölgesi, hardal örgü kazak
KARAKTERLER.surucu = {
  x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 150, kafaRy: 164, omuz: 144,
  kalca: 760, uyluk: 230, baldir: 210, pantolon: "#3a3a4a", ayakkabi: "#2a1e18",
  ten: "#c4824e", tenKoyu: "#a4683a", gozR: 36, gozX: 60, gozY: -6, agizY: 112, agizOlcek: 0.9, kasRenk: "#1a1210",
  kol: "#d49a2a", kolKoyu: "#b8821e",
  govde: (k) => `
      <path ${CIZGI} d="M-130 212 Q-190 206 -212 286 Q-256 540 -212 780 L212 780 Q256 540 212 286 Q190 206 130 212 Q0 250 -130 212Z" fill="#d49a2a"/>
      <g stroke="#b07a18" stroke-width="7" fill="none" opacity=".9">${[-120, -40, 40, 120].map(x => `<path d="M${x} 250 ${Array.from({ length: 13 }, (_, i) => `Q${x + (i % 2 ? 18 : -18)} ${270 + i * 40} ${x} ${290 + i * 40}`).join(" ")}"/>`).join("")}</g>
      <path d="M-200 300 Q-226 540 -196 776 L-140 776 Q-170 540 -150 300Z" fill="#7a4a08" opacity=".18"/><path d="M140 300 Q170 540 150 776 L206 776 Q232 540 204 300Z" fill="#7a4a08" opacity=".22"/>
      <path ${CIZGI} d="M-76 216 Q0 270 76 216 L66 250 Q0 296 -66 250Z" fill="#c48a1e"/>
      <g stroke="#a87414" stroke-width="4">${Array.from({ length: 9 }, (_, i) => `<line x1="${-56 + i * 14}" y1="${238 + Math.abs(i - 4) * -3}" x2="${-56 + i * 14}" y2="${262 + Math.abs(i - 4) * -3}"/>`).join("")}</g>`,
  sacArka: `<g fill="#1e1410" stroke="#120c08" stroke-width="4">${[[-150, -20], [150, -20], [-160, 30], [160, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="34"/>`).join("")}</g>`,
  sacOn: `<g fill="#241812" stroke="#120c08" stroke-width="4">${[[-120, -110], [-70, -150], [-10, -168], [50, -160], [104, -128], [140, -80], [-146, -60], [-90, -120], [-30, -140], [30, -140], [86, -112], [150, -30], [-152, -10]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${38 + (i % 3) * 6}"/>`).join("")}</g>
      <g fill="none" stroke="#4a3426" stroke-width="5" stroke-linecap="round">${[[-120, -118], [-60, -158], [10, -176], [70, -160], [120, -126], [-20, -140], [50, -134]].map(([x, y]) => `<path d="M${x - 14} ${y} Q${x} ${y - 14} ${x + 14} ${y}"/>`).join("")}</g>`,
  ekstra: HACIM(164) + `<path d="M-128 40 Q-120 176 0 190 Q120 176 128 40 Q110 140 0 152 Q-110 140 -128 40Z" fill="#2a1a10" opacity=".2"/>
      <path ${CIZGI} d="M-86 94 Q-60 68 -20 76 Q0 70 20 76 Q60 68 86 94 Q92 116 74 122 Q60 100 20 100 Q0 104 -20 100 Q-60 100 -74 122 Q-92 116 -86 94Z" fill="#1a1210"/>`,
};
// Cipli abi: yaşlı, gür beyaz saç, kalın siyah yuvarlak gözlük, lacivert ceket, açık mavi gömlek
KARAKTERLER.cipli = {
  x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 148, kafaRy: 160, omuz: 140,
  kalca: 760, uyluk: 230, baldir: 210, pantolon: "#2a3048", ayakkabi: "#1a1a1e",
  ten: "#f0c4a2", tenKoyu: "#d6a27e", gozR: 30, gozX: 58, gozY: -4, agizY: 108, agizOlcek: 0.86, kasRenk: "#d8d8dc",
  kol: "#26325a", kolKoyu: "#1c2648",
  govde: (k) => `
      <path ${CIZGI} d="M-128 212 Q-186 206 -208 286 Q-252 540 -208 780 L208 780 Q252 540 208 286 Q186 206 128 212 Q0 248 -128 212Z" fill="#26325a"/>
      <path ${CIZGI} d="M-60 214 L0 330 L60 214 Q0 240 -60 214Z" fill="#a8c8ec"/>
      <path ${CIZGI} d="M-70 210 L-24 330 L-60 420 L-110 230Z M70 210 L24 330 L60 420 L110 230Z" fill="#1c2648"/>
      <path d="M0 330 L0 780" stroke="#141c38" stroke-width="5"/><g fill="#c8ccd4" stroke="#141c38" stroke-width="3"><circle cx="-24" cy="470" r="9"/><circle cx="-24" cy="580" r="9"/></g>
      <path d="M100 300 Q140 540 120 776 L204 776 Q232 540 204 300Z" fill="#000" opacity=".18"/>
      <path ${INCE} d="M70 360 L140 352 L138 372 L72 380Z" fill="#f4f1ea"/>`,
  sacArka: `<g fill="#f4f4f6" stroke="#9a9aa4" stroke-width="4">${[[-158, -40], [-168, 10], [-156, 60], [158, -40], [168, 10], [156, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="36"/>`).join("")}</g>`,
  sacOn: `<path ${CIZGI} d="M-150 -10 Q-170 -150 -40 -176 Q90 -190 150 -100 Q166 -60 152 -10 Q130 -90 60 -110 Q0 -96 -60 -116 Q-120 -90 -150 -10Z" fill="#f4f4f6" stroke="#9a9aa4"/>
      <g fill="none" stroke="#c8c8d0" stroke-width="5" stroke-linecap="round"><path d="M-90 -140 Q-50 -166 -10 -150"/><path d="M20 -160 Q70 -164 110 -130"/></g>`,
  ekstra: HACIM(160) + `<g fill="none" stroke="#141418" stroke-width="12"><circle cx="-58" cy="-4" r="54"/><circle cx="58" cy="-4" r="54"/><path d="M-6 -10 Q0 -18 6 -10" stroke-width="9"/><path d="M-112 -12 L-148 -22 M112 -12 L148 -22" stroke-width="9"/></g>
      <path d="M-86 -40 Q-70 -50 -50 -46" stroke="#fff" stroke-width="5" fill="none" opacity=".55"/>
      <path ${INCE} d="M-56 90 Q-30 78 0 86 Q30 78 56 90 Q36 100 0 96 Q-36 100 -56 90Z" fill="#d0d0d6"/>
      <path d="M-100 40 Q-80 50 -60 44 M60 44 Q80 50 100 40 M-40 150 Q0 160 40 150" stroke="#c08a64" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`,
};

// --- 034 "Narkoz" stand-up hikâyesi: 15 yaşındaki tombul çocuk, hemşire, doçent, iki asistan ---
// Sişko: anlatıcının 15 yaşındaki hâli. Yuvarlak iri kafa, tombul yanaklar, alna düşen düz kesim siyah saç, açık mavi hasta önlüğü
KARAKTERLER.sisko = {
  allikYok: true,
  x: 540, y: 625, olcek: 1.0, ayakta: { y: 733, olcek: 0.8 }, kafaRx: 168, kafaRy: 160, omuz: 170,
  kalca: 760, uyluk: 230, baldir: 210, pantolon: "#a8c4e0", ayakkabi: "#f4f4f6",
  ten: "#f0c098", tenKoyu: "#d6a078", gozR: 28, gozX: 58, gozY: -10, agizY: 104, agizOlcek: 0.86, kasRenk: "#1a1410",
  kol: "#a8c4e0", kolKoyu: "#8eaccc",
  govde: (k) => `
      <path ${CIZGI} d="M-150 210 Q-226 204 -250 300 Q-300 540 -250 780 L250 780 Q300 540 250 300 Q226 204 150 210 Q0 250 -150 210Z" fill="#a8c4e0"/>
      <path d="M-240 420 Q0 520 240 420" stroke="#8eaccc" stroke-width="6" fill="none"/>
      <g fill="#7a9cc0" opacity=".55">${[[-150, 330], [-40, 300], [80, 340], [180, 300], [-120, 600], [10, 640], [140, 600], [-200, 470], [210, 480]].map(([x, y]) => `<path d="M${x} ${y - 10} L${x + 9} ${y} L${x} ${y + 10} L${x - 9} ${y}Z"/>`).join("")}</g>
      <path ${CIZGI} d="M-80 212 Q0 262 80 212 L70 236 Q0 286 -70 236Z" fill="#8eaccc"/>
      <path d="M-140 560 Q0 640 140 560" stroke="#7a9cc0" stroke-width="5" fill="none" opacity=".7"/>
      <rect x="120" y="300" width="80" height="34" rx="6" fill="#f4f4f6" stroke="#2a1a10" stroke-width="3"/><text x="160" y="324" text-anchor="middle" font-family="Baloo2EB, DejaVu Sans" font-weight="800" font-size="19" fill="#3a6a9a">103</text>`,
  sacArka: ``,
  sacOn: `<path ${CIZGI} d="M-166 10 Q-186 -140 -50 -176 Q90 -196 160 -110 Q186 -60 166 10 Q150 -50 120 -64 L108 -36 L84 -70 L60 -40 L36 -76 L10 -44 L-16 -78 L-40 -44 L-66 -76 L-90 -40 L-116 -66 Q-150 -50 -166 10Z" fill="#1a1612"/>
      <path d="M-90 -150 Q-20 -178 50 -164" stroke="#3a3430" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  ekstra: `<path d="M-70 150 Q0 186 70 150" stroke="#d6a078" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
      <path d="M-86 -50 Q-62 -64 -34 -54 M34 -54 Q62 -64 86 -50" stroke="#1a1410" stroke-width="9" fill="none" stroke-linecap="round"/>`,
};
// Hemşire: topuz saç, yeşil cerrahi forma, boynunda kimlik kartı
KARAKTERLER.hemsire = (() => {
  const o = KARAKTERLER.esi;
  return { ...o, allikYok: true, kol: "#5ab49a", kolKoyu: "#469c84", pantolon: "#4aa088", ayakkabi: "#f4f4f6", ten: "#f2c6a2",
    govde: k => `
      <path ${CIZGI} d="M-118 215 Q-154 210 -174 264 Q-204 520 -206 780 L206 780 Q204 520 174 264 Q154 210 118 215 Q0 245 -118 215Z" fill="#5ab49a"/>
      <path ${CIZGI} d="M-70 214 L0 320 L70 214 Q0 240 -70 214Z" fill="#469c84"/>
      <path ${INCE} d="M60 420 L150 420 L150 500 L60 500Z" fill="#469c84"/><path d="M80 420 L80 390 M100 420 L100 380" stroke="#2a5a9a" stroke-width="6" stroke-linecap="round"/>
      <path d="M-40 240 Q-30 330 -60 380 M40 240 Q30 330 -40 380" stroke="#2a6a9a" stroke-width="4" fill="none"/>
      <rect x="-84" y="378" width="56" height="74" rx="6" fill="#f4f4f6" stroke="#2a1a10" stroke-width="3"/><circle cx="-56" cy="404" r="12" fill="#d6a078"/><path d="M-74 432 L-38 432 M-74 442 L-46 442" stroke="#6a6a72" stroke-width="3"/>`,
    sacArka: `<circle cx="0" cy="-190" r="62" fill="#5a3422" stroke="#2a1a10" stroke-width="6"/><path d="M-40 -200 Q0 -230 40 -200" stroke="#7a4a32" stroke-width="6" fill="none"/>`,
    sacOn: `<path ${CIZGI} d="M-164 20 Q-180 -150 -10 -178 Q160 -180 166 -20 Q168 10 160 30 Q140 -70 40 -110 Q-40 -80 -100 -110 Q-150 -60 -164 20Z" fill="#5a3422"/>
      <path d="M-70 -140 Q20 -168 100 -130" stroke="#7a4a32" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    ekstra: `<path d="M-84 34 Q-60 44 -38 38 M38 38 Q60 44 84 34" stroke="#d09a78" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".6"/>` };
})();
// Doçent: anestezi uzmanı. Tepesi kel, yanlarda beyaz saç, kalın gözlük, beyaz bıyık, beyaz önlük + steteskop
KARAKTERLER.docent = {
  allikYok: true,
  ...KARAKTERLER.veli, ten: "#eab894", tenKoyu: "#d29a74", kasRenk: "#e4e4e8", gozR: 24,
  kol: "#f8f8fa", kolKoyu: "#dcdce2", pantolon: "#3a4058",
  govde: (k) => `
      <path ${CIZGI} d="M-126 212 Q-184 206 -206 286 Q-250 540 -208 780 L208 780 Q250 540 206 286 Q184 206 126 212 Q0 248 -126 212Z" fill="#f8f8fa"/>
      <path ${CIZGI} d="M-60 214 L0 320 L60 214 Q0 240 -60 214Z" fill="#9ac0e4"/>
      <path ${CIZGI} d="M-70 210 L-24 330 L-50 520 L-110 236Z M70 210 L24 330 L50 520 L110 236Z" fill="#ececf0"/>
      <path ${INCE} d="M-160 540 L-80 540 L-82 620 L-158 620Z M160 540 L80 540 L82 620 L158 620Z" fill="#ececf0"/>
      <path d="M-56 240 Q-110 360 -60 460 Q-20 500 20 470" stroke="#3a3a44" stroke-width="7" fill="none"/><path d="M56 240 Q90 330 60 400" stroke="#3a3a44" stroke-width="7" fill="none"/>
      <circle cx="26" cy="468" r="20" fill="#c8ccd4" stroke="#2a1a10" stroke-width="4"/>
      <path ${INCE} d="M110 340 L170 334 L168 354 L112 360Z" fill="#2a5a9a"/><rect x="128" y="300" width="10" height="40" rx="4" fill="#c83a3a"/>
      <text x="-130" y="380" text-anchor="middle" font-family="Baloo2EB, DejaVu Sans" font-weight="800" font-size="20" fill="#2a5a9a">DOÇ. DR.</text>`,
  sacArka: `<path ${CIZGI} d="M-158 -30 Q-182 30 -156 100 Q-132 60 -130 0Z M158 -30 Q182 30 156 100 Q132 60 130 0Z" fill="#ececf0"/>`,
  sacOn: `<path ${CIZGI} d="M-160 -10 Q-170 -70 -138 -100 Q-128 -60 -130 -10Z M160 -10 Q170 -70 138 -100 Q128 -60 130 -10Z" fill="#ececf0"/>
      <path d="M-60 -140 Q0 -160 60 -140" stroke="#fff" stroke-width="10" fill="none" opacity=".35" stroke-linecap="round"/>`,
  ekstra: `<g fill="none" stroke="#2a2a30" stroke-width="9"><rect x="-108" y="-46" width="96" height="76" rx="22"/><rect x="12" y="-46" width="96" height="76" rx="22"/><path d="M-12 -14 Q0 -22 12 -14"/><path d="M-108 -20 L-146 -30 M108 -20 L146 -30"/></g>
      <path ${CIZGI} d="M-100 96 Q-80 66 -40 72 Q-16 64 0 78 Q16 64 40 72 Q80 66 100 96 Q86 116 64 104 Q40 118 18 104 Q0 116 -18 104 Q-40 118 -64 104 Q-86 116 -100 96Z" fill="#f4f4f6"/>
      <path d="M-86 -66 Q-58 -80 -26 -68 M26 -68 Q58 -80 86 -66" stroke="#e4e4e8" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M-112 40 Q-100 62 -112 84 M112 40 Q100 62 112 84 M-30 -110 Q0 -118 30 -110" stroke="#c48a5c" stroke-width="4" fill="none" opacity=".5"/>`,
};
// Asistanlar: yeşil forma, cerrahi bone. Erkek (bıyıklı) ve kadın (atkuyruğu)
KARAKTERLER.asistan1 = {
  allikYok: true,
  ...KARAKTERLER.delikanli, ten: "#d8a074", tenKoyu: "#bc845a", kol: "#5ab49a", kolKoyu: "#469c84", pantolon: "#4aa088", ayakkabi: "#f4f4f6",
  govde: (k) => KARAKTERLER.hemsire.govde(k).replace(/<rect x="-84" y="378"[^]*$/, ""),
  sacOn: `<path ${CIZGI} d="M-156 -6 Q-170 -150 -10 -180 Q150 -184 160 -6 Q120 -40 0 -44 Q-120 -40 -156 -6Z" fill="#5ab49a"/>
      <g fill="#469c84" opacity=".7">${[-110, -60, -10, 40, 90].map(x => `<circle cx="${x}" cy="-110" r="7"/>`).join("")}</g>
      <path d="M-156 -6 Q0 -60 160 -6" stroke="#2a1a10" stroke-width="6" fill="none"/>`,
  ekstra: `<path ${CIZGI} d="M-80 84 Q-50 66 0 78 Q50 66 80 84 Q60 100 0 94 Q-60 100 -80 84Z" fill="#1e1612"/>
      <path d="M-88 -54 Q-60 -68 -28 -58 M28 -58 Q60 -68 88 -54" stroke="#1e1612" stroke-width="10" fill="none" stroke-linecap="round"/>`,
};
KARAKTERLER.asistan2 = (() => {
  const o = KARAKTERLER.hemsire;
  return { ...o, ten: "#f4cca8", kol: "#5ab49a", kolKoyu: "#469c84",
    govde: k => o.govde(k).replace(/<rect x="-84" y="378"[^]*$/, ""),
    sacArka: `<path ${CIZGI} d="M120 -60 Q230 -20 210 120 Q200 200 150 230 Q190 120 130 0Z" fill="#2a1a14"/>`,
    sacOn: `<path ${CIZGI} d="M-162 10 Q-178 -150 -10 -180 Q160 -182 166 0 Q120 -36 0 -40 Q-120 -36 -162 10Z" fill="#7ab4e0"/>
      <g fill="#5a9acc" opacity=".7">${[-110, -60, -10, 40, 90].map(x => `<circle cx="${x}" cy="-110" r="7"/>`).join("")}</g>
      <path d="M-162 10 Q0 -50 166 0" stroke="#2a1a10" stroke-width="6" fill="none"/>
      <path ${INCE} d="M-150 10 Q-140 -30 -100 -36 Q-130 0 -136 30Z" fill="#2a1a14"/>` };
})();

// --- 035 "Gel abla gel" (park hikâyesi): kaliteli, gölgeli iki tip (hacim: true) ---
// Abla: kabarık bordo-kızıl perma saç, kırmızı kedi gözü gözlük, altın halka küpe, mürdüm bluz (krem puantiye), inci kolye
KARAKTERLER.abla = (() => {
  const o = KARAKTERLER.esi;
  const kivir = (pts, r, c, k2) => pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${r + (i % 3) * 5}" fill="${c}"/>`).join("") +
    pts.map(([x, y]) => `<path d="M${x - r * 0.5} ${y + 4} Q${x} ${y - r * 0.6} ${x + r * 0.5} ${y + 4}" stroke="${k2}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("");
  return { ...o, hacim: true, allikYok: false, ten: "#f2c4a0", tenKoyu: "#d89c78", kol: "#b03a6a", kolKoyu: "#8a2a52", pantolon: "#4a3a52", ayakkabi: "#6a2a3a",
    gozR: 26, gozY: -2, agizY: 104, kasRenk: "#6a2a1a",
    govde: k => `
      <path ${CIZGI} d="M-120 215 Q-158 210 -178 264 Q-208 520 -210 780 L210 780 Q208 520 178 264 Q158 210 120 215 Q0 245 -120 215Z" fill="#b03a6a"/>
      <path d="M100 260 Q150 520 140 776 L206 776 Q206 520 176 268Z" fill="#7a2048" opacity=".45"/>
      <g fill="#f4e4cc">${[[-150, 320], [-90, 380], [-30, 330], [40, 390], [110, 340], [-140, 470], [-60, 520], [20, 470], [100, 520], [160, 460], [-120, 620], [-40, 660], [50, 610], [130, 650], [-150, 740], [80, 740]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join("")}</g>
      <path ${CIZGI} d="M-74 214 L-10 300 L-40 214Z M74 214 L10 300 L40 214Z" fill="#f4e4cc"/>
      <g fill="#fbf6ee" stroke="#b8a890" stroke-width="2">${Array.from({ length: 11 }, (_, i) => { const a = (i / 10) * Math.PI; return `<circle cx="${(-62 * Math.cos(a)).toFixed(1)}" cy="${(222 + 44 * Math.sin(a)).toFixed(1)}" r="9"/>`; }).join("")}</g>`,
    sacArka: `<g stroke="#3a1a10" stroke-width="5">${kivir([[-190, -40], [-200, 30], [-186, 100], [-150, 150], [190, -40], [200, 30], [186, 100], [150, 150], [-160, -120], [160, -120]], 46, "#7a2a1a", "#a8452a")}</g>`,
    sacOn: `<g stroke="#3a1a10" stroke-width="5">${kivir([[-150, -110], [-100, -160], [-40, -186], [24, -190], [86, -170], [140, -124], [-170, -50], [170, -50], [-70, -130], [0, -150], [64, -134]], 44, "#8a3220", "#b8542e")}</g>
      <path d="M-120 -170 Q-40 -220 60 -200" stroke="#d8784a" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>`,
    ekstra: `<g fill="none" stroke="#c8303a" stroke-width="10" stroke-linejoin="round"><path d="M-112 -40 Q-60 -54 -14 -34 Q-10 20 -58 30 Q-104 28 -112 -10Z"/><path d="M112 -40 Q60 -54 14 -34 Q10 20 58 30 Q104 28 112 -10Z"/><path d="M-14 -24 Q0 -32 14 -24"/></g>
      <path d="M-118 -46 L-132 -58 M118 -46 L132 -58" stroke="#c8303a" stroke-width="9" stroke-linecap="round"/>
      <g fill="#fff" opacity=".4"><path d="M-96 -32 L-70 -36 L-92 10Z"/><path d="M34 -34 L58 -36 L40 8Z"/></g>
      <g fill="none" stroke="#e0b440" stroke-width="7"><circle cx="-160" cy="96" r="20"/><circle cx="160" cy="96" r="20"/></g>
      <path d="M-84 36 Q-60 46 -38 40 M38 40 Q60 46 84 36" stroke="#c88a68" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".6"/>` };
})();
// Gel Amca: gri yünlü kasket, kalın kır düşmüş bıyık, iri kırmızımsı burun, beyaz gömlek, haki-yeşil baklava desenli yelek
KARAKTERLER.gelamca = {
  ...KARAKTERLER.veli, hacim: true, allikYok: true,
  ten: "#dca070", tenKoyu: "#b87c50", kasRenk: "#3a2a20", gozR: 27, gozX: 58, gozY: -6, agizY: 128, agizOlcek: 0.84,
  kol: "#f6f2e8", kolKoyu: "#d8d0c0", pantolon: "#5e5248", ayakkabi: "#4a2e1e",
  burun: `<ellipse stroke="#3a2416" stroke-width="6" cx="4" cy="54" rx="40" ry="34" fill="#d07a58"/><ellipse cx="-10" cy="42" rx="12" ry="8" fill="#fff" opacity=".45"/><path d="M-18 76 Q4 88 26 76" stroke="#9a4a30" stroke-width="4" fill="none" opacity=".6"/>`,
  govde: (k) => `
      <path ${CIZGI} d="M-126 212 Q-184 206 -206 286 Q-250 540 -208 780 L208 780 Q250 540 206 286 Q184 206 126 212 Q0 248 -126 212Z" fill="#f6f2e8"/>
      <path ${CIZGI} d="M-150 250 Q-182 520 -176 780 L176 780 Q182 520 150 250 Q110 236 70 300 L0 440 L-70 300 Q-110 236 -150 250Z" fill="#5a6a42"/>
      <clipPath id="gaYelek"><path d="M-150 250 Q-182 520 -176 780 L176 780 Q182 520 150 250 Q110 236 70 300 L0 440 L-70 300 Q-110 236 -150 250Z"/></clipPath>
      <g clip-path="url(#gaYelek)">${Array.from({ length: 5 }, (_, r) => Array.from({ length: 7 }, (_, c) => { const x = -180 + c * 60 + (r % 2) * 30, y = 330 + r * 80;
        return `<path d="M${x} ${y - 34} L${x + 22} ${y} L${x} ${y + 34} L${x - 22} ${y}Z" fill="${(r + c) % 2 ? "#d8a840" : "#efe2c4"}" opacity=".9"/>`; }).join("")).join("")}
        <path d="M90 250 Q150 520 140 780 L200 780 Q200 520 160 250Z" fill="#000" opacity=".22"/></g>
      <path d="M-70 300 L0 440 L70 300" stroke="#d8a840" stroke-width="6" fill="none"/>
      <path ${CIZGI} d="M-60 210 L-18 300 L0 250 L18 300 L60 210 Q0 236 -60 210Z" fill="#ffffff"/>
      <g fill="#e8e0d0" stroke="#3a2416" stroke-width="3">${[470, 560, 650, 740].map(y => `<circle cx="0" cy="${y}" r="9"/>`).join("")}</g>`,
  sacArka: `<path ${CIZGI} d="M-156 -20 Q-178 40 -152 100 Q-132 60 -130 4Z M156 -20 Q178 40 152 100 Q132 60 130 4Z" fill="#a8a29a"/>`,
  sacOn: `<path ${CIZGI} d="M-176 -30 Q-190 -150 -30 -186 Q140 -200 184 -80 Q194 -40 170 -30 Q40 -90 -176 -30Z" fill="#7c7e86"/>
      <g stroke="#5e6068" stroke-width="4" opacity=".8">${Array.from({ length: 9 }, (_, i) => `<path d="M${-140 + i * 36} -150 l14 18 l-14 18 l14 18 l-14 18" fill="none"/>`).join("")}</g>
      <path ${CIZGI} d="M-176 -30 Q0 -84 170 -30 Q210 -20 236 0 Q176 -8 150 -10 Q0 -40 -176 -16Z" fill="#62646c"/>
      <circle cx="-20" cy="-178" r="10" fill="#62646c" stroke="#3a2416" stroke-width="4"/>
      <path d="M-120 -150 Q-40 -186 60 -170" stroke="#9a9ca4" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>`,
  ekstra: `<path ${CIZGI} d="M-118 112 Q-110 76 -60 82 Q-24 70 4 90 Q32 70 68 82 Q118 76 126 112 Q132 144 108 150 Q96 122 66 120 Q30 128 4 112 Q-22 128 -58 120 Q-88 122 -100 150 Q-124 144 -118 112Z" fill="#3a2a20"/>
      <path d="M-80 96 Q-40 92 -10 104 M18 104 Q50 92 90 96" stroke="#8a7a6a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M-96 -58 Q-64 -84 -26 -62 M26 -62 Q64 -84 96 -58" stroke="#3a2a20" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M-112 30 Q-100 54 -112 78 M112 30 Q100 54 112 78" stroke="#9a5a36" stroke-width="4" fill="none" opacity=".5"/>`,
};

// --- 037 "Yeni yıl bizi kutlasın" (kıraathane önü sokak röportajı): kaliteli, gölgeli iki yeni tip ---
// Dede: kahverengi balıksırtı kasket, gür beyaz bıyık ve kaşlar, yanlarda beyaz saç, krem atkı,
// yeşil yün palto (yakalı), altında bordo-hardal baklava desenli yelek, elinde ince belli çay bardağı
KARAKTERLER.dede = {
  ...KARAKTERLER.gelamca, hacim: true, allikYok: true,
  ten: "#eab892", tenKoyu: "#cc9270", kasRenk: "#f4f0ea", gozR: 25, gozX: 56, gozY: -4, agizY: 132, agizOlcek: 0.82,
  kol: "#4e7a4a", kolKoyu: "#3c6238", pantolon: "#3e3a40", ayakkabi: "#3a2418",
  burun: `<ellipse stroke="#3a2416" stroke-width="6" cx="2" cy="56" rx="38" ry="32" fill="#e09a7a"/><ellipse cx="-12" cy="44" rx="12" ry="8" fill="#fff" opacity=".45"/>`,
  govde: (k) => `
      <path ${CIZGI} d="M-130 212 Q-190 206 -212 290 Q-254 540 -214 780 L214 780 Q254 540 212 290 Q190 206 130 212 Q0 248 -130 212Z" fill="#4e7a4a"/>
      <path d="M100 250 Q170 520 150 780 L210 780 Q246 520 200 280Z" fill="#2e4e2c" opacity=".45"/>
      <clipPath id="dedeYelek"><path d="M-96 240 L96 240 L110 780 L-110 780Z"/></clipPath>
      <path ${CIZGI} d="M-96 240 L96 240 L110 780 L-110 780Z" fill="#8a2a2a"/>
      <g clip-path="url(#dedeYelek)">${Array.from({ length: 7 }, (_, r) => Array.from({ length: 5 }, (_, c) => { const x = -120 + c * 60 + (r % 2) * 30, y = 280 + r * 76;
        return `<path d="M${x} ${y - 32} L${x + 22} ${y} L${x} ${y + 32} L${x - 22} ${y}Z" fill="${(r + c) % 2 ? "#d8a840" : "#6a1a1e"}" opacity=".9"/>`; }).join("")).join("")}</g>
      <path ${CIZGI} d="M-96 240 L-60 780 L-214 780 Q-254 540 -212 290 Q-190 206 -130 212Z" fill="#4e7a4a"/>
      <path ${CIZGI} d="M96 240 L60 780 L214 780 Q254 540 212 290 Q190 206 130 212Z" fill="#4e7a4a"/>
      <path ${CIZGI} d="M-130 212 L-70 420 L-150 330Z M130 212 L70 420 L150 330Z" fill="#5e8c58"/>
      <path d="M160 300 Q200 520 180 776" stroke="#2e4e2c" stroke-width="30" opacity=".35" fill="none"/>
      <g fill="#c8b890" stroke="#3a2416" stroke-width="3">${[500, 620, 740].map(y => `<circle cx="-78" cy="${y}" r="11"/>`).join("")}</g>
      <rect ${CIZGI} x="120" y="520" width="70" height="60" rx="8" fill="#426c3e"/>
      <!-- atkı -->
      <path ${CIZGI} d="M-110 200 Q0 250 110 200 L118 246 Q0 300 -118 246Z" fill="#efe4c8"/>
      <path ${CIZGI} d="M-60 240 L-86 470 L-30 474 L-20 256Z" fill="#efe4c8"/>
      <g stroke="#c8b890" stroke-width="4">${[300, 340, 380, 420].map(y => `<line x1="${-80 + (y - 240) * -0.02}" y1="${y}" x2="${-26}" y2="${y + 4}"/>`).join("")}</g>
      <g stroke="#c8b890" stroke-width="5">${[-80, -70, -60, -50, -40].map(x => `<line x1="${x}" y1="474" x2="${x - 2}" y2="500"/>`).join("")}</g>`,
  sacArka: `<g>${[[-150, 0], [-158, 50], [-146, 96], [150, 0], [158, 50], [146, 96]].map(([x, y]) => `<ellipse stroke="#3a2416" stroke-width="5" cx="${x}" cy="${y}" rx="26" ry="34" fill="#f2efea"/>`).join("")}</g>`,
  sacOn: `<path ${CIZGI} d="M-180 -26 Q-196 -150 -30 -190 Q146 -204 190 -84 Q200 -40 176 -28 Q40 -92 -180 -26Z" fill="#7a5638"/>
      <g stroke="#5a3c24" stroke-width="4" opacity=".85">${Array.from({ length: 10 }, (_, i) => `<path d="M${-150 + i * 34} -160 l12 16 l-12 16 l12 16 l-12 16 l12 16" fill="none"/>`).join("")}</g>
      <path ${CIZGI} d="M-180 -26 Q0 -86 176 -28 Q214 -18 242 4 Q180 -4 152 -6 Q0 -38 -180 -12Z" fill="#5e4028"/>
      <circle cx="-20" cy="-182" r="11" fill="#5e4028" stroke="#3a2416" stroke-width="4"/>
      <path d="M-120 -152 Q-40 -190 60 -174" stroke="#a8825e" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>`,
  ekstra: `<path ${CIZGI} d="M-138 118 Q-132 74 -70 80 Q-30 64 4 88 Q36 64 76 80 Q138 74 146 118 Q152 158 122 162 Q108 128 70 124 Q32 132 4 114 Q-24 132 -62 124 Q-98 128 -114 162 Q-144 158 -138 118Z" fill="#f4f0ea"/>
      <path d="M-100 100 Q-56 92 -16 106 M22 106 Q62 92 106 100" stroke="#c8c0b4" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path ${INCE} d="M-104 -62 Q-86 -92 -56 -84 Q-36 -96 -18 -74 Q-50 -76 -104 -56Z M104 -62 Q86 -92 56 -84 Q36 -96 18 -74 Q50 -76 104 -56Z" fill="#f4f0ea"/>
      <path d="M-112 20 Q-98 40 -108 64 M112 20 Q98 40 108 64 M-70 -118 Q0 -130 70 -118" stroke="#b07a58" stroke-width="4" fill="none" opacity=".5"/>`,
};
// Muhabir: hardal-sarı ponponlu bere, kısa koyu kâkül + küt saç, kırmızı atkı, petrol yeşili düğmeli kaban, elinde mikrofon
KARAKTERLER.muhabir = {
  ...KARAKTERLER.esi, hacim: true, allikYok: true,
  ten: "#f4cfae", tenKoyu: "#dcaa88", kasRenk: "#2a1a14", gozR: 27, kol: "#2f8a8a", kolKoyu: "#246e6e", pantolon: "#2e3450", ayakkabi: "#6a3a22",
  burun: `<path stroke="#3a2416" stroke-width="5" stroke-linecap="round" fill="none" d="M4 30 Q-14 62 -2 74 Q10 78 18 72"/>`,
  govde: (k) => `
      <path ${CIZGI} d="M-122 215 Q-160 210 -180 266 Q-212 520 -214 780 L214 780 Q212 520 180 266 Q160 210 122 215 Q0 245 -122 215Z" fill="#2f8a8a"/>
      <path d="M110 260 Q160 520 150 776 L210 776 Q210 520 180 270Z" fill="#1e6464" opacity=".5"/>
      <line x1="0" y1="250" x2="0" y2="780" stroke="#3a2416" stroke-width="5"/>
      ${[330, 440, 550, 660].map(y => `<g><rect x="-44" y="${y - 7}" width="30" height="14" rx="7" fill="#efe0b8" stroke="#3a2416" stroke-width="3"/><line x1="-14" y1="${y}" x2="14" y2="${y}" stroke="#3a2416" stroke-width="4"/><circle cx="20" cy="${y}" r="6" fill="#efe0b8" stroke="#3a2416" stroke-width="3"/></g>`).join("")}
      <rect ${CIZGI} x="-170" y="520" width="80" height="70" rx="10" fill="#287878"/><rect ${CIZGI} x="90" y="520" width="80" height="70" rx="10" fill="#287878"/>
      <!-- kırmızı atkı -->
      <path ${CIZGI} d="M-116 196 Q0 256 116 196 L126 250 Q0 308 -126 250Z" fill="#d8383a"/>
      <path ${CIZGI} d="M40 250 L66 520 L120 510 L88 240Z" fill="#d8383a"/>
      <g stroke="#a82428" stroke-width="5">${[300, 360, 420, 480].map(y => `<line x1="${50 + (y - 250) * 0.1}" y1="${y}" x2="${100 + (y - 250) * 0.1}" y2="${y - 4}"/>`).join("")}</g>
      <g stroke="#d8383a" stroke-width="6">${[70, 82, 94, 106].map(x => `<line x1="${x}" y1="516" x2="${x + 2}" y2="546"/>`).join("")}</g>`,
  sacArka: `<path ${CIZGI} d="M-170 -40 Q-200 80 -176 170 L-110 176 Q-120 60 -150 -20Z M170 -40 Q200 80 176 170 L110 176 Q120 60 150 -20Z" fill="#2a1a14"/>`,
  sacOn: `<path ${CIZGI} d="M-156 -60 Q-120 -40 -60 -56 Q0 -34 60 -56 Q120 -40 156 -60 Q150 -120 0 -130 Q-150 -120 -156 -60Z" fill="#2a1a14"/>
      <path d="M-90 -64 Q-60 -50 -30 -60 M20 -60 Q60 -48 100 -62" stroke="#4a3024" stroke-width="5" fill="none"/>
      <path ${CIZGI} d="M-178 -40 Q-190 -190 0 -206 Q190 -190 178 -40 Q0 -90 -178 -40Z" fill="#e8b42a"/>
      <g stroke="#c8941a" stroke-width="6" opacity=".8">${Array.from({ length: 11 }, (_, i) => `<line x1="${-150 + i * 30}" y1="-170" x2="${-150 + i * 30}" y2="-66"/>`).join("")}</g>
      <path ${CIZGI} d="M-184 -36 Q0 -96 184 -36 L184 0 Q0 -56 -184 0Z" fill="#d8a020"/>
      <circle ${CIZGI} cx="0" cy="-222" r="42" fill="#f2c744"/><path d="M-20 -236 Q-4 -250 14 -240" stroke="#fff" stroke-width="6" fill="none" opacity=".5"/>
      <path d="M-120 -160 Q-40 -196 50 -186" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".4"/>`,
  ekstra: `<path d="M-70 24 Q-66 34 -58 38 M70 24 Q66 34 58 38" stroke="#c89a78" stroke-width="3" fill="none" opacity=".5"/>`,
};
