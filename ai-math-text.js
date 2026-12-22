// Gemini sometimes writes math as LaTeX, like $10 \times \frac{1}{2}$.
// numoraCleanMath turns that into plain math people can read: 10 × 1/2.
(() => {
  const SYMBOLS = {
    times: '×', div: '÷', cdot: '·', ast: '*', pm: '±', mp: '∓', neq: '≠', ne: '≠', leq: '≤', le: '≤', geq: '≥', ge: '≥', lt: '<', gt: '>',
    approx: '≈', equiv: '≡', cong: '≅', sim: '~', propto: '∝', infty: '∞', degree: '°', circ: '°', angle: '∠', triangle: '△', perp: '⊥', parallel: '∥',
    pi: 'π', theta: 'θ', alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', lambda: 'λ', mu: 'μ', rho: 'ρ', sigma: 'σ', Sigma: 'Σ', phi: 'φ', omega: 'ω', Omega: 'Ω',
    sum: 'Σ', prod: 'Π', int: '∫', partial: '∂', to: '→', rightarrow: '→', Rightarrow: '⇒', implies: '⇒', leftarrow: '←', iff: '⇔', therefore: '∴', because: '∵',
    in: '∈', notin: '∉', subset: '⊂', cup: '∪', cap: '∩', emptyset: '∅', ldots: '…', cdots: '…', dots: '…', vdots: '⋮', mid: '|', vert: '|', prime: '′', checkmark: '✓', quad: ' ', qquad: ' '
  };
  // These are only ever math, so they are safe to fix outside $...$ too.
  const BARE = /\\(?:d?frac|tfrac|sqrt|times|div|cdot|boxed|neq|leq|geq|approx|pi|pm|degree|text)(?![a-zA-Z])/;
  const UP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻', n: 'ⁿ', x: 'ˣ' };
  const DOWN = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', '+': '₊', '-': '₋' };

  const small = (text, map) => [...text].every(c => map[c]) ? [...text].map(c => map[c]).join('') : '';
  const group = text => (/^[-−]?[^\s+\-−±×÷·*/=]+$/.test(text.trim()) ? text.trim() : `(${text.trim()})`);

  function power(raw) {
    const text = raw.trim();
    if (!text) return '';
    if (/^(\\circ|°|\\degree)$/.test(text)) return '°';
    if (/^(\\prime|′)$/.test(text)) return '′';
    if (/^(st|nd|rd|th)$/.test(text)) return text;
    return small(text, UP) || (text.length === 1 ? `^${text}` : `^(${text})`);
  }
  const below = raw => small(raw.trim(), DOWN) || (raw.trim().length === 1 ? `_${raw.trim()}` : `_(${raw.trim()})`);

  function fraction(before, top, bottom, after) {
    const value = `${group(top)}/${group(bottom)}`;
    if (/\d/.test(before)) return `${before} ${value}${after}`;
    return /[a-zA-Z\d(\\]/.test(after) ? `${before}(${value})${after}` : `${before}${value}${after}`;
  }

  function plain(source) {
    let text = source
      .replace(/\\begin\{array\}\{[^}]*\}|\\(?:begin|end)\{[^}]*\}/g, '')
      .replace(/\\\\(?:\[[^\]]*\])?/g, '\n').replace(/\\hline/g, '').replace(/(^|[^\\])&/g, '$1')
      .replace(/\\\{/g, '\uE001').replace(/\\\}/g, '\uE002')
      .replace(/\\(?:left|right|big|Big|bigg|Bigg)(?![a-zA-Z])\s*\.?/g, '')
      .replace(/\\(?:displaystyle|textstyle|limits)(?![a-zA-Z])/g, '')
      .replace(/\\([dt])frac(?![a-zA-Z])/g, '\\frac')
      .replace(/\\frac\s*(\d)\s*(\d)/g, '\\frac{$1}{$2}')
      .replace(/\{,\}/g, ',').replace(/\\!/g, '').replace(/\\[,;: ]/g, ' ').replace(/\\([%#&_])/g, '$1');
    // Work from the innermost braces outwards until nothing changes.
    for (let i = 0, last = ''; i < 30 && text !== last; i++) {
      last = text;
      text = text
        .replace(/\\(?:text|textbf|textit|mathrm|mathbf|mathit|mathsf|mathbb|operatorname|boxed|underline|cancel|bcancel)\*?\s*\{([^{}]*)\}/g, '$1')
        .replace(/\\overline\s*\{([^{}]*)\}/g, (_, inner) => [...inner].map(c => `${c}\u0305`).join(''))
        .replace(/\\(?:bar|vec|hat)\s*\{([^{}]*)\}/g, '$1')
        .replace(/\\sqrt\s*\[([^\]]*)\]\s*\{([^{}]*)\}/g, (_, root, inner) => `${root.trim() === '3' ? '∛' : root.trim() === '4' ? '∜' : `${small(root.trim(), UP) || root}√`}${group(inner)}`)
        .replace(/\\sqrt\s*\{([^{}]*)\}/g, (_, inner) => `√${group(inner)}`)
        .replace(/\^\s*\{([^{}]*)\}/g, (_, inner) => power(inner))
        .replace(/_\s*\{([^{}]*)\}/g, (_, inner) => below(inner))
        .replace(/(.?)\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}(\s*.?)/g, (_, before, top, bottom, after) => fraction(before, top, bottom, after));
    }
    return text
      .replace(/\^\s*(\\[a-zA-Z]+|[^\s({])/g, (_, inner) => power(inner))
      .replace(/_(\d)/g, (_, digit) => DOWN[digit])
      .replace(/\\([a-zA-Z]+)/g, (_, name) => (Object.hasOwn(SYMBOLS, name) ? SYMBOLS[name] : name))
      .replace(/[{}]/g, '').replace(/\uE001/g, '{').replace(/\uE002/g, '}')
      .replace(/[ \t]{2,}/g, ' ').replace(/ *\n */g, '\n').trim();
  }

  window.numoraCleanMath = function (value) {
    const kept = [];
    const keep = text => `\uE000${kept.push(text) - 1}\uE000`;
    let text = String(value ?? '')
      .replace(/```[\s\S]*?```|`[^`\n]+`/g, keep) // code stays exactly as written
      .replace(/\\\$/g, () => keep('$'))
      .replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g, (_, a, b, c) => plain(a ?? b ?? c))
      // Money such as "$5 and $10" is left alone: math has no space just inside the $ signs.
      .replace(/\$([^\s$](?:[^$\n]*[^\s$])?)\$(?!\d)/g, (_, inner) => plain(inner));
    text = text.split('\n').map(line => (BARE.test(line) ? line.match(/^\s*/)[0] + plain(line) : line)).join('\n')
      .replace(/^[ \t]*(?:\*{3,}|-{3,}|_{3,})[ \t]*$/gm, '')
      .replace(/^#{1,6}[ \t]+(.+)$/gm, (_, title) => `**${title.replace(/\*\*/g, '').trim()}**`)
      .replace(/^([ \t]*)\*[ \t]+/gm, '$1• ')
      .replace(/\n{3,}/g, '\n\n');
    while (/\uE000\d+\uE000/.test(text)) text = text.replace(/\uE000(\d+)\uE000/g, (_, i) => kept[i]);
    return text.trim();
  };
})();
