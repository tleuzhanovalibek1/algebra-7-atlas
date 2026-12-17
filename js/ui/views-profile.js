/* ==========================================================================
   Views: Profile, Gamification Ranks, 16 Badges, Bookmarks & JSON Backup
   ========================================================================== */
(function (global) {
  'use strict';
  global.Views = global.Views || {};

  function renderProfile(app) {
    const I = global.Icons;
    const M = global.MathML.render;
    const chapters = global.ALGEBRA7.chapters;
    const gs = global.Store.globalStats(chapters);
    const xp = global.Store.getTotalXp();
    const rank = global.Store.getRank(xp);
    const badges = global.Store.getBadges(chapters);
    const earnedCount = badges.filter((b) => b.earned).length;
    const nextPct = rank.next ? Math.min(100, Math.round(((xp - rank.min) / (rank.next - rank.min)) * 100)) : 100;

    // Resolve bookmarked lessons
    const bookmarks = [];
    chapters.forEach((ch) => {
      ch.lessons.forEach((les) => {
        if (global.Store.isBookmarked(les.id)) bookmarks.push({ ch, les });
      });
    });

    app.innerHTML = `
      <div class="profile-banner">
        <div class="profile-rank">
          <div class="rank-emblem">${I.icon('award', 32)}</div>
          <div>
            <span style="font-size:.78rem;opacity:.85;text-transform:uppercase;letter-spacing:.08em;font-weight:700">Ағымдағы дәреже</span>
            <h1 style="font-size:1.55rem;margin:2px 0 6px">${rank.title}</h1>
            <div style="display:flex;align-items:center;gap:10px">
              <div class="progress-bar" style="background:rgba(255,255,255,.22);max-width:190px">
                <div class="progress-fill" style="width:${nextPct}%;background:var(--gold)"></div>
              </div>
              <span style="font-size:.82rem;font-weight:700">${rank.next ? `${xp} / ${rank.next} XP` : `${xp} XP · MAX!`}</span>
            </div>
          </div>
        </div>
        <div class="profile-stat"><strong>${xp}</strong><span>Жалпы XP</span></div>
        <div class="profile-stat"><strong>${gs.done}/${gs.total}</strong><span>Есеп</span></div>
        <div class="profile-stat"><strong>★ ${gs.stars}</strong><span>Жұлдыз</span></div>
        <div class="profile-stat"><strong>🔥 ${global.Store.state.bestStreak || 0}</strong><span>Үздік серия</span></div>
      </div>

      <div class="section-head">
        <div>
          <h2>Марапаттар мен белгілер (${earnedCount} / ${badges.length})</h2>
          <p>Сабақтар, ойындар, зертханалар және БЖБ/ТЖБ арқылы барлық 16 белгіні аш!</p>
        </div>
        <button class="btn sm soft no-print" onclick="window.print()">${I.icon('print', 15)} Сертификат / Есеп басу</button>
      </div>

      <div class="grid-3">
        ${badges.map((b) => `
          <div class="badge-card ${b.earned ? 'earned' : ''}">
            <div class="badge-icon">${I.icon(b.icon, 23, b.earned)}</div>
            <div style="flex:1;min-width:0">
              <b>${b.title}</b>
              <small>${b.desc}</small>
            </div>
            ${b.earned ? `<span style="color:var(--good)">${I.icon('check', 20)}</span>` : ''}
          </div>
        `).join('')}
      </div>

      <div class="grid-2" style="margin-top:26px">
        <div class="panel">
          <h3 style="margin-bottom:14px">Тараулар бойынша үлгерім</h3>
          <div style="display:grid;gap:12px">
            ${chapters.map((ch) => {
              const cs = global.Store.chapterStats(ch);
              return `
                <a href="#chapter/${ch.num}" style="display:grid;gap:6px;padding:12px;border-radius:13px;background:var(--surface-alt);border:1px solid var(--line)">
                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:.9rem;font-weight:700">
                    <span>${ch.num}. ${ch.shortTitle}</span>
                    <span>${cs.done}/${cs.total} (${cs.pct}%) · ★${cs.stars}</span>
                  </div>
                  <div class="progress-bar"><div class="progress-fill" style="width:${cs.pct}%;background:${ch.accent}"></div></div>
                </a>
              `;
            }).join('')}
          </div>
        </div>

        <div class="panel">
          <h3 style="margin-bottom:14px">Таңдаулы сабақтар (${bookmarks.length})</h3>
          ${bookmarks.length ? `
            <div style="display:grid;gap:8px;margin-bottom:20px">
              ${bookmarks.map(({ ch, les }) => `
                <a href="#lesson/${les.id}/theory" style="display:flex;align-items:center;justify-content:space-between;padding:10px 13px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--line)">
                  <span><b style="color:${ch.accent}">§${les.code}</b> ${M(les.title)}</span>
                  ${I.icon('next', 15)}
                </a>
              `).join('')}
            </div>
          ` : `<p style="color:var(--muted);font-size:.9rem;margin-bottom:20px">Әзірге таңдаулы сабақтар жоқ. Кез келген сабақта «Таңдаулыға» батырмасын басып сақтай аласың.</p>`}

          <h3 style="margin-bottom:10px">Прогресті сақтау және қалпына келтіру</h3>
          <p style="color:var(--muted);font-size:.85rem;margin-bottom:12px">
            ${global.Store.persistent ? 'Прогресің осы браузерде автоматты сақталады. Басқа компьютерге көшіру үшін JSON файл ретінде жүктеп ала аласың.' : 'Назар аудар: бұл браузерде жергілікті сақтау шектеулі — прогресті JSON файл ретінде сақтап ал.'}
          </p>
          <div class="btn-row no-print" style="margin-top:0">
            <button class="btn sm soft" id="btn-export">${I.icon('download', 15)} Прогресті жүктеу (JSON)</button>
            <label class="btn sm outline" style="cursor:pointer">
              ${I.icon('upload', 15)} Жүктеп енгізу
              <input type="file" id="inp-import" accept=".json" hidden>
            </label>
            <button class="btn sm danger" id="btn-reset">${I.icon('reset', 15)} Тазарту</button>
          </div>
        </div>
      </div>
    `;

    app.querySelector('#btn-export').onclick = () => {
      const blob = new Blob([global.Store.exportJSON()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'algebra7-progress.json';
      a.click();
      URL.revokeObjectURL(url);
    };

    app.querySelector('#inp-import').onchange = (ev) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          global.Store.importJSON(String(reader.result));
          global.App.updateHeader();
          global.FX.showToast('Прогресс сәтті жүктелді!');
          renderProfile(app);
        } catch (err) {
          alert('Қате: ' + err.message);
        }
      };
      reader.readAsText(file);
    };

    app.querySelector('#btn-reset').onclick = () => {
      if (confirm('Барлық XP, жұлдыздар және сынақ нәтижелері өшіріледі. Жалғастырасың ба?')) {
        global.Store.resetAll();
        global.App.updateHeader();
        renderProfile(app);
      }
    };
  }

  global.Views.profile = renderProfile;
})(window);
