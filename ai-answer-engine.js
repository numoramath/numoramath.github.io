(() => {
  const format = value => {
    if (!Number.isFinite(value)) return 'undefined';
    const rounded = Math.abs(value) < 1e-12 ? 0 : Number(value.toPrecision(12));
    return String(Number(rounded.toFixed(10)));
  };
  const numbered = steps => steps.map((step, index) => `${index + 1}. ${step}`).join('\n');
  const gcd = (a, b) => {
    let x = Math.abs(Math.round(a));
    let y = Math.abs(Math.round(b));
    while (y) [x, y] = [y, x % y];
    return x || 1;
  };
  const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
  const simplifyFrac = (n, d) => {
    if (!d) return null;
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    return { n: n / g, d: d / g };
  };
  const formatFrac = ({ n, d }) => (d === 1 ? String(n) : `${n}/${d}`);

  let lastContext = { question: '', topic: '', answer: '' };

  function normalizeMathText(question) {
    return String(question || '')
      .replace(/(\d),(?=\d{3}\b)/g, '$1')
      .replace(/\$(\d)/g, '$1')
      .replace(/(\d)\s*[xX]\s*(?=\d)/g, '$1 * ')
      .replace(/[×⋅·]/g, '*')
      .replace(/[÷]/g, '/')
      .replace(/[−–—]/g, '-')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/√\s*\(([^)]+)\)/g, 'sqrt($1)')
      .replace(/√\s*(\d+(?:\.\d+)?)/g, 'sqrt($1)')
      .replace(/π/g, 'pi')
      .replace(/\bsquare root of\s+(-?\d+(?:\.\d+)?|\([^)]+\))/gi, 'sqrt($1)')
      .replace(/\bcube root of\s+(-?\d+(?:\.\d+)?|\([^)]+\))/gi, 'cbrt($1)')
      .replace(/\b(?:the\s+)?square of\s+(-?\d+(?:\.\d+)?|\([^)]+\))/gi, '($1)^2')
      .replace(/\b(?:the\s+)?cube of\s+(-?\d+(?:\.\d+)?|\([^)]+\))/gi, '($1)^3')
      .replace(/\bhalf of\s+(-?\d+(?:\.\d+)?|\([^)]+\))/gi, '($1 / 2)')
      .replace(/\b(?:double|twice)\s+(?:of\s+)?(-?\d+(?:\.\d+)?|\([^)]+\))/gi, '(2 * $1)')
      .replace(/\btriple\s+(?:of\s+)?(-?\d+(?:\.\d+)?|\([^)]+\))/gi, '(3 * $1)')
      .replace(/\b(\d+(?:\.\d+)?)\s+squared\b/gi, '$1^2')
      .replace(/\b(\d+(?:\.\d+)?)\s+cubed\b/gi, '$1^3')
      .replace(/\bto the power of\b/gi, '^')
      .replace(/\braised to(?: the)?\b/gi, '^')
      .replace(/\bdivided by\b/gi, '/')
      .replace(/\b(?:multiplied by|times)\b/gi, '*')
      .replace(/\bplus\b/gi, '+')
      .replace(/\bminus\b/gi, '-')
      .replace(/\bmod(?:ulo)?\b/gi, '%')
      .replace(/\bpercent of\b/gi, '% of')
      .replace(/(\d+\s*\/\s*\d+)\s+of\s+(\d+)/gi, '$1 * $2');
  }

  // Exact BigInt evaluator for huge integer expressions (15+ digits or large powers)
  function evaluateBigIntExpression(raw) {
    if (typeof BigInt !== 'function') return null;
    const s = raw.replace(/\[/g, '(').replace(/\]/g, ')').trim();
    if (!s || /[.a-zA-Z!]/.test(s)) return null;
    if (!/\d{15,}|\^/.test(s)) return null;

    const tokens = [];
    let i = 0, expectsValue = true;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/[0-9]/.test(ch)) {
        const start = i;
        while (/[0-9]/.test(s[i] || '')) i++;
        if (!expectsValue) tokens.push({ type: 'op', value: '*' });
        tokens.push({ type: 'num', value: BigInt(s.slice(start, i)) });
        expectsValue = false;
        continue;
      }
      if (ch === '(') { if (!expectsValue) tokens.push({ type: 'op', value: '*' }); tokens.push({ type: 'left' }); expectsValue = true; i++; continue; }
      if (ch === ')') { tokens.push({ type: 'right' }); expectsValue = false; i++; continue; }
      if (ch === '-' && expectsValue) { tokens.push({ type: 'op', value: 'u-' }); i++; continue; }
      if (ch === '+' && expectsValue) { i++; continue; }
      if ('+-*/^%'.includes(ch) && !expectsValue) { tokens.push({ type: 'op', value: ch }); expectsValue = true; i++; continue; }
      return null;
    }
    if (!tokens.length || expectsValue) return null;

    const prec = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2, 'u-': 3, '^': 4 };
    const rightAssoc = new Set(['^', 'u-']);
    const output = [], ops = [];
    for (const tok of tokens) {
      if (tok.type === 'num') output.push(tok);
      else if (tok.type === 'left') ops.push(tok);
      else if (tok.type === 'right') {
        while (ops.length && ops.at(-1).type !== 'left') output.push(ops.pop());
        if (!ops.length) return null;
        ops.pop();
      } else {
        while (ops.length && ops.at(-1).type === 'op' && (rightAssoc.has(tok.value) ? prec[ops.at(-1).value] > prec[tok.value] : prec[ops.at(-1).value] >= prec[tok.value])) {
          output.push(ops.pop());
        }
        ops.push(tok);
      }
    }
    while (ops.length) { const t = ops.pop(); if (t.type === 'left') return null; output.push(t); }

    const stack = [], steps = [];
    for (const tok of output) {
      if (tok.type === 'num') { stack.push(tok.value); continue; }
      if (tok.value === 'u-') { const a = stack.pop(); if (a === undefined) return null; stack.push(-a); continue; }
      const b = stack.pop(), a = stack.pop();
      if (a === undefined || b === undefined) return null;
      if ((tok.value === '/' || tok.value === '%') && b === 0n) return null;
      let res;
      if (tok.value === '+') res = a + b;
      else if (tok.value === '-') res = a - b;
      else if (tok.value === '*') res = a * b;
      else if (tok.value === '/') {
        if (a % b !== 0n) return null; // let float evaluator handle non-exact division
        res = a / b;
      } else if (tok.value === '%') res = a % b;
      else if (tok.value === '^') {
        if (b < 0n || b > 5000n) return null;
        res = a ** b;
      }
      const sym = tok.value === '*' ? '×' : tok.value === '/' ? '÷' : tok.value;
      steps.push(`${a.toString()} ${sym} ${b.toString()} = ${res.toString()}`);
      stack.push(res);
    }
    return stack.length === 1 ? { result: Number(stack[0]), resultText: stack[0].toString(), steps } : null;
  }

  // Full expression evaluator with functions, exponents, factorials, implicit multiplication
  function evaluateExpression(raw) {
    const big = evaluateBigIntExpression(raw);
    if (big) return big;
    const source = raw.replace(/\[/g, '(').replace(/\]/g, ')').trim();
    const tokens = [];
    let i = 0;
    let expectsValue = true;
    const funcs = new Set(['sqrt', 'cbrt', 'abs', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'log', 'ln', 'exp', 'floor', 'ceil', 'round']);

    while (i < source.length) {
      const ch = source[i];
      if (/\s/.test(ch)) { i++; continue; }

      // Number
      if (/[0-9.]/.test(ch)) {
        const start = i;
        while (/[0-9.]/.test(source[i] || '')) i++;
        const val = Number(source.slice(start, i));
        if (!Number.isFinite(val)) return null;
        if (!expectsValue) tokens.push({ type: 'op', value: '*' });
        tokens.push({ type: 'num', value: val });
        expectsValue = false;
        continue;
      }

      // Identifier (function or constant)
      if (/[a-zA-Z]/.test(ch)) {
        const start = i;
        while (/[a-zA-Z]/.test(source[i] || '')) i++;
        const name = source.slice(start, i).toLowerCase();
        if (name === 'pi' || name === 'e') {
          if (!expectsValue) tokens.push({ type: 'op', value: '*' });
          tokens.push({ type: 'num', value: name === 'pi' ? Math.PI : Math.E, label: name });
          expectsValue = false;
          continue;
        }
        if (funcs.has(name)) {
          if (!expectsValue) tokens.push({ type: 'op', value: '*' });
          tokens.push({ type: 'func', value: name });
          expectsValue = true;
          continue;
        }
        return null;
      }

      if (ch === '(') {
        if (!expectsValue) tokens.push({ type: 'op', value: '*' });
        tokens.push({ type: 'left' });
        expectsValue = true;
        i++;
        continue;
      }
      if (ch === ')') {
        tokens.push({ type: 'right' });
        expectsValue = false;
        i++;
        continue;
      }
      if (ch === '!' && !expectsValue) {
        tokens.push({ type: 'fact' });
        expectsValue = false;
        i++;
        continue;
      }
      if (ch === '-' && expectsValue) {
        tokens.push({ type: 'unary', value: '-' });
        i++;
        continue;
      }
      if (ch === '+' && expectsValue) {
        i++;
        continue;
      }
      if ('+-*/^%'.includes(ch) && !expectsValue) {
        tokens.push({ type: 'op', value: ch });
        expectsValue = true;
        i++;
        continue;
      }
      return null;
    }

    if (!tokens.length || expectsValue) return null;

    const prec = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2, 'u-': 3, '^': 4 };
    const rightAssoc = new Set(['^', 'u-']);
    const output = [];
    const ops = [];

    for (const tok of tokens) {
      if (tok.type === 'num') output.push(tok);
      else if (tok.type === 'fact') output.push(tok);
      else if (tok.type === 'func') ops.push(tok);
      else if (tok.type === 'left') ops.push(tok);
      else if (tok.type === 'right') {
        while (ops.length && ops.at(-1).type !== 'left') output.push(ops.pop());
        if (!ops.length) return null;
        ops.pop();
        if (ops.length && ops.at(-1).type === 'func') output.push(ops.pop());
      } else if (tok.type === 'unary') {
        ops.push({ type: 'op', value: 'u-' });
      } else if (tok.type === 'op') {
        while (
          ops.length &&
          (ops.at(-1).type === 'func' ||
            (ops.at(-1).type === 'op' &&
              (rightAssoc.has(tok.value)
                ? prec[ops.at(-1).value] > prec[tok.value]
                : prec[ops.at(-1).value] >= prec[tok.value])))
        ) {
          output.push(ops.pop());
        }
        ops.push(tok);
      }
    }
    while (ops.length) {
      const top = ops.pop();
      if (top.type === 'left') return null;
      output.push(top);
    }

    const stack = [];
    const steps = [];
    for (const tok of output) {
      if (tok.type === 'num') {
        stack.push(tok.value);
      } else if (tok.type === 'fact') {
        const a = stack.pop();
        if (a === undefined || a < 0 || !Number.isInteger(a) || a > 170) return null;
        let res = 1;
        for (let k = 2; k <= a; k++) res *= k;
        steps.push(`${a}! = ${format(res)}`);
        stack.push(res);
      } else if (tok.type === 'func') {
        const a = stack.pop();
        if (a === undefined) return null;
        let res;
        if (tok.value === 'sqrt') { if (a < 0) return null; res = Math.sqrt(a); }
        else if (tok.value === 'cbrt') res = Math.cbrt(a);
        else if (tok.value === 'abs') res = Math.abs(a);
        else if (tok.value === 'sin') res = Math.sin(a * Math.PI / 180);
        else if (tok.value === 'cos') res = Math.cos(a * Math.PI / 180);
        else if (tok.value === 'tan') res = Math.tan(a * Math.PI / 180);
        else if (tok.value === 'asin') res = Math.asin(a) * 180 / Math.PI;
        else if (tok.value === 'acos') res = Math.acos(a) * 180 / Math.PI;
        else if (tok.value === 'atan') res = Math.atan(a) * 180 / Math.PI;
        else if (tok.value === 'log') { if (a <= 0) return null; res = Math.log10(a); }
        else if (tok.value === 'ln') { if (a <= 0) return null; res = Math.log(a); }
        else if (tok.value === 'exp') res = Math.exp(a);
        else if (tok.value === 'floor') res = Math.floor(a);
        else if (tok.value === 'ceil') res = Math.ceil(a);
        else if (tok.value === 'round') res = Math.round(a);
        if (!Number.isFinite(res)) return null;
        steps.push(`${tok.value}(${format(a)}) = ${format(res)}`);
        stack.push(res);
      } else if (tok.type === 'op' && tok.value === 'u-') {
        const a = stack.pop();
        if (a === undefined) return null;
        stack.push(-a);
      } else if (tok.type === 'op') {
        const b = stack.pop();
        const a = stack.pop();
        if (a === undefined || b === undefined) return null;
        if ((tok.value === '/' || tok.value === '%') && b === 0) return null;
        let res;
        if (tok.value === '+') res = a + b;
        else if (tok.value === '-') res = a - b;
        else if (tok.value === '*') res = a * b;
        else if (tok.value === '/') res = a / b;
        else if (tok.value === '%') res = a % b;
        else if (tok.value === '^') res = Math.pow(a, b);
        if (!Number.isFinite(res)) return null;
        const sym = tok.value === '*' ? '×' : tok.value === '/' ? '÷' : tok.value;
        steps.push(`${format(a)} ${sym} ${format(b)} = ${format(res)}`);
        stack.push(res);
      }
    }
    return stack.length === 1 ? { result: stack[0], steps } : null;
  }

  // Parse a linear side in variable `v` into { coeff, constant }
  function parseLinearSide(expr, v) {
    let s = expr.replace(/\s+/g, '').replace(/[−–]/g, '-');
    // Insert * for implicit multiplication: 2x -> 2*x, 2( -> 2*(, )x -> )*x, )( -> )*(, x( -> x*(
    s = s
      .replace(new RegExp(`(\\d)(${v})`, 'gi'), '$1*$2')
      .replace(new RegExp(`(${v})(\\d)`, 'gi'), '$1*$2')
      .replace(/(\d)\(/g, '$1*(')
      .replace(/\)\(/g, ')*(')
      .replace(new RegExp(`(${v})\\(`, 'gi'), '$1*(')
      .replace(new RegExp(`\\)(${v})`, 'gi'), ')*$1');

    let pos = 0;
    function parseExpr() {
      let left = parseTerm();
      if (!left) return null;
      while (pos < s.length && (s[pos] === '+' || s[pos] === '-')) {
        const op = s[pos++];
        const right = parseTerm();
        if (!right) return null;
        left = op === '+'
          ? { a: left.a + right.a, b: left.b + right.b }
          : { a: left.a - right.a, b: left.b - right.b };
      }
      return left;
    }
    function parseTerm() {
      let left = parseFactor();
      if (!left) return null;
      while (pos < s.length && (s[pos] === '*' || s[pos] === '/')) {
        const op = s[pos++];
        const right = parseFactor();
        if (!right) return null;
        if (op === '*') {
          if (left.a !== 0 && right.a !== 0) return null; // non-linear
          left = { a: left.a * right.b + right.a * left.b, b: left.b * right.b };
        } else {
          if (right.a !== 0 || right.b === 0) return null;
          left = { a: left.a / right.b, b: left.b / right.b };
        }
      }
      return left;
    }
    function parseFactor() {
      if (s[pos] === '+') { pos++; return parseFactor(); }
      if (s[pos] === '-') {
        pos++;
        const inner = parseFactor();
        return inner ? { a: -inner.a, b: -inner.b } : null;
      }
      if (s[pos] === '(') {
        pos++;
        const inner = parseExpr();
        if (!inner || s[pos] !== ')') return null;
        pos++;
        return inner;
      }
      if (s[pos]?.toLowerCase() === v.toLowerCase()) {
        pos++;
        return { a: 1, b: 0 };
      }
      const m = s.slice(pos).match(/^\d+(?:\.\d+)?/);
      if (m) {
        pos += m[0].length;
        return { a: 0, b: Number(m[0]) };
      }
      return null;
    }
    const res = parseExpr();
    return res && pos === s.length ? res : null;
  }

  function solveFractions(q, norm) {
    // Mixed numbers or fraction arithmetic: a b/c op d e/f OR a/b op c/d
    const fracOp = norm.match(/(-?\d+\s+\d+\/\d+|-?\d+\/\d+|-?\d+)\s*([+\-*/])\s*(-?\d+\s+\d+\/\d+|-?\d+\/\d+|-?\d+)/);
    const hasFractionSlash = /\d+\s*\/\s*\d+/.test(norm);
    // Only two numbers fit this solver. If more math touches the match (1/2 + 1/3 + 1/4,
    // or x/2 + 1/2 = 3), leave it to the full evaluator or the algebra solver.
    const partOfMore = fracOp && (
      /[+\-*/^(]\s*$|[\d.)]$/.test(norm.slice(0, fracOp.index)) ||
      /^\s*[+\-*/^](?=\s*[\d(a-z])|^\.\d|^\s*[()]|^\s*[a-z](?![a-z])/i.test(norm.slice(fracOp.index + fracOp[0].length)));
    if (fracOp && !partOfMore && hasFractionSlash && (fracOp[1].includes('/') || fracOp[3].includes('/'))) {
      const toFrac = txt => {
        const mixed = txt.trim().match(/^(-?\d+)\s+(\d+)\/(\d+)$/);
        if (mixed) {
          const whole = Number(mixed[1]), num = Number(mixed[2]), den = Number(mixed[3]);
          if (!den) return null;
          const sign = whole < 0 ? -1 : 1;
          return { n: sign * (Math.abs(whole) * den + num), d: den };
        }
        const simple = txt.trim().match(/^(-?\d+)\/(\d+)$/);
        if (simple) {
          const n = Number(simple[1]), d = Number(simple[2]);
          return d ? { n, d } : null;
        }
        const whole = Number(txt.trim());
        return Number.isInteger(whole) ? { n: whole, d: 1 } : null;
      };
      const f1 = toFrac(fracOp[1]), f2 = toFrac(fracOp[3]);
      const op = fracOp[2];
      if (f1 && f2) {
        if (op === '/' && f2.n === 0) return 'You cannot divide by zero.';
        let rn, rd, steps;
        if (op === '+' || op === '-') {
          const cd = lcm(f1.d, f2.d);
          const n1 = f1.n * (cd / f1.d), n2 = f2.n * (cd / f2.d);
          rn = op === '+' ? n1 + n2 : n1 - n2;
          rd = cd;
          steps = [
            `Convert to improper fractions with a common denominator (${cd}): ${n1}/${cd} ${op} ${n2}/${cd}.`,
            `Combine the numerators: (${n1} ${op} ${n2})/${cd} = ${rn}/${rd}.`
          ];
        } else if (op === '*') {
          rn = f1.n * f2.n;
          rd = f1.d * f2.d;
          steps = [
            `Multiply numerators and denominators: (${f1.n} × ${f2.n}) / (${f1.d} × ${f2.d}) = ${rn}/${rd}.`
          ];
        } else {
          rn = f1.n * f2.d;
          rd = f1.d * f2.n;
          steps = [
            `Keep the first fraction, change ÷ to ×, and flip the second fraction: ${f1.n}/${f1.d} × ${f2.d}/${f2.n}.`,
            `Multiply across: ${rn}/${rd}.`
          ];
        }
        const simp = simplifyFrac(rn, rd);
        const ans = formatFrac(simp);
        steps.push(`Simplify ${rn}/${rd} to **${ans}**${simp.d !== 1 ? ` (or ${format(simp.n / simp.d)})` : ''}.`);
        return `Let’s solve this fraction problem step by step:\n\n${numbered(steps)}\n\nAnswer: **${ans}**.`;
      }
    }

    // Simplify / reduce fraction
    const simpMatch = q.match(/(?:simplify|reduce)\s+(?:the\s+fraction\s+)?(-?\d+)\s*\/\s*(\d+)/i);
    if (simpMatch) {
      const n = Number(simpMatch[1]), d = Number(simpMatch[2]);
      if (!d) return 'A fraction cannot have 0 in the denominator.';
      const g = gcd(n, d);
      const s = simplifyFrac(n, d);
      return `Let’s simplify ${n}/${d}:\n\n${numbered([
        `Find the greatest common factor (GCF) of ${Math.abs(n)} and ${d}, which is ${g}.`,
        `Divide both numerator and denominator by ${g}: ${n / g}/${d / g}.`
      ])}\n\nAnswer: **${formatFrac(s)}**.`;
    }

    // Compare two fractions
    const cmpMatch = q.match(/(?:compare|which\s+is\s+(?:bigger|larger|greater|smaller))\D*(-?\d+)\s*\/\s*(\d+)\D+(-?\d+)\s*\/\s*(\d+)/i);
    if (cmpMatch) {
      const n1 = Number(cmpMatch[1]), d1 = Number(cmpMatch[2]), n2 = Number(cmpMatch[3]), d2 = Number(cmpMatch[4]);
      if (!d1 || !d2) return 'A fraction cannot have 0 in the denominator.';
      const cd = lcm(d1, d2);
      const a1 = n1 * (cd / d1), a2 = n2 * (cd / d2);
      const rel = a1 > a2 ? 'is greater than' : a1 < a2 ? 'is less than' : 'is equal to';
      return `Let’s compare ${n1}/${d1} and ${n2}/${d2}:\n\n${numbered([
        `Find a common denominator: ${cd}.`,
        `Rewrite both fractions: ${n1}/${d1} = ${a1}/${cd} and ${n2}/${d2} = ${a2}/${cd}.`,
        `Compare numerators: ${a1} vs ${a2}.`
      ])}\n\nAnswer: **${n1}/${d1} ${rel} ${n2}/${d2}**.`;
    }

    // Convert fraction to decimal or percent
    const convFrac = q.match(/(-?\d+)\s*\/\s*(\d+)\s+(?:as\s+a|to|in)\s+(decimal|percent|percentage)/i);
    if (convFrac) {
      const n = Number(convFrac[1]), d = Number(convFrac[2]), target = convFrac[3].toLowerCase();
      if (!d) return 'A fraction cannot have 0 in the denominator.';
      const dec = n / d;
      if (target === 'decimal') {
        return `To convert ${n}/${d} to a decimal:\n\n${numbered([`Divide the numerator by the denominator: ${n} ÷ ${d} = ${format(dec)}.`])}\n\nAnswer: **${format(dec)}**.`;
      }
      return `To convert ${n}/${d} to a percent:\n\n${numbered([`Divide ${n} ÷ ${d} = ${format(dec)}.`, `Multiply by 100: ${format(dec)} × 100 = ${format(dec * 100)}%.`])}\n\nAnswer: **${format(dec * 100)}%**.`;
    }

    // Convert decimal to fraction
    const decToFrac = q.match(/(-?\d*\.\d+)\s+(?:as\s+a|to|in)\s+fraction/i);
    if (decToFrac) {
      const decStr = decToFrac[1];
      const places = decStr.split('.')[1].length;
      const denom = Math.pow(10, places);
      const num = Math.round(Number(decStr) * denom);
      const simp = simplifyFrac(num, denom);
      return `To convert ${decStr} to a fraction:\n\n${numbered([
        `Write ${decStr} over ${denom}: ${num}/${denom}.`,
        `Simplify by dividing by ${gcd(num, denom)}: **${formatFrac(simp)}**.`
      ])}\n\nAnswer: **${formatFrac(simp)}**.`;
    }

    return null;
  }

  function solvePercentages(q, norm) {
    // X% of Y
    const pctOf = norm.match(/(-?\d+(?:\.\d+)?)\s*%\s*of\s*(-?\d+(?:\.\d+)?)/i);
    if (pctOf) {
      const rate = Number(pctOf[1]), base = Number(pctOf[2]);
      const dec = rate / 100, res = dec * base;
      return `Let’s solve it step by step:\n\n${numbered([
        `Convert the percent to a decimal: ${rate}% = ${rate} ÷ 100 = ${format(dec)}.`,
        `Multiply by ${base}: ${format(dec)} × ${base} = ${format(res)}.`
      ])}\n\nAnswer: **${format(res)}**.`;
    }

    // "20 is 40% of what number?" or "40% of what number is 20?"
    const wholeA = norm.match(/(-?\d+(?:\.\d+)?)\s+is\s+(\d+(?:\.\d+)?)\s*%\s*of\s+(?:what|which)/i);
    const wholeB = norm.match(/(\d+(?:\.\d+)?)\s*%\s*of\s+(?:what|which)(?:\s+number)?\s+(?:is|equals)\s+(-?\d+(?:\.\d+)?)/i);
    if (wholeA || wholeB) {
      const part = Number(wholeA ? wholeA[1] : wholeB[2]), rate = Number(wholeA ? wholeA[2] : wholeB[1]);
      if (rate === 0) return '0% of any number is 0, so there is no single answer.';
      const whole = part / (rate / 100);
      return `Let’s find the whole number:\n\n${numbered([
        `Convert the percent to a decimal: ${rate}% = ${format(rate / 100)}.`,
        `Divide the part by it: ${part} ÷ ${format(rate / 100)} = ${format(whole)}.`
      ])}\n\nAnswer: **${format(whole)}**.`;
    }

    // "100 - 25%" or "80 + 10%"
    const plusPct = norm.match(/^\D*?(\d+(?:\.\d+)?)\s*([+-])\s*(\d+(?:\.\d+)?)\s*%[\s=?.]*$/);
    if (plusPct) {
      const base = Number(plusPct[1]), rate = Number(plusPct[3]), delta = base * rate / 100;
      const total = plusPct[2] === '-' ? base - delta : base + delta;
      return `Let’s solve it step by step:\n\n${numbered([
        `Find ${rate}% of ${base}: ${format(delta)}.`,
        `${plusPct[2] === '-' ? 'Subtract it from' : 'Add it to'} ${base}: ${base} ${plusPct[2] === '-' ? '−' : '+'} ${format(delta)} = ${format(total)}.`
      ])}\n\nAnswer: **${format(total)}**.`;
    }

    // "X is what percent of Y" or "what percent of Y is X"
    const whatPct1 = norm.match(/(-?\d+(?:\.\d+)?)\s+is\s+what\s*(?:%|percent)\s+of\s+(-?\d+(?:\.\d+)?)/i);
    const whatPct2 = norm.match(/what\s*(?:%|percent)\s+of\s+(-?\d+(?:\.\d+)?)\s+is\s+(-?\d+(?:\.\d+)?)/i);
    if (whatPct1 || whatPct2) {
      const part = Number(whatPct1 ? whatPct1[1] : whatPct2[2]);
      const whole = Number(whatPct1 ? whatPct1[2] : whatPct2[1]);
      if (whole === 0) return 'Cannot divide by 0 when finding a percentage.';
      const res = (part / whole) * 100;
      return `Let’s find the percentage:\n\n${numbered([
        `Divide the part by the whole: ${part} ÷ ${whole} = ${format(part / whole)}.`,
        `Multiply by 100 to convert to a percent: ${format(part / whole)} × 100 = ${format(res)}%.`
      ])}\n\nAnswer: **${format(res)}%**.`;
    }

    // Increase / decrease / discount / tip / tax
    const incDec = norm.match(/(increase|decrease|discount|tip|tax)\s+(?:of\s+)?(-?\d+(?:\.\d+)?)\s+(?:by|on)\s+(-?\d+(?:\.\d+)?)\s*%?/i)
      || norm.match(/(-?\d+(?:\.\d+)?)\s*%\s*(off|discount|tip|tax|increase|decrease)\s+(?:of|on)?\s*(-?\d+(?:\.\d+)?)/i);
    if (incDec) {
      let mode, base, rate;
      if (isNaN(Number(incDec[1]))) {
        mode = incDec[1].toLowerCase();
        base = Number(incDec[2]);
        rate = Number(incDec[3]);
      } else {
        rate = Number(incDec[1]);
        mode = incDec[2].toLowerCase();
        base = Number(incDec[3]);
      }
      const delta = (rate / 100) * base;
      const isSub = mode === 'decrease' || mode === 'discount' || mode === 'off';
      const total = isSub ? base - delta : base + delta;
      return `Let’s calculate this step by step:\n\n${numbered([
        `Find ${rate}% of ${base}: (${rate} ÷ 100) × ${base} = ${format(delta)}.`,
        `${isSub ? 'Subtract from' : 'Add to'} ${base}: ${base} ${isSub ? '−' : '+'} ${format(delta)} = ${format(total)}.`
      ])}\n\nAnswer: **${format(total)}** (${mode} amount: ${format(delta)}).`;
    }

    // Percent change from A to B
    const pctChange = norm.match(/percent(?:age)?\s+(?:change|increase|decrease)\s+from\s+(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)/i);
    if (pctChange) {
      const a = Number(pctChange[1]), b = Number(pctChange[2]);
      if (a === 0) return 'Percent change from 0 is undefined because you cannot divide by 0.';
      const diff = b - a;
      const pct = (diff / Math.abs(a)) * 100;
      const dir = diff >= 0 ? 'increase' : 'decrease';
      return `Let’s find the percent change from ${a} to ${b}:\n\n${numbered([
        `Find the difference: ${b} − ${a} = ${format(diff)}.`,
        `Divide by the original value (${a}): ${format(diff)} ÷ ${Math.abs(a)} = ${format(diff / Math.abs(a))}.`,
        `Multiply by 100: **${format(Math.abs(pct))}% ${dir}**.`
      ])}\n\nAnswer: **${format(pct)}%** (${format(Math.abs(pct))}% ${dir}).`;
    }
    return null;
  }

  function solveAlgebra(q, norm) {
    // System of 2 equations in x and y
    const sysMatch = norm.match(/([^,;]+=\s*[^,;]+)\s*(?:,|;|\band\b)\s*([^,;]+=\s*[^,;]+)/i);
    if (sysMatch && /[xy]/i.test(sysMatch[1]) && /[xy]/i.test(sysMatch[2]) && !/\^/.test(sysMatch[0])) {
      const parse2Var = eq => {
        const parts = eq.split('=');
        if (parts.length !== 2) return null;
        // Evaluate coefficients of x, y, constant by substituting test values
        const evalSide = (s, xVal, yVal) => {
          const sub = s
            .replace(/(\d)([xy])/gi, '$1*$2')
            .replace(/([xy])(\d)/gi, '$1*$2')
            .replace(/\bx\b/gi, `(${xVal})`)
            .replace(/\by\b/gi, `(${yVal})`);
          return evaluateExpression(sub)?.result ?? null;
        };
        const cL = evalSide(parts[0], 0, 0), cR = evalSide(parts[1], 0, 0);
        const xL = evalSide(parts[0], 1, 0), xR = evalSide(parts[1], 1, 0);
        const yL = evalSide(parts[0], 0, 1), yR = evalSide(parts[1], 0, 1);
        if ([cL, cR, xL, xR, yL, yR].some(v => v === null)) return null;
        const a = (xL - cL) - (xR - cR);
        const b = (yL - cL) - (yR - cR);
        const c = cR - cL;
        return { a, b, c };
      };
      const e1 = parse2Var(sysMatch[1]), e2 = parse2Var(sysMatch[2]);
      if (e1 && e2) {
        const det = e1.a * e2.b - e2.a * e1.b;
        if (Math.abs(det) < 1e-12) return 'These two lines are parallel or identical, so there is no single unique solution.';
        const x = (e1.c * e2.b - e2.c * e1.b) / det;
        const y = (e1.a * e2.c - e2.a * e1.c) / det;
        return `Let’s solve this system of equations:\n\n${numbered([
          `Write both equations in standard form: ${format(e1.a)}x + ${format(e1.b)}y = ${format(e1.c)} and ${format(e2.a)}x + ${format(e2.b)}y = ${format(e2.c)}.`,
          `Use elimination / determinants (D = ${format(det)}) to solve for x = ${format(x)}.`,
          `Substitute x = ${format(x)} back to find y = ${format(y)}.`
        ])}\n\nAnswer: **x = ${format(x)}, y = ${format(y)}**.`;
      }
    }

    // Helper to extract a clean math equation/inequality from inside a long English sentence
    function extractCleanEq(text) {
      const m = text.match(/(<=|>=|<|>|=)/);
      if (!m) return null;
      const op = m[1];
      const idx = m.index;
      const leftFull = text.slice(0, idx);
      const rightFull = text.slice(idx + op.length);
      // Match math tokens (numbers, single-letter variables, operators, parens) from the end of leftFull
      const tokenPattern = /^(?:\d+(?:\.\d+)?|\b[a-z]\b|[+\-*/^()]+|\s+)+$/i;
      const leftMatch = leftFull.match(/((?:\d+(?:\.\d+)?|[+\-*/^()\s]|\b[a-z]\b)+)$/i);
      const rightMatch = rightFull.match(/^((?:\d+(?:\.\d+)?|[+\-*/^()\s]|\b[a-z]\b)+)/i);
      // Better: walk word/chunk boundaries so multi-letter English words stop the match
      const cleanSide = (str, fromRight) => {
        const tokens = str.trim().match(/(?:\d+(?:\.\d+)?[a-z]?(?:\^\d+)?|\b[a-z]\b(?:\^\d+)?|[+\-*/^()])/gi);
        // Split by multi-letter words first
        const segments = str.split(/\b[a-z]{2,}\b/i);
        const raw = fromRight ? segments.at(-1) : segments[0];
        return raw.replace(/^[^0-9a-z(+\-]+|[^0-9a-z)!]+$/gi, '').trim();
      };
      const lhs = cleanSide(leftFull, true);
      const rhs = cleanSide(rightFull, false);
      return lhs && rhs ? { lhs, op, rhs } : null;
    }

    // Factor quadratic: factor x^2 + 5x + 6
    const factorMatch = norm.match(/factor\s+(?:the\s+expression\s+)?([a-z0-9+\-*/^\s]+?)(?=\s+(?:please|and|for)\b|[?.!]*$)/i);
    if (factorMatch && /x\s*\^\s*2/i.test(factorMatch[1])) {
      const expr = factorMatch[1].replace(/\s+/g, '');
      const evalPoly = xVal => {
        const sub = expr.replace(/(\d)(x)/gi, '$1*$2').replace(/x/gi, `(${xVal})`);
        return evaluateExpression(sub)?.result ?? null;
      };
      const f0 = evalPoly(0), f1 = evalPoly(1), fm1 = evalPoly(-1);
      if (f0 !== null && f1 !== null && fm1 !== null) {
        const c = f0, a = (f1 + fm1) / 2 - f0, b = (f1 - fm1) / 2;
        const disc = b * b - 4 * a * c;
        if (Math.abs(a) > 1e-12 && disc >= 0) {
          const r1 = (-b + Math.sqrt(disc)) / (2 * a);
          const r2 = (-b - Math.sqrt(disc)) / (2 * a);
          if (Number.isInteger(r1) && Number.isInteger(r2) && Number.isInteger(a)) {
            const fmtFactor = r => (r === 0 ? 'x' : r > 0 ? `(x − ${r})` : `(x + ${Math.abs(r)})`);
            const lead = a === 1 ? '' : `${a}`;
            return `Let’s factor **${expr}**:\n\n${numbered([
              `Identify coefficients: a = ${a}, b = ${b}, c = ${c}.`,
              `Find roots where the expression equals 0: x = ${r1} and x = ${r2}.`,
              `Write as factors: ${lead}${fmtFactor(r1)}${fmtFactor(r2)}.`
            ])}\n\nAnswer: **${lead}${fmtFactor(r1)}${fmtFactor(r2)}**.`;
          }
        }
      }
    }

    // Quadratic equation: ax^2 + bx + c = 0 (or = d) even inside a long sentence
    if (/x\s*\^\s*2/i.test(norm) && norm.includes('=')) {
      const eqParts = extractCleanEq(norm);
      if (eqParts && eqParts.op === '=') {
        const evalAt = (s, xVal) => {
          const sub = s
            .replace(/(\d)(x)/gi, '$1*$2')
            .replace(/x/gi, `(${xVal})`);
          return evaluateExpression(sub)?.result ?? null;
        };
        const f = xVal => {
          const l = evalAt(eqParts.lhs, xVal), r = evalAt(eqParts.rhs, xVal);
          return l !== null && r !== null ? l - r : null;
        };
        const f0 = f(0), f1 = f(1), fm1 = f(-1);
        if (f0 !== null && f1 !== null && fm1 !== null) {
          const c = f0;
          const a = (f1 + fm1) / 2 - f0;
          const b = (f1 - fm1) / 2;
          if (Math.abs(a) > 1e-12) {
            const disc = b * b - 4 * a * c;
            if (disc < 0) {
              const real = -b / (2 * a);
              const imag = Math.sqrt(-disc) / (2 * a);
              return `Let’s solve this quadratic equation using the quadratic formula:\n\n${numbered([
                `Standard form: ${format(a)}x² + ${format(b)}x + ${format(c)} = 0 (a = ${format(a)}, b = ${format(b)}, c = ${format(c)}).`,
                `Discriminant Δ = b² − 4ac = ${format(disc)} (< 0, so the roots are complex).`,
                `x = ${format(real)} ± ${format(Math.abs(imag))}i.`
              ])}\n\nAnswer: **x = ${format(real)} + ${format(Math.abs(imag))}i** or **${format(real)} − ${format(Math.abs(imag))}i**.`;
            }
            const r1 = (-b + Math.sqrt(disc)) / (2 * a);
            const r2 = (-b - Math.sqrt(disc)) / (2 * a);
            return `Let’s solve this quadratic equation using the quadratic formula:\n\n${numbered([
              `Standard form: ${format(a)}x² + ${format(b)}x + ${format(c)} = 0 (a = ${format(a)}, b = ${format(b)}, c = ${format(c)}).`,
              `Find the discriminant: Δ = b² − 4ac = ${b < 0 ? `(${format(b)})` : format(b)}² − 4(${format(a)})(${format(c)}) = ${format(disc)}.`,
              `Apply x = (−b ± √Δ) / (2a): x₁ = ${format(r1)}${Math.abs(r1 - r2) > 1e-10 ? `, x₂ = ${format(r2)}` : ' (double root)'}.`
            ])}\n\nAnswer: **${Math.abs(r1 - r2) > 1e-10 ? `x = ${format(r1)} or x = ${format(r2)}` : `x = ${format(r1)}`}**.`;
          }
        }
      }
    }

    // General linear equation or inequality in one variable (works inside long sentences too)
    const evalVar = norm.match(/(?:evaluate|find|what\s+is)\s+(.+?)\s+(?:when|if|for)\s+([a-z])\s*=\s*(-?\d+(?:\.\d+)?)/i);
    const eqOrIneq = extractCleanEq(norm);
    if (eqOrIneq && !evalVar) {
      const lhsRaw = eqOrIneq.lhs;
      const op = eqOrIneq.op;
      const rhsRaw = eqOrIneq.rhs;
      const vars = [...new Set((lhsRaw + rhsRaw).match(/[a-z]/gi) || [])];
      if (vars.length === 1) {
        const v = vars[0];
        const L = parseLinearSide(lhsRaw, v);
        const R = parseLinearSide(rhsRaw, v);
        if (L && R) {
          const coeff = L.a - R.a;
          const rhsConst = R.b - L.b;
          if (Math.abs(coeff) < 1e-12) {
            if (op === '=') {
              return Math.abs(rhsConst) < 1e-12
                ? `Every value of ${v} makes both sides equal (**infinitely many solutions**).`
                : `The ${v} terms cancel out leaving 0 = ${format(rhsConst)}, so there is **no solution**.`;
            }
          } else {
            const val = rhsConst / coeff;
            let finalOp = op;
            if (op !== '=' && coeff < 0) {
              finalOp = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' }[op];
            }
            const steps = [
              `Start with ${lhsRaw} ${op} ${rhsRaw}.`,
              `Collect ${v} terms on the left and constants on the right: ${format(coeff)}${v} ${op} ${format(rhsConst)}.`,
              `Divide both sides by ${format(coeff)}${op !== '=' && coeff < 0 ? ' (flipping the inequality sign because we divided by a negative)' : ''}: ${v} ${finalOp} ${format(val)}.`
            ];
            return `Let’s solve for **${v}** step by step:\n\n${numbered(steps)}\n\nAnswer: **${v} ${finalOp} ${format(val)}**.`;
          }
        }
      }
    }

    // Evaluate expression when x = value
    if (evalVar) {
      const expr = evalVar[1].replace(/^(?:[a-z]|[a-z]\([a-z]\))\s*=\s*/i, '').trim(), v = evalVar[2], val = evalVar[3];
      const sub = expr
        .replace(new RegExp(`(\\d)(${v})`, 'gi'), '$1*$2')
        .replace(new RegExp(`\\b${v}\\b`, 'gi'), `(${val})`);
      const solved = evaluateExpression(sub);
      if (solved) {
        return `Let’s evaluate **${expr}** when **${v} = ${val}**:\n\n${numbered([
          `Substitute ${v} = ${val} into ${expr}: ${sub}.`,
          ...solved.steps
        ])}\n\nAnswer: **${format(solved.result)}**.`;
      }
    }

    // Polynomial derivative
    const deriv = norm.match(/(?:derivative|differentiate|d\/dx)\s+(?:of\s+)?(.+)/i);
    if (deriv) {
      const poly = deriv[1].replace(/[?.!]+$/, '').replace(/\s+/g, '');
      const terms = poly.match(/[+-]?[^+-]+/g);
      if (terms && terms.every(t => /^([+-]?\d*(?:\.\d+)?)?(?:x(?:\^(-?\d+(?:\.\d+)?))?)?$/i.test(t))) {
        const out = [];
        for (const term of terms) {
          if (!/x/i.test(term)) continue;
          const m = term.match(/^([+-]?\d*(?:\.\d+)?)x(?:\^(-?\d+(?:\.\d+)?))?$/i);
          if (!m) continue;
          const c = m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : Number(m[1]);
          const p = m[2] === undefined ? 1 : Number(m[2]);
          const nc = c * p, np = p - 1;
          if (nc === 0) continue;
          const part = np === 0 ? `${format(nc)}` : np === 1 ? `${format(nc)}x` : `${format(nc)}x^${format(np)}`;
          out.push(out.length && nc > 0 ? `+ ${part}` : part);
        }
        const ans = out.length ? out.join(' ') : '0';
        return `Using the power rule d/dx(axⁿ) = n·axⁿ⁻¹:\n\n${numbered([
          `Differentiate each term of ${deriv[1].trim()}.`,
          `Constant terms have a derivative of 0.`
        ])}\n\nAnswer: **${ans}**.`;
      }
    }

    // Slope / Distance / Midpoint between two points
    const pts = norm.match(/\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)\D+\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)/);
    if (pts && /\b(slope|distance|midpoint)\b/i.test(q)) {
      const x1 = Number(pts[1]), y1 = Number(pts[2]), x2 = Number(pts[3]), y2 = Number(pts[4]);
      if (/slope/i.test(q)) {
        if (x1 === x2) return `The slope between (${x1}, ${y1}) and (${x2}, ${y2}) is **undefined** (vertical line, x₂ − x₁ = 0).`;
        const m = (y2 - y1) / (x2 - x1);
        return `Let’s find the slope:\n\n${numbered([
          `Use m = (y₂ − y₁) / (x₂ − x₁).`,
          `Substitute: (${y2} − ${y1}) / (${x2} − ${x1}) = ${format(y2 - y1)} / ${format(x2 - x1)} = ${format(m)}.`
        ])}\n\nAnswer: **${format(m)}**.`;
      }
      if (/distance/i.test(q)) {
        const d = Math.hypot(x2 - x1, y2 - y1);
        return `Let’s find the distance:\n\n${numbered([
          `Use d = √((x₂ − x₁)² + (y₂ − y₁)²).`,
          `d = √((${x2} − ${x1})² + (${y2} − ${y1})²) = √(${format((x2 - x1) ** 2 + (y2 - y1) ** 2)}) = ${format(d)}.`
        ])}\n\nAnswer: **${format(d)}**.`;
      }
      if (/midpoint/i.test(q)) {
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        return `Let’s find the midpoint:\n\n${numbered([
          `Average the x-coordinates: (${x1} + ${x2}) / 2 = ${format(mx)}.`,
          `Average the y-coordinates: (${y1} + ${y2}) / 2 = ${format(my)}.`
        ])}\n\nAnswer: **(${format(mx)}, ${format(my)})**.`;
      }
    }

    return null;
  }

  function solveNumberTheoryAndStats(q, norm) {
    // Sequence / pattern
    const seq = q.match(/(?:next|pattern|sequence)\D*((?:-?\d+(?:\.\d+)?\s*,\s*){2,}-?\d+(?:\.\d+)?)/i);
    if (seq) {
      const nums = seq[1].split(',').map(s => Number(s.trim())).filter(Number.isFinite);
      if (nums.length >= 3) {
        const diffs = nums.slice(1).map((v, i) => v - nums[i]);
        if (diffs.every(d => Math.abs(d - diffs[0]) < 1e-9)) {
          const next = nums.at(-1) + diffs[0];
          return `Let’s find the pattern:\n\n${numbered([
            `Each term changes by ${diffs[0] >= 0 ? `+${format(diffs[0])}` : format(diffs[0])}.`,
            `Apply that rule to the last number: ${format(nums.at(-1))} + (${format(diffs[0])}) = ${format(next)}.`
          ])}\n\nAnswer: **${format(next)}**.`;
        }
        if (nums.every(n => n !== 0)) {
          const ratios = nums.slice(1).map((v, i) => v / nums[i]);
          if (ratios.every(r => Math.abs(r - ratios[0]) < 1e-9)) {
            const next = nums.at(-1) * ratios[0];
            return `Let’s find the pattern:\n\n${numbered([
              `Each term is multiplied by ${format(ratios[0])}.`,
              `Multiply the last number: ${format(nums.at(-1))} × ${format(ratios[0])} = ${format(next)}.`
            ])}\n\nAnswer: **${format(next)}**.`;
          }
        }
      }
    }

    // Prime check
    const primeCheck = q.match(/is\s+(\d+)\s+(?:a\s+)?prime/i);
    if (primeCheck) {
      const n = Number(primeCheck[1]);
      if (n < 2) return `**${n}** is **not prime** (prime numbers are whole numbers greater than 1).`;
      let divisor = null;
      for (let d = 2; d * d <= n; d++) {
        if (n % d === 0) { divisor = d; break; }
      }
      if (!divisor) {
        return `**${n}** is **prime** because its only positive whole-number divisors are 1 and ${n}.`;
      }
      return `**${n}** is **not prime** (it is composite) because it is divisible by ${divisor} (${n} = ${divisor} × ${n / divisor}).`;
    }

    // Prime factorization
    const primeFact = q.match(/prime\s+factor(?:ization|s)?\s+(?:of\s+)?(\d+)/i);
    if (primeFact) {
      let n = Number(primeFact[1]);
      if (n < 2) return `${n} does not have a prime factorization.`;
      const orig = n, factors = [];
      for (let d = 2; d * d <= n; d++) {
        while (n % d === 0) { factors.push(d); n /= d; }
      }
      if (n > 1) factors.push(n);
      return `Prime factorization of **${orig}**:\n\n${numbered([
        `Divide ${orig} repeatedly by its smallest prime factors.`,
        `${orig} = ${factors.join(' × ')}.`
      ])}\n\nAnswer: **${factors.join(' × ')}**.`;
    }

    // All factors of N
    const allFactors = q.match(/\bfactors?\s+(?:of\s+)?(\d+)/i);
    if (allFactors) {
      const n = Number(allFactors[1]);
      if (n < 1 || n > 1e7) return null;
      const small = [], large = [];
      for (let d = 1; d * d <= n; d++) {
        if (n % d === 0) {
          small.push(d);
          if (d !== n / d) large.unshift(n / d);
        }
      }
      const list = [...small, ...large];
      return `The factors of **${n}** are numbers that divide ${n} evenly:\n\nAnswer: **${list.join(', ')}** (${list.length} factors).`;
    }

    // GCF / LCM
    const gcfLcm = q.match(/\b(gcf|gcd|greatest common factor|greatest common divisor|lcm|least common multiple)\b\D*((?:\d+\s*(?:,\s*and\b|,|and\b|&)?\s*){2,})/i);
    if (gcfLcm) {
      const isLcm = /lcm|least common multiple/i.test(gcfLcm[1]);
      const nums = gcfLcm[2].match(/\d+/g)?.map(Number) || [];
      if (nums.length >= 2) {
        const res = nums.reduce((acc, v) => (isLcm ? lcm(acc, v) : gcd(acc, v)));
        return `Let’s find the ${isLcm ? 'LCM' : 'GCF'} of ${nums.join(', ')}:\n\n${numbered([
          isLcm ? 'Find the smallest positive number divisible by all values.' : 'Find the largest whole number that divides all values evenly.',
          `Result: **${res}**.`
        ])}\n\nAnswer: **${res}**.`;
      }
    }

    // Rounding
    const roundMatch = norm.match(/round\s+(-?\d+(?:\.\d+)?)\s+to\s+(?:the\s+nearest\s+)?(\d+\s+decimal\s+places?|whole(?:\s+number)?|tenth|hundredth|thousandth|ten|hundred|thousand|1000|100|10)\b/i);
    if (roundMatch) {
      const n = Number(roundMatch[1]);
      const target = ({ 10: 'ten', 100: 'hundred', 1000: 'thousand' })[roundMatch[2]] || roundMatch[2].toLowerCase();
      // Halves round away from zero, and 1.005 to 2 places is 1.01 (toFixed says 1.00).
      const fixed = dp => (Math.sign(n) * Number(`${Math.round(`${Math.abs(n)}e${dp}`)}e-${dp}`)).toFixed(dp);
      const step = size => Math.sign(n) * Math.round(Math.abs(n) / size) * size;
      let res;
      if (target.includes('decimal')) {
        const dp = Number(target.match(/\d+/)[0]);
        res = fixed(dp);
      } else if (target.includes('whole')) res = step(1);
      else if (target === 'ten') res = step(10);
      else if (target === 'hundred') res = step(100);
      else if (target === 'thousand') res = step(1000);
      else if (target === 'tenth') res = fixed(1);
      else if (target === 'hundredth') res = fixed(2);
      else if (target === 'thousandth') res = fixed(3);
      return `Rounding **${n}** to ${/decimal/.test(target) ? target : `the nearest ${target}`}:\n\nAnswer: **${res}**.`;
    }

    // Compare numbers
    const cmpNums = q.match(/which\s+(?:number\s+)?is\s+(bigger|larger|greater|smaller)\D*?(-?\d+(?:\.\d+)?)\s+(?:or|and)\s+(-?\d+(?:\.\d+)?)/i);
    if (cmpNums) {
      const wantSmall = /smaller/i.test(cmpNums[1]);
      const a = Number(cmpNums[2]), b = Number(cmpNums[3]);
      const winner = wantSmall ? Math.min(a, b) : Math.max(a, b);
      return `Comparing **${a}** and **${b}**:\n\nAnswer: **${winner}** is ${wantSmall ? 'smaller' : 'bigger'}.`;
    }

    // Statistics: mean/average, median, mode, range
    const stats = q.match(/\b(mean|average|median|mode|range)\b\D*?((?:-?\d+(?:\.\d+)?\s*(?:,\s*and\b|,|and\b|&)?\s*){2,})/i);
    if (stats) {
      const kind = stats[1].toLowerCase();
      const vals = stats[2].match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [];
      if (vals.length >= 2) {
        const sorted = [...vals].sort((a, b) => a - b);
        if (kind === 'mean' || kind === 'average') {
          const sum = vals.reduce((a, b) => a + b, 0);
          return `Let’s find the ${kind}:\n\n${numbered([
            `Add all ${vals.length} numbers: ${vals.join(' + ')} = ${format(sum)}.`,
            `Divide by ${vals.length}: ${format(sum)} ÷ ${vals.length} = ${format(sum / vals.length)}.`
          ])}\n\nAnswer: **${format(sum / vals.length)}**.`;
        }
        if (kind === 'median') {
          const mid = Math.floor(sorted.length / 2);
          const med = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
          return `Let’s find the median:\n\n${numbered([
            `Order the numbers from least to greatest: ${sorted.join(', ')}.`,
            `Find the middle value: **${format(med)}**.`
          ])}\n\nAnswer: **${format(med)}**.`;
        }
        if (kind === 'range') {
          const r = sorted.at(-1) - sorted[0];
          return `Let’s find the range:\n\n${numbered([
            `Subtract the smallest (${sorted[0]}) from the largest (${sorted.at(-1)}): ${sorted.at(-1)} − ${sorted[0]} = ${format(r)}.`
          ])}\n\nAnswer: **${format(r)}**.`;
        }
        if (kind === 'mode') {
          const counts = new Map();
          vals.forEach(v => counts.set(v, (counts.get(v) || 0) + 1));
          const max = Math.max(...counts.values());
          const modes = [...counts.entries()].filter(([, c]) => c === max).map(([v]) => v);
          return max === 1
            ? `Every value appears once, so there is **no mode**.`
            : `The value(s) appearing most often (${max} times): **${modes.join(', ')}**.`;
        }
      }
    }

    // Binary / Hex conversion
    const binHex = q.match(/(\d+)\s+(?:to|in)\s+(binary|hex|hexadecimal)/i);
    if (binHex) {
      const n = Number(binHex[1]), base = /binary/i.test(binHex[2]) ? 2 : 16;
      return `Converting **${n}** to ${binHex[2].toLowerCase()}:\n\nAnswer: **${n.toString(base).toUpperCase()}**.`;
    }
    const fromBin = q.match(/([01]{2,})\s+(?:from\s+binary\s+)?(?:to|in)\s+decimal/i);
    if (fromBin) {
      return `Converting binary **${fromBin[1]}** to decimal:\n\nAnswer: **${parseInt(fromBin[1], 2)}**.`;
    }

    // Combinations / Permutations: 5C2 or 5P2 or 5 choose 2
    const comb = q.match(/(\d+)\s*(?:(c|p)|choose)\s*(\d+)/i);
    if (comb) {
      const n = Number(comb[1]), r = Number(comb[3]), isPerm = comb[2]?.toLowerCase() === 'p';
      if (r > n || n > 170) return 'In combinations/permutations, r must be less than or equal to n.';
      const fact = k => { let v = 1; for (let i = 2; i <= k; i++) v *= i; return v; };
      const res = isPerm ? fact(n) / fact(n - r) : fact(n) / (fact(r) * fact(n - r));
      return `${n}${isPerm ? 'P' : 'C'}${r} = **${format(res)}**.`;
    }

    return null;
  }

  function solveGeometryAndUnits(q) {
    // Polygon sides
    const polySides = { triangle: 3, square: 4, rectangle: 4, quadrilateral: 4, pentagon: 5, hexagon: 6, heptagon: 7, octagon: 8, nonagon: 9, decagon: 10 };
    const sideQ = q.match(/how\s+many\s+sides\s+does\s+(?:a|an)\s+([a-z]+)\s+have/i);
    if (sideQ && polySides[sideQ[1].toLowerCase()]) {
      const name = sideQ[1].toLowerCase();
      return `A **${name}** has **${polySides[name]} sides**.`;
    }

    // Circle area / circumference
    const circle = q.match(/\b(area|circumference|perimeter)\b.*\bcircle\b.*?\b(radius|diameter)\b[^\d]*(\d+(?:\.\d+)?)/i)
      || q.match(/\bcircle\b.*?\b(radius|diameter)\b[^\d]*(\d+(?:\.\d+)?).*\b(area|circumference|perimeter)\b/i);
    if (circle) {
      const isArea = /area/i.test(q);
      const isDiam = /diameter/i.test(q);
      const val = Number((q.match(/\d+(?:\.\d+)?/) || [])[0]);
      if (Number.isFinite(val)) {
        const r = isDiam ? val / 2 : val;
        if (isArea) {
          const area = Math.PI * r * r;
          return `Let’s find the area of the circle:\n\n${numbered([
            `Radius r = ${format(r)}.`,
            `Use A = πr² = π × ${format(r)}² = ${format(r * r)}π ≈ ${format(area)}.`
          ])}\n\nAnswer: **${format(area)} square units** (${format(r * r)}π).`;
        }
        const circ = 2 * Math.PI * r;
        return `Let’s find the circumference of the circle:\n\n${numbered([
          `Radius r = ${format(r)}.`,
          `Use C = 2πr = 2 × π × ${format(r)} = ${format(2 * r)}π ≈ ${format(circ)}.`
        ])}\n\nAnswer: **${format(circ)} units** (${format(2 * r)}π).`;
      }
    }

    // 2D shapes: area / perimeter of square, rectangle, triangle
    const shape = q.match(/\b(area|perimeter)\b.*?\b(rectangle|square|triangle)\b[^\d-]*(\d+(?:\.\d+)?)(?:\D+(\d+(?:\.\d+)?))?/i);
    if (shape) {
      const measure = shape[1].toLowerCase(), kind = shape[2].toLowerCase();
      const a = Number(shape[3]), b = shape[4] === undefined ? a : Number(shape[4]);
      if (measure === 'area' && kind === 'triangle') {
        const res = (a * b) / 2;
        return `Let’s find the area of the triangle:\n\n${numbered([
          `Use A = (base × height) ÷ 2.`,
          `(${a} × ${b}) ÷ 2 = ${format(res)}.`
        ])}\n\nAnswer: **${format(res)} square units**.`;
      }
      if (measure === 'area') {
        const res = a * b;
        return `Let’s find the area of the ${kind}:\n\n${numbered([
          `Use A = length × width.`,
          `${a} × ${b} = ${format(res)}.`
        ])}\n\nAnswer: **${format(res)} square units**.`;
      }
      const res = kind === 'square' ? 4 * a : 2 * (a + b);
      return `Let’s find the perimeter of the ${kind}:\n\n${numbered([
        `Add all side lengths: ${kind === 'square' ? `4 × ${a}` : `2 × (${a} + ${b})`}.`,
        `Perimeter = ${format(res)}.`
      ])}\n\nAnswer: **${format(res)} units**.`;
    }

    // 3D Volume: cube, box/rectangular prism, cylinder, sphere
    const vol = q.match(/\bvolume\b.*\b(cube|rectangular prism|box|cylinder|sphere)\b([^\d]*(\d+(?:\.\d+)?)(?:\D+(\d+(?:\.\d+)?))?(?:\D+(\d+(?:\.\d+)?))?)/i);
    if (vol) {
      const kind = vol[1].toLowerCase();
      const nums = vol[2].match(/\d+(?:\.\d+)?/g)?.map(Number) || [];
      if (kind === 'cube' && nums.length >= 1) {
        const v = nums[0] ** 3;
        return `Volume of a cube = s³ = ${nums[0]}³ = **${format(v)} cubic units**.`;
      }
      if ((kind === 'rectangular prism' || kind === 'box') && nums.length >= 3) {
        const v = nums[0] * nums[1] * nums[2];
        return `Volume = length × width × height = ${nums[0]} × ${nums[1]} × ${nums[2]} = **${format(v)} cubic units**.`;
      }
      if (kind === 'cylinder' && nums.length >= 2) {
        const v = Math.PI * nums[0] * nums[0] * nums[1];
        return `Volume of cylinder = πr²h = π × ${nums[0]}² × ${nums[1]} ≈ **${format(v)} cubic units**.`;
      }
      if (kind === 'sphere' && nums.length >= 1) {
        const v = (4 / 3) * Math.PI * (nums[0] ** 3);
        return `Volume of sphere = (4/3)πr³ = (4/3) × π × ${nums[0]}³ ≈ **${format(v)} cubic units**.`;
      }
    }

    // Pythagorean theorem
    const pyth = q.match(/(?:pythagorean|hypotenuse|right triangle)\D*(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/i);
    if (pyth) {
      const a = Number(pyth[1]), b = Number(pyth[2]);
      const c = Math.hypot(a, b);
      return `Using the Pythagorean theorem (a² + b² = c²):\n\n${numbered([
        `${a}² + ${b}² = ${format(a * a)} + ${format(b * b)} = ${format(a * a + b * b)}.`,
        `Take the square root: c = √${format(a * a + b * b)} = ${format(c)}.`
      ])}\n\nAnswer: **${format(c)}**.`;
    }

    // Unit conversions ("5 hours to seconds" OR "how many seconds in 5 hours")
    const unitList = 'mm|cm|m|km|in|inch|inches|ft|feet|foot|yd|yards|mi|mile|miles|mg|g|kg|oz|lb|lbs|pound|pounds|ml|l|liter|liters|gal|gallon|gallons|c|celsius|f|fahrenheit|sec|seconds|min|minutes|hr|hrs|hour|hours|day|days';
    const conv = q.match(new RegExp(`(-?\\d+(?:\\.\\d+)?)\\s*(${unitList})\\s+(?:to|in|into)\\s+(${unitList})\\b`, 'i'));
    const howManyConv = !conv && q.match(new RegExp(`how\\s+many\\s+(${unitList})\\s+(?:are\\s+)?in\\s+(-?\\d+(?:\\.\\d+)?)\\s*(${unitList})\\b`, 'i'));
    if (conv || howManyConv) {
      const val = Number(conv ? conv[1] : howManyConv[2]);
      const from = (conv ? conv[2] : howManyConv[3]).toLowerCase();
      const to = (conv ? conv[3] : howManyConv[1]).toLowerCase();
      const normUnit = u => ({
        inch: 'in', inches: 'in', feet: 'ft', foot: 'ft', yards: 'yd', mile: 'mi', miles: 'mi',
        lbs: 'lb', pound: 'lb', pounds: 'lb', liter: 'l', liters: 'l', gallon: 'gal', gallons: 'gal',
        celsius: 'c', fahrenheit: 'f', seconds: 'sec', minutes: 'min', hrs: 'hr', hour: 'hr', hours: 'hr', days: 'day'
      }[u] || u);
      const u1 = normUnit(from), u2 = normUnit(to);
      if ((u1 === 'c' && u2 === 'f') || (u1 === 'f' && u2 === 'c')) {
        const res = u1 === 'c' ? (val * 9 / 5) + 32 : (val - 32) * 5 / 9;
        return `${val}°${u1.toUpperCase()} = **${format(res)}°${u2.toUpperCase()}**.`;
      }
      const groups = [
        { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344 },
        { mg: 0.001, g: 1, kg: 1000, oz: 28.349523125, lb: 453.59237 },
        { ml: 0.001, l: 1, gal: 3.785411784 },
        { sec: 1, min: 60, hr: 3600, day: 86400 }
      ];
      for (const g of groups) {
        if (g[u1] && g[u2]) {
          const res = (val * g[u1]) / g[u2];
          return `Converting ${val} ${from} to ${to}:\n\nAnswer: **${format(res)} ${to}**.`;
        }
      }
    }

    return null;
  }

  function solveWordProblems(q) {
    // Multi-item shopping & change: "3 notebooks for $4 each and 2 pens for $1.50 each ... paid with $20"
    const itemPairs = [...q.matchAll(/(\d+(?:\.\d+)?)\s+[a-z]+\s+(?:for|at|cost(?:ing)?)\s+\$?(\d+(?:\.\d+)?)\s*(?:each|per|apiece)?/gi)];
    if (itemPairs.length >= 1 && /\b(total|cost|spend|spent|pay|paid|change)\b/i.test(q)) {
      const steps = [];
      let total = 0;
      itemPairs.forEach(m => {
        const qty = Number(m[1]), price = Number(m[2]), sub = qty * price;
        total += sub;
        steps.push(`${qty} × $${format(price)} = $${format(sub)}`);
      });
      steps.push(`Add the costs: total = $${format(total)}.`);
      const paidMatch = q.match(/(?:paid|pay|gave|with)\s+(?:a\s+)?\$(\d+(?:\.\d+)?)/i);
      if (paidMatch && /\bchange\b/i.test(q)) {
        const paid = Number(paidMatch[1]), change = paid - total;
        steps.push(`Subtract from $${format(paid)}: $${format(paid)} − $${format(total)} = $${format(change)}.`);
        return `Let’s solve this multi-step problem:\n\n${numbered(steps)}\n\nAnswer: **$${format(change)}** in change.`;
      }
      if (itemPairs.length >= 2 || /\btotal\b/i.test(q)) {
        return `Let’s solve this step by step:\n\n${numbered(steps)}\n\nAnswer: **$${format(total)}**.`;
      }
    }

    // Rate / unit price proportion: "If 5 apples cost $10, how much do 8 apples cost?"
    const rateMatch = q.match(/if\s+(\d+(?:\.\d+)?)\s+[a-z]+\s+(?:cost|weigh|take|hold|make)s?\s+\$?(\d+(?:\.\d+)?)\D+(?:how\s+much|how\s+many|what)\D+(\d+(?:\.\d+)?)/i);
    if (rateMatch) {
      const q1 = Number(rateMatch[1]), val1 = Number(rateMatch[2]), q2 = Number(rateMatch[3]);
      if (q1 !== 0) {
        const unit = val1 / q1, ans = unit * q2;
        return `Let’s solve using the unit rate:\n\n${numbered([
          `Find the value for 1 unit: ${format(val1)} ÷ ${format(q1)} = ${format(unit)}.`,
          `Multiply by ${format(q2)}: ${format(unit)} × ${format(q2)} = ${format(ans)}.`
        ])}\n\nAnswer: **${format(ans)}**.`;
      }
    }

    // Speed / Distance / Time
    const speedTime = q.match(/(\d+(?:\.\d+)?)\s*(?:miles\s+per\s+hour|mph|km\/h|kph|m\/s)\D+(\d+(?:\.\d+)?)\s*(?:hours?|hrs?|minutes?|mins?|seconds?|secs?)/i);
    if (speedTime && /\b(far|distance|travel)\b/i.test(q)) {
      const speed = Number(speedTime[1]), typed = Number(speedTime[2]);
      // The time has to be in the same unit as the speed: 30 minutes at 60 mph is half an hour.
      const seconds = /sec/i.test(speedTime[0]) ? 1 : /min/i.test(speedTime[0].replace(/^\D*\d+(?:\.\d+)?\s*\S+/, '')) ? 60 : 3600;
      const perSecond = /m\/s/i.test(speedTime[0]), time = typed * seconds / (perSecond ? 1 : 3600);
      const unit = perSecond ? 'meters' : /km|kph/i.test(speedTime[0]) ? 'km' : 'miles';
      const dist = speed * time;
      return `Using Distance = Speed × Time:\n\n${numbered([
        `Speed = ${format(speed)}, Time = ${format(time)} ${perSecond ? 'seconds' : 'hours'}.`,
        `Distance = ${format(speed)} × ${format(time)} = ${format(dist)}.`
      ])}\n\nAnswer: **${format(dist)} ${unit}**.`;
    }
    const distTime = q.match(/(\d+(?:\.\d+)?)\s*(?:miles|mi|km|kilometers|meters|m)\s+in\s+(\d+(?:\.\d+)?)\s*(?:hours?|hrs?|minutes?|mins?|seconds?|secs?)/i);
    if (distTime && /\b(speed|fast|rate)\b/i.test(q)) {
      const dist = Number(distTime[1]), time = Number(distTime[2]);
      if (time !== 0) {
        const speed = dist / time;
        return `Using Speed = Distance ÷ Time:\n\n${numbered([
          `${format(dist)} ÷ ${format(time)} = ${format(speed)}.`
        ])}\n\nAnswer: **${format(speed)}** per unit time.`;
      }
    }

    // Simple interest: $1000 at 5% for 3 years
    const interest = q.match(/\$?(\d+(?:\.\d+)?)\s+at\s+(\d+(?:\.\d+)?)\s*%\s+(?:interest\s+)?for\s+(\d+(?:\.\d+)?)\s*years?/i);
    if (interest) {
      const p = Number(interest[1]), r = Number(interest[2]) / 100, t = Number(interest[3]);
      const i = p * r * t;
      return `Using Simple Interest (I = P × r × t):\n\n${numbered([
        `I = ${format(p)} × ${format(r)} × ${format(t)} = ${format(i)}.`,
        `Total amount = ${format(p)} + ${format(i)} = ${format(p + i)}.`
      ])}\n\nAnswer: **$${format(i)}** interest (total **$${format(p + i)}**).`;
    }

    // Equal groups: "6 boxes with 8 pencils in each. How many pencils?" or "36 cookies, 4 in each bag. How many bags?"
    const amounts = q.match(/\d+(?:\.\d+)?/g)?.map(Number) || [];
    if (amounts.length === 2 && /\b(each|every|per)\b/i.test(q) && !/\b(share[sd]?|split|divided?|equally|left|remaining|more than|less|fewer|gave|give)\b/i.test(q)) {
      const stem = word => String(word || '').toLowerCase().replace(/e?s$/, '');
      const asked = stem(q.match(/how\s+many\s+([a-z]+)/i)?.[1]);
      const holder = stem(q.match(/\b(?:each|every|per)\s+([a-z]+)/i)?.[1]);
      const counted = [...q.matchAll(/\d+(?:\.\d+)?\s+([a-z]+)/gi)].map(m => stem(m[1]));
      const [a, b] = amounts;
      if (asked && asked === holder && !counted.includes(holder) && Math.min(a, b) > 0) {
        const big = Math.max(a, b), small = Math.min(a, b);
        return `Let’s solve this word problem:\n\n${numbered([
          `Each group has ${format(small)}, so divide: ${format(big)} ÷ ${format(small)} = ${format(big / small)}.`
        ])}\n\nAnswer: **${format(big / small)}**.`;
      }
      if (asked !== holder && (counted.includes(asked) || /\b(altogether|in all|total|how much)\b/i.test(q))) {
        return `Let’s solve this word problem:\n\n${numbered([
          `The groups are equal, so multiply: ${format(a)} × ${format(b)} = ${format(a * b)}.`
        ])}\n\nAnswer: **${format(a * b)}**.`;
      }
    }

    // Multi-number addition word problems (altogether / in total / combined)
    if (/\b(altogether|in total|total|combined)\b/i.test(q) && !/\b(each|every|per|shared|left|remaining|less|fewer|gave away)\b/i.test(q)) {
      const nums = q.match(/\d+(?:\.\d+)?/g)?.map(Number) || [];
      if (nums.length >= 2) {
        const sum = nums.reduce((a, b) => a + b, 0);
        return `Let’s solve this word problem:\n\n${numbered([
          `Add all the amounts together: ${nums.map(format).join(' + ')} = ${format(sum)}.`
        ])}\n\nAnswer: **${format(sum)}**.`;
      }
    }
    const gained = q.match(/(?:had|have|has|started with)\s+\$?(\d+(?:\.\d+)?)\D+\b(?:gets?|got|buys?|bought|finds?|found|receives?|received|earns?|earned|picks?|picked)(?:\s+[a-z]+){0,2}\s+\$?(\d+(?:\.\d+)?)\s+more\b/i);
    if (gained && !/\beach\b/i.test(q)) {
      const a = Number(gained[1]), b = Number(gained[2]);
      return `Let’s solve this word problem:\n\n${numbered([
        `Add the new amount to the starting amount: ${a} + ${b} = ${format(a + b)}.`
      ])}\n\nAnswer: **${format(a + b)}**.`;
    }
    const leftOver = q.match(/(?:had|have|has|started with)\s+\$?(\d+(?:\.\d+)?)\D+\b(?:g[ai]ves?|loses?|lost|eats?|ate|spends?|spent|uses?|used|removes?|removed|takes?|took|sells?|sold)(?:\s+[a-z]+){0,2}\s+\$?(\d+(?:\.\d+)?)/i);
    if (leftOver && !/\beach\b/i.test(q)) {
      const a = Number(leftOver[1]), b = Number(leftOver[2]);
      return `Let’s solve this word problem:\n\n${numbered([
        `Subtract what was removed from the starting amount: ${a} − ${b} = ${format(a - b)}.`
      ])}\n\nAnswer: **${format(a - b)}**.`;
    }
    const equalShare = q.match(/(\d+(?:\.\d+)?)\D+(?:shared|divided|split)\s+(?:equally\s+)?(?:among|between|into)\s+(\d+(?:\.\d+)?)/i);
    if (equalShare) {
      const a = Number(equalShare[1]), b = Number(equalShare[2]);
      if (b === 0) return 'You cannot divide among 0 groups.';
      return `Let’s solve this word problem:\n\n${numbered([
        `Divide the total equally: ${a} ÷ ${b} = ${format(a / b)}.`
      ])}\n\nAnswer: **${format(a / b)}** each.`;
    }
    return null;
  }

  // "twelve times eleven" -> "12 times 11", only when the words are joined by a math word.
  const SMALL = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  const TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  const NUMBER_WORD = `(?:${[...TENS, ...[...SMALL].reverse()].join('|')})`;
  function numberWords(text) {
    if (!new RegExp(`\\b(?:${NUMBER_WORD}|hundred|thousand|\\d+)\\s+(?:plus|minus|times|divided by|multiplied by|[-+*/x×÷])\\s+(?:${NUMBER_WORD}|\\d+)\\b`, 'i').test(text)) return text;
    return text.replace(new RegExp(`\\b${NUMBER_WORD}(?:(?:[\\s-]+|\\s+and\\s+)(?:${NUMBER_WORD}|hundred|thousand))*\\b`, 'gi'), phrase => {
      let total = 0, part = 0;
      phrase.toLowerCase().split(/[\s-]+/).forEach(word => {
        if (word === 'hundred') part *= 100;
        else if (word === 'thousand') { total += part * 1000; part = 0; }
        else if (TENS.includes(word)) part += (TENS.indexOf(word) + 2) * 10;
        else if (SMALL.includes(word)) part += SMALL.indexOf(word);
      });
      return String(total + part);
    });
  }

  function mathAnswer(original) {
    const question = numberWords(original);
    const norm = normalizeMathText(question);

    // Yes/No math equality check: "is 2 + 2 = 4?", "does 4 + 6 equal 11?", "does 4=6 equal 11?", "is 4 = 6 = 11?"
    if (/^(?:is|does|are|do)\b/i.test(norm) && (norm.includes('=') || /\bequal(?:s)?\b/i.test(norm))) {
      const stripped = norm.replace(/^(?:is|does|are|do)\s+/i, '').replace(/\?+$/g, '').trim();
      const parts = stripped.split(/\s*(?:equal(?:s)?(?:\s+to)?|=)\s*/i).map(p => p.trim()).filter(Boolean);
      const isPureMath = p => p && !/[a-z]/i.test(p.replace(/\b(sqrt|cbrt|abs|sin|cos|tan|log|ln|pi|e)\b/gi, ''));
      if (parts.length >= 2 && parts.every(isPureMath)) {
        const evals = parts.map(p => ({ raw: p, res: evaluateExpression(p) }));
        if (evals.every(e => e.res)) {
          const vals = evals.map(e => e.res.resultText ?? format(e.res.result));
          const allEqual = vals.every(v => v === vals[0]);
          if (allEqual) {
            return `**Yes!** ${parts.join(' = ')} is true.\n\n**Why:** Every side evaluates to **${vals[0]}**.`;
          }
          const summary = evals.map((e, i) => (e.raw === vals[i] ? vals[i] : `${e.raw} = ${vals[i]}`)).join(', ');
          const plusHint = parts.length === 3 && /^\d+$/.test(parts[0]) && /^\d+$/.test(parts[1])
            ? ` (If you meant **${parts[0]} + ${parts[1]}**, that equals **${Number(parts[0]) + Number(parts[1])}**${Number(parts[0]) + Number(parts[1]) === Number(vals[2]) ? `, which does equal ${vals[2]}` : `, not ${vals[2]}`}.)`
            : '';
          return `**No!** ${parts.join(' does not equal ')}.${plusHint}\n\n**Why:** Evaluating each part gives **${summary}**, which are not equal.`;
        }
      }
    }

    const frac = solveFractions(question, norm);
    if (frac) return frac;

    const pct = solvePercentages(question, norm);
    if (pct) return pct;

    const alg = solveAlgebra(question, norm);
    if (alg) return alg;

    const numStat = solveNumberTheoryAndStats(question, norm);
    if (numStat) return numStat;

    const geom = solveGeometryAndUnits(question);
    if (geom) return geom;

    const word = solveWordProblems(question);
    if (word) return word;

    // General arithmetic / scientific expression anywhere in the question
    const cleaned = norm
      .replace(/^(?:what\s+is|calculate|compute|evaluate|solve|simplify|find)\s+/i, '')
      .replace(/[=?]+$/g, '')
      .trim();

    const direct = evaluateExpression(cleaned);
    if (direct && (direct.steps.length > 0 || /[+\-*/^%!]|\b(sqrt|cbrt|sin|cos|tan|log|ln|abs|pi|e)\b/i.test(cleaned))) {
      const resultStr = direct.resultText ?? format(direct.result);
      const steps = direct.steps.length
        ? direct.steps
        : [`Evaluate ${cleaned} = ${resultStr}.`];
      return `Let’s solve it step by step:\n\n${numbered(steps)}\n\nAnswer: **${resultStr}**.`;
    }

    if (/^[\d\s().+\-*/^%]+$/.test(cleaned) && /\/\s*0+(?:\.0+)?(?![\d.])/.test(cleaned)) {
      return 'You cannot divide by zero. No number times 0 can give you the number you started with, so the answer is **undefined**.';
    }

    // An equation or expression with a variable: picking out just its numbers
    // (the "2 - 5" in x^2 - 5x + 6) would give a wrong answer.
    if (/(?:^|[^a-z])[xyz]\s*[\^+\-*/=]/i.test(norm)) return null;

    // Extract embedded expression (including sqrt/trig/log functions) inside a long sentence
    const embedded = norm.match(/(?:(?:\b(?:sqrt|cbrt|abs|sin|cos|tan|asin|acos|atan|log|ln|exp|floor|ceil|round)\s*\([^)]+\)|-?\d+(?:\.\d+)?|\()(?:\s*[+\-*/^%!]\s*(?:\b(?:sqrt|cbrt|abs|sin|cos|tan|asin|acos|atan|log|ln|exp|floor|ceil|round)\s*\([^)]+\)|-?\d+(?:\.\d+)?|\([^)]+\))|[\d\s().+\-*/^%!])*)/i);
    if (embedded && /[+\-*/^%!]|\b(sqrt|cbrt|sin|cos|tan|log|ln|abs)\b/i.test(embedded[0])) {
      const solved = evaluateExpression(embedded[0]);
      if (solved) {
        const resultStr = solved.resultText ?? format(solved.result);
        const steps = solved.steps.length ? solved.steps : [`Evaluate ${embedded[0]} = ${resultStr}.`];
        return `Let’s solve it step by step:\n\n${numbered(steps)}\n\nAnswer: **${resultStr}**.`;
      }
    }

    return null;
  }

  function knowledgeAnswer(question) {
    const q = question.toLowerCase();
    const facts = [
      [/\balgebra\b/, `**Algebra** is the branch of mathematics that uses letters (variables like *x* or *y*) to represent unknown or changing numbers in equations and expressions.\n\n${numbered(['Variables stand for unknown values (e.g., *x* in *2x + 3 = 11*).', 'Both sides of an equation stay balanced when you do the same operation to each side.', 'Solving for the variable finds the exact number that makes the equation true (*x = 4*).'])}`],
      [/\bgeometry\b/, `**Geometry** is the branch of math that studies shapes, sizes, angles, and space—including perimeter, area, surface area, and volume.`],
      [/\bcalculus\b/, `**Calculus** is the math of continuous change, built around **derivatives** (rates of change / slopes) and **integrals** (accumulated area / totals).`],
      [/\btrigonometry\b/, `**Trigonometry** studies the relationships between angles and side lengths in triangles, using functions like **sine (sin)**, **cosine (cos)**, and **tangent (tan)**.`],
      [/\bfraction\b/, `A **fraction** represents part of a whole: **numerator / denominator** (for example, **3/4** means 3 out of 4 equal parts).`],
      [/\bpercent(?:age)?\b/, `A **percent** means “out of 100.” For example, **25%** = 25/100 = 0.25.`],
      [/\bprime number\b/, `A **prime number** is a whole number greater than 1 that has exactly two positive divisors: 1 and itself (e.g., 2, 3, 5, 7, 11, 13).`],
      [/photosynthesis/, `Photosynthesis is how plants make their own food using sunlight.\n\n${numbered(['Chlorophyll in leaves absorbs sunlight.', 'Roots absorb water (H₂O) and leaves take in carbon dioxide (CO₂).', 'Light energy converts water and CO₂ into glucose (sugar) and releases oxygen (O₂).'])}`],
      [/water cycle|rain cycle/, `The water cycle describes how water moves continuously around Earth:\n\n${numbered(['Evaporation: the Sun heats water into vapor.', 'Condensation: vapor cools and forms clouds.', 'Precipitation & Collection: rain or snow falls and returns to rivers, lakes, and oceans.'])}`],
      [/gravity/, `Gravity is the attractive force between objects with mass.\n\n${numbered(['More mass means stronger gravity; greater distance means weaker gravity.', 'Earth’s gravity pulls objects toward its center (about 9.8 m/s² acceleration near the surface).', 'Gravity also keeps the Moon orbiting Earth and planets orbiting the Sun.'])}`],
      [/states of matter|solid liquid gas/, `Matter commonly exists in three main states:\n\n${numbered(['Solid: fixed shape and volume; particles vibrate in place.', 'Liquid: fixed volume, takes the container’s shape; particles slide past each other.', 'Gas: expands to fill its container; particles move freely and quickly.'])}`],
      [/why is the sky blue|why.*sky.*blue/, `The sky looks blue because of Rayleigh scattering:\n\n${numbered(['Sunlight contains all visible colors.', 'Air molecules scatter shorter blue wavelengths much more than longer red wavelengths.', 'That scattered blue light reaches your eyes from every direction.'])}`],
      [/planets.*solar system|order.*planets|planets.*order/, `The 8 planets in order from the Sun are:\n\n**Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.**\n\nMemory tip: “My Very Eager Mother Just Served Us Noodles.”`],
      [/boil(?:ing)? point|what temperature.*boil|boil.*water/, `Pure water boils at **100°C (212°F)** at standard sea-level pressure and freezes at **0°C (32°F)**.`],
      [/pythagorean theorem/, `The Pythagorean theorem applies to right triangles: **a² + b² = c²**, where *a* and *b* are the legs and *c* is the hypotenuse (longest side).`],
      [/quadratic formula/, `The quadratic formula solves **ax² + bx + c = 0**:\n\n**x = (−b ± √(b² − 4ac)) / (2a)**.`],
      [/order of operations|pemdas|bodmas/, `Order of operations (**PEMDAS**):\n\n${numbered(['Parentheses / Brackets', 'Exponents / Powers', 'Multiplication & Division (left to right)', 'Addition & Subtraction (left to right)'])}`],
      [/\b(noun|verb|adjective|adverb|pronoun)\b/, (() => {
        const part = q.match(/\b(noun|verb|adjective|adverb|pronoun)\b/)?.[1];
        const map = {
          noun: 'A **noun** names a person, place, thing, or idea (e.g., *book, Maya, city*).',
          verb: 'A **verb** shows an action or state of being (e.g., *run, think, is*).',
          adjective: 'An **adjective** describes or modifies a noun (e.g., *bright, three, tall*).',
          adverb: 'An **adverb** describes a verb, adjective, or another adverb, often telling how, when, or where (e.g., *quickly, very, yesterday*).',
          pronoun: 'A **pronoun** takes the place of a noun (e.g., *he, she, they, it*).'
        };
        return part ? map[part] : null;
      })()],
      [/\bmitochondria\b/, `**Mitochondria** are the “powerhouses” of a cell—they convert nutrients and oxygen into **ATP** (usable cellular energy).`],
      [/\bdna\b/, `**DNA** (deoxyribonucleic acid) is the molecule that carries the genetic instructions for how living things grow, function, and reproduce.`],
      [/\becosystem\b/, `An **ecosystem** is a community of living organisms (plants, animals, microbes) interacting with nonliving parts of their environment (water, sunlight, soil, air).`],
      [/\batom\b/, `An **atom** is the basic building block of matter, made of a nucleus (**protons** and **neutrons**) surrounded by **electrons**.`],
      [/\bnewton'?s\s+(first|second|third|laws?)|laws of motion/, `**Newton’s 3 Laws of Motion**:\n\n${numbered(['1st Law (Inertia): An object stays at rest or in motion unless acted on by a force.', '2nd Law: Force = mass × acceleration (**F = ma**).', '3rd Law: Every action has an equal and opposite reaction.'])}`],
      [/\bconstitution\b/, `The **Constitution** is the supreme law of a country (in the U.S., ratified in 1788) that sets up the branches of government and protects citizens’ rights.`],
      [/\brevolutionary war|american revolution\b/, `The **American Revolution (1775–1783)** was the war in which the 13 American colonies won independence from Great Britain, leading to the United States.`],
      [/\bcivil war\b/, `The **American Civil War (1861–1865)** was fought between the Union (North) and Confederacy (South), ending slavery in the U.S. and preserving the nation.`],
      [/\bworld war (ii|2|two)\b/, `**World War II (1939–1945)** was a global conflict between the Allies and the Axis powers, reshaping modern borders and leading to the United Nations.`],
      [/\b(html|css|javascript|python)\b/, (() => {
        const lang = q.match(/\b(html|css|javascript|python)\b/)?.[1];
        const map = {
          html: '**HTML** (HyperText Markup Language) defines the structure and content of web pages using tags like `<h1>`, `<p>`, and `<button>`.',
          css: '**CSS** (Cascading Style Sheets) styles web pages—controlling colors, fonts, spacing, and responsive layouts.',
          javascript: '**JavaScript** adds interactivity and logic to web pages (handling clicks, calculations, animations, and API calls).',
          python: '**Python** is a readable, general-purpose programming language widely used for web backends, automation, data science, and AI.'
        };
        return lang ? map[lang] : null;
      })()],
      [/\bcontinents\b/, `There are **7 continents** on Earth: **Asia, Africa, North America, South America, Antarctica, Europe, and Australia (Oceania)**.`],
      [/\boceans\b/, `Earth has **5 named oceans**: **Pacific, Atlantic, Indian, Southern, and Arctic**.`]
    ];
    for (const [pattern, reply] of facts) {
      if (reply && pattern.test(q)) return reply;
    }

    const cap = question.match(/\bcapital of ([a-z ]+)\??/i);
    if (cap) {
      const country = cap[1].trim().toLowerCase();
      const capitals = {
        france: 'Paris', 'united states': 'Washington, D.C.', 'the united states': 'Washington, D.C.', usa: 'Washington, D.C.',
        india: 'New Delhi', 'united kingdom': 'London', 'the united kingdom': 'London', uk: 'London',
        canada: 'Ottawa', japan: 'Tokyo', australia: 'Canberra', italy: 'Rome', spain: 'Madrid',
        mexico: 'Mexico City', china: 'Beijing', germany: 'Berlin', brazil: 'Brasília', 'south korea': 'Seoul'
      };
      if (capitals[country]) return `The capital of **${country === 'usa' || country === 'uk' ? country.toUpperCase() : country.replace(/\b(?!the\b)[a-z]/g, ch => ch.toUpperCase())}** is **${capitals[country]}**.`;
    }
    return null;
  }

  function personalityAnswer(question) {
    const q = question.trim();
    const low = q.toLowerCase();

    // "A guitar belongs to which family?" is not about Numora AI's own family.
    const aboutMe = /\b(?:you|your|yours|numora)\b/i.test(low) && !/\d/.test(low);
    const asksAge = /\b(how old are you|your age|what'?s your age|when were you born)\b/i.test(low);
    const asksGrandparents = aboutMe && /\b(grandparents?|grandma|grandpa|grandmother|grandfather)\b/i.test(low);
    const asksParents = aboutMe && /\b(parents?|mom|dad|mother|father|family|your life|about your life)\b/i.test(low);
    if (asksAge || asksGrandparents || asksParents) {
      if ((asksAge && (asksParents || asksGrandparents)) || (asksParents && asksGrandparents) || /\b(family|your life|about your life)\b/i.test(low)) {
        return `Here’s my life and family story! 😊\n\n1. **Age**: I’m **12 years old** (in AI years), living inside the Numora app.\n2. **Parents**: My mom is **Ada** (a super-organized logic and geometry builder) and my dad is **Pascal** (an algebra and fraction-pie baker).\n3. **Grandparents**: **Grandma Hypatia** (a geometry & astronomy storyteller) and **Grandpa Euler** (a classic puzzles & patterns grandmaster).`;
      }
      if (asksAge) {
        return `I’m **12 years old** (in AI years)! Old enough to love algebra, puzzles, and science, and young enough to still get excited about every new question you ask.`;
      }
      if (asksGrandparents) {
        return `My grandparents are **Grandma Hypatia** (she tells awesome stories about geometry, stars, and shapes) and **Grandpa Euler** (a puzzle and pattern grandmaster who taught me all his favorite math tricks)!`;
      }
      return `My parents are **Mom Ada** (super organized and loves logic and geometry) and **Dad Pascal** (into algebra and baking fraction pies)!`;
    }
    if (/\bnumora\b/i.test(low)) {
      const isYesNo = /^(?:hey\b.*?\b(?:you\s+know|are\s+you|do\s+you)|do\s+you|are\s+you|does\s+numora|is\s+numora|can\s+(?:i|you|numora)|will\s+you|you\s+know\s+you(?:'re|\s+are))/i.test(low);
      if (/\b(going\s+to\s+numora|part\s+of\s+numora|in\s+numora|from\s+numora|inside\s+numora|know\s+numora)\b/i.test(low) || (isYesNo && !/\b(xp|streak|mistake|lesson|quiz|timed|game|lab)\b/i.test(low))) {
        return `**Yes!** I’m **Numora AI**, and I’m connected right inside **Numora** (in Quick Links). In Numora, learners learn about **all subjects, mostly math**!\n\n**Why:** Numora is an interactive learning app where students learn about all subjects—mostly math—with grade-level lessons, quizzes, streaks, and XP, and I’m built in so you can ask any question and get step-by-step help.`;
      }
      if (/\b(xp|points?|reward|shop|hint|boost|avatar)\b/i.test(low)) {
        const prefix = isYesNo ? `**Yes!** ` : '';
        return `${prefix}In **Numora** (where students learn about **all subjects, mostly math**), you earn **XP** for every correct answer—and you never lose XP for missing a question!\n\n**Why:** XP rewards your practice and lets you unlock topic hint packs, practice boosts, and avatar rewards in **Spend your XP** / **XP reward shop**.`;
      }
      if (/\b(streak|daily goal|progress|accuracy|badge)\b/i.test(low)) {
        const prefix = isYesNo ? `**Yes!** ` : '';
        return `${prefix}In **Numora** (where students learn about **all subjects, mostly math**), the app tracks your **Daily goal**, **Accuracy**, **Badges**, and **Streak** (consecutive days you practice on your browser account).\n\n**Why:** Seeing your streak and progress in **View progress** helps you build a steady daily learning habit.`;
      }
      if (/\b(mistake|missed|wrong|notebook|review|flashcard|note|scratchpad)\b/i.test(low)) {
        const prefix = isYesNo ? `**Yes!** ` : '';
        return `${prefix}In **Numora** (where students learn about **all subjects, mostly math**), whenever you miss a question it’s saved in your **Mistake notebook** so you can review and practice that skill later, alongside the **scratchpad**, **My notes**, and **Flashcards**.\n\n**Why:** Reviewing missed problems helps turn weak spots into strengths.`;
      }
      if (/\b(lesson|grade|skill|quiz|timed|challenge|lab|game)\b/i.test(low)) {
        const prefix = isYesNo ? `**Yes!** ` : '';
        return `${prefix}In **Numora**, students learn about **all subjects, mostly math** through grade-level lessons in the **Skill library** (10 questions per standard lesson), plus **Custom quiz**, a 60-second **Timed challenge**, **Study plan**, **Math Labs**, and **Math Games**.\n\n**Why:** Having lessons, labs, and timed practice together lets you learn a topic, test yourself, and build speed.`;
      }
      return `**Numora** is an interactive learning app where students learn about **all subjects, mostly math**! You can practice grade-level lessons, take custom quizzes and 60-second timed challenges, track streaks and badges, earn **XP** for rewards and hints, review missed problems in your **Mistake notebook**, and use **Numora AI** anytime for step-by-step help.`;
    }
    if (/\b(?:how|why)\b.*\b(?:think|solve|answer|work|are)\b.*\bfast\b|\bso\s+fast\b/i.test(low)) {
      return `I do all my thinking right here in your browser—no waiting on a faraway server! As soon as you hit send, I scan your question, spot the math or topic, and run through the steps in a fraction of a second. ⚡`;
    }
    if (/\b(who are you|what are you|what'?s your name|what is your name|tell me about yourself)\b/i.test(low)) {
      return `I’m **Numora AI**, your math and study partner! I’m here to help you work through everything from quick arithmetic and huge multiplications to algebra, fractions, word problems, and follow-up questions.`;
    }
    if (/\b(how are you|how'?s it going|how do you feel|what'?s up|wassup)\b/i.test(low)) {
      return `I’m doing awesome and ready to think! 😊 What should we tackle next—a tough math problem, a science question, or something else?`;
    }
    if (/\b(who made you|who created you|who built you)\b/i.test(low)) {
      return `I was built for **Numora** to be a fast, friendly AI helper that actually shows the steps and explains *why* an answer works.`;
    }
    if (/\b(what can you do|what do you do|how can you help)\b/i.test(low)) {
      return `I can solve arithmetic (even giant numbers!), fractions, percents, linear & quadratic equations, factoring, geometry, unit conversions, and word problems. I can also quiz you on science, English, history, coding, geography, and art & music—plus I remember our chat so you can ask things like *“why does it equal that?”* or *“now add 5”*!`;
    }
    if (/\b(are you real|are you human|are you a robot|are you an? ai|do you sleep|do you get tired|do you have feelings|are you alive)\b/i.test(low)) {
      return `I’m an AI—no sleep, no coffee breaks, and I never get tired of solving problems! I may not be human, but I’m always here and ready to help you figure things out.`;
    }
    if (/\b(how do you work|how do you think|how do you know)\b/i.test(low)) {
      return `When you send a message, I check if it’s a follow-up to what we just talked about, look for math patterns or equations, and walk through the rules step by step so you can see exactly how the answer is built.`;
    }
    if (/^(?:wow|cool|nice|awesome|amazing|smart|good job|great job|you'?re smart|you are smart|haha+|lol|lmao)[!.\s]*$/i.test(low)) {
      return `Haha, thanks! 😊 Got another tricky question to test me with?`;
    }
    // Catch other yes/no or conversational questions directed at the AI ("do you...", "can you...", "are you...")
    if (/^(?:is|are|am|do|does|did|can|could|will|would|should|have|has|was|were)\s+you\b/i.test(low) && !/\b(solve|calculate|compute|factor|convert|find|evaluate)\b/i.test(low)) {
      const isNegative = /\b(sleep|tired|human|robot|eat|drink|feelings|alive)\b/i.test(low);
      return isNegative
        ? `**No**, I’m an AI—so I don’t sleep, get tired, or have human feelings.\n\n**Why:** I run as software right in your browser, which means I’m always awake and ready to help you with Numora and math questions anytime!`
        : `**Yes!** As **Numora AI**, I’m built to help you with math and anything about Numora.\n\n**Why:** I’m designed to break problems into clear steps, explain *why* answers work, and keep up with your follow-up questions.`;
    }
    return null;
  }

  // Short, true answers about using the app.
  function appHelpAnswer(question) {
    const q = question.toLowerCase();
    if (!/\b(how|where|what|can|change|find|why|help)\b/.test(q)) return null;
    // Two numbers or more means a math problem, even if it is about stickers or games.
    if ((q.match(/\d+/g) || []).length > 1) return null;
    const help = [
      [/\b(log ?out|sign ?out)\b/, 'Press **Log out** at the top of Numora. On this page the button says **Sign out**.'],
      [/\b(log|sign)(ged|ned)?[ -]?(in|up)\b|\bmake an account\b/, 'Press **Log in** at the top of Numora and pick a way to log in, like Google or Microsoft. You stay logged in for **30 days** on that device.'],
      [/\b(nickname|change my name)\b/, 'Open **My space** in the side menu, find **About you**, and type your nickname.'],
      [/\b(theme|dark mode)s?\b/, 'Press **Theme studio** in the side menu. You can pick a theme, make your own, or let themes change with the season or holidays.'],
      [/\bstickers?\b/, 'Go to **My learning** and answer the season question of the day. Each season gives you one sticker a day.'],
      [/\b(daily quests?|chest)\b/, 'Your **Daily quests** are on **My learning**. Finish all of them to open the chest and get **30 XP**.'],
      [/\blab missions?\b/, 'Open a math lab in the side menu, such as **Quadratic & parabola lab**. Under the lab you see **3 missions**. Numora checks them by itself while you change the lab. Each one gives **5 XP** the first time, and there is a hint if you are stuck.'],
      [/\bgame room\b|\b(?:what|which) games\b.*\b(?:play|have|there|numora)\b|\b(tic.?tac.?toe|pair pop|make 24|merge up|mini sudoku|code breaker|boss battle|memory match|number line.?up|balloon pop|number detective|word scramble|word search|word memory|crossword)\b/, 'Open **Game room** in the side menu. It has 17 games: Tic-tac-toe, Make 24, Pair pop, Boss battle, Merge up, Mini sudoku, Code breaker, Memory match, Number line-up, Balloon pop, Number detective, Match up, Word scramble, True or false, Word search, Crossword and Word memory. Under them are 12 more from the other subjects, like Robot path and Capital finder. A win gives **5 XP**, up to 10 wins a day.'],
      [/\b(get|earn|more)\b.*\bxp\b/, 'Each correct answer gives you **10 XP**. The daily puzzle, daily quests and Game room give XP too. You never lose XP for a wrong answer.'],
      [/\b(change|pick|switch)\b.*\bgrade\b/, 'Open the **Skill library** in Numora and pick your grade.']
    ];
    return help.find(([pattern]) => pattern.test(q))?.[1] || null;
  }

  function generalHelpfulAnswer(question) {
    const q = question.trim();
    const clean = q.replace(/[?.!]+$/, '').trim();

    if (/^(hi|hello|hey|yo|sup|good morning|good afternoon|good evening)\b/i.test(q)) {
      return `Hi! I’m Numora AI. Ask me any math problem (arithmetic, fractions, percents, algebra, geometry, statistics, unit conversions) or any general question, and I’ll walk through it step by step.`;
    }
    if (/^(thanks|thank you|thx|ty)\b/i.test(q)) {
      return `You’re welcome! Let me know if you want to try another problem or explore a new topic.`;
    }
    if (/^(why|explain more|tell me more|another example|show another)\b/i.test(q) && lastContext.question) {
      return `Building on **“${lastContext.question}”**:\n\n${numbered([
        'Start from the core rule or relationship in the problem.',
        'Check each intermediate number or assumption one step at a time.',
        'If you want a specific variation (for example, different numbers or a simpler explanation), just type it and I’ll solve it.'
      ])}`;
    }

    const topic = clean.replace(/^(?:what is|what are|who is|who was|define|explain|tell me about)\s+/i, '').trim() || clean;
    return `I’m not sure about **${topic}** yet, and I don’t want to guess.\n\nHere is what I’m good at:\n\n${numbered([
      'Math: try **3/4 + 1/8**, **solve 2x + 3 = 11** or **25% of 80**.',
      'Word problems: type the whole problem, with its numbers.',
      'Other subjects: say **quiz me on science**, or ask about a word from a lesson, like **what is a volcano**.',
      'Numora: ask how to log in, change your nickname, get themes or earn XP.'
    ])}\n\nIf it is a math question, try writing it with numbers and signs.`;
  }
  function extractResultInfo(assistantText) {
    const text = String(assistantText || '');
    const ansMatch = text.match(/Answer:\s*\*\*([^*]+)\*\*/i);
    const rawAns = ansMatch ? ansMatch[1].replace(/\.$/, '').trim() : '';
    const eqMatch = rawAns.match(/([a-z])\s*=\s*(-?\d+(?:\.\d+)?)/i);
    const numMatch = rawAns.match(/-?\d+(?:\.\d+)?(?:\/\d+)?/);
    const steps = text.split('\n').filter(l => /^\d+\.\s+/.test(l.trim()));
    return {
      rawAns,
      varName: eqMatch ? eqMatch[1] : null,
      varVal: eqMatch ? eqMatch[2] : null,
      numVal: eqMatch ? eqMatch[2] : (numMatch ? numMatch[0] : null),
      steps
    };
  }

  function followUpAnswer(q, history) {
    let prevUser = lastContext.question;
    let prevAssistant = lastContext.answer;
    if (Array.isArray(history) && history.length >= 2) {
      for (let i = history.length - 1; i >= 0; i--) {
        if (!prevAssistant && history[i].role === 'assistant') prevAssistant = history[i].text;
        else if (prevAssistant && history[i].role === 'user') { prevUser = history[i].text; break; }
      }
    }
    if (!prevUser || !prevAssistant) return null;

    const info = extractResultInfo(prevAssistant);

    // 1. "Why does it equal that?" / "Why is it equal to that?" / "How did you get that?" / "Prove/check it"
    const isWhyEqual = /\b(why\s+(?:does|did|is|would)\s+(?:it|that|this|the answer)\s+(?:equal|become|give|make)|why\s+is\s+that|how\s+(?:did|do)\s+you\s+get\s+that|prove\s+it|check\s+it|why[\s?.!]*$|why\b.*\b(?:that|this|equals?|answer|\d+)\b)/i.test(q);
    if (isWhyEqual && (q.length < 75 || /\b(that|it|this|equal|answer)\b/i.test(q))) {
      // Equation check by substitution
      if (info.varName && info.varVal && prevUser.includes('=')) {
        const normPrev = normalizeMathText(prevUser);
        const eqIdx = normPrev.indexOf('=');
        const rawL = normPrev.slice(0, eqIdx).split(/\b[a-z]{2,}\b/i).at(-1).replace(/^[^0-9a-z(+\-]+/i, '').trim();
        const rawR = normPrev.slice(eqIdx + 1).split(/\b[a-z]{2,}\b/i)[0].replace(/[^0-9a-z)!]+$/i, '').trim();
        const subL = rawL.replace(new RegExp(`(\\d)(${info.varName})`, 'gi'), '$1*$2').replace(new RegExp(`\\b${info.varName}\\b`, 'gi'), `(${info.varVal})`);
        const subR = rawR.replace(new RegExp(`(\\d)(${info.varName})`, 'gi'), '$1*$2').replace(new RegExp(`\\b${info.varName}\\b`, 'gi'), `(${info.varVal})`);
        const valL = evaluateExpression(subL)?.result;
        const valR = evaluateExpression(subR)?.result;
        if (valL !== undefined && valR !== undefined) {
          return `It equals **${info.varName} = ${info.varVal}** because that is the exact number that balances both sides of **${rawL} = ${rawR}**:\n\n${numbered([
            `Substitute **${info.varName} = ${info.varVal}** into the left side: ${subL} = **${format(valL)}**.`,
            `The right side evaluates to **${format(valR)}**.`,
            `Since **${format(valL)} = ${format(valR)}**, **${info.varName} = ${info.varVal}** is proven true.`
          ])}`;
        }
      }

      // Fraction explanation
      if (/common denominator|fraction/i.test(prevAssistant) && info.rawAns) {
        return `It equals **${info.rawAns}** because fractions must share the same-sized parts (a common denominator) before you can combine them:\n\n${numbered(info.steps.length ? info.steps.map(s => s.replace(/^\d+\.\s+/, '')) : [`Rewriting with a common denominator lets us combine the numerators directly to get ${info.rawAns}.`])}\n\nThat’s why the exact simplified value is **${info.rawAns}**.`;
      }

      // Percent explanation
      if (/%|percent/i.test(prevUser) && info.rawAns) {
        return `It equals **${info.rawAns}** because “percent” means **out of 100**:\n\n${numbered(info.steps.length ? info.steps.map(s => s.replace(/^\d+\.\s+/, '')) : [`Converting the percentage to a decimal (dividing by 100) and multiplying by the base gives ${info.rawAns}.`])}`;
      }

      // General step-by-step math proof
      if (info.rawAns && info.steps.length) {
        return `It equals **${info.rawAns}** because each operation follows the exact rules of math (order of operations / equality) in sequence:\n\n${numbered(info.steps.map(s => s.replace(/^\d+\.\s+/, '')))}\n\nEach step keeps the value unchanged, which is why **${prevUser}** must equal **${info.rawAns}**.`;
      }

      // Non-math / general follow-up "why"
      return `Here’s why, building on **“${prevUser}”**:\n\n${numbered([
        `The key reason comes from the core rule behind ${prevUser.replace(/[?.!]+$/, '')}.`,
        prevAssistant.split('\n')[0].slice(0, 180),
        'If you want me to break down a specific step or test it with an example, just ask!'
      ])}`;
    }

    // 2. Chained calculation on previous numeric result ("now add 5", "multiply that by 2", "double it", "half of that")
    if (info.numVal) {
      const chainOp = q.match(/^(?:now\s+|and\s+|then\s+)?(add|plus|\+|subtract|minus|-|multiply(?:\s+(?:it|that))?\s+by|times|\*|divide(?:\s+(?:it|that))?\s+by|\/)\s+(-?\d+(?:\.\d+)?)/i);
      if (chainOp) {
        const word = chainOp[1].toLowerCase(), num = chainOp[2];
        const sym = /add|plus|\+/.test(word) ? '+' : /subtract|minus|-/.test(word) ? '-' : /multiply|times|\*/.test(word) ? '*' : '/';
        return mathAnswer(`${info.numVal} ${sym} ${num}`);
      }
      if (/\b(double\s+(?:it|that)|multiply\s+(?:it|that)\s+by\s+2)\b/i.test(q)) return mathAnswer(`${info.numVal} * 2`);
      if (/\b(half\s+of\s+(?:it|that)|divide\s+(?:it|that)\s+by\s+2)\b/i.test(q)) return mathAnswer(`${info.numVal} / 2`);
      if (/\bsquare\s+(?:it|that)\b/i.test(q)) return mathAnswer(`(${info.numVal})^2`);

      // 3. "what about 20?" -> swap last number in prevUser
      const whatAbout = q.match(/^(?:what\s+about|how\s+about|now\s+(?:do|try)|try)\s+(-?\d+(?:\.\d+)?)\??$/i);
      if (whatAbout && /\d+(?:\.\d+)?/.test(prevUser)) {
        const updated = prevUser.replace(/(-?\d+(?:\.\d+)?)(?=[^\d]*$)/, whatAbout[1]);
        return mathAnswer(updated);
      }
    }

    return null;
  }

  function answerMore(question, history) {
    const q = String(question || '').trim();
    if (!q) return 'Ask me any math problem or question and I will walk through it step by step.';

    const reply = followUpAnswer(q, history) || appHelpAnswer(q) || mathAnswer(q) || knowledgeAnswer(q) || personalityAnswer(q) || generalHelpfulAnswer(q);
    lastContext = { question: q, topic: q.slice(0, 40), answer: reply };
    return reply;
  }

  answer = answerMore;
  globalThis.numoraEnhancedAnswer = answerMore;
})();
