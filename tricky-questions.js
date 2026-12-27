/* Tricky questions: the kinds of math question you miss most, each with a short round of new ones. */
(() => {
  const root = document.querySelector('#app-content'), title = document.querySelector('#page-title');
  if (!root || !title) return;
  const ROUND = 5, SHOWN = 12;
  let groups = [], round = null;
  const esc = value => escapeHtmlText(value);
  // Explanations use line breaks and bold. Everything else in them is shown as plain text.
  const why = text => esc(String(text || '')).replace(/&lt;(\/?b|br\s*\/?)&gt;/gi, '<$1>');
  const shuffle = list => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Puts missed questions of the same kind together, with the most missed kind first.
  function findGroups() {
    const found = new Map();
    readMistakeNotebook().forEach(item => {
      if (!item.prompt || !item.lesson) return;
      const key = `${item.grade}|${item.lesson}|${window.questionKind(item.prompt)}`;
      if (!found.has(key)) found.set(key, { grade: item.grade, lesson: item.lesson, items: [], misses: 0 });
      const group = found.get(key);
      group.items.push(item);
      group.misses += Number(item.attempts) || 1;
    });
    return [...found.values()].sort((a, b) => b.misses - a.misses);
  }
  function page(heading, text, body) {
    title.textContent = 'Tricky questions';
    root.innerHTML = `<div class="page-wrap tricky"><div class="hero-row"><div><span class="eyebrow">TURN MISSES INTO WINS</span><h1>${heading}</h1><p>${text}</p></div></div>${body}</div>`;
  }
  function home() {
    round = null;
    groups = findGroups();
    page('Tricky questions', groups.length ? 'These are the kinds of questions you miss most. Pick one and practice it with new numbers!' : 'When you miss a question in a lesson, its kind shows up here.',
      groups.length ? `<div class="tricky-list">${groups.slice(0, SHOWN).map((g, i) => `<article class="card tricky-card"><div class="tricky-top"><span class="skill-tag">${esc(g.grade)} · ${esc(g.lesson)}</span><small>Missed ${g.misses} ${g.misses === 1 ? 'time' : 'times'}</small></div><h2>${esc(g.items[0].prompt)}</h2><div class="mw-row"><button type="button" class="primary-btn" data-tricky="start:${i}">🎯 Practice this kind</button><button type="button" class="secondary-btn" data-tricky="done:${i}">I’ve got it now</button></div></article>`).join('')}</div>`
        : '<section class="card empty-state"><div class="mw-big">🌟</div><h2>No tricky questions right now</h2><p>Do a lesson and come back any time.</p><button type="button" class="primary-btn" data-view="home">Back to my learning</button></section>');
  }
  function start(group) {
    const fresh = shuffle(window.questionsLikeThis(group.items[0].prompt, group.lesson, group.grade));
    // Some kinds have only a few different questions, so the missed ones fill the rest of the round.
    const missed = group.items.map(item => ({ prompt: item.prompt, answer: item.correctAnswer, explanation: item.explanation }));
    const list = [...fresh, ...missed].filter((q, i, all) => all.findIndex(other => other.prompt === q.prompt) === i).slice(0, ROUND);
    round = { group, list, i: 0, right: 0, answered: false, ok: false, typed: '' };
    show();
  }
  function show() {
    const q = round.list[round.i], a = round.answered, art = a && !round.ok ? window.numoraPictureFor?.(q.prompt) : null;
    page(`Question ${round.i + 1} of ${round.list.length}`, `Right so far: ${round.right}`,
      `<form class="card mw-card" data-tricky-form><span class="skill-tag">${esc(round.group.lesson)}</span><h2>${esc(q.prompt)}</h2><input class="mw-input" aria-label="Your answer" placeholder="Answer" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(round.typed)}" ${a ? 'disabled' : ''}><div class="mw-note ${a ? (round.ok ? 'is-right' : 'is-wrong') : ''}" role="status">${a ? `${round.ok ? '✓ Correct! +5 XP' : `Not quite. The answer is ${esc(q.answer)}.`}${q.explanation ? `<p>${why(q.explanation)}</p>` : ''}` : ''}</div>${art ? `<div class="lmh"><div class="lmh-picture"><div role="img" aria-label="${esc(art.label)}">${art.art}</div></div></div>` : ''}<div class="mw-row">${a ? `<button type="button" class="primary-btn" data-tricky="next">${round.i + 1 < round.list.length ? 'Next question →' : 'See how I did →'}</button>` : '<button class="primary-btn">Check answer</button><button type="button" class="secondary-btn" data-tricky="home">Leave</button>'}</div></form>`);
    root.querySelector(a ? '[data-tricky="next"]' : '.mw-input').focus({ preventScroll: true });
  }
  function check() {
    const typed = root.querySelector('.mw-input').value.trim(), q = round.list[round.i];
    if (!typed) { showToast('Type an answer first!'); return; }
    round.typed = typed;
    const entered = typed.toLowerCase().replace(/[−–]/g, '-').replace(/^(-?)\$/, '$1').replace(/(\d),(?=\d{3}(?!\d))/g, '$1');
    round.ok = answerIsRight(entered, String(q.answer).trim().toLowerCase(), q.prompt);
    round.answered = true;
    accuracyAttempts = Number(localStorage.getItem('numoraAccuracyAttempts') || 0) + 1;
    localStorage.setItem('numoraAccuracyAttempts', String(accuracyAttempts));
    if (round.ok) {
      round.right++;
      accuracyCorrect = Number(localStorage.getItem('numoraAccuracyCorrect') || 0) + 1;
      localStorage.setItem('numoraAccuracyCorrect', String(accuracyCorrect));
      setXpBalance(getXpBalance() + 5, 'Tricky questions');
    }
    saveCurrentAccountProgress();
    show();
  }
  function finish() {
    const { right, list } = round, good = right >= Math.ceil(list.length * .8);
    page(`You got ${right} of ${list.length}!`, good ? 'This kind isn’t so tricky for you anymore.' : 'Each try makes it easier. Want another go?',
      `<section class="card empty-state"><div class="mw-big">${good ? '🏅' : '💪'}</div><h2>${good ? 'You’ve got this!' : 'Good practice!'}</h2><div class="mw-row"><button type="button" class="${good ? 'primary' : 'secondary'}-btn" data-tricky="clear">Take it off my list</button><button type="button" class="${good ? 'secondary' : 'primary'}-btn" data-tricky="again">Practice more like this</button><button type="button" class="secondary-btn" data-tricky="home">Back to my list</button></div></section>`);
    root.querySelector('.primary-btn').focus({ preventScroll: true });
  }
  function clear(group) {
    const ids = new Set(group.items.map(item => item.id));
    saveMistakeNotebook(readMistakeNotebook().filter(item => !ids.has(item.id)));
    showToast('Great work! That kind is off your list.');
    home();
  }
  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null, nav = target?.closest('[data-view="tricky"]'), button = target?.closest('[data-tricky]');
    if (!nav && !button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (nav) { home(); window.scrollTo(0, 0); document.querySelectorAll('.nav-item').forEach(x => x.classList.toggle('active', x.dataset.view === 'tricky')); return; }
    const [act, i] = button.dataset.tricky.split(':');
    if (act === 'home') home();
    else if (act === 'start') { start(groups[i]); window.scrollTo(0, 0); }
    else if (act === 'done') clear(groups[i]);
    else if (act === 'clear' && round) clear(round.group);
    else if (act === 'again' && round) start(round.group);
    else if (act === 'next' && round?.answered) { round.i++; round.answered = false; round.typed = ''; if (round.i < round.list.length) show(); else finish(); }
  }, true);
  root.addEventListener('submit', event => {
    if (!event.target.matches('[data-tricky-form]')) return;
    event.preventDefault();
    if (round && !round.answered) check();
  });
})();
