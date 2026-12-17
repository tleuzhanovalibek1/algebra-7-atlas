/* ==========================================================================
   Game 2: «Блиц-дуэль: Ақиқат па, Жалған ба?» — 60 секундтық комбо-спринт
   ========================================================================== */
(function (global) {
  'use strict';
  global.Games = global.Games || {};

  const STATEMENTS = [
    { tex: '$(-3)^4 = 81$', ok: true, why: 'Жұп дәреже теріс санды оң етеді.' },
    { tex: '$-3^4 = 81$', ok: false, why: 'Жақшасыз $-3^4 = -(3^4) = -81$.' },
    { tex: '$2^3 \\cdot 2^4 = 2^7$', ok: true, why: 'Көбейтуде көрсеткіштер қосылады: $3 + 4 = 7$.' },
    { tex: '$2^3 + 2^4 = 2^7$', ok: false, why: '$8 + 16 = 24 \\neq 128$. Қосуда көрсеткіштер қосылмайды!' },
    { tex: '$5^{-2} = \\frac{1}{25}$', ok: true, why: '$a^{-n} = \\frac{1}{a^n}$.' },
    { tex: '$5^{-2} = -25$', ok: false, why: 'Теріс көрсеткіш бөлшек береді: $\\frac{1}{25} > 0$.' },
    { tex: '$(-7)^0 = 1$', ok: true, why: 'Нөлден өзге кез келген санның $0$-дәрежесі $1$.' },
    { tex: '$0,0007 = 7 \\cdot 10^{-4}$', ok: true, why: 'Үтір оңға $4$ орын жылжиды.' },
    { tex: '$35 \\cdot 10^4$ — санның стандарт түрі', ok: false, why: '$a$ саны $1 \\le a < 10$ болуы керек ($3,5 \\cdot 10^5$).' },
    { tex: '$(3x^2)^2 = 9x^4$', ok: true, why: '$3^2 = 9$ және $(x^2)^2 = x^4$.' },
    { tex: '$(3x^2)^2 = 3x^4$', ok: false, why: '$3$ коэффициентін де квадраттау керек: $9x^4$.' },
    { tex: '$5a^2b^3$ бірмүшесінің дәрежесі $5$-ке тең', ok: true, why: '$2 + 3 = 5$.' },
    { tex: '$(a + b)^2 = a^2 + b^2$', ok: false, why: 'Ортаңғы $+2ab$ мүшесі жетіспейді!' },
    { tex: '$(a - b)^2 = a^2 - 2ab + b^2$', ok: true, why: 'Айырманың квадраты формуласы дұрыс.' },
    { tex: '$a^2 - b^2 = (a - b)(a + b)$', ok: true, why: 'Квадраттар айырмасы формуласы.' },
    { tex: '$x^3 + 8 = (x + 2)(x^2 - 2x + 4)$', ok: true, why: 'Кубтар қосындысы формуласы дұрыс.' },
    { tex: '$x^3 - 8 = (x - 2)(x^2 - 2x + 4)$', ok: false, why: 'Екінші жақшада $+2x$ болуы керек!' },
    { tex: '$y = 2x + 1$ және $y = 2x - 5$ түзулері параллель', ok: true, why: '$k_1 = k_2 = 2$, $b_1 \\neq b_2$.' },
    { tex: '$y = -3x^2$ параболасының тармақтары жоғары қарайды', ok: false, why: '$a = -3 < 0$ болғандықтан, тармақтары төмен қарайды.' },
    { tex: '$y = \\frac{6}{x}$ гиперболасы I және III ширектерде жатады', ok: true, why: '$k = 6 > 0$.' },
    { tex: '$\\frac{x + 3}{x} = 3$', ok: false, why: 'Қосылғыштарды қысқартуға болмайды!' },
    { tex: '$\\frac{x^2 - 9}{x - 3} = x + 3 \\; (x \\neq 3)$', ok: true, why: '$(x - 3)(x + 3)/(x - 3) = x + 3$.' },
    { tex: '$\\frac{a - b}{b - a} = -1 \\; (a \\neq b)$', ok: true, why: '$b - a = -(a - b)$.' },
    { tex: 'Салыстырмалы жиіліктердің қосындысы әрқашан $1$-ге тең', ok: true, why: '$\\sum \\omega_i = \\frac{\\sum n_i}{n} = 1$.' }
  ];

  let timer = null;
  let st = null;

  function stopTimer() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  function start(container) {
    stopTimer();
    const deck = [...STATEMENTS].sort(() => Math.random() - 0.5);
    st = { running: true, over: false, deck, idx: 0, score: 0, combo: 0, time: 60, lastFeedback: null };
    timer = setInterval(() => {
      if (!st || !st.running) { stopTimer(); return; }
      st.time--;
      const tEl = container.querySelector('#sp-time');
      if (tEl) tEl.textContent = st.time + ' с';
      if (st.time <= 0) finish(container);
    }, 1000);
    render(container);
  }

  function finish(container) {
    stopTimer();
    if (!st) return;
    st.running = false;
    st.over = true;
    const prev = global.Store.state.games.sprintBest || 0;
    if (st.score > prev) {
      global.Store.state.games.sprintBest = st.score;
      global.Store.save();
      global.App.updateHeader();
      global.FX.celebrate(Math.max(10, Math.floor((st.score - prev) / 2)), `Жаңа рекорд: ${st.score} ұпай!`);
    }
    render(container);
  }

  function render(container) {
    const M = global.MathML.render;
    const best = global.Store.state.games.sprintBest || 0;

    if (!st) {
      container.innerHTML = `
        <div class="panel" style="text-align:center;padding:34px 24px">
          <span class="tag" style="--accent:var(--ch6)">60 секундтық аркада</span>
          <h2 style="margin:12px 0 8px">Блиц-дуэль: Ақиқат па, Жалған ба?</h2>
          <p style="color:var(--muted);max-width:52ch;margin:0 auto 20px">
            7-сынып алгебрасының формулалары мен тұзақ-сұрақтарына жылдам жауап бер! Қатарынан дұрыс жауаптар комбо-ұпай береді.
          </p>
          <p style="font-weight:700;margin-bottom:20px">Үздік рекордың: <span style="color:var(--primary)">${best} ұпай</span></p>
          <button class="btn gold" id="sp-start">${global.Icons.icon('play', 18, true)} Спринтті бастау</button>
        </div>
      `;
      container.querySelector('#sp-start').onclick = () => start(container);
      return;
    }

    if (st.over) {
      container.innerHTML = `
        <div class="panel" style="text-align:center;padding:34px 24px">
          <span class="tag" style="--accent:var(--good)">Уақыт аяқталды!</span>
          <h2 style="margin:12px 0">Нәтижең: ${st.score} ұпай</h2>
          <p style="color:var(--muted);margin-bottom:20px">Үздік рекорд: <b>${Math.max(best, st.score)} ұпай</b></p>
          <button class="btn primary" id="sp-restart">${global.Icons.icon('reset', 17)} Қайта ойнау</button>
        </div>
      `;
      container.querySelector('#sp-restart').onclick = () => start(container);
      return;
    }

    const q = st.deck[st.idx % st.deck.length];
    const mult = st.combo >= 6 ? 3 : st.combo >= 3 ? 2 : 1;

    container.innerHTML = `
      <div class="panel">
        <div class="sprint-hud">
          <div class="sprint-stat" style="color:var(--warn)">${global.Icons.icon('clock', 20)} <span id="sp-time">${st.time} с</span></div>
          <div class="sprint-stat" style="color:var(--primary)">${global.Icons.icon('zap', 20, true)} ${st.score} ұпай</div>
          <div class="sprint-stat" style="color:#df5c2d">${global.Icons.icon('flame', 20, true)} Серия: ${st.combo} (×${mult})</div>
        </div>

        <div class="sprint-statement">${M(q.tex)}</div>

        <div class="grid-2">
          <button class="btn primary" style="min-height:56px;font-size:1.05rem;background:var(--good);box-shadow:0 4px 0 #086e4c" id="sp-true">
            ${global.Icons.icon('check', 20)} Ақиқат (Дұрыс)
          </button>
          <button class="btn primary" style="min-height:56px;font-size:1.05rem;background:var(--warn);box-shadow:0 4px 0 #a33023" id="sp-false">
            ${global.Icons.icon('close', 20)} Жалған (Қате)
          </button>
        </div>

        ${st.lastFeedback ? `
          <div class="note ${st.lastFeedback.ok ? 'good' : 'warn'}" style="margin-top:16px">
            <div class="note-icon">${global.Icons.icon(st.lastFeedback.ok ? 'check' : 'hint', 20)}</div>
            <div class="note-body">${M(st.lastFeedback.text)}</div>
          </div>
        ` : ''}
      </div>
    `;

    function answer(val) {
      if (val === q.ok) {
        st.combo++;
        const pts = 10 * (st.combo >= 6 ? 3 : st.combo >= 3 ? 2 : 1);
        st.score += pts;
        st.lastFeedback = { ok: true, text: `<b>Дұрыс! +${pts} ұпай.</b> ${q.why}` };
        global.FX.soundCorrect();
      } else {
        st.combo = 0;
        st.lastFeedback = { ok: false, text: `<b>Қате!</b> ${q.why}` };
        global.FX.soundWrong();
      }
      st.idx++;
      render(container);
    }

    container.querySelector('#sp-true').onclick = () => answer(true);
    container.querySelector('#sp-false').onclick = () => answer(false);
  }

  global.Games.sprint = { title: 'Блиц-дуэль', render, cleanup: stopTimer };
})(window);
