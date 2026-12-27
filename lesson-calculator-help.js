(() => {
  const content = document.querySelector('#app-content');
  if (!content) return;

  const isEs = () => localStorage.getItem('numoraLanguage') === 'es';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  let wrongStreak = 0;
  let lastQuestionText = '';

  const promptBackdrop = document.createElement('div');
  promptBackdrop.className = 'calc-offer-backdrop';
  promptBackdrop.hidden = true;
  document.body.appendChild(promptBackdrop);

  const miniCalcBackdrop = document.createElement('div');
  miniCalcBackdrop.className = 'calc-offer-backdrop';
  miniCalcBackdrop.hidden = true;
  document.body.appendChild(miniCalcBackdrop);

  function evalSimpleExpr(raw) {
    const cleaned = String(raw || '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\s+/g, '');
    if (!cleaned || /[^0-9.+\-*/()^]/.test(cleaned)) return null;
    const tokens = [];
    let i = 0;
    while (i < cleaned.length) {
      const ch = cleaned[i];
      if (/[0-9.]/.test(ch)) {
        let j = i;
        while (j < cleaned.length && /[0-9.]/.test(cleaned[j])) j++;
        const n = Number(cleaned.slice(i, j));
        if (!Number.isFinite(n)) return null;
        tokens.push({ t: 'n', v: n });
        i = j;
      } else {
        tokens.push({ t: 'o', v: ch });
        i++;
      }
    }
    let pos = 0;
    const peek = () => tokens[pos];
    const eat = () => tokens[pos++];
    function expr() {
      let v = term();
      while (peek()?.t === 'o' && (peek().v === '+' || peek().v === '-')) {
        const op = eat().v;
        const r = term();
        v = op === '+' ? v + r : v - r;
      }
      return v;
    }
    function term() {
      let v = unary();
      while (peek()?.t === 'o' && (peek().v === '*' || peek().v === '/')) {
        const op = eat().v;
        const r = unary();
        if (op === '/' && r === 0) return NaN;
        v = op === '*' ? v * r : v / r;
      }
      return v;
    }
    function power() {
      let v = primary();
      if (peek()?.t === 'o' && peek().v === '^') { eat(); v = Math.pow(v, unary()); }
      return v;
    }
    // Powers come before a minus sign: -3^2 is -9.
    function unary() {
      if (peek()?.t === 'o' && (peek().v === '+' || peek().v === '-')) {
        return eat().v === '-' ? -unary() : unary();
      }
      return power();
    }
    function primary() {
      const tok = peek();
      if (tok?.t === 'n') { eat(); return tok.v; }
      if (tok?.t === 'o' && tok.v === '(') {
        eat();
        const v = expr();
        if (peek()?.t !== 'o' || peek().v !== ')') return NaN;
        eat();
        return v;
      }
      return NaN;
    }
    const res = expr();
    if (pos !== tokens.length || !Number.isFinite(res)) return null;
    return Math.abs(res) < 1e-12 ? 0 : Number(res.toPrecision(12));
  }

  // After two misses the learner picks the explanation or the calculator.
  function showHelpOffer() {
    const es = isEs();
    // The calculator can't help with a question that has no numbers.
    const numbers = /\d/.test(`${lastQuestionText} ${window.lessonQuestionData?.().answer ?? ''}`);
    promptBackdrop.innerHTML = `<section class="card calc-offer-dialog" role="dialog" aria-modal="true" aria-labelledby="calc-offer-title" tabindex="-1">
      <div class="calc-offer-icon" aria-hidden="true">💡</div>
      <h2 id="calc-offer-title">${es ? 'Vamos a buscar ayuda' : 'Let’s get some help'}</h2>
      <p>${es ? 'Has fallado esta pregunta otra vez. No pasa nada.' : 'You missed this question again. That’s okay!'} ${numbers ? (es ? 'Elige una ayuda y prueba otra vez.' : 'Pick a helper, then try again.') : (es ? 'Mira la explicación y prueba otra vez.' : 'Look at the explanation, then try again.')}</p>
      <div class="calc-offer-actions">
        <button type="button" class="primary-btn" data-calc-offer="explain">📖 ${es ? 'Ver la explicación' : 'Look at the explanation'}</button>
        ${numbers ? `<button type="button" class="primary-btn" data-calc-offer="yes">🧮 ${es ? 'Usar la calculadora' : 'Use the calculator'}</button>` : ''}
        <button type="button" class="secondary-btn" data-calc-offer="no">${es ? 'Quiero intentarlo solo' : 'Let me try by myself'}</button>
      </div>
    </section>`;
    promptBackdrop.hidden = false;
    // Focus goes to the box, not a button, so holding Enter doesn't pick for you.
    promptBackdrop.querySelector('.calc-offer-dialog').focus();
  }
  function showExplanation() {
    const box = content.querySelector('.practice-shell .explain');
    if (!box) return;
    box.classList.add('show');
    box.tabIndex = -1;
    box.focus({ preventScroll: true });
    box.scrollIntoView({ block: 'center' });
  }
  function showMiniCalculator() {
    const es = isEs();
    const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '(', ')', '+', '^', 'C', '='];
    miniCalcBackdrop.innerHTML = `<section class="card mini-calc-dialog" role="dialog" aria-modal="true" aria-labelledby="mini-calc-title">
      <div class="mini-calc-head">
        <h2 id="mini-calc-title">${es ? 'Calculadora' : 'Calculator'}</h2>
        <button type="button" class="mini-calc-close" data-mini-calc-close aria-label="${es ? 'Cerrar' : 'Close'}">×</button>
      </div>
      <input type="text" class="mini-calc-input" id="mini-calc-input" placeholder="0" autocomplete="off" spellcheck="false" aria-label="${es ? 'Expresión' : 'Expression'}">
      <div class="mini-calc-preview" id="mini-calc-preview">= 0</div>
      <div class="mini-calc-keys">
        ${keys.map(k => `<button type="button" class="mini-calc-key ${k === '=' ? 'eq' : ''}" data-mini-key="${esc(k)}">${esc(k)}</button>`).join('')}
      </div>
      <div class="mini-calc-footer">
        <button type="button" class="secondary-btn" data-mini-calc-close>${es ? 'Cerrar' : 'Close'}</button>
        <button type="button" class="primary-btn" data-mini-calc-use>${es ? 'Usar resultado' : 'Use answer'}</button>
      </div>
    </section>`;
    miniCalcBackdrop.hidden = false;
    miniCalcBackdrop.querySelector('#mini-calc-input')?.focus();
  }

  function updateMiniPreview() {
    const input = miniCalcBackdrop.querySelector('#mini-calc-input');
    const preview = miniCalcBackdrop.querySelector('#mini-calc-preview');
    if (!input || !preview) return;
    if (!input.value.trim()) { preview.textContent = '= 0'; return; }
    const val = evalSimpleExpr(input.value);
    preview.textContent = val === null ? (isEs() ? 'Expresión no válida' : 'Invalid expression') : `= ${val}`;
  }

  // An empty box isn't a wrong answer. This looks before the check, which can clear the box.
  let typed = false;
  document.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('.practice-shell .check-btn')) typed = Boolean(content.querySelector('.practice-shell .answer-input')?.value.trim());
  }, true);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || (promptBackdrop.hidden && miniCalcBackdrop.hidden)) return;
    promptBackdrop.hidden = miniCalcBackdrop.hidden = true;
    content.querySelector('.practice-shell .answer-input')?.focus();
  });

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const offerBtn = target.closest('[data-calc-offer]');
    if (offerBtn) {
      promptBackdrop.hidden = true;
      if (offerBtn.dataset.calcOffer === 'yes') {
        showMiniCalculator();
      } else if (offerBtn.dataset.calcOffer === 'explain') {
        showExplanation();
      } else {
        document.querySelector('.practice-shell .answer-input')?.focus();
      }
      return;
    }

    if (target.closest('[data-mini-calc-close]') || target === miniCalcBackdrop) {
      miniCalcBackdrop.hidden = true;
      document.querySelector('.practice-shell .answer-input')?.focus();
      return;
    }

    if (target.closest('[data-mini-calc-use]')) {
      const input = miniCalcBackdrop.querySelector('#mini-calc-input');
      const val = evalSimpleExpr(input?.value || '');
      const answerBox = document.querySelector('.practice-shell .answer-input');
      if (val !== null && answerBox) {
        answerBox.value = String(val);
        answerBox.focus();
      }
      miniCalcBackdrop.hidden = true;
      return;
    }

    const keyBtn = target.closest('[data-mini-key]');
    if (keyBtn) {
      const k = keyBtn.dataset.miniKey;
      const input = miniCalcBackdrop.querySelector('#mini-calc-input');
      if (!input) return;
      if (k === 'C') input.value = '';
      else if (k === '=') {
        const val = evalSimpleExpr(input.value);
        if (val !== null) input.value = String(val);
      } else {
        input.value += k;
      }
      updateMiniPreview();
      input.focus();
      return;
    }

    if (target.closest('.practice-shell .check-btn') && !content.querySelector('[data-challenge-time]')) {
      const qText = content.querySelector('.practice-shell .question-card h1')?.textContent?.trim() || '';
      if (qText !== lastQuestionText) {
        lastQuestionText = qText;
        wrongStreak = 0;
      }
      setTimeout(() => {
        const feedback = content.querySelector('.practice-shell .feedback');
        if (!feedback) return;
        if (feedback.classList.contains('success')) {
          wrongStreak = 0;
        } else if (feedback.classList.contains('error') && typed) {
          wrongStreak++;
          if (wrongStreak >= 2) {
            wrongStreak = 0;
            showHelpOffer();
          }
        }
      }, 0);
    }
  });

  document.addEventListener('input', event => {
    if (event.target instanceof HTMLInputElement && event.target.id === 'mini-calc-input') {
      updateMiniPreview();
    }
  });

  const qObserver = new MutationObserver(() => {
    const qText = content.querySelector('.practice-shell .question-card h1')?.textContent?.trim() || '';
    if (qText && qText !== lastQuestionText) {
      lastQuestionText = qText;
      wrongStreak = 0;
    }
  });
  qObserver.observe(content, { childList: true, subtree: true });
})();
