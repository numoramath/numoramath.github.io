(() => {
  const content = document.querySelector('#app-content');
  const pageTitle = document.querySelector('#page-title');
  if (!content || !pageTitle) return;

  const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const num = (v, d = 0) => { const x = Number(v); return Number.isFinite(x) ? x : d; };

  /* ====== 1–120: 120 INTERACTIVE UNIT & MATH CONVERTERS (12 GROUPS × 10) ====== */
  const tidy = v => String(Number(v.toPrecision(8)));
  // Clean up answers like 0.30000000000000004, and tan(90°), which has no value.
  const solve = (s, a, b) => {
    const out = s.run(a, b);
    if (s.topic === 'Trig' && /= (-?\d{10,}\.\d+|-?Infinity|NaN)$/.test(out)) return out.replace(/= .*$/, '= no value');
    return out.replace(/-?\d+\.\d{7,}(e[+-]\d+)?/g, text => tidy(Number(text)));
  };
  const convGroups = {
    'Length': [['m → cm', 100, 'cm'], ['cm → mm', 10, 'mm'], ['km → m', 1000, 'm'], ['mi → km', 1.60934, 'km'], ['ft → in', 12, 'in'], ['yd → ft', 3, 'ft'], ['in → cm', 2.54, 'cm'], ['ft → m', 0.3048, 'm'], ['yd → m', 0.9144, 'm'], ['mi → ft', 5280, 'ft']],
    'Mass': [['kg → g', 1000, 'g'], ['g → mg', 1000, 'mg'], ['lb → oz', 16, 'oz'], ['kg → lb', 2.20462, 'lb'], ['lb → g', 453.592, 'g'], ['ton → lb', 2000, 'lb'], ['t → kg', 1000, 'kg'], ['oz → g', 28.3495, 'g'], ['mg → µg', 1000, 'µg'], ['st → lb', 14, 'lb']],
    'Volume': [['L → mL', 1000, 'mL'], ['gal → qt', 4, 'qt'], ['qt → pt', 2, 'pt'], ['pt → cup', 2, 'cup'], ['cup → fl oz', 8, 'fl oz'], ['gal → L', 3.78541, 'L'], ['tbsp → tsp', 3, 'tsp'], ['m³ → L', 1000, 'L'], ['cup → mL', 236.588, 'mL'], ['L → fl oz', 33.814, 'fl oz']],
    'Area': [['m² → cm²', 10000, 'cm²'], ['km² → m²', 1e6, 'm²'], ['ft² → in²', 144, 'in²'], ['yd² → ft²', 9, 'ft²'], ['acre → ft²', 43560, 'ft²'], ['ha → m²', 10000, 'm²'], ['mi² → acre', 640, 'acre'], ['m² → ft²', 10.7639, 'ft²'], ['cm² → mm²', 100, 'mm²'], ['ha → acre', 2.47105, 'acre']],
    'Speed': [['m/s → km/h', 3.6, 'km/h'], ['km/h → mph', 0.621371, 'mph'], ['mph → km/h', 1.60934, 'km/h'], ['mph → ft/s', 1.46667, 'ft/s'], ['knot → mph', 1.15078, 'mph'], ['m/s → mph', 2.23694, 'mph'], ['Mach → m/s', 343, 'm/s'], ['km/min → km/h', 60, 'km/h'], ['cm/s → m/s', 0.01, 'm/s'], ['ft/s → m/s', 0.3048, 'm/s']],
    'Time': [['min → sec', 60, 'sec'], ['hr → min', 60, 'min'], ['hr → sec', 3600, 'sec'], ['day → hr', 24, 'hr'], ['wk → day', 7, 'day'], ['yr → day', 365, 'day'], ['yr → wk', 52.1429, 'wk'], ['day → min', 1440, 'min'], ['sec → ms', 1000, 'ms'], ['decade → yr', 10, 'yr']],
    'Angles': [['deg → rad', Math.PI / 180, 'rad'], ['rad → deg', 180 / Math.PI, '°'], ['turn → deg', 360, '°'], ['deg → arcmin', 60, '′'], ['arcmin → arcsec', 60, '″'], ['grad → deg', 0.9, '°'], ['deg → grad', 1 / 0.9, 'grad'], ['turn → rad', 2 * Math.PI, 'rad'], ['right ∠ → deg', 90, '°'], ['pi-rad → deg', 180, '°']],
    'Data': [['KB → B', 1024, 'B'], ['MB → KB', 1024, 'KB'], ['GB → MB', 1024, 'MB'], ['TB → GB', 1024, 'GB'], ['B → bit', 8, 'bit'], ['KB → bit', 8192, 'bit'], ['Mbps → KB/s', 125, 'KB/s'], ['GB → KB', 1048576, 'KB'], ['PB → TB', 1024, 'TB'], ['nibble → bit', 4, 'bit']],
    'Energy': [['kJ → J', 1000, 'J'], ['kcal → cal', 1000, 'cal'], ['cal → J', 4.184, 'J'], ['kWh → kJ', 3600, 'kJ'], ['BTU → J', 1055.06, 'J'], ['eV → J', 1.602e-19, 'J'], ['Wh → J', 3600, 'J'], ['MJ → kJ', 1000, 'kJ'], ['kcal → J', 4184, 'J'], ['hp·hr → kWh', 0.7457, 'kWh']],
    'Pressure': [['atm → kPa', 101.325, 'kPa'], ['bar → kPa', 100, 'kPa'], ['atm → psi', 14.6959, 'psi'], ['kPa → Pa', 1000, 'Pa'], ['bar → psi', 14.5038, 'psi'], ['mmHg → Pa', 133.322, 'Pa'], ['atm → mmHg', 760, 'mmHg'], ['MPa → bar', 10, 'bar'], ['psi → kPa', 6.89476, 'kPa'], ['torr → Pa', 133.322, 'Pa']],
    'Ratios': [['dec → %', 100, '%'], ['% → dec', 0.01, ''], ['ppm → %', 0.0001, '%'], ['% → ppm', 10000, 'ppm'], ['ppb → ppm', 0.001, 'ppm'], ['dozen → units', 12, 'units'], ['gross → units', 144, 'units'], ['score → units', 20, 'units'], ['ream → sheets', 500, 'sheets'], ['pair → units', 2, 'units']],
    'Power': [['kW → W', 1000, 'W'], ['MW → kW', 1000, 'kW'], ['hp → W', 745.7, 'W'], ['kW → hp', 1.34102, 'hp'], ['GW → MW', 1000, 'MW'], ['W → mW', 1000, 'mW'], ['BTU/hr → W', 0.29307, 'W'], ['J/s → W', 1, 'W'], ['kW → BTU/hr', 3412.14, 'BTU/hr'], ['cal/s → W', 4.184, 'W']]
  };

  /* ====== 121–240: 120 INSTANT MATH SOLVERS (12 TOPICS × 10) ====== */
  const solverTopics = ['Arithmetic', 'Fractions', 'Decimals', 'Percents', 'Algebra', 'Geometry', 'Trig', 'Calculus', 'Stats', 'Number Theory', 'Combinatorics', 'Sequences'];
  const solvers = [];
  solverTopics.forEach((topic, tIdx) => {
    for (let j = 1; j <= 10; j++) {
      const id = tIdx * 10 + j;
      solvers.push({
        id: `s${id}`,
        topic,
        name: `${120 + id}. ${topic} Tool #${j}`,
        run(a, b) {
          const whole = Math.max(0, Math.floor(a)), dash = '—';
          if (topic === 'Arithmetic') return [`a + b = ${a+b}`, `a − b = ${a-b}`, `a × b = ${a*b}`, `a ÷ b = ${b?(a/b).toFixed(2):dash}`, `a² = ${a*a}`, `b² = ${b*b}`, `2a + b = ${2*a+b}`, `a² + b² = ${a*a+b*b}`, `Average: ${((a+b)/2).toFixed(2)}`, `How far apart: ${Math.abs(a-b)}`][j-1];
          if (topic === 'Fractions') {
            if (!b) return 'The bottom number can’t be 0';
            const gcd = (x, y) => (y ? gcd(y, x % y) : x), g = a % 1 || b % 1 ? 1 : (Math.abs(gcd(a, b)) || 1) * Math.sign(b);
            return [`${a}/${b} = ${(a/b).toFixed(4)}`, `${a}/${b} = ${((a/b)*100).toFixed(1)}%`, `Simplest form: ${b/g === 1 ? a/g : `${a/g}/${b/g}`}`, `Upside down: ${a ? `${b}/${a}` : dash}`, `Doubled: ${2*a}/${b}`, `Half: ${a}/${2*b}`, `Squared: ${a*a}/${b*b}`, `Plus 1: ${a+b}/${b}`, `Minus 1: ${a-b}/${b}`, `Times 3: ${3*a}/${b}`][j-1];
          }
          if (topic === 'Decimals') return [`Rounded to 1 place: ${a.toFixed(1)}`, `Rounded to 2 places: ${a.toFixed(2)}`, `a × 10 = ${(a*10).toFixed(2)}`, `a × 100 = ${(a*100).toFixed(2)}`, `a ÷ 10 = ${(a/10).toFixed(4)}`, `a ÷ 100 = ${(a/100).toFixed(4)}`, `Rounded down: ${Math.floor(a)}`, `Rounded up: ${Math.ceil(a)}`, `Part after the point: ${Math.abs(a%1).toFixed(3)}`, `Distance from 0: ${Math.abs(a)}`][j-1];
          if (topic === 'Percents') return [`${a}% of ${b} = ${((a/100)*b).toFixed(2)}`, `${b} + ${a}% = ${(b*(1+a/100)).toFixed(2)}`, `${b} − ${a}% = ${(b*(1-a/100)).toFixed(2)}`, b ? `${a} is ${((a/b)*100).toFixed(1)}% of ${b}` : `${a} ÷ 0 = ${dash}`, `10% of ${b} = ${(b*0.1).toFixed(2)}`, `15% of ${b} = ${(b*0.15).toFixed(2)}`, `20% of ${b} = ${(b*0.2).toFixed(2)}`, `25% of ${b} = ${(b*0.25).toFixed(2)}`, `50% of ${b} = ${(b*0.5).toFixed(2)}`, `75% of ${b} = ${(b*0.75).toFixed(2)}`][j-1];
          if (topic === 'Algebra') return [`If ax + b = 0: x = ${a?(-b/a).toFixed(2):dash}`, `If x + a = b: x = ${b-a}`, `If ax = b: x = ${a?(b/a).toFixed(2):dash}`, `(a + b)² = ${(a+b)**2}`, `(a − b)² = ${(a-b)**2}`, `a² − b² = ${a*a-b*b}`, `Slope from (0, 0) to (a, b): ${a?(b/a).toFixed(2):dash}`, `Halfway from (0, 0) to (a, b): (${a/2}, ${b/2})`, `2a + 3b = ${2*a+3*b}`, `a³ + b³ = ${a**3+b**3}`][j-1];
          if (topic === 'Geometry') return a < 0 || b < 0 ? 'Use numbers that are 0 or more' : [`Rectangle area: ${a*b}`, `Rectangle perimeter: ${2*(a+b)}`, `Triangle area: ${(0.5*a*b).toFixed(2)}`, `Right triangle’s longest side: ${Math.hypot(a,b).toFixed(2)}`, `Circle area, radius a: ${(Math.PI*a*a).toFixed(2)}`, `Around a circle, radius a: ${(2*Math.PI*a).toFixed(2)}`, `Cube volume, side a: ${a**3}`, `Sphere volume, radius a: ${((4/3)*Math.PI*a**3).toFixed(2)}`, `Cylinder volume, radius a, height b: ${(Math.PI*a*a*b).toFixed(2)}`, `Cone volume, radius a, height b: ${((Math.PI*a*a*b)/3).toFixed(2)}`][j-1];
          if (topic === 'Trig') { const rad = a * Math.PI / 180; return [`sin(${a}°) = ${Math.sin(rad).toFixed(4)}`, `cos(${a}°) = ${Math.cos(rad).toFixed(4)}`, `tan(${a}°) = ${Math.tan(rad).toFixed(4)}`, `csc(${a}°) = ${(1/Math.sin(rad)).toFixed(3)}`, `sec(${a}°) = ${(1/Math.cos(rad)).toFixed(3)}`, `cot(${a}°) = ${(1/Math.tan(rad)).toFixed(3)}`, `sin(${2*a}°) = ${Math.sin(2*rad).toFixed(4)}`, `In radians: ${rad.toFixed(4)}`, `90° − ${a}° = ${90-a}°`, `sin² + cos² = 1`][j-1]; }
          if (topic === 'Calculus') return [`d/dx(${a}x²) at x = ${b}: ${2*a*b}`, `d/dx(${a}x³) at x = ${b}: ${3*a*b*b}`, `∫₀^${b} ${a}x dx = ${(0.5*a*b*b).toFixed(2)}`, `∫₀^${b} x² dx = ${((b**3)/3).toFixed(2)}`, `Average change of x² from a to b: ${a+b}`, `Slope of x² at x = ${a}: ${2*a}`, `e^${a} ≈ ${Math.abs(Math.exp(a)) < 1e12 ? Number(Math.exp(a).toPrecision(8)) : Math.exp(a) === Infinity ? '∞' : Math.exp(a).toExponential(4)}`, `ln(${a}) = ${a > 0 ? Math.log(a).toFixed(3) : dash}`, `cos(${a}°) = ${Math.cos(a*Math.PI/180).toFixed(3)}`, `Area under y = ${a} from 0 to ${b}: ${a*b}`][j-1];
          if (topic === 'Stats') return [`Mean: ${(a+b)/2}`, `Range: ${Math.abs(a-b)}`, `Sum: ${a+b}`, `Biggest: ${Math.max(a,b)}`, `Smallest: ${Math.min(a,b)}`, `Variance: ${(((a-b)/2)**2).toFixed(2)}`, `Standard deviation: ${Math.abs((a-b)/2).toFixed(2)}`, `Geometric mean: ${a>=0&&b>=0?Math.sqrt(a*b).toFixed(2):dash}`, `Harmonic mean: ${a>0&&b>0?((2*a*b)/(a+b)).toFixed(2):dash}`, `Z-score of a, with mean b and spread 1: ${a-b}`][j-1];
          if (topic === 'Number Theory') {
            const isWhole = Number.isInteger(a) && Number.isInteger(b), size = Math.abs(a);
            if (!isWhole) return 'Use whole numbers here';
            const prime = size > 1 && size <= 1e9 && !Array.from({ length: Math.floor(Math.sqrt(size)) - 1 }, (_, i) => i + 2).some(d => size % d === 0);
            return [`Remainder of a ÷ b: ${b?((a%b)+Math.abs(b))%Math.abs(b):dash}`, `a is: ${a%2===0?'Even':'Odd'}`, `a + b is: ${(a+b)%2===0?'Even':'Odd'}`, `Is a prime? ${size > 1e9 ? dash : a > 1 && prime ? 'Yes' : 'No'}`, `Next multiple of 5: ${Math.floor(a/5)*5+5}`, `Next multiple of 10: ${Math.floor(a/10)*10+10}`, `Factors of a: ${a>0&&a<=10000?Array.from({length:a},(_,i)=>i+1).filter(x=>a%x===0).join(', '):dash}`, `Add 1 up to a: ${a>0?(a*(a+1))/2:dash}`, `Last digit of a²: ${size <= 9e7 ? (a*a)%10 : dash}`, `Which is bigger? ${a>b?'a':a<b?'b':'They are equal'}`][j-1];
          }
          if (topic === 'Combinatorics') return [`Groups you can make from ${Math.min(15,whole)} things: ${2**Math.min(15,whole)}`, `Pairs from ${whole} things: ${(whole*(whole-1))/2}`, `Handshakes between ${whole} people: ${(whole*(whole-1))/2}`, `Ways ${Math.min(4,Math.max(1,whole))} dice can land: ${6**Math.min(4,Math.max(1,whole))}`, `Ways ${Math.min(10,Math.max(1,whole))} coins can land: ${2**Math.min(10,Math.max(1,whole))}`, `Outfits with a shirts and b pants: ${whole*Math.max(0,Math.floor(b))}`, 'Chance of doubles on 2 dice: 1/6', 'Chance of a total of 7 on 2 dice: 1/6', 'Ways to line up 3 things: 6', 'Ways to line up 4 things: 24'][j-1];
          return [`Start at ${a}, add ${b} each time. 5th number: ${a+4*b}`, `Start at ${a}, times ${b} each time. 3rd number: ${a*(b**2)}`, `Triangular number ${whole}: ${(whole*(whole+1))/2}`, `Square number ${whole}: ${whole**2}`, `Cube number ${whole}: ${whole**3}`, `Add 1 up to 5: 15`, `Add 1 up to 10: 55`, `Add 1 up to 100: 5050`][j-1] || '';
        }
      });
    }
  });

  /* ====== 241–340: 100 GLOSSARY TERMS. The words are in math-glossary.js, in both languages. ====== */
  const glossary = window.numoraGlossary || { topics: { Arithmetic: [] } };
  const glossaryBranches = glossary.topics;
  const es = () => localStorage.getItem('numoraLanguage') === 'es';

  /* ====== MENTAL DRILLS ====== */
  const drillTiers = ['Adding', 'Taking away', 'Times', 'Find x', 'Area', 'Squares'];
  function makeDrill(kind) {
    const t = drillTiers.indexOf(kind), a = 2 + Math.floor(Math.random() * (6 + t * 5)), b = 2 + Math.floor(Math.random() * (6 + t * 4));
    return [[`${a} + ${b} = ?`, a + b], [`${a + b} − ${b} = ?`, a], [`${a} × ${b} = ?`, a * b], [`x + ${a} = ${a + b}. What is x?`, b], [`A rectangle is ${a} by ${b}. What is its area?`, a * b], [`${a}² + ${b} = ?`, a * a + b]][t];
  }
  /* ====== EACH TOOL LIVES ON ITS OWN PAGE ====== */
  let convGroup = 'Length', convVal = '10';
  let solverTopic = 'Arithmetic', sA = '12', sB = '4';
  let glossBranch = 'Arithmetic', glossSearch = '';
  let drillTier = drillTiers[0], drill = makeDrill(drillTier), drillNote = 'Pick a kind and type the answer.';

  const chips = (list, on, name) => `<div class="fp200-cats" role="group">${list.map(x => `<button type="button" class="fp-chip ${x === on ? 'active' : ''}" aria-pressed="${x === on}" data-fp500-${name} data-pick="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
  const answers = {
    conv: () => convGroups[convGroup].map(([name, times, unit]) => `<div><small>${esc(name)}</small><strong>${esc(tidy(num(convVal) * times))}${unit ? ` ${esc(unit)}` : ''}</strong></div>`).join(''),
    solv: () => [...new Set(solvers.filter(s => s.topic === solverTopic).map(s => solve(s, num(sA), num(sB))))].filter(Boolean).map(text => `<div><strong>${esc(text)}</strong></div>`).join(''),
    glos: () => {
      // A search on the page looks through every topic. Words that already have a card above are left out.
      const above = new Set([...content.querySelectorAll('.vocabulary-card h2, .vocabulary-card h3, .vocabulary-card strong')].map(x => x.textContent.trim().toLowerCase()));
      const list = glossSearch ? Object.values(glossaryBranches).flat().filter(w => `${w.term} ${w.clue} ${w.es} ${w.clueEs}`.toLowerCase().includes(glossSearch)) : glossaryBranches[glossBranch];
      return list.filter(w => !above.has(w.term.toLowerCase()) && !above.has(w.es?.toLowerCase())).map(w => `<div translate="no"><strong>${esc(es() ? w.es : w.term)}</strong><small>${esc(es() ? w.clueEs : w.clue)}</small></div>`).join('') || '<p>No words here match your search.</p>';
    }
  };
  const boxes = {
    conv: { page: '.unit-converter-page', html: () => `<h2>More units</h2><p>Type a number to change it into ten units at once.</p>${chips(Object.keys(convGroups), convGroup, 'cg')}<div class="fp500-inputs"><label>Your number<input type="number" step="any" id="fp500-cv" value="${esc(convVal)}"></label></div><div class="fp500-answers" data-fp500-out="conv">${answers.conv()}</div>` },
    solv: { page: '.calc-lab-page', html: () => `<h2>Quick solvers</h2><p>Pick a topic and type two numbers. Every answer shows up at once.</p>${chips(solverTopics, solverTopic, 'st')}<div class="fp500-inputs"><label>a<input type="number" step="any" id="fp500-sa" value="${esc(sA)}"></label><label>b<input type="number" step="any" id="fp500-sb" value="${esc(sB)}"></label></div><div class="fp500-answers" data-fp500-out="solv">${answers.solv()}</div>` },
    glos: { page: '.math-vocabulary-page', html: () => `<h2>More math words</h2><p>Pick a topic, or use the search box at the top.</p>${chips(Object.keys(glossaryBranches), glossSearch ? '' : glossBranch, 'gb')}<div class="fp500-answers words" data-fp500-out="glos">${answers.glos()}</div>` },
    dril: { page: '.fact-drill-page:has(.fact-operation-picker)', html: () => `<h2>Mental math</h2><p>One question at a time, for as long as you like. Each right answer gives 5 XP.</p>${chips(drillTiers, drillTier, 'dt')}<form class="fp500-drill" data-fp500-form><strong>${esc(drill[0])}</strong><div class="fp-inline-row"><input type="number" step="any" id="fp500-da" class="fp-input-sm" placeholder="?" aria-label="Your answer"><button class="primary-btn">Check</button></div><p role="status">${esc(drillNote)}</p></form>` }
  };
  function drawBox(id) {
    const box = content.querySelector(`[data-fp500-box="${id}"]`);
    if (box) box.innerHTML = boxes[id].html();
  }
  function addBoxes() {
    Object.entries(boxes).forEach(([id, { page }]) => {
      const home = content.querySelector(page);
      if (!home || home.querySelector('[data-fp500-box]')) return;
      if (id === 'glos') glossSearch = (home.querySelector('#vocabulary-search')?.value || '').trim().toLowerCase();
      home.insertAdjacentHTML('beforeend', `<section class="card fp500-box" data-fp500-box="${id}"></section>`);
      drawBox(id);
    });
  }
  /* ====== 401–500: ORGANIZED INLINE ENHANCEMENTS ACROSS THE APP ====== */
  function enhanceApp500() {
    addBoxes();

    // 426–450: Collapsible Study Aids Drawer inside Lesson Practice
    const controls = content.querySelector('.practice-shell .practice-controls');
    if (controls && !content.querySelector('[data-fp500="toggle-aids"]')) {
      controls.insertAdjacentHTML('beforeend', `<button type="button" class="secondary-btn" data-fp500="toggle-aids">🧰 Study aids</button>`);
      const drawer = document.createElement('section');
      drawer.className = 'card fp500-aids hidden';
      drawer.innerHTML = `<div class="fp500-aids-grid">
        <div><strong>PEMDAS Order</strong><small>Parentheses → Exponents → Mult/Div → Add/Sub</small></div>
        <div><strong>Common Squares</strong><small>1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144</small></div>
        <div><strong>Primes &lt; 30</strong><small>2, 3, 5, 7, 11, 13, 17, 19, 23, 29</small></div>
        <div><strong>Key Fractions</strong><small>½=0.5 · ⅓≈0.33 · ¼=0.25 · ⅕=0.2 · ¾=0.75</small></div>
        <div><strong>Angles</strong><small>Right=90° · Straight=180° · Triangle sum=180°</small></div>
        <div><strong>Divisibility</strong><small>÷2 even · ÷3 digit sum · ÷5 ends 0/5 · ÷9 sum÷9</small></div>
      </div>`;
      controls.after(drawer);
    }

    // 471–485: Collapsible Detailed Analytics on Progress page
    if (pageTitle.textContent === 'Progress' && !content.querySelector('.fp500-analytics-toggle')) {
      const wrap = content.querySelector('.page-wrap');
      if (wrap) {
        const comp = Number(localStorage.getItem('numoraCompleted') || 0);
        const xp = Number(localStorage.getItem('numoraXP') || 0);
        const streak = Number(localStorage.getItem('numoraStreak') || 0);
        wrap.insertAdjacentHTML('beforeend', `<div class="fp500-analytics-toggle"><button type="button" class="secondary-btn" data-fp500="toggle-analytics">📈 Show more numbers</button></div>
          <section class="card fp500-analytics-panel hidden">
            <div class="fp500-aids-grid">
              <div><strong>Rank</strong><small>Level ${window.numoraXpText(Math.floor(xp / 100) + 1)}</small></div>
              <div><strong>Total Solved</strong><small>${comp} questions</small></div>
              <div><strong>Current Streak</strong><small>${streak} day${streak === 1 ? '' : 's'}</small></div>
              <div><strong>XP / Question</strong><small>${window.numoraXpText(comp ? (xp / comp).toFixed(1) : '10.0')} avg</small></div>
              <div><strong>Est. Focus Time</strong><small>${Math.round(comp * 1.5)} mins</small></div>
              <div><strong>Next Milestone</strong><small>${Math.ceil((comp + 1) / 25) * 25} questions</small></div>
            </div>
          </section>`);
      }
    }
  }

  new MutationObserver(enhanceApp500).observe(content, { childList: true, subtree: true });

  document.addEventListener('click', e => {
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;
    const act = t.closest('[data-fp500]')?.dataset.fp500;
    if (act === 'toggle-aids') { content.querySelector('.fp500-aids')?.classList.toggle('hidden'); return; }
    if (act === 'toggle-analytics') { content.querySelector('.fp500-analytics-panel')?.classList.toggle('hidden'); return; }
    const box = t.closest('[data-fp500-box]')?.dataset.fp500Box, chip = t.closest('.fp500-box .fp-chip');
    if (!chip) return;
    // Not the words on the button: they may be in Spanish.
    const pick = chip.dataset.pick;
    if (box === 'conv') convGroup = pick;
    else if (box === 'solv') solverTopic = pick;
    else if (box === 'glos') { glossBranch = pick; glossSearch = ''; }
    else { drillTier = pick; drill = makeDrill(pick); drillNote = 'Type the answer.'; }
    drawBox(box);
    [...content.querySelectorAll('.fp500-box .fp-chip')].find(b => b.dataset.pick === pick)?.focus({ preventScroll: true });
  });

  content.addEventListener('submit', e => {
    if (!e.target.matches('[data-fp500-form]')) return;
    e.preventDefault();
    const typed = content.querySelector('#fp500-da').value.trim();
    if (!typed) { window.showToast?.('Type an answer first!'); return; }
    if (Number(typed) === drill[1]) {
      setXpBalance(getXpBalance() + 5, 'Mental math');
      drillNote = `✓ Right, it’s ${drill[1]}! +5 XP. Here’s another one.`;
      const last = drill[0];
      do drill = makeDrill(drillTier); while (drill[0] === last);
    } else drillNote = `${typed} isn’t it. Try again!`;
    drawBox('dril');
    content.querySelector('#fp500-da')?.focus({ preventScroll: true });
  });

  document.addEventListener('input', e => {
    const id = e.target?.id, show = name => { const out = content.querySelector(`[data-fp500-out="${name}"]`); if (out) out.innerHTML = answers[name](); };
    if (id === 'fp500-cv') { convVal = e.target.value; show('conv'); }
    else if (id === 'fp500-sa') { sA = e.target.value; show('solv'); }
    else if (id === 'fp500-sb') { sB = e.target.value; show('solv'); }
    else if (id === 'vocabulary-search') { glossSearch = e.target.value.trim().toLowerCase(); drawBox('glos'); }
  });
  enhanceApp500();
})();
