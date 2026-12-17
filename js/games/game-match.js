/* ==========================================================================
   Game 1: «Формула жұбын тап» — 6 тарау бойынша сәйкестендіру ойыны
   ========================================================================== */
(function (global) {
  'use strict';
  global.Games = global.Games || {};

  const POOLS = [
    {
      name: '1–2 тарау: Дәрежелер мен көпмүшелер',
      pairs: [
        ['$a^m \\cdot a^n$', '$a^{m+n}$'],
        ['$a^{-n}$', '$\\frac{1}{a^n}$'],
        ['$(2a^2)^3$', '$8a^6$'],
        ['$5^{-2}$', '$\\frac{1}{25}$'],
        ['$0,00072$', '$7,2 \\cdot 10^{-4}$'],
        ['$12a^2b - 8ab^2$', '$4ab(3a - 2b)$']
      ]
    },
    {
      name: '3–4 тарау: Функция және Статистика',
      pairs: [
        ['$y = kx + b$', 'Түзу сызық'],
        ['$y = ax^2$', 'Парабола'],
        ['$y = ax^3$', 'Кубтық парабола'],
        ['$y = \\frac{k}{x}$', 'Гипербола'],
        ['$\\omega_i = \\frac{n_i}{n}$', 'Салыстырмалы жиілік'],
        ['$R = x_{\\max} - x_{\\min}$', 'Таңдама ауқымы']
      ]
    },
    {
      name: '5–6 тарау: ҚКФ және Рационал бөлшектер',
      pairs: [
        ['$(a + b)^2$', '$a^2 + 2ab + b^2$'],
        ['$a^2 - b^2$', '$(a - b)(a + b)$'],
        ['$a^3 + b^3$', '$(a + b)(a^2 - ab + b^2)$'],
        ['$\\frac{x^2 - 9}{x - 3}$', '$x + 3$'],
        ['$\\frac{a - b}{b - a}$', '$-1$'],
        ['$\\frac{a}{b} : \\frac{c}{d}$', '$\\frac{ad}{bc}$']
      ]
    }
  ];

  let st = null;

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startRound(poolIdx) {
    const pool = POOLS[poolIdx];
    const left = shuffle(pool.pairs.map((p, i) => ({ id: i, text: p[0] })));
    const right = shuffle(pool.pairs.map((p, i) => ({ id: i, text: p[1] })));
    st = { poolIdx, left, right, selL: null, selR: null, matched: {}, mistakes: 0, shake: null, won: false };
  }

  function render(container) {
    if (!st) startRound(0);
    const M = global.MathML.render;
    const matchedCount = Object.keys(st.matched).length;
    const total = st.left.length;

    container.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2>Формула жұбын тап</h2>
            <p style="color:var(--muted);font-size:.9rem">Сол жақтан бір өрнекті, оң жақтан оған тепе-тең жұбын таңда!</p>
          </div>
          <span class="tag" style="--accent:var(--ch5)">${matchedCount} / ${total} жұп · Қате: ${st.mistakes}</span>
        </div>

        <div class="btn-row" style="margin-top:0;margin-bottom:14px">
          ${POOLS.map((p, i) => `<button class="btn sm ${st.poolIdx === i ? 'primary' : 'outline'}" data-m-pool="${i}">${p.name}</button>`).join('')}
        </div>

        ${st.won ? `
          <div class="note good">
            <div class="note-icon">${global.Icons.icon('award', 24)}</div>
            <div class="note-body"><b>Тамаша жеңіс!</b> Барлық ${total} жұпты ${st.mistakes} қатемен сәйкестендірдің! <b>+30 XP</b> қосылды!</div>
          </div>
          <div class="btn-row">
            <button class="btn primary" id="m-again">${global.Icons.icon('reset', 17)} Тағы ойнау</button>
            <button class="btn soft" id="m-next-pool">${global.Icons.icon('next', 17)} Келесі жиынтық</button>
          </div>
        ` : `
          <div class="match-grid">
            <div class="match-col">
              ${st.left.map((item) => `
                <button class="match-card ${st.matched[item.id] ? 'matched' : st.selL === item.id ? 'selected' : ''} ${st.shake && st.shake[0] === item.id ? 'shake' : ''}"
                  data-ml="${item.id}" ${st.matched[item.id] ? 'disabled' : ''}>
                  ${M(item.text)}
                </button>
              `).join('')}
            </div>
            <div class="match-col">
              ${st.right.map((item) => `
                <button class="match-card ${st.matched[item.id] ? 'matched' : st.selR === item.id ? 'selected' : ''} ${st.shake && st.shake[1] === item.id ? 'shake' : ''}"
                  data-mr="${item.id}" ${st.matched[item.id] ? 'disabled' : ''}>
                  ${M(item.text)}
                </button>
              `).join('')}
            </div>
          </div>
        `}
      </div>
    `;

    function checkPair() {
      if (st.selL === null || st.selR === null) return;
      if (st.selL === st.selR) {
        st.matched[st.selL] = true;
        st.selL = null;
        st.selR = null;
        global.FX.soundCorrect();
        if (Object.keys(st.matched).length === total) {
          st.won = true;
          global.Store.state.games.matchWins = (global.Store.state.games.matchWins || 0) + 1;
          global.Store.save();
          global.App.updateHeader();
          global.FX.celebrate(30, '+30 XP · Жұбын тап!');
        }
        render(container);
      } else {
        st.mistakes++;
        st.shake = [st.selL, st.selR];
        st.selL = null;
        st.selR = null;
        global.FX.soundWrong();
        render(container);
        setTimeout(() => { if (st) { st.shake = null; render(container); } }, 420);
      }
    }

    container.querySelectorAll('[data-m-pool]').forEach((b) => {
      b.onclick = () => { startRound(+b.dataset.mPool); render(container); };
    });
    container.querySelectorAll('[data-ml]').forEach((b) => {
      b.onclick = () => { st.selL = +b.dataset.ml; if (st.selR !== null) checkPair(); else render(container); };
    });
    container.querySelectorAll('[data-mr]').forEach((b) => {
      b.onclick = () => { st.selR = +b.dataset.mr; if (st.selL !== null) checkPair(); else render(container); };
    });
    const ag = container.querySelector('#m-again');
    if (ag) ag.onclick = () => { startRound(st.poolIdx); render(container); };
    const np = container.querySelector('#m-next-pool');
    if (np) np.onclick = () => { startRound((st.poolIdx + 1) % POOLS.length); render(container); };
  }

  global.Games.match = { title: 'Формула жұбын тап', render };
})(window);
