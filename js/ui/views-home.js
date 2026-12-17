/* ==========================================================================
   Views: Home Dashboard & Chapter Overview
   ========================================================================== */
(function (global) {
  'use strict';
  global.Views = global.Views || {};

  function renderHome(app) {
    const M = global.MathML.render;
    const I = global.Icons;
    const chapters = global.ALGEBRA7.chapters;
    const gs = global.Store.globalStats(chapters);
    const rank = global.Store.getRank();
    const recent = global.Store.state.recentLesson || '1-1';

    app.innerHTML = `
      <section class="hero">
        <div>
          <div class="hero-eyebrow">${I.icon('award', 14)} 7-сынып · Алгебра · Толық интерактивті курс</div>
          <h1>Алгебра 7 Атласы</h1>
          <p class="hero-desc">
            Қазақстанның 7 үздік оқулығы мен тренажёрі біріктірілген заманауи офлайн платформа:
            анық MathML формулалар, қадамдық мысалдар, A/B/C жаттығулар, 6 зертхана, 4 ойын және БЖБ/ТЖБ!
          </p>
          <div class="hero-metrics">
            <span>${I.icon('book', 16)} 6 тарау · ${gs.totalLessons} сабақ</span>
            <span>${I.icon('check', 16)} ${gs.done} / ${gs.total} есеп (${gs.pct}%)</span>
            <span>${I.icon('star', 16, true)} ${gs.stars} / ${gs.maxStars} жұлдыз</span>
            <span>${I.icon('shield', 16)} ${rank.title}</span>
          </div>
          <div class="hero-actions">
            <a class="btn gold" href="#lesson/${recent}/theory">${I.icon('play', 17, true)} ${gs.done > 0 ? 'Оқуды жалғастыру' : 'Саяхатты бастау'}</a>
            <a class="btn ghost-white" href="#lab/3">${I.icon('lab', 17)} Зертханалар (6)</a>
            <a class="btn ghost-white" href="#games">${I.icon('game', 17)} Ойындар (4)</a>
          </div>
        </div>
        <div class="hero-art">${I.heroIllustration()}</div>
      </section>

      <div class="section-head">
        <div>
          <h2>7-сынып оқу бағдарламасы (барлық 6 тарау)</h2>
          <p>Әр тарауда толық теория, оқулық мысалдары, A/B/C деңгейлік есептер, зертхана және БЖБ бар</p>
        </div>
        <div style="display:flex;align-items:center;gap:10px;min-width:210px">
          <div class="progress-bar"><div class="progress-fill" style="width:${gs.pct}%"></div></div>
          <b style="font-size:.88rem;white-space:nowrap">${gs.done}/${gs.total} есеп</b>
        </div>
      </div>

      <div class="grid-3">
        ${chapters.map((ch) => {
          const cs = global.Store.chapterStats(ch);
          return `
            <a class="chapter-card" href="#chapter/${ch.num}" style="--accent:${ch.accent}">
              <div class="chapter-card-top">
                <span class="tag">${ch.num}-тарау · ${ch.pages}</span>
                <div class="chapter-icon">${I.icon(ch.icon, 22)}</div>
              </div>
              <h3>${ch.title}</h3>
              <p class="chapter-card-sub">${ch.summary}</p>
              <div class="chapter-formula-preview">${M(ch.previewFormula)}</div>
              <div class="chapter-card-foot">
                <div class="progress-bar"><div class="progress-fill" style="width:${cs.pct}%"></div></div>
                <span>${cs.done}/${cs.total}</span>
                <span style="color:var(--gold-deep)">★ ${cs.stars}/${cs.maxStars}</span>
              </div>
            </a>
          `;
        }).join('')}
      </div>

      <div class="section-head">
        <div>
          <h2>Интерактивті құралдар мен бағалау</h2>
          <p>Тәжірибелік зертханалар, аркадалық ойындар, тоқсандық ТЖБ және үштілді анықтамалық</p>
        </div>
      </div>

      <div class="grid-3">
        <a class="game-banner-card" href="#exams" style="--accent:var(--ch1)">
          <div class="chapter-card-top">
            <div class="chapter-icon">${I.icon('exam', 22)}</div>
            <span class="tag">12 БЖБ + 4 ТЖБ</span>
          </div>
          <h3>БЖБ және ТЖБ орталығы</h3>
          <p style="color:var(--muted);font-size:.88rem">Кучер дидактикалық материалдары мен 2025 ж. оқулықтар негізінде таймерлі сынақтар + PDF басып шығару.</p>
        </a>
        <a class="game-banner-card" href="#games" style="--accent:var(--ch5)">
          <div class="chapter-card-top">
            <div class="chapter-icon">${I.icon('game', 22)}</div>
            <span class="tag">XP · Серия · Рекорд</span>
          </div>
          <h3>Алгебра ойын аренасы</h3>
          <p style="color:var(--muted);font-size:.88rem">«Формула жұбын тап», «60 сек Блиц-дуэль», «График нысанасы» және «Алгебра конструкторы».</p>
        </a>
        <a class="game-banner-card" href="#glossary" style="--accent:var(--ch2)">
          <div class="chapter-card-top">
            <div class="chapter-icon">${I.icon('glossary', 22)}</div>
            <span class="tag">Қаз · Рус · Eng</span>
          </div>
          <h3>Анықтамалық және сөздік</h3>
          <p style="color:var(--muted);font-size:.88rem">Барлық 7-сынып формулалары, 40 терминнің үштілді сөздігі және 10–99 квадраттар кестесі.</p>
        </a>
      </div>

      <div class="section-head">
        <div>
          <h2>Пайдаланылған 7 оқулық және тренажёр базасы</h2>
          <p>Теория, мысалдар, A/B/C жаттығулар және бақылау жұмыстары келесі ресми оқу құралдарына сүйенеді</p>
        </div>
      </div>

      <div class="books-strip">
        ${global.ALGEBRA7.textbooks.map((b, i) => `
          <div class="book-pill">
            <span class="book-num">${i + 1}</span>
            <div>
              <b>${b.title}</b>
              <small>${b.authors}</small>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderChapter(app, chNum) {
    const ch = global.ALGEBRA7.chapters.find((c) => c.num === Number(chNum));
    if (!ch) { global.location.hash = '#home'; return; }

    const M = global.MathML.render;
    const I = global.Icons;
    const cs = global.Store.chapterStats(ch);

    app.innerHTML = `
      <div class="crumb-bar">
        <nav class="crumbs" aria-label="Жол">
          <a href="#home">Басты бет</a>
          <span>/</span>
          <b>${ch.num}-тарау · ${ch.shortTitle}</b>
        </nav>
        <a class="btn sm outline" href="#home">${I.icon('back', 15)} Барлық тараулар</a>
      </div>

      <div class="panel" style="border-top:5px solid ${ch.accent};--accent:${ch.accent}">
        <div class="page-header" style="margin-bottom:10px">
          <div>
            <span class="tag">${ch.num}-тарау · ${ch.pages}</span>
            <h1>${ch.title}</h1>
            <p>${ch.summary}</p>
          </div>
          <div class="btn-row" style="margin-top:0">
            <a class="btn primary" href="#lab/${ch.num}">${I.icon('lab', 17)} ${ch.labTitle}</a>
            <a class="btn soft" href="#exams">${I.icon('exam', 17)} Тарау БЖБ (2 нұсқа)</a>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:14px">
          <div class="progress-bar" style="max-width:340px"><div class="progress-fill" style="width:${cs.pct}%"></div></div>
          <b>${cs.done} / ${cs.total} есеп (${cs.pct}%)</b>
          <span style="color:var(--gold-deep);font-weight:700">★ ${cs.stars} / ${cs.maxStars} жұлдыз</span>
        </div>
      </div>

      <div class="section-head">
        <div>
          <h2>Тарау сабақтары (${ch.lessons.length} параграф)</h2>
          <p>Әр сабақта: Теория → Қадамдық оқулық мысалдары → A/B/C деңгейлік тренажёр</p>
        </div>
      </div>

      <div class="grid-3">
        ${ch.lessons.map((les) => {
          const ls = global.Store.lessonStats(les);
          const saved = global.Store.isBookmarked(les.id);
          return `
            <a class="lesson-card" href="#lesson/${les.id}/theory" style="--accent:${ch.accent}">
              <div class="lesson-card-head">
                <span class="tag">§ ${les.code}</span>
                <div style="display:flex;align-items:center;gap:6px">
                  ${saved ? `<span style="color:var(--gold)" title="Таңдаулы">${I.icon('mark', 16, true)}</span>` : ''}
                  ${I.stars(ls.stars, 3)}
                </div>
              </div>
              <h3>${M(les.title)}</h3>
              <p>${M(les.subtitle)}</p>
              <div class="lesson-meta">
                <span>${ls.done} / ${ls.total} есеп</span>
                <div class="progress-bar" style="max-width:95px"><div class="progress-fill" style="width:${ls.pct}%"></div></div>
              </div>
            </a>
          `;
        }).join('')}
      </div>

      <div class="section-head">
        <div>
          <h2>Осы тарау бойынша БЖБ нұсқалары</h2>
        </div>
      </div>
      <div class="grid-2">
        ${ch.bjb.map((ex) => {
          const rec = global.Store.state.exams[ex.id];
          return `
            <div class="panel" style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap">
              <div>
                <span class="tag" style="--accent:${ch.accent}">${ex.questions.length} есеп · ${ex.timeMin} мин</span>
                <h3 style="margin-top:8px">${ex.title}</h3>
                <p style="color:var(--muted);font-size:.86rem;margin-top:4px">${ex.subtitle}</p>
                ${rec ? `<p style="color:var(--good);font-weight:700;font-size:.86rem;margin-top:6px">Үздік нәтиже: ${rec.best} / ${rec.total}</p>` : ''}
              </div>
              <a class="btn primary" href="#exam/${ex.id}">${I.icon('play', 16, true)} Бастау</a>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  global.Views.home = renderHome;
  global.Views.chapter = renderChapter;
})(window);
