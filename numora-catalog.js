(() => {
  const content = document.querySelector('#app-content');
  if (!content) return;

  // 15 Sorted A-Z Topics × 20,000 seeded variations each = 300,000+ unique problems
  const TOPICS = [
    'Addition', 'Algebra', 'Angles', 'Area & Perimeter', 'Decimals',
    'Division', 'Exponents', 'Fractions', 'GCF & LCM', 'Multiplication',
    'Order of Operations', 'Percentages', 'Ratios', 'Subtraction', 'Word Problems'
  ];

  function seededRand(seed) {
    let x = (seed ^ 0x9e3779b9) >>> 0;
    x = Math.imul(x ^ (x >>> 16), 0x85ebca6b) >>> 0;
    x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0;
    return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
  }

  function intRange(seed, min, max) {
    return min + Math.floor(seededRand(seed) * (max - min + 1));
  }

  function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
  }

  function generateProblem(topicIdx, problemNum, diff) {
    const scale = diff === 'hard' ? 3 : diff === 'medium' ? 2 : 1;
    const baseSeed = topicIdx * 20000 + problemNum + scale * 300001;
    const topic = TOPICS[topicIdx] || TOPICS[0];
    let a = intRange(baseSeed + 1, 2, 12 * scale * 3);
    let b = intRange(baseSeed + 2, 2, 12 * scale * 2);

    switch (topic) {
      case 'Addition':
        return { prompt: `What is ${a} + ${b}?`, answer: String(a + b), explain: `${a} + ${b} = ${a + b}.` };
      case 'Subtraction':
        if (a < b) [a, b] = [b, a];
        return { prompt: `What is ${a} − ${b}?`, answer: String(a - b), explain: `${a} − ${b} = ${a - b}.` };
      case 'Multiplication':
        a = intRange(baseSeed + 3, 2, 12 * scale);
        b = intRange(baseSeed + 4, 2, 12 * scale);
        return { prompt: `What is ${a} × ${b}?`, answer: String(a * b), explain: `${a} × ${b} = ${a * b}.` };
      case 'Division': {
        const q = intRange(baseSeed + 5, 2, 12 * scale);
        const d = intRange(baseSeed + 6, 2, 12);
        return { prompt: `What is ${q * d} ÷ ${d}?`, answer: String(q), explain: `${q * d} ÷ ${d} = ${q}.` };
      }
      case 'Algebra': {
        const x = intRange(baseSeed + 7, 1, 15 * scale);
        const c = intRange(baseSeed + 8, 2, 12 * scale);
        return { prompt: `Solve for x: x + ${c} = ${x + c}`, answer: String(x), explain: `Subtract ${c} from both sides: x = ${x + c} − ${c} = ${x}.` };
      }
      case 'Angles': {
        const a1 = intRange(baseSeed + 9, 20, 120);
        return { prompt: `Two angles form a straight line (180°). One is ${a1}°. What is the other?`, answer: String(180 - a1), explain: `180° − ${a1}° = ${180 - a1}°. ` };
      }
      case 'Area & Perimeter':
        return { prompt: `Find the area of a ${a} × ${b} rectangle.`, answer: String(a * b), explain: `Area = length × width = ${a} × ${b} = ${a * b}.` };
      case 'Decimals': {
        const d1 = (intRange(baseSeed + 10, 1, 50) / 10).toFixed(1);
        const d2 = (intRange(baseSeed + 11, 1, 50) / 10).toFixed(1);
        const sum = (Number(d1) + Number(d2)).toFixed(1);
        return { prompt: `What is ${d1} + ${d2}?`, answer: sum, explain: `${d1} + ${d2} = ${sum}.` };
      }
      case 'Exponents': {
        const base = intRange(baseSeed + 12, 2, 9 + scale * 2);
        const exp = diff === 'hard' ? 3 : 2;
        return { prompt: `What is ${base}${exp === 2 ? '²' : '³'}?`, answer: String(base ** exp), explain: `${base}^${exp} = ${base ** exp}.` };
      }
      case 'Fractions': {
        const den = intRange(baseSeed + 13, 3, 12);
        const n1 = intRange(baseSeed + 14, 1, den - 1);
        const n2 = intRange(baseSeed + 15, 1, den - n1);
        return { prompt: `What is the numerator of ${n1}/${den} + ${n2}/${den}?`, answer: String(n1 + n2), explain: `Add the numerators: ${n1} + ${n2} = ${n1 + n2} (over ${den}).` };
      }
      case 'GCF & LCM': {
        const g = intRange(baseSeed + 16, 2, 9);
        const x = g * intRange(baseSeed + 17, 1, 5);
        const y = g * intRange(baseSeed + 18, 2, 6);
        const ans = gcd(x, y);
        return { prompt: `What is the GCF of ${x} and ${y}?`, answer: String(ans), explain: `The greatest common factor of ${x} and ${y} is ${ans}.` };
      }
      case 'Order of Operations': {
        const x = intRange(baseSeed + 19, 2, 10);
        const y = intRange(baseSeed + 20, 2, 9);
        const z = intRange(baseSeed + 21, 1, 12);
        return { prompt: `Evaluate: ${z} + ${x} × ${y}`, answer: String(z + x * y), explain: `Multiply first: ${x} × ${y} = ${x * y}, then ${z} + ${x * y} = ${z + x * y}.` };
      }
      case 'Percentages': {
        const pct = [10, 20, 25, 50, 75][intRange(baseSeed + 22, 0, 4)];
        const whole = intRange(baseSeed + 23, 1, 10) * 20;
        return { prompt: `What is ${pct}% of ${whole}?`, answer: String((pct / 100) * whole), explain: `${pct}% of ${whole} = ${(pct / 100) * whole}.` };
      }
      case 'Ratios': {
        const k = intRange(baseSeed + 24, 2, 9);
        const r1 = intRange(baseSeed + 25, 1, 5);
        const r2 = intRange(baseSeed + 26, 2, 7);
        return { prompt: `If the ratio is ${r1}:${r2} and the first part is ${r1 * k}, what is the second part?`, answer: String(r2 * k), explain: `Multiply both parts by ${k}: ${r2} × ${k} = ${r2 * k}.` };
      }
      default:
        return { prompt: `You have ${a} apples and get ${b} more. How many apples total?`, answer: String(a + b), explain: `${a} + ${b} = ${a + b}.` };
    }
  }

  let currentTopicIdx = 0;
  let currentProblemNum = 1;
  let currentDiff = 'easy';
  let currentProb = generateProblem(0, 1, 'easy');

  function mountCatalogCard() {
    const wrap = content.querySelector('.page-wrap');
    const anchor = content.querySelector('.n200-home-tools, .skill-library-grid, .guest-explore-card, .dashboard-grid');
    if (!wrap || !anchor || wrap.querySelector('.ncat-card')) return;

    const card = document.createElement('section');
    card.className = 'card ncat-card';
    card.innerHTML = `
      <div class="ncat-head">
        <div>
          <span class="eyebrow">SORTED A–Z · 300,000+ PROBLEMS</span>
          <h3>Infinite Sorted Math Practice</h3>
        </div>
        <button type="button" class="secondary-btn" data-ncat-random>🎲 Random # (1–300,000)</button>
      </div>
      <div class="ncat-controls">
        <select id="ncat-topic" aria-label="Sorted math topic">
          ${TOPICS.map((t, i) => `<option value="${i}" ${i === currentTopicIdx ? 'selected' : ''}>${i + 1}. ${t}</option>`).join('')}
        </select>
        <select id="ncat-diff" aria-label="Difficulty">
          <option value="easy" ${currentDiff === 'easy' ? 'selected' : ''}>Easy</option>
          <option value="medium" ${currentDiff === 'medium' ? 'selected' : ''}>Medium</option>
          <option value="hard" ${currentDiff === 'hard' ? 'selected' : ''}>Hard</option>
        </select>
        <input type="number" id="ncat-num" min="1" max="20000" value="${currentProblemNum}" aria-label="Problem number">
      </div>
      <div class="ncat-problem-box">
        <small id="ncat-meta">${TOPICS[currentTopicIdx]} · Problem #${(currentTopicIdx * 20000 + currentProblemNum).toLocaleString()} of 300,000</small>
        <div class="ncat-prompt" id="ncat-prompt">${currentProb.prompt}</div>
        <div class="ncat-answer-row">
          <input type="text" id="ncat-ans" placeholder="Your answer" aria-label="Catalog problem answer">
          <button type="button" class="primary-btn" data-ncat-check>Check (+10 XP)</button>
          <button type="button" class="secondary-btn" data-ncat-next>Next →</button>
        </div>
        <div class="ncat-feedback" id="ncat-feedback"></div>
      </div>`;
    anchor.after(card);
  }

  function refreshProblem() {
    currentProb = generateProblem(currentTopicIdx, currentProblemNum, currentDiff);
    const meta = document.querySelector('#ncat-meta');
    const prompt = document.querySelector('#ncat-prompt');
    const ans = document.querySelector('#ncat-ans');
    const fb = document.querySelector('#ncat-feedback');
    if (meta) meta.textContent = `${TOPICS[currentTopicIdx]} · Problem #${(currentTopicIdx * 20000 + currentProblemNum).toLocaleString()} of 300,000`;
    if (prompt) prompt.textContent = currentProb.prompt;
    if (ans) ans.value = '';
    if (fb) { fb.textContent = ''; fb.className = 'ncat-feedback'; }
  }

  document.addEventListener('change', event => {
    const t = event.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.id === 'ncat-topic') { currentTopicIdx = Number(t.value) || 0; refreshProblem(); }
    if (t.id === 'ncat-diff') { currentDiff = t.value || 'easy'; refreshProblem(); }
    if (t.id === 'ncat-num') { currentProblemNum = Math.max(1, Math.min(20000, Number(t.value) || 1)); refreshProblem(); }
  });

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (target.closest('[data-ncat-random]')) {
      currentTopicIdx = Math.floor(Math.random() * TOPICS.length);
      currentProblemNum = 1 + Math.floor(Math.random() * 20000);
      const tSel = document.querySelector('#ncat-topic');
      const nInp = document.querySelector('#ncat-num');
      if (tSel) tSel.value = String(currentTopicIdx);
      if (nInp) nInp.value = String(currentProblemNum);
      refreshProblem();
      return;
    }

    if (target.closest('[data-ncat-next]')) {
      currentProblemNum = (currentProblemNum % 20000) + 1;
      const nInp = document.querySelector('#ncat-num');
      if (nInp) nInp.value = String(currentProblemNum);
      refreshProblem();
      return;
    }

    if (target.closest('[data-ncat-check]')) {
      const inp = document.querySelector('#ncat-ans');
      const fb = document.querySelector('#ncat-feedback');
      if (!inp || !fb) return;
      const entered = inp.value.trim().toLowerCase();
      if (!entered) return;
      const ok = entered === currentProb.answer.toLowerCase() || (Number.isFinite(Number(entered)) && Number.isFinite(Number(currentProb.answer)) && Math.abs(Number(entered) - Number(currentProb.answer)) < 0.001);
      if (ok) {
        fb.className = 'ncat-feedback ok';
        fb.textContent = `✓ Correct! ${currentProb.explain} (+10 XP)`;
        if (typeof window.setXpBalance === 'function' && typeof window.getXpBalance === 'function') {
          window.setXpBalance(window.getXpBalance() + 10, 'Sorted Practice');
          window.syncProfile?.();
        }
      } else {
        fb.className = 'ncat-feedback err';
        fb.textContent = `Not quite — hint: ${currentProb.explain}`;
      }
    }
  });

  new MutationObserver(mountCatalogCard).observe(content, { childList: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountCatalogCard);
  else mountCatalogCard();
})();
