/* ==========================================================================
   Lab 4 (v2.0): Статистика және Деректер Аналитикасы Студиясы
   4 charts (Polygon, Histogram+Mean/Median, Cumulative Ogive, Pie),
   Variational Series, Custom Raw Data Input & Outlier Simulator
   ========================================================================== */
(function (global) {
  'use strict';
  global.Labs = global.Labs || {};

  const PALETTE = ['#5b46e8', '#0c9488', '#2b6de9', '#158a5e', '#9e3ec9', '#de5c2c', '#eab308', '#ec4899'];

  const PRESETS = {
    grades: {
      name: '7А БЖБ бағалары',
      data: [{ x: 2, n: 2 }, { x: 3, n: 6 }, { x: 4, n: 9 }, { x: 5, n: 7 }]
    },
    sym: {
      name: 'Симметриялы таралу',
      data: [{ x: 1, n: 2 }, { x: 2, n: 5 }, { x: 3, n: 8 }, { x: 4, n: 5 }, { x: 5, n: 2 }]
    },
    temp: {
      name: 'Астана темп. (°C)',
      data: [{ x: 16, n: 2 }, { x: 18, n: 4 }, { x: 20, n: 7 }, { x: 22, n: 5 }, { x: 24, n: 2 }]
    },
    olymp: {
      name: 'Олимпиада ұпайы',
      data: [{ x: 6, n: 3 }, { x: 7, n: 5 }, { x: 8, n: 5 }, { x: 9, n: 4 }, { x: 10, n: 3 }]
    }
  };

  let st = {
    chart: 'poly', // poly | bar | ogive | pie
    unit: 'abs',   // abs | pct
    visitedCharts: { poly: true },
    outlierOn: false,
    rawInput: '5, 4, 3, 5, 4, 4, 2, 5, 3, 4, 5, 3',
    data: [{ x: 2, n: 2 }, { x: 3, n: 6 }, { x: 4, n: 9 }, { x: 5, n: 7 }]
  };

  function effectiveRows() {
    const base = st.data.map((r) => ({ ...r, isOutlier: false }));
    if (st.outlierOn && base.length) {
      const maxX = Math.max(...base.map((r) => r.x));
      base.push({ x: maxX + 15, n: 1, isOutlier: true });
    }
    return base;
  }

  function calcStats(rows) {
    const total = rows.reduce((s, r) => s + r.n, 0);
    if (!total) return { total: 0, sumXN: 0, mean: 0, modes: [], modeStr: '—', median: 0, range: 0, expanded: [], medIndices: [] };
    const expanded = [];
    rows.forEach((r) => { for (let i = 0; i < r.n; i++) expanded.push({ x: r.x, isOutlier: !!r.isOutlier }); });
    expanded.sort((a, b) => a.x - b.x);
    const sumXN = expanded.reduce((s, v) => s + v.x, 0);
    const mean = sumXN / total;
    const mid = Math.floor(total / 2);
    const median = total % 2 ? expanded[mid].x : (expanded[mid - 1].x + expanded[mid].x) / 2;
    const medIndices = total % 2 ? [mid] : [mid - 1, mid];
    const maxN = Math.max(...rows.map((r) => r.n));
    const modes = maxN > 0 ? rows.filter((r) => r.n === maxN).map((r) => r.x) : [];
    const nonZero = rows.filter((r) => r.n > 0).map((r) => r.x);
    const range = nonZero.length ? Math.max(...nonZero) - Math.min(...nonZero) : 0;
    return { total, sumXN, mean, modes, modeStr: modes.length ? modes.join(', ') : '—', median, range, expanded, medIndices };
  }

  function buildChartSVG(rows, stats) {
    const W = 540, H = 315, padL = 54, padR = 24, padT = 28, padB = 46;
    const len = rows.length;
    if (!len) return '';

    if (st.chart === 'pie') {
      const cx = 175, cy = 158, R = 112, rIn = 52;
      const tot = stats.total || 1;
      let startAng = -Math.PI / 2;
      let slices = '';
      let legend = '';

      rows.forEach((r, i) => {
        if (!r.n) return;
        const frac = r.n / tot;
        const sweep = frac * Math.PI * 2;
        const endAng = startAng + sweep;
        const col = r.isOutlier ? '#d94c3d' : PALETTE[i % PALETTE.length];
        if (frac >= 0.9999) {
          slices += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${col}"/><circle cx="${cx}" cy="${cy}" r="${rIn}" fill="var(--surface)"/>`;
        } else {
          const x1 = cx + R * Math.cos(startAng), y1 = cy + R * Math.sin(startAng);
          const x2 = cx + R * Math.cos(endAng), y2 = cy + R * Math.sin(endAng);
          const ix1 = cx + rIn * Math.cos(endAng), iy1 = cy + rIn * Math.sin(endAng);
          const ix2 = cx + rIn * Math.cos(startAng), iy2 = cy + rIn * Math.sin(startAng);
          const large = sweep > Math.PI ? 1 : 0;
          const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${ix1.toFixed(1)} ${iy1.toFixed(1)} A ${rIn} ${rIn} 0 ${large} 0 ${ix2.toFixed(1)} ${iy2.toFixed(1)} Z`;
          slices += `<path d="${d}" fill="${col}" stroke="var(--surface)" stroke-width="2"/>`;
        }
        const pct = (frac * 100).toFixed(1).replace('.', ',');
        const ly = 54 + i * 32;
        legend += `
          <rect x="330" y="${ly}" width="14" height="14" rx="4" fill="${col}"/>
          <text x="352" y="${ly + 11}" fill="var(--ink)" font-size="13" font-weight="700">x = ${r.x}${r.isOutlier ? ' (ауытқу)' : ''}</text>
          <text x="520" y="${ly + 11}" fill="var(--muted)" font-size="12" font-weight="700" text-anchor="end">${r.n} (${pct}%)</text>
        `;
        startAng = endAng;
      });

      return `
        <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Дөңгелек диаграмма">
          ${slices}
          <text x="${cx}" y="${cy - 4}" fill="var(--muted)" font-size="11" font-weight="700" text-anchor="middle">Барлығы</text>
          <text x="${cx}" y="${cy + 16}" fill="var(--ink)" font-size="19" font-weight="800" text-anchor="middle">n = ${stats.total}</text>
          ${legend}
        </svg>
      `;
    }

    if (st.chart === 'ogive') {
      let cum = 0;
      const cumVals = rows.map((r) => { cum += r.n; return stats.total ? (cum * 100) / stats.total : 0; });
      const X = (i) => padL + ((W - padL - padR) * i) / Math.max(1, len - 1);
      const Y = (v) => H - padB - ((H - padT - padB) * v) / 100;

      let grid = '';
      [0, 25, 50, 75, 100].forEach((v) => {
        const y = Y(v);
        grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${v === 50 ? '#de5c2c' : 'var(--line)'}" stroke-width="${v === 50 ? 1.8 : 1}" ${v === 50 ? 'stroke-dasharray="6 4"' : ''}/>`;
        grid += `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" fill="${v === 50 ? '#de5c2c' : 'var(--muted)'}" font-size="11" font-weight="${v === 50 ? 700 : 400}" text-anchor="end">${v}%</text>`;
      });

      const pts = rows.map((r, i) => [X(i), Y(cumVals[i]), cumVals[i], r.x]);
      const path = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
      const area = path + ` L${pts[pts.length - 1][0].toFixed(1)} ${H - padB} L${pts[0][0].toFixed(1)} ${H - padB} Z`;

      return `
        <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Жинақталған жиілік қисығы (Огива)">
          ${grid}
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--muted)" stroke-width="2"/>
          <line x1="${padL}" y1="${H - padB}" x2="${padL}" y2="${padT - 8}" stroke="var(--muted)" stroke-width="2"/>
          <path d="${area}" fill="rgba(43,109,233,0.12)"/>
          <path d="${path}" fill="none" stroke="#2b6de9" stroke-width="3.5" stroke-linejoin="round"/>
          ${pts.map(([px, py, v, xl]) => `
            <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5.5" fill="#2b6de9" stroke="#fff" stroke-width="2"/>
            <text x="${px.toFixed(1)}" y="${(py - 10).toFixed(1)}" fill="var(--ink)" font-size="11" font-weight="700" text-anchor="middle">${Math.round(v)}%</text>
            <text x="${px.toFixed(1)}" y="${H - padB + 21}" fill="var(--ink)" font-size="12" font-weight="700" text-anchor="middle">${xl}</text>
          `).join('')}
          <text x="${W - padR - 4}" y="${(Y(50) - 6).toFixed(1)}" fill="#de5c2c" font-size="11" font-weight="700" text-anchor="end">50% медиана деңгейі (Me = ${String(stats.median).replace('.', ',')})</text>
          <text x="${W / 2}" y="${H - 6}" fill="var(--muted)" font-size="11" text-anchor="middle">Жинақталған салыстырмалы жиілік (%)</text>
        </svg>
      `;
    }

    // Polygon or Histogram
    const vals = rows.map((r) => (st.unit === 'abs' ? r.n : stats.total ? (r.n * 100) / stats.total : 0));
    const maxY = Math.max(st.unit === 'abs' ? 10 : 50, Math.ceil(Math.max(...vals, 1) * 1.18));
    const Y = (v) => H - padB - ((H - padT - padB) * v) / maxY;

    let grid = '';
    for (let k = 0; k <= 5; k++) {
      const v = (maxY * k) / 5;
      const y = Y(v);
      grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="var(--line)" stroke-width="1"/>`;
      grid += `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" fill="var(--muted)" font-size="11" text-anchor="end">${st.unit === 'abs' ? Math.round(v) : Math.round(v) + '%'}</text>`;
    }

    if (st.chart === 'bar') {
      const slot = (W - padL - padR) / len;
      const barW = Math.min(56, slot * 0.64);
      const bars = rows.map((r, i) => {
        const cx = padL + slot * (i + 0.5);
        const h = Math.max(0, (H - padB) - Y(vals[i]));
        const col = r.isOutlier ? '#d94c3d' : PALETTE[i % PALETTE.length];
        return `
          <rect x="${(cx - barW / 2).toFixed(1)}" y="${Y(vals[i]).toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="8" fill="${col}" opacity="0.88"/>
          <text x="${cx.toFixed(1)}" y="${(Y(vals[i]) - 7).toFixed(1)}" fill="var(--ink)" font-size="11.5" font-weight="700" text-anchor="middle">${st.unit === 'abs' ? vals[i] : vals[i].toFixed(1) + '%'}</text>
          <text x="${cx.toFixed(1)}" y="${H - padB + 21}" fill="${r.isOutlier ? '#d94c3d' : 'var(--ink)'}" font-size="12.5" font-weight="700" text-anchor="middle">${r.x}</text>
        `;
      }).join('');

      // Position Mean & Median markers along index scale
      const posOfVal = (val) => {
        for (let i = 0; i < len - 1; i++) {
          if (val >= rows[i].x && val <= rows[i + 1].x) {
            const t = (val - rows[i].x) / (rows[i + 1].x - rows[i].x || 1);
            return padL + slot * (i + 0.5 + t);
          }
        }
        return val <= rows[0].x ? padL + slot * 0.5 : padL + slot * (len - 0.5);
      };
      const meanX = posOfVal(stats.mean);
      const medX = posOfVal(stats.median);

      return `
        <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Бағанды гистограмма">
          ${grid}
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--muted)" stroke-width="2"/>
          <line x1="${padL}" y1="${H - padB}" x2="${padL}" y2="${padT - 8}" stroke="var(--muted)" stroke-width="2"/>
          ${bars}
          <line x1="${meanX.toFixed(1)}" y1="${padT}" x2="${meanX.toFixed(1)}" y2="${H - padB}" stroke="#de5c2c" stroke-width="2.4" stroke-dasharray="6 3"/>
          <rect x="${Math.min(W - 92, Math.max(padL, meanX - 36)).toFixed(1)}" y="4" width="76" height="19" rx="5" fill="#de5c2c"/>
          <text x="${Math.min(W - 54, Math.max(padL + 38, meanX + 2)).toFixed(1)}" y="17" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">x̄ = ${stats.mean.toFixed(2).replace('.', ',')}</text>

          <line x1="${medX.toFixed(1)}" y1="${padT + 18}" x2="${medX.toFixed(1)}" y2="${H - padB}" stroke="#0e9468" stroke-width="2.4" stroke-dasharray="3 3"/>
          <text x="${W / 2}" y="${H - 6}" fill="var(--muted)" font-size="11" text-anchor="middle">Қызғылт сары сызық — Орта (x̄), Жасыл сызық — Медиана (Me)</text>
        </svg>
      `;
    }

    // Polygon
    const X = (i) => padL + ((W - padL - padR) * i) / Math.max(1, len - 1);
    const pts = rows.map((r, i) => [X(i), Y(vals[i]), vals[i], r.x, r.isOutlier]);
    const polyPath = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    const areaPath = polyPath + ` L${pts[pts.length - 1][0].toFixed(1)} ${H - padB} L${pts[0][0].toFixed(1)} ${H - padB} Z`;

    return `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Жиіліктер полигоны">
        ${grid}
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--muted)" stroke-width="2"/>
        <line x1="${padL}" y1="${H - padB}" x2="${padL}" y2="${padT - 8}" stroke="var(--muted)" stroke-width="2"/>
        <path d="${areaPath}" fill="rgba(21,138,94,0.12)"/>
        <path d="${polyPath}" fill="none" stroke="#158a5e" stroke-width="3.5" stroke-linejoin="round"/>
        ${pts.map(([px, py, val, xLbl, isOut]) => `
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6" fill="${isOut ? '#d94c3d' : '#158a5e'}" stroke="#fff" stroke-width="2.2"/>
          <text x="${px.toFixed(1)}" y="${(py - 11).toFixed(1)}" fill="var(--ink)" font-size="12" font-weight="700" text-anchor="middle">${st.unit === 'abs' ? val : val.toFixed(1) + '%'}</text>
          <text x="${px.toFixed(1)}" y="${H - padB + 22}" fill="${isOut ? '#d94c3d' : 'var(--ink)'}" font-size="13" font-weight="700" text-anchor="middle">${xLbl}</text>
        `).join('')}
        <text x="${W / 2}" y="${H - 6}" fill="var(--muted)" font-size="12" text-anchor="middle">Нұсқалық (xᵢ)</text>
      </svg>
    `;
  }

  function getMissions(stats) {
    return [
      {
        id: 'balance',
        short: 'Теңгерім',
        title: 'Орта мән мен медиананы теңестіру',
        hint: '$\\bar{x} = M_e$ болатындай симметриялы жиілік таралуын құр.',
        check: () => stats.total >= 5 && Math.abs(stats.mean - stats.median) < 1e-6
      },
      {
        id: 'bimodal',
        short: 'Қос мода',
        title: 'Қос модалы (бимодальды) таңдама',
        hint: 'Кемінде екі түрлі нұсқалық бірдей ең жоғары жиілікке ($n_i > 0$) ие болсын.',
        check: () => stats.modes.length >= 2
      },
      {
        id: 'charts',
        short: '4 диаграмма',
        title: 'Барлық 4 диаграмманы зерттеу',
        hint: 'Полигон, Гистограмма, Огива және Дөңгелек диаграмманы кезекпен ашып салыстыр.',
        check: () => Object.keys(st.visitedCharts).length >= 4
      }
    ];
  }

  function render(container) {
    const M = global.MathML.render;
    const I = global.Icons;
    const rows = effectiveRows();
    const stats = calcStats(rows);
    const missions = getMissions(stats);
    if (global.LabUI) global.LabUI.checkMissions(4, missions);

    let cum = 0;
    const tableRows = rows.map((r, i) => {
      cum += r.n;
      const rel = stats.total ? ((r.n / stats.total) * 100).toFixed(1) : '0';
      return `<tr ${r.isOutlier ? 'style="background:var(--warn-bg)"' : ''}>
        <td><b>${r.x}${r.isOutlier ? ' ★' : ''}</b></td>
        <td>
          ${r.isOutlier ? `<strong style="color:var(--warn)">1 (ауытқу)</strong>` : `
            <div style="display:inline-flex;align-items:center;gap:5px">
              <button class="slider-step" data-lab4-dec="${i}">−</button>
              <strong style="min-width:22px;display:inline-block">${r.n}</strong>
              <button class="slider-step" data-lab4-inc="${i}">+</button>
            </div>
          `}
        </td>
        <td>${rel}%</td>
        <td>${cum}</td>
        <td>${r.x * r.n}</td>
      </tr>`;
    }).join('');

    // Variational series preview (capped cleanly at 40 chips)
    const shownExp = stats.expanded.slice(0, 40);
    const varStrip = shownExp.map((item, idx) => {
      const isMed = stats.medIndices.includes(idx);
      return `<span class="var-chip ${isMed ? 'median' : ''} ${item.isOutlier ? 'outlier' : ''}">${item.x}</span>`;
    }).join('') + (stats.expanded.length > 40 ? `<span class="var-chip">+${stats.expanded.length - 40}</span>` : '');

    container.innerHTML = `
      <div class="lab-mode-bar" style="--accent:var(--ch4)">
        <button class="lab-mode-btn ${st.chart === 'poly' ? 'active' : ''}" data-lab4-chart="poly">Жиілік полигоны</button>
        <button class="lab-mode-btn ${st.chart === 'bar' ? 'active' : ''}" data-lab4-chart="bar">Гистограмма + Орта/Медиана</button>
        <button class="lab-mode-btn ${st.chart === 'ogive' ? 'active' : ''}" data-lab4-chart="ogive">Жинақталған (Огива)</button>
        <button class="lab-mode-btn ${st.chart === 'pie' ? 'active' : ''}" data-lab4-chart="pie">Дөңгелек диаграмма</button>
      </div>

      <div class="lab-layout">
        <div class="panel">
          <div class="chart-toolbar">
            <div style="display:inline-flex;gap:6px;flex-wrap:wrap">
              ${(st.chart === 'poly' || st.chart === 'bar') ? `
                <button class="btn sm ${st.unit === 'abs' ? 'primary' : 'outline'}" data-lab4-unit="abs">${M('Абсолюттік ($n_i$)')}</button>
                <button class="btn sm ${st.unit === 'pct' ? 'primary' : 'outline'}" data-lab4-unit="pct">Пайыздық (%)</button>
              ` : `<span class="tag" style="--accent:var(--ch4)">${st.chart === 'ogive' ? 'Жинақталған жиілік' : 'Секторлық үлес'}</span>`}
            </div>
            <button class="btn sm ${st.outlierOn ? 'gold' : 'outline'}" id="lab4-outlier">
              ${st.outlierOn ? '⚡ Ауытқу ҚОСУЛЫ (өшіру)' : '⚡ Ауытқу (Outlier) қосу'}
            </button>
          </div>

          ${buildChartSVG(rows, stats)}

          <div class="formula-banner" style="--accent:var(--ch4);margin-top:12px">
            <div class="formula-banner-label">Арифметикалық орта формуласы</div>
            ${global.MathML.expr(`\\bar{x} = \\frac{\\sum x_i n_i}{n} = \\frac{${stats.sumXN}}{${stats.total || 1}} = ${stats.mean.toFixed(2).replace('.', ',')}`, true)}
          </div>

          <div class="props-grid">
            <div class="prop-card"><span>Таңдама көлемі ${M('$n$')}</span><b>${stats.total}</b></div>
            <div class="prop-card"><span>Орта мән ${M('$\\bar{x}$')}</span><b style="color:${st.outlierOn ? 'var(--warn)' : 'var(--ink)'}">${stats.mean.toFixed(2).replace('.', ',')}</b></div>
            <div class="prop-card"><span>Медиана ${M('$M_e$')}</span><b style="color:var(--ch4)">${String(stats.median).replace('.', ',')}</b></div>
            <div class="prop-card"><span>Мода ${M('$M_o$')}</span><b>${stats.modeStr}</b></div>
            <div class="prop-card"><span>Өзгеріс ауқымы ${M('$R$')}</span><b>${stats.range}</b></div>
          </div>

          <div style="margin-top:12px">
            <div style="font-size:.82rem;font-weight:700;color:var(--muted)">Вариациялық қатар (жасыл түспен — медиана):</div>
            <div class="var-strip">${varStrip}</div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <h3>Жиілік кестесі & Деректер</h3>
            <button class="btn sm outline" id="lab4-reset">${I.icon('reset', 14)} Қалпына</button>
          </div>
          <div class="preset-strip">
            <span class="preset-label">Деректер:</span>
            ${Object.entries(PRESETS).map(([k, p]) => `<button class="preset-chip" data-lab4-pre="${k}">${p.name}</button>`).join('')}
          </div>
          <table class="data-table">
            <thead>
              <tr><th>${M('$x_i$')}</th><th>${M('$n_i$')}</th><th>${M('$\\omega_i$')}</th><th>${M('$N_i$')}</th><th>${M('$x_i n_i$')}</th></tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>

          <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line)">
            <label for="lab4-raw" style="display:block;font-size:.84rem;font-weight:700;margin-bottom:6px">Өз сандар қатарыңды енгіз (үтірмен бөл):</label>
            <div style="display:flex;gap:8px">
              <input id="lab4-raw" class="math-input" type="text" value="${global.MathML.esc(st.rawInput)}" style="padding:8px 12px;font-size:.92rem">
              <button class="btn sm primary" id="lab4-parse">Тұрғызу</button>
            </div>
          </div>

          ${st.outlierOn ? `
            <div class="note warn" style="margin-top:12px">
              <div class="note-icon">${I.icon('hint', 20)}</div>
              <div class="note-body"><b>Ауытқу әсерін бақыла!</b> Бір ғана шектен тыс мән қосылғанда <b>Арифметикалық орта (${M('$\\bar{x}$')})</b> күрт өсті, ал <b>Медиана (${M('$M_e$')})</b> орнықты қалды!</div>
            </div>
          ` : `
            <div class="note info" style="margin-top:12px">
              <div class="note-icon">${I.icon('hint', 20)}</div>
              <div class="note-body">«Ауытқу қосу» батырмасын басып, экстремалды санның орта мән мен медианаға әсерін салыстыр!</div>
            </div>
          `}
        </div>
      </div>

      ${global.LabUI ? global.LabUI.renderMissions(4, missions, 'var(--ch4)') : ''}
    `;

    container.querySelectorAll('[data-lab4-chart]').forEach((b) => {
      b.onclick = () => {
        st.chart = b.dataset.lab4Chart;
        st.visitedCharts[st.chart] = true;
        render(container);
      };
    });
    container.querySelectorAll('[data-lab4-unit]').forEach((b) => {
      b.onclick = () => { st.unit = b.dataset.lab4Unit; render(container); };
    });
    container.querySelectorAll('[data-lab4-pre]').forEach((b) => {
      b.onclick = () => {
        const k = b.dataset.lab4Pre;
        st.data = PRESETS[k].data.map((r) => ({ ...r }));
        st.outlierOn = false;
        render(container);
      };
    });
    container.querySelectorAll('[data-lab4-inc]').forEach((b) => {
      b.onclick = () => { const i = +b.dataset.lab4Inc; if (st.data[i].n < 25) st.data[i].n++; render(container); };
    });
    container.querySelectorAll('[data-lab4-dec]').forEach((b) => {
      b.onclick = () => { const i = +b.dataset.lab4Dec; if (st.data[i].n > 0) st.data[i].n--; render(container); };
    });
    const outBtn = container.querySelector('#lab4-outlier');
    if (outBtn) outBtn.onclick = () => { st.outlierOn = !st.outlierOn; render(container); };

    const parseBtn = container.querySelector('#lab4-parse');
    if (parseBtn) parseBtn.onclick = () => {
      const inp = container.querySelector('#lab4-raw');
      if (!inp) return;
      st.rawInput = inp.value;
      const nums = inp.value.split(/[\s,;]+/).map(Number).filter((v) => Number.isFinite(v));
      if (nums.length >= 2) {
        const counts = new Map();
        nums.forEach((v) => counts.set(v, (counts.get(v) || 0) + 1));
        const sorted = Array.from(counts.entries()).sort((a, b) => a[0] - b[0]).slice(0, 8);
        st.data = sorted.map(([x, n]) => ({ x, n }));
        st.outlierOn = false;
        render(container);
      }
    };
    const rb = container.querySelector('#lab4-reset');
    if (rb) rb.onclick = () => {
      st.data = PRESETS.grades.data.map((r) => ({ ...r }));
      st.outlierOn = false;
      render(container);
    };
  }

  global.Labs[4] = { title: 'Статистика және деректер аналитикасы', render };
})(window);
