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
    if (s.topic === 'Trig' && /= (-?\d{10,}\.\d+|-?Infinity|NaN)$/.test(out)) return out.replace(/= .*$/, '= undefined');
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
          if (topic === 'Arithmetic') return [`a+b=${a+b}`, `a−b=${a-b}`, `a×b=${a*b}`, `a÷b=${b?(a/b).toFixed(2):'—'}`, `a²=${a*a}`, `b²=${b*b}`, `2a+b=${2*a+b}`, `|a−b|=${Math.abs(a-b)}`, `Avg=${((a+b)/2).toFixed(2)}`, `Sum sq=${a*a+b*b}`][j-1];
          if (topic === 'Fractions') return b ? [`${a}/${b} = ${(a/b).toFixed(4)}`, `${a}/${b} = ${((a/b)*100).toFixed(1)}%`, `Reciprocal: ${b}/${a}`, `Doubled: ${2*a}/${b}`, `Squared: ${a*a}/${b*b}`, `Half: ${a}/${2*b}`, `+1: ${a+b}/${b}`, `−1: ${a-b}/${b}`, `×3: ${3*a}/${b}`, `÷2: ${a}/${2*b}`][j-1] : 'b can’t be 0 in a fraction';
          if (topic === 'Decimals') return [`Round 1dp: ${a.toFixed(1)}`, `Round 2dp: ${a.toFixed(2)}`, `×10 = ${(a*10).toFixed(2)}`, `×100 = ${(a*100).toFixed(2)}`, `÷10 = ${(a/10).toFixed(4)}`, `÷100 = ${(a/100).toFixed(4)}`, `Floor = ${Math.floor(a)}`, `Ceil = ${Math.ceil(a)}`, `Frac part = ${(a%1).toFixed(3)}`, `Abs = ${Math.abs(a)}`][j-1];
          if (topic === 'Percents') return [`${a}% of ${b} = ${((a/100)*b).toFixed(2)}`, `${b} + ${a}% = ${(b*(1+a/100)).toFixed(2)}`, `${b} − ${a}% = ${(b*(1-a/100)).toFixed(2)}`, `${a} is ${b?((a/b)*100).toFixed(1):0}% of ${b}`, `10% of ${b} = ${(b*0.1).toFixed(2)}`, `15% of ${b} = ${(b*0.15).toFixed(2)}`, `20% of ${b} = ${(b*0.2).toFixed(2)}`, `25% of ${b} = ${(b*0.25).toFixed(2)}`, `50% of ${b} = ${(b*0.5).toFixed(2)}`, `75% of ${b} = ${(b*0.75).toFixed(2)}`][j-1];
          if (topic === 'Algebra') return [`ax+b=0 → x=${a?(-b/a).toFixed(2):'—'}`, `x+a=b → x=${b-a}`, `a(x+1) at x=${b}: ${a*(b+1)}`, `(a+b)² = ${(a+b)**2}`, `(a−b)² = ${(a-b)**2}`, `a²−b² = ${a*a-b*b}`, `Slope (0,0)→(a,b): ${a?(b/a).toFixed(2):'—'}`, `Midpoint: (${a/2},${b/2})`, `2a + 3b = ${2*a+3*b}`, `a³ + b³ = ${a**3+b**3}`][j-1];
          if (topic === 'Geometry') return [`Rect A=${a*b}`, `Rect P=${2*(a+b)}`, `Tri A=${(0.5*a*b).toFixed(2)}`, `Circle A=${(Math.PI*a*a).toFixed(2)}`, `Circle C=${(2*Math.PI*a).toFixed(2)}`, `Cube V=${a**3}`, `Sphere V=${((4/3)*Math.PI*a**3).toFixed(2)}`, `Cyl V=${(Math.PI*a*a*b).toFixed(2)}`, `Cone V=${((Math.PI*a*a*b)/3).toFixed(2)}`, `Hypot=${Math.hypot(a,b).toFixed(2)}`][j-1];
          if (topic === 'Trig') { const rad = a * Math.PI / 180; return [`sin(${a}°) = ${Math.sin(rad).toFixed(4)}`, `cos(${a}°) = ${Math.cos(rad).toFixed(4)}`, `tan(${a}°) = ${Math.tan(rad).toFixed(4)}`, `sin²+cos² = 1`, `2sin·cos = ${Math.sin(2*rad).toFixed(4)}`, `rad = ${rad.toFixed(4)}`, `csc = ${(1/Math.sin(rad)).toFixed(3)}`, `sec = ${(1/Math.cos(rad)).toFixed(3)}`, `cot = ${(1/Math.tan(rad)).toFixed(3)}`, `Comp = ${90-a}°`][j-1]; }
          if (topic === 'Calculus') return [`d/dx(${a}x²) at ${b} = ${2*a*b}`, `d/dx(${a}x³) at ${b} = ${3*a*b*b}`, `∫₀^${b} ${a}x dx = ${(0.5*a*b*b).toFixed(2)}`, `∫₀^${b} x² dx = ${((b**3)/3).toFixed(2)}`, `Avg rate (x² on [a,b]) = ${a+b}`, `e^${a} ≈ ${Math.exp(Math.min(10,a)).toFixed(2)}`, `ln(${Math.max(1,a)}) = ${Math.log(Math.max(1,a)).toFixed(3)}`, `d/dx(sin x) at ${a}° = ${Math.cos(a*Math.PI/180).toFixed(3)}`, `Slope of tangent = ${2*a}`, `Area under y=${a} on [0,${b}] = ${a*b}`][j-1];
          if (topic === 'Stats') return [`Mean(${a},${b}) = ${(a+b)/2}`, `Range = ${Math.abs(a-b)}`, `Sum = ${a+b}`, `Geom Mean = ${Math.sqrt(Math.max(0,a*b)).toFixed(2)}`, `Harm Mean = ${(a+b)?((2*a*b)/(a+b)).toFixed(2):0}`, `Var([a,b]) = ${(((a-b)/2)**2).toFixed(2)}`, `SD([a,b]) = ${Math.abs((a-b)/2).toFixed(2)}`, `IQR est = ${Math.abs(a-b)/2}`, `Z(${a},μ=${b},σ=1) = ${a-b}`, `Max = ${Math.max(a,b)}`][j-1];
          if (topic === 'Number Theory') return [`a mod b = ${b?a%b:'—'}`, `Even/Odd(a): ${Math.round(a)%2===0?'Even':'Odd'}`, `Next multiple of 5: ${Math.ceil(a/5)*5}`, `Next multiple of 10: ${Math.ceil(a/10)*10}`, `Factors of a: ${Number.isInteger(a)&&a>0&&a<=10000?Array.from({length:a},(_,i)=>i+1).filter(x=>a%x===0).join(', '):'—'}`, `Sum 1..${Math.max(1,Math.floor(a))} = ${(Math.max(1,Math.floor(a))*(Math.max(1,Math.floor(a))+1))/2}`, `a² mod 10 = ${(a*a)%10}`, `Is a>0? ${a>0}`, `Sign(a−b): ${Math.sign(a-b)}`, `Parity sum: ${(a+b)%2===0?'Even':'Odd'}`][j-1];
          if (topic === 'Combinatorics') return [`2^n subsets (n=${Math.min(15,Math.max(0,Math.floor(a)))}): ${2**Math.min(15,Math.max(0,Math.floor(a)))}`, `Pairs from ${a}: ${(a*(a-1))/2}`, `Handshake(${a}) = ${(a*(a-1))/2}`, `Dice outcomes (${Math.min(4,Math.max(1,Math.floor(a)))} dice): ${6**Math.min(4,Math.max(1,Math.floor(a)))}`, `Coin flips (${Math.min(10,Math.max(1,Math.floor(a)))}): ${2**Math.min(10,Math.max(1,Math.floor(a)))}`, `Choices a×b = ${a*b}`, `P(same) on 2 dice = 1/6`, `P(sum=7) = 1/6`, `Arrangements of 3 = 6`, `Arrangements of 4 = 24`][j-1];
          return [`Start at ${a}, add ${b} each time. 5th number: ${a+(4)*b}`, `Start at ${a}, times ${b} each time. 3rd number: ${a*(b**2)}`, `Next +${b}: ${a+b}`, `Next ×2: ${a*2}`, `Triangular T(${Math.floor(a)}) = ${(Math.floor(a)*(Math.floor(a)+1))/2}`, `Square S(${Math.floor(a)}) = ${Math.floor(a)**2}`, `Cube C(${Math.floor(a)}) = ${Math.floor(a)**3}`, `Sum 1..5 = 15`, `Sum 1..10 = 55`, `Sum 1..100 = 5050`][j-1];
        }
      });
    }
  });

  /* ====== 241–340: 100 GLOSSARY TERMS (10 BRANCHES × 10) ====== */
  const glossaryBranches = {
    'Arithmetic': [['Sum','Result of addition'],['Difference','Result of subtraction'],['Product','Result of multiplication'],['Quotient','Result of division'],['Remainder','Leftover after division'],['Factor','Number dividing evenly'],['Multiple','Product with an integer'],['Prime','Only 1 and itself divide it'],['Composite','Has >2 factors'],['Absolute Value','Distance from zero']],
    'Fractions': [['Numerator','Top number of a fraction'],['Denominator','Bottom number (parts in whole)'],['Equivalent','Equal value fractions'],['Improper','Numerator ≥ Denominator'],['Mixed Number','Whole number + fraction'],['Reciprocal','Flipped fraction (b/a)'],['LCD','Least Common Denominator'],['Simplify','Divide top & bottom by GCF'],['Unit Fraction','Numerator is 1'],['Ratio','Comparison of two quantities']],
    'Algebra': [['Variable','Letter representing an unknown'],['Coefficient','Number multiplying a variable'],['Constant','Fixed number term'],['Expression','Terms without equals sign'],['Equation','Two expressions set equal'],['Inequality','Comparison with <, >, ≤, ≥'],['Slope','Rate of change (rise/run)'],['Intercept','Point crossing an axis'],['Function','One output per input'],['Domain','All valid input values']],
    'Geometry': [['Acute Angle','Angle < 90°'],['Right Angle','Angle = 90°'],['Obtuse Angle','90° < Angle < 180°'],['Perimeter','Distance around a shape'],['Area','Square units inside a shape'],['Circumference','Distance around a circle'],['Radius','Center to circle edge'],['Diameter','Across circle through center'],['Congruent','Same size and shape'],['Similar','Same shape, scaled size']],
    'Statistics': [['Mean','Arithmetic average'],['Median','Middle sorted value'],['Mode','Most frequent value'],['Range','Max minus Min'],['Outlier','Value far from others'],['Quartile','Quarter-split boundary'],['IQR','Q3 minus Q1'],['Variance','Average squared deviation'],['Std Dev','Spread around the mean'],['Sample','Subset of population']],
    'Probability': [['Trial','Single experiment run'],['Outcome','Possible result'],['Event','Set of outcomes'],['Sample Space','All possible outcomes'],['Theoretical','Expected math probability'],['Experimental','Observed trial frequency'],['Independent','One doesn’t affect other'],['Dependent','First affects second'],['Complement','1 minus event probability'],['Mutually Exclusive','Cannot happen together']],
    'Trig': [['Sine','Opposite ÷ Hypotenuse'],['Cosine','Adjacent ÷ Hypotenuse'],['Tangent','Opposite ÷ Adjacent'],['Hypotenuse','Longest right-triangle side'],['Adjacent','Side next to angle'],['Opposite','Side across from angle'],['Radian','Arc length = radius angle'],['Unit Circle','Circle of radius 1'],['Amplitude','Half of wave height'],['Period','Length of one full cycle']],
    'Calculus': [['Limit','Value approached by function'],['Derivative','Instantaneous rate of change'],['Integral','Accumulated area under curve'],['Tangent Line','Touches curve at 1 point'],['Continuity','No jumps or holes'],['Inflection Point','Concavity changes'],['Critical Point','Derivative is 0 or undefined'],['Antiderivative','Reverse of derivative'],['Chain Rule','Derivative of composite f(g(x))'],['Product Rule','(fg)′ = f′g + fg′']],
    'Number Theory': [['GCF','Greatest Common Factor'],['LCM','Least Common Multiple'],['Even','Divisible by 2'],['Odd','Not divisible by 2'],['Modulo','Remainder after division'],['Coprime','GCF equals 1'],['Perfect Square','Integer squared'],['Perfect Cube','Integer cubed'],['Fibonacci','Each term = sum of prior 2'],['Factorial','Product n×(n−1)×…×1']],
    'Logic & Sets': [['Set','Collection of distinct items'],['Union','Items in A or B (A ∪ B)'],['Intersection','Items in both A and B (A ∩ B)'],['Subset','All items also in larger set'],['Empty Set','Set with 0 items (∅)'],['Axiom','Statement assumed true'],['Theorem','Proven math statement'],['Conjecture','Unproven educated guess'],['Counterexample','Case disproving a claim'],['Bijection','One-to-one & onto mapping']]
  };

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

  const chips = (list, on, name) => `<div class="fp200-cats" role="group">${list.map(x => `<button type="button" class="fp-chip ${x === on ? 'active' : ''}" aria-pressed="${x === on}" data-fp500-${name}="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
  const answers = {
    conv: () => convGroups[convGroup].map(([name, times, unit]) => `<div><small>${esc(name)}</small><strong>${esc(tidy(num(convVal) * times))}${unit ? ` ${esc(unit)}` : ''}</strong></div>`).join(''),
    solv: () => [...new Set(solvers.filter(s => s.topic === solverTopic).map(s => solve(s, num(sA), num(sB))))].map(text => `<div><strong>${esc(text)}</strong></div>`).join(''),
    glos: () => {
      // A search on the page looks through every topic. Words that already have a card above are left out.
      const above = new Set([...content.querySelectorAll('.vocabulary-card h2, .vocabulary-card h3, .vocabulary-card strong')].map(x => x.textContent.trim().toLowerCase()));
      const list = glossSearch ? Object.values(glossaryBranches).flat().filter(([term, def]) => `${term} ${def}`.toLowerCase().includes(glossSearch)) : glossaryBranches[glossBranch];
      return list.filter(([term]) => !above.has(term.toLowerCase())).map(([term, def]) => `<div><strong>${esc(term)}</strong><small>${esc(def)}</small></div>`).join('') || '<p>No words here match your search.</p>';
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
    const pick = chip.textContent;
    if (box === 'conv') convGroup = pick;
    else if (box === 'solv') solverTopic = pick;
    else if (box === 'glos') { glossBranch = pick; glossSearch = ''; }
    else { drillTier = pick; drill = makeDrill(pick); drillNote = 'Type the answer.'; }
    drawBox(box);
    [...content.querySelectorAll('.fp500-box .fp-chip')].find(b => b.textContent === pick)?.focus({ preventScroll: true });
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
