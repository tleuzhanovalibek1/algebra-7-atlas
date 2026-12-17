/* ==========================================================================
   Algebra 7 Atlas — Main Application Router, Header Controller & Bootstrap
   ========================================================================== */
(function (global) {
  'use strict';

  const NAV_ITEMS = [
    ['home', 'Оқулық', 'book'],
    ['lab/3', 'Зертхана', 'lab'],
    ['games', 'Ойындар', 'game'],
    ['exams', 'БЖБ/ТЖБ', 'exam'],
    ['glossary', 'Анықтамалық', 'glossary'],
    ['profile', 'Жетістіктерім', 'award']
  ];

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
  }

  function updateHeader() {
    const I = global.Icons;
    const xp = global.Store.getTotalXp();
    const streak = global.Store.state.streak || 0;
    const soundOn = !!global.Store.state.sound;
    const isDark = global.Store.state.theme === 'dark';

    const xpEl = document.getElementById('hdr-xp');
    if (xpEl) xpEl.textContent = `${xp} XP`;

    const stEl = document.getElementById('hdr-streak');
    if (stEl) stEl.textContent = `${streak}`;

    const sndBtn = document.getElementById('btn-sound');
    if (sndBtn) {
      sndBtn.innerHTML = I.icon(soundOn ? 'sound' : 'mute', 18);
      sndBtn.setAttribute('aria-pressed', String(soundOn));
      sndBtn.title = soundOn ? 'Дыбысты өшіру' : 'Дыбысты қосу';
    }

    const thBtn = document.getElementById('btn-theme');
    if (thBtn) {
      thBtn.innerHTML = I.icon(isDark ? 'sun' : 'moon', 18);
      thBtn.title = isDark ? 'Жарық режим' : 'Қараңғы режим';
    }

    const hash = (location.hash || '#home').slice(1);
    const rootRoute = hash.split('/')[0] || 'home';
    document.querySelectorAll('.nav-link').forEach((a) => {
      const target = a.dataset.nav;
      const active =
        (target === 'home' && ['home', 'chapter', 'lesson'].includes(rootRoute)) ||
        (target === 'lab/3' && rootRoute === 'lab') ||
        (target === 'exams' && ['exams', 'exam'].includes(rootRoute)) ||
        target === rootRoute;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function buildHeader() {
    const I = global.Icons;
    const header = document.getElementById('site-header');
    header.innerHTML = `
      <div class="wrap header-inner">
        <a class="brand" href="#home" aria-label="Алгебра 7 Атласы · Басты бет">
          <span class="brand-mark">${I.icon('sigma', 22)}</span>
          <span class="brand-text">
            Алгебра <b>7</b> Атласы
            <span class="brand-sub">7 оқулық · Интерактивті курс</span>
          </span>
        </a>

        <nav class="main-nav" aria-label="Негізгі мәзір">
          ${NAV_ITEMS.map(([route, label, ic]) => `
            <a class="nav-link" href="#${route}" data-nav="${route}">
              ${I.icon(ic, 17)} <span>${label}</span>
            </a>
          `).join('')}
        </nav>

        <div class="header-tools">
          <button type="button" class="search-trigger" id="btn-search" aria-label="Іздеу">
            ${I.icon('search', 16)} <span>Іздеу...</span> <kbd>Ctrl K</kbd>
          </button>
          <a class="streak-pill" href="#profile" title="Қатесіз жауаптар сериясы">
            ${I.icon('flame', 16, true)} <span id="hdr-streak">0</span>
          </a>
          <a class="xp-pill" href="#profile" title="Жалпы тәжірибе ұпайы">
            ${I.icon('zap', 16, true)} <span id="hdr-xp">0 XP</span>
          </a>
          <button type="button" class="icon-btn" id="btn-sound" aria-label="Дыбыс"></button>
          <button type="button" class="icon-btn" id="btn-theme" aria-label="Тақырып түсі"></button>
        </div>
      </div>
    `;

    document.getElementById('btn-search').onclick = () => global.Search.open();
    document.getElementById('btn-sound').onclick = () => {
      global.Store.state.sound = !global.Store.state.sound;
      global.Store.save();
      updateHeader();
      if (global.Store.state.sound) global.FX.soundClick();
    };
    document.getElementById('btn-theme').onclick = () => {
      global.Store.state.theme = global.Store.state.theme === 'dark' ? 'light' : 'dark';
      global.Store.save();
      applyTheme(global.Store.state.theme);
      updateHeader();
    };
  }

  function route() {
    if (global.Views.cleanupExam) global.Views.cleanupExam();
    if (global.Games && global.Games.sprint && global.Games.sprint.cleanup) global.Games.sprint.cleanup();
    if (global.Labs && global.Labs.cleanup) global.Labs.cleanup();

    const app = document.getElementById('app');
    const raw = (location.hash || '#home').slice(1);
    const parts = raw.split('/');
    const page = parts[0] || 'home';

    if (page === 'chapter' && parts[1]) {
      global.Views.chapter(app, parts[1]);
    } else if (page === 'lesson' && parts[1]) {
      global.Views.lesson(app, parts[1], parts[2] || 'theory', parts[3]);
    } else if (page === 'lab') {
      global.Views.labs(app, parts[1] || 3);
    } else if (page === 'games') {
      global.Views.games(app, parts[1] || null);
    } else if (page === 'exams') {
      global.Views.exams(app);
    } else if (page === 'exam' && parts[1]) {
      global.Views.examRun(app, parts[1]);
    } else if (page === 'glossary') {
      global.Views.glossary(app);
    } else if (page === 'profile') {
      global.Views.profile(app);
    } else {
      global.Views.home(app);
    }

    updateHeader();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openSourcesModal() {
    const dlg = document.getElementById('info-dialog');
    const body = document.getElementById('info-dialog-body');
    body.innerHTML = `
      <p style="color:var(--muted);margin-bottom:14px">
        Бұл интерактивті оқулық 7-сынып алгебрасының <b>7 ресми оқу құралы</b> негізінде біріктіріліп жасалды.
        Барлық формулалар браузердің кірістірілген <b>MathML</b> стандарты және <b>Latin Modern Math</b> қаріпі арқылы 100% офлайн көрсетіледі.
      </p>
      <div style="display:grid;gap:10px">
        ${global.ALGEBRA7.textbooks.map((b, i) => `
          <div class="book-pill">
            <span class="book-num">${i + 1}</span>
            <div>
              <b>${b.title}</b>
              <small style="display:block">${b.authors}</small>
              <small style="display:block;color:var(--primary);margin-top:2px">${b.role}</small>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    dlg.showModal();
  }

  function boot() {
    applyTheme(global.Store.state.theme);
    buildHeader();
    global.Search.init();

    const srcBtn = document.getElementById('btn-sources');
    if (srcBtn) srcBtn.onclick = openSourcesModal;

    const closeInfo = document.getElementById('btn-close-info');
    if (closeInfo) closeInfo.onclick = () => document.getElementById('info-dialog').close();

    const closeSearch = document.getElementById('btn-close-search');
    if (closeSearch) closeSearch.onclick = () => document.getElementById('search-dialog').close();

    const infoDlg = document.getElementById('info-dialog');
    if (infoDlg) infoDlg.addEventListener('click', (e) => { if (e.target === infoDlg) infoDlg.close(); });

    window.addEventListener('hashchange', route);
    route();
  }

  global.App = { updateHeader, route };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
