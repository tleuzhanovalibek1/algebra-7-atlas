/* ==========================================================================
   Game 3: «График нысанасы» — 10 кезең (Сызықтық, Парабола, Гипербола көздеу!)
   ========================================================================== */
(function (global) {
  'use strict';
  global.Games = global.Games || {};

  const LEVELS = [
    { kind: 'line', target: [1, 2], stars: [[-2, 0], [0, 2], [2, 4]], hint: '$b$ арқылы $Oy$ осіндегі $(0; 2)$ жұлдызға көтер, сосын $k$ арқылы көлбеулікті турала.' },
    { kind: 'line', target: [-1, 3], stars: [[0, 3], [2, 1], [3, 0]], hint: 'Түзу төмен түседі, сондықтан $k < 0$. $Oy$ қиылысуы $(0; 3)$.' },
    { kind: 'line', target: [2, -2], stars: [[0, -2], [1, 0], [2, 2]], hint: '$x$ $1$-ге өскенде $y$ $2$-ге өседі, демек $k = 2$.' },
    { kind: 'line', target: [-2, 1], stars: [[-1, 3], [0, 1], [2, -3]], hint: '$b = 1$, көлбеулігі $k = -2$.' },
    { kind: 'line', target: [0.5, -1], stars: [[-2, -2], [0, -1], [4, 1]], hint: '$x$ $2$-ге өскенде $y$ $1$-ге өседі: $k = 0,5$.' },
    { kind: 'line', target: [0, 3], stars: [[-3, 3], [0, 3], [3, 3]], hint: 'Көлденең түзуде $k = 0$, $b = 3$!' },
    { kind: 'para', target: [1], stars: [[-2, 4], [0, 0], [2, 4]], hint: '$x = 2$ кезінде $y = 4$, демек $a = 1$.' },
    { kind: 'para', target: [-0.5], stars: [[-2, -2], [0, 0], [2, -2]], hint: 'Тармақтары төмен ($a < 0$). $a \\cdot 4 = -2 \\Rightarrow a = -0,5$.' },
    { kind: 'hyp', target: [4], stars: [[-2, -2], [1, 4], [2, 2]], hint: 'Кез келген жұлдызда $k = x \\cdot y = 2 \\cdot 2 = 4$.' },
    { kind: 'hyp', target: [-6], stars: [[-3, 2], [-2, 3], [2, -3]], hint: 'II және IV ширектерде $k = (-2) \\cdot 3 = -6$.' }
  ];

  let st = { lvl: 0, p1: 1, p2: 0, msg: '', won: false };

  function initLevel(i) {
    st.lvl = i;
    const lv = LEVELS[i];
    st.p1 = lv.kind === 'line' ? 1 : lv.kind === 'para' ? 2 : 2;
    st.p2 = 0;
    st.msg = '';
    st.won = false;
  }

  function evalFn(kind, p1, p2, x) {
    if (kind === 'line') return p1 * x + p2;
    if (kind === 'para') return p1 * x * x;
    return p1 / x;
  }

  function buildSVG(lv) {
    const W = 500, H = 350, L = 6, B = 5;
    const X = (x) => ((x + L) / (2 * L)) * W;
    const Y = (y) => ((B - y) / (2 * B)) * H;

    let grid = '';
    for (let x = -L + 1; x < L; x++) {
      grid += `<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="var(--line)" stroke-width="1"/>`;
      if (x) grid += `<text x="${X(x)}" y="${Y(0) + 16}" fill="var(--muted)" font-size="11" text-anchor="middle">${x}</text>`;
    }
    for (let y = -B + 1; y < B; y++) {
      grid += `<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="var(--line)" stroke-width="1"/>`;
      if (y) grid += `<text x="${X(0) - 8}" y="${Y(y) + 4}" fill="var(--muted)" font-size="11" text-anchor="end">${y}</text>`;
    }
    const axes = `<line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" stroke="var(--muted)" stroke-width="1.8"/><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${H}" stroke="var(--muted)" stroke-width="1.8"/>`;

    let d = '', pen = false;
    for (let i = 0; i <= 360; i++) {
      const x = -L + (2 * L * i) / 360;
      if (lv.kind === 'hyp' && Math.abs(x) < 0.08) { pen = false; continue; }
      const y = evalFn(lv.kind, st.p1, st.p2, x);
      if (!Number.isFinite(y) || Math.abs(y) > B * 2.5) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1);
      pen = true;
    }

    const starsSVG = lv.stars.map(([sx, sy]) => {
      const hit = Math.abs(evalFn(lv.kind, st.p1, st.p2, sx) - sy) < 0.05;
      return `<g transform="translate(${X(sx)} ${Y(sy)})">
        <path d="M0 -12 L3.4 -4 L12 -3 L5.6 2.8 L7.2 11 L0 6.8 L-7.2 11 L-5.6 2.8 L-12 -3 L-3.4 -4 Z"
          fill="${hit ? '#0e9468' : '#ffb82e'}" stroke="${hit ? '#085e41' : '#b86d06'}" stroke-width="1.6"/>
      </g>`;
    }).join('');

    return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}">${grid}${axes}<path d="${d}" fill="none" stroke="#5640e0" stroke-width="3.6" stroke-linecap="round"/>${starsSVG}</svg>`;
  }

  function render(container) {
    const M = global.MathML.render;
    const lv = LEVELS[st.lvl];
    const solvedMap = global.Store.state.games.targetSolved || {};
    const hits = lv.stars.filter(([sx, sy]) => Math.abs(evalFn(lv.kind, st.p1, st.p2, sx) - sy) < 0.05).length;

    function fmtLine(k, b) {
      let s = '';
      if (k !== 0) s += k === 1 ? 'x' : k === -1 ? '-x' : `${k}x`;
      if (b !== 0 || !s) {
        if (!s) s = String(b);
        else s += b > 0 ? ` + ${b}` : ` - ${-b}`;
      }
      return `y = ${s}`;
    }
    const eqTex =
      lv.kind === 'line'
        ? fmtLine(st.p1, st.p2)
        : lv.kind === 'para'
        ? `y = ${st.p1 === 1 ? '' : st.p1 === -1 ? '-' : st.p1}x^2`
        : `y = \\frac{${st.p1}}{x}`;

    container.innerHTML = `
      <div class="lab-layout">
        <div class="panel">
          <div class="panel-head">
            <h3>График нысанасы · ${st.lvl + 1}-кезең</h3>
            <span class="tag" style="--accent:var(--gold-deep)">Тигізді: ${hits} / 3 ★</span>
          </div>
          <div class="formula-banner" style="--accent:var(--ch3)">
            ${global.MathML.expr(eqTex.replace(/\./g, ','), true)}
          </div>
          ${buildSVG(lv)}
        </div>

        <div class="panel">
          <h3>Параметрді дәлдеп көзде!</h3>
          <p style="color:var(--muted);font-size:.9rem;margin:6px 0 14px">Барлық 3 жұлдызды график арқылы басып өт (+25 XP).</p>
          ${lv.kind === 'line' ? `
            <div class="slider-control">
              <div class="slider-top"><span>Көлбеулік ${M('$k$')}</span><span class="slider-val">${st.p1}</span></div>
              <div class="slider-row"><input type="range" min="-3" max="3" step="0.5" value="${st.p1}" id="gt-p1"></div>
            </div>
            <div class="slider-control">
              <div class="slider-top"><span>Ығысу ${M('$b$')}</span><span class="slider-val">${st.p2}</span></div>
              <div class="slider-row"><input type="range" min="-4" max="4" step="0.5" value="${st.p2}" id="gt-p2"></div>
            </div>
          ` : lv.kind === 'para' ? `
            <div class="slider-control">
              <div class="slider-top"><span>Коэффициент ${M('$a$')}</span><span class="slider-val">${st.p1}</span></div>
              <div class="slider-row"><input type="range" min="-3" max="3" step="0.5" value="${st.p1}" id="gt-p1"></div>
            </div>
          ` : `
            <div class="slider-control">
              <div class="slider-top"><span>Коэффициент ${M('$k$')}</span><span class="slider-val">${st.p1}</span></div>
              <div class="slider-row"><input type="range" min="-8" max="8" step="1" value="${st.p1}" id="gt-p1"></div>
            </div>
          `}

          <div class="btn-row">
            <button class="btn primary" id="gt-check">${global.Icons.icon('check', 17)} Тексеру</button>
            <button class="btn soft" id="gt-hint">${global.Icons.icon('hint', 17)} Ишара</button>
            ${st.won && st.lvl < LEVELS.length - 1 ? `<button class="btn gold" id="gt-next">${global.Icons.icon('next', 17)} Келесі кезең</button>` : ''}
          </div>
          ${st.msg ? `<div class="note ${st.won ? 'good' : 'info'}"><div class="note-icon">${global.Icons.icon(st.won ? 'check' : 'hint', 19)}</div><div class="note-body">${M(st.msg)}</div></div>` : ''}

          <div style="margin-top:18px">
            <b style="font-size:.88rem;color:var(--muted)">Кезеңдер (${Object.keys(solvedMap).length} / ${LEVELS.length})</b>
            <div class="num-grid" style="grid-template-columns:repeat(5,1fr)">
              ${LEVELS.map((_, i) => `<button class="num-btn ${solvedMap[i] ? 'solved' : ''} ${i === st.lvl ? 'current' : ''}" data-gt-lvl="${i}">${i + 1}</button>`).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    const s1 = container.querySelector('#gt-p1');
    if (s1) s1.oninput = () => {
      let v = Number(s1.value);
      if (lv.kind !== 'line' && v === 0) v = st.p1 > 0 ? -0.5 : 0.5;
      if (lv.kind === 'hyp' && Math.abs(v) < 1) v = v >= 0 ? 1 : -1;
      st.p1 = v;
      render(container);
    };
    const s2 = container.querySelector('#gt-p2');
    if (s2) s2.oninput = () => { st.p2 = Number(s2.value); render(container); };

    container.querySelector('#gt-hint').onclick = () => { st.msg = lv.hint; render(container); };
    container.querySelector('#gt-check').onclick = () => {
      if (hits === 3) {
        st.won = true;
        const already = !!solvedMap[st.lvl];
        global.Store.state.games.targetSolved[st.lvl] = true;
        global.Store.save();
        global.App.updateHeader();
        st.msg = already ? 'Үш жұлдызға да дәл тидің!' : 'Керемет дәлдік! <b>+25 XP</b> қосылды!';
        global.FX.celebrate(already ? 0 : 25, '+25 XP · График нысанасы!');
      } else {
        st.msg = `Қазір ${hits}/3 жұлдызға тиді. Графиктің үш жұлдыздың бәрінен өтуін бапта!`;
        global.FX.soundWrong();
      }
      render(container);
    };
    const nb = container.querySelector('#gt-next');
    if (nb) nb.onclick = () => { initLevel(st.lvl + 1); render(container); };
    container.querySelectorAll('[data-gt-lvl]').forEach((b) => {
      b.onclick = () => { initLevel(+b.dataset.gtLvl); render(container); };
    });
  }

  global.Games.target = { title: 'График нысанасы', render };
})(window);
