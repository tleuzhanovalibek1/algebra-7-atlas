/* ==========================================================================
   Lab 2 (v2.0): Пропорционалды Алгебралық Плиткалар, Жіктеу Пазлы & Нөлдік Жұптар
   ========================================================================== */
(function (global) {
  'use strict';
  global.Labs = global.Labs || {};

  const PUZZLES = [
    { title: '1-пазл (Жеңіл)', target: [1, 5, 6], hint: '$b \\cdot d = 6$ және $b + d = 5$' },
    { title: '2-пазл (Теріс мүше)', target: [1, -1, -6], hint: '$b \\cdot d = -6$ және $b + d = -1$' },
    { title: '3-пазл (ҚКФ)', target: [1, 0, -9], hint: 'Квадраттар айырмасы: $b + d = 0$, $bd = -9$' },
    { title: '4-пазл (Орта)', target: [2, 7, 3], hint: '$ac = 2$, $bd = 3$, $ad + bc = 7$' },
    { title: '5-пазл (НЗМ)', target: [2, -5, -3], hint: '$ac = 2$, $bd = -3$, $ad + bc = -5$' },
    { title: '6-пазл (Күрделі)', target: [3, 10, 8], hint: '$ac = 3$, $bd = 8$, $ad + bc = 10$' }
  ];

  let st = {
    tab: 'area', // area | factor | zeropair
    a: 2, b: 3, c: 1, d: 4,
    hl: null, // null | 't1' | 't2' | 't3' | 't4'
    puzIdx: 0,
    fa: 1, fb: 1, fc: 1, fd: 2,
    puzSolved: {},
    zp: { px2: 2, nx2: 1, px: 3, nx: 3, p1: 4, n1: 2 },
    zpMsg: ''
  };

  const fmtTerm = (coef, v, first) => {
    if (coef === 0) return '';
    const sign = coef < 0 ? (first ? '-' : ' - ') : (first ? '' : ' + ');
    const abs = Math.abs(coef);
    const num = abs === 1 && v ? '' : String(abs);
    return sign + num + v;
  };

  const fmtBin = (k, m) => {
    const p1 = fmtTerm(k, 'x', true);
    const p2 = fmtTerm(m, '', !p1);
    return (p1 + p2) || '0';
  };

  const fmtPoly = (A, B, C) => {
    return [
      fmtTerm(A, 'x^2', true),
      fmtTerm(B, 'x', !A),
      fmtTerm(C, '', !A && !B)
    ].join('') || '0';
  };

  function buildProportionalSVG(a, b, c, d, hl) {
    const W = 460, H = 310, ox = 72, oy = 46, boxW = 356, boxH = 236;
    const absB = Math.max(Math.abs(b), 0.7);
    const absD = Math.max(Math.abs(d), 0.7);
    // Proportional split (x has visual weight 2.2 units per coefficient)
    const w1 = boxW * ((c * 2.2) / (c * 2.2 + absD));
    const w2 = boxW - w1;
    const h1 = boxH * ((a * 2.2) / (a * 2.2 + absB));
    const h2 = boxH - h1;

    const t1 = a * c, t2 = a * d, t3 = b * c, t4 = b * d;

    const quad = (key, x, y, w, h, val, label, sub, posColor, negColor) => {
      const isZero = val === 0;
      const isNeg = val < 0;
      const fill = isZero ? 'var(--line)' : isNeg ? negColor : posColor;
      const dim = hl && hl !== key ? 0.28 : 0.92;
      const stroke = hl === key ? '#ffb82e' : '#ffffff';
      const sw = hl === key ? 3.5 : 2;
      const pat = isNeg ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="url(#neg-stripe)" opacity="0.28"/>` : '';
      return `
        <g data-lab2-hl="${key}" style="cursor:pointer">
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" opacity="${dim}" stroke="${stroke}" stroke-width="${sw}"/>
          ${pat}
          <text x="${(x + w / 2).toFixed(1)}" y="${(y + h / 2 - 2).toFixed(1)}" fill="${isZero ? 'var(--muted)' : '#fff'}" font-family="AlgebraMath,serif" font-size="${w < 75 || h < 60 ? 15 : 20}" font-weight="800" text-anchor="middle">${label}</text>
          <text x="${(x + w / 2).toFixed(1)}" y="${(y + h / 2 + 16).toFixed(1)}" fill="${isZero ? 'var(--muted)' : 'rgba(255,255,255,0.86)'}" font-size="11" font-weight="600" text-anchor="middle">${sub}</text>
        </g>
      `;
    };

    // Subtle unit grid lines inside x^2 block
    let subGrid = '';
    for (let i = 1; i < c; i++) {
      const gx = ox + (w1 * i) / c;
      subGrid += `<line x1="${gx.toFixed(1)}" y1="${oy}" x2="${gx.toFixed(1)}" y2="${(oy + h1).toFixed(1)}" stroke="rgba(255,255,255,0.22)" stroke-dasharray="3 3"/>`;
    }
    for (let j = 1; j < a; j++) {
      const gy = oy + (h1 * j) / a;
      subGrid += `<line x1="${ox}" y1="${gy.toFixed(1)}" x2="${(ox + w1).toFixed(1)}" y2="${gy.toFixed(1)}" stroke="rgba(255,255,255,0.22)" stroke-dasharray="3 3"/>`;
    }

    return `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Пропорционалды аудан моделі">
        <defs>
          <pattern id="neg-stripe" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#fff" stroke-width="3"/>
          </pattern>
        </defs>
        <!-- Top side labels -->
        <text x="${(ox + w1 / 2).toFixed(1)}" y="28" fill="var(--ch2)" font-family="AlgebraMath,serif" font-size="17" font-weight="800" text-anchor="middle">${c === 1 ? 'x' : c + 'x'}</text>
        <text x="${(ox + w1 + w2 / 2).toFixed(1)}" y="28" fill="${d < 0 ? 'var(--warn)' : 'var(--ch2)'}" font-family="AlgebraMath,serif" font-size="17" font-weight="800" text-anchor="middle">${d >= 0 ? '+' + d : d}</text>
        <!-- Left side labels -->
        <text x="${ox - 14}" y="${(oy + h1 / 2 + 6).toFixed(1)}" fill="var(--ch1)" font-family="AlgebraMath,serif" font-size="17" font-weight="800" text-anchor="end">${a === 1 ? 'x' : a + 'x'}</text>
        <text x="${ox - 14}" y="${(oy + h1 + h2 / 2 + 6).toFixed(1)}" fill="${b < 0 ? 'var(--warn)' : 'var(--ch1)'}" font-family="AlgebraMath,serif" font-size="17" font-weight="800" text-anchor="end">${b >= 0 ? '+' + b : b}</text>

        ${quad('t1', ox, oy, w1 - 3, h1 - 3, t1, t1 === 1 ? 'x²' : t1 + 'x²', `${a}x · ${c}x`, '#5b46e8', '#b91c1c')}
        ${subGrid}
        ${quad('t2', ox + w1 + 3, oy, w2 - 3, h1 - 3, t2, t2 === 0 ? '0' : (t2 > 0 ? '+' : '') + (t2 === 1 ? '' : t2 === -1 ? '-' : t2) + 'x', `${a}x · (${d})`, '#0c9488', '#dc2626')}
        ${quad('t3', ox, oy + h1 + 3, w1 - 3, h2 - 3, t3, t3 === 0 ? '0' : (t3 > 0 ? '+' : '') + (t3 === 1 ? '' : t3 === -1 ? '-' : t3) + 'x', `(${b}) · ${c}x`, '#2b6de9', '#e11d48')}
        ${quad('t4', ox + w1 + 3, oy + h1 + 3, w2 - 3, h2 - 3, t4, (t4 > 0 ? '+' : '') + t4, `(${b}) · (${d})`, '#d97706', '#991b1b')}

        <text x="${ox}" y="${H - 8}" fill="var(--muted)" font-size="11">Штрихтелген блоктар — теріс мүшелер (таңбасы «−»). Ұяшықты басып ерекшеле!</text>
      </svg>
    `;
  }

  function getMissions() {
    const mid = st.a * st.d + st.b * st.c;
    const t4 = st.b * st.d;
    return [
      {
        id: 'zeroMid',
        short: 'Нөлдік диагональ',
        title: '$x$ мүшесін жою ($ad + bc = 0$)',
        hint: 'Аудан моделінде диагональдағы екі $x$-мүшесі бір-бірін жоятындай мәндер қой (мысалы $(x+3)(x-3)$).',
        check: () => st.tab === 'area' && mid === 0 && st.b !== 0
      },
      {
        id: 'negConst',
        short: 'Теріс бос мүше',
        title: 'Теріс бос мүше алу ($bd < 0$)',
        hint: '$b$ мен $d$ таңбалары қарама-қарсы болатын көбейтінді құрастыр.',
        check: () => st.tab === 'area' && t4 < 0
      },
      {
        id: 'factorOk',
        short: 'Жіктеу пазлы',
        title: 'Үшмүшені тіктөртбұрышқа жинау',
        hint: '«Жіктеу пазлы» режимінде кемінде 1 үшмүшені көбейткіштерге дәл жікте!',
        check: () => Object.keys(st.puzSolved).length >= 1
      }
    ];
  }

  function render(container, restoreFocusAttr) {
    const M = global.MathML.render;
    const I = global.Icons;

    // Check puzzle completion
    const curPuz = PUZZLES[st.puzIdx];
    const pA = st.fa * st.fc, pB = st.fa * st.fd + st.fb * st.fc, pC = st.fb * st.fd;
    const puzMatched = pA === curPuz.target[0] && pB === curPuz.target[1] && pC === curPuz.target[2];
    if (st.tab === 'factor' && puzMatched && !st.puzSolved[st.puzIdx]) {
      st.puzSolved[st.puzIdx] = true;
      if (global.FX) global.FX.soundCorrect();
    }

    const missions = getMissions();
    if (global.LabUI) global.LabUI.checkMissions(2, missions);

    let bodyHTML = '';

    if (st.tab === 'area') {
      const { a, b, c, d, hl } = st;
      const t1 = a * c, t2 = a * d, t3 = b * c, t4 = b * d, mid = t2 + t3;
      const leftExpr = `(${fmtBin(a, b)})(${fmtBin(c, d)})`;
      const expanded = `${fmtTerm(t1, 'x^2', true)}${fmtTerm(t2, 'x', false)}${fmtTerm(t3, 'x', false)}${fmtTerm(t4, '', false)}`;
      const polyParts = fmtPoly(t1, mid, t4);

      bodyHTML = `
        <div class="lab-layout">
          <div class="panel">
            <div class="panel-head">
              <h3>Пропорционалды аудан моделі</h3>
              <span class="tag" style="--accent:var(--ch2)">${M('$' + leftExpr + '$')}</span>
            </div>
            <div class="formula-banner" style="--accent:var(--ch2)">
              <div class="formula-banner-label">Көпмүшені көпмүшеге көбейту</div>
              ${global.MathML.expr(`${leftExpr} = ${expanded} = ${polyParts}`, true)}
            </div>
            ${buildProportionalSVG(a, b, c, d, hl)}
            <div class="note info" style="margin-top:12px">
              <div class="note-icon">${I.icon('hint', 20)}</div>
              <div class="note-body">
                ${M(`Диагональдағы екі ұқсас мүше: $${t2}x + (${t3}x) = ${mid}x$. ${mid === 0 ? '<b>Олар бірін-бірі толық жойды (нөлдік жұп)!</b>' : `Нәтижесінде стандарт түрдегі <b>$${polyParts}$</b> көпмүшесі шығады.`}`)}
              </div>
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>Коэффициенттерді басқару</h3>
              <button class="btn sm outline" id="lab2-reset">${I.icon('reset', 14)} Қалпына</button>
            </div>
            <div class="preset-strip">
              <span class="preset-label">Дайын:</span>
              <button class="preset-chip" data-lab2-pre="1:3:1:2">${M('$(x+3)(x+2)$')}</button>
              <button class="preset-chip" data-lab2-pre="1:3:1:-3">${M('$(x+3)(x-3)$')}</button>
              <button class="preset-chip" data-lab2-pre="2:-1:1:4">${M('$(2x-1)(x+4)$')}</button>
              <button class="preset-chip" data-lab2-pre="2:3:2:3">${M('$(2x+3)^2$')}</button>
            </div>
            ${[
              ['a', '1-жақша: $x$ коэффициенті ($a$)', 1, 5],
              ['b', '1-жақша: бос мүше ($b$)', -6, 6],
              ['c', '2-жақша: $x$ коэффициенті ($c$)', 1, 5],
              ['d', '2-жақша: бос мүше ($d$)', -6, 6]
            ].map(([k, lbl, min, max]) => `
              <div class="slider-control">
                <div class="slider-top"><span>${M(lbl)}</span><span class="slider-val">${st[k]}</span></div>
                <div class="slider-row">
                  <button class="slider-step" data-lab2-step="${k}:-1:${min}:${max}">−</button>
                  <input type="range" min="${min}" max="${max}" step="1" value="${st[k]}" data-lab2-key="${k}">
                  <button class="slider-step" data-lab2-step="${k}:1:${min}:${max}">+</button>
                </div>
              </div>
            `).join('')}

            <div class="props-grid">
              <div class="prop-card"><span>${M('$x^2$ коэфф.')}</span><b>${t1}</b></div>
              <div class="prop-card"><span>${M('$x$ коэфф.')}</span><b>${mid}</b></div>
              <div class="prop-card"><span>Бос мүше</span><b>${t4}</b></div>
              <div class="prop-card"><span>Дәрежесі</span><b>2</b></div>
            </div>
          </div>
        </div>
      `;
    } else if (st.tab === 'factor') {
      const targetStr = fmtPoly(...curPuz.target);
      const curStr = fmtPoly(pA, pB, pC);
      const curFact = `(${fmtBin(st.fa, st.fb)})(${fmtBin(st.fc, st.fd)})`;

      bodyHTML = `
        <div class="lab-layout">
          <div class="panel">
            <div class="panel-head">
              <h3>Көбейткіштерге жіктеу пазлы</h3>
              <span class="tag" style="--accent:var(--ch2)">${Object.keys(st.puzSolved).length} / ${PUZZLES.length} шешілді</span>
            </div>
            <div class="btn-row" style="margin-top:0;margin-bottom:12px">
              ${PUZZLES.map((p, i) => `
                <button class="btn sm ${i === st.puzIdx ? 'primary' : 'outline'}" data-lab2-puz="${i}">
                  ${st.puzSolved[i] ? '✓ ' : ''}${i + 1}-пазл
                </button>
              `).join('')}
            </div>
            <div class="formula-banner" style="--accent:${puzMatched ? 'var(--good)' : 'var(--ch2)'}">
              <div class="formula-banner-label">Мақсатты көпмүше — тіктөртбұрышқа жина!</div>
              ${global.MathML.expr(targetStr, true)}
            </div>
            ${buildProportionalSVG(st.fa, st.fb, st.fc, st.fd, null)}
            <div class="props-grid">
              <div class="prop-card"><span>Сенің нәтижең</span><b>${M(`$${curStr}$`)}</b></div>
              <div class="prop-card"><span>${M('$x^2$ сәйкестігі')}</span><b style="color:${pA === curPuz.target[0] ? 'var(--good)' : 'var(--warn)'}">${pA} / ${curPuz.target[0]} ${pA === curPuz.target[0] ? '✓' : '✕'}</b></div>
              <div class="prop-card"><span>${M('$x$ сәйкестігі')}</span><b style="color:${pB === curPuz.target[1] ? 'var(--good)' : 'var(--warn)'}">${pB} / ${curPuz.target[1]} ${pB === curPuz.target[1] ? '✓' : '✕'}</b></div>
              <div class="prop-card"><span>Бос мүше</span><b style="color:${pC === curPuz.target[2] ? 'var(--good)' : 'var(--warn)'}">${pC} / ${curPuz.target[2]} ${pC === curPuz.target[2] ? '✓' : '✕'}</b></div>
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>Қабырғаларын таңда</h3>
              <span class="tag" style="--accent:var(--ch2)">${curPuz.title}</span>
            </div>
            ${puzMatched ? `
              <div class="note good" style="margin-bottom:12px">
                <div class="note-icon">${I.icon('check', 20)}</div>
                <div class="note-body"><b>Тамаша! Дәл жіктедің:</b> ${M(`$${targetStr} = ${curFact}$`)}</div>
              </div>
            ` : `
              <div class="note info" style="margin-bottom:12px">
                <div class="note-icon">${I.icon('hint', 20)}</div>
                <div class="note-body"><b>Кеңес:</b> ${M(curPuz.hint)}</div>
              </div>
            `}
            ${[
              ['fa', '1-қабырға: $a$ ($ax + b$)', 1, 4],
              ['fb', '1-қабырға: $b$', -6, 6],
              ['fc', '2-қабырға: $c$ ($cx + d$)', 1, 4],
              ['fd', '2-қабырға: $d$', -6, 6]
            ].map(([k, lbl, min, max]) => `
              <div class="slider-control">
                <div class="slider-top"><span>${M(lbl)}</span><span class="slider-val">${st[k]}</span></div>
                <div class="slider-row">
                  <button class="slider-step" data-lab2-step="${k}:-1:${min}:${max}">−</button>
                  <input type="range" min="${min}" max="${max}" step="1" value="${st[k]}" data-lab2-key="${k}">
                  <button class="slider-step" data-lab2-step="${k}:1:${min}:${max}">+</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else {
      const z = st.zp;
      const net2 = z.px2 - z.nx2;
      const net1 = z.px - z.nx;
      const net0 = z.p1 - z.n1;
      const pairsCount = Math.min(z.px2, z.nx2) + Math.min(z.px, z.nx) + Math.min(z.p1, z.n1);
      const simp = fmtPoly(net2, net1, net0);

      const makeTiles = (key, cls, lbl, cnt) =>
        Array(cnt).fill(0).map(() => `<button class="zp-tile ${cls}" data-lab2-zprem="${key}" title="Басып алып таста">${lbl}</button>`).join('');

      bodyHTML = `
        <div class="lab-layout">
          <div class="panel">
            <div class="panel-head">
              <h3>Нөлдік жұптар және ұқсас мүшелер</h3>
              <span class="tag" style="--accent:var(--ch2)">${pairsCount} нөлдік жұп</span>
            </div>
            <div class="formula-banner" style="--accent:var(--ch2)">
              <div class="formula-banner-label">Ықшамдалған стандарт түрі</div>
              ${global.MathML.expr(simp, true)}
            </div>
            <div class="zp-tray">
              ${makeTiles('px2', 'px2', '+x²', z.px2)}
              ${makeTiles('nx2', 'nx2', '−x²', z.nx2)}
              ${makeTiles('px', 'px', '+x', z.px)}
              ${makeTiles('nx', 'nx', '−x', z.nx)}
              ${makeTiles('p1', 'p1', '+1', z.p1)}
              ${makeTiles('n1', 'n1', '−1', z.n1)}
              ${(z.px2 + z.nx2 + z.px + z.nx + z.p1 + z.n1 === 0) ? '<span style="color:var(--muted)">Тақта бос (мәні = 0). Оң жақтан плитка қос!</span>' : ''}
            </div>
            <div class="btn-row">
              <button class="btn primary" id="lab2-annihilate" ${pairsCount === 0 ? 'disabled' : ''}>⚡ Нөлдік жұптарды жою (${pairsCount})</button>
              <button class="btn outline" id="lab2-zpclear">${I.icon('reset', 14)} Тазалау</button>
            </div>
            ${st.zpMsg ? `<div class="note good"><div class="note-icon">${I.icon('check', 19)}</div><div class="note-body">${M(st.zpMsg)}</div></div>` : ''}
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>Плитка қосу (+ / −)</h3>
            </div>
            <p style="font-size:.86rem;color:var(--muted);margin-bottom:12px">
              Қарама-қарсы екі плитка (${M('$+x^2$')} пен ${M('$-x^2$')}, ${M('$+x$')} пен ${M('$-x$')}, ${M('$+1$')} пен ${M('$-1$')}) бірігіп <b>нөлдік жұп (${M('$0$')})</b> құрайды!
            </p>
            <div class="btn-row" style="margin-top:0">
              <button class="btn sm primary" data-lab2-zpadd="px2">+x² қосу</button>
              <button class="btn sm outline" data-lab2-zpadd="nx2">−x² қосу</button>
              <button class="btn sm primary" data-lab2-zpadd="px">+x қосу</button>
              <button class="btn sm outline" data-lab2-zpadd="nx">−x қосу</button>
              <button class="btn sm primary" data-lab2-zpadd="p1">+1 қосу</button>
              <button class="btn sm outline" data-lab2-zpadd="n1">−1 қосу</button>
            </div>
            <div class="preset-strip" style="margin-top:14px">
              <span class="preset-label">Мысалдар:</span>
              <button class="preset-chip" data-lab2-zppre="1">${M('$(2x^2-3x+4)+(-x^2+3x-2)$')}</button>
              <button class="preset-chip" data-lab2-zppre="2">${M('$(3x^2+2x-5)+(-2x^2-4x+3)$')}</button>
            </div>
            <div class="props-grid">
              <div class="prop-card"><span>${M('$x^2$ балансы')}</span><b>${z.px2} − ${z.nx2} = ${net2}</b></div>
              <div class="prop-card"><span>${M('$x$ балансы')}</span><b>${z.px} − ${z.nx} = ${net1}</b></div>
              <div class="prop-card"><span>Бірлік балансы</span><b>${z.p1} − ${z.n1} = ${net0}</b></div>
            </div>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="lab-mode-bar" style="--accent:var(--ch2)">
        <button class="lab-mode-btn ${st.tab === 'area' ? 'active' : ''}" data-lab2-tab="area">${I.icon('poly', 16)} Пропорционалды аудан моделі</button>
        <button class="lab-mode-btn ${st.tab === 'factor' ? 'active' : ''}" data-lab2-tab="factor">${I.icon('target', 16)} Жіктеу пазлы (6 есеп)</button>
        <button class="lab-mode-btn ${st.tab === 'zeropair' ? 'active' : ''}" data-lab2-tab="zeropair">${I.icon('zap', 16)} Нөлдік жұптар</button>
      </div>
      ${bodyHTML}
      ${global.LabUI ? global.LabUI.renderMissions(2, missions, 'var(--ch2)') : ''}
    `;

    container.querySelectorAll('[data-lab2-tab]').forEach((b) => {
      b.onclick = () => { st.tab = b.dataset.lab2Tab; st.hl = null; render(container); };
    });
    container.querySelectorAll('[data-lab2-hl]').forEach((g) => {
      g.onclick = () => { const k = g.dataset.lab2Hl; st.hl = st.hl === k ? null : k; render(container); };
    });
    container.querySelectorAll('[data-lab2-key]').forEach((el) => {
      el.oninput = () => {
        const k = el.dataset.lab2Key;
        st[k] = Number(el.value);
        render(container, `[data-lab2-key="${k}"]`);
      };
    });
    container.querySelectorAll('[data-lab2-step]').forEach((b) => {
      b.onclick = () => {
        const [k, delta, mn, mx] = b.dataset.lab2Step.split(':');
        st[k] = Math.max(Number(mn), Math.min(Number(mx), st[k] + Number(delta)));
        render(container);
      };
    });
    container.querySelectorAll('[data-lab2-pre]').forEach((b) => {
      b.onclick = () => {
        const [a, bb, c, d] = b.dataset.lab2Pre.split(':').map(Number);
        st.a = a; st.b = bb; st.c = c; st.d = d; st.hl = null;
        render(container);
      };
    });
    const resetBtn = container.querySelector('#lab2-reset');
    if (resetBtn) resetBtn.onclick = () => { st.a = 2; st.b = 3; st.c = 1; st.d = 4; st.hl = null; render(container); };

    container.querySelectorAll('[data-lab2-puz]').forEach((b) => {
      b.onclick = () => { st.puzIdx = Number(b.dataset.lab2Puz); st.fa = 1; st.fb = 1; st.fc = 1; st.fd = 1; render(container); };
    });

    // Zero-pair controls
    container.querySelectorAll('[data-lab2-zpadd]').forEach((b) => {
      b.onclick = () => { const k = b.dataset.lab2Zpadd; if (st.zp[k] < 6) st.zp[k]++; st.zpMsg = ''; render(container); };
    });
    container.querySelectorAll('[data-lab2-zprem]').forEach((b) => {
      b.onclick = () => { const k = b.dataset.lab2Zprem; if (st.zp[k] > 0) st.zp[k]--; st.zpMsg = ''; render(container); };
    });
    const annBtn = container.querySelector('#lab2-annihilate');
    if (annBtn) annBtn.onclick = () => {
      const p2 = Math.min(st.zp.px2, st.zp.nx2);
      const p1 = Math.min(st.zp.px, st.zp.nx);
      const p0 = Math.min(st.zp.p1, st.zp.n1);
      st.zp.px2 -= p2; st.zp.nx2 -= p2;
      st.zp.px -= p1; st.zp.nx -= p1;
      st.zp.p1 -= p0; st.zp.n1 -= p0;
      st.zpMsg = `${p2 + p1 + p0} нөлдік жұп жойылды! Қалған плиткалар — ең ықшам стандарт түр.`;
      if (global.FX) global.FX.soundCorrect();
      render(container);
    };
    const clBtn = container.querySelector('#lab2-zpclear');
    if (clBtn) clBtn.onclick = () => { st.zp = { px2: 0, nx2: 0, px: 0, nx: 0, p1: 0, n1: 0 }; st.zpMsg = ''; render(container); };
    container.querySelectorAll('[data-lab2-zppre]').forEach((b) => {
      b.onclick = () => {
        if (b.dataset.lab2Zppre === '1') st.zp = { px2: 2, nx2: 1, px: 3, nx: 3, p1: 4, n1: 2 };
        else st.zp = { px2: 3, nx2: 2, px: 2, nx: 4, p1: 3, n1: 5 };
        st.zpMsg = '';
        render(container);
      };
    });

    if (restoreFocusAttr) {
      const el = container.querySelector(restoreFocusAttr);
      if (el) el.focus();
    }
  }

  global.Labs[2] = { title: 'Алгебралық плиткалар және жіктеу пазлы', render };
})(window);
