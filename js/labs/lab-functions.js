/* ==========================================================================
   Lab 3 (v2.0): Интерактивті График Зертханасы (Тірі курсор, Зум, Кесте, 5 режим)
   ========================================================================== */
(function (global) {
  'use strict';
  global.Labs = global.Labs || {};

  let st = {
    mode: 'linear', // linear | parabola | cubic | hyperbola | compare
    zoomIdx: 1,     // 0 -> ±5, 1 -> ±7, 2 -> ±11
    k1: 1.5, b1: -1,
    k2: -1, b2: 4,
    showSecond: true,
    showSlopeTri: true,
    showTable: true,
    a: 1,
    kh: 6,
    focusX: 2
  };

  const ZOOMS = [
    { L: 5, B: 4.5, step: 1, label: 'Жақын (±5)' },
    { L: 7, B: 6,   step: 1, label: 'Қалыпты (±7)' },
    { L: 11, B: 9,  step: 2, label: 'Кең (±11)' }
  ];

  function fmt(v) {
    const clean = Math.abs(v) < 1e-9 ? 0 : Number(v.toFixed(2));
    return String(clean).replace('-', '−').replace('.', ',');
  }

  function fmtTex(v) {
    const clean = Math.abs(v) < 1e-9 ? 0 : Number(v.toFixed(2));
    return String(clean).replace('.', ',');
  }

  function linExpr(k, b) {
    const ks = k === 0 ? '' : k === 1 ? 'x' : k === -1 ? '-x' : `${fmtTex(k)}x`;
    const bs = b === 0 ? (ks ? '' : '0') : b > 0 ? (ks ? ` + ${fmtTex(b)}` : fmtTex(b)) : (ks ? ` - ${fmtTex(-b)}` : fmtTex(b));
    return `y = ${ks}${bs}`;
  }

  function evalPrimary(x) {
    if (st.mode === 'linear') return st.k1 * x + st.b1;
    if (st.mode === 'parabola' || st.mode === 'compare') return st.a * x * x;
    if (st.mode === 'cubic') return st.a * x * x * x;
    return Math.abs(x) < 1e-6 ? NaN : st.kh / x;
  }

  function buildSVG() {
    const W = 540, H = 390;
    const z = ZOOMS[st.zoomIdx];
    const L = z.L, B = z.B;
    const X = (x) => ((x + L) / (2 * L)) * W;
    const Y = (y) => ((B - y) / (2 * B)) * H;

    let grid = '';
    for (let x = -Math.floor(L); x <= Math.floor(L); x++) {
      grid += `<line x1="${X(x).toFixed(1)}" y1="0" x2="${X(x).toFixed(1)}" y2="${H}" stroke="var(--line)" stroke-width="${x % z.step === 0 ? 1 : 0.5}"/>`;
      if (x !== 0 && x % z.step === 0) {
        grid += `<text x="${X(x).toFixed(1)}" y="${(Y(0) + 16).toFixed(1)}" fill="var(--muted)" font-size="11" text-anchor="middle">${x}</text>`;
      }
    }
    for (let y = -Math.floor(B); y <= Math.floor(B); y++) {
      grid += `<line x1="0" y1="${Y(y).toFixed(1)}" x2="${W}" y2="${Y(y).toFixed(1)}" stroke="var(--line)" stroke-width="${y % z.step === 0 ? 1 : 0.5}"/>`;
      if (y !== 0 && y % z.step === 0) {
        grid += `<text x="${(X(0) - 8).toFixed(1)}" y="${(Y(y) + 4).toFixed(1)}" fill="var(--muted)" font-size="11" text-anchor="end">${y}</text>`;
      }
    }

    const axes = `
      <line x1="0" y1="${Y(0).toFixed(1)}" x2="${W - 8}" y2="${Y(0).toFixed(1)}" stroke="var(--muted)" stroke-width="2"/>
      <line x1="${X(0).toFixed(1)}" y1="${H}" x2="${X(0).toFixed(1)}" y2="8" stroke="var(--muted)" stroke-width="2"/>
      <polygon points="${W},${Y(0).toFixed(1)} ${W - 10},${(Y(0) - 5).toFixed(1)} ${W - 10},${(Y(0) + 5).toFixed(1)}" fill="var(--muted)"/>
      <polygon points="${X(0).toFixed(1)},0 ${(X(0) - 5).toFixed(1)},10 ${(X(0) + 5).toFixed(1)},10" fill="var(--muted)"/>
      <text x="${W - 14}" y="${(Y(0) - 9).toFixed(1)}" fill="var(--ink)" font-family="AlgebraMath,serif" font-size="17">x</text>
      <text x="${(X(0) + 12).toFixed(1)}" y="18" fill="var(--ink)" font-family="AlgebraMath,serif" font-size="17">y</text>
      <text x="${(X(0) - 9).toFixed(1)}" y="${(Y(0) + 15).toFixed(1)}" fill="var(--muted)" font-size="11">0</text>
    `;

    function plotFn(fn, color, width, dash, skipZero) {
      let d = '', pen = false;
      const steps = 460;
      for (let i = 0; i <= steps; i++) {
        const x = -L + (2 * L * i) / steps;
        if (skipZero && Math.abs(x) < 0.06) { pen = false; continue; }
        const y = fn(x);
        if (!Number.isFinite(y) || Math.abs(y) > B * 2.6) { pen = false; continue; }
        d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1);
        pen = true;
      }
      return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
    }

    let extras = '';
    let curves = '';
    let markers = '';

    if (st.mode === 'linear') {
      curves += plotFn((x) => st.k1 * x + st.b1, '#2b6de9', 3.5);
      // Slope rise-over-run triangle at x=0 -> x=1
      if (st.showSlopeTri && st.k1 !== 0 && Math.abs(st.b1) <= B - 0.5 && Math.abs(st.b1 + st.k1) <= B) {
        const x0 = 0, y0 = st.b1, x1 = 1, y1 = st.b1 + st.k1;
        extras += `
          <polygon points="${X(x0).toFixed(1)},${Y(y0).toFixed(1)} ${X(x1).toFixed(1)},${Y(y0).toFixed(1)} ${X(x1).toFixed(1)},${Y(y1).toFixed(1)}" fill="rgba(43,109,233,0.14)" stroke="#2b6de9" stroke-width="1.6" stroke-dasharray="4 3"/>
          <text x="${X(0.5).toFixed(1)}" y="${(Y(y0) + (st.k1 > 0 ? 14 : -6)).toFixed(1)}" fill="#2b6de9" font-size="11" font-weight="700" text-anchor="middle">Δx=1</text>
          <text x="${(X(1) + 7).toFixed(1)}" y="${Y(y0 + st.k1 / 2).toFixed(1)}" fill="#2b6de9" font-size="11" font-weight="700">Δy=${fmt(st.k1)}</text>
        `;
      }
      if (st.showSecond) {
        curves += plotFn((x) => st.k2 * x + st.b2, '#e05a2b', 3.2, '7 5');
        if (Math.abs(st.k1 - st.k2) > 1e-6) {
          const ix = (st.b2 - st.b1) / (st.k1 - st.k2);
          const iy = st.k1 * ix + st.b1;
          if (Math.abs(ix) <= L && Math.abs(iy) <= B) {
            markers += `
              <line x1="${X(ix).toFixed(1)}" y1="${Y(0).toFixed(1)}" x2="${X(ix).toFixed(1)}" y2="${Y(iy).toFixed(1)}" stroke="#0e9468" stroke-width="1.5" stroke-dasharray="4 4"/>
              <line x1="${X(0).toFixed(1)}" y1="${Y(iy).toFixed(1)}" x2="${X(ix).toFixed(1)}" y2="${Y(iy).toFixed(1)}" stroke="#0e9468" stroke-width="1.5" stroke-dasharray="4 4"/>
              <circle cx="${X(ix).toFixed(1)}" cy="${Y(iy).toFixed(1)}" r="6.5" fill="#0e9468" stroke="#fff" stroke-width="2.2"/>
              <rect x="${(X(ix) + 9).toFixed(1)}" y="${(Y(iy) - 24).toFixed(1)}" width="86" height="21" rx="6" fill="#0e9468"/>
              <text x="${(X(ix) + 52).toFixed(1)}" y="${(Y(iy) - 10).toFixed(1)}" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">(${fmt(ix)}; ${fmt(iy)})</text>
            `;
          }
        }
      }
      if (Math.abs(st.b1) <= B) {
        markers += `<circle cx="${X(0).toFixed(1)}" cy="${Y(st.b1).toFixed(1)}" r="5" fill="#2b6de9" stroke="#fff" stroke-width="2"/>`;
      }
    } else if (st.mode === 'parabola') {
      curves += plotFn((x) => x * x, 'var(--line-strong)', 2, '5 5');
      curves += plotFn((x) => st.a * x * x, '#5b46e8', 3.6);
      const fy = st.a * st.focusX * st.focusX;
      if (Math.abs(fy) <= B && Math.abs(st.focusX) <= L) {
        extras += `<line x1="${X(-st.focusX).toFixed(1)}" y1="${Y(fy).toFixed(1)}" x2="${X(st.focusX).toFixed(1)}" y2="${Y(fy).toFixed(1)}" stroke="#ffb82e" stroke-width="2" stroke-dasharray="5 3"/>`;
        markers += `
          <line x1="${X(st.focusX).toFixed(1)}" y1="${Y(0).toFixed(1)}" x2="${X(st.focusX).toFixed(1)}" y2="${Y(fy).toFixed(1)}" stroke="#0e9468" stroke-width="1.4" stroke-dasharray="4 4"/>
          <circle cx="${X(st.focusX).toFixed(1)}" cy="${Y(fy).toFixed(1)}" r="6" fill="#0e9468" stroke="#fff" stroke-width="2"/>
          <circle cx="${X(-st.focusX).toFixed(1)}" cy="${Y(fy).toFixed(1)}" r="5.5" fill="#ffb82e" stroke="#fff" stroke-width="2"/>
        `;
      }
    } else if (st.mode === 'cubic') {
      curves += plotFn((x) => x * x * x, 'var(--line-strong)', 2, '5 5');
      curves += plotFn((x) => st.a * x * x * x, '#9e3ec9', 3.6);
      const fy = st.a * st.focusX * st.focusX * st.focusX;
      if (Math.abs(fy) <= B && Math.abs(st.focusX) <= L) {
        extras += `<line x1="${X(-st.focusX).toFixed(1)}" y1="${Y(-fy).toFixed(1)}" x2="${X(st.focusX).toFixed(1)}" y2="${Y(fy).toFixed(1)}" stroke="#ffb82e" stroke-width="1.8" stroke-dasharray="5 3"/>`;
        markers += `
          <circle cx="${X(st.focusX).toFixed(1)}" cy="${Y(fy).toFixed(1)}" r="6" fill="#0e9468" stroke="#fff" stroke-width="2"/>
          <circle cx="${X(-st.focusX).toFixed(1)}" cy="${Y(-fy).toFixed(1)}" r="5.5" fill="#ffb82e" stroke="#fff" stroke-width="2"/>
        `;
      }
    } else if (st.mode === 'hyperbola') {
      curves += plotFn((x) => st.kh / x, '#0c9488', 3.6, '', true);
      const fx = st.focusX === 0 ? 1 : st.focusX;
      const fy = st.kh / fx;
      if (Math.abs(fy) <= B && Math.abs(fx) <= L) {
        const rx = Math.min(X(0), X(fx));
        const ry = Math.min(Y(0), Y(fy));
        const rw = Math.abs(X(fx) - X(0));
        const rh = Math.abs(Y(fy) - Y(0));
        extras += `
          <rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="rgba(12,148,136,0.16)" stroke="#0c9488" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="${(rx + rw / 2).toFixed(1)}" y="${(ry + rh / 2 + 5).toFixed(1)}" fill="#0c9488" font-size="13" font-weight="800" text-anchor="middle">S = |x·y| = ${Math.abs(st.kh)}</text>
        `;
        markers += `<circle cx="${X(fx).toFixed(1)}" cy="${Y(fy).toFixed(1)}" r="6" fill="#e05a2b" stroke="#fff" stroke-width="2"/>`;
      }
    } else if (st.mode === 'compare') {
      curves += plotFn((x) => st.a * x * x, '#5b46e8', 3.5);
      curves += plotFn((x) => st.k1 * x + st.b1, '#e05a2b', 3.2);
      // Solve a*x^2 - k1*x - b1 = 0
      const D = st.k1 * st.k1 + 4 * st.a * st.b1;
      if (D >= 0 && Math.abs(st.a) > 1e-6) {
        const roots = D < 1e-6 ? [st.k1 / (2 * st.a)] : [(st.k1 - Math.sqrt(D)) / (2 * st.a), (st.k1 + Math.sqrt(D)) / (2 * st.a)];
        roots.forEach((rx) => {
          const ry = st.a * rx * rx;
          if (Math.abs(rx) <= L && Math.abs(ry) <= B) {
            markers += `
              <line x1="${X(rx).toFixed(1)}" y1="${Y(0).toFixed(1)}" x2="${X(rx).toFixed(1)}" y2="${Y(ry).toFixed(1)}" stroke="#0e9468" stroke-width="1.4" stroke-dasharray="4 4"/>
              <circle cx="${X(rx).toFixed(1)}" cy="${Y(ry).toFixed(1)}" r="6.5" fill="#0e9468" stroke="#fff" stroke-width="2.2"/>
              <rect x="${(X(rx) + 8).toFixed(1)}" y="${(Y(ry) - 22).toFixed(1)}" width="84" height="20" rx="6" fill="#0e9468"/>
              <text x="${(X(rx) + 50).toFixed(1)}" y="${(Y(ry) - 8).toFixed(1)}" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">(${fmt(rx)}; ${fmt(ry)})</text>
            `;
          }
        });
      }
    }

    return `
      <svg id="lab3-svg" class="chart-svg interactive" viewBox="0 0 ${W} ${H}" role="img" aria-label="Интерактивті функция графигі">
        ${grid}${axes}${extras}${curves}${markers}
        <g id="lab3-hover" style="display:none;pointer-events:none">
          <line id="lab3-hx" stroke="var(--primary)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <line id="lab3-hy" stroke="var(--primary)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <circle id="lab3-hdot" r="5.5" fill="var(--primary)" stroke="#fff" stroke-width="2"/>
          <rect id="lab3-hbg" width="96" height="22" rx="6" fill="#171b36" opacity="0.92"/>
          <text id="lab3-htxt" fill="#fff" font-size="11" font-weight="700" text-anchor="middle"></text>
        </g>
      </svg>
    `;
  }

  function buildValueTable() {
    const xs = st.mode === 'hyperbola' ? [-4, -2, -1, 1, 2, 4] : [-3, -2, -1, 0, 1, 2, 3];
    const M = global.MathML.render;
    const rows = xs.map((x) => {
      const y = evalPrimary(x);
      const isHl = Math.abs(x - st.focusX) < 0.01;
      return `<td class="${isHl ? 'hl' : ''}">${Number.isFinite(y) ? fmt(y) : '—'}</td>`;
    }).join('');
    return `
      <table class="val-table-mini">
        <tr><th>${M('$x$')}</th>${xs.map((x) => `<th>${fmt(x)}</th>`).join('')}</tr>
        <tr><th>${M('$y$')}</th>${rows}</tr>
      </table>
    `;
  }

  function getMissions() {
    return [
      {
        id: 'parallel',
        short: 'Параллель түзулер',
        title: 'Параллель түзулер жасау',
        hint: 'Сызықтық жүйеде $k_1 = k_2$ және $b_1 \\neq b_2$ шартын орнат.',
        check: () => st.mode === 'linear' && st.showSecond && Math.abs(st.k1 - st.k2) < 1e-6 && Math.abs(st.b1 - st.b2) > 1e-6
      },
      {
        id: 'perp',
        short: 'Перпендикуляр',
        title: 'Перпендикуляр түзулер ($k_1 k_2 = -1$)',
        hint: 'Екі түзу тік бұрышпен қиылысатындай $k_1$ және $k_2$ таңда (мысалы $2$ және $-0,5$).',
        check: () => st.mode === 'linear' && st.showSecond && Math.abs(st.k1 * st.k2 + 1) < 1e-6
      },
      {
        id: 'hypArea',
        short: 'Тұрақты аудан',
        title: 'Гиперболадағы тұрақты аудан $S = |x \\cdot y|$',
        hint: 'Гипербола ($y = k/x$) режимінде $|k| \\ge 6$ қойып, $x$ нүктесін өзгертіп ауданды бақыла.',
        check: () => st.mode === 'hyperbola' && Math.abs(st.kh) >= 6 && Math.abs(st.focusX) >= 1
      }
    ];
  }

  function render(container, restoreFocusAttr) {
    const M = global.MathML.render;
    const I = global.Icons;
    const missions = getMissions();
    if (global.LabUI) global.LabUI.checkMissions(3, missions);

    let formulaHead = '';
    let controlsHTML = '';
    let propsHTML = '';

    const slider = (key, lbl, min, max, step, color) => `
      <div class="slider-control">
        <div class="slider-top"><span ${color ? `style="color:${color}"` : ''}>${lbl}</span><span class="slider-val">${fmt(st[key])}</span></div>
        <div class="slider-row">
          <button class="slider-step" data-lab3-step="${key}:${-step}:${min}:${max}">−</button>
          <input type="range" min="${min}" max="${max}" step="${step}" value="${st[key]}" data-lab3="${key}">
          <button class="slider-step" data-lab3-step="${key}:${step}:${min}:${max}">+</button>
        </div>
      </div>
    `;

    if (st.mode === 'linear') {
      const f1 = linExpr(st.k1, st.b1);
      const f2 = linExpr(st.k2, st.b2);
      formulaHead = st.showSecond ? `\\system{${f1} \\\\ ${f2}}` : f1;

      let rel = 'Беттеседі (шексіз көп шешім)';
      let inter = 'Барлық нүктелер';
      if (Math.abs(st.k1 - st.k2) > 1e-6) {
        const ix = (st.b2 - st.b1) / (st.k1 - st.k2);
        const iy = st.k1 * ix + st.b1;
        rel = Math.abs(st.k1 * st.k2 + 1) < 1e-6 ? 'Перпендикуляр ($k_1 k_2 = -1$)' : 'Қиылысады ($k_1 \\neq k_2$)';
        inter = `$(${fmtTex(ix)};\\; ${fmtTex(iy)})$`;
      } else if (Math.abs(st.b1 - st.b2) > 1e-6) {
        rel = 'Параллель ($k_1 = k_2,\\; b_1 \\neq b_2$)';
        inter = 'Жоқ ($\\emptyset$)';
      }

      controlsHTML = `
        <div class="preset-strip">
          <span class="preset-label">Жағдайлар:</span>
          <button class="preset-chip" data-lab3-pre="cross">Қиылысу</button>
          <button class="preset-chip" data-lab3-pre="par">Параллель</button>
          <button class="preset-chip" data-lab3-pre="perp">Перпендикуляр</button>
          <button class="preset-chip" data-lab3-pre="same">Беттесу</button>
        </div>
        ${slider('k1', `1-түзу көлбеулігі ${M('$k_1$')}`, -4, 4, 0.5, '#2b6de9')}
        ${slider('b1', `1-түзу ығысуы ${M('$b_1$')}`, -5, 5, 0.5, '#2b6de9')}
        <div style="display:flex;flex-wrap:wrap;gap:14px;margin:10px 0">
          <label style="display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:.86rem">
            <input type="checkbox" id="lab3-second" ${st.showSecond ? 'checked' : ''}> 2-түзу (жүйе)
          </label>
          <label style="display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:.86rem">
            <input type="checkbox" id="lab3-tri" ${st.showSlopeTri ? 'checked' : ''}> ${M('$\\Delta y / \\Delta x$ үшбұрышы')}
          </label>
        </div>
        ${st.showSecond ? `
          ${slider('k2', `2-түзу көлбеулігі ${M('$k_2$')}`, -4, 4, 0.5, '#e05a2b')}
          ${slider('b2', `2-түзу ығысуы ${M('$b_2$')}`, -5, 5, 0.5, '#e05a2b')}
        ` : ''}
      `;
      propsHTML = `
        <div class="prop-card"><span>${M('1-түзу $Oy$ қиылысуы')}</span><b>${M(`$(0;\\; ${fmtTex(st.b1)})$`)}</b></div>
        <div class="prop-card"><span>${M('1-түзу $Ox$ қиылысуы')}</span><b>${st.k1 === 0 ? 'Жоқ' : M(`$(${fmtTex(-st.b1 / st.k1)};\\; 0)$`)}</b></div>
        ${st.showSecond ? `
          <div class="prop-card"><span>Өзара орналасуы</span><b>${M(rel)}</b></div>
          <div class="prop-card"><span>Жүйе шешімі</span><b>${M(inter)}</b></div>
        ` : ''}
      `;
    } else if (st.mode === 'parabola' || st.mode === 'cubic') {
      const deg = st.mode === 'parabola' ? 2 : 3;
      formulaHead = `y = ${st.a === 1 ? '' : st.a === -1 ? '-' : fmtTex(st.a)}x^${deg}`;
      const fy = st.a * Math.pow(st.focusX, deg);
      controlsHTML = `
        ${slider('a', M('Коэффициент $a$ ($a \\neq 0$)'), -3, 3, 0.5)}
        ${slider('focusX', M('Бақылау нүктесі $x$'), -3, 3, 0.5)}
      `;
      propsHTML = `
        <div class="prop-card"><span>Анықталу облысы</span><b>${M('$D(f) = (-\\infty; +\\infty)$')}</b></div>
        <div class="prop-card"><span>Мәндер жиыны</span><b>${M(deg === 2 ? (st.a > 0 ? '$[0; +\\infty)$' : '$(-\\infty; 0]$') : '$(-\\infty; +\\infty)$')}</b></div>
        <div class="prop-card"><span>Симметрия жұбы</span><b>${M(deg === 2 ? `$(${fmtTex(-st.focusX)};\\; ${fmtTex(fy)})$` : `$(${fmtTex(-st.focusX)};\\; ${fmtTex(-fy)})$`)}</b></div>
        <div class="prop-card"><span>Таңдалған нүкте</span><b>${M(`$(${fmtTex(st.focusX)};\\; ${fmtTex(fy)})$`)}</b></div>
      `;
    } else if (st.mode === 'hyperbola') {
      formulaHead = `y = \\frac{${fmtTex(st.kh)}}{x}`;
      const fx = st.focusX === 0 ? 1 : st.focusX;
      const fy = st.kh / fx;
      controlsHTML = `
        ${slider('kh', M('Коэффициент $k$ ($k \\neq 0$)'), -12, 12, 1)}
        ${slider('focusX', M('Тіктөртбұрыш нүктесі $x$'), -6, 6, 0.5)}
      `;
      propsHTML = `
        <div class="prop-card"><span>Анықталу облысы</span><b>${M('$x \\neq 0$')}</b></div>
        <div class="prop-card"><span>Ширектер</span><b>${st.kh > 0 ? 'I және III' : 'II және IV'}</b></div>
        <div class="prop-card"><span>Тұрақты аудан</span><b>${M(`$S = |x \\cdot y| = ${Math.abs(st.kh)}$`)}</b></div>
        <div class="prop-card"><span>Нүкте</span><b>${M(`$(${fmtTex(fx)};\\; ${fmtTex(fy)})$`)}</b></div>
      `;
    } else {
      // Compare: parabola + line graphical equation solver
      const f1 = `y = ${st.a === 1 ? '' : st.a === -1 ? '-' : fmtTex(st.a)}x^2`;
      const f2 = linExpr(st.k1, st.b1);
      formulaHead = `\\system{${f1} \\\\ ${f2}}`;
      const D = st.k1 * st.k1 + 4 * st.a * st.b1;
      const rootCount = D < -1e-6 ? 0 : Math.abs(D) <= 1e-6 ? 1 : 2;
      let rootStr = 'Қиылыспайды ($\\emptyset$)';
      if (rootCount === 1) {
        const r = st.k1 / (2 * st.a);
        rootStr = `$x = ${fmtTex(r)}$`;
      } else if (rootCount === 2) {
        const r1 = (st.k1 - Math.sqrt(D)) / (2 * st.a);
        const r2 = (st.k1 + Math.sqrt(D)) / (2 * st.a);
        rootStr = `$x_1 \\approx ${fmtTex(r1)},\\; x_2 \\approx ${fmtTex(r2)}$`;
      }
      controlsHTML = `
        <div class="preset-strip">
          <span class="preset-label">Теңдеу:</span>
          <button class="preset-chip" data-lab3-pre="cmp2">${M('$x^2 = x + 2$')}</button>
          <button class="preset-chip" data-lab3-pre="cmp1">${M('$x^2 = 2x - 1$')}</button>
          <button class="preset-chip" data-lab3-pre="cmp0">${M('$x^2 = x - 2$')}</button>
        </div>
        ${slider('a', M('Парабола коэфф. $a$'), -2, 2, 0.5, '#5b46e8')}
        ${slider('k1', M('Түзу көлбеулігі $k$'), -4, 4, 0.5, '#e05a2b')}
        ${slider('b1', M('Түзу ығысуы $b$'), -5, 5, 0.5, '#e05a2b')}
      `;
      propsHTML = `
        <div class="prop-card"><span>Қиылысу саны</span><b>${rootCount} түбір</b></div>
        <div class="prop-card"><span>Графиктік шешім</span><b>${M(rootStr)}</b></div>
      `;
    }

    container.innerHTML = `
      <div class="lab-mode-bar" style="--accent:var(--ch3)">
        <button class="lab-mode-btn ${st.mode === 'linear' ? 'active' : ''}" data-lab3-mode="linear">${M('$y = kx + b$ Жүйе')}</button>
        <button class="lab-mode-btn ${st.mode === 'parabola' ? 'active' : ''}" data-lab3-mode="parabola">${M('$y = ax^2$ Парабола')}</button>
        <button class="lab-mode-btn ${st.mode === 'cubic' ? 'active' : ''}" data-lab3-mode="cubic">${M('$y = ax^3$ Кубтық')}</button>
        <button class="lab-mode-btn ${st.mode === 'hyperbola' ? 'active' : ''}" data-lab3-mode="hyperbola">${M('$y = \\frac{k}{x}$ Гипербола')}</button>
        <button class="lab-mode-btn ${st.mode === 'compare' ? 'active' : ''}" data-lab3-mode="compare">Графиктік теңдеу</button>
      </div>

      <div class="lab-layout">
        <div class="panel">
          <div class="chart-toolbar">
            <span class="tag" style="--accent:var(--ch3)">Тірі график · тышқанмен қисықты бақыла</span>
            <div style="display:inline-flex;gap:5px;align-items:center">
              <button class="btn sm outline" id="lab3-zoom-in" title="Жақындату" ${st.zoomIdx === 0 ? 'disabled' : ''}>🔍 +</button>
              <span style="font-size:.78rem;color:var(--muted);font-weight:700">${ZOOMS[st.zoomIdx].label}</span>
              <button class="btn sm outline" id="lab3-zoom-out" title="Алыстату" ${st.zoomIdx === ZOOMS.length - 1 ? 'disabled' : ''}>🔍 −</button>
            </div>
          </div>
          <div class="formula-banner" style="--accent:var(--ch3)">
            ${global.MathML.expr(formulaHead, true)}
          </div>
          <div class="chart-canvas-wrap">
            ${buildSVG()}
          </div>
          ${st.showTable ? buildValueTable() : ''}
        </div>

        <div class="panel">
          <div class="panel-head">
            <h3>Параметрлерді басқару</h3>
            <button class="btn sm outline" id="lab3-reset">${I.icon('reset', 14)} Қалпына</button>
          </div>
          ${controlsHTML}
          <div class="props-grid">${propsHTML}</div>
        </div>
      </div>

      ${global.LabUI ? global.LabUI.renderMissions(3, missions, 'var(--ch3)') : ''}
    `;

    // Interactive SVG live cursor tracer (no re-render, 60fps!)
    const svgEl = container.querySelector('#lab3-svg');
    if (svgEl) {
      const z = ZOOMS[st.zoomIdx];
      const W = 540, H = 390, L = z.L, B = z.B;
      const X = (x) => ((x + L) / (2 * L)) * W;
      const Y = (y) => ((B - y) / (2 * B)) * H;
      const hg = svgEl.querySelector('#lab3-hover');
      const hx = svgEl.querySelector('#lab3-hx');
      const hy = svgEl.querySelector('#lab3-hy');
      const hdot = svgEl.querySelector('#lab3-hdot');
      const hbg = svgEl.querySelector('#lab3-hbg');
      const htxt = svgEl.querySelector('#lab3-htxt');

      const updateHover = (clientX, snapLock) => {
        const rect = svgEl.getBoundingClientRect();
        if (!rect.width) return;
        const svgX = ((clientX - rect.left) / rect.width) * W;
        let mathX = Math.round(((svgX / W) * 2 * L - L) * 4) / 4; // snap 0.25
        if (st.mode === 'hyperbola' && Math.abs(mathX) < 0.25) mathX = mathX >= 0 ? 0.5 : -0.5;
        const mathY = evalPrimary(mathX);
        if (!Number.isFinite(mathY) || Math.abs(mathY) > B) {
          hg.style.display = 'none';
          return;
        }
        const px = X(mathX), py = Y(mathY);
        hg.style.display = '';
        hx.setAttribute('x1', px); hx.setAttribute('y1', Y(0)); hx.setAttribute('x2', px); hx.setAttribute('y2', py);
        hy.setAttribute('x1', X(0)); hy.setAttribute('y1', py); hy.setAttribute('x2', px); hy.setAttribute('y2', py);
        hdot.setAttribute('cx', px); hdot.setAttribute('cy', py);
        const bx = Math.min(W - 102, Math.max(6, px + 10));
        const by = Math.max(6, py - 28);
        hbg.setAttribute('x', bx); hbg.setAttribute('y', by);
        htxt.setAttribute('x', bx + 48); htxt.setAttribute('y', by + 15);
        htxt.textContent = `(${fmt(mathX)}; ${fmt(mathY)})`;

        if (snapLock && ['parabola', 'cubic', 'hyperbola'].includes(st.mode)) {
          st.focusX = Math.max(-6, Math.min(6, Math.round(mathX * 2) / 2)) || 1;
          render(container);
        }
      };

      svgEl.addEventListener('pointermove', (e) => updateHover(e.clientX, false));
      svgEl.addEventListener('pointerleave', () => { hg.style.display = 'none'; });
      svgEl.addEventListener('click', (e) => updateHover(e.clientX, true));
    }

    // Bind controls
    container.querySelectorAll('[data-lab3-mode]').forEach((b) => {
      b.onclick = () => { st.mode = b.dataset.lab3Mode; render(container); };
    });
    container.querySelectorAll('[data-lab3]').forEach((inp) => {
      inp.oninput = () => {
        let v = Number(inp.value);
        const k = inp.dataset.lab3;
        if (k === 'a' && v === 0) v = st.a > 0 ? -0.5 : 0.5;
        if (k === 'kh' && v === 0) v = st.kh > 0 ? -1 : 1;
        if (k === 'focusX' && st.mode === 'hyperbola' && v === 0) v = st.focusX > 0 ? -0.5 : 0.5;
        st[k] = v;
        render(container, `[data-lab3="${k}"]`);
      };
    });
    container.querySelectorAll('[data-lab3-step]').forEach((b) => {
      b.onclick = () => {
        const [k, delta, mn, mx] = b.dataset.lab3Step.split(':');
        let v = Number((st[k] + Number(delta)).toFixed(2));
        if ((k === 'a' || k === 'kh' || (k === 'focusX' && st.mode === 'hyperbola')) && v === 0) {
          v = Number((v + Number(delta)).toFixed(2));
        }
        st[k] = Math.max(Number(mn), Math.min(Number(mx), v));
        render(container);
      };
    });
    container.querySelectorAll('[data-lab3-pre]').forEach((b) => {
      b.onclick = () => {
        const p = b.dataset.lab3Pre;
        if (p === 'cross') { st.k1 = 1.5; st.b1 = -1; st.k2 = -1; st.b2 = 4; st.showSecond = true; }
        else if (p === 'par') { st.k1 = 1.5; st.b1 = 2; st.k2 = 1.5; st.b2 = -2; st.showSecond = true; }
        else if (p === 'perp') { st.k1 = 2; st.b1 = -1; st.k2 = -0.5; st.b2 = 3; st.showSecond = true; }
        else if (p === 'same') { st.k1 = 1; st.b1 = 1; st.k2 = 1; st.b2 = 1; st.showSecond = true; }
        else if (p === 'cmp2') { st.a = 1; st.k1 = 1; st.b1 = 2; }
        else if (p === 'cmp1') { st.a = 1; st.k1 = 2; st.b1 = -1; }
        else if (p === 'cmp0') { st.a = 1; st.k1 = 1; st.b1 = -2; }
        render(container);
      };
    });

    const cb2 = container.querySelector('#lab3-second');
    if (cb2) cb2.onchange = () => { st.showSecond = cb2.checked; render(container); };
    const cbt = container.querySelector('#lab3-tri');
    if (cbt) cbt.onchange = () => { st.showSlopeTri = cbt.checked; render(container); };
    const zi = container.querySelector('#lab3-zoom-in');
    if (zi) zi.onclick = () => { if (st.zoomIdx > 0) { st.zoomIdx--; render(container); } };
    const zo = container.querySelector('#lab3-zoom-out');
    if (zo) zo.onclick = () => { if (st.zoomIdx < ZOOMS.length - 1) { st.zoomIdx++; render(container); } };
    const rb = container.querySelector('#lab3-reset');
    if (rb) rb.onclick = () => {
      st = { mode: st.mode, zoomIdx: 1, k1: 1.5, b1: -1, k2: -1, b2: 4, showSecond: true, showSlopeTri: true, showTable: true, a: 1, kh: 6, focusX: 2 };
      render(container);
    };

    if (restoreFocusAttr) {
      const el = container.querySelector(restoreFocusAttr);
      if (el) el.focus();
    }
  }

  global.Labs[3] = { title: 'Интерактивті функция график зертханасы', render };
})(window);
