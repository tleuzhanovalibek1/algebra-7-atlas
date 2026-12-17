/* ==========================================================================
   Algebra 7 Atlas — Vector Icons & Chapter Hero Illustrations
   ========================================================================== */
(function (global) {
  'use strict';

  const PATHS = {
    home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    book: 'M12 6C9 3 5 3 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 2Zm0 0v14',
    lab: 'M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15q3-2 6 0t4 0',
    game: 'M8 6q-4-1-5 5L2 17q1 5 6-1h8q5 6 6 1l-1-6q-1-6-5-5ZM6 11h4M8 9v4m7-1h.1m2.9-2h.1',
    exam: 'M9 5H5v16h14V5h-4M9 3h6v4H9ZM9 14l2 2 4-5',
    award: 'M7 3h10v6A5 5 0 0 1 7 9ZM12 14v6m-4 1h8M7 5H3q0 7 5 6m9-6h4q0 7-5 6',
    glossary: 'M4 5h16M4 12h10M4 19h14M17 11l3 8m-6 0 3-8m-2.2 5.5h4.4',
    search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
    zap: 'M13 2 4 14h7l-1 8 10-13h-7z',
    flame: 'M12 3c2 3.5 6 5.5 6 10.5a6 6 0 1 1-12 0c0-2.5 1.3-4.7 3-6.5.2 2 1.2 3 2.3 3.2C10.8 7.6 11.2 5.2 12 3z',
    star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z',
    play: 'M6 4l14 8-14 8z',
    check: 'M4 12l5 5L20 6',
    close: 'M6 6l12 12M18 6 6 18',
    hint: 'M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4ZM10 21h4',
    sound: 'M3 9h4l5-4v14l-5-4H3Zm13-1q4 4 0 8m3-11q6 7 0 14',
    mute: 'M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5',
    sun: 'M12 4V2m0 20v-2m8-8h2M2 12h2m13.7-5.7 1.4-1.4M4.9 19.1l1.4-1.4m11.4 0 1.4 1.4M4.9 4.9l1.4 1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
    print: 'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z',
    reset: 'M4 11a8 8 0 1 1 2 6M4 4v7h7',
    back: 'M15 6l-6 6 6 6',
    next: 'M9 6l6 6-6 6',
    mark: 'M6 3h12q1 0 1 2v16l-7-5-7 5V5q0-2 1-2z',
    powers: 'M4 17l6-10 6 10M6.5 13h7M17 5h3v3m-3 2h4',
    poly: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    func: 'M3 19h18M5 21V3M5 17q4-14 8-6t6-7',
    stat: 'M3 20h18M6 16V10m6 6V5m6 11v-7',
    sigma: 'M19 6V4H5l8 8-8 8h14v-2',
    frac: 'M4 20 20 4M8.5 7.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM19.5 16.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
    clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
    download: 'M12 3v12m-5-5 5 5 5-5M4 19h16',
    upload: 'M12 15V3m-5 5 5-5 5 5M4 19h16',
    target: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-4 0a5 5 0 1 1-10 0 5 5 0 1 1 10 0Zm-5 0h.1',
    shield: 'M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6l8-3z'
  };

  function icon(name, size, filled) {
    const s = size || 19;
    const d = PATHS[name] || PATHS.book;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  }

  function stars(count, max) {
    const m = max || 3;
    let html = `<span class="stars" aria-label="${count} / ${m} жұлдыз">`;
    for (let i = 0; i < m; i++) {
      html += `<span class="${i < count ? 'lit' : ''}">${icon('star', 16, true)}</span>`;
    }
    return html + '</span>';
  }

  function heroIllustration() {
    return `<svg viewBox="0 0 420 270" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="hg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#8b74ff" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#35d0ba" stop-opacity="0.88"/>
        </linearGradient>
        <linearGradient id="hg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffd56b"/>
          <stop offset="100%" stop-color="#ff8c42"/>
        </linearGradient>
        <linearGradient id="hcard" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0.06"/>
        </linearGradient>
      </defs>
      <!-- Coordinate grid panel -->
      <rect x="28" y="24" width="236" height="172" rx="20" fill="url(#hcard)" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
      <g stroke="rgba(255,255,255,0.13)" stroke-width="1">
        <path d="M58 44v132M88 44v132M118 44v132M148 44v132M178 44v132M208 44v132M238 44v132"/>
        <path d="M44 64h204M44 94h204M44 124h204M44 154h204"/>
      </g>
      <g stroke="rgba(255,255,255,0.55)" stroke-width="1.6">
        <path d="M44 154h206M148 178V40"/>
      </g>
      <!-- Parabola y = ax^2 -->
      <path d="M84 52 Q148 254 212 52" fill="none" stroke="#53f0db" stroke-width="3.6" stroke-linecap="round"/>
      <!-- Line y = kx + b -->
      <path d="M56 168 L236 62" fill="none" stroke="#ffd25b" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 5"/>
      <circle cx="148" cy="154" r="5" fill="#fff" stroke="#53f0db" stroke-width="2.5"/>
      <circle cx="195" cy="86" r="5.5" fill="#ffd25b" stroke="#25186b" stroke-width="2"/>
      <!-- Floating formula badges -->
      <g transform="translate(174 146)">
        <rect width="234" height="104" rx="18" fill="#1b1554" fill-opacity="0.9" stroke="rgba(167,156,255,0.55)" stroke-width="1.5"/>
        <text x="16" y="34" fill="#9bf8eb" font-family="AlgebraMath, Georgia, serif" font-size="17">(a + b)² = a² + 2ab + b²</text>
        <text x="16" y="63" fill="#ffd56b" font-family="AlgebraMath, Georgia, serif" font-size="17">aᵐ · aⁿ = aᵐ⁺ⁿ</text>
        <text x="16" y="90" fill="#d5ceff" font-family="AlgebraMath, Georgia, serif" font-size="16">y = kx + b  |  y = k/x</text>
      </g>
      <!-- Floating trophy/star orb -->
      <circle cx="348" cy="64" r="34" fill="url(#hg2)" opacity="0.96"/>
      <path d="M348 44l5.2 10.6 11.7 1.7-8.5 8.2 2 11.6L348 70.6l-10.4 5.5 2-11.6-8.5-8.2 11.7-1.7z" fill="#291a59"/>
      <circle cx="62" cy="222" r="18" fill="url(#hg1)" opacity="0.88"/>
      <text x="53" y="229" fill="#fff" font-family="AlgebraMath, Georgia, serif" font-size="19" font-weight="700">xⁿ</text>
      <circle cx="122" cy="232" r="10" fill="#ffd56b" opacity="0.8"/>
    </svg>`;
  }

  global.Icons = {
    icon,
    stars,
    heroIllustration
  };
})(window);
