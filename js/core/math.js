/* ==========================================================================
   Algebra 7 Atlas — Core MathML Typesetting Engine (100% Offline, Zero Deps)
   Converts LaTeX-lite math inside $...$ / $$...$$ into native browser MathML
   ========================================================================== */
(function (global) {
  'use strict';

  const NS = 'http://www.w3.org/1998/Math/MathML';

  const esc = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const SYMBOLS = {
    cdot: { t: 'mo', v: '·', sp: 0.16 },
    times: { t: 'mo', v: '×', sp: 0.18 },
    div: { t: 'mo', v: '÷', sp: 0.2 },
    pm: { t: 'mo', v: '±', sp: 0.2 },
    mp: { t: 'mo', v: '∓', sp: 0.2 },
    neq: { t: 'mo', v: '≠', sp: 0.25 },
    ne: { t: 'mo', v: '≠', sp: 0.25 },
    le: { t: 'mo', v: '≤', sp: 0.25 },
    leq: { t: 'mo', v: '≤', sp: 0.25 },
    ge: { t: 'mo', v: '≥', sp: 0.25 },
    geq: { t: 'mo', v: '≥', sp: 0.25 },
    approx: { t: 'mo', v: '≈', sp: 0.25 },
    equiv: { t: 'mo', v: '≡', sp: 0.25 },
    infty: { t: 'mo', v: '∞', sp: 0 },
    in: { t: 'mo', v: '∈', sp: 0.24 },
    notin: { t: 'mo', v: '∉', sp: 0.24 },
    cup: { t: 'mo', v: '∪', sp: 0.2 },
    cap: { t: 'mo', v: '∩', sp: 0.2 },
    emptyset: { t: 'mo', v: '∅', sp: 0 },
    Rightarrow: { t: 'mo', v: '⇒', sp: 0.26 },
    Leftrightarrow: { t: 'mo', v: '⇔', sp: 0.26 },
    to: { t: 'mo', v: '→', sp: 0.24 },
    dots: { t: 'mo', v: '…', sp: 0.12 },
    ldots: { t: 'mo', v: '…', sp: 0.12 },
    square: { t: 'mo', v: '□', sp: 0.08 },
    box: { t: 'mo', v: '□', sp: 0.08 },
    deg: { t: 'mo', v: '°', sp: 0 },
    circ: { t: 'mo', v: '°', sp: 0 },
    alpha: { t: 'mi', v: 'α' },
    beta: { t: 'mi', v: 'β' },
    gamma: { t: 'mi', v: 'γ' },
    delta: { t: 'mi', v: 'δ' },
    Delta: { t: 'mi', v: 'Δ', upright: true },
    varepsilon: { t: 'mi', v: 'ε' },
    epsilon: { t: 'mi', v: 'ε' },
    omega: { t: 'mi', v: 'ω' },
    pi: { t: 'mi', v: 'π' },
    sigma: { t: 'mi', v: 'σ' },
    max: { t: 'mi', v: 'max', upright: true },
    min: { t: 'mi', v: 'min', upright: true },
    quad: { t: 'space', w: '0.85em' },
    qquad: { t: 'space', w: '1.5em' }
  };

  // Normalize convenient Unicode superscripts/subscripts into TeX notation
  function normalizeUnicode(src) {
    const supMap = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+', 'ⁿ': 'n', 'ᵐ': 'm', 'ᵏ': 'k' };
    const subMap = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n', 'ᵢ': 'i', 'ₖ': 'k' };
    let s = String(src)
      .replace(/−/g, '-')
      .replace(/·/g, ' \\cdot ')
      .replace(/×/g, ' \\times ')
      .replace(/÷/g, ' \\div ')
      .replace(/≠/g, ' \\neq ')
      .replace(/≤/g, ' \\le ')
      .replace(/≥/g, ' \\ge ')
      .replace(/≈/g, ' \\approx ')
      .replace(/±/g, ' \\pm ')
      .replace(/∞/g, ' \\infty ')
      .replace(/∈/g, ' \\in ')
      .replace(/∉/g, ' \\notin ')
      .replace(/∪/g, ' \\cup ')
      .replace(/∅/g, ' \\emptyset ')
      .replace(/⇒/g, ' \\Rightarrow ')
      .replace(/⇔/g, ' \\Leftrightarrow ')
      .replace(/□/g, ' \\square ');

    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵐᵏ]+/g, (m) => '^{' + [...m].map((c) => supMap[c] || c).join('') + '}');
    s = s.replace(/[₀₁₂₃₄₅₆₇₈₉ₙᵢₖ]+/g, (m) => '_{' + [...m].map((c) => subMap[c] || c).join('') + '}');
    return s;
  }

  function tokenize(src) {
    const tokens = [];
    let i = 0;
    const n = src.length;
    while (i < n) {
      const ch = src[i];
      if (/\s/.test(ch)) {
        i++;
        continue;
      }
      if (ch === '\\') {
        if (src[i + 1] === '\\') {
          tokens.push({ type: 'nl', value: '\\\\' });
          i += 2;
          continue;
        }
        if (src[i + 1] === ',' || src[i + 1] === ';') {
          tokens.push({ type: 'space', value: src[i + 1] === ',' ? '0.18em' : '0.32em' });
          i += 2;
          continue;
        }
        if (src[i + 1] === '{' || src[i + 1] === '}' || src[i + 1] === '%' || src[i + 1] === '|') {
          tokens.push({ type: 'op', value: src[i + 1] });
          i += 2;
          continue;
        }
        let j = i + 1;
        while (j < n && /[A-Za-z]/.test(src[j])) j++;
        const cmd = src.slice(i + 1, j);
        tokens.push({ type: 'cmd', value: cmd });
        i = j;
        continue;
      }
      if ('{}^_[]()|'.includes(ch)) {
        tokens.push({ type: 'punc', value: ch });
        i++;
        continue;
      }
      // Number (supporting Kazakh decimal comma like 0,5 or 7,25)
      if (/\d/.test(ch)) {
        let j = i;
        while (j < n && /\d/.test(src[j])) j++;
        if (src[j] === ',' && /\d/.test(src[j + 1] || '')) {
          j++;
          while (j < n && /\d/.test(src[j])) j++;
        } else if (src[j] === '.' && /\d/.test(src[j + 1] || '')) {
          j++;
          while (j < n && /\d/.test(src[j])) j++;
        }
        tokens.push({ type: 'num', value: src.slice(i, j).replace('.', ',') });
        i = j;
        continue;
      }
      if (/[A-Za-z]/.test(ch)) {
        tokens.push({ type: 'var', value: ch });
        i++;
        continue;
      }
      // Cyrillic letters inside math (units/words if any)
      if (/[А-Яа-яӘәҒғҚқҢңӨөҰұҮүҺһІі]/.test(ch)) {
        let j = i;
        while (j < n && /[А-Яа-яӘәҒғҚқҢңӨөҰұҮүҺһІі]/.test(src[j])) j++;
        tokens.push({ type: 'text', value: src.slice(i, j) });
        i = j;
        continue;
      }
      tokens.push({ type: 'op', value: ch });
      i++;
    }
    return tokens;
  }

  function opTag(ch, lspace, rspace, stretchy) {
    const attrs = [];
    if (lspace !== undefined) attrs.push(`lspace="${lspace}em"`);
    if (rspace !== undefined) attrs.push(`rspace="${rspace}em"`);
    if (stretchy !== undefined) attrs.push(`stretchy="${stretchy ? 'true' : 'false'}"`);
    return `<mo${attrs.length ? ' ' + attrs.join(' ') : ''}>${esc(ch)}</mo>`;
  }

  function parseTokens(tokens) {
    let pos = 0;

    function peek() {
      return tokens[pos];
    }

    function next() {
      return tokens[pos++];
    }

    function parseGroupOrAtom() {
      const t = peek();
      if (!t) return '<mrow></mrow>';
      if (t.type === 'punc' && t.value === '{') {
        next();
        const inner = parseSequence('}');
        if (peek() && peek().value === '}') next();
        return `<mrow>${inner}</mrow>`;
      }
      return parseAtom(true);
    }

    function parseRawTextBrace() {
      // Used inside \text{...}
      if (!peek() || peek().value !== '{') return '';
      next();
      let depth = 1;
      const parts = [];
      while (pos < tokens.length && depth > 0) {
        const tk = next();
        if (tk.type === 'punc' && tk.value === '{') depth++;
        else if (tk.type === 'punc' && tk.value === '}') depth--;
        else parts.push(tk.value);
      }
      return parts.join(' ');
    }

    function parseAtom(isFirst) {
      const t = next();
      if (!t) return '';

      if (t.type === 'space') {
        return `<mspace width="${t.value}"/>`;
      }
      if (t.type === 'num') {
        return `<mn>${esc(t.value)}</mn>`;
      }
      if (t.type === 'var') {
        return `<mi>${esc(t.value)}</mi>`;
      }
      if (t.type === 'text') {
        return `<mtext>${esc(t.value)}</mtext>`;
      }
      if (t.type === 'punc') {
        if (t.value === '{') {
          const inner = parseSequence('}');
          if (peek() && peek().value === '}') next();
          return `<mrow>${inner}</mrow>`;
        }
        if (t.value === '(' || t.value === '[' || t.value === ')' || t.value === ']' || t.value === '|') {
          return opTag(t.value, 0, 0, false);
        }
        return opTag(t.value, 0, 0, false);
      }
      if (t.type === 'op') {
        const v = t.value;
        if (v === '-') return opTag('−', isFirst ? 0 : 0.19, isFirst ? 0 : 0.19, false);
        if (v === '+') return opTag('+', isFirst ? 0 : 0.19, isFirst ? 0 : 0.19, false);
        if (v === '*') return opTag('·', 0.16, 0.16, false);
        if (v === '=' || v === '<' || v === '>') return opTag(v, 0.25, 0.25, false);
        if (v === ':') return opTag(':', 0.2, 0.2, false);
        if (v === ';') return opTag(';', 0, 0.22, false);
        if (v === ',') return opTag(',', 0, 0.18, false);
        if (v === '%') return `<mo lspace="0.08em" rspace="0em">%</mo>`;
        if (v === '!' || v === '?') return opTag(v, 0.05, 0.05, false);
        return opTag(v, 0.12, 0.12, false);
      }
      if (t.type === 'cmd') {
        const c = t.value;
        if (c === 'frac' || c === 'dfrac') {
          const num = parseGroupOrAtom();
          const den = parseGroupOrAtom();
          return `<mfrac>${num}${den}</mfrac>`;
        }
        if (c === 'sqrt') {
          let index = null;
          if (peek() && peek().type === 'punc' && peek().value === '[') {
            next();
            index = `<mrow>${parseSequence(']')}</mrow>`;
            if (peek() && peek().value === ']') next();
          }
          const body = parseGroupOrAtom();
          return index ? `<mroot>${body}${index}</mroot>` : `<msqrt>${body}</msqrt>`;
        }
        if (c === 'bar' || c === 'overline') {
          const body = parseGroupOrAtom();
          return `<mover accent="true">${body}<mo stretchy="true">¯</mo></mover>`;
        }
        if (c === 'cancel') {
          const body = parseGroupOrAtom();
          return `<mrow class="math-cancel">${body}</mrow>`;
        }
        if (c === 'hl') {
          const body = parseGroupOrAtom();
          return `<mrow class="math-hl">${body}</mrow>`;
        }
        if (c === 'text' || c === 'mathrm') {
          const txt = parseRawTextBrace();
          return `<mtext>${esc(txt)}</mtext>`;
        }
        if (c === 'mathbb') {
          const txt = parseRawTextBrace().trim();
          const map = { N: 'ℕ', Z: 'ℤ', Q: 'ℚ', R: 'ℝ', C: 'ℂ' };
          return `<mi mathvariant="double-struck">${esc(map[txt] || txt)}</mi>`;
        }
        if (c === 'underbrace') {
          const body = parseGroupOrAtom();
          if (peek() && peek().type === 'punc' && peek().value === '_') {
            next();
            const under = parseGroupOrAtom();
            return `<munder>${body}${under}</munder>`;
          }
          return body;
        }
        if (c === 'left') {
          const delimTok = next();
          const leftCh = delimTok ? (delimTok.value === '.' ? '' : delimTok.value) : '(';
          const inner = parseSequence('RIGHT');
          let rightCh = ')';
          if (peek() && peek().type === 'cmd' && peek().value === 'right') {
            next();
            const rTok = next();
            rightCh = rTok ? (rTok.value === '.' ? '' : rTok.value) : ')';
          }
          const lml = leftCh ? `<mo stretchy="true" lspace="0em" rspace="0em">${esc(leftCh)}</mo>` : '';
          const rml = rightCh ? `<mo stretchy="true" lspace="0em" rspace="0em">${esc(rightCh)}</mo>` : '';
          return `<mrow>${lml}<mrow>${inner}</mrow>${rml}</mrow>`;
        }
        if (c === 'sum') {
          let sub = null;
          let sup = null;
          while (peek() && peek().type === 'punc' && (peek().value === '_' || peek().value === '^')) {
            const kind = next().value;
            const g = parseGroupOrAtom();
            if (kind === '_') sub = g;
            else sup = g;
          }
          const sym = '<mo largeop="true" movablelimits="false">∑</mo>';
          if (sub && sup) return `<munderover>${sym}${sub}${sup}</munderover>`;
          if (sub) return `<munder>${sym}${sub}</munder>`;
          if (sup) return `<mover>${sym}${sup}</mover>`;
          return sym;
        }
        if (c === 'system') {
          if (peek() && peek().value === '{') {
            next();
            const rows = [];
            while (pos < tokens.length && !(peek().type === 'punc' && peek().value === '}')) {
              const rowML = parseSequence('SYS_ROW');
              rows.push(`<mtr><mtd columnalign="left"><mrow>${rowML}</mrow></mtd></mtr>`);
              if (peek() && peek().type === 'nl') next();
              else if (peek() && peek().type === 'op' && peek().value === ';') next();
            }
            if (peek() && peek().value === '}') next();
            return `<mrow><mo stretchy="true" lspace="0em" rspace="0.18em">{</mo><mtable columnalign="left" rowspacing="0.28em">${rows.join('')}</mtable></mrow>`;
          }
          return '';
        }
        if (SYMBOLS[c]) {
          const info = SYMBOLS[c];
          if (info.t === 'space') return `<mspace width="${info.w}"/>`;
          if (info.t === 'mi') {
            return info.upright ? `<mi mathvariant="normal">${info.v}</mi>` : `<mi>${info.v}</mi>`;
          }
          return opTag(info.v, info.sp, info.sp, false);
        }
        return `<mi mathvariant="normal">${esc(c)}</mi>`;
      }
      return '';
    }

    function parseSequence(stop) {
      const items = [];
      let prevWasOp = true;
      while (pos < tokens.length) {
        const t = peek();
        if (stop === '}' && t.type === 'punc' && t.value === '}') break;
        if (stop === ']' && t.type === 'punc' && t.value === ']') break;
        if (stop === 'RIGHT' && t.type === 'cmd' && t.value === 'right') break;
        if (stop === 'SYS_ROW' && ((t.type === 'punc' && t.value === '}') || t.type === 'nl' || (t.type === 'op' && t.value === ';'))) break;
        if (t.type === 'nl') {
          next();
          continue;
        }
        if (t.type === 'punc' && (t.value === '^' || t.value === '_')) {
          next();
          const arg = parseGroupOrAtom();
          const base = items.pop() || '<mrow></mrow>';
          if (t.value === '^') {
            if (base.startsWith('<msub>') && base.endsWith('</msub>')) {
              items.push('<msubsup>' + base.slice(6, -7) + arg + '</msubsup>');
            } else {
              items.push(`<msup>${base}${arg}</msup>`);
            }
          } else {
            items.push(`<msub>${base}${arg}</msub>`);
          }
          prevWasOp = false;
          continue;
        }

        const isOpNow =
          t.type === 'op' ||
          (t.type === 'punc' && (t.value === '(' || t.value === '[' || (t.value === '|' && prevWasOp))) ||
          (t.type === 'cmd' && SYMBOLS[t.value] && SYMBOLS[t.value].t === 'mo');
        const ml = parseAtom(prevWasOp);

        // Attach immediate scripts right after atom
        let node = ml;
        let sub = null;
        let sup = null;
        while (peek() && peek().type === 'punc' && (peek().value === '^' || peek().value === '_')) {
          const kind = next().value;
          const arg = parseGroupOrAtom();
          if (kind === '_') sub = arg;
          else sup = arg;
        }
        if (sub && sup) node = `<msubsup>${node}${sub}${sup}</msubsup>`;
        else if (sup) node = `<msup>${node}${sup}</msup>`;
        else if (sub) node = `<msub>${node}${sub}</msub>`;

        items.push(node);
        prevWasOp = isOpNow;
      }
      return items.join('');
    }

    return parseSequence('');
  }

  function expr(tex, display) {
    const clean = normalizeUnicode(tex).trim();
    if (!clean) return '';
    const tokens = tokenize(clean);
    const body = parseTokens(tokens);
    const hasFrac = body.includes('<mfrac>') || body.includes('<mtable');
    const mathEl = `<math xmlns="${NS}" display="${display ? 'block' : 'inline'}" displaystyle="true"><mrow>${body}</mrow></math>`;
    if (display) {
      return `<div class="math-display${hasFrac ? ' has-frac' : ''}">${mathEl}</div>`;
    }
    return `<span class="math-inline${hasFrac ? ' has-frac' : ''}">${mathEl}</span>`;
  }

  // Render prose containing $...$ (inline) and $$...$$ (display), plus **bold** or <b>...</b>
  function render(text) {
    if (text === null || text === undefined) return '';
    const str = String(text);
    const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
    let out = '';
    let last = 0;
    let match;
    while ((match = regex.exec(str)) !== null) {
      out += formatProse(str.slice(last, match.index));
      if (match[1] !== undefined) {
        out += expr(match[1], true);
      } else {
        out += expr(match[2], false);
      }
      last = match.index + match[0].length;
    }
    out += formatProse(str.slice(last));
    return out;
  }

  function formatProse(chunk) {
    if (!chunk) return '';
    // Allow <b>, </b>, <code>, </code>, <br> safely while escaping everything else
    return chunk
      .split(/(<\/?(?:b|strong|code|br)\s*\/?>)/gi)
      .map((part) => {
        if (/^<\/?(?:b|strong|code|br)\s*\/?>$/i.test(part)) return part;
        return esc(part).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
      })
      .join('');
  }

  // Convert keyboard-typed user input (like "2x^2 - 3/4" or "7,2*10^-4") into live MathML preview
  function previewInput(raw) {
    let s = String(raw || '').trim();
    if (!s || s.length > 80) return '';
    // Convert simple a/b or (a+b)/(c-d) to \frac{...}{...}
    s = s.replace(/\*/g, ' \\cdot ');
    // Convert exponent like x^-3 or 10^-4 or x^2 -> x^{-3}, x^{2}
    s = s.replace(/\^(-?\d+|[a-zA-Z])/g, '^{$1}');
    // Convert simple fractions
    s = s.replace(/\(([^()]+)\)\s*\/\s*\(([^()]+)\)/g, '\\frac{$1}{$2}');
    s = s.replace(/([+-]?\d+(?:[.,]\d+)?[a-zA-Z]*(?:\^\{[^}]+\})?)\s*\/\s*\(([^()]+)\)/g, '\\frac{$1}{$2}');
    s = s.replace(/\(([^()]+)\)\s*\/\s*([+-]?\d+(?:[.,]\d+)?[a-zA-Z]*(?:\^\{[^}]+\})?)/g, '\\frac{$1}{$2}');
    s = s.replace(/([+-]?\d+(?:[.,]\d+)?[a-zA-Z]*(?:\^\{[^}]+\})?)\s*\/\s*(\d+(?:[.,]\d+)?[a-zA-Z]*(?:\^\{[^}]+\})?)/g, '\\frac{$1}{$2}');
    try {
      return expr(s, false);
    } catch (e) {
      return '';
    }
  }

  global.MathML = {
    expr,
    render,
    previewInput,
    esc
  };
})(window);
