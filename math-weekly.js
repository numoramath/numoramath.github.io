/* Weekly mix for Math: 12 questions from this grade's lessons. The first finished try each week counts.
   The Grade test is on the same page: one question from every lesson, then a list of what to practice. */
(() => {
  const root = document.querySelector('#app-content'), title = document.querySelector('#page-title');
  if (!root || !title) return;
  const KEY = 'numoraSubject_mathWeekly', TOTAL = 12, TEST_KEY = 'numoraSubject_gradeTest', PASS = 0.8;
  let round = null;
  // First scores from the last 10 weeks, for both weekly mixes. Saved as [[week, score], ...], oldest first.
  const past = saved => (Array.isArray(saved.h) ? saved.h : saved.w ? [[saved.w, saved.s]] : []).filter(x => Array.isArray(x) && /^\d{4}-\d\d-\d\d$/.test(x[0]) && Number.isFinite(x[1]));
  window.numoraWeeks = {
    add: (saved, now, score) => { const list = past(saved); return (list.some(([w]) => w === now) ? list : [...list, [now, score]]).slice(-10); },
    chart(saved, total) {
      const list = past(saved);
      if (!list.length) return '';
      const label = w => new Date(`${w}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      return `<section class="card mw-chart"><h2>Your weekly scores</h2><ul>${list.map(([w, s]) => `<li title="Week of ${label(w)}: ${s} of ${total}"><span>${label(w)}</span><span class="mw-track" aria-hidden="true"><i style="width:${Math.min(100, s / total * 100)}%"></i></span><b>${s}<small> of ${total}</small></b></li>`).join('')}</ul><p>Each date is the Monday that week began.</p></section>`;
    }
  };
  const esc = value => escapeHtmlText(value);
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };
  const week = () => { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const shuffle = list => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Asks each lesson's own question maker, then puts the open lesson back the way it was.
  function questions(total = TOTAL) {
    const lessons = gradeSkillNames[selectedGrade] || gradeSkillNames['Grade 6'], before = window.currentActiveLesson, list = [], seen = new Set();
    try {
      for (let pass = 0; pass < 12 && list.length < total; pass++) for (const lesson of total === lessons.length ? lessons.filter(x => !list.some(q => q.lesson === x)) : shuffle(lessons)) {
        if (list.length >= total) break;
        window.currentActiveLesson = lesson;
        window.refreshLessonQuestionVariant?.();
        const q = window.lessonQuestionData();
        if (!q?.prompt || seen.has(q.prompt)) continue;
        seen.add(q.prompt);
        list.push({ lesson, prompt: String(q.prompt), answer: String(q.answer), why: String(q.explanation || '') });
      }
    } finally { window.currentActiveLesson = before; window.refreshLessonQuestionVariant?.(); }
    return list;
  }
  const page = (heading, text, body) => {
    title.textContent = round?.test ? 'Grade test' : 'Weekly mix';
    root.innerHTML = `<div class="page-wrap math-weekly"><div class="hero-row"><div><span class="eyebrow">EVERY LESSON AT ONCE</span><h1>${heading}</h1><p>${text}</p></div></div>${body}</div>`;
  };
  // Best grade test scores, saved as { 'Grade 5': [best, times finished] }.
  const tests = () => { try { return JSON.parse(localStorage.getItem(TEST_KEY) || '{}') || {}; } catch { return {}; } };
  const count = () => (gradeSkillNames[selectedGrade] || gradeSkillNames['Grade 6']).length;
  function testCard() {
    const [best, times] = tests()[selectedGrade] || [], open = paused?.grade === selectedGrade;
    return `<section class="card mw-home" data-mw-test><span class="mw-flag" aria-hidden="true">🎓</span><div><h2>Grade test: ${esc(selectedGrade)}</h2><p>One question from each of your ${count()} lessons. At the end you see what to practice. Get ${Math.ceil(count() * PASS)} right for a certificate!</p>${times ? `<p>Best score: ${best} of ${count()} · Tests finished: ${times}</p>` : ''}</div><button type="button" class="secondary-btn" data-mw="${open ? 'continue' : 'test'}">${open ? `Continue at question ${paused.i + 1} →` : 'Start the test →'}</button></section>`;
  }
  let paused = null;
  function home() {
    // Leaving in the middle of a grade test keeps your place until Numora is closed.
    if (round?.test) paused = round;
    round = null;
    const saved = read(), done = saved.w === week();
    page('Weekly mix', `${TOTAL} questions from your ${esc(selectedGrade)} lessons. Your first try each week is the one that counts.`,
      `<section class="card empty-state"><div class="mw-big">🏁</div><h2>${done ? `This week: ${saved.s} of ${TOTAL}` : 'You haven’t played this week'}</h2><p>${saved.n ? `Best score: ${saved.best} of ${TOTAL} · Weeks played: ${saved.n}` : 'Every question gets one try, so take your time.'}</p><button type="button" class="primary-btn" data-mw="start">${done ? 'Play again for practice →' : 'Start the weekly mix →'}</button></section>${testCard()}${window.numoraWeeks.chart(saved, TOTAL)}`);
  }
  function show() {
    const q = round.list[round.i], a = round.answered;
    page(`Question ${round.i + 1} of ${round.list.length}`, `Right so far: ${round.right}`,
      `<form class="card mw-card" data-mw-form><span class="skill-tag">${esc(q.lesson)}</span><h2>${esc(q.prompt)}</h2><input class="mw-input" aria-label="Your answer" placeholder="Answer" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(round.typed)}" ${a ? 'disabled' : ''}><div class="mw-note ${a ? (round.ok ? 'is-right' : 'is-wrong') : ''}" role="status">${a ? `${round.ok ? '✓ Correct! +10 XP' : `Not quite. The answer is ${esc(q.answer)}.`}${q.why ? `<p>${q.why}</p>` : ''}` : ''}</div><div class="mw-row">${a ? `<button type="button" class="primary-btn" data-mw="next">${round.i + 1 < round.list.length ? 'Next question →' : 'See my score →'}</button>` : '<button class="primary-btn">Check answer</button><button type="button" class="secondary-btn" data-mw="home">Leave</button>'}</div></form>`);
    root.querySelector(a ? '[data-mw="next"]' : '.mw-input').focus({ preventScroll: true });
  }
  function check() {
    const typed = root.querySelector('.mw-input').value.trim(), q = round.list[round.i];
    if (!typed) { showToast('Type an answer first!'); return; }
    round.typed = typed;
    const entered = typed.toLowerCase().replace(/[−–]/g, '-').replace(/^(-?)\$/, '$1').replace(/(\d),(?=\d{3}(?!\d))/g, '$1');
    round.ok = answerIsRight(entered, q.answer.trim().toLowerCase(), q.prompt);
    round.answered = true;
    accuracyAttempts = Number(localStorage.getItem('numoraAccuracyAttempts') || 0) + 1;
    localStorage.setItem('numoraAccuracyAttempts', String(accuracyAttempts));
    if (round.ok) {
      round.right++;
      accuracyCorrect = Number(localStorage.getItem('numoraAccuracyCorrect') || 0) + 1;
      localStorage.setItem('numoraAccuracyCorrect', String(accuracyCorrect));
      setXpBalance(getXpBalance() + 10, round.test ? 'Grade test' : 'Weekly mix');
    } else round.missed.push(q.lesson);
    saveCurrentAccountProgress();
    show();
  }
  function finishTest() {
    const { right, missed, grade } = round, total = round.list.length, all = tests(), [best = 0, times = 0] = all[grade] || [], passed = right >= Math.ceil(total * PASS);
    all[grade] = [Math.max(best, right), times + 1];
    localStorage.setItem(TEST_KEY, JSON.stringify(all));
    saveCurrentAccountProgress();
    paused = null;
    page(`Grade test: ${right} of ${total}!`, passed ? `You passed the ${esc(grade)} test!` : `Get ${Math.ceil(total * PASS)} right to pass. Practice a little and try again!`,
      `<section class="card empty-state"><div class="mw-big">${passed ? '🎓' : '💪'}</div><h2>${missed.length ? 'Lessons to practice' : 'You know every lesson!'}</h2>${missed.length ? `<div class="mw-row">${missed.map(lesson => `<button type="button" class="secondary-btn" data-action="review-mistake" data-grade="${esc(grade)}" data-lesson="${esc(lesson)}">${esc(lesson)}</button>`).join('')}</div>` : ''}<div class="mw-row">${passed ? `<button type="button" class="primary-btn" data-certificate="${esc(`${grade} Math test`)}" data-group="${esc(`${right} of ${total} right`)}" data-why="for passing the">🏆 Get your certificate</button>` : ''}<button type="button" class="${passed ? 'secondary-btn' : 'primary-btn'}" data-mw="home">Back to the tests</button></div></section>`);
    round = null;
  }
  function finish() {
    if (round.test) { finishTest(); return; }    const saved = read(), first = saved.w !== week(), { right } = round, total = round.list.length;
    localStorage.setItem(KEY, JSON.stringify({ w: week(), s: first ? right : saved.s, best: Math.max(Number(saved.best) || 0, right), n: (Number(saved.n) || 0) + (first ? 1 : 0), h: window.numoraWeeks.add(saved, week(), right) }));
    awardEarnedBadges();
    saveCurrentAccountProgress();
    round = null;
    page(`Weekly mix: ${right} of ${total}!`, first ? 'That’s your score for this week. A new week starts on Monday.' : `That was for practice. Your score this week is ${saved.s} of ${total}.`,
      `<section class="card empty-state"><div class="mw-big">${right === total ? '🏆' : '🏁'}</div><h2>${right === total ? 'A perfect score!' : 'Nice work!'}</h2><div class="mw-row"><button type="button" class="primary-btn" data-mw="home">See my weekly scores</button><button type="button" class="secondary-btn" data-view="home">Back to my learning</button></div></section>`);
  }
  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null, nav = target?.closest('[data-view="math-weekly"]'), button = target?.closest('[data-mw]');
    if (!nav && !button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (nav) { home(); window.scrollTo(0, 0); document.querySelectorAll('.nav-item').forEach(x => x.classList.toggle('active', x.dataset.view === 'math-weekly')); return; }
    const act = button.dataset.mw;
    if (act === 'home') home();
    else if (act === 'test') { paused = null; round = { test: true, grade: selectedGrade, list: questions(count()), missed: [], i: 0, right: 0, answered: false, typed: '' }; show(); }
    else if (act === 'continue' && paused) { round = paused; paused = null; if (round.answered) { round.i++; round.answered = false; round.typed = ''; } if (round.i < round.list.length) show(); else finish(); }
    else if (act === 'start') { round = { list: questions(), missed: [], i: 0, right: 0, answered: false, typed: '' }; show(); }
    else if (act === 'next' && round?.answered) { round.i++; round.answered = false; round.typed = ''; if (round.i < round.list.length) show(); else finish(); }
  }, true);
  // A small card on the Math home page.
  function homeCard() {
    const learn = root.querySelector('.continue-card');
    if (!learn || root.querySelector('.mw-home:not(.tp-home)')) return;
    const saved = read(), done = saved.w === week(), card = document.createElement('section');
    card.className = 'card mw-home';
    card.innerHTML = `<span class="mw-flag" aria-hidden="true">🏁</span><div><h2>Weekly mix</h2><p>${done ? `Your score this week: ${saved.s} of ${TOTAL}. A new week starts on Monday.` : `${TOTAL} questions from your ${esc(selectedGrade)} lessons. One score each week!`}</p></div><button type="button" class="${done ? 'secondary-btn' : 'primary-btn'}" data-view="math-weekly">${done ? 'Practice again' : 'Play now →'}</button>`;
    (root.querySelector('.gr-quests') || root.querySelector('.season-corner') || learn.parentElement).after(card);
  }
  new MutationObserver(homeCard).observe(root, { childList: true, subtree: true });
  homeCard();
  root.addEventListener('submit', event => {
    if (!event.target.matches('[data-mw-form]')) return;
    event.preventDefault();
    if (round && !round.answered) check();
  });
})();
