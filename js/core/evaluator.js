/* ==========================================================================
   Algebra 7 Atlas — Safe Mathematical Expression & Answer Evaluator
   Zero eval() / new Function() — pure recursive-descent parser + equivalence check
   ========================================================================== */
(function (global) {
  'use strict';

  const SUP_DIGITS = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' };

  function normalizeExpr(raw) {
    let s = String(raw || '').trim();
    // Replace Cyrillic lookalikes with Latin math vars
    const cyr = { 'а': 'a', 'А': 'a', 'в': 'b', 'е': 'e', 'к': 'k', 'м': 'm', 'н': 'n', 'о': 'o', 'р': 'p', 'с': 'c', 'т': 't', 'у': 'y', 'х': 'x', 'Х': 'x' };
    s = s.replace(/[аАвекмнорстухХ]/g, (c) => cyr[c] || c);
    s = s
      .replace(/[−–—]/g, '-')
      .replace(/[·×]/g, '*')
      .replace(/[:÷]/g, '/')
      .replace(/,/g, '.')
      .replace(/%/g, '')
      .replace(/\s+/g, '');

    // Convert unicode superscripts to ^(...)
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (m) => '^(' + [...m].map((c) => SUP_DIGITS[c] || c).join('') + ')');

    // Insert implicit multiplication: 2x -> 2*x, 2( -> 2*(, )x -> )*x, )( -> )*(, xy -> x*y
    let out = '';
    for (let i = 0; i < s.length; i++) {
      const a = s[i];
      const b = s[i + 1];
      out += a;
      if (!b) continue;
      const aVal = /[\d.)a-zA-Z]/.test(a);
      const bStart = /[(a-zA-Z]/.test(b);
      if (aVal && bStart) {
        out += '*';
      } else if (a === ')' && /\d/.test(b)) {
        out += '*';
      }
    }
    return out.toLowerCase();
  }

  // Safe recursive-descent parser for algebraic expressions with variables
  function compileExpr(raw) {
    const s = normalizeExpr(raw);
    if (!s) return null;

    // Tokenize
    const tokens = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\d/.test(ch) || (ch === '.' && /\d/.test(s[i + 1] || ''))) {
        let j = i;
        while (j < s.length && /[\d.]/.test(s[j])) j++;
        const val = Number(s.slice(i, j));
        if (!Number.isFinite(val)) return null;
        tokens.push({ t: 'num', v: val });
        i = j;
      } else if (/[a-z]/.test(ch)) {
        tokens.push({ t: 'var', v: ch });
        i++;
      } else if ('+-*/^()'.includes(ch)) {
        tokens.push({ t: 'op', v: ch });
        i++;
      } else {
        return null;
      }
    }

    let pos = 0;
    const peek = () => tokens[pos];
    const eat = () => tokens[pos++];

    function parseAdd() {
      let left = parseMul();
      while (peek() && (peek().v === '+' || peek().v === '-')) {
        const op = eat().v;
        const right = parseMul();
        left = { op, left, right };
      }
      return left;
    }

    function parseMul() {
      let left = parseUnary();
      while (peek() && (peek().v === '*' || peek().v === '/')) {
        const op = eat().v;
        const right = parseUnary();
        left = { op, left, right };
      }
      return left;
    }

    function parseUnary() {
      if (peek() && (peek().v === '+' || peek().v === '-')) {
        const op = eat().v;
        const arg = parseUnary();
        return op === '-' ? { op: 'neg', arg } : arg;
      }
      return parsePow();
    }

    function parsePow() {
      let base = parsePrimary();
      if (peek() && peek().v === '^') {
        eat();
        const exp = parseUnary();
        return { op: '^', left: base, right: exp };
      }
      return base;
    }

    function parsePrimary() {
      const tk = peek();
      if (!tk) throw new Error('Unexpected end');
      if (tk.t === 'num') {
        eat();
        return { op: 'num', v: tk.v };
      }
      if (tk.t === 'var') {
        eat();
        return { op: 'var', v: tk.v };
      }
      if (tk.v === '(') {
        eat();
        const node = parseAdd();
        if (!peek() || peek().v !== ')') throw new Error('Missing )');
        eat();
        return node;
      }
      throw new Error('Unexpected token');
    }

    try {
      const ast = parseAdd();
      if (pos !== tokens.length) return null;
      return ast;
    } catch (e) {
      return null;
    }
  }

  function evalAst(node, env) {
    if (!node) return NaN;
    switch (node.op) {
      case 'num': return node.v;
      case 'var': return env[node.v] !== undefined ? env[node.v] : NaN;
      case 'neg': return -evalAst(node.arg, env);
      case '+': return evalAst(node.left, env) + evalAst(node.right, env);
      case '-': return evalAst(node.left, env) - evalAst(node.right, env);
      case '*': return evalAst(node.left, env) * evalAst(node.right, env);
      case '/': {
        const d = evalAst(node.right, env);
        return Math.abs(d) < 1e-12 ? NaN : evalAst(node.left, env) / d;
      }
      case '^': {
        const b = evalAst(node.left, env);
        const e = evalAst(node.right, env);
        return Math.pow(b, e);
      }
      default: return NaN;
    }
  }

  function parseNumber(raw) {
    const ast = compileExpr(raw);
    if (!ast) return NaN;
    const val = evalAst(ast, {});
    return Number.isFinite(val) ? val : NaN;
  }

  function expressionsEqual(userRaw, expectedRaw, opts) {
    const normU = normalizeExpr(userRaw);
    const normE = normalizeExpr(expectedRaw);
    if (!normU) return false;
    if (normU === normE) return true;

    if (opts && opts.requireFactored && !normU.includes('(')) return false;
    if (opts && opts.forbidParens && normU.includes('(')) return false;

    const astU = compileExpr(userRaw);
    const astE = compileExpr(expectedRaw);
    if (!astU || !astE) return false;

    // Test across 7 deterministic prime-ish non-zero points
    const samples = [
      { a: 2.3, b: 1.7, c: 3.1, d: 1.3, k: 2.1, m: 1.9, n: 2.7, p: 1.4, q: 2.9, t: 1.6, x: 2.5, y: 1.8, z: 3.3 },
      { a: -1.7, b: 2.4, c: -1.3, d: 2.9, k: -2.3, m: 3.2, n: -1.5, p: 2.6, q: -1.8, t: 2.2, x: -1.9, y: 2.7, z: -2.1 },
      { a: 3.7, b: -2.1, c: 1.9, d: -1.6, k: 1.4, m: -2.8, n: 3.4, p: -2.2, q: 1.5, t: -1.7, x: 3.1, y: -2.4, z: 1.8 },
      { a: 0.7, b: 1.3, c: 2.2, d: 0.9, k: 3.3, m: 1.2, n: 0.8, p: 2.1, q: 1.7, t: 2.8, x: 1.4, y: 0.6, z: 2.5 },
      { a: -2.5, b: -1.4, c: 2.7, d: -2.1, k: -1.6, m: -1.3, n: -2.4, p: -1.9, q: -2.6, t: -1.2, x: -2.8, y: -1.5, z: 2.9 },
      { a: 4.1, b: 0.9, c: -2.5, d: 1.8, k: 2.6, m: 0.7, n: 1.9, p: 3.2, q: -0.8, t: 1.3, x: 0.9, y: 3.4, z: -1.4 },
      { a: 1.8, b: 3.5, c: 1.1, d: 2.3, k: -0.9, m: 2.4, n: 1.6, p: 0.8, q: 3.1, t: 2.5, x: 2.2, y: 1.3, z: 0.7 }
    ];

    let validCount = 0;
    for (const env of samples) {
      const vU = evalAst(astU, env);
      const vE = evalAst(astE, env);
      if (!Number.isFinite(vU) || !Number.isFinite(vE)) continue;
      validCount++;
      const tol = Math.max(1e-6, Math.abs(vE) * 1e-5);
      if (Math.abs(vU - vE) > tol) return false;
    }
    return validCount >= 4;
  }

  function checkAnswer(q, userInput) {
    if (q.type === 'choice') {
      return userInput === q.answer;
    }
    if (q.type === 'number') {
      const u = parseNumber(userInput);
      const targets = Array.isArray(q.answer) ? q.answer : [q.answer];
      return targets.some((t) => {
        const exp = typeof t === 'number' ? t : parseNumber(t);
        const tol = q.tol || Math.max(1e-6, Math.abs(exp) * 1e-4);
        return Number.isFinite(u) && Math.abs(u - exp) <= tol;
      });
    }
    if (q.type === 'pair') {
      if (!Array.isArray(userInput) || userInput.length !== q.answer.length) return false;
      const uVals = userInput.map(parseNumber);
      if (uVals.some((v) => !Number.isFinite(v))) return false;
      const expVals = q.answer.map((t) => (typeof t === 'number' ? t : parseNumber(t)));
      if (q.unordered) {
        const sU = [...uVals].sort((a, b) => a - b);
        const sE = [...expVals].sort((a, b) => a - b);
        return sE.every((e, i) => Math.abs(sU[i] - e) <= Math.max(1e-5, Math.abs(e) * 1e-4));
      }
      return expVals.every((e, i) => Math.abs(uVals[i] - e) <= Math.max(1e-5, Math.abs(e) * 1e-4));
    }
    if (q.type === 'expr') {
      const targets = Array.isArray(q.answer) ? q.answer : [q.answer];
      return targets.some((t) => expressionsEqual(userInput, t, q));
    }
    return false;
  }

  // Deterministic option shuffler so options stay stable per question
  function shuffledOptions(q, seedStr) {
    if (!q.options) return [];
    const arr = [...q.options];
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    let s = Math.abs(h) || 12345;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 48271) % 2147483647;
      const j = s % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  global.Eval = {
    normalizeExpr,
    parseNumber,
    expressionsEqual,
    checkAnswer,
    shuffledOptions
  };
})(window);
