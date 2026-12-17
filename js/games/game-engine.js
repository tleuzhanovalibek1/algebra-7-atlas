/* ==========================================================================
   Games Hub & Labs Hub Views
   ========================================================================== */
(function (global) {
  'use strict';

  function renderGamesView(app, activeGame) {
    if (global.Games.sprint && global.Games.sprint.cleanup) global.Games.sprint.cleanup();

    const list = [
      { id: 'match', icon: 'poly', accent: 'var(--ch5)', title: 'Формула жұбын тап', desc: '6 тараудың формулалары мен тепе-тең өрнектерін жұпта (+30 XP).' },
      { id: 'sprint', icon: 'zap', accent: 'var(--ch6)', title: 'Блиц-дуэль (60 сек)', desc: 'Ақиқат па, Жалған ба? Комбо-серия жинап рекорд орнат!' },
      { id: 'target', icon: 'target', accent: 'var(--ch3)', title: 'График нысанасы', desc: 'Түзу, парабола және гиперболамен жұлдыздарды көзде (10 кезең).' },
      { id: 'builder', icon: 'shield', accent: 'var(--ch2)', title: 'Алгебра конструкторы', desc: 'Күрделі есептерді дұрыс түрлендіру қадамдарынан құрастыр.' }
    ];

    const current = activeGame && global.Games[activeGame] ? activeGame : null;

    app.innerHTML = `
      <div class="page-header">
        <div>
          <span class="tag" style="--accent:var(--ch5)">Геймификация · 4 ойын режимі</span>
          <h1>Алгебра ойын аренасы</h1>
          <p>Біліміңді ойын арқылы шыңда, XP ұпайларын жина және марапаттарды аш!</p>
        </div>
        ${current ? `<a class="btn outline" href="#games">${global.Icons.icon('back', 16)} Барлық ойындар</a>` : ''}
      </div>

      ${!current ? `
        <div class="grid-2">
          ${list.map((g) => `
            <a class="game-banner-card" href="#games/${g.id}" style="--accent:${g.accent}">
              <div class="chapter-card-top">
                <div class="chapter-icon">${global.Icons.icon(g.icon, 24)}</div>
                <span class="tag">${g.id === 'target' ? Object.keys(global.Store.state.games.targetSolved || {}).length + ' / 10 кезең' : g.id === 'sprint' ? 'Рекорд: ' + (global.Store.state.games.sprintBest || 0) : 'Интерактивті'}</span>
              </div>
              <h3>${g.title}</h3>
              <p style="color:var(--muted);font-size:.92rem">${g.desc}</p>
              <div style="margin-top:8px;color:var(--accent);font-weight:700;font-size:.9rem;display:inline-flex;align-items:center;gap:6px">
                Ойынды бастау ${global.Icons.icon('next', 16)}
              </div>
            </a>
          `).join('')}
        </div>
      ` : `<div id="game-stage"></div>`}
    `;

    if (current) {
      global.Games[current].render(app.querySelector('#game-stage'));
    }
  }

  /* Shared Lab Mission & UI Helper */
  const LabUI = {
    checkMissions(labNum, missions) {
      let earnedAny = false;
      missions.forEach((m) => {
        const key = `${labNum}:${m.id}`;
        if (!global.Store.isLabMissionDone(key) && m.check()) {
          const xp = global.Store.completeLabMission(key, m.xp || 15);
          if (xp) {
            earnedAny = true;
            if (global.App) global.App.updateHeader();
            if (global.FX) {
              global.FX.soundCorrect();
              global.FX.launchConfetti(24);
              global.FX.showToast(`+${xp} XP · Миссия: ${m.short || m.title}`);
            }
          }
        }
      });
      if (earnedAny) LabUI.refreshHubCounters();
      return earnedAny;
    },

    renderMissions(labNum, missions, accentVar) {
      const M = global.MathML.render;
      const I = global.Icons;
      const doneCnt = missions.filter((m) => global.Store.isLabMissionDone(`${labNum}:${m.id}`)).length;
      return `
        <div class="lab-missions-bar" style="--accent:${accentVar || `var(--ch${labNum})`}">
          <div class="lab-missions-head">
            <div class="lab-missions-title">
              ${I.icon('target', 17)}
              <span>Зерттеу миссиялары</span>
              <span class="mission-pill">${doneCnt} / ${missions.length} орындалды</span>
            </div>
            <small>Параметрлермен тәжірибе жасап, әр миссия үшін <b>+15 XP</b> жина!</small>
          </div>
          <div class="lab-missions-grid">
            ${missions.map((m) => {
              const ok = global.Store.isLabMissionDone(`${labNum}:${m.id}`);
              return `
                <div class="mission-card ${ok ? 'done' : ''}">
                  <span class="mission-check">${ok ? I.icon('check', 15) : '★'}</span>
                  <div class="mission-body">
                    <b>${M(m.title)}</b>
                    <small>${M(m.hint)}</small>
                  </div>
                  <span class="mission-xp">${ok ? 'Орындалды' : `+${m.xp || 15} XP`}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    },

    refreshHubCounters() {
      const totalEl = document.getElementById('labs-total-missions');
      const fillEl = document.getElementById('labs-total-fill');
      const totalDone = global.Store.countLabMissions();
      if (totalEl) totalEl.textContent = `${totalDone} / 18 зерттеу миссиясы`;
      if (fillEl) fillEl.style.width = `${Math.round((totalDone / 18) * 100)}%`;
      for (let i = 1; i <= 6; i++) {
        const badge = document.getElementById(`lab-tab-cnt-${i}`);
        if (badge) {
          const c = global.Store.countLabMissions(i);
          badge.textContent = `${c}/3`;
          badge.classList.toggle('all-done', c >= 3);
        }
      }
    }
  };

  global.LabUI = LabUI;

  function renderLabsView(app, chNum) {
    if (global.Labs && global.Labs.cleanup) global.Labs.cleanup();
    const num = [1, 2, 3, 4, 5, 6].includes(Number(chNum)) ? Number(chNum) : 3;
    const bonus = global.Store.visitLab(num);
    if (bonus) {
      global.App.updateHeader();
      global.FX.showToast(`+${bonus} XP · Зертхана ашылды!`);
    }

    const tabs = [
      [1, '1. Дәреже & 10ⁿ', 'powers', 'Қасиеттер, Цикл, Ғарыш'],
      [2, '2. Аудан плиткасы', 'poly', 'Көбейту, Жіктеу, Нөл-жұп'],
      [3, '3. Функция графигі', 'func', 'Түзу, Парабола, Гипербола'],
      [4, '4. Статистика', 'stat', '4 диаграмма, Outlier'],
      [5, '5. ҚКФ & 3D Куб', 'sigma', 'Анимация, (a±b)², (a+b)³'],
      [6, '6. Бөлшек & ММЖ', 'frac', 'Хирург, Таңба, Зонд']
    ];

    const totalDone = global.Store.countLabMissions();
    const pct = Math.round((totalDone / 18) * 100);

    app.innerHTML = `
      <div class="lab-hub-hero" style="--accent:var(--ch${num})">
        <div class="lab-hub-top">
          <div>
            <span class="tag" style="--accent:var(--ch${num})">Интерактивті STEM зертхана · 6 тарау</span>
            <h1>Визуалды алгебра зертханалары</h1>
            <p>Тірі графиктер, геометриялық анимациялар, 3D кубтар және 18 зерттеу миссиясы арқылы формулаларды өз қолыңмен аш!</p>
          </div>
          <div class="lab-hub-progress">
            <div class="lab-hub-prog-head">
              <strong id="labs-total-missions">${totalDone} / 18 зерттеу миссиясы</strong>
              <span>${pct}%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" id="labs-total-fill" style="width:${pct}%"></div></div>
            <a class="btn sm outline" href="#chapter/${num}" style="margin-top:10px;width:100%;justify-content:center">
              ${global.Icons.icon('book', 15)} ${num}-тарау сабақтарына өту
            </a>
          </div>
        </div>
      </div>

      <div class="lab-tabs lab-tabs-rich">
        ${tabs.map(([id, label, ic, sub]) => {
          const cnt = global.Store.countLabMissions(id);
          return `
            <a class="lab-tab-card ${id === num ? 'active' : ''}" href="#lab/${id}" style="--accent:var(--ch${id})">
              <div class="lab-tab-card-top">
                <span class="lab-tab-ic">${global.Icons.icon(ic, 17)}</span>
                <span class="lab-tab-badge ${cnt >= 3 ? 'all-done' : ''}" id="lab-tab-cnt-${id}">${cnt}/3</span>
              </div>
              <b>${label}</b>
              <small>${sub}</small>
            </a>
          `;
        }).join('')}
      </div>

      <div id="lab-stage"></div>
    `;

    if (global.Labs && global.Labs[num]) {
      global.Labs[num].render(app.querySelector('#lab-stage'));
    }
  }

  global.Views = global.Views || {};
  global.Views.games = renderGamesView;
  global.Views.labs = renderLabsView;
})(window);
