(() => {
  const content = document.querySelector('#app-content');
  const pageTitle = document.querySelector('#page-title');
  if (!content || !pageTitle) return;

  const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const n = (v, d = 0) => { const x = Number(v); return Number.isFinite(x) ? x : d; };
  const gcd = (a, b) => { a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b)); while (b) [a, b] = [b, a % b]; return a || 1; };
  const fact = k => { k = Math.max(0, Math.min(20, Math.floor(k))); let r = 1; for (let i = 2; i <= k; i++) r *= i; return r; };

  // Multiplying step by step keeps these right for n over 20. Very big answers are shown as about.
  const count = v => (v > Number.MAX_SAFE_INTEGER ? (v === Infinity ? 'too big to show' : `about ${v.toExponential(4)}`) : Math.round(v).toLocaleString());
  const choose = (a, b) => { let r = 1; for (let i = 1; i <= Math.min(b, a - b, 1000); i++) r = r * (a - Math.min(b, a - b) + i) / i; return count(r); };
  const arrange = (a, b) => { let r = 1; for (let i = 0; i < Math.min(b, 1000); i++) r *= a - i; return count(r); };
  // The checklist is daily, so ticks from another day don't count.
  const today = () => new Date().toDateString();
  function readChecks() {
    try { const saved = JSON.parse(localStorage.getItem('numoraDailyChecks') || '{}'); return saved.day === today() && Array.isArray(saved.done) ? saved.done : []; } catch { return []; }
  }

  /* ====== 1–40: 40 MICRO-CALCULATORS & CONVERTERS ====== */
  const microTools = [
    { id: 'sq', cat: 'Arithmetic', name: 'Square & Cube', a: 'x', b: '', fn: a => `x² = ${a * a}, x³ = ${a ** 3}` },
    { id: 'pctchg', cat: 'Arithmetic', name: 'Percent Change', a: 'Old', b: 'New', fn: (a, b) => a ? `${(((b - a) / Math.abs(a)) * 100).toFixed(2)}%` : 'Old ≠ 0' },
    { id: 'tip', cat: 'Finance', name: 'Tip & Split', a: 'Bill ($)', b: 'People', fn: (a, b) => b > 0 ? `15% tip: $${(a * 0.15).toFixed(2)} · $${((a * 1.15) / b).toFixed(2)}/person` : 'People > 0' },
    { id: 'disc', cat: 'Finance', name: 'Discount Price', a: 'Price ($)', b: 'Off (%)', fn: (a, b) => `Final: $${(a * (1 - b / 100)).toFixed(2)} (Save $${(a * b / 100).toFixed(2)})` },
    { id: 'simp', cat: 'Finance', name: 'Simple Interest (t=1yr)', a: 'Principal', b: 'Rate (%)', fn: (a, b) => `Interest: $${(a * (b / 100)).toFixed(2)} · Total: $${(a * (1 + b / 100)).toFixed(2)}` },
    { id: 'comp', cat: 'Finance', name: 'Compound (2 yrs)', a: 'Principal', b: 'Rate (%)', fn: (a, b) => `Total: $${(a * (1 + b / 100) ** 2).toFixed(2)}` },
    { id: 'dst', cat: 'Arithmetic', name: 'Distance (d = r×t)', a: 'Speed', b: 'Time', fn: (a, b) => `Distance = ${(a * b).toFixed(2)}` },
    { id: 'ratio', cat: 'Arithmetic', name: 'Simplify Ratio a:b', a: 'a', b: 'b', fn: (a, b) => { const places = Math.max(...[a, b].map(v => (String(v).split('.')[1] || '').length)), k = 10 ** Math.min(6, places), g = gcd(a * k, b * k); return `${Math.round(a * k / g)} : ${Math.round(b * k / g)}`; } },
    { id: 'prop', cat: 'Algebra', name: 'Proportion a/b = x/100', a: 'a', b: 'b', fn: (a, b) => b ? `x = ${((a / b) * 100).toFixed(2)}` : 'b ≠ 0' },
    { id: 'unitp', cat: 'Finance', name: 'Unit Price ($/qty)', a: 'Price ($)', b: 'Qty', fn: (a, b) => b > 0 ? `$${(a / b).toFixed(3)} per unit` : 'Qty > 0' },
    { id: 'mid', cat: 'Algebra', name: 'Midpoint (0,0)→(x,y)', a: 'x', b: 'y', fn: (a, b) => `(${a / 2}, ${b / 2})` },
    { id: 'dist0', cat: 'Algebra', name: 'Distance (0,0)→(x,y)', a: 'x', b: 'y', fn: (a, b) => `d = ${Math.hypot(a, b).toFixed(3)}` },
    { id: 'slope0', cat: 'Algebra', name: 'Slope (0,0)→(x,y)', a: 'x', b: 'y', fn: (a, b) => a ? `m = ${(b / a).toFixed(3)}` : 'Undefined (vertical)' },
    { id: 'circ', cat: 'Geometry', name: 'Circle Area & Circ.', a: 'Radius r', b: '', fn: a => `A = ${(Math.PI * a * a).toFixed(2)} · C = ${(2 * Math.PI * a).toFixed(2)}` },
    { id: 'tri', cat: 'Geometry', name: 'Triangle Area', a: 'Base', b: 'Height', fn: (a, b) => `Area = ${(0.5 * a * b).toFixed(2)}` },
    { id: 'trap', cat: 'Geometry', name: 'Trapezoid (h=4)', a: 'Base 1', b: 'Base 2', fn: (a, b) => `Area = ${(((a + b) / 2) * 4).toFixed(2)}` },
    { id: 'para', cat: 'Geometry', name: 'Parallelogram Area', a: 'Base', b: 'Height', fn: (a, b) => `Area = ${(a * b).toFixed(2)}` },
    { id: 'cyl', cat: 'Geometry', name: 'Cylinder Volume', a: 'Radius', b: 'Height', fn: (a, b) => `V = ${(Math.PI * a * a * b).toFixed(2)}` },
    { id: 'sph', cat: 'Geometry', name: 'Sphere Volume', a: 'Radius', b: '', fn: a => `V = ${((4 / 3) * Math.PI * a ** 3).toFixed(2)}` },
    { id: 'cone', cat: 'Geometry', name: 'Cone Volume', a: 'Radius', b: 'Height', fn: (a, b) => `V = ${((Math.PI * a * a * b) / 3).toFixed(2)}` },
    { id: 'pyth', cat: 'Geometry', name: 'Hypotenuse √(a²+b²)', a: 'a', b: 'b', fn: (a, b) => `c = ${Math.hypot(a, b).toFixed(3)}` },
    { id: 'ang', cat: 'Geometry', name: 'Comp. & Supp. Angle', a: 'Angle (°)', b: '', fn: a => `Comp: ${90 - a}° · Supp: ${180 - a}°` },
    { id: 'poly', cat: 'Geometry', name: 'Polygon Angle Sum', a: 'Sides n', b: '', fn: a => a >= 3 ? `Sum = ${(Math.floor(a) - 2) * 180}°` : 'n ≥ 3' },
    { id: 'fact', cat: 'Number Theory', name: 'Factorial (n!)', a: 'n (0–20)', b: '', fn: a => a < 0 || a > 20 || a % 1 ? 'n is a whole number from 0 to 20' : `${a}! = ${fact(a).toLocaleString()}` },
    { id: 'ncr', cat: 'Number Theory', name: 'Combinations nCr', a: 'n', b: 'r', fn: (a, b) => { a = Math.floor(a); b = Math.floor(b); return a >= b && b >= 0 ? `C(${a},${b}) = ${choose(a, b)}` : '0 ≤ r ≤ n'; } },
    { id: 'npr', cat: 'Number Theory', name: 'Permutations nPr', a: 'n', b: 'r', fn: (a, b) => { a = Math.floor(a); b = Math.floor(b); return a >= b && b >= 0 ? `P(${a},${b}) = ${arrange(a, b)}` : '0 ≤ r ≤ n'; } },
    { id: 'mod', cat: 'Number Theory', name: 'Modulo (a mod b)', a: 'a', b: 'b', fn: (a, b) => b ? `${a} mod ${b} = ${((a % b) + Math.abs(b)) % Math.abs(b)}` : 'b ≠ 0' },
    { id: 'div', cat: 'Number Theory', name: 'Divisibility Check', a: 'Number', b: '', fn: a => { const x = Math.round(a); const ds = [2,3,4,5,6,9,10].filter(d => x % d === 0); return ds.length ? `Divisible by: ${ds.join(', ')}` : 'Not div. by 2,3,4,5,6,9,10'; } },
    { id: 'prime', cat: 'Number Theory', name: 'Prime Checker', a: 'n', b: '', fn: a => { const x = Math.floor(a); if (x < 2) return 'Not prime'; if (x > 1e12) return 'Try a number up to 1,000,000,000,000'; for (let d = 2; d * d <= x; d++) if (x % d === 0) return `Composite (÷ ${d})`; return `${x} is Prime!`; } },
    { id: 'fib', cat: 'Number Theory', name: 'Fibonacci F(n)', a: 'n (1–40)', b: '', fn: a => { let x = 0, y = 1; const k = Math.max(0, Math.min(40, Math.floor(a))); for (let i = 0; i < k; i++) [x, y] = [y, x + y]; return `F(${k}) = ${x.toLocaleString()}`; } },
    { id: 'bin', cat: 'Conversions', name: 'Decimal → Binary', a: 'Decimal', b: '', fn: a => Math.floor(a).toString(2) },
    { id: 'hex', cat: 'Conversions', name: 'Decimal → Hex', a: 'Decimal', b: '', fn: a => Math.floor(a).toString(16).toUpperCase() },
    { id: 'temp', cat: 'Conversions', name: '°C → °F & K', a: '°C', b: '', fn: a => `${((a * 9) / 5 + 32).toFixed(1)}°F · ${(a + 273.15).toFixed(2)} K` },
    { id: 'mikm', cat: 'Conversions', name: 'Miles → Kilometers', a: 'Miles', b: '', fn: a => `${(a * 1.60934).toFixed(2)} km` },
    { id: 'lbkg', cat: 'Conversions', name: 'Pounds → Kilograms', a: 'Pounds', b: '', fn: a => `${(a * 0.453592).toFixed(2)} kg` },
    { id: 'ftcm', cat: 'Conversions', name: 'Feet → Centimeters', a: 'Feet', b: '', fn: a => `${(a * 30.48).toFixed(2)} cm` },
    { id: 'hmsec', cat: 'Conversions', name: 'Hours & Min → Sec', a: 'Hours', b: 'Minutes', fn: (a, b) => `${Math.round(a * 3600 + b * 60).toLocaleString()} sec` },
    { id: 'fdp', cat: 'Conversions', name: 'Fraction a/b → %', a: 'Num a', b: 'Den b', fn: (a, b) => b ? `${(a / b).toFixed(4)} = ${((a / b) * 100).toFixed(2)}%` : 'b ≠ 0' },
    { id: 'mix', cat: 'Conversions', name: 'Improper a/b → Mixed', a: 'Num a', b: 'Den b', fn: (a, b) => { if (!b) return 'b ≠ 0'; if (a % 1 || b % 1) return 'Use whole numbers'; const sign = a / b < 0 ? '-' : '', top = Math.abs(a), bottom = Math.abs(b), whole = Math.floor(top / bottom), rest = top % bottom, g = gcd(rest, bottom); return rest ? `${sign}${whole ? whole + ' ' : ''}${rest / g}/${bottom / g}` : `${sign}${whole}`; } },
    { id: 'sci', cat: 'Conversions', name: 'Scientific Notation', a: 'Number', b: '', fn: a => a === 0 ? '0' : a.toExponential(3) }
  ];

  /* ====== 41–70: 30 FORMULA & THEOREM BANK ====== */
  const formulas = [
    ['Quadratic Formula', 'x = (-b ± √(b² - 4ac)) / 2a'], ['Slope Formula', 'm = (y₂ - y₁) / (x₂ - x₁)'],
    ['Slope-Intercept', 'y = mx + b'], ['Point-Slope', 'y - y₁ = m(x - x₁)'],
    ['Distance Formula', 'd = √((x₂ - x₁)² + (y₂ - y₁)²)'], ['Midpoint Formula', 'M = ((x₁+x₂)/2, (y₁+y₂)/2)'],
    ['Pythagorean Theorem', 'a² + b² = c²'], ['Circle Area', 'A = πr²'],
    ['Circumference', 'C = 2πr = πd'], ['Triangle Area', 'A = ½bh'],
    ['Trapezoid Area', 'A = ½(b₁ + b₂)h'], ['Cylinder Volume', 'V = πr²h'],
    ['Cone Volume', 'V = ⅓πr²h'], ['Sphere Volume', 'V = ⁴⁄₃πr³'],
    ['Sphere Surface Area', 'SA = 4πr²'], ['Prism Volume', 'V = l × w × h'],
    ['Simple Interest', 'I = P × r × t'], ['Compound Interest', 'A = P(1 + r/n)^(nt)'],
    ['Arithmetic nth Term', 'aₙ = a₁ + (n - 1)d'], ['Geometric nth Term', 'aₙ = a₁ · r^(n - 1)'],
    ['Combinations', 'nCr = n! / (r!(n - r)!)'], ['Permutations', 'nPr = n! / (n - r)!'],
    ['SOH-CAH-TOA', 'sin = O/H, cos = A/H, tan = O/A'], ['Law of Cosines', 'c² = a² + b² - 2ab·cos(C)'],
    ['Law of Sines', 'a/sin(A) = b/sin(B) = c/sin(C)'], ['Z-Score', 'z = (x - μ) / σ'],
    ['Mean (Average)', 'x̄ = (Σx) / n'], ['Percent Change', '% = ((New - Old) / Old) × 100'],
    ['Exponent Product', 'xᵃ · xᵇ = x^(a+b)'], ['Logarithm Rule', 'log_b(x·y) = log_b(x) + log_b(y)']
  ];

  /* ====== 71–80: 10-MODE DAILY CHALLENGES ====== */
  const challengeModes = [
    { id: 'mul', label: '× Sprint', gen: () => { const a = 2 + Math.floor(Math.random() * 11), b = 2 + Math.floor(Math.random() * 11); return [`${a} × ${b}`, a * b]; } },
    { id: 'add', label: '+ Snap', gen: () => { const a = 15 + Math.floor(Math.random() * 75), b = 12 + Math.floor(Math.random() * 65); return [`${a} + ${b}`, a + b]; } },
    { id: 'sub', label: '− Dash', gen: () => { const b = 10 + Math.floor(Math.random() * 40), a = b + 5 + Math.floor(Math.random() * 50); return [`${a} − ${b}`, a - b]; } },
    { id: 'div', label: '÷ Quick', gen: () => { const b = 2 + Math.floor(Math.random() * 11), ans = 2 + Math.floor(Math.random() * 12); return [`${b * ans} ÷ ${b}`, ans]; } },
    { id: 'sq', label: 'Squares', gen: () => { const a = 2 + Math.floor(Math.random() * 14); return [`${a}²`, a * a]; } },
    { id: 'sqrt', label: 'Roots', gen: () => { const a = 2 + Math.floor(Math.random() * 13); return [`√${a * a}`, a]; } },
    { id: 'pow2', label: 'Powers of 2', gen: () => { const a = 1 + Math.floor(Math.random() * 8); return [`2^${a}`, 2 ** a]; } },
    { id: 'pct', label: '10%/50% Pop', gen: () => { const p = [10, 25, 50][Math.floor(Math.random() * 3)], base = (1 + Math.floor(Math.random() * 8)) * 20; return [`${p}% of ${base}`, (p / 100) * base]; } },
    { id: 'dbl', label: 'Double It', gen: () => { const a = 14 + Math.floor(Math.random() * 85); return [`2 × ${a}`, a * 2]; } },
    { id: 'mod', label: 'Remainder', gen: () => { const b = 3 + Math.floor(Math.random() * 7), a = 10 + Math.floor(Math.random() * 40); return [`${a} mod ${b}`, a % b]; } }
  ];

  /* ====== 101–110: 10 COLOR DOTS. They are the button colors from Settings, so the choice is saved. ====== */
  const moods = [
    ['Classic Violet', '#6356eb', 'violet'], ['Ocean Focus', '#2563eb', 'ocean'], ['Forest Calm', '#047857', 'emerald'],
    ['Sunset Energy', '#c2412d', 'coral'], ['Gold Hour', '#8f6200', 'gold'], ['Plum Studio', '#7c3aed', 'plum'],
    ['Sky Bright', '#0369a1', 'sky'], ['Rose Pop', '#e11d48', 'rose'], ['Mint Fresh', '#14b8a6', 'mint'], ['Slate Pro', '#475569', 'slate']
  ];

  /* ====== THE CALCULATORS AND FORMULAS LIVE ON THEIR OWN PAGES ====== */
  const cats = ['All', ...new Set(microTools.map(m => m.cat))];
  let toolCat = 'All', activeTool = microTools[0], toolA = '6', toolB = '4';
  const toolAnswer = () => (String(toolA).trim() === '' || (activeTool.b && String(toolB).trim() === '') ? 'Type a number' : activeTool.fn(n(toolA), n(toolB)));
  const formulaCards = search => formulas.filter(row => row.join(' ').toLowerCase().includes(search)).map(([title, eq]) => `<article class="fp200-formula-card"><strong>${esc(title)}</strong><code>${esc(eq)}</code><button type="button" class="text-link" data-fp200-copy="${esc(eq)}">Copy</button></article>`).join('') || '<p>No formulas match your search.</p>';
  function drawCalculators(box) {
    box.innerHTML = `<h2>Everyday calculators</h2><p>Pick one and type your numbers.</p>
      <div class="fp200-cats" role="group">${cats.map(c => `<button type="button" class="fp-chip ${toolCat === c ? 'active' : ''}" aria-pressed="${toolCat === c}" data-fp200-cat="${c}">${c}</button>`).join('')}</div>
      <div class="fp200-tools-layout">
        <div class="fp200-tool-list">${microTools.filter(m => toolCat === 'All' || m.cat === toolCat).map(m => `<button type="button" class="fp-jump-item ${activeTool === m ? 'active' : ''}" aria-pressed="${activeTool === m}" data-fp200-tool="${m.id}">${esc(m.name)}</button>`).join('')}</div>
        <div class="fp200-tool-runner card">
          <h3>${esc(activeTool.name)}</h3>
          <div class="fp200-runner-inputs">
            <label>${esc(activeTool.a)}<input type="number" step="any" value="${esc(toolA)}" id="fp200-a"></label>
            ${activeTool.b ? `<label>${esc(activeTool.b)}<input type="number" step="any" value="${esc(toolB)}" id="fp200-b"></label>` : ''}
          </div>
          <div class="fp200-runner-out" id="fp200-out" role="status">${esc(toolAnswer())}</div>
        </div>
      </div>`;
  }
  function addBoxes200() {
    const calc = content.querySelector('.calc-lab-page');
    if (calc && !calc.querySelector('.fp200-calcs')) {
      calc.insertAdjacentHTML('beforeend', '<section class="card fp500-box fp200-calcs"></section>');
      drawCalculators(calc.querySelector('.fp200-calcs'));
    }
    const reference = content.querySelector('.math-reference-page');
    if (reference && !reference.querySelector('.fp200-formulas')) {
      const search = (reference.querySelector('#reference-search')?.value || '').trim().toLowerCase();
      reference.insertAdjacentHTML('beforeend', `<section class="card fp500-box fp200-formulas"><h2>Formulas</h2><p>${formulas.length} formulas for every grade. The search box at the top looks here too.</p><div class="fp200-formula-grid">${formulaCards(search)}</div></section>`);
    }
  }
  /* ====== HOME 71–110 ====== */
  let activeModeIdx = 0, modePrompt = '', modeAns = 0, modeSolved = false;
  function pickModeChallenge(idx) {
    activeModeIdx = idx;
    const [p, a] = challengeModes[idx].gen();
    modePrompt = p; modeAns = a; modeSolved = false;
  }
  pickModeChallenge(0);

  const checklistItems = [
    '5-min warm-up', 'Solve 3 questions', 'Check Mistake notebook',
    'Try 1 Math Lab', 'Earn 30 XP', 'Review 1 Flashcard',
    'Write 1 Study Note', 'Reach 80% accuracy', 'Queue 2 lessons', 'Hit Daily Goal'
  ];

  function enhanceHome200() {
    const extras = content.querySelector('.fp-home-extras');
    if (!extras || extras.querySelector('.fp200-organized')) return;
    const completed = Number(localStorage.getItem('numoraCompleted') || 0);
    const accAttempts = Number(localStorage.getItem('numoraAccuracyAttempts') || 0);
    const accCorrect = Number(localStorage.getItem('numoraAccuracyCorrect') || 0);
    const acc = accAttempts ? Math.round((accCorrect / accAttempts) * 100) : 100;
    const xp = Number(localStorage.getItem('numoraXP') || 0);
    const level = window.numoraXpText(Math.floor(xp / 100) + 1);
    const checks = readChecks();

    const baseWidgets = extras.querySelector('.fp-home-widgets');
    const org = document.createElement('section');
    org.className = 'card fp200-organized';
    org.innerHTML = `
      <div class="fp200-org-head">
        <div><span class="eyebrow">DAILY WORKSPACE</span><h2>Practice, Progress &amp; Habits</h2></div>
        <div class="fp200-org-tabs" role="tablist">
          <button type="button" class="secondary-btn active" data-fp200-hometab="practice">⚡ Quick Practice</button>
          <button type="button" class="secondary-btn" data-fp200-hometab="progress">📊 Mastery &amp; XP</button>
          <button type="button" class="secondary-btn" data-fp200-hometab="habits">✅ Checklist &amp; Moods</button>
        </div>
      </div>
      <div class="fp200-org-pane" data-fp200-pane="practice">
        <div class="fp200-pane-grid">
          <div class="fp200-subcard">
            <div class="fp-widget-head"><strong>⚡ Quick challenge</strong><span>${esc(challengeModes[activeModeIdx].label)}</span></div>
            <div class="fp200-mode-pills">${challengeModes.map((m, i) => `<button type="button" class="fp-chip ${i===activeModeIdx?'active':''}" data-fp200-mode="${i}">${esc(m.label)}</button>`).join('')}</div>
            <div class="fp-inline-row" style="margin-top:10px">
              <strong class="fp-warmup-q" id="fp200-mp">${esc(modePrompt)} =</strong>
              <input type="number" step="any" id="fp200-ma" aria-label="Your answer" class="fp-input-sm" placeholder="?">
              <button type="button" class="primary-btn" data-fp200="check-mode">Go (+5 XP)</button>
            </div>
          </div>
          <div class="fp200-subcard fp200-warmup-slot"></div>
        </div>
      </div>
      <div class="fp200-org-pane hidden" data-fp200-pane="progress">
        <div class="fp200-pane-grid fp200-progress-slot"></div>
      </div>
      <div class="fp200-org-pane hidden" data-fp200-pane="habits">
        <div class="fp200-pane-grid">
          <div class="fp200-subcard">
            <div class="fp-widget-head"><strong>🏆 Study checklist</strong><span>${checks.length}/10</span></div>
            <div class="fp200-checklist">${checklistItems.map((it, i) => `<label class="fp200-chk"><input type="checkbox" data-fp200-chk="${i}" ${checks.includes(i)?'checked':''}><span>${esc(it)}</span></label>`).join('')}</div>
          </div>
          <div class="fp200-subcard">
            <div class="fp-widget-head"><strong>🎨 Colors &amp; Rank</strong><span>Lv.${level} · ${acc}%</span></div>
            <div class="fp200-moods">${moods.map(([name, col, id]) => `<button type="button" class="fp200-mood-dot" style="background:${col}" title="${esc(name)}" aria-label="${esc(name)}" aria-pressed="${localStorage.getItem('numoraAccentColor') === id}" data-fp200-mood="${id}"></button>`).join('')}</div>
            <small class="fp-muted">Solved: ${completed} · XP to next lv: ${100 - (xp % 100)}</small>
          </div>
        </div>
      </div>
    `;

    if (baseWidgets) {
      const cards = [...baseWidgets.querySelectorAll('.fp-widget')];
      if (cards[0]) { cards[0].className = 'fp200-subcard'; org.querySelector('.fp200-warmup-slot')?.replaceWith(cards[0]); }
      if (cards[1]) { cards[1].className = 'fp200-subcard'; org.querySelector('.fp200-progress-slot')?.appendChild(cards[1]); }
      if (cards[2]) { cards[2].className = 'fp200-subcard'; org.querySelector('.fp200-progress-slot')?.appendChild(cards[2]); }
      baseWidgets.remove();
    }
    extras.appendChild(org);
  }

  /* ====== PRACTICE 111–145 ====== */
  let combo = 0;
  function enhancePractice200() {
    const shell = content.querySelector('.practice-shell');
    if (!shell || content.querySelector('[data-challenge-time]')) return;
    const input = shell.querySelector('.answer-input');
    if (input && !shell.querySelector('.fp200-sym-bar')) {
      const bar = document.createElement('div');
      bar.className = 'fp200-sym-bar';
      bar.innerHTML = `<span class="fp200-combo" id="fp200-combo">🔥 Combo: ${combo}×</span>`;
      input.after(bar);
    }
    const controls = shell.querySelector('.practice-controls');
    if (controls && !controls.querySelector('[data-fp200="formula-peek"]')) {
      controls.insertAdjacentHTML('beforeend', `<button type="button" class="secondary-btn" data-fp200="formula-peek">📐 Formulas</button>`);
      controls.insertAdjacentHTML('afterend', `<section class="card fp200-peek hidden"><input type="search" id="fp200-peek-search" class="fp-input" placeholder="Search formulas…" aria-label="Search formulas"><div class="fp200-formula-grid">${formulaCards('')}</div></section>`);
    }
  }

  /* ====== SKILL LIBRARY 146–160 ====== */
  function enhanceSkills200() {
    const tools = content.querySelector('.skill-library-tools');
    if (!tools || content.querySelector('.fp200-skill-chips')) return;
    const topics = ['All', 'Add', 'Subtract', 'Multiply', 'Divide', 'Fraction', 'Decimal', 'Percent', 'Ratio', 'Equation', 'Geometry', 'Graph', 'Time', 'Money', 'Pattern'];
    const row = document.createElement('div');
    row.className = 'fp200-skill-chips';
    row.innerHTML = topics.map((tp, i) => `<button type="button" class="fp-chip ${i===0?'active':''}" data-fp200-topic="${tp}">${tp}</button>`).join('');
    tools.after(row);
  }

  /* ====== PROGRESS 161–175 ====== */
  function enhanceProgress200() {
    if (pageTitle.textContent !== 'Progress') return;
    const wrap = content.querySelector('.page-wrap');
    if (!wrap || wrap.querySelector('.fp200-analytics')) return;
    const accAttempts = Number(localStorage.getItem('numoraAccuracyAttempts') || 0);
    const accCorrect = Number(localStorage.getItem('numoraAccuracyCorrect') || 0);
    const pct = accAttempts ? Math.round((accCorrect / accAttempts) * 100) : 0;
    const letter = pct >= 97 ? 'A+' : pct >= 90 ? 'A' : pct >= 80 ? 'B' : pct >= 70 ? 'C' : accAttempts ? 'D' : '—';
    const card = document.createElement('section');
    card.className = 'card fp200-analytics';
    card.innerHTML = `<div><strong>Grade Rating: ${letter}</strong><small>${accCorrect} correct of ${accAttempts} attempts</small></div>
      <button type="button" class="secondary-btn" data-fp200="export-csv">⬇ Export CSV Report</button>`;
    wrap.appendChild(card);
  }

  /* ====== NOTES & FLASHCARDS 176–190 ====== */
  function enhanceNotes200() {
    if (pageTitle.textContent === 'My notes' && !content.querySelector('.fp200-note-templates')) {
      const quick = content.querySelector('.fp-notes-quick');
      if (quick) {
        quick.insertAdjacentHTML('beforeend', `<div class="fp200-note-templates"><span>Templates:</span>
          <button type="button" class="fp-chip" data-fp200-tpl="Slope: m = (y₂-y₁)/(x₂-x₁)">Slope</button>
          <button type="button" class="fp-chip" data-fp200-tpl="Pythagoras: a² + b² = c²">Pythagoras</button>
          <button type="button" class="fp-chip" data-fp200-tpl="Circle: A = πr², C = 2πr">Circle</button>
          <button type="button" class="fp-chip" data-fp200-tpl="Quadratic: x = (-b ± √(b²-4ac)) / 2a">Quadratic</button>
        </div>`);
      }
    }
  }

  function runAll200() {
    addBoxes200();
    enhanceHome200();
    enhancePractice200();
    enhanceSkills200();
    enhanceProgress200();
    enhanceNotes200();
  }
  new MutationObserver(runAll200).observe(content, { childList: true, subtree: true });

  document.addEventListener('click', async e => {
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;

    const act = t.closest('[data-fp200]')?.dataset.fp200;
    if (act === 'formula-peek') { content.querySelector('.fp200-peek')?.classList.toggle('hidden'); return; }
    if (act === 'check-mode') {
      const typed = document.querySelector('#fp200-ma')?.value.trim();
      if (!typed) { window.showToast?.('Type an answer first!'); return; }
      if (!modeSolved && Number(typed) === modeAns) {
        modeSolved = true;
        if (typeof window.setXpBalance === 'function') window.setXpBalance(Number(localStorage.getItem('numoraXP') || 0) + 5, 'Quick challenge');
        window.showToast?.('Correct! +5 XP');
        pickModeChallenge(activeModeIdx);
        document.querySelector('#fp200-mp').textContent = `${modePrompt} =`;
        document.querySelector('#fp200-ma').value = '';
      } else {
        window.showToast?.('Try again!');
      }
      return;
    }
    if (act === 'export-csv') {
      const rows = ['Metric,Value', `User,${localStorage.getItem('numoraUser')||'Guest'}`, `Grade,${localStorage.getItem('numoraGrade')||'Pre-K'}`, `XP,${localStorage.getItem('numoraXP')||0}`, `Completed,${localStorage.getItem('numoraCompleted')||0}`, `Streak,${localStorage.getItem('numoraStreak')||0}`];
      const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'numora-progress.csv'; a.click();
      URL.revokeObjectURL(a.href);
      return;
    }

    const homeTab = t.closest('[data-fp200-hometab]');
    if (homeTab) {
      const targetPane = homeTab.dataset.fp200Hometab;
      document.querySelectorAll('[data-fp200-hometab]').forEach(b => b.classList.toggle('active', b === homeTab));
      document.querySelectorAll('[data-fp200-pane]').forEach(p => p.classList.toggle('hidden', p.dataset.fp200Pane !== targetPane));
      return;
    }
    const catBtn = t.closest('[data-fp200-cat]'), toolBtn = t.closest('[data-fp200-tool]');
    if (catBtn || toolBtn) {
      const box = t.closest('.fp200-calcs'), scroll = box.querySelector('.fp200-tool-list').scrollTop;
      if (catBtn) { toolCat = catBtn.dataset.fp200Cat; if (toolCat !== 'All' && activeTool.cat !== toolCat) activeTool = microTools.find(m => m.cat === toolCat); }
      else activeTool = microTools.find(m => m.id === toolBtn.dataset.fp200Tool);
      drawCalculators(box);
      if (toolBtn) box.querySelector('.fp200-tool-list').scrollTop = scroll;
      box.querySelector(catBtn ? `[data-fp200-cat="${toolCat}"]` : `[data-fp200-tool="${activeTool.id}"]`).focus({ preventScroll: true });
      return;
    }    const copyBtn = t.closest('[data-fp200-copy]');
    if (copyBtn) { try { await navigator.clipboard.writeText(copyBtn.dataset.fp200Copy); window.showToast?.('Formula copied!'); } catch {} return; }

    const modeBtn = t.closest('[data-fp200-mode]');
    if (modeBtn) {
      pickModeChallenge(Number(modeBtn.dataset.fp200Mode));
      document.querySelectorAll('[data-fp200-mode]').forEach((b, i) => b.classList.toggle('active', i === activeModeIdx));
      const mp = document.querySelector('#fp200-mp');
      if (mp) mp.textContent = `${modePrompt} =`;
      return;
    }

    const moodBtn = t.closest('[data-fp200-mood]');
    if (moodBtn) {
      window.numoraPickAccent?.(moodBtn.dataset.fp200Mood);
      document.querySelectorAll('[data-fp200-mood]').forEach(dot => dot.setAttribute('aria-pressed', String(dot === moodBtn)));
      return;
    }


    const topicBtn = t.closest('[data-fp200-topic]');
    if (topicBtn) {
      document.querySelectorAll('[data-fp200-topic]').forEach(b => b.classList.toggle('active', b === topicBtn));
      const s = document.querySelector('#skill-search');
      if (s) {
        s.value = topicBtn.dataset.fp200Topic === 'All' ? '' : topicBtn.dataset.fp200Topic;
        s.dispatchEvent(new Event('input', { bubbles: true }));
      }
      return;
    }

    const tplBtn = t.closest('[data-fp200-tpl]');
    if (tplBtn) {
      const inp = document.querySelector('#fp-quick-note-in');
      if (inp) { inp.value = tplBtn.dataset.fp200Tpl; inp.focus(); }
      return;
    }

    if (t.closest('.practice-shell .check-btn') && !content.querySelector('[data-challenge-time]')) {
      setTimeout(() => {
        const fb = content.querySelector('.practice-shell .feedback');
        if (!fb) return;
        if (fb.classList.contains('success')) combo++;
        else if (fb.classList.contains('error')) combo = 0;
        const cEl = document.querySelector('#fp200-combo');
        if (cEl) cEl.textContent = `🔥 Combo: ${combo}×`;
      }, 0);
    }
  });

  document.addEventListener('change', e => {
    const t = e.target;
    if (t instanceof HTMLInputElement && t.dataset.fp200Chk !== undefined) {
      const idx = Number(t.dataset.fp200Chk);
      let checks = readChecks();
      if (t.checked && !checks.includes(idx)) checks.push(idx);
      if (!t.checked) checks = checks.filter(x => x !== idx);
      localStorage.setItem('numoraDailyChecks', JSON.stringify({ day: today(), done: checks }));
      const counter = t.closest('.fp200-subcard')?.querySelector('.fp-widget-head span');
      if (counter) counter.textContent = `${checks.length}/10`;
      window.saveCurrentAccountProgress?.();
    }
  });

  document.addEventListener('input', e => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement)) return;
    if (t.id === 'fp200-a' || t.id === 'fp200-b') {
      if (t.id === 'fp200-a') toolA = t.value; else toolB = t.value;
      const out = document.querySelector('#fp200-out');
      if (out) out.textContent = toolAnswer();
    } else if (t.id === 'reference-search' || t.id === 'fp200-peek-search') {
      const grid = (t.id === 'reference-search' ? content : t.parentElement).querySelector('.fp200-formula-grid');
      if (grid) grid.innerHTML = formulaCards(t.value.trim().toLowerCase());
    }
  });
  runAll200();
})();
