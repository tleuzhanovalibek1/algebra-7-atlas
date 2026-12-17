/* ==========================================================================
   Lab 1 (v2.0): Дәреже конструкторы, Өсу графигі, Соңғы цифр дөңгелегі & 10ⁿ Ғарыш зумы
   ========================================================================== */
(function (global) {
  'use strict';
  global.Labs = global.Labs || {};

  const COSMIC_SCALE = [
    { exp: -16, label: 'Протон радиусы', mant: '8,4', val: '8,4 \\cdot 10^{-16}\\text{ м}', desc: 'Атом ядросының ең кіші бөлшектерінің бірі.', color: '#ec4899' },
    { exp: -10, label: 'Сутегі атомы', mant: '1,0', val: '1,0 \\cdot 10^{-10}\\text{ м}', desc: 'Бір миллиметрде 10 миллион атом сыяды.', color: '#a855f7' },
    { exp: -7,  label: 'Вирус өлшемі', mant: '1,2', val: '1,2 \\cdot 10^{-7}\\text{ м}', desc: 'Тек электронды микроскоппен ғана көрінеді.', color: '#6366f1' },
    { exp: -5,  label: 'Шаштың қалыңдығы', mant: '7,0', val: '7,0 \\cdot 10^{-5}\\text{ м}', desc: 'Адам шашының орташа диаметрі ($0,07$ мм).', color: '#3b82f6' },
    { exp: 0,   label: 'Адам бойы', mant: '1,7', val: '1,7 \\cdot 10^{0}\\text{ м}', desc: '$10^0 = 1$ — біздің күнделікті өлшем әлеміміз.', color: '#14b8a6' },
    { exp: 1,   label: 'Бәйтерек биіктігі', mant: '9,7', val: '9,7 \\cdot 10^{1}\\text{ м}', desc: 'Астананың символы — $97$ метр (Қазақстан).', color: '#10b981' },
    { exp: 3,   label: 'Хан Тәңірі шыңы', mant: '7,01', val: '7,01 \\cdot 10^{3}\\text{ м}', desc: 'Қазақстанның ең биік нүктесі ($7010$ м).', color: '#84cc16' },
    { exp: 6,   label: 'Қазақстан ені', mant: '3,0', val: '3,0 \\cdot 10^{6}\\text{ м}', desc: 'Батыстан шығысқа қарай $3\\,000$ км.', color: '#eab308' },
    { exp: 7,   label: 'Жер диаметрі', mant: '1,27', val: '1,27 \\cdot 10^{7}\\text{ м}', desc: 'Шамамен $12\\,742$ км.', color: '#f97316' },
    { exp: 11,  label: 'Жер — Күн', mant: '1,495', val: '1,495 \\cdot 10^{11}\\text{ м}', desc: '$149,5$ млн км (Шыныбеков 2025, 35-бет).', color: '#ef4444' },
    { exp: 21,  label: 'Құс жолы', mant: '1,0', val: '1,0 \\cdot 10^{21}\\text{ м}', desc: 'Жарық $100\\,000$ жылда жүріп өтетін галактика!', color: '#8b5cf6' },
    { exp: 26,  label: 'Бақыланатын Ғалам', mant: '8,8', val: '8,8 \\cdot 10^{26}\\text{ м}', desc: 'Адамзат зерттеген ғарыштың диаметрі.', color: '#5b46e8' }
  ];

  const CONV_PRESETS = [
    { label: 'Жарық жылдамдығы', val: '300000000' },
    { label: 'Жер — Күн (км)', val: '149500000' },
    { label: 'Қазақстан халқы', val: '20200000' },
    { label: 'Қызыл қан жасушасы', val: '0,0000075' },
    { label: 'Атом өлшемі (см)', val: '0,00000001' }
  ];

  let st = {
    tab: 'laws', // laws | cycle | cosmic
    base: 2,
    baseB: 3,
    m: 3,
    n: 2,
    op: 'mul', // mul | div | pow | prod | frac
    scaleIdx: 5,
    convInput: '149500000',
    digitBase: 7,
    digitExp: 100,
    spinning: false
  };

  let spinTimer = null;

  function stopSpin() {
    if (spinTimer) {
      clearInterval(spinTimer);
      spinTimer = null;
    }
    st.spinning = false;
  }

  function registerCleanup() {
    const prev = global.Labs.cleanup;
    global.Labs.cleanup = function () {
      stopSpin();
      if (prev && prev !== global.Labs.cleanup) prev();
    };
  }
  registerCleanup();

  function formatBigInt(val) {
    return String(val).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
  }

  function getCycle(base) {
    const d = Math.abs(base) % 10;
    const cycle = [];
    let cur = d;
    while (!cycle.includes(cur)) {
      cycle.push(cur);
      cur = (cur * d) % 10;
    }
    return cycle;
  }

  function buildFactorBlocks() {
    const { base, baseB, m, n, op } = st;
    const M = global.MathML.render;
    const clamp = (k) => Math.min(Math.abs(k), 7);

    if (op === 'mul' && m >= 0 && n >= 0) {
      const aBlocks = m === 0 ? '<span class="f-block alt">1</span>' : Array(clamp(m)).fill(`<span class="f-block">${base}</span>`).join('');
      const bBlocks = n === 0 ? '<span class="f-block alt">1</span>' : Array(clamp(n)).fill(`<span class="f-block alt">${base}</span>`).join('');
      return `
        <div class="factor-visual">
          <div style="font-size:.8rem;color:var(--muted);font-weight:700;margin-bottom:6px">Көбейткіштер саны қосылады (${m} + ${n} = ${m + n} дана)</div>
          <div class="factor-blocks">${aBlocks}<span class="f-op">×</span>${bBlocks}</div>
        </div>
      `;
    }

    if (op === 'div' && m >= 0 && n >= 0) {
      const common = Math.min(m, n);
      const numArr = [];
      const denArr = [];
      for (let i = 0; i < clamp(m); i++) numArr.push(`<span class="f-block ${i < common ? 'cancelled' : ''}">${base}</span>`);
      for (let i = 0; i < clamp(n); i++) denArr.push(`<span class="f-block ${i < common ? 'cancelled' : 'inv'}">${base}</span>`);
      if (!numArr.length) numArr.push('<span class="f-block alt">1</span>');
      if (!denArr.length) denArr.push('<span class="f-block alt">1</span>');
      const note = m === n
        ? 'Барлық көбейткіш қысқарды → нәтиже 1!'
        : m > n
        ? `${common} жұп қысқарды, алымда ${m - n} көбейткіш қалды`
        : `${common} жұп қысқарды, бөлімде ${n - m} көбейткіш қалды (теріс көрсеткіш!)`;
      return `
        <div class="factor-visual">
          <div style="font-size:.8rem;color:var(--muted);font-weight:700;margin-bottom:6px">${note}</div>
          <div class="factor-blocks">${numArr.join('')}</div>
          <div class="f-frac-line"></div>
          <div class="factor-blocks">${denArr.join('')}</div>
        </div>
      `;
    }

    if (op === 'pow' && m >= 1 && n >= 1 && m * n <= 12) {
      const groups = [];
      for (let g = 0; g < n; g++) {
        const inner = Array(m).fill(`<span class="f-block ${g % 2 ? 'alt' : ''}">${base}</span>`).join('');
        groups.push(`<span style="display:inline-flex;gap:4px;padding:4px 6px;border-radius:10px;border:1.5px dashed var(--line-strong)">${inner}</span>`);
      }
      return `
        <div class="factor-visual">
          <div style="font-size:.8rem;color:var(--muted);font-weight:700;margin-bottom:6px">${n} топ × ${m} көбейткіш = барлығы ${m * n} дана</div>
          <div class="factor-blocks">${groups.join('<span class="f-op">×</span>')}</div>
        </div>
      `;
    }

    if (op === 'prod' && n >= 1 && n <= 5) {
      const pairs = Array(n).fill(`<span class="f-block">${base}</span><span class="f-block alt">${baseB}</span>`).join('<span class="f-op">·</span>');
      return `
        <div class="factor-visual">
          <div style="font-size:.8rem;color:var(--muted);font-weight:700;margin-bottom:6px">${M(`Әр көбейткіш $${n}$-дәрежеге шығарылады`)}</div>
          <div class="factor-blocks">${pairs}</div>
        </div>
      `;
    }

    if (op === 'frac') {
      const absN = clamp(n);
      const flipped = n < 0;
      const topVal = flipped ? baseB : base;
      const botVal = flipped ? base : baseB;
      if (n === 0) {
        return `<div class="factor-visual"><b>${M(`Кез келген нөлден өзге бөлшектің $0$-дәрежесі $1$-ге тең!`)}</b></div>`;
      }
      return `
        <div class="factor-visual">
          <div style="font-size:.8rem;color:var(--muted);font-weight:700;margin-bottom:6px">${flipped ? 'Теріс дәреже бөлшекті төңкереді!' : `Алым да, бөлім де ${absN}-дәрежеге шығарылады`}</div>
          <div class="factor-blocks">${Array(absN).fill(`<span class="f-block ${flipped ? 'inv' : ''}">${topVal}</span>`).join('')}</div>
          <div class="f-frac-line"></div>
          <div class="factor-blocks">${Array(absN).fill(`<span class="f-block alt">${botVal}</span>`).join('')}</div>
        </div>
      `;
    }

    // Fallback negative exponent mirror
    const resExp = op === 'mul' ? m + n : op === 'div' ? m - n : m * n;
    if (resExp < 0) {
      const k = clamp(resExp);
      return `
        <div class="factor-visual">
          <div style="font-size:.8rem;color:var(--warn);font-weight:700;margin-bottom:6px">Теріс көрсеткіш айнасы: негіз бөлімге түседі!</div>
          <div class="factor-blocks"><span class="f-block alt">1</span></div>
          <div class="f-frac-line"></div>
          <div class="factor-blocks">${Array(k).fill(`<span class="f-block inv">${base}</span>`).join('')}${Math.abs(resExp) > 7 ? '<span class="f-op">…</span>' : ''}</div>
        </div>
      `;
    }
    if (resExp === 0) {
      return `<div class="factor-visual"><b style="color:var(--good)">${M(`Нөлдік дәреже: $${base}^0 = 1$`)}</b></div>`;
    }
    return '';
  }

  function buildGrowthSVG(base) {
    const W = 460, H = 200, padL = 48, padR = 20, padT = 22, padB = 34;
    const xs = [0, 1, 2, 3, 4, 5];
    const expVals = xs.map((x) => Math.pow(base, x));
    const linVals = xs.map((x) => base * x);
    const maxY = Math.max(expVals[expVals.length - 1], 10);

    const X = (i) => padL + ((W - padL - padR) * i) / (xs.length - 1);
    const Y = (v) => H - padB - ((H - padT - padB) * v) / maxY;

    let grid = '';
    for (let k = 0; k <= 4; k++) {
      const v = Math.round((maxY * k) / 4);
      const y = Y(v);
      grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--line)" stroke-width="1"/>`;
      grid += `<text x="${padL - 7}" y="${y + 4}" fill="var(--muted)" font-size="10" text-anchor="end">${v}</text>`;
    }

    const expPath = expVals.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join(' ');
    const linPath = linVals.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join(' ');

    const dots = xs.map((x, i) => `
      <circle cx="${X(i)}" cy="${Y(expVals[i])}" r="4.5" fill="#5b46e8" stroke="#fff" stroke-width="1.6"/>
      <text x="${X(i)}" y="${Math.max(13, Y(expVals[i]) - 9)}" fill="#5b46e8" font-size="10" font-weight="700" text-anchor="middle">${expVals[i]}</text>
      <circle cx="${X(i)}" cy="${Y(linVals[i])}" r="3.5" fill="#0c9488"/>
      <text x="${X(i)}" y="${H - 12}" fill="var(--muted)" font-size="11" text-anchor="middle">x=${x}</text>
    `).join('');

    return `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Дәрежелік және сызықтық өсу салыстырмасы">
        ${grid}
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--muted)" stroke-width="1.6"/>
        <path d="${linPath}" fill="none" stroke="#0c9488" stroke-width="2.5" stroke-dasharray="5 4"/>
        <path d="${expPath}" fill="none" stroke="#5b46e8" stroke-width="3.2" stroke-linejoin="round"/>
        ${dots}
      </svg>
    `;
  }

  function buildCycleWheelSVG(cycle, activeIdx) {
    const W = 320, H = 260, cx = 160, cy = 130, R = 82;
    const len = cycle.length;
    const nodes = cycle.map((dig, i) => {
      const ang = -Math.PI / 2 + (2 * Math.PI * i) / len;
      return { dig, i, x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang) };
    });

    let arrows = '';
    if (len > 1) {
      for (let i = 0; i < len; i++) {
        const a = nodes[i];
        const b = nodes[(i + 1) % len];
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist, uy = dy / dist;
        const sx = a.x + ux * 28, sy = a.y + uy * 28;
        const ex = b.x - ux * 30, ey = b.y - uy * 30;
        const isLit = i === activeIdx;
        arrows += `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${isLit ? '#5b46e8' : 'var(--line-strong)'}" stroke-width="${isLit ? 3.2 : 2}" marker-end="url(#cyc-arr)"/>`;
      }
    }

    const circles = nodes.map((nd) => {
      const active = nd.i === activeIdx;
      return `
        <g>
          ${active ? `<circle cx="${nd.x.toFixed(1)}" cy="${nd.y.toFixed(1)}" r="31" fill="rgba(91,70,232,0.16)"/>` : ''}
          <circle cx="${nd.x.toFixed(1)}" cy="${nd.y.toFixed(1)}" r="24" fill="${active ? '#5b46e8' : 'var(--surface)'}" stroke="${active ? '#5b46e8' : 'var(--line-strong)'}" stroke-width="2.5"/>
          <text x="${nd.x.toFixed(1)}" y="${(nd.y + 7).toFixed(1)}" fill="${active ? '#fff' : 'var(--ink)'}" font-size="20" font-weight="800" text-anchor="middle">${nd.dig}</text>
          <text x="${nd.x.toFixed(1)}" y="${(nd.y + 39).toFixed(1)}" fill="var(--muted)" font-size="10" font-weight="700" text-anchor="middle">${nd.i + 1}-қадам</text>
        </g>
      `;
    }).join('');

    return `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Соңғы цифр циклі дөңгелегі">
        <defs>
          <marker id="cyc-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)"/>
          </marker>
        </defs>
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 4"/>
        ${arrows}
        ${circles}
        <text x="${cx}" y="${cy - 4}" fill="var(--muted)" font-size="11" font-weight="700" text-anchor="middle">Период</text>
        <text x="${cx}" y="${cy + 16}" fill="var(--ch1)" font-size="18" font-weight="800" text-anchor="middle">L = ${len}</text>
      </svg>
    `;
  }

  function buildCosmicSVG(sc, idx) {
    const W = 440, H = 220, cx = 220, cy = 110;
    const ratio = idx / (COSMIC_SCALE.length - 1);
    const r = 18 + ratio * 72;
    return `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" style="background:radial-gradient(circle at 50% 50%, #1d164e 0%, #0d0b26 100%);border-color:#2b2566" role="img" aria-label="Ғарыштық масштаб визуализациясы">
        <circle cx="${cx}" cy="${cy}" r="94" fill="none" stroke="rgba(255,255,255,0.1)" stroke-dasharray="4 4"/>
        <circle cx="${cx}" cy="${cy}" r="64" fill="none" stroke="rgba(255,255,255,0.12)" stroke-dasharray="4 4"/>
        <circle cx="${cx}" cy="${cy}" r="34" fill="none" stroke="rgba(255,255,255,0.14)"/>
        <line x1="20" y1="${cy}" x2="${W - 20}" y2="${cy}" stroke="rgba(255,255,255,0.08)"/>
        <line x1="${cx}" y1="14" x2="${cx}" y2="${H - 14}" stroke="rgba(255,255,255,0.08)"/>
        <circle cx="${cx}" cy="${cy}" r="${(r + 12).toFixed(1)}" fill="${sc.color}" opacity="0.18"/>
        <circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="${sc.color}" opacity="0.88" stroke="#fff" stroke-width="2"/>
        <text x="${cx}" y="${cy + 5}" fill="#fff" font-size="15" font-weight="800" text-anchor="middle">10^(${sc.exp})</text>
        <text x="18" y="26" fill="rgba(255,255,255,0.75)" font-size="12" font-weight="700">${sc.label}</text>
        <text x="${W - 18}" y="26" fill="#9bf8eb" font-size="12" font-weight="700" text-anchor="end">Реті: n = ${sc.exp}</text>
        <text x="18" y="${H - 12}" fill="rgba(255,255,255,0.55)" font-size="11">Микроәлем (10⁻¹⁶ м)</text>
        <text x="${W - 18}" y="${H - 12}" fill="rgba(255,255,255,0.55)" font-size="11" text-anchor="end">Макроәлем (10²⁶ м)</text>
      </svg>
    `;
  }

  function convertToStandardForm(raw) {
    const cleaned = String(raw || '').trim().replace(/\s+/g, '').replace(',', '.');
    const num = Number(cleaned);
    if (!cleaned || !Number.isFinite(num) || num === 0) {
      return { ok: false, msg: 'Нөлден өзге оң немесе теріс сан енгіз (мысалы: 149500000 немесе 0,00045).' };
    }
    const sign = num < 0 ? '-' : '';
    const abs = Math.abs(num);
    const exp = Math.floor(Math.log10(abs));
    const mant = Number((abs / Math.pow(10, exp)).toPrecision(6));
    const mantStr = String(mant).replace('.', ',');
    const dir = exp > 0 ? `солға ${exp} орын` : exp < 0 ? `оңға ${-exp} орын` : 'жылжымайды (0 орын)';
    return {
      ok: true,
      tex: `${sign}${mantStr} \\cdot 10^{${exp}}`,
      mant: `${sign}${mantStr}`,
      exp,
      dir
    };
  }

  function getMissions() {
    const resExp = st.op === 'mul' ? st.m + st.n : st.op === 'div' ? st.m - st.n : st.op === 'pow' ? st.m * st.n : st.n;
    const cyc = getCycle(st.digitBase);
    return [
      {
        id: 'zero',
        short: 'Нөлдік дәреже',
        title: 'Нөлдік дәреже алу ($a^0 = 1$)',
        hint: 'Дәреже конструкторында нәтиже көрсеткіші $0$ болатындай $m$ мен $n$ таңда.',
        check: () => st.tab === 'laws' && resExp === 0
      },
      {
        id: 'neg',
        short: 'Теріс көрсеткіш',
        title: 'Теріс дәреже айнасын ашу ($a^{-k}$)',
        hint: 'Нәтиже көрсеткіші теріс ($< 0$) болатын өрнек құрастыр.',
        check: () => st.tab === 'laws' && resExp < 0
      },
      {
        id: 'cycle4',
        short: 'Соңғы цифр циклі',
        title: '4-периодты циклді зерттеу',
        hint: '«Соңғы цифр дөңгелегі» бөлімінде периоды $4$ болатын негіздің ($2,3,7,8$) $n \\ge 50$ дәрежесін көр.',
        check: () => st.tab === 'cycle' && cyc.length === 4 && st.digitExp >= 50
      }
    ];
  }

  function render(container, restoreFocusAttr) {
    const M = global.MathML.render;
    const I = global.Icons;
    const missions = getMissions();
    if (global.LabUI) global.LabUI.checkMissions(1, missions);

    let bodyHTML = '';

    if (st.tab === 'laws') {
      const { base, baseB, m, n, op } = st;
      let resExp = op === 'mul' ? m + n : op === 'div' ? m - n : op === 'pow' ? m * n : n;
      let formulaStr = '';
      let exactVal = '';

      if (op === 'mul') {
        formulaStr = `${base}^{${m}} \\cdot ${base}^{${n}} = ${base}^{${m} + (${n})} = ${base}^{${resExp}}`;
      } else if (op === 'div') {
        formulaStr = `\\frac{${base}^{${m}}}{${base}^{${n}}} = ${base}^{${m} - (${n})} = ${base}^{${resExp}}`;
      } else if (op === 'pow') {
        formulaStr = `\\left(${base}^{${m}}\\right)^{${n}} = ${base}^{${m} \\cdot (${n})} = ${base}^{${resExp}}`;
      } else if (op === 'prod') {
        formulaStr = `(${base} \\cdot ${baseB})^{${n}} = ${base}^{${n}} \\cdot ${baseB}^{${n}}`;
      } else {
        formulaStr = n < 0
          ? `\\left(\\frac{${base}}{${baseB}}\\right)^{${n}} = \\left(\\frac{${baseB}}{${base}}\\right)^{${-n}} = \\frac{${baseB}^{${-n}}}{${base}^{${-n}}}`
          : `\\left(\\frac{${base}}{${baseB}}\\right)^{${n}} = \\frac{${base}^{${n}}}{${baseB}^{${n}}}`;
      }

      if (op === 'prod') {
        if (n >= 0 && n <= 6) exactVal = formatBigInt(Math.pow(base * baseB, n));
        else if (n < 0 && n >= -4) exactVal = `\\frac{1}{${formatBigInt(Math.pow(base * baseB, -n))}}`;
      } else if (op === 'frac') {
        if (n === 0) exactVal = '1';
        else if (n > 0 && n <= 6) exactVal = `\\frac{${formatBigInt(Math.pow(base, n))}}{${formatBigInt(Math.pow(baseB, n))}}`;
        else if (n < 0 && n >= -5) exactVal = `\\frac{${formatBigInt(Math.pow(baseB, -n))}}{${formatBigInt(Math.pow(base, -n))}}`;
      } else {
        if (resExp >= 0 && resExp <= 12) exactVal = formatBigInt(Math.pow(base, resExp));
        else if (resExp < 0 && resExp >= -9) exactVal = `\\frac{1}{${formatBigInt(Math.pow(base, -resExp))}}`;
      }

      const fullBanner = exactVal ? `${formulaStr} = ${exactVal}` : formulaStr;
      const showB = op === 'prod' || op === 'frac';

      bodyHTML = `
        <div class="lab-layout">
          <div class="panel">
            <div class="panel-head">
              <h3>Дәреже қасиеттерінің тірі визуализаторы</h3>
              <span class="tag" style="--accent:var(--ch1)">5 қасиет</span>
            </div>
            <div class="btn-row" style="margin-top:0;margin-bottom:12px">
              <button class="btn sm ${op === 'mul' ? 'primary' : 'outline'}" data-lab1-op="mul">${M('$a^m \\cdot a^n$')}</button>
              <button class="btn sm ${op === 'div' ? 'primary' : 'outline'}" data-lab1-op="div">${M('$a^m : a^n$')}</button>
              <button class="btn sm ${op === 'pow' ? 'primary' : 'outline'}" data-lab1-op="pow">${M('$(a^m)^n$')}</button>
              <button class="btn sm ${op === 'prod' ? 'primary' : 'outline'}" data-lab1-op="prod">${M('$(a \\cdot b)^n$')}</button>
              <button class="btn sm ${op === 'frac' ? 'primary' : 'outline'}" data-lab1-op="frac">${M('$(a/b)^n$')}</button>
            </div>
            <div class="formula-banner" style="--accent:var(--ch1)">
              <div class="formula-banner-label">Амал нәтижесі</div>
              ${global.MathML.expr(fullBanner, true)}
            </div>
            ${buildFactorBlocks()}

            <div style="margin-top:14px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:.84rem;font-weight:700">
                <span>${M(`Дәрежелік өсу ($y = ${base}^x$) vs Сызықтық ($y = ${base}x$)`)}</span>
                <span style="color:var(--ch1)">${M(`$${base}^5 = ${Math.pow(base, 5)}$`)}</span>
              </div>
              ${buildGrowthSVG(base)}
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>Параметрлерді басқару</h3>
              <button class="btn sm outline" id="lab1-reset">${I.icon('reset', 14)} Қалпына</button>
            </div>
            <div class="preset-strip">
              <span class="preset-label">Тәжірибе:</span>
              <button class="preset-chip" data-lab1-preset="zero">${M('$2^4 : 2^4 = 1$')}</button>
              <button class="preset-chip" data-lab1-preset="neg">${M('$2^2 : 2^5 = 2^{-3}$')}</button>
              <button class="preset-chip" data-lab1-preset="flip">${M('$(2/3)^{-2}$')}</button>
            </div>
            <div class="slider-control">
              <div class="slider-top"><span>Негізі ${M('$a$')}</span><span class="slider-val">${base}</span></div>
              <div class="slider-row">
                <button class="slider-step" data-lab1-step="base:-1">−</button>
                <input type="range" min="2" max="9" step="1" value="${base}" data-lab1-range="base">
                <button class="slider-step" data-lab1-step="base:1">+</button>
              </div>
            </div>
            ${showB ? `
              <div class="slider-control">
                <div class="slider-top"><span>Екінші негіз ${M('$b$')}</span><span class="slider-val">${baseB}</span></div>
                <div class="slider-row">
                  <button class="slider-step" data-lab1-step="baseB:-1">−</button>
                  <input type="range" min="2" max="7" step="1" value="${baseB}" data-lab1-range="baseB">
                  <button class="slider-step" data-lab1-step="baseB:1">+</button>
                </div>
              </div>
            ` : `
              <div class="slider-control">
                <div class="slider-top"><span>Бірінші көрсеткіш ${M('$m$')}</span><span class="slider-val">${m}</span></div>
                <div class="slider-row">
                  <button class="slider-step" data-lab1-step="m:-1">−</button>
                  <input type="range" min="-4" max="6" step="1" value="${m}" data-lab1-range="m">
                  <button class="slider-step" data-lab1-step="m:1">+</button>
                </div>
              </div>
            `}
            <div class="slider-control">
              <div class="slider-top"><span>${showB ? M('Дәреже көрсеткіші $n$') : M('Екінші көрсеткіш $n$')}</span><span class="slider-val">${n}</span></div>
              <div class="slider-row">
                <button class="slider-step" data-lab1-step="n:-1">−</button>
                <input type="range" min="-4" max="6" step="1" value="${n}" data-lab1-range="n">
                <button class="slider-step" data-lab1-step="n:1">+</button>
              </div>
            </div>

            <div class="props-grid">
              <div class="prop-card"><span>Қорытынды көрсеткіш</span><b>${M(`$${resExp}$`)}</b></div>
              <div class="prop-card"><span>Таңбасы</span><b>${resExp > 0 ? 'Оң (бүтін сан)' : resExp === 0 ? 'Нөл (мәні = 1)' : 'Теріс (жай бөлшек)'}</b></div>
            </div>
          </div>
        </div>
      `;
    } else if (st.tab === 'cycle') {
      const cycle = getCycle(st.digitBase);
      const rem = st.digitExp % cycle.length;
      const activeIdx = (rem === 0 ? cycle.length : rem) - 1;
      const lastDigit = cycle[activeIdx];
      const quot = Math.floor(st.digitExp / cycle.length);

      bodyHTML = `
        <div class="lab-layout">
          <div class="panel">
            <div class="panel-head">
              <h3>Соңғы цифр цикл дөңгелегі</h3>
              <span class="tag" style="--accent:var(--ch1)">Yelemesov · §1.4</span>
            </div>
            <div class="formula-banner" style="--accent:var(--ch1)">
              <div class="formula-banner-label">${M(`$${st.digitBase}^{${st.digitExp}}$ санының соңғы цифры`)}</div>
              <div style="font-size:2.2rem;font-weight:800;color:var(--ch1);line-height:1.1">${lastDigit}</div>
            </div>
            ${buildCycleWheelSVG(cycle, activeIdx)}
            <div class="btn-row" style="justify-content:center">
              <button class="btn sm primary" id="lab1-spin-toggle">${st.spinning ? '⏸ Тоқтату' : '▶ Авто-айналдыру'}</button>
              <button class="btn sm soft" id="lab1-step-exp">+1 қадам (${M(`$${st.digitBase}^{${st.digitExp + 1}}$`)})</button>
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>Цикл параметрлері</h3>
              <span class="tag" style="--accent:var(--ch1)">L = ${cycle.length}</span>
            </div>
            <div class="preset-strip">
              <span class="preset-label">Есептер:</span>
              <button class="preset-chip" data-lab1-cyc="7:100">${M('$7^{100}$')}</button>
              <button class="preset-chip" data-lab1-cyc="3:2025">${M('$3^{2025}$')}</button>
              <button class="preset-chip" data-lab1-cyc="2:77">${M('$2^{77}$')}</button>
              <button class="preset-chip" data-lab1-cyc="8:64">${M('$8^{64}$')}</button>
              <button class="preset-chip" data-lab1-cyc="9:99">${M('$9^{99}$')}</button>
            </div>
            <div class="slider-control">
              <div class="slider-top"><span>Негіз цифры (2–9)</span><span class="slider-val">${st.digitBase}</span></div>
              <div class="slider-row">
                <button class="slider-step" data-lab1-step="digitBase:-1">−</button>
                <input type="range" min="2" max="9" step="1" value="${st.digitBase}" data-lab1-range="digitBase">
                <button class="slider-step" data-lab1-step="digitBase:1">+</button>
              </div>
            </div>
            <div class="slider-control">
              <div class="slider-top"><span>Көрсеткіш (1–2030)</span><span class="slider-val">${st.digitExp}</span></div>
              <div class="slider-row">
                <button class="slider-step" data-lab1-step="digitExp:-1">−</button>
                <input type="range" min="1" max="2030" step="1" value="${st.digitExp}" data-lab1-range="digitExp">
                <button class="slider-step" data-lab1-step="digitExp:1">+</button>
              </div>
            </div>
            <div class="note info">
              <div class="note-icon">${I.icon('hint', 20)}</div>
              <div class="note-body">
                ${M(`<b>Цикл:</b> $${cycle.join(' \\to ')}\\;(\\text{ұзындығы } ${cycle.length})$.<br><b>Бөлу:</b> $${st.digitExp} = ${cycle.length} \\cdot ${quot} + ${rem}$.<br>Қалдық $${rem === 0 ? `0 \\Rightarrow \\text{циклдің соңғы (${cycle.length}-ші) мүшесі}` : `${rem} \\Rightarrow \\text{циклдің } ${rem}\\text{-ші мүшесі}`}$ = <b>${lastDigit}</b>.`)}
              </div>
            </div>
          </div>
        </div>
      `;
    } else {
      const sc = COSMIC_SCALE[st.scaleIdx];
      const conv = convertToStandardForm(st.convInput);
      bodyHTML = `
        <div class="lab-layout">
          <div class="panel">
            <div class="panel-head">
              <h3>${M('$10^n$ Ғарыштық масштаб зумы')}</h3>
              <span class="tag" style="--accent:var(--ch1)">Атомнан Ғаламға дейін</span>
            </div>
            ${buildCosmicSVG(sc, st.scaleIdx)}
            <div class="slider-control" style="margin-top:12px">
              <div class="slider-top"><span>Масштаб зумы (${st.scaleIdx + 1} / ${COSMIC_SCALE.length})</span><span class="slider-val">${M(`$10^{${sc.exp}}$`)}</span></div>
              <div class="slider-row">
                <button class="slider-step" data-lab1-step="scaleIdx:-1">−</button>
                <input type="range" min="0" max="${COSMIC_SCALE.length - 1}" step="1" value="${st.scaleIdx}" data-lab1-range="scaleIdx">
                <button class="slider-step" data-lab1-step="scaleIdx:1">+</button>
              </div>
            </div>
            <div class="scale-track">
              ${COSMIC_SCALE.map((item, idx) => `
                <button class="scale-node ${idx === st.scaleIdx ? 'active' : ''}" data-lab1-scale="${idx}">
                  <div style="font-weight:700;color:var(--ch1)">${M(`$10^{${item.exp}}$`)}</div>
                  <small style="color:var(--muted)">${item.label}</small>
                </button>
              `).join('')}
            </div>
            <div class="props-grid">
              <div class="prop-card"><span>Нысан</span><b>${sc.label}</b></div>
              <div class="prop-card"><span>Стандарт түрі</span><b>${M(`$${sc.val}$`)}</b></div>
              <div class="prop-card"><span>Санның реті</span><b>${M(`$n = ${sc.exp}$`)}</b></div>
              <div class="prop-card"><span>Қызықты дерек</span><b>${M(sc.desc)}</b></div>
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>Стандарт түр конвертері</h3>
              <span class="tag" style="--accent:var(--ch1)">${M('$a \\cdot 10^n$')}</span>
            </div>
            <p style="font-size:.88rem;color:var(--muted);margin-bottom:10px">
              Кез келген өте үлкен немесе өте кіші сан жаз — зертхана оны автоматты түрде ${M('$1 \\le a < 10$')} шартымен стандарт түрге аударады:
            </p>
            <input id="lab1-conv-inp" class="math-input" type="text" value="${global.MathML.esc(st.convInput)}" placeholder="Мысалы: 149500000 немесе 0,00045">
            <div class="preset-strip">
              <span class="preset-label">Мысалдар:</span>
              ${CONV_PRESETS.map((p) => `<button class="preset-chip" data-lab1-conv="${p.val}">${p.label}</button>`).join('')}
            </div>
            <div id="lab1-conv-out">
              ${conv.ok ? `
                <div class="formula-banner" style="--accent:var(--ch1)">
                  <div class="formula-banner-label">Стандарт түрі</div>
                  ${global.MathML.expr(conv.tex, true)}
                </div>
                <div class="props-grid">
                  <div class="prop-card"><span>Мәнді бөлігі (${M('$a$')})</span><b>${conv.mant}</b></div>
                  <div class="prop-card"><span>Санның реті (${M('$n$')})</span><b>${conv.exp}</b></div>
                  <div class="prop-card" style="grid-column:1/-1"><span>Үтірдің жылжуы</span><b>${conv.dir}</b></div>
                </div>
              ` : `<div class="note warn"><div class="note-body">${conv.msg}</div></div>`}
            </div>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="lab-mode-bar" style="--accent:var(--ch1)">
        <button class="lab-mode-btn ${st.tab === 'laws' ? 'active' : ''}" data-lab1-tab="laws">${I.icon('powers', 16)} Дәреже & Өсу графигі</button>
        <button class="lab-mode-btn ${st.tab === 'cycle' ? 'active' : ''}" data-lab1-tab="cycle">${I.icon('target', 16)} Соңғы цифр дөңгелегі</button>
        <button class="lab-mode-btn ${st.tab === 'cosmic' ? 'active' : ''}" data-lab1-tab="cosmic">${I.icon('lab', 16)} ${M('$10^n$ Ғарыш & Конвертер')}</button>
      </div>
      ${bodyHTML}
      ${global.LabUI ? global.LabUI.renderMissions(1, missions, 'var(--ch1)') : ''}
    `;

    // Bind tabs
    container.querySelectorAll('[data-lab1-tab]').forEach((b) => {
      b.onclick = () => { stopSpin(); st.tab = b.dataset.lab1Tab; render(container); };
    });

    // Bind ops & presets
    container.querySelectorAll('[data-lab1-op]').forEach((b) => {
      b.onclick = () => { st.op = b.dataset.lab1Op; render(container); };
    });
    container.querySelectorAll('[data-lab1-preset]').forEach((b) => {
      b.onclick = () => {
        const p = b.dataset.lab1Preset;
        if (p === 'zero') { st.op = 'div'; st.base = 2; st.m = 4; st.n = 4; }
        else if (p === 'neg') { st.op = 'div'; st.base = 2; st.m = 2; st.n = 5; }
        else if (p === 'flip') { st.op = 'frac'; st.base = 2; st.baseB = 3; st.n = -2; }
        render(container);
      };
    });
    container.querySelectorAll('[data-lab1-cyc]').forEach((b) => {
      b.onclick = () => {
        stopSpin();
        const [db, de] = b.dataset.lab1Cyc.split(':').map(Number);
        st.digitBase = db; st.digitExp = de;
        render(container);
      };
    });

    // Sliders & step buttons
    const bounds = { base: [2, 9], baseB: [2, 7], m: [-4, 6], n: [-4, 6], digitBase: [2, 9], digitExp: [1, 2030], scaleIdx: [0, COSMIC_SCALE.length - 1] };
    container.querySelectorAll('[data-lab1-range]').forEach((inp) => {
      inp.oninput = () => {
        const k = inp.dataset.lab1Range;
        st[k] = Number(inp.value);
        render(container, `[data-lab1-range="${k}"]`);
      };
    });
    container.querySelectorAll('[data-lab1-step]').forEach((btn) => {
      btn.onclick = () => {
        const [k, delta] = btn.dataset.lab1Step.split(':');
        const [lo, hi] = bounds[k];
        st[k] = Math.max(lo, Math.min(hi, st[k] + Number(delta)));
        render(container);
      };
    });

    const resetBtn = container.querySelector('#lab1-reset');
    if (resetBtn) resetBtn.onclick = () => { st.base = 2; st.baseB = 3; st.m = 3; st.n = 2; st.op = 'mul'; render(container); };

    // Cycle animation controls
    const spinBtn = container.querySelector('#lab1-spin-toggle');
    if (spinBtn) spinBtn.onclick = () => {
      if (st.spinning) { stopSpin(); render(container); return; }
      st.spinning = true;
      spinTimer = setInterval(() => {
        if (!document.body.contains(container)) { stopSpin(); return; }
        st.digitExp = st.digitExp >= 2030 ? 1 : st.digitExp + 1;
        render(container);
      }, 550);
      render(container);
    };
    const stepExpBtn = container.querySelector('#lab1-step-exp');
    if (stepExpBtn) stepExpBtn.onclick = () => { st.digitExp = Math.min(2030, st.digitExp + 1); render(container); };

    // Cosmic scale & converter
    container.querySelectorAll('[data-lab1-scale]').forEach((b) => {
      b.onclick = () => { st.scaleIdx = Number(b.dataset.lab1Scale); render(container); };
    });
    const convInp = container.querySelector('#lab1-conv-inp');
    if (convInp) {
      convInp.oninput = () => {
        st.convInput = convInp.value;
        const c = convertToStandardForm(st.convInput);
        const out = container.querySelector('#lab1-conv-out');
        if (out) {
          out.innerHTML = c.ok ? `
            <div class="formula-banner" style="--accent:var(--ch1)">
              <div class="formula-banner-label">Стандарт түрі</div>
              ${global.MathML.expr(c.tex, true)}
            </div>
            <div class="props-grid">
              <div class="prop-card"><span>Мәнді бөлігі (${M('$a$')})</span><b>${c.mant}</b></div>
              <div class="prop-card"><span>Санның реті (${M('$n$')})</span><b>${c.exp}</b></div>
              <div class="prop-card" style="grid-column:1/-1"><span>Үтірдің жылжуы</span><b>${c.dir}</b></div>
            </div>
          ` : `<div class="note warn"><div class="note-body">${c.msg}</div></div>`;
        }
      };
    }
    container.querySelectorAll('[data-lab1-conv]').forEach((b) => {
      b.onclick = () => { st.convInput = b.dataset.lab1Conv; render(container); };
    });

    if (restoreFocusAttr) {
      const el = container.querySelector(restoreFocusAttr);
      if (el) el.focus();
    }
  }

  global.Labs[1] = { title: 'Дәреже, цикл және 10ⁿ ғарыш шкаласы', render };
})(window);
