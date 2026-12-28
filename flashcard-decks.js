/* Ready-made flashcard decks on the Flashcards page: math words, formulas, times tables, squares, and fractions as decimals.
   Cards you don't know come back until you know them. Needs math-glossary.js. */
(() => {
  const content = document.querySelector('#app-content'), glossary = window.numoraGlossary;
  if (!content || !glossary) return;

  const KEY = 'numoraDecks', SIZE = 10, PRIZE = 5;
  const es = () => localStorage.getItem('numoraLanguage') === 'es';
  const say = (en, sp) => (es() ? sp : en);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const saved = () => { try { const data = JSON.parse(localStorage.getItem(KEY) || '{}'); return data && typeof data === 'object' && !Array.isArray(data) ? data : {}; } catch { return {}; } };
  const today = () => new Date().toDateString();
  const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const FRACTIONS = [['1/2', '0.5'], ['1/4', '0.25'], ['3/4', '0.75'], ['1/5', '0.2'], ['2/5', '0.4'], ['3/5', '0.6'], ['4/5', '0.8'], ['1/8', '0.125'], ['3/8', '0.375'], ['5/8', '0.625'], ['7/8', '0.875'], ['1/10', '0.1'], ['3/10', '0.3'], ['1/100', '0.01'], ['1/3', '0.333…'], ['2/3', '0.666…']];

  // pick: the choices in the little menu, as [value, name]. cards: [front, back].
  const DECKS = {
    words: { icon: '📖', name: () => say('Math words', 'Palabras de matemáticas'), label: () => say('Topic', 'Tema'), pick: () => Object.keys(glossary.topics).map(name => [name, say(name, glossary.topicNames[name])]), cards: topic => (glossary.topics[topic] || []).map(w => [say(w.term, w.es), say(w.clue, w.clueEs)]) },
    formulas: { icon: '📐', name: () => say('Formulas', 'Fórmulas'), cards: () => glossary.formulas.map(([name, formula, nameEs, formulaEs]) => [say(name, nameEs), say(formula, formulaEs || formula)]) },
    times: { icon: '✖️', name: () => say('Times tables', 'Tablas de multiplicar'), label: () => say('Table', 'Tabla'), pick: () => range(2, 12).map(n => [String(n), `× ${n}`]), cards: n => range(2, 12).map(k => [`${k} × ${n}`, String(k * n)]) },
    squares: { icon: '🟦', name: () => say('Squares', 'Cuadrados'), cards: () => range(2, 16).map(n => [`${n}²`, `${n} × ${n} = ${n * n}`]) },
    decimals: { icon: '🍕', name: () => say('Fractions to decimals', 'Fracciones a decimales'), cards: () => FRACTIONS }
  };
  let game = null, chosen = { words: 'Arithmetic', times: '2' };

  function start(id) {
    const list = shuffle(DECKS[id].cards(chosen[id])).slice(0, SIZE);
    game = { id, queue: list, total: list.length, known: 0, again: new Set(), open: false, prize: 0 };
  }
  function mark(knew) {
    const card = game.queue.shift();
    game.open = false;
    if (knew) game.known++;
    else { game.again.add(card[0]); game.queue.push(card); }
    if (game.queue.length) return;
    const data = saved();
    game.prize = data.day === today() ? 0 : PRIZE;
    localStorage.setItem(KEY, JSON.stringify({ day: today(), done: (Number(data.done) || 0) + 1 }));
    if (game.prize && typeof window.setXpBalance === 'function') window.setXpBalance(window.getXpBalance() + PRIZE, 'Flashcard deck');
    window.saveCurrentAccountProgress?.();
  }

  function html() {
    if (!game) return `<h2>🗂 ${say('Ready-made decks', 'Mazos listos')}</h2><p>${say(`Pick a deck and flip the cards. Your first finished deck each day gives ${PRIZE} XP.`, `Elige un mazo y voltea las tarjetas. El primer mazo que termines cada día da ${PRIZE} XP.`)}</p>
      <div class="deck-list">${Object.entries(DECKS).map(([id, deck]) => `<div class="deck-item"><strong>${deck.icon} ${deck.name()}</strong>${deck.pick ? `<label>${deck.label()}<select data-deck-pick="${id}">${deck.pick().map(([value, name]) => `<option value="${esc(value)}"${value === chosen[id] ? ' selected' : ''}>${esc(name)}</option>`).join('')}</select></label>` : ''}<button type="button" class="primary-btn" data-deck="start:${id}" aria-label="${esc(`${say('Start', 'Empezar')}: ${deck.name()}`)}">${say('Start →', 'Empezar →')}</button></div>`).join('')}</div>`;
    const deck = DECKS[game.id], title = `<h2>${deck.icon} ${deck.name()}</h2>`, back = `<button type="button" class="secondary-btn" data-deck="back">${say('← All decks', '← Todos los mazos')}</button>`;
    if (!game.queue.length) {
      const first = game.total - game.again.size;
      return `${title}<p role="status" tabindex="-1" data-deck-focus><strong>${say(`You know all ${game.total} cards!`, `¡Ya sabes las ${game.total} tarjetas!`)}</strong> ${say(`You knew ${first} on the first try.`, `Sabías ${first} a la primera.`)}${game.prize ? ` 🎉 +${game.prize} XP` : ''}</p><div class="wq-row"><button type="button" class="primary-btn" data-deck="start:${game.id}">${say('Go again →', 'Otra vez →')}</button>${back}</div>`;
    }
    const [front, answer] = game.queue[0];
    return `${title}<div class="wq-top"><span>${say(`${game.known} of ${game.total} known`, `Sabes ${game.known} de ${game.total}`)}</span></div><div class="progress-line"><span style="width:${game.known / game.total * 100}%"></span></div>
      <button type="button" class="deck-card ${game.open ? 'open' : ''}" data-deck="flip" data-deck-focus><strong>${esc(front)}</strong><span>${game.open ? esc(answer) : say('Tap to flip', 'Toca para voltear')}</span></button>
      <div class="wq-row">${game.open ? `<button type="button" class="primary-btn" data-deck="knew">${say('✓ I knew it', '✓ La sabía')}</button><button type="button" class="secondary-btn" data-deck="again">${say('↺ Show it again', '↺ Repetirla')}</button>` : ''}${back}</div>`;
  }
  function draw(focus) {
    const card = content.querySelector('[data-deck-card]');
    if (!card) return;
    card.innerHTML = html();
    if (focus) card.querySelector('[data-deck-focus],[data-deck-pick],[data-deck]')?.focus({ preventScroll: true });
  }
  // The page is drawn again after every mistake card, so the deck goes back where it was.
  function add() {
    const page = content.querySelector('.flashcard-finish, .flashcard-review-card')?.closest('.page-wrap');
    if (!page) { if (content.childElementCount) game = null; return; }
    if (page.querySelector('[data-deck-card]')) return;
    page.insertAdjacentHTML('beforeend', '<section class="card wq-card" translate="no" data-deck-card></section>');
    draw();
  }
  new MutationObserver(add).observe(content, { childList: true });
  add();

  content.addEventListener('change', event => { const id = event.target.dataset?.deckPick; if (id) chosen[id] = event.target.value; });
  content.addEventListener('click', event => {
    const button = event.target instanceof Element ? event.target.closest('[data-deck]') : null;
    if (!button) return;
    const [act, id] = button.dataset.deck.split(':');
    if (act === 'start') start(id);
    else if (act === 'back') game = null;
    else if (!game?.queue.length) return;
    else if (act === 'flip') game.open = !game.open;
    else if (game.open) mark(act === 'knew');
    draw(true);
  });
})();
