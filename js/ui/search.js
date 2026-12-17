/* ==========================================================================
   Smart Kazakh-Normalized Full-Text Search (Ctrl+K)
   ========================================================================== */
(function (global) {
  'use strict';

  function tidy(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/ә/g, 'а')
      .replace(/ғ/g, 'г')
      .replace(/қ/g, 'к')
      .replace(/ң/g, 'н')
      .replace(/ө/g, 'о')
      .replace(/[ұү]/g, 'у')
      .replace(/һ/g, 'х')
      .replace(/і/g, 'и')
      .replace(/ё/g, 'е');
  }

  function buildIndex() {
    const items = [];
    global.ALGEBRA7.chapters.forEach((ch) => {
      items.push({
        kind: `${ch.num}-тарау`,
        title: ch.title,
        sub: ch.summary,
        href: `#chapter/${ch.num}`,
        hay: tidy(`${ch.title} ${ch.summary} ${ch.num}-тарау`)
      });
      items.push({
        kind: 'Зертхана',
        title: ch.labTitle,
        sub: `${ch.num}-тарау · Интерактивті зертхана`,
        href: `#lab/${ch.num}`,
        hay: tidy(`${ch.labTitle} зертхана ${ch.title}`)
      });
      ch.lessons.forEach((les) => {
        const hay = tidy([
          les.code, les.title, les.subtitle,
          les.theory.definition,
          les.theory.rules.map((r) => r.name + ' ' + r.cond).join(' '),
          les.sources.join(' ')
        ].join(' '));
        items.push({
          kind: `§ ${les.code}`,
          title: les.title,
          sub: les.subtitle,
          href: `#lesson/${les.id}/theory`,
          hay
        });
      });
      (ch.bjb || []).forEach((ex) => {
        items.push({
          kind: 'БЖБ',
          title: ex.title,
          sub: ex.subtitle,
          href: `#exam/${ex.id}`,
          hay: tidy(`${ex.title} ${ex.subtitle} бжб тест`)
        });
      });
    });

    (global.ALGEBRA7.tjbExams || []).forEach((ex) => {
      items.push({
        kind: 'ТЖБ',
        title: ex.title,
        sub: ex.subtitle,
        href: `#exam/${ex.id}`,
        hay: tidy(`${ex.title} ${ex.subtitle} тжб токсан емтихан`)
      });
    });

    global.ALGEBRA7.glossary.forEach((g) => {
      items.push({
        kind: 'Термин',
        title: `${g.kk} · ${g.en}`,
        sub: `${g.ru}`,
        href: '#glossary',
        hay: tidy(`${g.kk} ${g.ru} ${g.en}`)
      });
    });

    return items;
  }

  let index = null;

  function openSearch() {
    const dlg = document.getElementById('search-dialog');
    if (!dlg) return;
    if (!index) index = buildIndex();
    const inp = document.getElementById('search-input');
    inp.value = '';
    renderHits('');
    dlg.showModal();
    setTimeout(() => inp.focus(), 20);
  }

  function renderHits(query) {
    const box = document.getElementById('search-hits');
    if (!box) return;
    if (!index) index = buildIndex();
    const M = global.MathML.render;
    const q = tidy(query.trim());
    const hits = q
      ? index.filter((item) => item.hay.includes(q)).slice(0, 14)
      : index.slice(0, 8);

    if (!hits.length) {
      box.innerHTML = `<p style="color:var(--muted);text-align:center;padding:24px 0">«${global.MathML.esc(query)}» бойынша ештеңе табылмады.</p>`;
      return;
    }

    box.innerHTML = hits.map((h) => `
      <a class="search-hit" href="${h.href}" data-search-close>
        <div style="min-width:0">
          <div class="search-hit-title">${M(h.title)}</div>
          <div class="search-hit-sub">${M(h.sub)}</div>
        </div>
        <span class="tag">${h.kind}</span>
      </a>
    `).join('');

    box.querySelectorAll('[data-search-close]').forEach((a) => {
      a.onclick = () => document.getElementById('search-dialog').close();
    });
  }

  function initSearch() {
    const inp = document.getElementById('search-input');
    if (inp) inp.oninput = () => renderHits(inp.value);
    const dlg = document.getElementById('search-dialog');
    if (dlg) {
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg) dlg.close();
      });
    }
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      }
    });
  }

  global.Search = { open: openSearch, init: initSearch };
})(window);
