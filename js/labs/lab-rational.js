/* ==========================================================================
   Lab 6 (v2.0): Бөлшекті Қысқарту Хирургі, Таңба Аудару, Қақпан & ММЖ Зонды
   8 Curated Cases, Sign-Flip Tool (b-a) -> -(a-b), Live Numerical Domain Probe,
   and Interactive "Why you CANNOT cancel addends" Counterexample
   ========================================================================== */
(function (global) {
  'use strict';
  global.Labs = global.Labs || {};

  const CASES = [
    {
      title: '1-мысал (Шыныбеков §6.1.2)',
      orig: '\\frac{x^2 - 9}{x^2 - 6x + 9}',
      factorNote: 'Алымы — квадраттар айырмасы $(x-3)(x+3)$, бөлімі — айырманың квадраты $(x-3)^2$.',
      num: [{ id: 'n1', tex: '(x - 3)', key: 'x-3' }, { id: 'n2', tex: '(x + 3)', key: 'x+3' }],
      den: [{ id: 'd1', tex: '(x - 3)', key: 'x-3' }, { id: 'd2', tex: '(x - 3)', key: 'x-3' }],
      holes: [3],
      evalOrig: (x) => [x * x - 9, x * x - 6 * x + 9],
      evalSimp: (x) => [x + 3, x - 3],
      result: '\\frac{x + 3}{x - 3}'
    },
    {
      title: '2-мысал · Таңба аудару! (Әбілқасымова)',
      orig: '\\frac{3 - x}{x^2 - 9}',
      factorNote: 'Алымында $(3 - x) = -(x - 3)$! Алдымен «Таңба аудару» батырмасын басып көбейткіштерді сәйкестендір.',
      num: [{ id: 'n1', tex: '(3 - x)', key: '3-x', flippable: true, flippedTex: '(x - 3)', flippedKey: 'x-3' }],
      den: [{ id: 'd1', tex: '(x - 3)', key: 'x-3' }, { id: 'd2', tex: '(x + 3)', key: 'x+3' }],
      holes: [-3, 3],
      evalOrig: (x) => [3 - x, x * x - 9],
      evalSimp: (x) => [-1, x + 3],
      result: '-\\frac{1}{x + 3}'
    },
    {
      title: '3-мысал (Кучер КР №6)',
      orig: '\\frac{5x^2 + 30x + 45}{10x^2 - 90}',
      factorNote: 'Алымынан $5$-ті, бөлімінен $10 = 2 \\cdot 5$-ті жақша сыртына шығарып ҚКФ қолданамыз.',
      num: [{ id: 'n0', tex: '5', key: '5' }, { id: 'n1', tex: '(x + 3)', key: 'x+3' }, { id: 'n2', tex: '(x + 3)', key: 'x+3' }],
      den: [{ id: 'd0', tex: '2', key: '2' }, { id: 'd1', tex: '5', key: '5' }, { id: 'd2', tex: '(x - 3)', key: 'x-3' }, { id: 'd3', tex: '(x + 3)', key: 'x+3' }],
      holes: [-3, 3],
      evalOrig: (x) => [5 * x * x + 30 * x + 45, 10 * x * x - 90],
      evalSimp: (x) => [x + 3, 2 * (x - 3)],
      result: '\\frac{x + 3}{2(x - 3)}'
    },
    {
      title: '4-мысал (ҚКФ + Ортақ көбейткіш)',
      orig: '\\frac{3x(x^2 - 4)}{6x^2(x + 2)}',
      factorNote: '$x^2 - 4 = (x-2)(x+2)$ және $6x^2 = 2 \\cdot 3 \\cdot x \\cdot x$ түрінде жіктейміз.',
      num: [{ id: 'n0', tex: '3', key: '3' }, { id: 'n1', tex: 'x', key: 'x' }, { id: 'n2', tex: '(x - 2)', key: 'x-2' }, { id: 'n3', tex: '(x + 2)', key: 'x+2' }],
      den: [{ id: 'd0', tex: '2', key: '2' }, { id: 'd1', tex: '3', key: '3' }, { id: 'd2', tex: 'x', key: 'x' }, { id: 'd3', tex: 'x', key: 'x' }, { id: 'd4', tex: '(x + 2)', key: 'x+2' }],
      holes: [-2, 0],
      evalOrig: (x) => [3 * x * (x * x - 4), 6 * x * x * (x + 2)],
      evalSimp: (x) => [x - 2, 2 * x],
      result: '\\frac{x - 2}{2x}'
    },
    {
      title: '5-мысал · Таңба аудару! (НИШ)',
      orig: '\\frac{4 - x^2}{x^2 - 4x + 4}',
      factorNote: '$4 - x^2 = (2 - x)(2 + x)$, ал $(2 - x) = -(x - 2)$. Таңба аударып қысқарт!',
      num: [{ id: 'n1', tex: '(2 - x)', key: '2-x', flippable: true, flippedTex: '(x - 2)', flippedKey: 'x-2' }, { id: 'n2', tex: '(2 + x)', key: 'x+2' }],
      den: [{ id: 'd1', tex: '(x - 2)', key: 'x-2' }, { id: 'd2', tex: '(x - 2)', key: 'x-2' }],
      holes: [2],
      evalOrig: (x) => [4 - x * x, x * x - 4 * x + 4],
      evalSimp: (x) => [-(2 + x), x - 2],
      result: '-\\frac{x + 2}{x - 2}'
    },
    {
      title: '6-мысал (Кубтар айырмасы)',
      orig: '\\frac{x^3 - 8}{2(x^2 - 4)}',
      factorNote: 'Алымы: $x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$, бөлімі: $2(x - 2)(x + 2)$.',
      num: [{ id: 'n1', tex: '(x - 2)', key: 'x-2' }, { id: 'n2', tex: '(x^2 + 2x + 4)', key: 'q' }],
      den: [{ id: 'd0', tex: '2', key: '2' }, { id: 'd1', tex: '(x - 2)', key: 'x-2' }, { id: 'd2', tex: '(x + 2)', key: 'x+2' }],
      holes: [-2, 2],
      evalOrig: (x) => [x * x * x - 8, 2 * (x * x - 4)],
      evalSimp: (x) => [x * x + 2 * x + 4, 2 * (x + 2)],
      result: '\\frac{x^2 + 2x + 4}{2(x + 2)}'
    },
    {
      title: '7-мысал (Үшмүшені жіктеу)',
      orig: '\\frac{x^2 - 2x - 3}{x^2 - 1}',
      factorNote: '$x^2 - 2x - 3 = (x - 3)(x + 1)$, ал $x^2 - 1 = (x - 1)(x + 1)$.',
      num: [{ id: 'n1', tex: '(x - 3)', key: 'x-3' }, { id: 'n2', tex: '(x + 1)', key: 'x+1' }],
      den: [{ id: 'd1', tex: '(x - 1)', key: 'x-1' }, { id: 'd2', tex: '(x + 1)', key: 'x+1' }],
      holes: [-1, 1],
      evalOrig: (x) => [x * x - 2 * x - 3, x * x - 1],
      evalSimp: (x) => [x - 3, x - 1],
      result: '\\frac{x - 3}{x - 1}'
    },
    {
      title: '8-мысал (Кубтар қосындысы)',
      orig: '\\frac{x^3 + 27}{x^2 + 6x + 9}',
      factorNote: '$x^3 + 3^3 = (x + 3)(x^2 - 3x + 9)$ және $x^2 + 6x + 9 = (x + 3)^2$.',
      num: [{ id: 'n1', tex: '(x + 3)', key: 'x+3' }, { id: 'n2', tex: '(x^2 - 3x + 9)', key: 'q3' }],
      den: [{ id: 'd1', tex: '(x + 3)', key: 'x+3' }, { id: 'd2', tex: '(x + 3)', key: 'x+3' }],
      holes: [-3],
      evalOrig: (x) => [x * x * x + 27, x * x + 6 * x + 9],
      evalSimp: (x) => [x * x - 3 * x + 9, x + 3],
      result: '\\frac{x^2 - 3x + 9}{x + 3}'
    }
  ];

  let st = {
    tab: 'surgeon', // surgeon | trap
    idx: 0,
    selNum: null,
    selDen: null,
    cancelled: {},
    flipped: {},
    showFactorNote: false,
    msg: '',
    probeX: 1,
    trapX: 2,
    solvedCases: {},
    usedFlipSolve: false,
    foundHole: false
  };

  function fmtNum(v) {
    const c = Math.abs(v) < 1e-9 ? 0 : Number(v.toFixed(2));
    return String(c).replace('-', '−').replace('.', ',');
  }

  function renderNumberLine(holes, probeX) {
    const W = 480, H = 90;
    const X = (v) => 36 + ((v + 5) / 10) * (W - 72);
    let ticks = '';
    for (let v = -5; v <= 5; v++) {
      const x = X(v);
      const isHole = holes.includes(v);
      ticks += `<line x1="${x.toFixed(1)}" y1="36" x2="${x.toFixed(1)}" y2="48" stroke="var(--muted)" stroke-width="1.5"/>`;
      ticks += `<text x="${x.toFixed(1)}" y="68" fill="${isHole ? '#d94c3d' : 'var(--muted)'}" font-size="12" font-weight="${isHole ? '800' : '500'}" text-anchor="middle">${v}</text>`;
      if (isHole) {
        ticks += `<circle cx="${x.toFixed(1)}" cy="42" r="7.5" fill="var(--surface)" stroke="#d94c3d" stroke-width="3"/>`;
      }
    }
    const px = X(probeX);
    const onHole = holes.some((h) => Math.abs(h - probeX) < 1e-6);
    const pCol = onHole ? '#d94c3d' : '#5640e0';
    return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="ММЖ сан түзуі және зонд">
      <line x1="20" y1="42" x2="${W - 18}" y2="42" stroke="#0e9468" stroke-width="4" stroke-linecap="round"/>
      <polygon points="${W - 10},42 ${W - 22},36 ${W - 22},48" fill="#0e9468"/>
      ${ticks}
      <!-- Active probe pin -->
      <polygon points="${px.toFixed(1)},32 ${(px - 6).toFixed(1)},21 ${(px + 6).toFixed(1)},21" fill="${pCol}"/>
      <rect x="${Math.min(W - 64, Math.max(4, px - 28)).toFixed(1)}" y="3" width="56" height="18" rx="5" fill="${pCol}"/>
      <text x="${Math.min(W - 36, Math.max(32, px)).toFixed(1)}" y="15" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">x=${fmtNum(probeX)}</text>
    </svg>`;
  }

  function getActiveFactor(f) {
    if (f.flippable && st.flipped[f.id]) {
      return { ...f, tex: f.flippedTex, key: f.flippedKey, isFlipped: true };
    }
    return { ...f, isFlipped: false };
  }

  function getMissions() {
    return [
      {
        id: 'three',
        short: 'Бөлшек хирургі',
        title: '3 түрлі бөлшекті толық қысқарт',
        hint: 'Жоғарыдағы 8 мысалдың кемінде 3-еуін соңына дейін қысқартып шық.',
        check: () => Object.keys(st.solvedCases).length >= 3
      },
      {
        id: 'flip',
        short: 'Таңба аудару',
        title: '$(b - a) = -(a - b)$ тәсілін қолдан',
        hint: '2-ші немесе 5-ші мысалда «Таңба аудару (−1)» құралын қолданып қысқарт.',
        check: () => st.usedFlipSolve
      },
      {
        id: 'hole',
        short: '0/0 тесік сканері',
        title: 'Сандық зондпен ММЖ тесігін тап',
        hint: 'Оң жақтағы $x$ сандық зондын қызыл сақиналы тыйым салынған нүктеге дәл қой!',
        check: () => st.foundHole
      }
    ];
  }

  function render(container, restoreFocusAttr) {
    const M = global.MathML.render;
    const I = global.Icons;
    const cur = CASES[st.idx];
    const activeNum = cur.num.map(getActiveFactor);
    const activeDen = cur.den.map(getActiveFactor);
    const hasFlipToken = cur.num.some((f) => f.flippable);
    const anyFlipped = cur.num.some((f) => st.flipped[f.id]);

    const remNum = activeNum.filter((f) => !st.cancelled[f.id]);
    const remDen = activeDen.filter((f) => !st.cancelled[f.id]);
    const canStillCancel = remNum.some((nf) => remDen.some((df) => df.key === nf.key));
    const needsFlipFirst = cur.num.some((f) => f.flippable && !st.flipped[f.id]);
    const finished = !canStillCancel && !needsFlipFirst;

    if (finished && !st.solvedCases[st.idx]) {
      st.solvedCases[st.idx] = true;
      if (anyFlipped) st.usedFlipSolve = true;
    }

    // Check probe on hole
    const onHole = cur.holes.some((h) => Math.abs(h - st.probeX) < 1e-6);
    if (st.tab === 'surgeon' && onHole) st.foundHole = true;

    const missions = getMissions();
    if (global.LabUI) global.LabUI.checkMissions(6, missions);

    let bodyHTML = '';

    if (st.tab === 'surgeon') {
      const [oN, oD] = cur.evalOrig(st.probeX);
      const [sN, sD] = cur.evalSimp(st.probeX);
      const origUndef = Math.abs(oD) < 1e-9;
      const simpUndef = Math.abs(sD) < 1e-9;
      const origValStr = origUndef
        ? `${fmtNum(oN)} / 0 — АНЫҚТАЛМАҒАН!`
        : `${fmtNum(oN)} / ${fmtNum(oD)} = ${fmtNum(oN / oD)}`;
      const simpValStr = simpUndef
        ? `${fmtNum(sN)} / 0 — АНЫҚТАЛМАҒАН`
        : `${fmtNum(sN)} / ${fmtNum(sD)} = ${fmtNum(sN / sD)}`;

      bodyHTML = `
        <div class="lab-layout">
          <div class="panel">
            <div class="panel-head">
              <h3>Бөлшек қысқарту хирургі</h3>
              <span class="tag" style="--accent:var(--ch6)">${Object.keys(st.solvedCases).length} / ${CASES.length} шешілді</span>
            </div>

            <div class="btn-row" style="margin-top:0;margin-bottom:12px">
              ${CASES.map((c, i) => `
                <button class="btn sm ${i === st.idx ? 'primary' : 'outline'}" data-lab6-case="${i}">
                  ${st.solvedCases[i] ? '✓ ' : ''}${i + 1}${c.num.some((f) => f.flippable) ? ' ⇄' : ''}
                </button>
              `).join('')}
            </div>

            <div class="formula-banner" style="--accent:var(--ch6)">
              <div class="formula-banner-label">${cur.title}</div>
              ${global.MathML.expr(cur.orig, true)}
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
              <span style="font-size:.86rem;color:var(--muted)">Алымнан және бөлімнен <b>бірдей көбейткішті</b> басып қысқарт:</span>
              <button class="btn sm soft" id="lab6-toggle-note">${st.showFactorNote ? 'Жіктеуді жасыру' : 'Жіктеу қадамын көру'}</button>
            </div>

            ${st.showFactorNote ? `
              <div class="note info" style="margin-bottom:12px">
                <div class="note-icon">${I.icon('book', 19)}</div>
                <div class="note-body">${M(cur.factorNote)}</div>
              </div>
            ` : ''}

            <div style="text-align:center;padding:18px;border-radius:16px;background:var(--surface-alt);border:1px solid var(--line)">
              <div style="padding-bottom:10px;border-bottom:3px solid var(--ink);display:inline-flex;align-items:center;flex-wrap:wrap;justify-content:center;min-width:230px">
                ${anyFlipped ? `<span class="factor-chip neg-flip" style="cursor:default">−1</span>` : ''}
                ${activeNum.map((f) => `
                  <button class="factor-chip ${st.cancelled[f.id] ? 'cancelled' : st.selNum === f.id ? 'selected' : f.flippable && !f.isFlipped ? 'neg-flip' : ''}" data-lab6-num="${f.id}" ${st.cancelled[f.id] ? 'disabled' : ''}>
                    ${M(`$${f.tex}$`)}
                  </button>
                `).join('')}
              </div>
              <div style="padding-top:10px">
                ${activeDen.map((f) => `
                  <button class="factor-chip ${st.cancelled[f.id] ? 'cancelled' : st.selDen === f.id ? 'selected' : ''}" data-lab6-den="${f.id}" ${st.cancelled[f.id] ? 'disabled' : ''}>
                    ${M(`$${f.tex}$`)}
                  </button>
                `).join('')}
              </div>
            </div>

            ${hasFlipToken && needsFlipFirst ? `
              <div class="btn-row" style="justify-content:center">
                <button class="btn gold" id="lab6-flip-btn">⇄ Таңбаны аудару: ${M(`$${cur.num.find((f) => f.flippable).tex} = -${cur.num.find((f) => f.flippable).flippedTex}$`)}</button>
              </div>
            ` : ''}

            ${st.msg ? `<div class="note ${finished || st.msg.includes('Керемет') || st.msg.includes('аударылды') ? 'good' : 'warn'}"><div class="note-icon">${I.icon(finished ? 'check' : 'hint', 20)}</div><div class="note-body">${M(st.msg)}</div></div>` : ''}

            ${finished ? `
              <div class="formula-banner" style="--accent:var(--good)">
                <div class="formula-banner-label">Толық қысқартылған нәтиже!</div>
                ${global.MathML.expr(`${cur.orig} = ${cur.result}`, true)}
              </div>
            ` : ''}

            <div class="btn-row">
              <button class="btn sm outline" id="lab6-reset">${I.icon('reset', 14)} Қайта бастау</button>
              ${st.idx < CASES.length - 1 ? `<button class="btn sm primary" id="lab6-next">Келесі мысал →</button>` : ''}
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>ММЖ (ОДЗ) Сканері & Сандық Зонд</h3>
              <span class="tag" style="--accent:${onHole ? 'var(--warn)' : 'var(--good)'}">${onHole ? '⚠ ТЕСІК НҮКТЕ!' : 'Рұқсат етілген'}</span>
            </div>
            <p style="font-size:.86rem;color:var(--muted);margin-bottom:10px">
              Зондты жылжытып, бастапқы бөлшек пен қысқартылған бөлшектің мәндерін салыстыр. Қызыл сақинада бөлім <b>0</b>-ге айналады!
            </p>
            ${renderNumberLine(cur.holes, st.probeX)}

            <div class="slider-control" style="margin-top:12px">
              <div class="slider-top"><span>Сандық зонд ${M('$x$')}</span><span class="slider-val">${fmtNum(st.probeX)}</span></div>
              <div class="slider-row">
                <button class="slider-step" data-lab6-pstep="-0.5">−</button>
                <input type="range" min="-5" max="5" step="0.5" value="${st.probeX}" id="lab6-probe">
                <button class="slider-step" data-lab6-pstep="0.5">+</button>
              </div>
            </div>

            <div class="probe-compare">
              <div class="probe-box ${origUndef ? 'danger' : 'ok'}">
                <small>Бастапқы бөлшек</small>
                <strong>${origValStr}</strong>
              </div>
              <div class="probe-box ${simpUndef ? 'danger' : onHole ? '' : 'ok'}">
                <small>Қысқартылған бөлшек</small>
                <strong>${simpValStr}</strong>
              </div>
            </div>

            ${onHole ? `
              <div class="note warn" style="margin-top:12px">
                <div class="note-icon">${I.icon('hint', 20)}</div>
                <div class="note-body"><b>ММЖ бұзылды!</b> ${M(`$x = ${fmtNum(st.probeX)}$`)} кезінде бастапқы бөлім ${M('$0$')}-ге тең (${M('$0/0$')}). Сондықтан қысқартқаннан кейін де <b>бастапқы ММЖ сақталады!</b></div>
              </div>
            ` : `
              <div class="note good" style="margin-top:12px">
                <div class="note-icon">${I.icon('check', 20)}</div>
                <div class="note-body"><b>Тепе-тең ✓</b> ${M(`$x = ${fmtNum(st.probeX)}$`)} нүктесі ММЖ-ға тиісті — екі бөлшектің мәні дәл тең!</div>
              </div>
            `}

            <div class="props-grid">
              <div class="prop-card"><span>Тыйым салынған мәндер</span><b>${M(cur.holes.map((h) => `$x \\neq ${h}$`).join(', '))}</b></div>
              <div class="prop-card"><span>Күйі</span><b>${finished ? 'Толық қысқартылды ✓' : 'Ортақ көбейткіш бар'}</b></div>
            </div>
          </div>
        </div>
      `;
    } else {
      // Trap detector: Why you CANNOT cancel addends!
      const tx = st.trapX;
      const realVal = (tx + 3) / (tx + 5);
      const fakeVal = 3 / 5;
      bodyHTML = `
        <div class="lab-layout">
          <div class="panel">
            <div class="panel-head">
              <h3>Қақпан тексергіш: Қосылғышты қысқартуға БОЛМАЙДЫ!</h3>
              <span class="tag" style="--accent:var(--warn)">Жиі кететін қате</span>
            </div>
            <div class="formula-banner" style="--accent:var(--warn)">
              <div class="formula-banner-label">ҚАТЕ ТҮРЛЕНДІРУ!</div>
              ${global.MathML.expr(`\\frac{x + 3}{x + 5} \\neq \\frac{3}{5}`, true)}
            </div>
            <div class="slider-control">
              <div class="slider-top"><span>Тексеру мәні ${M('$x$')}</span><span class="slider-val">${tx}</span></div>
              <div class="slider-row">
                <button class="slider-step" data-lab6-tstep="-1">−</button>
                <input type="range" min="1" max="15" step="1" value="${tx}" id="lab6-trap-x">
                <button class="slider-step" data-lab6-tstep="1">+</button>
              </div>
            </div>
            <div class="probe-compare">
              <div class="probe-box ok">
                <small>Нақты мәні (${M(`$\\frac{${tx}+3}{${tx}+5}$`)})</small>
                <strong>${tx + 3} / ${tx + 5} = ${fmtNum(realVal)}</strong>
              </div>
              <div class="probe-box danger">
                <small>Қате «қысқарту» (${M('$\\frac{3}{5}$')})</small>
                <strong>3 / 5 = ${fmtNum(fakeVal)}</strong>
              </div>
            </div>
            <div class="note warn" style="margin-top:12px">
              <div class="note-icon">${I.icon('hint', 20)}</div>
              <div class="note-body">
                <b>Қарсы мысал дәлелдеді:</b> ${M(`$${fmtNum(realVal)} \\neq ${fmtNum(fakeVal)}$`)}! Тек <b>көбейткіштерді</b> ғана қысқартуға болады — қосылғыштарды қысқартуға қатаң тыйым салынады!
              </div>
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>Дұрыс пен Қатені салыстыр</h3>
            </div>
            <div class="note good" style="margin-bottom:10px">
              <div class="note-icon">${I.icon('check', 20)}</div>
              <div class="note-body"><b>ДҰРЫС (көбейткіш):</b> ${M('$\\frac{3 \\cdot x}{5 \\cdot x} = \\frac{3}{5}\\;(x \\neq 0)$')}</div>
            </div>
            <div class="note warn" style="margin-bottom:10px">
              <div class="note-icon">${I.icon('hint', 20)}</div>
              <div class="note-body"><b>ҚАТЕ (қосылғыш):</b> ${M('$\\frac{3 + x}{5 + x} \\neq \\frac{3}{5}$')}</div>
            </div>
            <div class="note good">
              <div class="note-icon">${I.icon('check', 20)}</div>
              <div class="note-body"><b>АЛГОРИТМ:</b> Алдымен алым мен бөлімді <b>көбейткіштерге жікте</b> (ортақ көбейткіш немесе ҚКФ), содан кейін ғана ортақ жақшаны қысқарт!</div>
            </div>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="lab-mode-bar" style="--accent:var(--ch6)">
        <button class="lab-mode-btn ${st.tab === 'surgeon' ? 'active' : ''}" data-lab6-tab="surgeon">${I.icon('frac', 16)} Бөлшек хирургі (8 мысал) & ММЖ зонды</button>
        <button class="lab-mode-btn ${st.tab === 'trap' ? 'active' : ''}" data-lab6-tab="trap">${I.icon('hint', 16)} Қақпан: Неге қосылғыш қысқармайды?</button>
      </div>
      ${bodyHTML}
      ${global.LabUI ? global.LabUI.renderMissions(6, missions, 'var(--ch6)') : ''}
    `;

    function tryCancel() {
      if (!st.selNum || !st.selDen) return;
      const nf = activeNum.find((f) => f.id === st.selNum);
      const df = activeDen.find((f) => f.id === st.selDen);
      if (nf && df && nf.key === df.key) {
        st.cancelled[nf.id] = true;
        st.cancelled[df.id] = true;
        st.msg = `Керемет! $${nf.tex}$ ортақ көбейткіші қысқартылды!`;
        if (global.FX) global.FX.soundCorrect();
      } else {
        st.msg = 'Бұл екі көбейткіш бірдей емес! Таңбалары қарама-қарсы болса, алдымен «Таңбаны аудару» батырмасын қолдан.';
        if (global.FX) global.FX.soundWrong();
      }
      st.selNum = null;
      st.selDen = null;
      render(container);
    }

    container.querySelectorAll('[data-lab6-tab]').forEach((b) => {
      b.onclick = () => { st.tab = b.dataset.lab6Tab; render(container); };
    });
    container.querySelectorAll('[data-lab6-case]').forEach((b) => {
      b.onclick = () => {
        st.idx = +b.dataset.lab6Case;
        st.selNum = null; st.selDen = null; st.cancelled = {}; st.flipped = {}; st.msg = ''; st.probeX = 1;
        render(container);
      };
    });
    container.querySelectorAll('[data-lab6-num]').forEach((b) => {
      b.onclick = () => { st.selNum = b.dataset.lab6Num; st.msg = ''; if (st.selDen) tryCancel(); else render(container); };
    });
    container.querySelectorAll('[data-lab6-den]').forEach((b) => {
      b.onclick = () => { st.selDen = b.dataset.lab6Den; st.msg = ''; if (st.selNum) tryCancel(); else render(container); };
    });

    const flipBtn = container.querySelector('#lab6-flip-btn');
    if (flipBtn) flipBtn.onclick = () => {
      const target = cur.num.find((f) => f.flippable && !st.flipped[f.id]);
      if (target) {
        st.flipped[target.id] = true;
        st.msg = `Таңба аударылды! $${target.tex} = -1 \\cdot ${target.flippedTex}$. Енді бірдей көбейткішті қысқарт!`;
        if (global.FX) global.FX.soundCorrect();
        render(container);
      }
    };

    const noteBtn = container.querySelector('#lab6-toggle-note');
    if (noteBtn) noteBtn.onclick = () => { st.showFactorNote = !st.showFactorNote; render(container); };

    const probeInp = container.querySelector('#lab6-probe');
    if (probeInp) probeInp.oninput = () => { st.probeX = Number(probeInp.value); render(container, '#lab6-probe'); };
    container.querySelectorAll('[data-lab6-pstep]').forEach((b) => {
      b.onclick = () => {
        st.probeX = Math.max(-5, Math.min(5, Number((st.probeX + Number(b.dataset.lab6Pstep)).toFixed(1))));
        render(container);
      };
    });

    const trapInp = container.querySelector('#lab6-trap-x');
    if (trapInp) trapInp.oninput = () => { st.trapX = Number(trapInp.value); render(container, '#lab6-trap-x'); };
    container.querySelectorAll('[data-lab6-tstep]').forEach((b) => {
      b.onclick = () => {
        st.trapX = Math.max(1, Math.min(15, st.trapX + Number(b.dataset.lab6Tstep)));
        render(container);
      };
    });

    const rb = container.querySelector('#lab6-reset');
    if (rb) rb.onclick = () => { st.selNum = null; st.selDen = null; st.cancelled = {}; st.flipped = {}; st.msg = ''; render(container); };
    const nb = container.querySelector('#lab6-next');
    if (nb) nb.onclick = () => { st.idx = Math.min(CASES.length - 1, st.idx + 1); st.selNum = null; st.selDen = null; st.cancelled = {}; st.flipped = {}; st.msg = ''; render(container); };

    if (restoreFocusAttr) {
      const el = container.querySelector(restoreFocusAttr);
      if (el) el.focus();
    }
  }

  global.Labs[6] = { title: 'Бөлшек хирургі, таңба аудару және ММЖ зонды', render };
})(window);
