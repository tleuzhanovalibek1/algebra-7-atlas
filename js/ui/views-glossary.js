/* ==========================================================================
   Views: Formula Cheat Sheet, 3-Language Glossary & Interactive Squares Table
   ========================================================================== */
(function (global) {
  'use strict';
  global.Views = global.Views || {};

  let st = { tab: 'formulas', filterCh: 0, query: '', sqNum: 25 };

  function renderGlossary(app) {
    const M = global.MathML.render;
    const I = global.Icons;

    let bodyHTML = '';

    if (st.tab === 'formulas') {
      bodyHTML = `
        <div class="grid-2">
          ${global.ALGEBRA7.formulaSheet.map((grp) => `
            <section class="panel" style="border-top:4px solid ${grp.color}">
              <h3 style="margin-bottom:14px">${grp.chapter}</h3>
              <div class="rule-list" style="margin:0">
                ${grp.items.map(([name, f]) => `
                  <div class="rule-item">
                    <span class="rule-item-name">${name}</span>
                    <span style="font-size:1.05rem">${M(f)}</span>
                  </div>
                `).join('')}
              </div>
            </section>
          `).join('')}
        </div>
      `;
    } else if (st.tab === 'dict') {
      const qNorm = st.query.trim().toLowerCase();
      const rows = global.ALGEBRA7.glossary.filter((g) => {
        if (st.filterCh && g.ch !== st.filterCh) return false;
        if (!qNorm) return true;
        return (g.kk + ' ' + g.ru + ' ' + g.en).toLowerCase().includes(qNorm);
      });

      bodyHTML = `
        <div class="panel">
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px">
            <input id="gl-search" class="math-input" style="max-width:340px;padding:9px 13px;font-size:.94rem" type="search" value="${global.MathML.esc(st.query)}" placeholder="Термин іздеу (қаз / рус / eng)...">
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="btn sm ${st.filterCh === 0 ? 'primary' : 'outline'}" data-gl-ch="0">Барлығы</button>
              ${[1, 2, 3, 4, 5, 6].map((n) => `<button class="btn sm ${st.filterCh === n ? 'primary' : 'outline'}" data-gl-ch="${n}">${n}-тарау</button>`).join('')}
            </div>
          </div>

          <div style="overflow-x:auto">
            <table class="data-table left-align">
              <thead>
                <tr><th>Тарау</th><th>Қазақша</th><th>Русский</th><th>English</th><th>Формула / Сипаттама</th></tr>
              </thead>
              <tbody>
                ${rows.map((g) => `
                  <tr>
                    <td><span class="tag" style="--accent:var(--ch${g.ch})">${g.ch}</span></td>
                    <td><b>${g.kk}</b></td>
                    <td>${g.ru}</td>
                    <td><i>${g.en}</i></td>
                    <td>${M(g.formula)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else {
      // Interactive Squares Table 10..99 (Abylkasymova p.281 & Sirotina p.6)
      const tens = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      const ones = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
      bodyHTML = `
        <div class="panel">
          <div class="panel-head">
            <div>
              <h3>10-нан 99-ға дейінгі натурал сандардың квадраттар кестесі</h3>
              <p style="color:var(--muted);font-size:.88rem">Әбілқасымова 2025 (281-бет) және Сиротина Тренажёр (6-бет). Кез келген ұяшықты басып тексер!</p>
            </div>
            <div class="formula-banner" style="margin:0;padding:8px 16px">
              ${global.MathML.expr(`${st.sqNum}^2 = ${st.sqNum * st.sqNum}`, false)}
            </div>
          </div>
          <div style="overflow-x:auto">
            <table class="data-table">
              <thead>
                <tr><th>Ондық \\ Бірлік</th>${ones.map((o) => `<th>${o}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${tens.map((t) => `
                  <tr>
                    <th>${t}</th>
                    ${ones.map((o) => {
                      const n = t * 10 + o;
                      const active = n === st.sqNum;
                      return `<td style="padding:0"><button data-sq="${n}" style="width:100%;padding:9px 6px;font-weight:${active ? '800' : '500'};background:${active ? 'var(--primary)' : 'transparent'};color:${active ? '#fff' : 'inherit'};border-radius:${active ? '6px' : '0'}">${n * n}</button></td>`;
                    }).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    app.innerHTML = `
      <div class="page-header">
        <div>
          <span class="tag" style="--accent:var(--ch2)">Анықтамалық · 7 оқулық</span>
          <h1>Формулалар, Үштілді сөздік және Кестелер</h1>
          <p>7-сынып алгебрасының барлық негізгі формулалары, терминдері және 10–99 квадраттар кестесі.</p>
        </div>
        <button class="btn sm soft no-print" onclick="window.print()">${I.icon('print', 15)} Анықтамалықты басу</button>
      </div>

      <div class="seg-tabs no-print">
        <button class="seg-tab ${st.tab === 'formulas' ? 'active' : ''}" data-gl-tab="formulas">${I.icon('sigma', 16)} Формулалар</button>
        <button class="seg-tab ${st.tab === 'dict' ? 'active' : ''}" data-gl-tab="dict">${I.icon('glossary', 16)} Үштілді сөздік (${global.ALGEBRA7.glossary.length})</button>
        <button class="seg-tab ${st.tab === 'squares' ? 'active' : ''}" data-gl-tab="squares">${I.icon('poly', 16)} Квадраттар кестесі (10–99)</button>
      </div>

      ${bodyHTML}
    `;

    app.querySelectorAll('[data-gl-tab]').forEach((b) => {
      b.onclick = () => { st.tab = b.dataset.glTab; renderGlossary(app); };
    });
    app.querySelectorAll('[data-gl-ch]').forEach((b) => {
      b.onclick = () => { st.filterCh = +b.dataset.glCh; renderGlossary(app); };
    });
    const inp = app.querySelector('#gl-search');
    if (inp) {
      inp.oninput = () => {
        st.query = inp.value;
        const pos = inp.selectionStart;
        renderGlossary(app);
        const again = app.querySelector('#gl-search');
        if (again) { again.focus(); again.setSelectionRange(pos, pos); }
      };
    }
    app.querySelectorAll('[data-sq]').forEach((b) => {
      b.onclick = () => { st.sqNum = +b.dataset.sq; renderGlossary(app); };
    });
  }

  global.Views.glossary = renderGlossary;
})(window);
