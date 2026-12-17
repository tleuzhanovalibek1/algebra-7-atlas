/* ==========================================================================
   Views: Lesson Page (Теория · Қадамдық мысалдар · A/B/C Интерактивті тренажёр)
   ========================================================================== */
(function (global) {
  'use strict';
  global.Views = global.Views || {};

  let exState = { lessonId: null, exIdx: 0, stepCount: 1 };
  let qState = { lessonId: null, qIdx: 0, selectedChoice: null, attempts: 0, feedback: null, showHint: false, showSol: false, locked: false };

  function findLesson(lessonId) {
    for (const ch of global.ALGEBRA7.chapters) {
      for (let i = 0; i < ch.lessons.length; i++) {
        if (ch.lessons[i].id === lessonId) {
          return { ch, lesson: ch.lessons[i], index: i };
        }
      }
    }
    return null;
  }

  function findNextLessonId(lessonId) {
    const flat = [];
    global.ALGEBRA7.chapters.forEach((c) => c.lessons.forEach((l) => flat.push(l.id)));
    const idx = flat.indexOf(lessonId);
    return idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null;
  }

  function renderLesson(app, lessonId, tab, subParam) {
    const found = findLesson(lessonId);
    if (!found) { global.location.hash = '#home'; return; }

    const { ch, lesson } = found;
    const activeTab = ['theory', 'examples', 'practice'].includes(tab) ? tab : 'theory';

    global.Store.state.recentLesson = lesson.id;
    global.Store.save();

    const M = global.MathML.render;
    const I = global.Icons;
    const ls = global.Store.lessonStats(lesson);
    const saved = global.Store.isBookmarked(lesson.id);

    if (exState.lessonId !== lesson.id) {
      exState = { lessonId: lesson.id, exIdx: 0, stepCount: 1 };
    }
    const requestedQ = subParam !== undefined && /^\d+$/.test(subParam) ? Number(subParam) : null;
    if (qState.lessonId !== lesson.id || (requestedQ !== null && requestedQ !== qState.qIdx && requestedQ < lesson.exercises.length)) {
      const startQ = requestedQ !== null && requestedQ < lesson.exercises.length
        ? requestedQ
        : Math.max(0, lesson.exercises.findIndex((_, i) => !global.Store.isSolved(lesson.id, i)));
      qState = { lessonId: lesson.id, qIdx: startQ, selectedChoice: null, attempts: 0, feedback: null, showHint: false, showSol: false, locked: false };
    }

    app.innerHTML = `
      <div style="--accent:${ch.accent}">
        <div class="crumb-bar">
          <nav class="crumbs">
            <a href="#home">Басты бет</a>
            <span>/</span>
            <a href="#chapter/${ch.num}">${ch.num}-тарау · ${ch.shortTitle}</a>
            <span>/</span>
            <b>§ ${lesson.code}</b>
          </nav>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn sm ${saved ? 'gold' : 'outline'}" id="btn-bookmark">
              ${I.icon('mark', 15, saved)} ${saved ? 'Сақталған' : 'Таңдаулыға'}
            </button>
            <a class="btn sm soft" href="#lab/${ch.num}">${I.icon('lab', 15)} Зертхана</a>
          </div>
        </div>

        <div class="page-header">
          <div>
            <span class="tag">§ ${lesson.code} · ${ch.shortTitle}</span>
            <h1>${M(lesson.title)}</h1>
            <p>${M(lesson.subtitle)}</p>
          </div>
          <div style="display:flex;align-items:center;gap:12px">
            ${I.stars(ls.stars, 3)}
            <span class="tag">${ls.done} / ${ls.total} есеп</span>
          </div>
        </div>

        <div class="seg-tabs" role="tablist">
          <a class="seg-tab ${activeTab === 'theory' ? 'active' : ''}" href="#lesson/${lesson.id}/theory">${I.icon('book', 17)} Теория</a>
          <a class="seg-tab ${activeTab === 'examples' ? 'active' : ''}" href="#lesson/${lesson.id}/examples">${I.icon('lab', 17)} Мысалдар (${lesson.examples.length})</a>
          <a class="seg-tab ${activeTab === 'practice' ? 'active' : ''}" href="#lesson/${lesson.id}/practice">${I.icon('exam', 17)} Есептер (${ls.done}/${ls.total})</a>
        </div>

        <div id="lesson-body"></div>
      </div>
    `;

    app.querySelector('#btn-bookmark').onclick = () => {
      const nowSaved = global.Store.toggleBookmark(lesson.id);
      global.FX.showToast(nowSaved ? 'Таңдаулыларға сақталды' : 'Таңдаулыдан алынды');
      renderLesson(app, lessonId, activeTab, subParam);
    };

    const body = app.querySelector('#lesson-body');
    if (activeTab === 'theory') renderTheory(body, ch, lesson);
    else if (activeTab === 'examples') renderExamples(body, ch, lesson);
    else renderPractice(body, app, ch, lesson);
  }

  function renderTheory(container, ch, lesson) {
    const M = global.MathML.render;
    const I = global.Icons;
    const t = lesson.theory;

    container.innerHTML = `
      <div class="grid-lesson">
        <article class="panel">
          <div class="formula-banner" style="--accent:${ch.accent}">
            <div class="formula-banner-label">Негізгі формула</div>
            ${M(lesson.heroFormula)}
          </div>

          <div class="def-box">
            <div class="def-box-title">Анықтама және негізгі идея</div>
            <div>${M(t.definition)}</div>
          </div>

          <h3 style="margin:20px 0 10px">Негізгі қасиеттер мен ережелер</h3>
          <div class="rule-list">
            ${t.rules.map((r) => `
              <div class="rule-item">
                <div>
                  <span class="rule-item-name">${M(r.name)}</span>
                  <span class="rule-item-cond">${M(r.cond)}</span>
                </div>
                <div style="font-size:1.08rem">${M(r.formula)}</div>
              </div>
            `).join('')}
          </div>

          <div class="note">
            <div class="note-icon">${I.icon('hint', 21)}</div>
            <div class="note-body">${M(t.note)}</div>
          </div>

          <div class="btn-row">
            <a class="btn primary" href="#lesson/${lesson.id}/examples">${I.icon('play', 16, true)} Шешілген мысалдарды талдау</a>
            <a class="btn soft" href="#lesson/${lesson.id}/practice">${I.icon('exam', 16)} Есеп шығаруға өту</a>
          </div>

          <div class="source-strip">
            ${lesson.sources.map((s) => `<span class="source-chip">${I.icon('book', 13)} ${s}</span>`).join('')}
          </div>
        </article>

        <aside class="panel">
          <h3>Тез шарлау</h3>
          <p style="color:var(--muted);font-size:.88rem;margin:6px 0 14px">${ch.num}-тараудың барлық сабақтары:</p>
          <div style="display:grid;gap:8px">
            ${ch.lessons.map((item) => {
              const s = global.Store.lessonStats(item);
              const isCur = item.id === lesson.id;
              return `
                <a href="#lesson/${item.id}/theory" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;border:1.5px solid ${isCur ? ch.accent : 'var(--line)'};background:${isCur ? 'var(--primary-soft)' : 'var(--surface-alt)'}">
                  <span style="font-size:.88rem;font-weight:${isCur ? '700' : '600'}"><b>§${item.code}</b> ${M(item.title)}</span>
                  <span style="font-size:.78rem;font-weight:700;color:var(--muted);white-space:nowrap">${s.done}/${s.total}</span>
                </a>
              `;
            }).join('')}
          </div>
          <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line)">
            <a class="btn soft" style="width:100%" href="#lab/${ch.num}">${I.icon('lab', 17)} ${ch.labTitle}</a>
          </div>
        </aside>
      </div>
    `;
  }

  function renderExamples(container, ch, lesson) {
    const M = global.MathML.render;
    const I = global.Icons;
    const ex = lesson.examples[exState.exIdx] || lesson.examples[0];
    const shown = ex.steps.slice(0, exState.stepCount);
    const allShown = exState.stepCount >= ex.steps.length;

    container.innerHTML = `
      <div class="panel">
        <div class="btn-row" style="margin-top:0;margin-bottom:16px">
          ${lesson.examples.map((_, i) => `
            <button class="btn sm ${i === exState.exIdx ? 'primary' : 'outline'}" data-ex-tab="${i}">${i + 1}-мысал</button>
          `).join('')}
        </div>

        <span class="source-chip" style="margin-bottom:10px">${I.icon('book', 13)} ${ex.source}</span>
        <h2 style="font-size:1.3rem;margin:6px 0 14px">${M(ex.title)}</h2>

        <div class="step-list" aria-live="polite">
          ${shown.map((st, idx) => `
            <div class="step-item">
              <span class="step-num">${idx + 1}</span>
              <div class="step-body">${M(st)}</div>
            </div>
          `).join('')}
        </div>

        <div class="btn-row">
          ${!allShown ? `
            <button class="btn primary" id="ex-next-step">${I.icon('play', 16, true)} Келесі қадам (${exState.stepCount}/${ex.steps.length})</button>
            <button class="btn outline" id="ex-all-steps">Барлық қадамды ашу</button>
          ` : exState.exIdx < lesson.examples.length - 1 ? `
            <button class="btn primary" id="ex-next-ex">${I.icon('next', 16)} Келесі мысал</button>
          ` : `
            <a class="btn gold" href="#lesson/${lesson.id}/practice">${I.icon('exam', 17)} Жаттығуларды бастау!</a>
          `}
          ${exState.stepCount > 1 ? `<button class="btn sm outline" id="ex-reset">${I.icon('reset', 14)} Қайталау</button>` : ''}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-ex-tab]').forEach((b) => {
      b.onclick = () => { exState.exIdx = +b.dataset.exTab; exState.stepCount = 1; renderExamples(container, ch, lesson); };
    });
    const ns = container.querySelector('#ex-next-step');
    if (ns) ns.onclick = () => { exState.stepCount++; renderExamples(container, ch, lesson); };
    const as = container.querySelector('#ex-all-steps');
    if (as) as.onclick = () => { exState.stepCount = ex.steps.length; renderExamples(container, ch, lesson); };
    const ne = container.querySelector('#ex-next-ex');
    if (ne) ne.onclick = () => { exState.exIdx++; exState.stepCount = 1; renderExamples(container, ch, lesson); };
    const rs = container.querySelector('#ex-reset');
    if (rs) rs.onclick = () => { exState.stepCount = 1; renderExamples(container, ch, lesson); };
  }

  function renderPractice(container, app, ch, lesson) {
    const M = global.MathML.render;
    const I = global.Icons;
    const q = lesson.exercises[qState.qIdx];
    const total = lesson.exercises.length;
    const alreadySolved = global.Store.isSolved(lesson.id, qState.qIdx);
    const levelLabel = q.level === 'A' ? 'A · Бастапқы (+10 XP)' : q.level === 'B' ? 'B · Орта (+15 XP)' : 'C · Күрделі / НЗМ (+20 XP)';

    let answerUI = '';
    if (q.type === 'choice') {
      const opts = global.Eval.shuffledOptions(q, `${lesson.id}-${qState.qIdx}`);
      answerUI = `
        <div class="options-grid">
          ${opts.map((opt, k) => {
            let cls = 'option-btn';
            if (qState.locked && opt === q.answer) cls += ' correct';
            else if (qState.locked && qState.selectedChoice === opt && opt !== q.answer) cls += ' wrong';
            return `
              <button type="button" class="${cls}" data-q-opt="${k}" aria-pressed="${qState.selectedChoice === opt}" ${qState.locked ? 'disabled' : ''}>
                <span class="option-letter">${'ABCD'[k]}</span>
                <span class="option-label">${M(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (q.type === 'pair') {
      const labels = q.labels || q.answer.map((_, i) => `${i + 1}-мән`);
      answerUI = `
        <div class="input-fields">
          ${labels.map((lbl, i) => `
            <div class="field-group">
              <label for="q-inp-${i}">${M(lbl)}</label>
              <input id="q-inp-${i}" class="math-input" type="text" autocomplete="off" spellcheck="false" placeholder="Сан жаз..." ${qState.locked ? 'disabled' : ''}>
              <div class="answer-preview" id="q-prev-${i}"></div>
            </div>
          `).join('')}
        </div>
        <p style="font-size:.82rem;color:var(--muted);margin-top:4px">Ондық бөлшекті үтірмен (<code>0,5</code>) немесе жай бөлшекті <code>3/4</code> түрінде жазуға болады.</p>
      `;
    } else {
      const isExpr = q.type === 'expr';
      const keys = isExpr ? ['x', 'y', 'a', 'b', 'm', 'n', '^', '(', ')', '/', '-', '+'] : ['-', '/', ',', '0', '1', '2', '5'];
      answerUI = `
        <div class="input-fields">
          <div class="field-group">
            <label for="q-inp-0">${isExpr ? 'Алгебралық өрнек жаз' : 'Сандық жауабың'}${q.unit ? ` (${q.unit})` : ''}</label>
            <input id="q-inp-0" class="math-input" type="text" autocomplete="off" spellcheck="false"
              placeholder="${isExpr ? 'Мысалы: 2x^2 - 6x немесе (x-3)(x+3)' : 'Мысалы: -27 немесе 3/4 немесе 0,5'}" ${qState.locked ? 'disabled' : ''}>
            <div class="answer-preview" id="q-prev-0"></div>
          </div>
        </div>
        ${!qState.locked ? `
          <div class="math-keypad" aria-label="Математикалық пернетақта">
            ${keys.map((k) => `<button type="button" class="math-key" data-mkey="${k}">${k === '-' ? '−' : k}</button>`).join('')}
          </div>
        ` : ''}
      `;
    }

    const levels = ['A', 'B', 'C'];
    const byLevel = levels.map((lv) => ({
      lv,
      indices: lesson.exercises.map((item, idx) => (item.level === lv ? idx : -1)).filter((x) => x >= 0)
    }));
    const ordered = byLevel.flatMap((g) => g.indices);
    const displayNumOf = new Map();
    ordered.forEach((idx, pos) => displayNumOf.set(idx, pos + 1));

    const curDisplayPos = Math.max(0, ordered.indexOf(qState.qIdx));
    const sidebarHTML = byLevel.map(({ lv, indices }) => {
      if (!indices.length) return '';
      const solvedInLv = indices.filter((idx) => global.Store.isSolved(lesson.id, idx)).length;
      const lvTitle = lv === 'A' ? 'A · Бастапқы' : lv === 'B' ? 'B · Орта' : 'C · Күрделі';
      const cols = indices.length > 6 ? 5 : 3;
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:.84rem;font-weight:700;margin-top:11px">
          <span class="level-badge level-${lv}">${lvTitle}</span>
          <span style="color:var(--muted)">${solvedInLv}/${indices.length}</span>
        </div>
        <div class="num-grid" style="grid-template-columns:repeat(${cols},1fr);gap:5px">
          ${indices.map((idx) => `
            <button class="num-btn ${global.Store.isSolved(lesson.id, idx) ? 'solved' : ''} ${idx === qState.qIdx ? 'current' : ''}" data-q-jump="${idx}" style="height:34px;font-size:.82rem">
              ${displayNumOf.get(idx)}
            </button>
          `).join('')}
        </div>
      `;
    }).join('');

    const nextOpenPos = ordered.findIndex((idx, pos) => pos > curDisplayPos && !global.Store.isSolved(lesson.id, idx));
    const wrapOpenPos = nextOpenPos >= 0 ? nextOpenPos : ordered.findIndex((idx) => idx !== qState.qIdx && !global.Store.isSolved(lesson.id, idx));
    const fallbackPos = curDisplayPos < ordered.length - 1 ? curDisplayPos + 1 : -1;
    const nextPos = wrapOpenPos >= 0 ? wrapOpenPos : fallbackPos;
    const nextIdx = nextPos >= 0 ? ordered[nextPos] : -1;
    const nextLesId = findNextLessonId(lesson.id);

    container.innerHTML = `
      <div class="grid-quiz">
        <section class="panel">
          <div class="panel-head" style="margin-bottom:8px">
            <span class="level-badge level-${q.level}">${levelLabel}</span>
            <div style="display:flex;align-items:center;gap:8px">
              ${alreadySolved ? `<span class="tag" style="--accent:var(--good)">${I.icon('check', 14)} Шығарылды</span>` : ''}
              <b>#${curDisplayPos + 1} / ${total}</b>
            </div>
          </div>

          <div class="q-prompt">${M(q.prompt)}</div>

          <form id="q-form" autocomplete="off">
            ${answerUI}

            ${qState.feedback ? `
              <div class="note ${qState.feedback.ok ? 'good' : 'warn'}">
                <div class="note-icon">${I.icon(qState.feedback.ok ? 'check' : 'hint', 21)}</div>
                <div class="note-body">${M(qState.feedback.text)}</div>
              </div>
            ` : ''}

            <div class="btn-row">
              ${!qState.locked ? `
                <button type="submit" class="btn primary">${I.icon('check', 17)} Тексеру</button>
                <button type="button" class="btn soft" id="q-hint-btn">${I.icon('hint', 16)} Ишара</button>
                <button type="button" class="btn outline" id="q-sol-btn">Шешуін көру</button>
              ` : `
                ${nextIdx >= 0 ? `<button type="button" class="btn primary" id="q-next-btn">${I.icon('next', 17)} Келесі есеп (#${displayNumOf.get(nextIdx)})</button>` : nextLesId ? `<a class="btn gold" href="#lesson/${nextLesId}/theory">${I.icon('next', 17)} Келесі сабаққа өту</a>` : `<a class="btn gold" href="#exams">${I.icon('exam', 17)} БЖБ сынағына өту</a>`}
                <button type="button" class="btn outline" id="q-retry-btn">${I.icon('reset', 15)} Қайта шығару</button>
              `}
            </div>
          </form>

          ${qState.showHint && !qState.locked ? `
            <div class="note info">
              <div class="note-icon">${I.icon('hint', 20)}</div>
              <div class="note-body"><b>Ишара:</b> ${M(q.hint)}</div>
            </div>
          ` : ''}

          ${qState.showSol ? `
            <div class="note info">
              <div class="note-icon">${I.icon('book', 20)}</div>
              <div class="note-body"><b>Шешу жолы:</b> ${M(q.solution)}</div>
            </div>
          ` : ''}
        </section>

        <aside class="panel">
          <h3 style="margin-bottom:4px">Есептер картасы</h3>
          <p style="font-size:.82rem;color:var(--muted);margin-bottom:8px">A, B, C деңгейлерін орындап 3 жұлдыз жина!</p>
          ${sidebarHTML}
          <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line);font-size:.82rem;color:var(--muted)">
            Қатарынан 3+ дұрыс жауапқа <b>комбо-бонус XP</b> беріледі!
          </div>
        </aside>
      </div>
    `;

    // Choice handlers
    if (q.type === 'choice') {
      const opts = global.Eval.shuffledOptions(q, `${lesson.id}-${qState.qIdx}`);
      container.querySelectorAll('[data-q-opt]').forEach((btn) => {
        btn.onclick = () => {
          qState.selectedChoice = opts[+btn.dataset.qOpt];
          qState.feedback = null;
          renderPractice(container, app, ch, lesson);
        };
      });
    } else {
      // Live MathML preview on input
      const inputs = container.querySelectorAll('.math-input');
      inputs.forEach((inp, idx) => {
        const prevEl = container.querySelector(`#q-prev-${idx}`);
        inp.oninput = () => {
          const rendered = global.MathML.previewInput(inp.value);
          if (rendered && prevEl) {
            prevEl.innerHTML = `<span class="answer-preview-tag">Көрінісі:</span> ${rendered}`;
            prevEl.classList.add('visible');
          } else if (prevEl) {
            prevEl.classList.remove('visible');
            prevEl.innerHTML = '';
          }
        };
      });
      if (inputs[0] && !qState.locked) inputs[0].focus();

      // Keypad insertion
      container.querySelectorAll('[data-mkey]').forEach((btn) => {
        btn.onclick = () => {
          const inp = container.querySelector('#q-inp-0');
          if (!inp) return;
          const start = inp.selectionStart || inp.value.length;
          const end = inp.selectionEnd || inp.value.length;
          const k = btn.dataset.mkey;
          inp.value = inp.value.slice(0, start) + k + inp.value.slice(end);
          inp.focus();
          inp.setSelectionRange(start + k.length, start + k.length);
          inp.dispatchEvent(new Event('input'));
        };
      });
    }

    // Submit check
    const form = container.querySelector('#q-form');
    form.onsubmit = (ev) => {
      ev.preventDefault();
      if (qState.locked) return;

      let userVal;
      if (q.type === 'choice') {
        if (qState.selectedChoice === null) {
          qState.feedback = { ok: false, text: 'Алдымен жауап нұсқаларының бірін таңда!' };
          renderPractice(container, app, ch, lesson);
          return;
        }
        userVal = qState.selectedChoice;
      } else if (q.type === 'pair') {
        userVal = Array.from(container.querySelectorAll('.math-input')).map((el) => el.value.trim());
        if (userVal.some((v) => !v)) {
          qState.feedback = { ok: false, text: 'Барлық ұяшықтарды толтыр!' };
          renderPractice(container, app, ch, lesson);
          return;
        }
      } else {
        userVal = (container.querySelector('#q-inp-0')?.value || '').trim();
        if (!userVal) {
          qState.feedback = { ok: false, text: 'Жауабыңды енгіз!' };
          renderPractice(container, app, ch, lesson);
          return;
        }
      }

      const ok = global.Eval.checkAnswer(q, userVal);
      if (ok) {
        const res = global.Store.markSolved(lesson.id, qState.qIdx, q.level);
        qState.locked = true;
        qState.showHint = false;
        qState.showSol = false;
        qState.feedback = {
          ok: true,
          text: `<b>Тамаша! Дұрыс жауап!</b> ${res.earned ? `(+${res.earned} XP${res.streak >= 3 ? ` · 🔥 Серия ${res.streak}` : ''}) ` : ''}${q.solution}`
        };
        global.App.updateHeader();
        global.FX.celebrate(res.earned, res.earned ? `+${res.earned} XP` : '');
        renderLesson(app, lesson.id, 'practice', String(qState.qIdx));
      } else {
        qState.attempts++;
        global.Store.recordMiss();
        global.App.updateHeader();
        global.FX.soundWrong();
        qState.feedback = {
          ok: false,
          text: qState.attempts === 1
            ? `<b>Қате болды, тағы байқап көр!</b> Ишара: ${q.hint}`
            : `<b>Қате.</b> «Шешуін көру» батырмасын басып, дұрыс қадамдарды қарап ал.`
        };
        renderPractice(container, app, ch, lesson);
      }
    };

    const hb = container.querySelector('#q-hint-btn');
    if (hb) hb.onclick = () => { qState.showHint = true; renderPractice(container, app, ch, lesson); };
    const sb = container.querySelector('#q-sol-btn');
    if (sb) sb.onclick = () => { qState.showSol = true; renderPractice(container, app, ch, lesson); };
    const nb = container.querySelector('#q-next-btn');
    if (nb) nb.onclick = () => {
      qState = { lessonId: lesson.id, qIdx: nextIdx, selectedChoice: null, attempts: 0, feedback: null, showHint: false, showSol: false, locked: false };
      renderPractice(container, app, ch, lesson);
    };
    const rb = container.querySelector('#q-retry-btn');
    if (rb) rb.onclick = () => {
      qState = { lessonId: lesson.id, qIdx: qState.qIdx, selectedChoice: null, attempts: 0, feedback: null, showHint: false, showSol: false, locked: false };
      renderPractice(container, app, ch, lesson);
    };
    container.querySelectorAll('[data-q-jump]').forEach((b) => {
      b.onclick = () => {
        qState = { lessonId: lesson.id, qIdx: +b.dataset.qJump, selectedChoice: null, attempts: 0, feedback: null, showHint: false, showSol: false, locked: false };
        renderPractice(container, app, ch, lesson);
      };
    });
  }

  global.Views.lesson = renderLesson;
})(window);
