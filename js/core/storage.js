/* ==========================================================================
   Algebra 7 Atlas — Persistent State, XP, Ranks, Streaks, Badges & Backup
   Works reliably on both file:// (localStorage + in-memory fallback) & HTTP
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'algebra7.atlas.v1';

  const RANKS = [
    { min: 0, title: 'Жас бастаушы', next: 120 },
    { min: 120, title: 'Алгебра зерттеушісі', next: 320 },
    { min: 320, title: 'Есеп шебері', next: 650 },
    { min: 650, title: 'Формула рыцары', next: 1100 },
    { min: 1100, title: 'График навигаторы', next: 1700 },
    { min: 1700, title: 'Лицей гроссмейстері', next: 2500 },
    { min: 2500, title: '7-сынып Легендасы', next: null }
  ];

  function freshState() {
    return {
      solved: {},       // { "1-1:0": { xp: 10, level: 'A', at: ts } }
      saved: [],        // ["1-1", "3-3"]
      exams: {},        // { "bjb-1-v1": { best: 7, total: 8, lastAnswers: [...] } }
      games: {
        matchBest: 0,
        matchWins: 0,
        sprintBest: 0,
        targetSolved: {}, // { "0": true }
        builderWins: 0
      },
      labsVisited: {},  // { "1": true }
      labMissions: {},  // { "1:zero": true }
      streak: 0,
      bestStreak: 0,
      bonusXp: 0,
      sound: true,
      theme: 'light',
      recentLesson: '1-1'
    };
  }

  let memoryFallback = null;
  let storagePersistent = true;

  function load() {
    const base = freshState();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          Object.assign(base, parsed);
          base.games = Object.assign(freshState().games, parsed.games || {});
          base.labMissions = Object.assign({}, parsed.labMissions || {});
        }
      }
    } catch (e) {
      storagePersistent = false;
      if (memoryFallback) Object.assign(base, memoryFallback);
    }
    return base;
  }

  let state = load();

  function save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      storagePersistent = false;
      memoryFallback = JSON.parse(JSON.stringify(state));
    }
  }

  function getTotalXp() {
    let xp = state.bonusXp || 0;
    for (const k in state.solved) {
      xp += (state.solved[k] && state.solved[k].xp) || 10;
    }
    for (const k in state.exams) {
      xp += ((state.exams[k] && state.exams[k].best) || 0) * 15;
    }
    xp += Object.keys(state.games.targetSolved || {}).length * 25;
    xp += (state.games.matchWins || 0) * 30;
    xp += (state.games.builderWins || 0) * 30;
    xp += Math.floor((state.games.sprintBest || 0) / 2);
    return xp;
  }

  function getRank(xpVal) {
    const x = xpVal !== undefined ? xpVal : getTotalXp();
    let current = RANKS[0];
    for (const r of RANKS) {
      if (x >= r.min) current = r;
    }
    return current;
  }

  function markSolved(lessonId, qIdx, level) {
    const key = `${lessonId}:${qIdx}`;
    const already = !!state.solved[key];
    const baseXp = level === 'C' ? 20 : level === 'B' ? 15 : 10;
    state.streak = (state.streak || 0) + 1;
    if (state.streak > (state.bestStreak || 0)) state.bestStreak = state.streak;

    let earned = 0;
    if (!already) {
      const streakBonus = state.streak >= 5 ? 5 : state.streak >= 3 ? 3 : 0;
      earned = baseXp + streakBonus;
      state.solved[key] = { xp: baseXp, level: level || 'A', at: Date.now() };
      if (streakBonus) state.bonusXp = (state.bonusXp || 0) + streakBonus;
    }
    save();
    return { earned, already, streak: state.streak };
  }

  function recordMiss() {
    state.streak = 0;
    save();
  }

  function isSolved(lessonId, qIdx) {
    return !!state.solved[`${lessonId}:${qIdx}`];
  }

  function lessonStats(lesson) {
    const total = lesson.exercises ? lesson.exercises.length : 0;
    let done = 0;
    for (let i = 0; i < total; i++) {
      if (isSolved(lesson.id, i)) done++;
    }
    const ratio = total ? done / total : 0;
    const stars = ratio >= 1 ? 3 : ratio >= 0.65 ? 2 : ratio >= 0.33 ? 1 : 0;
    return { done, total, stars, pct: total ? Math.round(ratio * 100) : 0 };
  }

  function chapterStats(chapter) {
    let done = 0;
    let total = 0;
    let stars = 0;
    let maxStars = 0;
    for (const les of chapter.lessons) {
      const s = lessonStats(les);
      done += s.done;
      total += s.total;
      stars += s.stars;
      maxStars += 3;
    }
    return { done, total, stars, maxStars, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function globalStats(chapters) {
    let done = 0;
    let total = 0;
    let stars = 0;
    let maxStars = 0;
    let lessonsCleared = 0;
    let totalLessons = 0;
    for (const ch of chapters) {
      for (const les of ch.lessons) {
        totalLessons++;
        const s = lessonStats(les);
        done += s.done;
        total += s.total;
        stars += s.stars;
        maxStars += 3;
        if (s.total > 0 && s.done === s.total) lessonsCleared++;
      }
    }
    return { done, total, stars, maxStars, lessonsCleared, totalLessons, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function toggleBookmark(lessonId) {
    const idx = state.saved.indexOf(lessonId);
    if (idx >= 0) state.saved.splice(idx, 1);
    else state.saved.push(lessonId);
    save();
    return idx < 0;
  }

  function isBookmarked(lessonId) {
    return state.saved.includes(lessonId);
  }

  function saveExamResult(examId, score, total, answers) {
    const prev = state.exams[examId];
    const prevBest = prev ? prev.best : 0;
    const best = Math.max(prevBest, score);
    const deltaXp = Math.max(0, best - prevBest) * 15;
    state.exams[examId] = { best, total, lastScore: score, lastAnswers: answers, at: Date.now() };
    save();
    return { deltaXp, best, isNewRecord: score > prevBest };
  }

  function visitLab(chId) {
    if (!state.labsVisited[chId]) {
      state.labsVisited[chId] = true;
      state.bonusXp = (state.bonusXp || 0) + 10;
      save();
      return 10;
    }
    return 0;
  }

  function completeLabMission(missionId, xp) {
    if (!state.labMissions) state.labMissions = {};
    if (!state.labMissions[missionId]) {
      const reward = xp || 15;
      state.labMissions[missionId] = true;
      state.bonusXp = (state.bonusXp || 0) + reward;
      save();
      return reward;
    }
    return 0;
  }

  function isLabMissionDone(missionId) {
    return !!(state.labMissions && state.labMissions[missionId]);
  }

  function countLabMissions(labNum) {
    const map = state.labMissions || {};
    const keys = Object.keys(map).filter((k) => map[k]);
    if (labNum === undefined || labNum === null) return keys.length;
    const prefix = `${labNum}:`;
    return keys.filter((k) => k.startsWith(prefix)).length;
  }

  function getBadges(chapters) {
    const g = globalStats(chapters);
    const examsDone = Object.keys(state.exams).length;
    const labsDone = Object.keys(state.labsVisited).length;
    const targetsDone = Object.keys(state.games.targetSolved || {}).length;
    const chPct = (num) => {
      const ch = chapters.find((c) => c.num === num);
      return ch ? chapterStats(ch).pct : 0;
    };

    return [
      { id: 'first', icon: 'play', title: 'Алғашқы қадам', desc: 'Кемінде 1 есепті дұрыс шығар', earned: g.done >= 1 },
      { id: 'ten', icon: 'zap', title: 'Жылдам старт', desc: '15 есепті дұрыс орында', earned: g.done >= 15 },
      { id: 'fifty', icon: 'shield', title: 'Табанды есепші', desc: '50 есепті дұрыс шеш', earned: g.done >= 50 },
      { id: 'streak5', icon: 'flame', title: 'Қатесіз серия ×5', desc: 'Қатарынан 5 рет дұрыс жауап бер', earned: (state.bestStreak || 0) >= 5 },
      { id: 'streak10', icon: 'flame', title: 'Тоқтаусыз ×10', desc: 'Қатарынан 10 рет қатесіз шеш', earned: (state.bestStreak || 0) >= 10 },
      { id: 'stars10', icon: 'star', title: 'Жұлдыз жинаушы', desc: 'Сабақтардан 10 жұлдыз жина', earned: g.stars >= 10 },
      { id: 'ch1', icon: 'powers', title: 'Дәреже білгірі', desc: '1-тараудың 50%-ын орында', earned: chPct(1) >= 50 },
      { id: 'ch2', icon: 'poly', title: 'Көпмүше шебері', desc: '2-тараудың 50%-ын орында', earned: chPct(2) >= 50 },
      { id: 'ch3', icon: 'func', title: 'График инженері', desc: '3-тараудың 50%-ын орында', earned: chPct(3) >= 50 },
      { id: 'ch4', icon: 'stat', title: 'Дерек сарапшысы', desc: '4-тараудың 50%-ын орында', earned: chPct(4) >= 50 },
      { id: 'ch5', icon: 'sigma', title: 'ҚКФ магистрі', desc: '5-тараудың 50%-ын орында', earned: chPct(5) >= 50 },
      { id: 'ch6', icon: 'frac', title: 'Бөлшек хирургі', desc: '6-тараудың 50%-ын орында', earned: chPct(6) >= 50 },
      { id: 'labs', icon: 'lab', title: 'Зертхана ғалымы', desc: 'Барлық 6 зертхананы ашып зертте', earned: labsDone >= 6 },
      { id: 'target', icon: 'target', title: 'Дәл көздеуші', desc: 'График нысанасында 5 кезеңнен өт', earned: targetsDone >= 5 },
      { id: 'exam', icon: 'exam', title: 'БЖБ/ТЖБ дайын!', desc: 'Кемінде 3 сынақты тапсыр', earned: examsDone >= 3 },
      { id: 'legend', icon: 'award', title: '7-сынып Легендасы', desc: '2 500 XP жина', earned: getTotalXp() >= 2500 }
    ];
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(raw) {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.solved) {
      throw new Error('Жарамсыз прогресс файлы');
    }
    state = Object.assign(freshState(), parsed);
    state.games = Object.assign(freshState().games, parsed.games || {});
    state.labMissions = Object.assign({}, parsed.labMissions || {});
    save();
    return true;
  }

  function resetAll() {
    const keepTheme = state.theme;
    const keepSound = state.sound;
    state = freshState();
    state.theme = keepTheme;
    state.sound = keepSound;
    save();
  }

  global.Store = {
    get state() { return state; },
    get persistent() { return storagePersistent; },
    save,
    getTotalXp,
    getRank,
    markSolved,
    recordMiss,
    isSolved,
    lessonStats,
    chapterStats,
    globalStats,
    toggleBookmark,
    isBookmarked,
    saveExamResult,
    visitLab,
    completeLabMission,
    isLabMissionDone,
    countLabMissions,
    getBadges,
    exportJSON,
    importJSON,
    resetAll,
    RANKS
  };
})(window);
