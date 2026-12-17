/* ==========================================================================
   Lab 5 (v2.0): ҚКФ Анимацияланған Геометриялық Дәлелдер & 3D Изометриялық Куб
   (a+b)², (a-b)², Animated a²-b² Cut-and-Slide, and 3D (a+b)³ Cube Decomposition
   ========================================================================== */
(function (global) {
  'use strict';
  global.Labs = global.Labs || {};

  let st = {
    mode: 'diffSq', // sumSq | minusSq | diffSq | cube
    a: 5,
    b: 2,
    explode: 0,     // 0..100
    anim: 0,        // 0..100 for a²-b² cut-and-slide
    playing: false
  };

  let animTimer = null;

  function stopAnim() {
    if (animTimer) {
      clearInterval(animTimer);
      animTimer = null;
    }
    st.playing = false;
  }

  function registerCleanup() {
    const prev = global.Labs.cleanup;
    global.Labs.cleanup = function () {
      stopAnim();
      if (prev && prev !== global.Labs.cleanup) prev();
    };
  }
  registerCleanup();

  function buildSumSqSVG(a, b, explodePct) {
    const gap = (explodePct / 100) * 26;
    const total = a + b;
    const S = 250;
    const pa = (a / total) * S;
    const pb = (b / total) * S;
    const ox = 56, oy = 36;
    return `
      <svg viewBox="0 0 380 340" class="chart-svg" role="img" aria-label="(a+b)² геометриялық дәлелі">
        <g transform="translate(${ox} ${oy})">
          <rect x="0" y="0" width="${pa.toFixed(1)}" height="${pa.toFixed(1)}" rx="9" fill="#5b46e8" opacity="0.9" stroke="#fff" stroke-width="2"/>
          <text x="${(pa / 2).toFixed(1)}" y="${(pa / 2 + 6).toFixed(1)}" fill="#fff" font-size="17" font-weight="800" text-anchor="middle">a² = ${a * a}</text>

          <rect x="${(pa + gap).toFixed(1)}" y="0" width="${pb.toFixed(1)}" height="${pa.toFixed(1)}" rx="9" fill="#0c9488" opacity="0.9" stroke="#fff" stroke-width="2"/>
          <text x="${(pa + gap + pb / 2).toFixed(1)}" y="${(pa / 2 + 5).toFixed(1)}" fill="#fff" font-size="${pb < 58 ? 12 : 15}" font-weight="800" text-anchor="middle">ab=${a * b}</text>

          <rect x="0" y="${(pa + gap).toFixed(1)}" width="${pa.toFixed(1)}" height="${pb.toFixed(1)}" rx="9" fill="#0c9488" opacity="0.9" stroke="#fff" stroke-width="2"/>
          <text x="${(pa / 2).toFixed(1)}" y="${(pa + gap + pb / 2 + 5).toFixed(1)}" fill="#fff" font-size="15" font-weight="800" text-anchor="middle">ab = ${a * b}</text>

          <rect x="${(pa + gap).toFixed(1)}" y="${(pa + gap).toFixed(1)}" width="${pb.toFixed(1)}" height="${pb.toFixed(1)}" rx="9" fill="#de5c2c" opacity="0.92" stroke="#fff" stroke-width="2"/>
          <text x="${(pa + gap + pb / 2).toFixed(1)}" y="${(pa + gap + pb / 2 + 5).toFixed(1)}" fill="#fff" font-size="${pb < 58 ? 11 : 14}" font-weight="800" text-anchor="middle">b²=${b * b}</text>

          <text x="${(pa / 2).toFixed(1)}" y="-10" fill="var(--ch1)" font-size="14" font-weight="800" text-anchor="middle">a = ${a}</text>
          <text x="${(pa + gap + pb / 2).toFixed(1)}" y="-10" fill="var(--ch6)" font-size="14" font-weight="800" text-anchor="middle">b = ${b}</text>
          <text x="-12" y="${(pa / 2 + 5).toFixed(1)}" fill="var(--ch1)" font-size="14" font-weight="800" text-anchor="end">a</text>
          <text x="-12" y="${(pa + gap + pb / 2 + 5).toFixed(1)}" fill="var(--ch6)" font-size="14" font-weight="800" text-anchor="end">b</text>
        </g>
      </svg>
    `;
  }

  function buildMinusSqSVG(a, b, explodePct) {
    const big = Math.max(a, b + 1);
    const small = Math.min(b, big - 1);
    const diff = big - small;
    const gap = (explodePct / 100) * 26;
    const S = 248;
    const pDf = (diff / big) * S;
    const pSm = (small / big) * S;
    const ox = 56, oy = 36;
    return `
      <svg viewBox="0 0 385 340" class="chart-svg" role="img" aria-label="(a-b)² геометриялық дәлелі">
        <g transform="translate(${ox} ${oy})">
          <!-- Main (a-b)² target square -->
          <rect x="0" y="0" width="${pDf.toFixed(1)}" height="${pDf.toFixed(1)}" rx="9" fill="#9e3ec9" opacity="0.9" stroke="#fff" stroke-width="2"/>
          <text x="${(pDf / 2).toFixed(1)}" y="${(pDf / 2 - 2).toFixed(1)}" fill="#fff" font-size="16" font-weight="800" text-anchor="middle">(a−b)²</text>
          <text x="${(pDf / 2).toFixed(1)}" y="${(pDf / 2 + 17).toFixed(1)}" fill="rgba(255,255,255,0.9)" font-size="13" font-weight="700" text-anchor="middle">= ${diff * diff}</text>

          <!-- Subtracted right strip b*(a-b) -->
          <rect x="${(pDf + gap).toFixed(1)}" y="0" width="${pSm.toFixed(1)}" height="${pDf.toFixed(1)}" rx="8" fill="#d94c3d" opacity="0.65" stroke="#d94c3d" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="${(pDf + gap + pSm / 2).toFixed(1)}" y="${(pDf / 2 + 5).toFixed(1)}" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">−b(a−b)</text>

          <!-- Subtracted bottom strip (a-b)*b -->
          <rect x="0" y="${(pDf + gap).toFixed(1)}" width="${pDf.toFixed(1)}" height="${pSm.toFixed(1)}" rx="8" fill="#d94c3d" opacity="0.65" stroke="#d94c3d" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="${(pDf / 2).toFixed(1)}" y="${(pDf + gap + pSm / 2 + 5).toFixed(1)}" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">−b(a−b)</text>

          <!-- Double-subtracted corner +b² added back! -->
          <rect x="${(pDf + gap * 1.4).toFixed(1)}" y="${(pDf + gap * 1.4).toFixed(1)}" width="${pSm.toFixed(1)}" height="${pSm.toFixed(1)}" rx="8" fill="#ffb82e" opacity="0.95" stroke="#b86d06" stroke-width="2.5"/>
          <text x="${(pDf + gap * 1.4 + pSm / 2).toFixed(1)}" y="${(pDf + gap * 1.4 + pSm / 2 + 5).toFixed(1)}" fill="#291d42" font-size="13" font-weight="800" text-anchor="middle">+b²=${small * small}</text>

          <text x="${(pDf / 2).toFixed(1)}" y="-10" fill="var(--ch5)" font-size="13" font-weight="800" text-anchor="middle">a−b = ${diff}</text>
          <text x="${(pDf + gap + pSm / 2).toFixed(1)}" y="-10" fill="var(--warn)" font-size="13" font-weight="800" text-anchor="middle">b = ${small}</text>
          <text x="-10" y="${(pDf / 2 + 5).toFixed(1)}" fill="var(--ch5)" font-size="13" font-weight="800" text-anchor="end">a−b</text>
          <text x="-10" y="${(pDf + gap + pSm / 2 + 5).toFixed(1)}" fill="var(--warn)" font-size="13" font-weight="800" text-anchor="end">b</text>
        </g>
        <text x="192" y="328" fill="var(--muted)" font-size="11" text-anchor="middle">Екі «−ab» жолағы бұрышты 2 рет азайтады, сондықтан +b² қайта қосылады!</text>
      </svg>
    `;
  }

  function buildDiffSqAnimatedSVG(a, b, animPct) {
    const big = Math.max(a, b + 1);
    const small = Math.min(b, big - 1);
    const diff = big - small;
    const sum = big + small;

    const pBig = 190;
    const pSm = (small / big) * pBig;
    const pDf = pBig - pSm;

    // Phase 1 (0..25%): corner b² drops out; Phase 2 (25..100%): bottom strip rotates -90° & slides to right!
    const tDrop = Math.min(1, animPct / 25);
    const u = Math.max(0, (animPct - 25) / 75);
    const ease = u * u * (3 - 2 * u); // smoothstep

    const tx = ease * pBig;
    const ty = pDf;
    const ang = -90 * ease;

    const ox = 66, oy = 48;
    const finalW = pBig + pSm;

    return `
      <svg viewBox="0 0 448 325" class="chart-svg" role="img" aria-label="a²−b² қиып-ауыстыру анимациясы">
        <g transform="translate(${ox} ${oy})">
          <!-- Ghost outline of original a×a square -->
          <rect x="0" y="0" width="${pBig}" height="${pBig}" rx="6" fill="none" stroke="var(--line-strong)" stroke-width="1.5" stroke-dasharray="4 4"/>

          <!-- Top fixed piece: (a-b)×(a-b) + right (a-b)×b -->
          <rect x="0" y="0" width="${pDf.toFixed(1)}" height="${pDf.toFixed(1)}" rx="6" fill="#9e3ec9" opacity="0.9" stroke="#fff" stroke-width="2"/>
          <text x="${(pDf / 2).toFixed(1)}" y="${(pDf / 2 + 5).toFixed(1)}" fill="#fff" font-size="14" font-weight="800" text-anchor="middle">(a−b)²</text>

          <rect x="${pDf.toFixed(1)}" y="0" width="${pSm.toFixed(1)}" height="${pDf.toFixed(1)}" rx="6" fill="#2b6de9" opacity="0.88" stroke="#fff" stroke-width="2"/>
          <text x="${(pDf + pSm / 2).toFixed(1)}" y="${(pDf / 2 + 5).toFixed(1)}" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">b(a−b)</text>

          <!-- Removed corner b² -->
          <g transform="translate(${(pDf + tDrop * 22).toFixed(1)} ${(pDf + tDrop * 26).toFixed(1)})" opacity="${(1 - tDrop * 0.78).toFixed(2)}">
            <rect x="0" y="0" width="${pSm.toFixed(1)}" height="${pSm.toFixed(1)}" rx="6" fill="rgba(217,76,61,0.18)" stroke="#d94c3d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="${(pSm / 2).toFixed(1)}" y="${(pSm / 2 + 5).toFixed(1)}" fill="#d94c3d" font-size="12" font-weight="800" text-anchor="middle">−b²</text>
          </g>

          <!-- Moving bottom strip that rotates -90° and docks onto the right! -->
          <g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${ang.toFixed(1)})">
            <rect x="0" y="0" width="${pDf.toFixed(1)}" height="${pSm.toFixed(1)}" rx="6" fill="#0c9488" opacity="0.92" stroke="#fff" stroke-width="2.2"/>
            <text x="${(pDf / 2).toFixed(1)}" y="${(pSm / 2 + 4).toFixed(1)}" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">b(a−b)</text>
          </g>

          <!-- Dynamic dimension callouts -->
          <text x="-12" y="${(pDf / 2 + 5).toFixed(1)}" fill="var(--ch5)" font-size="13" font-weight="800" text-anchor="end">a−b=${diff}</text>
          ${ease > 0.92 ? `
            <line x1="0" y1="-16" x2="${finalW.toFixed(1)}" y2="-16" stroke="#0e9468" stroke-width="2.2"/>
            <text x="${(finalW / 2).toFixed(1)}" y="-23" fill="#0e9468" font-size="14" font-weight="800" text-anchor="middle">Жаңа ені: a + b = ${sum} → Аудан = (${diff})·(${sum}) = ${diff * sum}!</text>
          ` : `
            <text x="${(pBig / 2).toFixed(1)}" y="-14" fill="var(--ink)" font-size="13" font-weight="800" text-anchor="middle">Бастапқы қабырға: a = ${big}</text>
          `}
        </g>
      </svg>
    `;
  }

  function buildCube3DSVG(a, b, explodePct) {
    const W = 400, H = 330;
    const total = a + b;
    const scale = 138 / total;
    const gap = (explodePct / 100) * 28;
    const cx = 200, cy = 198;

    // Isometric projection (x -> right-down, y -> left-down, z -> up)
    const iso = (x, y, z) => [
      cx + (x - y) * 0.866,
      cy + (x + y) * 0.5 - z
    ];

    function shade(hex, factor) {
      const n = parseInt(hex.slice(1), 16);
      const r = Math.min(255, Math.round(((n >> 16) & 255) * factor));
      const g = Math.min(255, Math.round(((n >> 8) & 255) * factor));
      const bl = Math.min(255, Math.round((n & 255) * factor));
      return `rgb(${r},${g},${bl})`;
    }

    function drawBox(x0, y0, z0, dx, dy, dz, color, label) {
      const p000 = iso(x0, y0, z0);
      const p100 = iso(x0 + dx, y0, z0);
      const p010 = iso(x0, y0 + dy, z0);
      const p110 = iso(x0 + dx, y0 + dy, z0);
      const p001 = iso(x0, y0, z0 + dz);
      const p101 = iso(x0 + dx, y0, z0 + dz);
      const p011 = iso(x0, y0 + dy, z0 + dz);
      const p111 = iso(x0 + dx, y0 + dy, z0 + dz);

      const pts = (arr) => arr.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      const topC = iso(x0 + dx / 2, y0 + dy / 2, z0 + dz);
      return `
        <g>
          <polygon points="${pts([p001, p101, p111, p011])}" fill="${shade(color, 1.15)}" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>
          <polygon points="${pts([p010, p110, p111, p011])}" fill="${shade(color, 0.92)}" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>
          <polygon points="${pts([p100, p110, p111, p101])}" fill="${shade(color, 0.72)}" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>
          <text x="${topC[0].toFixed(1)}" y="${(topC[1] + 4).toFixed(1)}" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">${label}</text>
        </g>
      `;
    }

    const sa = a * scale;
    const sb = b * scale;
    const blocks = [];
    const xs = [[0, sa, 0], [sa + gap, sb, 1]];
    const ys = [[0, sa, 0], [sa + gap, sb, 1]];
    const zs = [[0, sa, 0], [sa + gap, sb, 1]];

    xs.forEach(([x0, dx, xi]) => {
      ys.forEach(([y0, dy, yi]) => {
        zs.forEach(([z0, dz, zi]) => {
          const bCnt = xi + yi + zi;
          const meta =
            bCnt === 0 ? { col: '#5b46e8', lbl: 'a³' }
            : bCnt === 1 ? { col: '#0c9488', lbl: 'a²b' }
            : bCnt === 2 ? { col: '#2b6de9', lbl: 'ab²' }
            : { col: '#de5c2c', lbl: 'b³' };
          // Painter's depth: back-to-front in isometric view (smallest x+y+z first, z bottom-to-top)
          const depth = x0 + y0 + z0 * 1.1;
          blocks.push({ x0, y0, z0, dx, dy, dz, depth, ...meta });
        });
      });
    });
    blocks.sort((p, q) => p.depth - q.depth);

    return `
      <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="(a+b)³ 3D кубтың 8 бөлікке жіктелуі">
        ${blocks.map((bl) => drawBox(bl.x0, bl.y0, bl.z0, bl.dx, bl.dy, bl.dz, bl.col, bl.lbl)).join('')}
        <text x="${W / 2}" y="22" fill="var(--ink)" font-size="13" font-weight="800" text-anchor="middle">3D Изометриялық куб: 1·a³ + 3·a²b + 3·ab² + 1·b³ (барлығы 8 блок)</text>
        <text x="${W / 2}" y="${H - 10}" fill="var(--muted)" font-size="11" text-anchor="middle">Көлем: (${a} + ${b})³ = ${a*a*a} + ${3*a*a*b} + ${3*a*b*b} + ${b*b*b} = ${Math.pow(a + b, 3)}</text>
      </svg>
    `;
  }

  function getMissions() {
    return [
      {
        id: 'anim',
        short: 'Қиып-ауыстыру',
        title: '$a^2 - b^2$ анимациясын аяқтау',
        hint: '$a^2 - b^2$ режимінде анимацияны $100\\%$-ға жеткізіп, $(a-b)(a+b)$ тіктөртбұрышын құрастыр.',
        check: () => st.mode === 'diffSq' && st.anim >= 98
      },
      {
        id: 'minusSq',
        short: '+b² құпиясы',
        title: '$(a - b)^2$ дәлелінде $+b^2$ көру',
        hint: '$(a - b)^2$ режимінде бөліктерді ажырату сырғытпасын $\\ge 50\\%$ етіп қой.',
        check: () => st.mode === 'minusSq' && st.explode >= 50
      },
      {
        id: 'cube3d',
        short: '3D Куб (8 блок)',
        title: '3D $(a + b)^3$ кубын ажырату',
        hint: '3D Куб режиміне өтіп, 8 бөлікті көру үшін ажырату деңгейін $\\ge 40\\%$ жаса.',
        check: () => st.mode === 'cube' && st.explode >= 40
      }
    ];
  }

  function render(container, restoreFocusAttr) {
    const M = global.MathML.render;
    const I = global.Icons;
    const missions = getMissions();
    if (global.LabUI) global.LabUI.checkMissions(5, missions);

    const { mode, a, b } = st;
    const big = Math.max(a, b + 1);
    const small = Math.min(b, big - 1);

    let svg = '';
    let formula = '';
    let explain = '';
    let trick = '';

    if (mode === 'sumSq') {
      const tot = a + b;
      formula = `(${a} + ${b})^2 = ${a}^2 + 2 \\cdot ${a} \\cdot ${b} + ${b}^2 = ${a * a} + ${2 * a * b} + ${b * b} = ${tot * tot}`;
      explain = `Қабырғасы $a + b = ${tot}$ болатын шаршы <b>4 бөліктен</b> тұрады: $a^2 = ${a * a}$, екі $ab = ${a * b}$ тіктөртбұрышы және $b^2 = ${b * b}$.`;
      trick = `$103^2 = (100 + 3)^2 = 10000 + 600 + 9 = 10\\,609$`;
      svg = buildSumSqSVG(a, b, st.explode);
    } else if (mode === 'minusSq') {
      const diff = big - small;
      formula = `(${big} - ${small})^2 = ${big}^2 - 2 \\cdot ${big} \\cdot ${small} + ${small}^2 = ${big * big} - ${2 * big * small} + ${small * small} = ${diff * diff}`;
      explain = `Үлкен $a^2$ шаршысынан екі $ab$ жолағын алып тастағанда, бұрыштағы $b^2$ шаршысы <b>екі рет</b> азайтылады — сондықтан $+b^2 = +${small * small}$ қайта қосылады!`;
      trick = `$98^2 = (100 - 2)^2 = 10000 - 400 + 4 = 9\\,604$`;
      svg = buildMinusSqSVG(a, b, st.explode);
    } else if (mode === 'diffSq') {
      const diff = big - small;
      const sum = big + small;
      formula = `${big}^2 - ${small}^2 = (${big} - ${small})(${big} + ${small}) = ${diff} \\cdot ${sum} = ${big * big - small * small}`;
      explain = `«Ойнату» батырмасын бас немесе сырғытпаны жылжыт: төменгі $(a-b)\\times b$ жолағы $90°$-қа бұрылып, оң жаққа қонғанда дәл $(a-b)(a+b)$ тіктөртбұрышын құрайды!`;
      trick = `$53 \\cdot 47 = (50 + 3)(50 - 3) = 2500 - 9 = 2\\,491$`;
      svg = buildDiffSqAnimatedSVG(a, b, st.anim);
    } else {
      const tot = a + b;
      formula = `(${a} + ${b})^3 = ${a}^3 + 3 \\cdot ${a}^2 \\cdot ${b} + 3 \\cdot ${a} \\cdot ${b}^2 + ${b}^3 = ${Math.pow(tot, 3)}`;
      explain = `Үлкен куб дәл <b>8 бөліктен</b> тұрады: $1$ дана $a^3 = ${a*a*a}$, $3$ дана $a^2b = ${a*a*b}$, $3$ дана $ab^2 = ${a*b*b}$ және $1$ дана $b^3 = ${b*b*b}$.`;
      trick = `$11^3 = (10 + 1)^3 = 1000 + 300 + 30 + 1 = 1\\,331$`;
      svg = buildCube3DSVG(a, b, st.explode);
    }

    container.innerHTML = `
      <div class="lab-mode-bar" style="--accent:var(--ch5)">
        <button class="lab-mode-btn ${mode === 'diffSq' ? 'active' : ''}" data-lab5-mode="diffSq">${M('$a^2 - b^2$ (Анимация)')}</button>
        <button class="lab-mode-btn ${mode === 'sumSq' ? 'active' : ''}" data-lab5-mode="sumSq">${M('$(a + b)^2$')}</button>
        <button class="lab-mode-btn ${mode === 'minusSq' ? 'active' : ''}" data-lab5-mode="minusSq">${M('$(a - b)^2$')}</button>
        <button class="lab-mode-btn ${mode === 'cube' ? 'active' : ''}" data-lab5-mode="cube">${M('$(a + b)^3$ (3D Куб)')}</button>
      </div>

      <div class="lab-layout">
        <div class="panel">
          <div class="panel-head">
            <h3>ҚКФ геометриялық дәлел театры</h3>
            <span class="tag" style="--accent:var(--ch5)">5-тарау · Зертхана</span>
          </div>
          <div class="formula-banner" style="--accent:var(--ch5)">
            ${global.MathML.expr(formula, true)}
          </div>
          ${svg}
          ${mode === 'diffSq' ? `
            <div class="slider-control" style="margin-top:12px">
              <div class="slider-top">
                <span>Қиып-ауыстыру анимациясы</span>
                <span class="slider-val">${st.anim}%</span>
              </div>
              <div class="slider-row">
                <button class="btn sm primary" id="lab5-play">${st.playing ? '⏸ Тоқтату' : '▶ Ойнату'}</button>
                <input type="range" min="0" max="100" step="2" value="${st.anim}" data-lab5="anim">
              </div>
            </div>
          ` : `
            <div class="slider-control" style="margin-top:12px">
              <div class="slider-top">
                <span>${mode === 'cube' ? '3D блоктарды ажырату' : 'Бөліктерді ажырату / жинау'}</span>
                <span class="slider-val">${st.explode}%</span>
              </div>
              <div class="slider-row">
                <button class="btn sm soft" id="lab5-toggle-exp">${st.explode >= 50 ? 'Жинау' : 'Ажырату'}</button>
                <input type="range" min="0" max="100" step="5" value="${st.explode}" data-lab5="explode">
              </div>
            </div>
          `}
        </div>

        <div class="panel">
          <div class="panel-head">
            <h3>Өлшемдерді басқару</h3>
            <button class="btn sm outline" id="lab5-reset">${I.icon('reset', 14)} Қалпына</button>
          </div>
          <div class="slider-control">
            <div class="slider-top"><span>${M('$a$ қабырғасы')}</span><span class="slider-val">${a}</span></div>
            <div class="slider-row">
              <button class="slider-step" data-lab5-step="a:-1">−</button>
              <input type="range" min="3" max="9" step="1" value="${a}" data-lab5="a">
              <button class="slider-step" data-lab5-step="a:1">+</button>
            </div>
          </div>
          <div class="slider-control">
            <div class="slider-top"><span>${M('$b$ қабырғасы')}</span><span class="slider-val">${b}</span></div>
            <div class="slider-row">
              <button class="slider-step" data-lab5-step="b:-1">−</button>
              <input type="range" min="1" max="6" step="1" value="${b}" data-lab5="b">
              <button class="slider-step" data-lab5-step="b:1">+</button>
            </div>
          </div>

          <div class="note info" style="margin-top:12px">
            <div class="note-icon">${I.icon('hint', 20)}</div>
            <div class="note-body">${M(explain)}</div>
          </div>

          <div class="prop-card" style="margin-top:12px">
            <span>Тиімді ауызша есептеу тәсілі (ҚКФ лайфхагы)</span>
            <b style="display:block;margin-top:4px">${M(trick)}</b>
          </div>
        </div>
      </div>

      ${global.LabUI ? global.LabUI.renderMissions(5, missions, 'var(--ch5)') : ''}
    `;

    container.querySelectorAll('[data-lab5-mode]').forEach((btn) => {
      btn.onclick = () => { stopAnim(); st.mode = btn.dataset.lab5Mode; render(container); };
    });
    container.querySelectorAll('[data-lab5]').forEach((inp) => {
      inp.oninput = () => {
        const k = inp.dataset.lab5;
        if (k === 'anim') stopAnim();
        st[k] = Number(inp.value);
        render(container, `[data-lab5="${k}"]`);
      };
    });
    container.querySelectorAll('[data-lab5-step]').forEach((btn) => {
      btn.onclick = () => {
        const [k, d] = btn.dataset.lab5Step.split(':');
        const lim = k === 'a' ? [3, 9] : [1, 6];
        st[k] = Math.max(lim[0], Math.min(lim[1], st[k] + Number(d)));
        render(container);
      };
    });

    const playBtn = container.querySelector('#lab5-play');
    if (playBtn) playBtn.onclick = () => {
      if (st.playing) { stopAnim(); render(container); return; }
      if (st.anim >= 100) st.anim = 0;
      st.playing = true;
      animTimer = setInterval(() => {
        if (!document.body.contains(container)) { stopAnim(); return; }
        st.anim = Math.min(100, st.anim + 4);
        if (st.anim >= 100) stopAnim();
        render(container);
      }, 45);
      render(container);
    };

    const expBtn = container.querySelector('#lab5-toggle-exp');
    if (expBtn) expBtn.onclick = () => { st.explode = st.explode >= 50 ? 0 : 80; render(container); };

    const rb = container.querySelector('#lab5-reset');
    if (rb) rb.onclick = () => { stopAnim(); st.a = 5; st.b = 2; st.explode = 0; st.anim = 0; render(container); };

    if (restoreFocusAttr) {
      const el = container.querySelector(restoreFocusAttr);
      if (el) el.focus();
    }
  }

  global.Labs[5] = { title: 'ҚКФ анимацияланған дәлелдер және 3D куб', render };
})(window);
