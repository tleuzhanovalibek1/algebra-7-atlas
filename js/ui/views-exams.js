/* ==========================================================================
   Views: БЖБ & ТЖБ Assessment Center (Timer, Auto-Grading, Review & PDF Print)
   ========================================================================== */
(function (global) {
  'use strict';
  global.Views = global.Views || {};

  let examTimer = null;
  let run = null;

  function clearExamTimer() {
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
  }

  function allExams() {
    const bjb = [];
    global.ALGEBRA7.chapters.forEach((ch) => {
      (ch.bjb || []).forEach((item) => bjb.push({ ...item, kind: 'БЖБ', accent: ch.accent }));
    });
    const tjb = (global.ALGEBRA7.tjbExams || []).map((item) => ({ ...item, kind: 'ТЖБ', accent: 'var(--primary)' }));
    return { bjb, tjb, all: [...bjb, ...tjb] };
  }

  function renderExamsHub(app) {
    clearExamTimer();
    const I = global.Icons;
    const { bjb, tjb } = allExams();

    app.innerHTML = `
      <div class="page-header">
        <div>
          <span class="tag" style="--accent:var(--primary)">Жиынтық бағалау орталығы</span>
          <h1>БЖБ және ТЖБ сынақтары</h1>
          <p>Кучер дидактикалық материалдары, Шыныбеков және Әбілқасымова (2025) оқулықтары бойынша нақты нұсқалар. Сынақ соңында толық талдау және PDF басып шығару ашылады.</p>
        </div>
      </div>

      <div class="section-head" style="margin-top:10px">
        <div><h2>Тоқсандық ТЖБ және Қорытынды емтихан (4 нұсқа)</h2></div>
      </div>
      <div class="grid-2">
        ${tjb.map((ex) => examCard(ex)).join('')}
      </div>

      <div class="section-head">
        <div><h2>Тарау бойынша БЖБ (6 тарау × 2 нұсқа = 12 сынақ)</h2></div>
      </div>
      <div class="grid-3">
        ${bjb.map((ex) => examCard(ex)).join('')}
      </div>
    `;
  }

  function examCard(ex) {
    const rec = global.Store.state.exams[ex.id];
    const pct = rec ? Math.round((rec.best / rec.total) * 100) : 0;
    return `
      <div class="panel" style="border-top:4px solid ${ex.accent};display:flex;flex-direction:column;gap:10px">
        <div class="panel-head" style="margin-bottom:0">
          <span class="tag" style="--accent:${ex.accent}">${ex.badge || ex.kind} · ${ex.questions.length} есеп</span>
          <span style="font-size:.82rem;color:var(--muted);font-weight:700">${global.Icons.icon('clock', 14)} ${ex.timeMin} мин</span>
        </div>
        <h3 style="font-size:1.05rem">${ex.title}</h3>
        <p style="font-size:.86rem;color:var(--muted);flex:1">${ex.subtitle}</p>
        ${rec ? `
          <div style="display:flex;align-items:center;gap:10px;font-size:.84rem;font-weight:700">
            <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:var(--good)"></div></div>
            <span style="color:var(--good)">${rec.best}/${rec.total} (${pct}%)</span>
          </div>
        ` : ''}
        <div class="btn-row" style="margin-top:4px">
          <a class="btn sm primary" href="#exam/${ex.id}">${global.Icons.icon('play', 15, true)} ${rec ? 'Қайта тапсыру' : 'Сынақты бастау'}</a>
        </div>
      </div>
    `;
  }

  function startExam(app, examId) {
    clearExamTimer();
    const ex = allExams().all.find((e) => e.id === examId);
    if (!ex) { global.location.hash = '#exams'; return; }

    run = {
      ex,
      idx: 0,
      answers: [],
      ia: {},
      manualMode: false,
      secondsLeft: ex.timeMin * 60,
      finished: false
    };

    examTimer = setInterval(() => {
      if (!run || run.finished) { clearExamTimer(); return; }
      run.secondsLeft--;
      const el = app.querySelector('#ex-clock');
      if (el) {
        const m = Math.floor(run.secondsLeft / 60);
        const s = String(run.secondsLeft % 60).padStart(2, '0');
        el.textContent = `${m}:${s}`;
      }
      if (run.secondsLeft <= 0) {
        finishExam(app);
      }
    }, 1000);

    renderExamRun(app);
  }

  function finishExam(app) {
    clearExamTimer();
    if (!run || run.finished) return;
    run.finished = true;
    const total = run.ex.questions.length;
    while (run.answers.length < total) {
      run.answers.push({ user: '—', ok: false });
    }
    const score = run.answers.filter((a) => a.ok).length;
    const res = global.Store.saveExamResult(run.ex.id, score, total, run.answers);
    global.App.updateHeader();
    if (res.deltaXp > 0) {
      global.FX.celebrate(res.deltaXp, `+${res.deltaXp} XP · Сынақ рекорды!`);
    } else if (score / total >= 0.7) {
      global.FX.soundLevelUp();
    }
    renderExamRun(app);
  }

  function renderExamRun(app) {
    const M = global.MathML.render;
    const I = global.Icons;
    const ex = run.ex;
    const total = ex.questions.length;

    if (run.finished) {
      const score = run.answers.filter((a) => a.ok).length;
      const pct = Math.round((score / total) * 100);
      const grade = pct >= 85 ? 'Жоғары деңгей (5)' : pct >= 65 ? 'Жақсы деңгей (4)' : pct >= 40 ? 'Орта деңгей (3)' : 'Қайталау қажет';
      app.innerHTML = `
        <div class="crumb-bar no-print">
          <a class="btn sm outline" href="#exams">${I.icon('back', 15)} Барлық сынақтар</a>
          <button class="btn sm soft" onclick="window.print()">${I.icon('print', 15)} Басып шығару / PDF</button>
        </div>

        <div class="panel" style="border-top:5px solid ${pct >= 65 ? 'var(--good)' : 'var(--gold)'}">
          <span class="tag" style="--accent:${pct >= 65 ? 'var(--good)' : 'var(--gold-deep)'}">${grade}</span>
          <h1 style="margin:10px 0 6px">${ex.title}</h1>
          <p style="font-size:1.25rem;font-weight:700;margin-bottom:14px">
            Нәтиже: <span style="color:var(--primary)">${score} / ${total} балл (${pct}%)</span>
          </p>
          <div class="progress-bar" style="height:12px"><div class="progress-fill" style="width:${pct}%;background:${pct >= 65 ? 'var(--good)' : 'var(--gold)'}"></div></div>
          <div class="btn-row no-print">
            <button class="btn primary" id="ex-redo">${I.icon('reset', 16)} Қайта тапсыру</button>
            <a class="btn outline" href="#exams">Басқа нұсқалар</a>
          </div>
        </div>

        <h2 style="margin:24px 0 12px">Әр есептің толық талдауы</h2>
        ${ex.questions.map((q, i) => {
          const ans = run.answers[i] || { user: '—', ok: false };
          const expectedDisplay = Array.isArray(q.answer)
            ? q.answer.map((v) => global.Interactive.exprToTex(v)).join(';\\; ')
            : (q.type === 'choice' ? String(q.answer) : global.Interactive.exprToTex(String(q.answer)));
          return `
            <details class="acc" ${ans.ok ? '' : 'open'}>
              <summary>
                <span style="display:flex;align-items:center;gap:10px">
                  <span class="tag" style="--accent:${ans.ok ? 'var(--good)' : 'var(--warn)'}">${ans.ok ? '✓ Дұрыс' : '× Қате'} · ${i + 1}-есеп</span>
                  <span>${M(q.prompt)}</span>
                </span>
              </summary>
              <div class="acc-body" style="padding-top:12px">
                <p>Сенің жауабың: <b>${M(String(ans.user))}</b></p>
                <p style="margin-top:4px">Дұрыс жауап: <b style="color:var(--good)">${q.type === 'choice' ? M(expectedDisplay) : M('$' + expectedDisplay + '$')}</b></p>
                <div class="note info" style="margin-top:10px">
                  <div class="note-icon">${I.icon('book', 18)}</div>
                  <div class="note-body">${M(q.solution)}</div>
                </div>
              </div>
            </details>
          `;
        }).join('')}
      `;
      app.querySelector('#ex-redo').onclick = () => startExam(app, ex.id);
      return;
    }

    const q = ex.questions[run.idx];
    const m = Math.floor(run.secondsLeft / 60);
    const s = String(run.secondsLeft % 60).padStart(2, '0');
    const pct = Math.round((run.idx / total) * 100);

    const seedStr = `${ex.id}-${run.idx}`;
    const spec = global.Interactive.buildSpec(q, seedStr);
    const useManual = q.type !== 'choice' && run.manualMode;

    let inputHTML = '';
    if (!useManual) {
      inputHTML = `
        <div class="ia-mode-row">
          <span class="ia-mode-tag">✨ ${spec.badge}</span>
          ${q.type !== 'choice' ? `<button type="button" class="ia-manual-btn" id="ex-toggle-manual">⌨️ Қолмен жазу</button>` : ''}
        </div>
        ${global.Interactive.renderWidget(spec, run.ia, false, q)}
      `;
    } else if (q.type === 'pair') {
      const labels = q.labels || q.answer.map((_, i) => `${i + 1}-мән`);
      inputHTML = `
        <div class="ia-mode-row">
          <span class="ia-mode-tag">⌨️ Қолмен енгізу</span>
          <button type="button" class="ia-manual-btn" id="ex-toggle-manual">✨ Интерактивті режимге қайту</button>
        </div>
        <div class="input-fields">
          ${labels.map((lbl, i) => `
            <div class="field-group">
              <label for="ex-inp-${i}">${M(lbl)}</label>
              <input id="ex-inp-${i}" class="math-input" type="text" autocomplete="off" spellcheck="false" placeholder="Сан жаз...">
              <div class="answer-preview" id="ex-prev-${i}"></div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      inputHTML = `
        <div class="ia-mode-row">
          <span class="ia-mode-tag">⌨️ Қолмен енгізу</span>
          <button type="button" class="ia-manual-btn" id="ex-toggle-manual">✨ Интерактивті режимге қайту</button>
        </div>
        <div class="input-fields">
          <div class="field-group">
            <label for="ex-inp-0">${q.type === 'expr' ? 'Өрнек жаз' : 'Сан жаз'}${q.unit ? ` (${q.unit})` : ''}</label>
            <input id="ex-inp-0" class="math-input" type="text" autocomplete="off" spellcheck="false" placeholder="Жауабыңды енгіз...">
            <div class="answer-preview" id="ex-prev-0"></div>
          </div>
        </div>
      `;
    }

    app.innerHTML = `
      <div style="max-width:780px;margin:0 auto">
        <div class="crumb-bar">
          <div>
            <span class="tag" style="--accent:${ex.accent}">${ex.title}</span>
          </div>
          <div style="display:flex;align-items:center;gap:12px">
            <span class="tag" style="--accent:var(--warn)">${I.icon('clock', 15)} <span id="ex-clock">${m}:${s}</span></span>
            <a class="btn sm outline" href="#exams">Шығу</a>
          </div>
        </div>

        <div class="panel">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
            <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
            <b>${run.idx + 1} / ${total}</b>
          </div>

          <div class="q-prompt">${M(q.prompt)}</div>

          <form id="ex-form" autocomplete="off">
            ${inputHTML}
            <div id="ex-warn"></div>
            <div class="btn-row">
              <button type="submit" class="btn primary">
                ${I.icon('check', 17)} ${run.idx === total - 1 ? 'Сынақты аяқтау' : 'Жауапты қабылдау'}
              </button>
            </div>
          </form>
        </div>
      </div>
    `;

    const exToggle = app.querySelector('#ex-toggle-manual');
    if (exToggle) {
      exToggle.onclick = () => { run.manualMode = !run.manualMode; renderExamRun(app); };
    }

    if (!useManual) {
      global.Interactive.bindWidget(app, spec, run.ia, () => renderExamRun(app));
    } else {
      const inputs = app.querySelectorAll('.math-input');
      inputs.forEach((inp, idx) => {
        const prev = app.querySelector(`#ex-prev-${idx}`);
        inp.oninput = () => {
          const r = global.MathML.previewInput(inp.value);
          if (r && prev) { prev.innerHTML = `<span class="answer-preview-tag">Көрінісі:</span> ${r}`; prev.classList.add('visible'); }
          else if (prev) { prev.classList.remove('visible'); prev.innerHTML = ''; }
        };
      });
      if (inputs[0]) inputs[0].focus();
    }

    app.querySelector('#ex-form').onsubmit = (ev) => {
      ev.preventDefault();
      let ok, disp;
      if (!useManual) {
        const extracted = global.Interactive.extractAnswer(spec, run.ia);
        if (!extracted.ready) {
          app.querySelector('#ex-warn').innerHTML = `<div class="note warn"><div class="note-body">${extracted.msg}</div></div>`;
          return;
        }
        ok = global.Interactive.checkAnswer(q, spec, extracted);
        disp = extracted.display;
      } else if (q.type === 'pair') {
        const val = Array.from(app.querySelectorAll('.math-input')).map((el) => el.value.trim());
        if (val.some((v) => !v)) {
          app.querySelector('#ex-warn').innerHTML = `<div class="note warn"><div class="note-body">Барлық өрістерді толтыр!</div></div>`;
          return;
        }
        ok = global.Eval.checkAnswer(q, val);
        disp = val.join('; ');
      } else {
        const val = (app.querySelector('#ex-inp-0')?.value || '').trim();
        if (!val) {
          app.querySelector('#ex-warn').innerHTML = `<div class="note warn"><div class="note-body">Жауабыңды енгіз!</div></div>`;
          return;
        }
        ok = global.Eval.checkAnswer(q, val);
        disp = `$${global.Interactive.exprToTex(val)}$`;
      }

      run.answers.push({ user: disp, ok });
      run.ia = {};
      run.manualMode = false;
      run.idx++;
      if (run.idx >= total) finishExam(app);
      else renderExamRun(app);
    };
  }

  global.Views.exams = renderExamsHub;
  global.Views.examRun = startExam;
  global.Views.cleanupExam = clearExamTimer;
})(window);
