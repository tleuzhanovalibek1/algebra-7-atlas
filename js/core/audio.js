/* ==========================================================================
   Algebra 7 Atlas — WebAudio Feedback, XP Toast & Confetti Celebrations
   ========================================================================== */
(function (global) {
  'use strict';

  let ctx = null;

  function playNotes(freqs, dur, type) {
    if (!global.Store || !global.Store.state.sound) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t0 = ctx.currentTime + idx * 0.075;
        osc.type = type || 'sine';
        osc.frequency.value = f;
        osc.connect(gain);
        gain.connect(ctx.destination);
        gain.gain.setValueAtTime(0.055, t0);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + (dur || 0.24));
        osc.start(t0);
        osc.stop(t0 + (dur || 0.24) + 0.04);
      });
    } catch (e) {}
  }

  function soundCorrect() {
    playNotes([523.25, 659.25, 783.99], 0.22, 'sine');
  }

  function soundLevelUp() {
    playNotes([523.25, 659.25, 783.99, 1046.5], 0.28, 'triangle');
  }

  function soundWrong() {
    playNotes([260, 215], 0.16, 'triangle');
  }

  function soundClick() {
    playNotes([640], 0.06, 'sine');
  }

  function showToast(text) {
    const old = document.querySelector('.xp-toast');
    if (old) old.remove();
    const el = document.createElement('div');
    el.className = 'xp-toast';
    el.innerHTML = `${global.Icons.icon('zap', 19, true)}<span>${text}</span>`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2100);
  }

  function launchConfetti(count) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#ffb82e', '#6c56f5', '#0ec4a7', '#ff6482', '#3a86ff'];
    const n = count || 26;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      p.className = 'confetti-piece';
      p.style.left = (Math.random() * 96 + 2) + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 0.35) + 's';
      p.style.width = (7 + Math.random() * 5) + 'px';
      p.style.height = (10 + Math.random() * 7) + 'px';
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 2200);
    }
  }

  function celebrate(xpAmount, label) {
    soundCorrect();
    if (xpAmount > 0) {
      showToast(label || `+${xpAmount} XP`);
      launchConfetti(xpAmount >= 25 ? 36 : 20);
    }
  }

  global.FX = {
    soundCorrect,
    soundLevelUp,
    soundWrong,
    soundClick,
    showToast,
    launchConfetti,
    celebrate
  };
})(window);
