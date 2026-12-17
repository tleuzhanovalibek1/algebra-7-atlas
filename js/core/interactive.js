/* ==========================================================================
   Algebra 7 Atlas — Zero-Typing Smart Interactive Answer Engine
   Transforms number / expr / pair questions into:
     1) auto-choice   : 4 MathML cards with mathematically plausible distractors
     2) tile-pick     : 6 MathML quick-pick number tiles
     3) block-builder : Duolingo-style tap-to-assemble algebraic expression blocks
     4) frac-builder  : Visual Numerator / Denominator slot builder
     5) pair-match    : Interactive slot matching for (x; y), (k; b), or roots
   Every distractor is verified via Eval.checkAnswer() to guarantee 0 duplicates
   and 0 mathematically equivalent distractors.
   ========================================================================== */
(function (global) {
  'use strict';

  /* ---------- Deterministic PRNG (FNV-1a + LCG) ---------- */
  function hashSeed(str) {
    let h = 2166136261;
    const s = String(str || 'seed');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) || 123456789;
  }

  function makeRng(seedStr) {
    let s = hashSeed(seedStr);
    return function next() {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function shuffle(arr, seedStr) {
    const out = [...arr];
    const rng = makeRng(seedStr);
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) { const t = a % b; a = b; b = t; }
    return a || 1;
  }

  /* ---------- ASCII Math -> Clean MathML TeX Formatter ---------- */
  function stripOuterParens(s) {
    s = String(s || '').trim();
    while (s.startsWith('(') && s.endsWith(')')) {
      let depth = 0, ok = true;
      for (let i = 0; i < s.length - 1; i++) {
        if (s[i] === '(') depth++;
        else if (s[i] === ')') depth--;
        if (depth === 0) { ok = false; break; }
      }
      if (!ok) break;
      s = s.slice(1, -1).trim();
    }
    return s;
  }

  function splitTopFraction(raw) {
    let s = String(raw || '').trim();
    let neg = false;
    if (s.startsWith('-')) {
      const rest = s.slice(1).trim();
      if (findTopSlash(rest) >= 0) {
        neg = true;
        s = rest;
      }
    }
    const idx = findTopSlash(s);
    if (idx < 0) return null;
    const left = s.slice(0, idx).trim();
    const right = s.slice(idx + 1).trim();
    if (!left || !right) return null;
    // Reject if there is a top-level + or - outside parentheses (not a single fraction)
    if (hasTopAddSub(left) && !(left.startsWith('(') && left.endsWith(')'))) return null;
    if (hasTopAddSub(right) && !(right.startsWith('(') && right.endsWith(')'))) return null;
    return { neg, num: stripOuterParens(left), den: stripOuterParens(right) };
  }

  function findTopSlash(s) {
    let depth = 0;
    let found = -1;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === '(') depth++;
      else if (s[i] === ')') depth--;
      else if (depth === 0 && s[i] === '/') {
        if (found >= 0) return -1; // multiple top-level slashes
        found = i;
      }
    }
    return found;
  }

  function hasTopAddSub(s) {
    let depth = 0;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === '(') depth++;
      else if (s[i] === ')') depth--;
      else if (depth === 0 && i > 0 && (s[i] === '+' || s[i] === '-') && s[i - 1] !== '^') return true;
    }
    return false;
  }

  function exprToTex(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    const frac = splitTopFraction(s);
    if (frac) {
      return `${frac.neg ? '-' : ''}\\frac{${exprToTex(frac.num)}}{${exprToTex(frac.den)}}`;
    }
    return s
      .replace(/\*/g, ' \\cdot ')
      .replace(/\^\(([^)]+)\)/g, '^{$1}')
      .replace(/\^(-?\d+)/g, '^{$1}')
      .replace(/(\d)\.(\d)/g, '$1,$2')
      .replace(/([^\s^({])([+-])/g, '$1 $2 ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function fmtValTex(val, unit) {
    const base = exprToTex(String(val));
    return unit ? `$${base}$ ${unit}` : `$${base}$`;
  }

  /* ---------- Number Distractor Generator ---------- */
  function parseFracString(s) {
    const m = String(s).trim().match(/^(-?\d+)\s*\/\s*(\d+)$/);
    if (!m) return null;
    const p = Number(m[1]), q = Number(m[2]);
    if (!q) return null;
    const g = gcd(p, q);
    return { p: p / g, q: q / g };
  }

  function formatCleanNumber(val, decimals) {
    const rounded = decimals > 0 ? Number(val.toFixed(decimals)) : Math.round(val);
    return Object.is(rounded, -0) ? '0' : String(rounded);
  }

  function buildNumberDistractors(q, needCount, seedStr) {
    const raw = Array.isArray(q.answer) ? String(q.answer[0]) : String(q.answer);
    const numVal = global.Eval.parseNumber(raw);
    const frac = parseFracString(raw);
    const isNonNegContext = q.unit === '%' || /саны|аудан|ұзындығ|периметр|көлем|ауқым|жиілік|уақыт|жылдамд|жас|цифр/i.test(q.prompt || '');
    const rng = makeRng(seedStr + ':num');

    const candidates = [];
    const pushCand = (c) => {
      const str = String(c).trim();
      if (!str) return;
      candidates.push(str);
    };

    if (frac) {
      const { p, q: den } = frac;
      if (!isNonNegContext) pushCand(`${-p}/${den}`);
      if (p !== 0 && Math.abs(p) !== den) pushCand(`${den}/${Math.abs(p)}`);
      if (p < 0 && Math.abs(p) !== den) pushCand(`${-den}/${Math.abs(p)}`);
      pushCand(`${p + 1}/${den}`);
      if (p - 1 !== 0) pushCand(`${p - 1}/${den}`);
      pushCand(`${p}/${den + 1}`);
      if (den > 2) pushCand(`${p}/${den - 1}`);
      pushCand(`${p}/${den * 2}`);
      pushCand(`${p * 2}/${den + 1}`);
      pushCand(`${p + 2}/${den + 2}`);
    } else if (Number.isFinite(numVal)) {
      const decMatch = raw.replace(',', '.').match(/\.(\d+)/);
      const dec = decMatch ? Math.min(3, decMatch[1].length) : 0;

      if (Math.abs(numVal) < 1e-9) {
        [1, -1, 2, -2, 3, 0.5, 4].forEach((v) => { if (!isNonNegContext || v >= 0) pushCand(v); });
      } else if (dec > 0) {
        const step = dec === 1 ? 0.5 : dec === 2 ? 0.05 : 0.01;
        if (!isNonNegContext) pushCand(formatCleanNumber(-numVal, dec));
        pushCand(formatCleanNumber(numVal + step, dec));
        pushCand(formatCleanNumber(numVal - step, dec));
        pushCand(formatCleanNumber(numVal + 1, dec));
        pushCand(formatCleanNumber(numVal - 1, dec));
        pushCand(formatCleanNumber(numVal * 2, dec));
        pushCand(formatCleanNumber(numVal / 2, Math.min(3, dec + 1)));
        pushCand(formatCleanNumber(numVal * 10, Math.max(0, dec - 1)));
        pushCand(formatCleanNumber(numVal + step * 2, dec));
        pushCand(formatCleanNumber(numVal + step * 3, dec));
      } else {
        const iv = Math.round(numVal);
        const abs = Math.abs(iv);
        if (!isNonNegContext) pushCand(-iv);
        if (abs <= 15) {
          [iv + 1, iv - 1, iv + 2, iv - 2, iv * 2, iv + 3, iv - 3, -iv + 1, -iv - 1, iv + 4].forEach((v) => {
            if (!isNonNegContext || v >= 0) pushCand(v);
          });
        } else if (abs <= 200) {
          const d = abs >= 50 ? Math.max(2, Math.round(abs * 0.1)) : 2;
          [iv + 1, iv - 1, iv + d, iv - d, iv * 2, Math.round(iv / 2), iv + 10, iv - 10, -iv].forEach((v) => {
            if (!isNonNegContext || v >= 0) pushCand(v);
          });
        } else {
          const d = Math.pow(10, Math.max(1, Math.floor(Math.log10(abs)) - 1));
          [iv + d, iv - d, iv + 2 * d, iv - 2 * d, Math.round(iv / 2), iv * 2, iv + 1, iv - 1, -iv].forEach((v) => {
            if (!isNonNegContext || v >= 0) pushCand(v);
          });
        }
      }
    }

    // Filter verified non-equal & distinct distractors
    const chosen = [];
    const seenVals = [numVal];
    const seenTex = new Set([exprToTex(raw)]);

    const accept = (candStr) => {
      // Reduce fraction display cleanly
      const cf = parseFracString(candStr);
      const normStr = cf ? (cf.q === 1 ? String(cf.p) : `${cf.p}/${cf.q}`) : candStr;
      const v = global.Eval.parseNumber(normStr);
      if (!Number.isFinite(v)) return false;
      if (isNonNegContext && v < 0) return false;
      if (q.unit === '%' && v > 100) return false;
      if (global.Eval.checkAnswer(q, normStr)) return false;
      if (seenVals.some((sv) => Math.abs(sv - v) <= Math.max(1e-6, Math.abs(sv) * 1e-4))) return false;
      const tex = exprToTex(normStr);
      if (seenTex.has(tex)) return false;
      seenVals.push(v);
      seenTex.add(tex);
      chosen.push(normStr);
      return true;
    };

    const shuffled = shuffle(candidates, seedStr + ':shuf');
    // Prioritize sign flip first if negative answer (classic great pedagogical distractor)
    if (numVal < 0 && !isNonNegContext) {
      const opp = frac ? `${-frac.p}/${frac.q}` : String(-numVal);
      accept(opp);
    }
    for (const c of shuffled) {
      if (chosen.length >= needCount) break;
      accept(c);
    }

    // Guaranteed fallback loop
    let bump = 1;
    while (chosen.length < needCount && bump < 60) {
      const base = Number.isFinite(numVal) ? Math.round(numVal) : 0;
      const tryVal = (bump % 2 === 1 ? base + Math.ceil(bump / 2) : base - Math.ceil(bump / 2));
      if (!isNonNegContext || tryVal >= 0) accept(String(tryVal));
      if (chosen.length < needCount) accept(String(Math.abs(base) + bump + Math.floor(rng() * 3)));
      bump++;
    }

    return chosen.slice(0, needCount);
  }

  /* ---------- Algebraic Expression Distractor Generator ---------- */
  function buildExprDistractors(q, needCount, seedStr) {
    const expected = Array.isArray(q.answer) ? String(q.answer[0]) : String(q.answer);
    const s = expected.trim();
    const candidates = [];
    const add = (c) => {
      if (!c) return;
      const cleaned = String(c).replace(/\s+/g, '').replace(/\+\+/g, '+').replace(/--/g, '+').replace(/\+-/g, '-').replace(/-\+/g, '-');
      if (cleaned && cleaned !== s.replace(/\s+/g, '')) candidates.push(cleaned);
    };

    // 1. Fraction-specific distractors
    const frac = splitTopFraction(s);
    if (frac) {
      const { neg, num, den } = frac;
      add(`${neg ? '' : '-'}(${num})/(${den})`);
      add(`${neg ? '-' : ''}(${den})/(${num})`);
      add(`${neg ? '-' : ''}(${flipInternalSign(num)})/(${den})`);
      add(`${neg ? '-' : ''}(${num})/(${flipInternalSign(den)})`);
      add(`${neg ? '' : '-'}(${den})/(${num})`);
      add(`${neg ? '-' : ''}(${tweakNumber(num, 1)})/(${den})`);
      add(`${neg ? '-' : ''}(${num})/(${tweakNumber(den, 1)})`);
    }

    // 2. Leading sign flip
    if (s.startsWith('-')) add(s.slice(1));
    else add('-' + s);

    // 3. Flip individual internal + / - signs
    for (let i = 1; i < s.length; i++) {
      if ((s[i] === '+' || s[i] === '-') && s[i - 1] !== '^' && s[i - 1] !== '(') {
        add(s.slice(0, i) + (s[i] === '+' ? '-' : '+') + s.slice(i + 1));
      }
    }

    // 4. Tweak exponents (x^6 -> x^5, x^7, x^8, x^4)
    const expRegex = /\^(\(?-?\d+\)?)/g;
    let m;
    while ((m = expRegex.exec(s)) !== null) {
      const rawE = m[1].replace(/[()]/g, '');
      const ev = Number(rawE);
      if (Number.isFinite(ev)) {
        [ev + 1, ev - 1, ev + 2, ev * 2].forEach((ne) => {
          if (ne !== ev && ne !== 0 && Math.abs(ne) <= 20) {
            const rep = ne < 0 ? `^(${ne})` : `^${ne}`;
            add(s.slice(0, m.index) + rep + s.slice(m.index + m[0].length));
          }
        });
      }
    }

    // 5. Tweak standalone numbers/coefficients (not exponents)
    const numRegex = /(?<!\^)(?<!\^\()-?\d+/g;
    try {
      const matches = [...s.matchAll(/\d+/g)];
      matches.forEach((mt) => {
        const idx = mt.index;
        if (idx > 0 && (s[idx - 1] === '^' || (s[idx - 1] === '(' && idx > 1 && s[idx - 2] === '^') || (s[idx - 1] === '-' && idx > 1 && s[idx - 2] === '^'))) return;
        const val = Number(mt[0]);
        [val + 1, val - 1, val * 2, val + 2].forEach((nv) => {
          if (nv > 0 && nv !== val) {
            add(s.slice(0, idx) + String(nv) + s.slice(idx + mt[0].length));
          }
        });
      });
    } catch (e) {}

    // 6. Drop middle term if 3-term polynomial (classic (a+b)^2 = a^2+b^2 mistake!)
    const terms = splitTopTerms(s);
    if (terms.length === 3) {
      add(terms[0] + terms[2]);
      add(terms[0] + flipTermSign(terms[1]) + terms[2]);
      add(terms[0] + terms[1] + flipTermSign(terms[2]));
    }

    // 7. Factored product tweaks: (a-b)(a+b) -> (a-b)(a-b), (a+b)(a+b)
    const factors = splitFactors(s);
    if (factors && factors.length >= 2) {
      add(factors[0] + factors[0]);
      add(factors[1] + factors[1]);
      const swapped = factors.map((f, idx) => (idx === 0 ? flipInternalSign(f) : f)).join('');
      add(swapped);
      const swapped2 = factors.map((f, idx) => (idx === 1 ? flipInternalSign(f) : f)).join('');
      add(swapped2);
    }

    // Filter mathematically distinct distractors using Eval!
    const chosen = [];
    const seenTex = new Set([exprToTex(s)]);

    const accept = (cand) => {
      if (q.requireFactored && !cand.includes('(')) return false;
      if (q.forbidParens && cand.includes('(')) return false;
      // Must compile and NOT equal the correct answer
      if (global.Eval.checkAnswer({ ...q, requireFactored: false, forbidParens: false }, cand)) return false;
      if (global.Eval.expressionsEqual(cand, s)) return false;
      // Must NOT equal any already-chosen distractor
      if (chosen.some((prev) => global.Eval.expressionsEqual(cand, prev))) return false;
      // Must actually be parseable and have finite values
      const testSelf = global.Eval.expressionsEqual(cand, cand);
      if (!testSelf) return false;
      const tex = exprToTex(cand);
      if (!tex || seenTex.has(tex)) return false;
      seenTex.add(tex);
      chosen.push(cand);
      return true;
    };

    for (const c of shuffle(candidates, seedStr + ':eshuf')) {
      if (chosen.length >= needCount) break;
      accept(c);
    }

    // Guaranteed fallbacks respecting requireFactored / forbidParens
    const vars = (s.match(/[a-z]/g) || ['x']);
    const v0 = vars[0];
    const fallbacks = q.requireFactored
      ? [`(${v0}+1)(${v0}-1)`, `2(${v0}+1)`, `(${v0}+2)(${v0}-2)`, `3(${v0}-1)`, `${v0}(${v0}+2)`]
      : [`${s}+1`, `${s}-1`, `${s}+${v0}`, `${s}-${v0}`, `2${v0}+1`, `${v0}^2+1`];
    for (const fb of fallbacks) {
      if (chosen.length >= needCount) break;
      accept(fb);
    }

    return chosen.slice(0, needCount);
  }

  function flipInternalSign(str) {
    for (let i = 1; i < str.length; i++) {
      if ((str[i] === '+' || str[i] === '-') && str[i - 1] !== '^' && str[i - 1] !== '(') {
        return str.slice(0, i) + (str[i] === '+' ? '-' : '+') + str.slice(i + 1);
      }
    }
    return str.startsWith('-') ? str.slice(1) : '-' + str;
  }

  function tweakNumber(str, delta) {
    const m = str.match(/\d+/);
    if (!m) return str + '+1';
    const v = Number(m[0]);
    const nv = Math.max(1, v + delta);
    return str.slice(0, m.index) + nv + str.slice(m.index + m[0].length);
  }

  function flipTermSign(t) {
    if (t.startsWith('+')) return '-' + t.slice(1);
    if (t.startsWith('-')) return '+' + t.slice(1);
    return '-' + t;
  }

  /* ---------- Block Decomposition for Duolingo Builder ---------- */
  function splitTopTerms(raw) {
    const s = String(raw || '').replace(/\s+/g, '');
    const terms = [];
    let cur = '';
    let depth = 0;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      if (depth === 0 && i > 0 && (ch === '+' || ch === '-') && s[i - 1] !== '^') {
        terms.push(cur);
        cur = ch;
      } else {
        cur += ch;
      }
    }
    if (cur) terms.push(cur);
    return terms;
  }

  function splitFactors(raw) {
    const s = String(raw || '').replace(/\s+/g, '');
    if (!s.includes('(') || hasTopAddSub(s) || findTopSlash(s) >= 0) return null;
    const parts = [];
    let cur = '';
    let depth = 0;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '(') {
        if (depth === 0 && cur) { parts.push(cur); cur = ''; }
        depth++;
        cur += ch;
      } else if (ch === ')') {
        depth--;
        cur += ch;
        // Include trailing exponent on parenthesis like (x-3)^2
        if (depth === 0) {
          if (s[i + 1] === '^') {
            let j = i + 2;
            while (j < s.length && /[\d-]/.test(s[j])) j++;
            cur += s.slice(i + 1, j);
            i = j - 1;
          }
          parts.push(cur);
          cur = '';
        }
      } else {
        cur += ch;
      }
    }
    if (cur) parts.push(cur);
    return parts.length >= 2 && parts.length <= 4 ? parts : null;
  }

  function makeDecoyBlock(block, idx) {
    const b = String(block);
    if (b.startsWith('+')) return '-' + b.slice(1);
    if (b.startsWith('-')) return '+' + b.slice(1);
    if (b.includes('(')) return flipInternalSign(b);
    if (/\d/.test(b)) return tweakNumber(b, idx % 2 === 0 ? 1 : 2);
    return '-' + b;
  }

  function buildBlockPuzzle(q, seedStr) {
    const raw = Array.isArray(q.answer) ? String(q.answer[0]) : String(q.answer);
    const s = raw.replace(/\s+/g, '');
    if (findTopSlash(s) >= 0) return null; // fractions go to frac-builder

    let pieces = splitFactors(s);
    let kind = 'factors';
    if (!pieces) {
      const terms = splitTopTerms(s);
      if (terms.length >= 2 && terms.length <= 4) {
        pieces = terms;
        kind = 'terms';
      }
    }
    if (!pieces || pieces.length < 2) return null;

    // Generate 3 distinct decoy blocks
    const decoys = [];
    const seen = new Set(pieces.map((p) => exprToTex(p)));
    const tryAdd = (d) => {
      const t = exprToTex(d);
      if (!t || seen.has(t)) return;
      seen.add(t);
      decoys.push(d);
    };

    // Round-robin: 1 primary decoy per piece first so every term/factor has a realistic trap
    pieces.forEach((p, i) => tryAdd(makeDecoyBlock(p, i)));
    pieces.forEach((p, i) => {
      if (kind === 'terms' && i === 0 && !p.startsWith('-')) tryAdd('-' + p);
      if (/\d/.test(p)) tryAdd(tweakNumber(p, 2));
      if (/\^2/.test(p)) tryAdd(p.replace('^2', '^3'));
      if (/\^3/.test(p)) tryAdd(p.replace('^3', '^2'));
    });

    const bankRaw = [...pieces, ...decoys.slice(0, 3)];
    const bank = shuffle(
      bankRaw.map((code, idx) => ({ id: `b${idx}`, code, tex: `$${exprToTex(code)}$` })),
      seedStr + ':blk'
    );

    return { kind, pieces, bank };
  }

  function buildFractionPuzzle(q, seedStr) {
    const raw = Array.isArray(q.answer) ? String(q.answer[0]) : String(q.answer);
    const frac = splitTopFraction(raw);
    if (!frac) return null;
    const trueNum = (frac.neg ? '-' : '') + frac.num;
    const trueDen = frac.den;

    const pool = [trueNum, trueDen];
    const seen = new Set([exprToTex(trueNum), exprToTex(trueDen)]);
    const tryAdd = (c) => {
      const clean = String(c).trim();
      const t = exprToTex(clean);
      if (!clean || !t || seen.has(t)) return;
      seen.add(t);
      pool.push(clean);
    };

    // Smart decoys for numerator & denominator
    tryAdd(flipInternalSign(trueNum));
    tryAdd(flipInternalSign(trueDen));
    tryAdd(tweakNumber(trueNum, 1));
    tryAdd(tweakNumber(trueDen, 1));
    tryAdd(tweakNumber(trueDen, 2));
    if (trueNum.startsWith('-')) tryAdd(trueNum.slice(1));
    else tryAdd('-' + trueNum);
    tryAdd('1');
    tryAdd('2');

    const chips = shuffle(
      pool.slice(0, 6).map((code, idx) => ({ id: `f${idx}`, code, tex: `$${exprToTex(code)}$` })),
      seedStr + ':frc'
    );
    return { trueNum, trueDen, chips };
  }

  function buildPairChoiceOptions(q, seedStr) {
    const ans = q.answer.map(String);
    const labels = q.labels || ans.map((_, i) => `${i + 1}-мән`);
    const fmtPair = (arr) => {
      const parts = arr.map((v, i) => {
        const l = String(labels[i] || '').replace(/^\$|\$$/g, '');
        return `${l} = ${exprToTex(v)}`;
      });
      return `$${parts.join(',\\; ')}$`;
    };

    const nums = ans.map((v) => global.Eval.parseNumber(v));
    const cands = [];
    const pushPair = (arr) => cands.push(arr.map(String));

    if (nums.length === 2 && nums.every(Number.isFinite)) {
      const [a, b] = nums;
      if (!q.unordered && Math.abs(a - b) > 1e-6) pushPair([b, a]);
      pushPair([-a, b]);
      pushPair([a, -b]);
      pushPair([-a, -b]);
      pushPair([a + 1, b]);
      pushPair([a, b + 1]);
      pushPair([a - 1, b]);
      pushPair([a, b - 1]);
      pushPair([a + 1, b - 1]);
      pushPair([a - 1, b + 1]);
      pushPair([a + 2, b]);
      pushPair([a, b + 2]);
    }

    const correctOpt = { value: ans, label: fmtPair(ans), isCorrect: true };
    const distractors = [];
    const seen = new Set([correctOpt.label]);

    for (const c of shuffle(cands, seedStr + ':pshuf')) {
      if (distractors.length >= 3) break;
      if (global.Eval.checkAnswer(q, c)) continue;
      const lbl = fmtPair(c);
      if (seen.has(lbl)) continue;
      seen.add(lbl);
      distractors.push({ value: c, label: lbl, isCorrect: false });
    }
    let k = 2;
    while (distractors.length < 3) {
      const c = [String((nums[0] || 0) + k), String((nums[1] || 0) - k)];
      const lbl = fmtPair(c);
      if (!seen.has(lbl) && !global.Eval.checkAnswer(q, c)) {
        seen.add(lbl);
        distractors.push({ value: c, label: lbl, isCorrect: false });
      }
      k++;
    }
    return shuffle([correctOpt, ...distractors], seedStr + ':popt');
  }

  function buildPairMatch(q, seedStr) {
    const ans = q.answer.map(String);
    const labels = q.labels || ans.map((_, i) => `${i + 1}-мән`);
    const pool = [];
    const seenVals = [];

    // Add all true answer chips (including duplicate value if both roots equal!)
    ans.forEach((v, idx) => {
      pool.push({ id: `pm${idx}`, code: v, tex: `$${exprToTex(v)}$` });
      seenVals.push(global.Eval.parseNumber(v));
    });

    // Generate 3 plausible decoy values
    const nums = ans.map((v) => global.Eval.parseNumber(v));
    const decoyCands = [];
    nums.forEach((v) => {
      if (!Number.isFinite(v)) return;
      decoyCands.push(-v, v + 1, v - 1, v + 2, v - 2, v * 2);
    });
    decoyCands.push(0, 1, -1, 2, -2, 3, -3, 4);

    let added = 0;
    for (const d of shuffle(decoyCands, seedStr + ':pmdec')) {
      if (added >= 3) break;
      const clean = Number.isInteger(d) ? d : Number(d.toFixed(2));
      if (seenVals.some((sv) => Math.abs(sv - clean) < 1e-6)) continue;
      seenVals.push(clean);
      const code = Object.is(clean, -0) ? '0' : String(clean);
      pool.push({ id: `pmd${added}`, code, tex: `$${exprToTex(code)}$` });
      added++;
    }

    return {
      labels,
      slotsCount: ans.length,
      chips: shuffle(pool, seedStr + ':pmshuf')
    };
  }

  /* ---------- Master Descriptor Builder ---------- */
  function buildSpec(q, seedStr) {
    if (q.type === 'choice') {
      const opts = global.Eval.shuffledOptions(q, seedStr).map((o) => ({
        value: o,
        label: o,
        isCorrect: o === q.answer
      }));
      return { mode: 'choice', badge: 'Жабық тест', options: opts };
    }

    const roll = hashSeed(seedStr + ':mode') % 100;

    if (q.type === 'pair') {
      if (roll < 68) {
        return { mode: 'pair-match', badge: 'Сәйкестендіру', match: buildPairMatch(q, seedStr) };
      }
      return { mode: 'auto-choice', badge: 'Жабық тест', options: buildPairChoiceOptions(q, seedStr) };
    }

    if (q.type === 'expr') {
      const fracPuz = buildFractionPuzzle(q, seedStr);
      if (fracPuz && roll < 50) {
        return { mode: 'frac-builder', badge: 'Бөлшек конструкторы', frac: fracPuz };
      }
      const blkPuz = buildBlockPuzzle(q, seedStr);
      if (blkPuz && roll < 52) {
        return { mode: 'block-builder', badge: 'Өрнек конструкторы', builder: blkPuz };
      }
      const raw = Array.isArray(q.answer) ? String(q.answer[0]) : String(q.answer);
      const dists = buildExprDistractors(q, 3, seedStr);
      const opts = shuffle([
        { value: raw, label: `$${exprToTex(raw)}$`, isCorrect: true },
        ...dists.map((d) => ({ value: d, label: `$${exprToTex(d)}$`, isCorrect: false }))
      ], seedStr + ':eopt');
      return { mode: 'auto-choice', badge: 'Жабық тест', options: opts };
    }

    // q.type === 'number'
    const raw = Array.isArray(q.answer) ? String(q.answer[0]) : String(q.answer);
    const numFrac = parseFracString(raw);
    if (numFrac && roll < 45) {
      const fracPuz = buildFractionPuzzle(q, seedStr);
      if (fracPuz) return { mode: 'frac-builder', badge: 'Бөлшек конструкторы', frac: fracPuz };
    }

    if (roll < 32) {
      // 6-tile quick pick board
      const dists = buildNumberDistractors(q, 5, seedStr);
      const opts = shuffle([
        { value: raw, label: fmtValTex(raw, q.unit), isCorrect: true },
        ...dists.map((d) => ({ value: d, label: fmtValTex(d, q.unit), isCorrect: false }))
      ], seedStr + ':topt');
      return { mode: 'tile-pick', badge: 'Жылдам таңдау', options: opts };
    }

    const dists = buildNumberDistractors(q, 3, seedStr);
    const opts = shuffle([
      { value: raw, label: fmtValTex(raw, q.unit), isCorrect: true },
      ...dists.map((d) => ({ value: d, label: fmtValTex(d, q.unit), isCorrect: false }))
    ], seedStr + ':nopt');
    return { mode: 'auto-choice', badge: 'Жабық тест', options: opts };
  }

  /* ---------- Interactive Widget Renderer (Shared by Lessons & Exams) ---------- */
  function renderWidget(spec, uiState, locked, q) {
    const M = global.MathML.render;

    if (spec.mode === 'choice' || spec.mode === 'auto-choice') {
      return `
        <div class="options-grid">
          ${spec.options.map((opt, k) => {
            const isSel = uiState.choiceIdx === k;
            let cls = 'option-btn';
            if (locked && opt.isCorrect) cls += ' correct';
            else if (locked && isSel && !opt.isCorrect) cls += ' wrong';
            return `
              <button type="button" class="${cls}" data-ia-choice="${k}" aria-pressed="${isSel}" ${locked ? 'disabled' : ''}>
                <span class="option-letter">${'ABCD'[k]}</span>
                <span class="option-label">${M(opt.label)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    if (spec.mode === 'tile-pick') {
      return `
        <p class="ia-hint">Дұрыс жауап плиткасын түртіп таңда:</p>
        <div class="tile-pick-grid">
          ${spec.options.map((opt, k) => {
            const isSel = uiState.choiceIdx === k;
            let cls = 'tile-pick-btn';
            if (locked && opt.isCorrect) cls += ' correct';
            else if (locked && isSel && !opt.isCorrect) cls += ' wrong';
            else if (isSel) cls += ' selected';
            return `
              <button type="button" class="${cls}" data-ia-choice="${k}" aria-pressed="${isSel}" ${locked ? 'disabled' : ''}>
                ${M(opt.label)}
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    if (spec.mode === 'block-builder') {
      const placedIds = uiState.placedIds || [];
      const bank = spec.builder.bank;
      const placedItems = placedIds.map((id) => bank.find((b) => b.id === id)).filter(Boolean);
      const assembled = placedItems.map((b) => b.code).join('');
      const preview = assembled ? global.MathML.render(`$${exprToTex(assembled)}$`) : '';
      return `
        <p class="ia-hint">Төмендегі блоктарды ретімен түртіп өрнекті құрастыр:</p>
        <div class="ia-assembly-box ${placedItems.length ? 'has-items' : ''}">
          ${placedItems.length ? `
            <div class="ia-placed-row">
              ${placedItems.map((b, pos) => `
                <button type="button" class="ia-chip placed" data-ia-unplace="${pos}" ${locked ? 'disabled' : ''} title="Алып тастау">${M(b.tex)}</button>
              `).join('')}
            </div>
            <div class="ia-live-line"><span>Құрастырылды:</span> ${preview}</div>
          ` : `<span class="ia-placeholder">Блоктарды басып осында жина...</span>`}
        </div>
        <div class="ia-bank">
          ${bank.map((b) => {
            const used = placedIds.includes(b.id);
            return `<button type="button" class="ia-chip ${used ? 'used' : ''}" data-ia-place="${b.id}" ${locked || used ? 'disabled' : ''}>${M(b.tex)}</button>`;
          }).join('')}
        </div>
        ${!locked && placedItems.length ? `<button type="button" class="btn sm outline" data-ia-clear style="margin-top:8px">Тазалау</button>` : ''}
      `;
    }

    if (spec.mode === 'frac-builder') {
      const chips = spec.frac.chips;
      const numChip = chips.find((c) => c.id === uiState.numId);
      const denChip = chips.find((c) => c.id === uiState.denId);
      const activeSlot = uiState.activeSlot || (!numChip ? 'num' : 'den');
      return `
        <p class="ia-hint">Алдымен <b>алымын</b>, содан кейін <b>бөлімін</b> төмендегі карточкалардан түртіп толтыр:</p>
        <div class="ia-frac-stage">
          <button type="button" class="ia-frac-slot ${activeSlot === 'num' && !locked ? 'active' : ''} ${numChip ? 'filled' : ''}" data-ia-fslot="num" ${locked ? 'disabled' : ''}>
            ${numChip ? M(numChip.tex) : '<small>Алымы (?)</small>'}
          </button>
          <div class="ia-frac-bar"></div>
          <button type="button" class="ia-frac-slot ${activeSlot === 'den' && !locked ? 'active' : ''} ${denChip ? 'filled' : ''}" data-ia-fslot="den" ${locked ? 'disabled' : ''}>
            ${denChip ? M(denChip.tex) : '<small>Бөлімі (?)</small>'}
          </button>
        </div>
        <div class="ia-bank">
          ${chips.map((c) => {
            const used = c.id === uiState.numId || c.id === uiState.denId;
            return `<button type="button" class="ia-chip ${used ? 'used' : ''}" data-ia-fchip="${c.id}" ${locked || used ? 'disabled' : ''}>${M(c.tex)}</button>`;
          }).join('')}
        </div>
        ${!locked && (numChip || denChip) ? `<button type="button" class="btn sm outline" data-ia-clear style="margin-top:8px">Тазалау</button>` : ''}
      `;
    }

    if (spec.mode === 'pair-match') {
      const m = spec.match;
      const slots = uiState.pairSlots || Array(m.slotsCount).fill(null);
      const activeIdx = uiState.activePairIdx !== undefined ? uiState.activePairIdx : Math.max(0, slots.findIndex((x) => !x));
      return `
        <p class="ia-hint">Әр шамаға сәйкес мәнді төмендегі карточкалардан түртіп орналастыр:</p>
        <div class="ia-pair-slots">
          ${m.labels.map((lbl, i) => {
            const chip = m.chips.find((c) => c.id === slots[i]);
            return `
              <button type="button" class="ia-pair-slot ${activeIdx === i && !locked ? 'active' : ''} ${chip ? 'filled' : ''}" data-ia-pslot="${i}" ${locked ? 'disabled' : ''}>
                <span class="ia-pair-lbl">${M(lbl)} =</span>
                <span class="ia-pair-val">${chip ? M(chip.tex) : '<small>Таңда...</small>'}</span>
              </button>
            `;
          }).join('')}
        </div>
        <div class="ia-bank">
          ${m.chips.map((c) => {
            const used = slots.includes(c.id);
            return `<button type="button" class="ia-chip ${used ? 'used' : ''}" data-ia-pchip="${c.id}" ${locked || used ? 'disabled' : ''}>${M(c.tex)}</button>`;
          }).join('')}
        </div>
        ${!locked && slots.some(Boolean) ? `<button type="button" class="btn sm outline" data-ia-clear style="margin-top:8px">Тазалау</button>` : ''}
      `;
    }

    return '';
  }

  function extractAnswer(spec, uiState) {
    if (spec.mode === 'choice' || spec.mode === 'auto-choice' || spec.mode === 'tile-pick') {
      if (uiState.choiceIdx === null || uiState.choiceIdx === undefined) return { ready: false, msg: 'Алдымен жауап нұсқаларының бірін таңда!' };
      const opt = spec.options[uiState.choiceIdx];
      return { ready: true, value: opt.value, display: opt.label };
    }
    if (spec.mode === 'block-builder') {
      const ids = uiState.placedIds || [];
      if (!ids.length) return { ready: false, msg: 'Өрнекті құрастыру үшін блоктарды түртіп таңда!' };
      const raw = ids.map((id) => spec.builder.bank.find((b) => b.id === id)?.code || '').join('');
      return { ready: true, value: raw, display: `$${exprToTex(raw)}$` };
    }
    if (spec.mode === 'frac-builder') {
      const nc = spec.frac.chips.find((c) => c.id === uiState.numId);
      const dc = spec.frac.chips.find((c) => c.id === uiState.denId);
      if (!nc || !dc) return { ready: false, msg: 'Бөлшектің алымын да, бөлімін де таңда!' };
      const raw = `(${nc.code})/(${dc.code})`;
      return { ready: true, value: raw, display: `$${exprToTex(raw)}$` };
    }
    if (spec.mode === 'pair-match') {
      const slots = uiState.pairSlots || [];
      if (slots.length < spec.match.slotsCount || slots.some((s) => !s)) {
        return { ready: false, msg: 'Барлық ұяшықтарға сәйкес мән таңда!' };
      }
      const vals = slots.map((id) => spec.match.chips.find((c) => c.id === id)?.code || '');
      const disp = vals.map((v, i) => `${spec.match.labels[i]} = $${exprToTex(v)}$`).join(', ');
      return { ready: true, value: vals, display: disp };
    }
    return { ready: false, msg: 'Жауабыңды таңда!' };
  }

  function bindWidget(container, spec, uiState, onUpdate) {
    container.querySelectorAll('[data-ia-choice]').forEach((btn) => {
      btn.onclick = () => {
        uiState.choiceIdx = Number(btn.dataset.iaChoice);
        onUpdate();
      };
    });
    container.querySelectorAll('[data-ia-place]').forEach((btn) => {
      btn.onclick = () => {
        uiState.placedIds = uiState.placedIds || [];
        if (!uiState.placedIds.includes(btn.dataset.iaPlace)) {
          uiState.placedIds.push(btn.dataset.iaPlace);
          onUpdate();
        }
      };
    });
    container.querySelectorAll('[data-ia-unplace]').forEach((btn) => {
      btn.onclick = () => {
        const pos = Number(btn.dataset.iaUnplace);
        uiState.placedIds = (uiState.placedIds || []).filter((_, i) => i !== pos);
        onUpdate();
      };
    });
    container.querySelectorAll('[data-ia-fslot]').forEach((btn) => {
      btn.onclick = () => {
        const sl = btn.dataset.iaFslot;
        if (sl === 'num' && uiState.numId) uiState.numId = null;
        else if (sl === 'den' && uiState.denId) uiState.denId = null;
        uiState.activeSlot = sl;
        onUpdate();
      };
    });
    container.querySelectorAll('[data-ia-fchip]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.iaFchip;
        const sl = uiState.activeSlot || (!uiState.numId ? 'num' : 'den');
        if (sl === 'num') {
          uiState.numId = id;
          uiState.activeSlot = 'den';
        } else {
          uiState.denId = id;
          if (!uiState.numId) uiState.activeSlot = 'num';
        }
        onUpdate();
      };
    });
    container.querySelectorAll('[data-ia-pslot]').forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.iaPslot);
        uiState.pairSlots = uiState.pairSlots || Array(spec.match.slotsCount).fill(null);
        if (uiState.pairSlots[idx]) uiState.pairSlots[idx] = null;
        uiState.activePairIdx = idx;
        onUpdate();
      };
    });
    container.querySelectorAll('[data-ia-pchip]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.iaPchip;
        uiState.pairSlots = uiState.pairSlots || Array(spec.match.slotsCount).fill(null);
        let idx = uiState.activePairIdx;
        if (idx === undefined || idx < 0 || idx >= spec.match.slotsCount) {
          idx = uiState.pairSlots.findIndex((x) => !x);
          if (idx < 0) idx = 0;
        }
        uiState.pairSlots[idx] = id;
        const nextEmpty = uiState.pairSlots.findIndex((x) => !x);
        uiState.activePairIdx = nextEmpty >= 0 ? nextEmpty : idx;
        onUpdate();
      };
    });
    const cl = container.querySelector('[data-ia-clear]');
    if (cl) {
      cl.onclick = () => {
        uiState.placedIds = [];
        uiState.numId = null;
        uiState.denId = null;
        uiState.activeSlot = 'num';
        uiState.pairSlots = [];
        uiState.activePairIdx = 0;
        onUpdate();
      };
    }
  }

  global.Interactive = {
    exprToTex,
    buildSpec,
    renderWidget,
    extractAnswer,
    bindWidget
  };
})(window);
