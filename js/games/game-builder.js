/* ==========================================================================
   Game 4: «Алгебра конструкторы» — Қадамдық түрлендіру пазлы (6 тарау)
   ========================================================================== */
(function (global) {
  'use strict';
  global.Games = global.Games || {};

  const PUZZLES = [
    {
      title: 'Дәрежелерді ықшамдау',
      start: '$\\frac{25^3 \\cdot 5^4}{125^3}$',
      steps: [
        { q: '1-қадам: Барлық негіздерді $5$-ке келтір:', choices: ['$\\frac{5^6 \\cdot 5^4}{5^9}$', '$\\frac{5^5 \\cdot 5^4}{5^6}$', '$\\frac{5^6 \\cdot 5^4}{5^6}$'], ok: 0 },
        { q: '2-қадам: Алымын көбейтіп, бөліміне бөл:', choices: ['$5^{10-9} = 5$', '$5^{24-9} = 5^{15}$', '$5^{10+9} = 5^{19}$'], ok: 0 }
      ]
    },
    {
      title: 'Топтаумен көбейткіштерге жіктеу',
      start: '$z^2 + 14z + 33$',
      steps: [
        { q: '1-қадам: Ортаңғы $14z$ мүшесін топтауға ыңғайлы етіп бөл:', choices: ['$z^2 + 3z + 11z + 33$', '$z^2 + 7z + 7z + 33$', '$z^2 + 10z + 4z + 33$'], ok: 0 },
        { q: '2-қадам: Жұптап ортақ көбейткішті шығар:', choices: ['$(z + 3)(z + 11)$', '$(z + 3)(z - 11)$', '$z(z + 14) + 33$'], ok: 0 }
      ]
    },
    {
      title: 'Толық жіктеу (Ортақ көбейткіш + ҚКФ)',
      start: '$3x^3 - 27x$',
      steps: [
        { q: '1-қадам: Ең үлкен ортақ көбейткішті шығар:', choices: ['$3x(x^2 - 9)$', '$3(x^3 - 9x)$', '$x(3x^2 - 27)$'], ok: 0 },
        { q: '2-қадам: Жақша ішіне квадраттар айырмасын қолдан:', choices: ['$3x(x - 3)(x + 3)$', '$3x(x - 3)^2$', '$3x(x - 9)(x + 9)$'], ok: 0 }
      ]
    },
    {
      title: 'Рационал бөлшекті ықшамдау (Кучер КР №6)',
      start: '$\\frac{x^2 + 25}{x^2 - 25} + \\frac{5}{5 - x}$',
      steps: [
        { q: '1-қадам: Екінші бөлшектің бөлімінен минус шығар ($5 - x = -(x - 5)$):', choices: ['$\\frac{x^2 + 25}{(x - 5)(x + 5)} - \\frac{5}{x - 5}$', '$\\frac{x^2 + 25}{(x - 5)(x + 5)} + \\frac{5}{x - 5}$', '$\\frac{x^2 + 25}{x - 5} - \\frac{5}{x + 5}$'], ok: 0 },
        { q: '2-қадам: Ортақ бөлімге келтіріп қысқарт:', choices: ['$\\frac{x(x - 5)}{(x - 5)(x + 5)} = \\frac{x}{x + 5}$', '$\\frac{x^2 + 5x}{(x - 5)(x + 5)} = \\frac{x}{x - 5}$', '$\\frac{x^2 - 25}{(x - 5)(x + 5)} = 1$'], ok: 0 }
      ]
    }
  ];

  let st = { pIdx: 0, sIdx: 0, trail: [], msg: '', done: false };

  function loadPuzzle(i) {
    st = { pIdx: i, sIdx: 0, trail: [], msg: '', done: false };
  }

  function render(container) {
    const M = global.MathML.render;
    const pz = PUZZLES[st.pIdx];
    const stepObj = pz.steps[st.sIdx];

    // Deterministic shuffle of 3 options per step
    const order = [0, 1, 2].sort((a, b) => ((st.pIdx * 7 + st.sIdx * 3 + a * 5) % 3) - ((st.pIdx * 7 + st.sIdx * 3 + b * 5) % 3));

    container.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2>Алгебра конструкторы · ${pz.title}</h2>
            <p style="color:var(--muted);font-size:.9rem">Өрнекті дұрыс түрлендіру қадамдарын таңдап тізбекті аяқта (+30 XP).</p>
          </div>
          <span class="tag" style="--accent:var(--ch2)">${st.pIdx + 1} / ${PUZZLES.length} пазл</span>
        </div>

        <div class="btn-row" style="margin-top:0;margin-bottom:14px">
          ${PUZZLES.map((p, i) => `<button class="btn sm ${i === st.pIdx ? 'primary' : 'outline'}" data-bd-p="${i}">${i + 1}-пазл</button>`).join('')}
        </div>

        <div class="formula-banner" style="--accent:var(--ch2)">
          <div class="formula-banner-label">Бастапқы өрнек</div>
          ${M(pz.start)}
        </div>

        <div class="step-list">
          ${st.trail.map((t, i) => `
            <div class="step-item" style="border-color:var(--good-border);background:var(--good-bg)">
              <span class="step-num" style="background:var(--good)">✓</span>
              <div class="step-body"><b>${i + 1}-қадам:</b> ${M(t)}</div>
            </div>
          `).join('')}
        </div>

        ${st.done ? `
          <div class="note good">
            <div class="note-icon">${global.Icons.icon('award', 22)}</div>
            <div class="note-body"><b>Керемет!</b> Пазл толық жиналды! <b>+30 XP</b> қосылды!</div>
          </div>
          <div class="btn-row">
            <button class="btn primary" id="bd-next">${global.Icons.icon('next', 17)} Келесі пазл</button>
          </div>
        ` : `
          <div class="q-prompt">${M(stepObj.q)}</div>
          <div class="options-grid" style="grid-template-columns:1fr">
            ${order.map((origIdx, k) => `
              <button class="option-btn" data-bd-opt="${origIdx}">
                <span class="option-letter">${'ABC'[k]}</span>
                <span class="option-label">${M(stepObj.choices[origIdx])}</span>
              </button>
            `).join('')}
          </div>
          ${st.msg ? `<div class="note warn"><div class="note-icon">${global.Icons.icon('hint', 19)}</div><div class="note-body">${M(st.msg)}</div></div>` : ''}
        `}
      </div>
    `;

    container.querySelectorAll('[data-bd-p]').forEach((b) => {
      b.onclick = () => { loadPuzzle(+b.dataset.bdP); render(container); };
    });
    container.querySelectorAll('[data-bd-opt]').forEach((b) => {
      b.onclick = () => {
        const chosen = +b.dataset.bdOpt;
        if (chosen === stepObj.ok) {
          st.trail.push(stepObj.choices[chosen]);
          st.sIdx++;
          st.msg = '';
          global.FX.soundCorrect();
          if (st.sIdx >= pz.steps.length) {
            st.done = true;
            global.Store.state.games.builderWins = (global.Store.state.games.builderWins || 0) + 1;
            global.Store.save();
            global.App.updateHeader();
            global.FX.celebrate(30, '+30 XP · Конструктор!');
          }
        } else {
          st.msg = 'Бұл қадамда алгебралық қате бар. Таңбалар мен дәрежелерді қайта тексер!';
          global.FX.soundWrong();
        }
        render(container);
      };
    });
    const nb = container.querySelector('#bd-next');
    if (nb) nb.onclick = () => { loadPuzzle((st.pIdx + 1) % PUZZLES.length); render(container); };
  }

  global.Games.builder = { title: 'Алгебра конструкторы', render };
})(window);
