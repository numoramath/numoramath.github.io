/* Turns every subject into its own Numora app: sidebar, lessons, practice, progress.
   Lessons live in numora-subjects-data.js. Account, XP and daily goal are shared with Math.
   Uses "nsub-" classes for practice screens because the Math app watches and rewrites
   elements such as .practice-meta, .practice-controls and .stats-card. */
(() => {
  const DATA = window.NUMORA_SUBJECT_DATA;
  const content = document.querySelector('#app-content');
  const topbar = document.querySelector('.topbar');
  const pageTitle = document.querySelector('#page-title');
  const mathNav = document.querySelector('.sidebar nav');
  if (!DATA || !content || !topbar || !mathNav) return;

  const LEVELS = { e: 'Elementary', m: 'Middle school', h: 'High school & up' };
  const LEVEL_BADGES = { e: 'Elementary Expert', m: 'Middle School Master', h: 'High School Hero' };
  const LESSON_LENGTH = 10, ONE_TRY = ['weekly', 'test', 'think'];
  const LABS = {
    science: 'Water lab', english: 'Word sorter', history: 'Timeline builder',
    coding: 'Web page maker', geography: 'Continent sorter', art: 'Color mixer'
  };
  const VIEWS = [
    ['home', '⌂', 'My learning'], ['library', '◈', 'Skill library'], ['saved', '☆', 'Saved skills'],
    ['vocab', '▤', 'Vocabulary'], ['cards', '🗂', 'Flashcards'], ['lab', '🧪', ''], ['lab2', '🧩', ''],
    ['match', '🔗', 'Match up'], ['scramble', '🔤', 'Word scramble'], ['truth', '⚖️', 'True or false'], ['hunt', '🔎', 'Word search'], ['cross', '✏️', 'Crossword'], ['memo', '💭', 'Word memory'], ['mixed', '✎', 'Mixed quiz'], ['challenge', '⏱', 'Timed challenge'], ['review', '↺', 'Review lessons'],
    ['mistakes', '📓', 'Mistake notebook'], ['missed', '🎯', 'Words I missed'], ['weekly', '🏁', 'Weekly mix'], ['progress', '◒', 'Progress'], ['badges', '✹', 'Badges'], ['notes', '📝', 'My notes']
  ];

  // The side menu, in boxes of about 5. The first box is named after the subject.
  const MENU = [
    ['', ['home', 'library', 'saved', 'lab', 'lab2']], ['PRACTICE', ['vocab', 'cards', 'mixed', 'weekly', 'review']],
    ['GAMES', ['match', 'truth', 'challenge']], ['WORD GAMES', ['scramble', 'hunt', 'cross', 'memo']],
    ['YOUR SPACE', ['progress', 'badges', 'mistakes', 'missed', 'notes']]
  ];
  const menuBox = (name, buttons, open = false) => `<section class="nav-group ${open ? 'open' : ''}" role="group" aria-label="${name}"><button type="button" class="nav-label" aria-expanded="${open}">${name}</button>${buttons}</section>`;
  const menuButton = id => { const v = VIEWS.find(x => x[0] === id); return `<button type="button" class="nav-item" data-nsub-do="view:${id}"><span>${v[1]}</span> ${esc(viewName(v))}</button>`; };

  let subjectId = 'math';
  let mathGame = '';
  let quiz = null;
  let cards = null;
  let lab = null;
  let challengeTimer = 0;

  // ---------- helpers ----------
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Math has its own app, but it shares the word games.
  const sub = () => DATA[subjectId] || window.NUMORA_MATH_WORDS;
  const cap = text => text.charAt(0).toUpperCase() + text.slice(1);
  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function dayKey(offset = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function readJson(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || 'null');
      return value && typeof value === 'object' && Array.isArray(value) === Array.isArray(fallback) ? value : fallback;
    } catch { return fallback; }
  }
  function writeKey(key, value) {
    localStorage.setItem(key, value);
    window.saveCurrentAccountProgress?.();
  }

  // ---------- saved progress (short names keep it small enough for cloud sync) ----------
  function defaultLevel() {
    const grade = localStorage.getItem('numoraGrade') || 'Pre-K';
    if (/^Grade (6|7|8)$/.test(grade)) return 'm';
    return /^(Grade (9|10|11|12)|College)$/.test(grade) ? 'h' : 'e';
  }
  function state() {
    const saved = readJson(`numoraSubject_${subjectId}`, {});
    const s = {
      lv: LEVELS[saved.lv] ? saved.lv : defaultLevel(),
      done: Array.isArray(saved.done) ? saved.done : [],
      sv: Array.isArray(saved.sv) ? saved.sv : [],
      p: saved.p && typeof saved.p === 'object' ? saved.p : {},
      c: Number(saved.c) || 0, a: Number(saved.a) || 0,
      day: saved.day || '', n: Number(saved.n) || 0, run: Number(saved.run) || 0,
      best: Number(saved.best) || 0, mt: Number(saved.mt) || 0, tf: Number(saved.tf) || 0, ht: Number(saved.ht) || 0, ct: Number(saved.ct) || 0, me: Number(saved.me) || 0,
      row: Number(saved.row) || 0, bg: Array.isArray(saved.bg) ? saved.bg : [], tl: Number(saved.tl) || 0,
      dq: saved.dq && typeof saved.dq === 'object' ? saved.dq : {},
      mw: Array.isArray(saved.mw) ? saved.mw : [],
      hb: saved.hb && typeof saved.hb === 'object' ? saved.hb : {} // best scores on Easy and Hard, such as { 'mt-hard': 40 }
    };
    // Each level used to have 4 lessons. Whoever finished them keeps the badge now that there are more.
    if (!Array.isArray(saved.bg)) Object.entries(LEVEL_BADGES).forEach(([lv, name]) => { if ([0, 1, 2, 3].every(i => s.done.includes(lv + i))) s.bg.push(name); });
    // Bring over lessons finished in the earlier, shorter version of the subjects.
    const old = readJson('numoraSubjectCompleted', {});
    allLessons().forEach(l => { if (old[`${subjectId}|${l.title}`] && !s.done.includes(l.id)) s.done.push(l.id); });
    return s;
  }
  function saveState(s) { writeKey(`numoraSubject_${subjectId}`, JSON.stringify(s)); }
  const readMistakes = () => readJson(`numoraSubjectMistakes_${subjectId}`, []);
  const saveMistakes = list => writeKey(`numoraSubjectMistakes_${subjectId}`, JSON.stringify(list.slice(0, 40)));
  const streakOf = s => (s.day === dayKey() || s.day === dayKey(-1) ? s.run : 0);
  const todayOf = s => (s.day === dayKey() ? s.n : 0);

  function recordAnswer(correct) {
    const s = state();
    s.a++;
    s.row = correct ? s.row + 1 : 0;
    if (correct) {
      s.c++;
      if (s.day !== dayKey()) {
        s.run = s.day === dayKey(-1) ? s.run + 1 : 1;
        s.day = dayKey();
        s.n = 0;
      }
      s.n++;
    }
    badgeList(s); // Remembers badges, even if a streak ends later.
    saveState(s);
    // The Math app turns this exact message into XP, including any XP boost.
    if (correct) window.showToast?.('Question complete · +10 XP');
  }

  // Words to practice again: a miss adds the word, a right answer takes it off. Newest first.
  function noteWord(term, ok) {
    const s = state(), others = s.mw.filter(w => w !== term);
    if (ok && others.length === s.mw.length) return;
    s.mw = ok ? others : [term, ...others].slice(0, 15);
    saveState(s);
  }

  // ---------- lessons and questions ----------
  function lessonsFor(level) {
    return sub()[level].map(([title, desc, read, facts, extra = []], i) => ({ id: level + i, level, title, desc, read, facts, extra }));
  }
  function allLessons() { return Object.keys(LEVELS).flatMap(lessonsFor); }
  const lessonById = id => allLessons().find(l => l.id === id);

  function questionsFor(lesson) {
    const pick = (index, side) => shuffle([lesson.facts[index][side], ...shuffle(lesson.facts.filter((_, i) => i !== index)).slice(0, 3).map(f => f[side])]);
    const why = ([term, clue]) => `${term}: ${clue}.`;
    const byClue = lesson.facts.map((f, i) => ({ q: `Which one matches this clue? ${cap(f[1])}`, choices: pick(i, 0), a: f[0], exp: why(f), lesson: lesson.title, term: f[0] }));
    const byTerm = lesson.facts.map((f, i) => ({ q: `Which clue best matches “${f[0]}”?`, choices: pick(i, 1), a: f[1], exp: why(f), lesson: lesson.title, term: f[0] }));
    const extra = lesson.extra.map(([q, choices, a, exp]) => ({ q, choices: shuffle(choices), a, exp, lesson: lesson.title }));
    // Each word is asked one way, and about half of them each way. The other way only fills empty places.
    const order = shuffle(lesson.facts.map((_, i) => i)), first = order.map((i, k) => (k % 2 ? byTerm : byClue)[i]), rest = order.map((i, k) => (k % 2 ? byClue : byTerm)[i]);
    return shuffle([...shuffle(extra).slice(0, 4), ...first, ...rest].slice(0, LESSON_LENGTH));
  }
  function mixedQuestions(count) {
    return shuffle(lessonsFor(state().lv).flatMap(questionsFor)).slice(0, count);
  }

  // ---------- level test: 3 questions from each lesson of this level, one try each ----------
  // Best scores are saved as { science: { e: [best, times finished] } }.
  const TEST_KEY = 'numoraSubject_levelTest', PASS = 0.8;
  const testQuestions = () => lessonsFor(state().lv).flatMap(lesson => questionsFor(lesson).slice(0, 3));
  function testCard() {
    const lv = state().lv, total = lessonsFor(lv).length * 3, [best, times] = readJson(TEST_KEY, {})[subjectId]?.[lv] || [];
    return `<section class="card mw-home" data-level-test><span class="mw-flag" aria-hidden="true">🎓</span><div><h2>Level test: ${esc(sub().name)}</h2><p>${total} questions from every ${LEVELS[lv]} lesson. At the end you see what to practice. Get ${Math.ceil(total * PASS)} right for a certificate!</p>${times ? `<p>Best score: ${best} of ${total} · Tests finished: ${times}</p>` : ''}</div>${btn('go-test', 'Start the test →')}</section>`;
  }
  function finishTest({ right, total, missed, lv }) {
    const all = readJson(TEST_KEY, {}), mine = all[subjectId] ||= {}, [best = 0, times = 0] = mine[lv] || [], passed = right >= Math.ceil(total * PASS);
    mine[lv] = [Math.max(best, right), times + 1];
    writeKey(TEST_KEY, JSON.stringify(all));
    const again = lessonsFor(lv).filter(l => missed.includes(l.title)), name = `${sub().name} ${LEVELS[lv]} test`;
    page('Results', 'NICE WORK', `Level test: ${right} of ${total}!`, passed ? 'You passed the test!' : `Get ${Math.ceil(total * PASS)} right to pass. Practice a little and try again!`,
      `<section class="card empty-state"><div class="nsub-big">${passed ? '🎓' : '💪'}</div><h2>${again.length ? 'Lessons to practice' : 'You know every lesson!'}</h2><div class="mw-row">${again.map(l => btn(`lesson:${l.id}`, esc(l.title))).join('')}</div><div class="mw-row">${passed ? `<button type="button" class="primary-btn" data-certificate="${esc(name)}" data-group="${right} of ${total} right" data-why="for passing the">🏆 Get your certificate</button>` : ''}${btn('view:weekly', 'Back to the tests', !passed)}</div></section>`);
  }

  // ---------- Big thinker: 10 "think about it" questions from this level, one try each ----------
  // Best scores are saved as { science: { e: 9 } }. The first perfect score at each level gives XP.
  const THINK_KEY = 'numoraSubject_thinker', THINK_XP = 25;
  const thinkQuestions = () => shuffle(lessonsFor(state().lv).flatMap(l => l.extra.map(([q, choices, a, exp]) => ({ q, choices: shuffle(choices), a, exp, lesson: l.title })))).slice(0, 10);
  function thinkCard() {
    const best = readJson(THINK_KEY, {})[subjectId]?.[state().lv];
    return `<section class="card mw-home" data-big-thinker><span class="mw-flag" aria-hidden="true">🧠</span><div><h2>Big thinker quiz</h2><p>10 questions that make you think. One try each. Get all 10 right to win ${THINK_XP} XP!</p>${best >= 0 ? `<p>Best score: ${best} of 10${best === 10 ? ' ⭐' : ''}</p>` : ''}</div>${btn('go-think', 'Start thinking →')}</section>`;
  }
  function finishThink({ right, total, missed, lv }) {
    const all = readJson(THINK_KEY, {}), mine = all[subjectId] ||= {}, old = mine[lv] || 0, prize = right === total && old < total;
    mine[lv] = Math.max(old, right);
    writeKey(THINK_KEY, JSON.stringify(all));
    if (prize) window.setXpBalance?.(window.getXpBalance() + THINK_XP, 'Big thinker quiz');
    const again = lessonsFor(lv).filter(l => missed.includes(l.title));
    page('Results', 'NICE WORK', `Big thinker: ${right} of ${total}!`, right === total ? 'You got every question right!' : 'Get all 10 right to win the prize. The questions change each time!',
      `<section class="card empty-state"><div class="nsub-big">${right === total ? '🏆' : '🧠'}</div>${prize ? `<h2>+${THINK_XP} XP</h2>` : ''}${again.length ? `<h2>Lessons to practice</h2><div class="mw-row">${again.map(l => btn(`lesson:${l.id}`, esc(l.title))).join('')}</div>` : ''}<div class="mw-row">${btn('go-think', 'Think again →', true)}${btn('view:home', 'Back to my learning')}</div></section>`);
  }

  // Runs something as if another subject was open, so its progress goes to the right place.
  function inSubject(id, run) {
    const now = subjectId;
    subjectId = id;
    try { return run(); } finally { subjectId = now; }
  }

  // ---------- weekly mix: 2 questions from each of the 6 subjects ----------
  const WEEKLY_KEY = 'numoraSubject_weekly';
  const weekKey = () => dayKey(-((new Date().getDay() + 6) % 7)); // Monday of this week
  function weeklyQuestions() {
    return shuffle(Object.keys(DATA).flatMap(id => inSubject(id, () => mixedQuestions(2).map(q => ({ ...q, from: id, lesson: `${sub().name} · ${q.lesson}` })))));
  }
  function finishWeekly(right, total) {
    const saved = readJson(WEEKLY_KEY, {}), first = saved.w !== weekKey();
    const best = Math.max(Number(saved.best) || 0, right);
    writeKey(WEEKLY_KEY, JSON.stringify({ w: weekKey(), s: first ? right : saved.s, best, n: (Number(saved.n) || 0) + (first ? 1 : 0), h: window.numoraWeeks.add(saved, weekKey(), right) }));
    window.awardEarnedBadges?.();
    showResult(right === total ? '🏆' : '🏁', `Weekly mix: ${right} of ${total}!`, first ? 'That’s your score for this week. A new week starts on Monday.' : `That was for practice. Your score this week is ${saved.s} of ${total}.`, btn('view:weekly', 'See my weekly scores', true));
  }

  // ---------- Easy, Medium and Hard for the word games (the same choice as in the Game room) ----------
  const hardNow = () => window.numoraGameRoom?.tools.hardId() || 'medium';
  const byHard = (easy, medium, hard) => ({ easy, medium, hard }[hardNow()]);
  const getBest = (s, key) => Number(hardNow() === 'medium' || key === 'tf' ? s[key] : s.hb[`${key}-${hardNow()}`]) || 0;
  function setBest(s, key, value) { if (hardNow() === 'medium') s[key] = value; else s.hb = { ...s.hb, [`${key}-${hardNow()}`]: value }; }
  const everBest = (s, key) => s[key] > 0 || s.hb[`${key}-easy`] > 0 || s.hb[`${key}-hard`] > 0;
  function hardPicker(view) {
    const list = window.numoraGameRoom?.tools.HARD;
    return list ? `<div class="nsub-levels nsub-hard" role="group" aria-label="How hard">${Object.entries(list).map(([id, [icon, name]]) => `<button type="button" aria-pressed="${id === hardNow()}" class="${id === hardNow() ? 'active' : ''}" data-nsub-do="hard:${id}:${view}">${icon} ${name}</button>`).join('')}</div>` : '';
  }

  // After a win, one button plays the same game on the next level up.
  function harder(view) {
    const next = { easy: 'medium', medium: 'hard' }[hardNow()], look = window.numoraGameRoom?.tools.HARD[next];
    return look ? btn(`hard:${next}:${view}`, `${look[0]} Play it on ${look[1]} →`) : '';
  }

  // ---------- two players on one screen: they take turns, with no XP ----------
  const DUO_FACES = ['⭐', '🌙'];
  const duoHtml = (view, on, points, turn) => `<div class="nsub-row nsub-duo" role="group" aria-label="Who is playing">${[['one', '🙂 One player'], ['two', '👫 Two players']].map(([id, text]) => `<button type="button" class="secondary-btn ${(id === 'two') === on ? 'on' : ''}" aria-pressed="${(id === 'two') === on}" data-nsub-do="duo:${id}:${view}">${text}</button>`).join('')}</div>${on ? `<small>Two players is just for fun, so it gives no XP.</small><div class="nsub-row nsub-duo" role="group" aria-label="Score">${DUO_FACES.map((face, i) => `<span class="${i === turn ? 'on' : ''}" aria-label="${i ? 'Moon' : 'Star'}: ${points[i]}">${face} <b>${points[i]}</b></span>`).join('')}</div>` : ''}`;
  function duoEnd([star, moon]) {
    const first = star > moon ? 0 : 1;
    return star === moon ? `It’s a tie, ${star} to ${moon}. Good game!` : `🎉 ${DUO_FACES[first]} wins ${Math.max(star, moon)} to ${Math.min(star, moon)}! Good game, ${DUO_FACES[1 - first]}.`;
  }

  // ---------- shared page pieces ----------
  // Every game page links to the other games.
  const GAME_VIEWS = ['match', 'scramble', 'truth', 'hunt', 'cross', 'memo'].map(id => VIEWS.find(v => v[0] === id));
  const gameRow = title => (GAME_VIEWS.some(v => v[2] === title) ? `<div class="nsub-games" role="group" aria-label="Choose a game">${GAME_VIEWS.map(([id, icon, name]) => `<button type="button" class="nsub-pill ${name === title ? 'active' : ''}" aria-pressed="${name === title}" data-nsub-do="view:${id}">${icon} ${name}</button>`).join('')}</div>${hardPicker(GAME_VIEWS.find(v => v[2] === title)[0])}` : '');
  function page(title, eyebrow, heading, text, body, action = '') {
    if (pageTitle) pageTitle.textContent = `${sub().name} · ${title}`;
    content.innerHTML = `<div class="page-wrap nsub-page"><div class="hero-row"><div><span class="eyebrow">${esc(eyebrow)}</span><h1>${heading}</h1><p>${esc(text)}</p></div>${action}</div>${gameRow(title)}${body}</div>`;
    window.scrollTo?.(0, 0);
  }
  const btn = (action, label, primary = false) => `<button type="button" class="${primary ? 'primary-btn' : 'secondary-btn'}" data-nsub-do="${esc(action)}">${label}</button>`;
  const empty = (icon, title, text, action) => `<section class="card empty-state"><div class="nsub-big">${icon}</div><h2>${title}</h2><p>${text}</p>${action}</section>`;
  const bar = pct => `<div class="nsub-bar-line"><span style="width:${Math.max(0, Math.min(100, pct))}%"></span></div>`;
  function levelPicker(s) {
    return `<div class="nsub-levels" role="group" aria-label="Choose a level">${Object.entries(LEVELS).map(([id, name]) => `<button type="button" aria-pressed="${id === s.lv}" class="${id === s.lv ? 'active' : ''}" data-nsub-do="level:${id}">${name}</button>`).join('')}</div>`;
  }
  function lessonCard(lesson, s) {
    const done = s.done.includes(lesson.id);
    const count = done ? LESSON_LENGTH : Math.min(LESSON_LENGTH, Number(s.p[lesson.id]) || 0);
    const saved = s.sv.includes(lesson.id);
    return `<article class="card nsub-lesson-card"><div class="nsub-card-top"><span class="skill-icon">${done ? '✓' : sub().icon}</span><button type="button" class="nsub-star" data-nsub-do="star:${lesson.id}" aria-pressed="${saved}" aria-label="${saved ? 'Remove' : 'Save'} ${esc(lesson.title)}">${saved ? '★' : '☆'}</button><span class="level ${done ? 'finished' : ''}">${done ? '✓ Finished' : count ? `${count}/${LESSON_LENGTH}` : 'Not started'}</span></div><h3>${esc(lesson.title)}</h3><p>${esc(lesson.desc)}</p><small>${LEVELS[lesson.level]}</small>${bar(count * 10)}${btn(`lesson:${lesson.id}`, done ? 'Review lesson →' : count ? 'Continue →' : 'Start lesson →', !done)}</article>`;
  }
  const grid = (lessons, s) => `<div class="nsub-grid">${lessons.map(l => lessonCard(l, s)).join('')}</div>`;
  const viewName = ([id, , name]) => name || (id === 'lab2' ? LABS2 : LABS)[subjectId];
  const nextLesson = s => lessonsFor(s.lv).find(l => !s.done.includes(l.id));

  // ---------- screens ----------
  const screens = {
    home() {
      const s = state(), next = nextLesson(s), goal = window.dailyQuestionGoal?.() || 5, today = todayOf(s);
      const levelLessons = lessonsFor(s.lv), finished = levelLessons.filter(l => s.done.includes(l.id)).length;
      const count = next ? Number(s.p[next.id]) || 0 : 0;
      const main = next
        ? `<span class="skill-tag">${esc(LEVELS[s.lv].toUpperCase())} · ${esc(sub().name.toUpperCase())}</span><h2>${esc(next.title)}</h2><p>${esc(next.desc)}</p><p>${count ? `Pick up where you left off · ${count} of ${LESSON_LENGTH} questions` : 'Your next lesson is ready to go.'}</p>${bar(count * 10)}${btn(`lesson:${next.id}`, count ? 'Continue lesson →' : 'Start lesson →', true)}`
        : `<span class="skill-tag">LEVEL COMPLETE</span><h2>You finished ${esc(LEVELS[s.lv])} ${esc(sub().name)}! 🏆</h2><p>Try another level, or keep your skills sharp with a mixed quiz.</p>${btn('view:mixed', 'Take a mixed quiz →', true)} <button type="button" class="secondary-btn" data-certificate="${esc(`Numora ${sub().name}`)}" data-group="${esc(`All ${levelLessons.length} ${LEVELS[s.lv]} lessons`)}" data-why="for finishing every lesson in">🎓 Get your certificate</button>`;
      page('My learning', `NUMORA ${sub().name.toUpperCase()}`, `${sub().icon} Welcome to Numora ${esc(sub().name)}`, sub().tagline,
        `${levelPicker(s)}<div class="nsub-home"><section class="card nsub-next">${main}</section><section class="card nsub-snap"><h3>Your ${esc(sub().name)} snapshot</h3><dl><div><dt>Answer accuracy</dt><dd>${s.a ? Math.round(s.c / s.a * 100) + '%' : '—'}</dd></div><div><dt>${esc(sub().name)} streak</dt><dd>${streakOf(s)} day${streakOf(s) === 1 ? '' : 's'}</dd></div><div><dt>Correct today</dt><dd>${today} of ${goal}</dd></div><div><dt>Lessons finished</dt><dd>${finished} of ${levelLessons.length}</dd></div></dl></section></div>${wordCard(s)}${dailyCard(s)}
        <div class="section-heading"><h2>${esc(LEVELS[s.lv])} lessons</h2>${btn('view:library', 'See all lessons')}</div>${grid(levelLessons, s)}
        ${thinkCard()}<div class="section-heading"><h2>More ways to learn</h2></div><div class="nsub-tools">${['lab', 'lab2', 'match', 'scramble', 'truth', 'hunt', 'cross', 'memo', 'cards', 'challenge', 'mixed', 'weekly', 'missed'].map(id => { const v = VIEWS.find(x => x[0] === id); return `<button type="button" class="card" data-nsub-do="view:${id}"><span>${v[1]}</span><strong>${esc(viewName(v))}</strong></button>`; }).join('')}</div>`);
    },
    library() {
      const s = state();
      page('Skill library', 'FIND YOUR NEXT WIN', 'Skill library', `Every ${sub().name} lesson, from elementary to high school.`,
        `<label class="nsub-field">Search lessons<input type="search" id="nsub-search" placeholder="Search ${esc(sub().name)} lessons…" autocomplete="off"></label>${Object.entries(LEVELS).map(([id, name]) => `<section class="nsub-group"><div class="section-heading"><h2>${name}</h2></div>${grid(lessonsFor(id), s)}</section>`).join('')}<p id="nsub-none" class="hidden">No lessons match your search.</p>`);
    },
    saved() {
      const s = state(), list = allLessons().filter(l => s.sv.includes(l.id));
      page('Saved skills', 'YOUR SHORTLIST', 'Saved skills', 'Keep lessons you want to practice in one place.', list.length ? grid(list, s) : empty('☆', 'No saved skills yet', 'Tap the star on any lesson to add it here.', btn('view:library', 'Explore lessons', true)));
    },
    vocab() {
      const s = state();
      page('Vocabulary', 'KEY WORDS', `${esc(sub().name)} vocabulary`, 'Look up the important words from your lessons.',
        `${levelPicker(s)}<label class="nsub-field">Search words<input type="search" id="nsub-search" placeholder="Search words or meanings…" autocomplete="off"></label>${lessonsFor(s.lv).map(l => `<section class="nsub-group card nsub-words"><h2>${esc(l.title)}</h2><dl>${l.facts.map(([t, c]) => `<div class="nsub-item"><dt>${esc(t)}</dt><dd>${esc(c)}</dd></div>`).join('')}</dl></section>`).join('')}<p id="nsub-none" class="hidden">No words match your search.</p>`);
    },
    cards() {
      cards = { list: shuffle(lessonsFor(state().lv).flatMap(l => l.facts)), i: 0, flipped: false, known: 0 };
      renderCard();
    },
    lab() { startLab(); },
    lab2() { startTool(); },
    match() { startMatch(); },
    scramble() { startScramble(); },
    truth() { startTruth(); },
    mixed() {
      const s = state();
      page('Mixed quiz', 'TEST YOURSELF', 'Mixed quiz', 'Questions from every lesson at your level, all shuffled together.', `${levelPicker(s)}<section class="card empty-state"><div class="nsub-big">✎</div><h2>How many questions?</h2><div class="nsub-row">${[5, 10, 20].map(n => btn(`mixed:${n}`, `${n} questions`, n === 10)).join('')}</div></section>`);
    },
    challenge() {
      const s = state();
      page('Timed challenge', 'BEAT THE CLOCK', '60-second challenge', 'Answer as many questions as you can in one minute.', `${levelPicker(s)}<section class="card empty-state"><div class="nsub-big">⏱</div><h2>Best score: ${s.best}</h2><p>You move to the next question as soon as you pick an answer.</p>${btn('go-challenge', 'Start challenge →', true)}</section>`);
    },
    review() {
      const s = state(), list = allLessons().filter(l => s.done.includes(l.id));
      page('Review lessons', 'KEEP IT FRESH', 'Review what you learned', 'Practice finished lessons again to strengthen your memory.', list.length ? grid(list, s) : empty('↺', 'No finished lessons yet', 'Finish a lesson and it will appear here.', btn('view:library', 'Find a lesson', true)));
    },
    mistakes() {
      const list = readMistakes();
      page('Mistake notebook', 'LEARN FROM EACH TRY', 'Mistake notebook', 'Questions you missed. Get one right in practice and it leaves the list.',
        list.length ? `<div class="nsub-row nsub-left">${btn('fix-mistakes', `Practice ${list.length > 10 ? '10 of ' : ''}${list.length} missed question${list.length === 1 ? '' : 's'} →`, true)}</div>${list.map(m => `<article class="card nsub-mistake"><span class="skill-tag">${esc(m.lesson)}</span><h3>${esc(m.q)}</h3><p>You chose <strong>${esc(m.w)}</strong>. The answer is <strong>${esc(m.a)}</strong>.</p></article>`).join('')}` : empty('📓', 'No mistakes to review', 'Questions you miss will be saved here automatically.', btn('view:home', 'Back to my learning', true)));
    },
    hunt() { startHunt(); },
    cross() { startCross(); },
    memo() { startMemo(); },
    missed() {
      const s = state(), found = s.mw.map(findWord).filter(Boolean);
      page('Words I missed', 'ONE MORE TRY', 'Words I missed', 'Words you got wrong in a quiz or a game. Get one right and it leaves the list.',
        found.length ? `<div class="nsub-row nsub-left">${btn('fix-words', `Practice ${Math.min(10, found.length)} word${found.length === 1 ? '' : 's'} →`, true)}${btn('print-words', '🖨 Print my list')}</div><section class="card nsub-words"><dl>${found.map(({ lesson, fact }) => `<div class="nsub-item"><dt>${esc(fact[0])}</dt><dd>${esc(fact[1])} <small>(${esc(lesson.title)})</small></dd></div>`).join('')}</dl></section>` : empty('🎯', 'No words to practice', 'When you miss a word, it shows up here.', btn('view:home', 'Back to my learning', true)));
    },
    weekly() {
      const saved = readJson(WEEKLY_KEY, {}), done = saved.w === weekKey();
      page('Weekly mix', 'EVERY SUBJECT AT ONCE', 'Weekly mix', '12 questions: 2 from each subject, at the level you picked there. Your first try each week is the one that counts.',
        `<section class="card empty-state"><div class="nsub-big">🏁</div><h2>${done ? `This week: ${saved.s} of 12` : 'You haven’t played this week'}</h2><p>${saved.n ? `Best score: ${saved.best} of 12 · Weeks played: ${saved.n}` : 'Every question gets one try, so take your time.'}</p>${btn('go-weekly', done ? 'Play again for practice →' : 'Start the weekly mix →', true)}</section>${testCard()}${window.numoraWeeks.chart(saved, 12)}`);
    },
    progress() {
      const s = state(), total = allLessons().length;
      page('Progress', 'SMALL STEPS, VISIBLE GROWTH', `${esc(sub().name)} progress`, `${s.done.length} of ${total} lessons finished.`,
        `<div class="nsub-stats">${[['Correct answers', s.c], ['Accuracy', s.a ? Math.round(s.c / s.a * 100) + '%' : '—'], ['Current streak', `${streakOf(s)} day${streakOf(s) === 1 ? '' : 's'}`], ['Best challenge', s.best]].map(([k, v]) => `<div class="card"><strong>${v}</strong><small>${k}</small></div>`).join('')}</div>${Object.entries(LEVELS).map(([id, name]) => { const ls = lessonsFor(id), n = ls.filter(l => s.done.includes(l.id)).length; return `<section class="card nsub-level-progress"><div><h3>${name}</h3><span>${n} of ${ls.length} lessons</span></div>${bar(n / ls.length * 100)}<ul>${ls.map(l => `<li>${s.done.includes(l.id) ? '✓' : '○'} ${esc(l.title)}</li>`).join('')}</ul></section>`; }).join('')}`);
    },
    badges() {
      const s = state(), list = badgeList(s);
      saveState(s);
      const earned = list.filter(b => b[3]).length;
      page('Badges', 'CELEBRATE MILESTONES', `${esc(sub().name)} badges`, `${earned} of ${list.length} earned.`, `<div class="nsub-badges">${list.map(([icon, name, how, got]) => `<div class="card ${got ? 'earned' : ''}"><span>${got ? icon : '🔒'}</span><strong>${esc(name)}</strong><small>${esc(how)}</small></div>`).join('')}</div>`);
    },
    notes() {
      page('My notes', 'YOUR SPACE', `${esc(sub().name)} notes`, 'Write anything you want to remember. It saves as you type.', `<label class="nsub-field">Notes<textarea id="nsub-notes" rows="14" maxlength="5000" placeholder="Start writing…">${esc(localStorage.getItem(`numoraSubjectNotes_${subjectId}`) || '')}</textarea></label>`);
    }
  };

  // A badge you earned stays earned: s.bg keeps the names.
  function findWord(term) {
    for (const lesson of allLessons()) { const fact = lesson.facts.find(f => f[0] === term); if (fact) return { lesson, fact }; }
    return null;
  }
  // Page 1 is the word list to study. Page 2 has only the clues, to write the words from memory.
  function printWords() {
    const found = state().mw.map(findWord).filter(Boolean);
    if (!found.length) return;
    document.querySelector('#nsub-print')?.remove();
    const frame = document.createElement('iframe');
    frame.id = 'nsub-print';
    frame.title = 'Words to print';
    frame.style.cssText = 'position:fixed;width:0;height:0;border:0;visibility:hidden';
    frame.srcdoc = `<!doctype html><meta charset="utf-8"><title>Numora words</title><style>body{font:17px sans-serif;margin:32px;color:#000}h1{font-size:22px}p{margin:0 0 14px;line-height:1.4;break-inside:avoid}.n{break-before:page}</style><h1>${esc(sub().name)}: words to practice</h1>${found.map(({ fact }) => `<p><b>${esc(fact[0])}</b>: ${esc(cap(fact[1]))}</p>`).join('')}<h1 class="n">Now try it: write the word</h1><p>Name: ____________________ Date: ____________</p>${shuffle(found).map(({ fact }, i) => `<p>${i + 1}. ${esc(cap(fact[1]))}<br>______________________</p>`).join('')}`;
    frame.onload = () => { frame.contentWindow.focus(); frame.contentWindow.print(); };
    document.body.appendChild(frame);
  }
  function badgeList(s) {
    const levelDone = id => lessonsFor(id).every(l => s.done.includes(l.id));
    const list = [
      ['✨', 'First Answer', 'Get 1 question right', s.c >= 1], ['🎯', 'Sharp Shooter', 'Get 25 questions right', s.c >= 25],
      ['💯', 'Century', 'Get 100 questions right', s.c >= 100], ['🌟', 'Subject Star', 'Get 150 questions right', s.c >= 150],
      ['🚀', 'Quick Starter', 'Finish 1 lesson', s.done.length >= 1], ['📚', 'Lesson Learner', 'Finish 6 lessons', s.done.length >= 6],
      ['🌱', 'Elementary Expert', 'Finish every elementary lesson', levelDone('e')], ['🏅', 'Middle School Master', 'Finish every middle school lesson', levelDone('m')],
      ['🎓', 'High School Hero', 'Finish every high school lesson', levelDone('h')], ['🔥', 'On a Roll', 'Reach a 3-day streak', s.run >= 3],
      ['⚡', 'Speedy Thinker', 'Score 8 in a timed challenge', s.best >= 8], ['🧠', 'Precision', 'Get 10 answers right in a row', s.row >= 10],
      ['🔗', 'Match Master', 'Finish a Match up in 60 seconds', [s.mt, s.hb['mt-hard']].some(time => time > 0 && time <= 60)],
      ['⚖️', 'Fact Checker', 'Get 5 in a row in True or false', s.tf >= 5],
      ['🧩', 'Tool Master', TOOL_GOALS[subjectId]?.[0] || 'Get 7 of 8 in the ' + LABS2[subjectId], s.tl >= (TOOL_GOALS[subjectId]?.[1] || 7)],
      ['🔎', 'Word Finder', 'Finish a Word search with no help', everBest(s, 'ht')], ['✏️', 'Crossword Champ', 'Finish a Crossword with no hints', everBest(s, 'ct')],
      ['📅', 'Daily Thinker', 'Get 5 daily questions right', (Number(s.dq.n) || 0) >= 5]
    ].map(([icon, name, how, got]) => [icon, name, how, got || s.bg.includes(name)]);
    s.bg = list.filter(b => b[3]).map(b => b[1]);
    return list;
  }

  // ---------- one question a day: the same for everyone at that level ----------
  function daily(s) {
    // Turns text into a number that is always the same for the same text.
    const mix = text => { let n = 2166136261; for (const c of text) n = Math.imul(n ^ c.charCodeAt(0), 16777619); n ^= n >>> 15; n = Math.imul(n, 2246822507); return (n ^ n >>> 13) >>> 0; };
    const seed = `${dayKey()}|${subjectId}|${s.lv}|`;
    const lessons = lessonsFor(s.lv), lesson = lessons[mix(seed) % lessons.length], fact = lesson.facts[mix(`${seed}fact`) % lesson.facts.length];
    const order = list => [...list].sort((x, y) => mix(seed + x) - mix(seed + y));
    const others = order(lesson.facts.filter(f => f !== fact).map(f => f[0])).slice(0, 3);
    return { term: fact[0], clue: fact[1], choices: order([fact[0], ...others]) };
  }
  // A new word each day. It is never the answer to that day's question.
  function wordCard(s) {
    const all = lessonsFor(s.lv).flatMap(l => l.facts.map(([term, clue]) => ({ term, clue, lesson: l })));
    // Goes through the list in big steps, so words don't come back until all were shown.
    const day = Math.floor(new Date(`${dayKey()}T12:00:00`).getTime() / 864e5), at = day * 7 % all.length, w = all[at].term === daily(s).term ? all[(at + 1) % all.length] : all[at];
    return `<section class="card nsub-daily nsub-word-day"><div><span class="skill-tag">💡 WORD OF THE DAY</span></div><h2>${esc(w.term)}</h2><p>${esc(cap(w.clue))}.</p>${btn(`lesson:${w.lesson.id}`, `Learn more in ${w.lesson.title} →`)}</section>`;
  }
  function dailyCard(s) {
    const top = `<div><span class="skill-tag">📅 QUESTION OF THE DAY</span></div>`, right = Number(s.dq.n) || 0, total = right ? ` You have ${right} right so far.` : '';
    if (s.dq.d === dayKey()) return `<section class="card nsub-daily">${top}<p role="status"><strong>${s.dq.ok ? '✓ You got it!' : 'Not quite.'}</strong> ${esc(s.dq.t)}: ${esc(s.dq.c)}.</p><small>Come back tomorrow for a new one.${total}</small></section>`;
    const q = daily(s);
    return `<section class="card nsub-daily">${top}<p>Which one matches this clue?</p><h2>${esc(cap(q.clue))}</h2><div class="nsub-row nsub-left">${q.choices.map((c, i) => btn(`daily:${i}`, esc(c))).join('')}</div></section>`;
  }
  function dailyAct(index) {
    const s = state();
    if (s.dq.d === dayKey()) return;
    const q = daily(s), ok = q.choices[index] === q.term;
    s.dq = { d: dayKey(), ok: ok ? 1 : 0, t: q.term, c: q.clue, n: (Number(s.dq.n) || 0) + (ok ? 1 : 0) };
    saveState(s);
    recordAnswer(ok);
    noteWord(q.term, ok);
    const top = window.scrollY;
    screens.home();
    window.scrollTo?.(0, top);
  }

  // ---------- reading page, then questions ----------
  function openLesson(id) {
    const lesson = lessonById(id);
    if (!lesson) return;
    const count = Number(state().p[id]) || 0;
    page(lesson.title, `${LEVELS[lesson.level]} · LEARN FIRST`, esc(lesson.title), lesson.desc,
      `<section class="card nsub-read"><p>${esc(lesson.read)}</p><h2>Key ideas</h2><dl>${lesson.facts.map(([t, c]) => `<div><dt>${esc(t)}</dt><dd>${esc(c)}</dd></div>`).join('')}</dl><div class="nsub-row nsub-left">${btn(`practice:${id}`, count ? `Continue practice (${count}/${LESSON_LENGTH}) →` : 'Start practice →', true)}${readBtn()}${btn('view:library', 'Back to lessons')}</div></section>`);
  }
  // Reads the lesson, or the question and its answers, out loud. Pressing it again stops it.
  const synth = window.speechSynthesis;
  const readBtn = () => synth && typeof SpeechSynthesisUtterance !== 'undefined' ? btn('read', '🔊 Read to me') : '';
  let reading = null;
  function stopReading() {
    if (!reading) return;
    const { button, label } = reading;
    reading = null;
    synth.cancel();
    if (button.isConnected) { button.textContent = label; button.setAttribute('aria-pressed', 'false'); }
  }
  function readAloud() {
    const button = content.querySelector('[data-nsub-do="read"]'), again = reading?.button === button;
    stopReading();
    if (!button || again) return;
    const es = localStorage.getItem('numoraLanguage') === 'es', part = content.querySelector('.nsub-read, .nsub-question');
    const lines = [...part.querySelectorAll('.nsub-read > p, h1, h2, dl > div, [data-nsub-choice]:not(.gone), .nsub-feedback')].map(el => (el.children.length ? [...el.children].map(x => x.textContent.trim()).join(': ') : el.textContent).trim()).filter(Boolean);
    reading = { button, label: button.textContent };
    button.textContent = es ? '⏹ Parar' : '⏹ Stop';
    button.setAttribute('aria-pressed', 'true');
    synth.cancel();
    const mine = reading;
    lines.forEach((line, i) => {
      const speech = new SpeechSynthesisUtterance(line.replace(/[✓→💡]/gu, ''));
      // The English subject stays in English, even when Numora is in Spanish.
      speech.lang = es && subjectId !== 'english' ? 'es-US' : 'en-US';
      if (i === lines.length - 1) speech.onend = () => { if (reading === mine) stopReading(); };
      synth.speak(speech);
    });
  }
  new MutationObserver(() => { if (reading && !reading.button.isConnected) stopReading(); }).observe(content, { childList: true, subtree: true });
  function startLesson(id) {
    const lesson = lessonById(id);
    if (!lesson) return;
    const done = Math.min(LESSON_LENGTH - 1, Number(state().p[id]) || 0);
    quiz = { kind: 'lesson', id, title: lesson.title, total: LESSON_LENGTH, done, queue: questionsFor(lesson).slice(0, LESSON_LENGTH - done), right: 0, tries: 0 };
    renderQuestion();
  }
  function renderQuestion() {
    const q = quiz.queue[0], timed = quiz.kind === 'challenge';
    quiz.choice = null;
    quiz.answered = false;
    const hints = !timed && !ONE_TRY.includes(quiz.kind) && q.choices.length > 2;
    if (pageTitle) pageTitle.textContent = `${sub().name} · ${quiz.title}`;
    content.innerHTML = `<div class="page-wrap nsub-page"><div class="nsub-meta">${btn('quit', '← Leave')}${timed ? `<strong id="nsub-clock">${Math.max(0, Math.ceil((quiz.ends - Date.now()) / 1000))}s left</strong><span>Score: ${quiz.right}</span>` : `<span>Question ${quiz.done + 1} of ${quiz.total}</span>`}</div>${timed ? '' : bar(quiz.done / quiz.total * 100)}<section class="card nsub-question"><span class="skill-tag">${DATA[q.from || subjectId].icon} ${esc(q.lesson)}</span><h1>${esc(q.q)}</h1><div class="nsub-choices">${q.choices.map((c, i) => `<button type="button" aria-pressed="false" data-nsub-choice="${i}">${esc(q.term && q.a !== q.term ? cap(c) : c)}</button>`).join('')}</div><div class="nsub-feedback" role="status"></div>${timed ? '' : `<div class="nsub-row">${btn('check', 'Check answer', true)}${hints ? btn('hint', '💡 Hint') : ''}${readBtn()}</div>`}</section></div>`;
  }
  // A hint takes away two wrong answers. One hint for each question.
  function giveHint() {
    if (!quiz || quiz.answered) return;
    const q = quiz.queue[0], buttons = [...content.querySelectorAll('[data-nsub-choice]')];
    const wrong = shuffle(q.choices.map((c, i) => i).filter(i => q.choices[i] !== q.a)).slice(0, 2);
    wrong.forEach(i => { buttons[i].disabled = true; buttons[i].classList.add('gone'); buttons[i].classList.remove('selected'); buttons[i].setAttribute('aria-pressed', 'false'); });
    if (wrong.includes(quiz.choice)) quiz.choice = null;
    content.querySelector('[data-nsub-do="hint"]')?.remove();
    content.querySelector('.nsub-feedback').textContent = '💡 Two wrong answers are gone. Which one is left?';
    buttons.find(b => !b.disabled)?.focus({ preventScroll: true });
  }
  function chooseAnswer(index) {
    if (!quiz || quiz.answered || content.querySelector(`[data-nsub-choice="${index}"]`)?.disabled) return;
    quiz.choice = index;
    content.querySelectorAll('[data-nsub-choice]').forEach((b, i) => { b.classList.toggle('selected', i === index); b.setAttribute('aria-pressed', String(i === index)); });
    if (quiz.kind === 'challenge') checkAnswer();
  }
  function checkAnswer() {
    if (!quiz) return;
    if (quiz.answered) { nextQuestion(); return; }
    if (quiz.choice === null) { window.showToast?.('Pick an answer first!'); return; }
    const q = quiz.queue[0], picked = q.choices[quiz.choice], ok = picked === q.a;
    quiz.answered = true;
    quiz.tries++;
    if (ok) quiz.right++;
    inSubject(q.from || subjectId, () => {
      recordAnswer(ok);
      if (q.term) noteWord(q.term, ok);
      const mistakes = readMistakes(), others = mistakes.filter(m => m.q !== q.q);
      if (!ok) saveMistakes([{ q: q.q, choices: q.choices, a: q.a, exp: q.exp, lesson: q.from ? q.lesson.split(' · ').slice(1).join(' · ') : q.lesson, term: q.term, w: picked }, ...others]);
      else if (quiz.kind === 'mistakes' && others.length !== mistakes.length) saveMistakes(others);
    });
    const oneTry = ONE_TRY.includes(quiz.kind);
    if (!ok) quiz.missed?.push(q.lesson);

    if (quiz.kind === 'challenge') {
      quiz.queue.shift();
      if (!quiz.queue.length) quiz.queue = mixedQuestions(40);
      renderQuestion();
      return;
    }
    quiz.queue.shift();
    if (ok || oneTry) {
      quiz.done++;
      if (quiz.kind === 'lesson') { const s = state(); if (!s.done.includes(quiz.id)) { s.p[quiz.id] = quiz.done; saveState(s); } }
    } else quiz.queue.push({ ...q, choices: shuffle(q.choices) }); // Missed questions come back at the end.
    content.querySelectorAll('[data-nsub-choice]').forEach((b, i) => {
      b.disabled = true;
      if (q.choices[i] === q.a) b.classList.add('right');
      else if (i === quiz.choice) b.classList.add('wrong');
    });
    const feedback = content.querySelector('.nsub-feedback');
    feedback.className = `nsub-feedback ${ok ? 'good' : 'bad'}`;
    feedback.textContent = ok ? `✓ Correct! ${q.exp}` : `Not quite. ${q.exp}${oneTry ? '' : ' You’ll see this one again.'}`;
    content.querySelector('[data-nsub-do="hint"]')?.remove();
    const next = content.querySelector('[data-nsub-do="check"]');
    next.textContent = quiz.done >= quiz.total ? 'Finish ✓' : 'Next question →';
  }
  function nextQuestion() {
    if (quiz.done < quiz.total) { renderQuestion(); return; }
    const finished = quiz;
    quiz = null;
    if (finished.kind === 'test') { finishTest(finished); return; }
    if (finished.kind === 'think') { finishThink(finished); return; }
    if (finished.kind === 'weekly') { finishWeekly(finished.right, finished.total); return; }
    if (finished.kind === 'lesson') {
      const s = state();
      if (!s.done.includes(finished.id)) s.done.push(finished.id);
      delete s.p[finished.id];
      saveState(s);
    }
    if (localStorage.getItem('numoraReduceMotion') !== 'true' && localStorage.getItem('numoraLessonCelebrations') !== 'false') window.launchNumoraConfetti?.();
    const next = finished.kind === 'lesson' ? nextLesson(state()) : null;
    showResult('🎉', finished.kind === 'lesson' ? `You finished ${finished.title}!` : 'All done!', `You got ${finished.right} of ${finished.tries} tries right.`, next ? btn(`lesson:${next.id}`, `Next: ${esc(next.title)} →`, true) : btn('view:home', 'Back to my learning', true),
      finished.kind === 'lesson' ? `<button type="button" class="secondary-btn" data-certificate="${esc(finished.title)}" data-group="${esc(`Numora ${sub().name} · ${LEVELS[finished.id[0]]}`)}">🏆 Get your certificate</button>` : '');
  }
  function showResult(icon, title, text, action, more = '') {
    page('Results', 'NICE WORK', esc(title), text, `<section class="card empty-state"><div class="nsub-big">${icon}</div><div class="nsub-row">${action}${more}${btn('view:progress', 'See my progress')}</div></section>`);
  }
  function startChallenge() {
    clearInterval(challengeTimer);
    const run = quiz = { kind: 'challenge', title: 'Timed challenge', queue: mixedQuestions(40), right: 0, tries: 0, ends: Date.now() + 60000 };
    renderQuestion();
    challengeTimer = setInterval(() => {
      if (quiz !== run) { clearInterval(challengeTimer); return; }
      const left = Math.ceil((run.ends - Date.now()) / 1000), clock = document.querySelector('#nsub-clock');
      if (!clock) { quiz = null; return; }
      if (left > 0) { clock.textContent = `${left}s left`; return; }
      clearInterval(challengeTimer);
      quiz = null;
      const s = state(), record = run.right > s.best;
      if (record) { s.best = run.right; saveState(s); }
      showResult('⏱', `Time’s up! You scored ${run.right}.`, record ? 'That’s a new best score!' : `Your best score is ${s.best}.`, btn('go-challenge', 'Try again →', true));
    }, 250);
  }

  // ---------- flashcards ----------
  function renderCard() {
    if (cards.i >= cards.list.length) {
      showResult('🗂', 'You went through every card!', `You knew ${cards.known} of ${cards.list.length} cards.`, btn('view:cards', 'Shuffle and go again', true));
      return;
    }
    const [term, clue] = cards.list[cards.i];
    page('Flashcards', `CARD ${cards.i + 1} OF ${cards.list.length}`, 'Flashcards', 'Say the meaning in your head, then flip the card.', `<button type="button" class="card nsub-flash" data-nsub-do="flip"><small>${cards.flipped ? 'Meaning' : 'Word'} · tap to flip</small><strong>${esc(cards.flipped ? cap(clue) : term)}</strong></button><div class="nsub-row">${btn('card:no', 'Still learning')}${btn('card:yes', 'I knew it ✓', true)}</div>`);
  }

  // ---------- match up: tap a word, then its meaning ----------
  const gameWon = name => window.numoraGameRoom?.tools.won(name) || ''; // A win in the Game room: XP, trophies and the daily quest.
  let match = null, matchDuo = false; // matchDuo: two people take turns, one try each time
  function startMatch() {
    const facts = [], count = byHard(4, 6, 8);
    shuffle(lessonsFor(state().lv).flatMap(l => l.facts)).forEach(f => { if (facts.length < count && !facts.some(g => g[0] === f[0] || g[1] === f[1])) facts.push(f); });
    match = { facts, words: shuffle(facts.map((_, i) => i)), clues: shuffle(facts.map((_, i) => i)), found: [], word: -1, clue: -1, slips: 0, turn: 0, points: [0, 0], start: Date.now(), note: `${matchDuo ? `${DUO_FACES[0]} goes first! ` : ''}Tap a word, then tap what it means.` };
    renderMatch();
  }
  function renderMatch(focus = '') {
    const s = state(), over = match.found.length === match.facts.length;
    const tile = (side, i, text) => `<button type="button" class="${match.found.includes(i) ? 'found' : match[side] === i ? 'picked' : ''}" aria-pressed="${match[side] === i}" data-nsub-do="tile:${side}:${i}" ${match.found.includes(i) ? 'disabled' : ''}>${esc(text)}</button>`;
    const top = window.scrollY;
    page('Match up', 'WORDS AND MEANINGS', 'Match up', matchDuo ? 'Take turns. Match a word with its meaning on your turn to get a point!' : `Match all ${match.facts.length} words with their meanings.${getBest(s, 'mt') ? ` Your best time is ${getBest(s, 'mt')} seconds.` : ''}`,
      `${levelPicker(s)}<section class="card nsub-match">${duoHtml('match', matchDuo, match.points, over ? -1 : match.turn)}<p role="status">${esc(match.note)}</p>${over ? `<div class="nsub-row">${btn('view:match', 'Play again →', true)}${matchDuo ? '' : harder('match')}${btn('view:vocab', 'See all the words')}</div>` : ''}<div class="nsub-match-board"><div>${match.words.map(i => tile('word', i, match.facts[i][0])).join('')}</div><div>${match.clues.map(i => tile('clue', i, cap(match.facts[i][1]))).join('')}</div></div></section>`);
    if (focus) { window.scrollTo?.(0, over ? 0 : top); content.querySelector(`[data-nsub-do="${focus}"]:not(:disabled)`)?.focus({ preventScroll: true }); }
  }
  function tapTile(side, i) {
    match[side] = match[side] === i ? -1 : i;
    const { word, clue, facts } = match;
    if (word >= 0 && clue >= 0) {
      const ok = word === clue;
      match.word = match.clue = -1;
      if (matchDuo) {
        const face = DUO_FACES[match.turn];
        if (ok) { match.found.push(word); match.points[match.turn]++; }
        match.turn = 1 - match.turn;
        match.note = `${ok ? `✓ ${facts[word][0]}! ${face} scores.` : `“${facts[word][0]}” doesn’t go with that one.`} ${match.found.length === facts.length ? duoEnd(match.points) : `${DUO_FACES[match.turn]}, it’s your turn.`}`;
        renderMatch(`tile:${side}:${i}`);
        return;
      }
      recordAnswer(ok);
      noteWord(facts[word][0], ok);
      if (ok) { match.found.push(word); match.note = `✓ ${facts[word][0]}: ${facts[word][1]}.`; }
      else { match.slips++; match.note = `“${facts[word][0]}” doesn’t go with that one. Try again.`; }
      if (match.found.length === facts.length) {
        const s = state(), time = Math.max(1, Math.round((Date.now() - match.start) / 1000)), record = !getBest(s, 'mt') || time < getBest(s, 'mt');
        if (record) { setBest(s, 'mt', time); saveState(s); }
        match.note = `🎉 All matched in ${time} seconds${match.slips ? ` with ${match.slips} wrong ${match.slips === 1 ? 'try' : 'tries'}` : ' with no mistakes'}!${gameWon('Match up')}${record ? ' That’s your best time.' : ''}`;
        if (localStorage.getItem('numoraReduceMotion') !== 'true' && localStorage.getItem('numoraLessonCelebrations') !== 'false') window.launchNumoraConfetti?.();
      }
    }
    renderMatch(`tile:${side}:${i}`);
  }

  // ---------- word scramble: put the letters back in order ----------
  let scramble = null, scrambleDuo = false; // scrambleDuo: two people take turns, and a miss lets the other one try
  const plain = text => String(text).toUpperCase().replace(/[^A-Z]/g, '');
  function mixLetters(word) {
    if (new Set(word).size < 2) return word;
    let mixed = word;
    while (mixed === word) mixed = shuffle([...word]).join('');
    return mixed;
  }
  const startLetter = fact => (fact && hardNow() === 'easy' ? `It starts with ${plain(fact[0])[0]}.` : '');
  function startScramble() {
    const pool = shuffle(lessonsFor(state().lv).flatMap(l => l.facts).filter(([t]) => /^[A-Za-z]{3,14}$/.test(t))).filter((f, i, all) => all.findIndex(g => g[0] === f[0]) === i);
    // Easy has short words and gives the first letter. Hard has long words and no letter hints.
    const fit = pool.filter(([t]) => byHard(t.length <= 6, true, t.length >= 8)), round = byHard(scrambleDuo ? 6 : 5, 8, 8), facts = (fit.length >= round ? fit : pool).slice(0, round);
    scramble = { facts, i: 0, right: 0, tries: 0, turn: 0, missed: 0, points: [0, 0], shown: false, note: `${scrambleDuo ? `${DUO_FACES[0]} goes first! ` : ''}${startLetter(facts[0])}`, letters: facts.length ? mixLetters(plain(facts[0][0])) : '' };
    renderScramble();
  }
  function renderScramble() {
    const { facts, i, letters, shown, note } = scramble, s = state();
    if (scrambleDuo && i >= facts.length) { showResult('👫', 'You finished the scramble!', duoEnd(scramble.points), btn('view:scramble', 'Play again →', true)); return; }
    const xp = i >= facts.length && scramble.right === facts.length ? gameWon('Word scramble') : '';
    if (i >= facts.length) { showResult('🔤', 'You finished the scramble!', `You got ${scramble.right} of ${facts.length} words.${xp}`, btn('view:scramble', 'Play again →', true) + (scramble.right === facts.length ? harder('scramble') : '')); return; }
    page('Word scramble', `WORD ${i + 1} OF ${facts.length}`, 'Word scramble', scrambleDuo ? 'Take turns. If you miss, the other player can try to get the point!' : 'Read the clue, then put the letters in order.',
      `${levelPicker(s)}<form class="card nsub-scramble" data-nsub-scramble>${duoHtml('scramble', scrambleDuo, scramble.points, scramble.turn)}<p>${esc(cap(facts[i][1]))}</p><div class="nsub-letters" aria-label="Letters: ${letters.split('').join(' ')}">${[...letters].map(c => `<b>${c}</b>`).join('')}</div><label class="nsub-field">Your word<input id="nsub-word" type="text" maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" ${shown ? 'disabled' : ''}></label><p role="status">${esc(note)}</p><div class="nsub-row">${shown ? btn('scramble:next', 'Next word →', true) : `<button class="primary-btn">Check</button>${hardNow() === 'medium' ? btn('scramble:hint', 'First letter') : ''}${btn('scramble:mix', 'Mix again')}${btn('scramble:show', scrambleDuo ? 'Pass' : 'Show me')}`}</div></form>`);
    (shown ? content.querySelector('[data-nsub-do="scramble:next"]') : content.querySelector('#nsub-word'))?.focus({ preventScroll: true });
  }
  // Two players: the first miss gives the other one a try, and the second shows the word.
  function missScramble(why) {
    if (scramble.missed++) { scramble.shown = true; scramble.note = `${why} The word is ${scramble.facts[scramble.i][0]}.`; return; }
    scramble.turn = 1 - scramble.turn;
    scramble.note = `${why} ${DUO_FACES[scramble.turn]}, you can try it! ${startLetter(scramble.facts[scramble.i])}`;
  }
  function checkScramble() {
    const typed = plain(content.querySelector('#nsub-word')?.value || ''), word = scramble.facts[scramble.i][0];
    if (scramble.shown) return;
    if (!typed) { window.showToast?.('Type the word first!'); return; }
    const ok = typed === plain(word);
    if (scrambleDuo) {
      if (ok) { scramble.points[scramble.turn]++; scramble.shown = true; scramble.note = `✓ Yes! ${word}. A point for ${DUO_FACES[scramble.turn]}!`; }
      else missScramble(`${typed.toLowerCase()} isn’t it.`);
      renderScramble();
      return;
    }
    recordAnswer(ok);
    noteWord(word, ok);
    if (ok) { scramble.right++; scramble.shown = true; scramble.note = `✓ Yes! ${word}.`; } else scramble.note = `“${typed.toLowerCase()}” isn’t it. Try again.`;
    renderScramble();
  }
  function scrambleAct(what) {
    const word = scramble.facts[scramble.i][0];
    if (what === 'hint') scramble.note = `It starts with ${plain(word)[0]}.`;
    else if (what === 'mix') scramble.letters = mixLetters(plain(word));
    else if (what === 'show' && scrambleDuo) missScramble(`${DUO_FACES[scramble.turn]} passed.`);
    else if (what === 'show') { noteWord(word, false); scramble.shown = true; scramble.note = `The word is ${word}.`; }
    else if (what === 'next') { scramble.i++; scramble.shown = false; scramble.turn = scramble.i % 2; scramble.missed = 0; scramble.note = `${scrambleDuo ? `${DUO_FACES[scramble.turn]}, it’s your turn. ` : ''}${startLetter(scramble.facts[scramble.i])}`; if (scramble.facts[scramble.i]) scramble.letters = mixLetters(plain(scramble.facts[scramble.i][0])); }
    renderScramble();
  }
  content.addEventListener('submit', event => {
    if (!event.target.matches('[data-nsub-scramble]')) return;
    event.preventDefault();
    checkScramble();
  });

  // Best time for a puzzle finished with no help. Returns what to tell the learner.
  const clockText = seconds => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  function puzzleTime(key, from, helped) {
    if (helped) return ' Finish one with no help to win XP and set a best time.';
    const s = state(), seconds = Math.max(1, Math.round((Date.now() - from) / 1000)), best = !getBest(s, key) || seconds < getBest(s, key);
    if (best) { setBest(s, key, seconds); badgeList(s); saveState(s); }
    // A win here counts in the Game room too: XP, trophies and the daily quest.
    const xp = window.numoraGameRoom?.tools.won(key === 'ht' ? 'Word search' : 'Crossword') || '';
    return `${xp} Time: ${clockText(seconds)}. ${best ? 'That’s your best time! 🏆' : `Your best is ${clockText(getBest(s, key))}.`}`;
  }
  const bestText = key => { const best = getBest(state(), key); return best ? ` Your best time is ${clockText(best)}.` : ''; };

  // ---------- word search: tap the first letter of a word, then the last ----------
  const HUNT = 9;
  let hunt = null, huntDuo = false; // huntDuo: two people take turns, one word each time
  function startHunt() {
    const pool = shuffle(lessonsFor(state().lv).flatMap(l => l.facts).filter(([t]) => /^[A-Za-z]{3,9}$/.test(t)));
    const facts = pool.filter((f, i) => pool.findIndex(g => g[0].toLowerCase() === f[0].toLowerCase()) === i).slice(0, byHard(4, 6, 7));
    let grid = null;
    for (let tries = 0; !grid; tries++) grid = placeWords(facts.map(f => f[0].toUpperCase()), hardNow() === 'hard' && tries < 200 ? 2 : 0);
    hunt = { facts, grid, ways: byHard('Words go across or down.', 'Words go across, down or slanted.', 'Words go across, down or slanted, and some are backwards!'), found: [], cells: [], first: -1, at: 0, shown: false, right: 0, helped: false, turn: 0, points: [0, 0], from: Date.now(), note: huntDuo ? `${DUO_FACES[0]} goes first! Tap the first letter of a word, then its last letter.` : 'Tap the first letter of a word, then its last letter.' };
    renderHunt();
  }
  // The shortest words go in first when they must be slanted, because long slanted words leave no room.
  function placeWords(list, slanted) {
    const grid = Array(HUNT * HUNT).fill(''), any = n => Math.floor(Math.random() * n), order = [...list].sort((a, b) => b.length - a.length);
    if (slanted) order.unshift(...order.splice(-slanted));
    for (const [n, text] of order.entries()) {
      const word = hardNow() === 'hard' && any(2) ? [...text].reverse().join('') : text;
      let placed = false;
      for (let tries = 0; tries < 200 && !placed; tries++) {
        const [dr, dc] = [[0, 1], [1, 0], [1, 1]][n < slanted ? 2 : any(byHard(2, 3, 3))], r = any(HUNT - dr * (word.length - 1)), c = any(HUNT - dc * (word.length - 1));
        const cells = [...word].map((_, i) => (r + dr * i) * HUNT + c + dc * i);
        if (cells.every((cell, i) => !grid[cell] || grid[cell] === word[i])) { cells.forEach((cell, i) => { grid[cell] = word[i]; }); placed = true; }
      }
      if (!placed) return null;
    }
    // No vowels here, so the extra letters can't spell anything by accident.
    return grid.map(letter => letter || 'BCDFGHKLMNPRSTVWXZ'[any(18)]);
  }
  // The cells from one letter to another, or null when they are not in a straight line.
  function lineOf(from, to) {
    const r = Math.floor(from / HUNT), c = from % HUNT, down = Math.floor(to / HUNT) - r, across = to % HUNT - c, steps = Math.max(Math.abs(down), Math.abs(across));
    if (!steps || (down && across && Math.abs(down) !== Math.abs(across))) return null;
    return Array.from({ length: steps + 1 }, (_, i) => (r + Math.sign(down) * i) * HUNT + c + Math.sign(across) * i);
  }
  function renderHunt() {
    const { facts, grid, found, cells, first, note, shown } = hunt, over = found.length === facts.length;
    page('Word search', 'FIND THE HIDDEN WORDS', 'Word search', huntDuo ? `Take turns. Find a word on your turn to get a point! ${hunt.ways}` : `Read each clue, then find its word. ${hunt.ways}${bestText('ht')}`,
      `${levelPicker(state())}<section class="card nsub-hunt">${duoHtml('hunt', huntDuo, hunt.points, over ? -1 : hunt.turn)}<p role="status">${esc(note)}</p><div class="nsub-hunt-grid" role="group" aria-label="Letters">${grid.map((letter, i) => `<button type="button" class="${cells.includes(i) ? 'found' : ''}${i === first ? ' picked' : ''}" data-nsub-do="hunt:cell:${i}" tabindex="${i === hunt.at ? 0 : -1}" aria-label="${letter}, row ${Math.floor(i / HUNT) + 1}, column ${i % HUNT + 1}${cells.includes(i) ? ', found' : ''}">${letter}</button>`).join('')}</div><div class="nsub-row">${over ? btn('view:hunt', 'Play again →', true) + (hunt.helped || huntDuo ? '' : harder('hunt')) : `${btn('hunt:words', shown ? 'Hide the words' : 'Show the words')}${huntDuo ? btn('hunt:pass', 'Pass') : btn('hunt:reveal', 'Find one for me')}`}</div><ul>${facts.map(([term, clue], i) => `<li class="${found.includes(i) ? 'done' : ''}">${found.includes(i) || shown ? `<strong>${esc(term)}</strong>: ` : ''}${esc(cap(clue))} <small>(${term.length} letters)</small></li>`).join('')}</ul></section>`);
  }
  function huntFound(i, cells, mine) {
    const term = hunt.facts[i][0], wins = hunt.found.push(i) === hunt.facts.length;
    hunt.cells.push(...cells);
    if (huntDuo) {
      const face = DUO_FACES[hunt.turn];
      hunt.points[hunt.turn]++;
      if (wins) hunt.note = `✓ ${term}! ${face} scores. ${duoEnd(hunt.points)}`;
      else huntTurn(`✓ ${term}! ${face} scores.`);
      return;
    }
    if (mine) { hunt.right++; recordAnswer(true); }
    noteWord(term, mine);
    hunt.note = `${mine ? '✓ You found' : 'Here it is:'} ${term}!${wins ? ` All done. You found ${hunt.right} of ${hunt.facts.length} yourself.${puzzleTime('ht', hunt.from, hunt.helped)}` : ''}`;
  }
  function huntTurn(why) {
    hunt.turn = 1 - hunt.turn;
    hunt.first = -1;
    hunt.note = `${why} ${DUO_FACES[hunt.turn]}, it’s your turn.`;
  }
  function huntAct(what, cell) {
    const top = window.scrollY, words = hunt.facts.map(f => f[0].toUpperCase()), left = words.map((w, i) => i).filter(i => !hunt.found.includes(i));
    if (what === 'words') { hunt.shown = !hunt.shown; hunt.helped = true; }
    else if (what === 'pass' && left.length) huntTurn(`${DUO_FACES[hunt.turn]} passed.`);
    else if (what === 'reveal' && left.length) {
      hunt.helped = true;
      const i = left[0], back = [...words[i]].reverse().join('');
      for (let from = 0; from < HUNT * HUNT; from++) {
        const cells = [1, HUNT, HUNT + 1].map(step => from + step * (words[i].length - 1)).filter(to => to < HUNT * HUNT).map(to => lineOf(from, to)).find(line => [words[i], back].includes(line?.map(c => hunt.grid[c]).join('')));
        if (cells) { huntFound(i, cells, false); break; }
      }
      hunt.first = -1;
    } else if (what === 'cell' && left.length) {
      hunt.at = cell;
      if (hunt.first < 0) { hunt.first = cell; hunt.note = 'Now tap the last letter.'; }
      else if (hunt.first === cell) { hunt.first = -1; hunt.note = 'Tap the first letter of a word, then its last letter.'; }
      else {
        const cells = lineOf(hunt.first, cell), text = cells ? cells.map(c => hunt.grid[c]).join('') : '', back = [...text].reverse().join('');
        const i = left.find(n => words[n] === text || words[n] === back);
        hunt.first = -1;
        if (i === undefined && cells && huntDuo) huntTurn('That’s not one of the words.');
        else if (i === undefined) hunt.note = cells ? 'That’s not one of the words. Try again!' : 'Words are in a straight line. Try again!';
        else huntFound(i, cells, true);
      }
    }
    renderHunt();
    window.scrollTo(0, top);
    (hunt.found.length === hunt.facts.length ? content.querySelector('[data-nsub-do="view:hunt"]') : what === 'cell' ? content.querySelector(`[data-nsub-do="hunt:cell:${hunt.at}"]`) : content.querySelector(`[data-nsub-do="hunt:${what}"]`))?.focus({ preventScroll: true });
  }
  // The arrow keys move around the letters.
  content.addEventListener('keydown', event => {
    const move = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: HUNT, ArrowUp: -HUNT }[event.key], cell = event.target.closest?.('.nsub-hunt-grid button');
    if (!move || !cell) return;
    event.preventDefault();
    const cells = [...cell.parentElement.children], from = cells.indexOf(cell), to = from + move;
    if (to < 0 || to >= cells.length || (Math.abs(move) === 1 && Math.floor(to / HUNT) !== Math.floor(from / HUNT))) return;
    cell.tabIndex = -1;
    cells[to].tabIndex = 0;
    cells[to].focus();
    hunt.at = to;
  });

  // ---------- crossword ----------
  const CROSS = 9;
  let cross = null, crossDuo = false; // crossDuo: two people take turns, one word each time
  function startCross() {
    const pool = shuffle(lessonsFor(state().lv).flatMap(l => l.facts).filter(([t]) => /^[A-Za-z]{3,9}$/.test(t)));
    const facts = pool.filter((f, i) => pool.findIndex(g => g[0].toLowerCase() === f[0].toLowerCase()) === i);
    let best = null;
    const count = byHard(4, 6, 8);
    for (let tries = 0; tries < 60 && (!best || best.words.length < count); tries++) { const made = crossTry(shuffle(facts)); if (!best || made.words.length > best.words.length) best = made; }
    // Move the puzzle to the top left corner, then number the words like a real crossword.
    const { words } = best, top = Math.min(...words.map(w => w.r)), left = Math.min(...words.map(w => w.c));
    words.forEach(w => { w.r -= top; w.c -= left; w.cells = [...w.text].map((_, i) => `${w.r + (w.down ? i : 0)},${w.c + (w.down ? 0 : i)}`); });
    const rows = Math.max(...words.map(w => w.r + (w.down ? w.text.length : 1))), cols = Math.max(...words.map(w => w.c + (w.down ? 1 : w.text.length)));
    const starts = [...new Set([...words].sort((a, b) => a.r - b.r || a.c - b.c).map(w => w.cells[0]))];
    words.forEach(w => { w.num = starts.indexOf(w.cells[0]) + 1; });
    words.sort((a, b) => a.down - b.down || a.num - b.num);
    const letters = {};
    words.forEach(w => w.cells.forEach((cell, i) => { letters[cell] = w.text[i]; }));
    cross = { words, rows, cols, starts, letters, typed: {}, shown: new Set(), wrong: new Set(), at: words[0].cells[0], word: 0, from: Date.now(), turn: 0, points: [0, 0], note: crossDuo ? `${DUO_FACES[0]} goes first! Pick a clue and fill in its word.` : 'Tap a clue or a square, then type.' };
    renderCross();
  }
  function crossTry(list) {
    const grid = {}, words = [], at = (r, c) => grid[`${r},${c}`];
    const put = (fact, r, c, down) => { const text = fact[0].toUpperCase(); [...text].forEach((l, i) => { grid[`${r + (down ? i : 0)},${c + (down ? 0 : i)}`] = l; }); words.push({ term: fact[0], clue: fact[1], text, r, c, down: Number(down) }); };
    // A word fits when it crosses another one and doesn't touch any other letters.
    const fits = (text, r, c, down) => {
      if (r < 0 || c < 0 || (down ? r : c) + text.length > CROSS || (down ? c : r) >= CROSS) return false;
      const [dr, dc] = down ? [1, 0] : [0, 1];
      if (at(r - dr, c - dc) || at(r + dr * text.length, c + dc * text.length)) return false;
      let hits = 0;
      for (let i = 0; i < text.length; i++) {
        const y = r + dr * i, x = c + dc * i, here = at(y, x);
        if (here) { if (here !== text[i]) return false; hits++; } else if (at(y + dc, x + dr) || at(y - dc, x - dr)) return false;
      }
      return hits > 0 && hits < text.length;
    };
    const first = list.find(f => f[0].length > 5) || list[0];
    put(first, 4, Math.floor((CROSS - first[0].length) / 2), false);
    for (const fact of list) {
      if (words.length === byHard(4, 6, 8)) break;
      if (fact === first) continue;
      const text = fact[0].toUpperCase(), spots = [];
      for (let r = 0; r < CROSS; r++) for (let c = 0; c < CROSS; c++) for (const down of [true, false]) if (fits(text, r, c, down)) spots.push([r, c, down]);
      if (spots.length) put(fact, ...shuffle(spots)[0]);
    }
    return { words };
  }
  const crossDone = w => w.cells.every(cell => cross.typed[cell] === cross.letters[cell]);
  function renderCross() {
    const { words, rows, cols, starts, letters, typed, wrong, at, word, note, shown } = cross, over = words.every(w => w.done), spot = words[word];
    let squares = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const cell = `${r},${c}`;
      if (!letters[cell]) { squares += '<i></i>'; continue; }
      const here = words.filter(w => w.cells.includes(cell)), right = here.some(w => w.done), num = starts.indexOf(cell) + 1;
      const name = here.map(w => `${w.num} ${w.down ? 'down' : 'across'}, letter ${w.cells.indexOf(cell) + 1}`).join('; ');
      squares += `<label class="${right ? 'right' : wrong.has(cell) ? 'wrong' : ''}${spot.cells.includes(cell) && !over ? ' on' : ''}${shown.has(cell) ? ' shown' : ''}">${num ? `<small aria-hidden="true">${num}</small>` : ''}<input data-cross="${cell}" value="${typed[cell] || ''}" aria-label="${name}" autocomplete="off" autocapitalize="characters" spellcheck="false" ${right || shown.has(cell) ? 'readonly' : ''}></label>`;
    }
    const clues = down => words.map((w, i) => ({ w, i })).filter(x => x.w.down === down).map(({ w, i }) => `<li><button type="button" class="${w.done ? 'done' : ''}${i === word && !over ? ' on' : ''}" data-nsub-do="cross:clue:${i}"><b>${w.num}</b> ${w.done ? `<strong>${esc(w.term)}</strong>: ` : ''}${esc(cap(w.clue))} <small>(${w.text.length})</small></button></li>`).join('');
    const group = (name, down) => (clues(down) ? `<h2>${name}</h2><ul>${clues(down)}</ul>` : '');
    page('Crossword', 'FILL IN THE WORDS', 'Crossword', crossDuo ? 'Take turns. Fill in one word on your turn to get a point!' : `Use the clues to fill in the squares.${bestText('ct')}`,
      `${levelPicker(state())}<section class="card nsub-cross">${duoHtml('cross', crossDuo, cross.points, over ? -1 : cross.turn)}<p role="status">${esc(note)}</p><div class="nsub-cross-grid" style="--cols:${cols}">${squares}</div><div class="nsub-row">${over ? btn('view:cross', 'New crossword →', true) + (shown.size || crossDuo ? '' : harder('cross')) : `${crossDuo ? btn('cross:pass', 'Pass') : btn('cross:check', 'Check', true)}${btn('cross:letter', '💡 Show a letter')}`}</div><div class="nsub-cross-clues">${group('Across', 0)}${group('Down', 1)}</div></section>`);
    if (over) content.querySelector('[data-nsub-do="view:cross"]')?.focus({ preventScroll: true });
    else if (cross.active) content.querySelector(`[data-cross="${at}"]`)?.focus({ preventScroll: true });
  }
  function drawCross() { const top = window.scrollY; renderCross(); window.scrollTo(0, top); }
  // Marks finished words. Words the hints filled in completely don't count as answers.
  function settleCross(hint = false) {
    const face = DUO_FACES[cross.turn];
    let got = '';
    for (const w of cross.words) {
      if (w.done || !crossDone(w)) continue;
      w.done = true;
      if (crossDuo) { if (!hint) cross.points[cross.turn]++; got += `${got && ' and '}${w.term}`; continue; }
      const mine = w.cells.some(cell => !cross.shown.has(cell));
      if (mine) recordAnswer(true);
      noteWord(w.term, mine);
      cross.note = `✓ ${w.term}!`;
    }
    const over = cross.words.every(w => w.done);
    if (crossDuo && (got || hint)) {
      crossTurn(hint ? `There’s one letter${got ? `, and the word is ${got}` : ''}.` : `✓ ${got}! ${face} scores.`);
      if (over) cross.note = duoEnd(cross.points);
    } else if (over) cross.note = `🎉 You finished the crossword!${puzzleTime('ct', cross.from, cross.shown.size > 0)}`;
    if (!over && cross.words[cross.word].done) { cross.word = cross.words.findIndex(w => !w.done); const w = cross.words[cross.word]; cross.at = w.cells.find(cell => cross.typed[cell] !== cross.letters[cell]); }
  }
  // Two players: letters that aren’t in a finished word are cleared before the other one goes.
  function crossTurn(why) {
    cross.typed = Object.fromEntries(Object.entries(cross.typed).filter(([cell]) => cross.shown.has(cell) || cross.words.some(w => w.done && w.cells.includes(cell))));
    cross.turn = 1 - cross.turn;
    cross.at = cross.words[cross.word].cells.find(cell => !cross.typed[cell]) || cross.at;
    cross.note = `${why} ${DUO_FACES[cross.turn]}, it’s your turn.`;
  }
  function crossAct(what, i) {
    const { words, typed, letters } = cross;
    cross.active = true;
    if (what === 'clue') { cross.word = i; cross.at = words[i].cells.find(cell => !typed[cell]) || words[i].cells[0]; cross.note = `${words[i].num} ${words[i].down ? 'down' : 'across'}: ${cap(words[i].clue)}`; }
    else if (what === 'pass') crossTurn(`${DUO_FACES[cross.turn]} passed.`);
    else if (what === 'check') {
      cross.wrong = new Set(Object.keys(typed).filter(cell => typed[cell] && typed[cell] !== letters[cell]));
      const empty = Object.keys(letters).filter(cell => !typed[cell]).length;
      cross.note = cross.wrong.size ? `${cross.wrong.size} letter${cross.wrong.size === 1 ? ' is' : 's are'} wrong. They’re marked in red.` : empty === Object.keys(letters).length ? 'Type some letters first!' : 'So far, so good!';
    } else if (what === 'letter') {
      const w = words[cross.word], cell = [cross.at, ...w.cells].find(c => w.cells.includes(c) && typed[c] !== letters[c]);
      if (cell) { typed[cell] = letters[cell]; cross.shown.add(cell); cross.wrong.delete(cell); cross.at = w.cells.find(c => typed[c] !== letters[c]) || cell; cross.note = 'There’s one letter for you.'; settleCross(true); }
    }
    drawCross();
  }
  content.addEventListener('focusin', event => {
    const cell = event.target.dataset?.cross;
    if (!cell || !cross || (cell === cross.at && cross.active)) return;
    cross.active = true;
    cross.at = cell;
    if (!cross.words[cross.word].cells.includes(cell)) cross.word = cross.words.findIndex(w => !w.done && w.cells.includes(cell));
    if (cross.word < 0) cross.word = cross.words.findIndex(w => w.cells.includes(cell));
    const w = cross.words[cross.word];
    cross.note = `${w.num} ${w.down ? 'down' : 'across'}: ${cap(w.clue)}`;
    // Only the colors change here, so the phone keyboard stays open.
    content.querySelectorAll('[data-cross]').forEach(input => input.parentElement.classList.toggle('on', w.cells.includes(input.dataset.cross)));
    content.querySelectorAll('.nsub-cross-clues button').forEach(b => b.classList.toggle('on', b.dataset.nsubDo === `cross:clue:${cross.word}`));
    content.querySelector('.nsub-cross [role=status]').textContent = cross.note;
  });
  const crossGo = cell => { const input = cell && content.querySelector(`[data-cross="${cell}"]`); if (input) { cross.at = cell; input.focus({ preventScroll: true }); } };
  content.addEventListener('input', event => {
    const cell = event.target.dataset?.cross;
    if (!cell || !cross) return;
    const letter = event.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(-1), w = cross.words[cross.word];
    event.target.value = letter;
    cross.typed[cell] = letter;
    cross.wrong.delete(cell);
    event.target.parentElement.classList.remove('wrong');
    if (!letter) return;
    if (cross.words.some(x => !x.done && crossDone(x))) { settleCross(); drawCross(); return; }
    if (crossDuo && w.cells.every(x => cross.typed[x])) { crossTurn(`${cap(w.cells.map(x => cross.typed[x]).join('').toLowerCase())} isn’t it.`); drawCross(); return; }
    crossGo(w.cells.slice(w.cells.indexOf(cell) + 1).find(c => !cross.words.some(x => x.done && x.cells.includes(c)) && !cross.shown.has(c)));
  });
  content.addEventListener('keydown', event => {
    const cell = event.target.dataset?.cross;
    if (!cell || !cross) return;
    const w = cross.words[cross.word], [r, c] = cell.split(',').map(Number), move = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[event.key];
    if (move) { event.preventDefault(); crossGo([`${r + move[0]},${c + move[1]}`].find(x => cross.letters[x])); }
    else if (event.key === 'Backspace' && (!event.target.value || event.target.readOnly)) { event.preventDefault(); crossGo(w.cells[w.cells.indexOf(cell) - 1]); }
    else if (event.key === 'Enter') { event.preventDefault(); crossAct('check'); }
  });

  // ---------- word memory: turn over a word and its meaning ----------
  let memo = null, memoDuo = false; // memoDuo: two people take turns on one screen, with no XP
  function startMemo() {
    const facts = [], count = byHard(4, 6, 8);
    // Short meanings only, so they fit on the cards.
    shuffle(lessonsFor(state().lv).flatMap(l => l.facts).filter(([t, c]) => t.length < 15 && c.length < 50)).forEach(f => { if (facts.length < count && !facts.some(g => g[0] === f[0] || g[1] === f[1])) facts.push(f); });
    memo = { cards: shuffle(facts.flatMap(([term, clue], id) => [{ id, term, text: term, word: true }, { id, term, text: cap(clue) }])), open: [], turns: 0, turn: 0, points: [0, 0], over: false, note: `Find each word and its meaning. ${memoDuo ? '⭐ goes first!' : 'Tap a card to turn it over.'}` };
    renderMemo();
  }
  function renderMemo(focus = -1) {
    const s = state(), top = window.scrollY;
    page('Word memory', 'WORDS AND MEANINGS', 'Word memory', memoDuo ? 'Take turns. Find a pair to go again. The most pairs wins!' : `Find all ${memo.cards.length / 2} pairs in as few turns as you can.${getBest(s, 'me') ? ` Your best is ${getBest(s, 'me')} turns.` : ''}`,
      `${levelPicker(s)}<section class="card nsub-memo">${duoHtml('memo', memoDuo, memo.points, memo.over ? -1 : memo.turn)}<p role="status">${esc(memo.note)}</p><div class="nsub-memo-grid">${memo.cards.map((card, i) => { const up = card.found || memo.open.includes(i); return `<button type="button" class="${card.found ? 'found' : up ? 'up' : ''}${up && card.word ? ' word' : ''}" data-nsub-do="memo:${i}" aria-label="Card ${i + 1}: ${up ? esc(card.text) : 'face down'}" ${card.found ? 'disabled' : ''}>${up ? esc(card.text) : '❔'}</button>`; }).join('')}</div>${memoDuo ? '' : `<div class="nsub-row"><strong>Turns: ${memo.turns}</strong></div>`}<div class="nsub-row">${btn('view:memo', memo.over ? 'Play again →' : 'New cards', memo.over)}${memo.over && !memoDuo ? harder('memo') : ''}</div></section>`);
    if (focus < 0) return;
    window.scrollTo(0, top);
    (memo.over ? content.querySelector('.nsub-memo [data-nsub-do="view:memo"]') : content.querySelector(`[data-nsub-do="memo:${focus}"]:not(:disabled)`))?.focus({ preventScroll: true });
  }
  function flipMemo(i) {
    const { cards } = memo;
    // Two cards that don’t match stay open until the next tap.
    if (memo.open.length === 2) memo.open = [];
    if (cards[i].found || memo.open.includes(i)) return;
    memo.open.push(i);
    if (memo.open.length === 1) memo.note = `Now find the ${cards[i].word ? 'meaning' : 'word'} that goes with it.`;
    else {
      const [a, b] = memo.open.map(n => cards[n]);
      memo.turns++;
      if (a.id !== b.id) {
        if (memoDuo) memo.turn = 1 - memo.turn;
        memo.note = `Those don’t match. ${memoDuo ? `${DUO_FACES[memo.turn]}, it’s your turn.` : 'Try to remember them!'}`;
      } else {
        a.found = b.found = true;
        memo.open = [];
        memo.points[memo.turn]++;
        memo.note = `✓ ${a.term}!${memoDuo ? ` ${DUO_FACES[memo.turn]}, go again!` : ''}`;
        const done = cards.every(card => card.found);
        if (done && memoDuo) {
          memo.over = true;
          memo.note = duoEnd(memo.points);
        } else if (done) {
          const s = state(), record = !getBest(s, 'me') || memo.turns < getBest(s, 'me');
          memo.over = true;
          if (record) { setBest(s, 'me', memo.turns); saveState(s); }
          memo.note = `🎉 You found every pair in ${memo.turns} turns!${window.numoraGameRoom?.tools.won('Word memory') || ''}${record ? ' That’s your best! 🏆' : ''}`;
        }
      }
    }
    renderMemo(i);
  }

  // ---------- true or false: one miss ends the streak ----------
  let truth = null, truthDuo = false; // truthDuo: two people take turns, and each gets the same number of cards
  function startTruth() {
    truth = { row: 0, card: null, answered: false, note: '', turn: 0, points: [0, 0], asked: 0, over: false };
    nextTruth();
  }
  function nextTruth() {
    const lessons = lessonsFor(state().lv), old = truth.card?.term;
    let lesson, fact;
    do { lesson = shuffle(lessons)[0]; fact = shuffle(lesson.facts)[0]; } while (fact[0] === old);
    const real = Math.random() < 0.5, other = shuffle(lesson.facts.filter(f => f[0] !== fact[0] && f[1] !== fact[1]))[0];
    truth.card = { term: fact[0], clue: real || !other ? fact[1] : other[1], right: fact[1], real: real || !other, lesson: lesson.title };
    truth.answered = false;
    truth.note = '';
    renderTruth();
  }
  function renderTruth() {
    const s = state(), { card, answered, note, row } = truth;
    page('True or false', truthDuo ? `CARD ${truth.asked + Number(!answered)} OF ${byHard(3, 5, 8) * 2}` : `${row} IN A ROW`, 'True or false', truthDuo ? `Take turns. You get ${byHard(3, 5, 8)} cards each. The most right answers wins!` : `Does the meaning go with the word? Get ${byHard(3, 5, 8)} in a row to win.${s.tf ? ` Your best is ${s.tf} in a row.` : ''}`,
      `${levelPicker(s)}<section class="card nsub-scramble">${duoHtml('truth', truthDuo, truth.points, truth.over ? -1 : truth.turn)}<span class="skill-tag">${esc(card.lesson)}</span><div class="nsub-lab-word">${esc(card.term)}</div><p>${esc(cap(card.clue))}</p><p role="status">${esc(note)}</p><div class="nsub-row">${truth.over ? btn('view:truth', 'Play again →', true) : answered ? btn('truth:next', truthDuo ? `${DUO_FACES[1 - truth.turn]} goes next →` : 'Next one →', true) + (!truthDuo && row >= byHard(3, 5, 8) ? harder('truth') : '') : `${btn('truth:yes', '✓ True', true)}${btn('truth:no', '✕ False')}`}</div></section>`);
    if (answered) content.querySelector(truth.over ? '.nsub-scramble [data-nsub-do="view:truth"]' : '[data-nsub-do="truth:next"]')?.focus({ preventScroll: true });
  }
  function truthAct(what) {
    if (what === 'next') { if (truthDuo && truth.answered) truth.turn = 1 - truth.turn; nextTruth(); return; }
    if (truth.answered) return;
    const { card } = truth, ok = (what === 'yes') === card.real;
    truth.answered = true;
    if (truthDuo) {
      truth.points[truth.turn] += Number(ok);
      truth.asked++;
      truth.over = truth.asked === byHard(3, 5, 8) * 2;
      truth.note = `${ok ? '✓ Right!' : 'Not this time.'} It was ${card.real ? 'true' : `false. ${card.term}: ${card.right}`}.${truth.over ? ` ${duoEnd(truth.points)}` : ''}`;
      renderTruth();
      return;
    }
    recordAnswer(ok);
    noteWord(card.term, ok);
    if (ok) {
      truth.row++;
      const s = state();
      if (truth.row > s.tf) { s.tf = truth.row; saveState(s); }
      truth.note = card.real ? '✓ Yes, that’s true!' : `✓ Right, it’s false! ${card.term}: ${card.right}.`;
      if (truth.row === byHard(3, 5, 8)) truth.note += ` 🎉 ${truth.row} in a row!${gameWon('True or false')}`;
    } else {
      truth.note = `${card.real ? 'It was true.' : `It was false. ${card.term}: ${card.right}.`}${truth.row > 1 ? ` You got ${truth.row} in a row!` : ''}`;
      truth.row = 0;
    }
    renderTruth();
  }

  // ---------- one hands-on tool per subject ----------
  const SORTS = {
    english: { text: 'Pick the part of speech for each word.', cats: ['Noun', 'Verb', 'Adjective'], items: [['teacher', 0], ['mountain', 0], ['happiness', 0], ['pencil', 0], ['write', 1], ['sing', 1], ['explore', 1], ['bring', 1], ['curious', 2], ['enormous', 2], ['sleepy', 2], ['bright', 2]] },
    geography: { text: 'Pick the continent for each country.', cats: ['Africa', 'Asia', 'Europe', 'South America'], items: [['Kenya', 0], ['Nigeria', 0], ['Morocco', 0], ['Japan', 1], ['India', 1], ['Vietnam', 1], ['France', 2], ['Poland', 2], ['Spain', 2], ['Brazil', 3], ['Peru', 3], ['Chile', 3]] }
  };
  const EVENTS = [['The Great Pyramid of Giza is built', -2560], ['The first recorded Olympic Games', -776], ['The Magna Carta is sealed', 1215], ['Columbus reaches the Americas', 1492], ['The U.S. Declaration of Independence', 1776], ['The French Revolution begins', 1789], ['The U.S. Civil War begins', 1861], ['The Wright brothers’ first flight', 1903], ['World War I begins', 1914], ['World War II ends', 1945], ['People first walk on the Moon', 1969], ['The Berlin Wall falls', 1989], ['The Roman Republic begins', -509], ['Julius Caesar is killed', -44], ['The Western Roman Empire falls', 476], ['The Battle of Hastings', 1066], ['The Black Death reaches Europe', 1347], ['Constantinople falls to the Ottomans', 1453], ['Magellan’s crew sets off to sail around the world', 1519], ['Jamestown is founded', 1607], ['The Mayflower sails to America', 1620], ['Newton publishes his laws of motion', 1687], ['Haiti becomes independent', 1804], ['The 13th Amendment ends slavery in the U.S.', 1865], ['The first railroad across the U.S. is finished', 1869], ['The Titanic sinks', 1912], ['The 19th Amendment protects U.S. women’s right to vote', 1920], ['Penicillin is discovered', 1928], ['India becomes independent', 1947], ['Sputnik, the first satellite, is launched', 1957], ['Martin Luther King Jr. gives his I Have a Dream speech', 1963], ['The Soviet Union ends', 1991], ['Nelson Mandela becomes president of South Africa', 1994]];
  const PAINTS = { Red: '#d92b2b', Yellow: '#f5cf1d', Blue: '#2450c4', White: '#ffffff' };
  const MIXES = { 'Red+Yellow': ['Orange', '#ee7d1f'], 'Blue+Yellow': ['Green', '#3a9b45'], 'Blue+Red': ['Purple', '#74338f'], 'Red+White': ['Pink', '#f59aae'], 'White+Yellow': ['Pale yellow', '#fbeb9c'], 'Blue+White': ['Light blue', '#93b1ee'] };
  const STARTER_PAGE = '<h1>My first page</h1>\n<p>I am learning to code!</p>\n<ul>\n  <li>Change this text</li>\n  <li>Add another item</li>\n</ul>\n<style>\n  h1 { color: teal; }\n</style>';

  function startLab() {
    if (SORTS[subjectId]) lab = { list: shuffle(SORTS[subjectId].items).slice(0, 8), i: 0, right: 0, note: '' };
    else if (subjectId === 'history') { const picked = shuffle(EVENTS).slice(0, 5); lab = { shown: picked, order: picked.slice().sort((a, b) => a[1] - b[1]), placed: 0, slips: 0, note: '' }; }
    else if (subjectId === 'art') lab = { a: 'Red', b: 'Yellow' };
    else lab = {};
    renderLab();
  }
  function renderLab() {
    const name = LABS[subjectId];
    let body = '', text = '';
    if (SORTS[subjectId]) {
      const set = SORTS[subjectId];
      text = set.text;
      body = lab.i >= lab.list.length
        ? `<h2>You sorted ${lab.right} of ${lab.list.length} correctly!</h2><p role="status">${esc(lab.note)}</p>${btn('view:lab', 'Play again', true)}`
        : `<small>${lab.i + 1} of ${lab.list.length}</small><div class="nsub-lab-word">${esc(lab.list[lab.i][0])}</div><div class="nsub-row">${set.cats.map((c, i) => btn(`sort:${i}`, c)).join('')}</div><p role="status">${esc(lab.note)}</p>`;
    } else if (subjectId === 'history') {
      const year = y => (y < 0 ? `about ${-y} BCE` : y);
      text = 'Tap the events from earliest to latest.';
      body = `<ol class="nsub-timeline">${lab.order.slice(0, lab.placed).map(([e, y]) => `<li><strong>${year(y)}</strong> ${esc(e)}</li>`).join('')}</ol>${lab.placed >= lab.order.length ? `<h2>Timeline complete!</h2><p>${lab.slips ? `Wrong taps: ${lab.slips}` : 'A perfect run!'}</p>${btn('view:lab', 'New timeline', true)}` : `<div class="nsub-stack">${lab.shown.filter(e => !lab.order.slice(0, lab.placed).includes(e)).map(e => btn(`event:${EVENTS.indexOf(e)}`, esc(e[0]))).join('')}</div>`}<p role="status">${esc(lab.note)}</p>`;
    } else if (subjectId === 'art') {
      const mix = lab.a === lab.b ? [lab.a, PAINTS[lab.a]] : MIXES[[lab.a, lab.b].sort().join('+')];
      const row = side => `<div><h3>Paint ${side === 'a' ? 1 : 2}</h3><div class="nsub-row">${Object.entries(PAINTS).map(([n, c]) => `<button type="button" class="nsub-paint" aria-pressed="${lab[side] === n}" data-nsub-do="paint:${side}:${n}"><i style="background:${c}"></i>${n}</button>`).join('')}</div></div>`;
      text = 'Choose two paints and see what they make.';
      body = `${row('a')}${row('b')}<div class="nsub-mix" style="background:${mix[1]}"></div><h2 role="status">${esc(lab.a)} + ${esc(lab.b)} = ${mix[0]}</h2>`;
    } else if (subjectId === 'science') {
      text = 'Slide the temperature and watch water change (at sea level).';
      body = '<div class="nsub-big" id="nsub-water-icon"></div><h2 id="nsub-water-state" role="status"></h2><p id="nsub-water-text"></p><label class="nsub-field">Temperature<input type="range" id="nsub-temp" min="-30" max="130" value="20"></label>';
    } else {
      text = 'Edit the HTML and CSS, and see your page change.';
      body = `<div class="nsub-code"><label class="nsub-field">Your code<textarea id="nsub-code" rows="13" spellcheck="false">${esc(STARTER_PAGE)}</textarea></label><div class="nsub-field">Your page<iframe id="nsub-preview" title="Your web page" sandbox=""></iframe></div></div>`;
    }
    page(name, 'HANDS-ON', name, text, `<section class="card nsub-lab">${body}</section>`);
    updateLiveLab();
  }
  function updateLiveLab() {
    const temp = document.querySelector('#nsub-temp'), code = document.querySelector('#nsub-code');
    if (temp) {
      const t = Number(temp.value), kind = t < 0 ? 0 : t === 0 ? 1 : t < 100 ? 2 : t === 100 ? 3 : 4;
      const [icon, label, text] = [['🧊', 'Solid (ice)', 'The particles are locked in place and only vibrate.'], ['🧊💧', 'Melting or freezing point', 'Ice and liquid water can exist together here.'], ['💧', 'Liquid (water)', 'The particles stay close but slide past each other.'], ['💧💨', 'Boiling point', 'Liquid water is turning into water vapor.'], ['💨', 'Gas (water vapor)', 'The particles move fast and spread far apart.']][kind];
      document.querySelector('#nsub-water-icon').textContent = icon;
      document.querySelector('#nsub-water-state').textContent = `${t}°C (${Math.round(t * 9 / 5 + 32)}°F): ${label}`;
      document.querySelector('#nsub-water-text').textContent = text;
    }
    // The empty sandbox attribute means scripts in the learner's page never run.
    if (code) document.querySelector('#nsub-preview').srcdoc = code.value;
  }

  // ---------- a second hands-on tool per subject ----------
  const LABS2 = { science: 'Animal sorter', english: 'Sentence builder', history: 'Which came first?', coding: 'Robot path', geography: 'Capital finder', art: 'Instrument sorter' };
  // What the Tool Master badge asks for. The other subjects need 7 of 8 in one round.
  const TOOL_GOALS = { coding: ['Find the shortest robot path 3 times', 3], english: ['Build 5 sentences', 5] };
  // s.tl is the best round, or how many times it was done for the robot and the sentences.
  function toolScore(score) {
    const s = state();
    s.tl = TOOL_GOALS[subjectId] ? s.tl + 1 : Math.max(s.tl, score);
    saveState(s);
  }
  function toolBest() {
    const { tl } = state();
    if (!tl) return '';
    return subjectId === 'coding' ? ` Shortest paths found: ${tl}.` : subjectId === 'english' ? ` Sentences built: ${tl}.` : ` Your best is ${tl} of 8.`;
  }
  const GROUPS = {
    science: { ask: 'Which group does this animal belong to?', list: { Mammal: ['Dolphin', 'Bat', 'Kangaroo', 'Whale', 'Elephant', 'Otter', 'Platypus', 'Seal'], Bird: ['Penguin', 'Ostrich', 'Eagle', 'Flamingo', 'Owl', 'Hummingbird', 'Duck'], Reptile: ['Snake', 'Turtle', 'Crocodile', 'Lizard', 'Chameleon', 'Komodo dragon'], Fish: ['Shark', 'Seahorse', 'Salmon', 'Eel', 'Stingray', 'Goldfish'], Amphibian: ['Frog', 'Toad', 'Salamander', 'Newt', 'Axolotl'], Insect: ['Ant', 'Butterfly', 'Beetle', 'Bee', 'Dragonfly', 'Ladybug', 'Grasshopper'] } },
    art: { ask: 'Which family does this instrument belong to?', list: { Strings: ['Violin', 'Cello', 'Harp', 'Guitar', 'Viola', 'Double bass', 'Banjo', 'Ukulele'], Woodwind: ['Flute', 'Clarinet', 'Saxophone', 'Oboe', 'Bassoon', 'Piccolo', 'Recorder'], Brass: ['Trumpet', 'Trombone', 'Tuba', 'French horn', 'Bugle', 'Cornet', 'Euphonium'], Percussion: ['Drum', 'Xylophone', 'Cymbals', 'Tambourine', 'Triangle', 'Maracas', 'Gong', 'Timpani'] } }
  };
  const CAPITALS = [['Japan', 'Tokyo'], ['France', 'Paris'], ['Egypt', 'Cairo'], ['Canada', 'Ottawa'], ['Brazil', 'Brasília'], ['Australia', 'Canberra'], ['India', 'New Delhi'], ['Kenya', 'Nairobi'], ['Italy', 'Rome'], ['Spain', 'Madrid'], ['Peru', 'Lima'], ['Germany', 'Berlin'], ['Greece', 'Athens'], ['Norway', 'Oslo'], ['Thailand', 'Bangkok'], ['Argentina', 'Buenos Aires'], ['South Korea', 'Seoul'], ['China', 'Beijing'], ['United Kingdom', 'London'], ['United States', 'Washington, D.C.'], ['Mexico', 'Mexico City'], ['Portugal', 'Lisbon'], ['Ireland', 'Dublin'], ['Sweden', 'Stockholm'], ['Finland', 'Helsinki'], ['Denmark', 'Copenhagen'], ['Poland', 'Warsaw'], ['Austria', 'Vienna'], ['Hungary', 'Budapest'], ['Turkey', 'Ankara'], ['Russia', 'Moscow'], ['Ukraine', 'Kyiv'], ['Iraq', 'Baghdad'], ['Iran', 'Tehran'], ['Saudi Arabia', 'Riyadh'], ['Pakistan', 'Islamabad'], ['Nepal', 'Kathmandu'], ['Vietnam', 'Hanoi'], ['Philippines', 'Manila'], ['New Zealand', 'Wellington'], ['Cuba', 'Havana'], ['Colombia', 'Bogotá'], ['Chile', 'Santiago'], ['Morocco', 'Rabat'], ['Ethiopia', 'Addis Ababa'], ['Ghana', 'Accra']];
  const SENTENCES = ['My little sister loves to read books.', 'We walked to the park after lunch.', 'Can you help me find my shoes?', 'The sun rises in the east.', 'Birds build nests in the spring.', 'Dad cooked soup because it was cold.', 'She ran home before the rain started.', 'They will visit the museum tomorrow morning.', 'Please close the door when you leave.', 'I have never seen a whale before.', 'Our team won three games yesterday.', 'Where did you put the blue cup?', 'The brown dog slept under the table.', 'Grandma tells us stories about long ago.', 'Why is the sky blue today?', 'He forgot his umbrella on the bus.', 'The baby laughed when the cat jumped.', 'Let us plant tomatoes in the garden.', 'Snow covered the roof of our house.', 'My friend plays the drums very well.', 'Wash your hands before you eat dinner.', 'The library opens at nine in summer.', 'Which book do you like the most?', 'Seven ducks swam across the quiet pond.'];
  const SIZE = 5, TURNS = [[-1, 0, '⬆️'], [0, 1, '➡️'], [1, 0, '⬇️'], [0, -1, '⬅️']];
  let tool = null;

  function toolRounds() {
    if (GROUPS[subjectId]) {
      const { list, ask } = GROUPS[subjectId], names = Object.keys(list);
      return shuffle(names.flatMap(group => list[group].map(item => ({ ask, show: item, a: group, choices: names, why: `${item}: ${group}.` })))).slice(0, 8);
    }
    if (subjectId === 'geography') return shuffle(CAPITALS).slice(0, 8).map(([land, city]) => ({ ask: 'What is the capital?', show: land, a: city, choices: shuffle([city, ...shuffle(CAPITALS.filter(c => c[1] !== city)).slice(0, 3).map(c => c[1])]), why: `The capital of ${/^(United|Philippines)/.test(land) ? 'the ' : ''}${land} is ${city}.` }));
    const year = y => (y < 0 ? `about ${-y} BCE` : y);
    return Array.from({ length: 8 }, () => {
      const pair = shuffle(EVENTS).slice(0, 2), [first, second] = [...pair].sort((x, y) => x[1] - y[1]);
      return { ask: 'Tap the one that happened first.', show: '', a: first[0], choices: pair.map(e => e[0]), why: `${first[0]}: ${year(first[1])}. ${second[0]}: ${year(second[1])}.` };
    });
  }
  // The fewest commands from the start to the flag, or 0 if there is no way.
  function shortest(walls, goal) {
    const seen = new Set([`${SIZE * (SIZE - 1)}-1`]);
    let edge = [[SIZE - 1, 0, 1]], count = 0;
    while (edge.length) {
      const next = [];
      for (const [r, c, d] of edge) {
        if (r * SIZE + c === goal) return count;
        for (const [nr, nc, nd] of [[r, c, (d + 1) % 4], [r, c, (d + 3) % 4], [r + TURNS[d][0], c + TURNS[d][1], d]]) {
          const key = `${nr * SIZE + nc}-${nd}`;
          if (nr < 0 || nc < 0 || nr >= SIZE || nc >= SIZE || walls.includes(nr * SIZE + nc) || seen.has(key)) continue;
          seen.add(key);
          next.push([nr, nc, nd]);
        }
      }
      edge = next;
      count++;
    }
    return 0;
  }
  function newRobot() {
    const start = SIZE * (SIZE - 1);
    let walls, goal, best;
    do {
      const cells = shuffle([...Array(SIZE * SIZE).keys()].filter(i => i !== start));
      goal = cells[0];
      walls = cells.slice(1, 7);
      best = shortest(walls, goal);
    } while (best < 5);
    return { kind: 'robot', walls, goal, best, code: [], at: start, facing: 1, trail: [], done: false, note: 'Give the robot commands, then press Run. It starts facing right.' };
  }
  function runRobot() {
    let r = SIZE - 1, c = 0, d = 1;
    tool.trail = [];
    tool.note = 'The robot stopped before the flag. Add more commands and run it again.';
    for (const [i, step] of tool.code.entries()) {
      if (step === 'L') d = (d + 3) % 4;
      else if (step === 'R') d = (d + 1) % 4;
      else {
        const nr = r + TURNS[d][0], nc = c + TURNS[d][1];
        if (nr < 0 || nc < 0 || nr >= SIZE || nc >= SIZE || tool.walls.includes(nr * SIZE + nc)) { tool.note = `Bump! Command ${i + 1} hit a wall. Fix your code and run it again.`; break; }
        tool.trail.push(r * SIZE + c);
        r = nr;
        c = nc;
        if (r * SIZE + c === tool.goal) {
          tool.done = true;
          recordAnswer(true);
          if (i + 1 <= tool.best) toolScore();
          tool.note = `🎉 You reached the flag with ${i + 1} commands! ${i + 1 <= tool.best ? 'That’s the shortest way.' : `The shortest way uses ${tool.best}.`}`;
          break;
        }
      }
    }
    tool.at = r * SIZE + c;
    tool.facing = d;
  }
  const newSentence = old => { const text = shuffle(SENTENCES.filter(s => s !== old))[0], words = text.split(' '); let mixed; do mixed = shuffle(words.map((_, i) => i)); while (mixed.every((n, i) => n === i)); return { kind: 'sentence', text, words, mixed, used: [], done: false, note: 'Tap the words in order.' }; };
  function startTool() {
    tool = subjectId === 'coding' ? newRobot() : subjectId === 'english' ? newSentence(tool?.text) : { kind: 'pick', list: toolRounds(), i: 0, right: 0, note: '' };
    renderTool();
  }
  function renderTool() {
    const name = LABS2[subjectId];
    let body, text;
    if (tool.kind === 'pick') {
      const q = tool.list[tool.i];
      text = tool.list[0].ask;
      body = q
        ? `<small>${tool.i + 1} of ${tool.list.length}</small>${q.show ? `<div class="nsub-lab-word">${esc(q.show)}</div>` : ''}<div class="${q.show ? 'nsub-row' : 'nsub-stack'}">${q.choices.map((c, i) => btn(`tool:pick:${i}`, esc(c))).join('')}</div>`
        : `<h2>You got ${tool.right} of ${tool.list.length}!</h2>${btn('view:lab2', 'Play again', true)}`;
    } else if (tool.kind === 'sentence') {
      text = 'Put the words in order to make a sentence.';
      body = `<div class="nsub-sentence" aria-label="Your sentence">${tool.used.map((n, i) => `<button type="button" class="secondary-btn" data-nsub-do="tool:back:${i}" ${tool.done ? 'disabled' : ''}>${esc(tool.words[n])}</button>`).join('') || '<span>Your sentence goes here.</span>'}</div><div class="nsub-row">${tool.mixed.filter(n => !tool.used.includes(n)).map(n => btn(`tool:word:${n}`, esc(tool.words[n]))).join('')}</div><div class="nsub-row">${tool.done ? btn('view:lab2', 'New sentence', true) : btn('tool:clear', 'Start over')}</div>`;
    } else {
      text = 'Write a program that drives the robot to the flag.';
      const words = { F: 'Forward', L: 'Turn left', R: 'Turn right' };
      body = `<div class="nsub-robot" role="img" aria-label="Robot at row ${Math.floor(tool.at / SIZE) + 1}, column ${tool.at % SIZE + 1}. Flag at row ${Math.floor(tool.goal / SIZE) + 1}, column ${tool.goal % SIZE + 1}.">${Array.from({ length: SIZE * SIZE }, (_, i) => `<span class="${tool.walls.includes(i) ? 'wall' : tool.trail.includes(i) ? 'trail' : ''}">${i === tool.at ? `🤖<i>${TURNS[tool.facing][2]}</i>` : i === tool.goal ? '🚩' : tool.walls.includes(i) ? '🧱' : ''}</span>`).join('')}</div>
        <ol class="nsub-program">${tool.code.map(step => `<li>${words[step]}</li>`).join('') || '<li class="none">Your program is empty.</li>'}</ol>
        ${tool.done ? '' : `<div class="nsub-row">${btn('tool:add:F', '⬆ Forward')}${btn('tool:add:L', '↺ Turn left')}${btn('tool:add:R', '↻ Turn right')}</div>`}
        <div class="nsub-row">${tool.done ? '' : `${btn('tool:run', '▶ Run', true)}${btn('tool:undo', 'Undo')}${btn('tool:clear', 'Clear')}`}${btn('view:lab2', 'New map', tool.done)}</div>`;
    }
    const top = window.scrollY;
    page(name, 'HANDS-ON', name, text + toolBest(), `<section class="card nsub-lab">${body}<p role="status">${esc(tool.note)}</p></section>`);
    window.scrollTo?.(0, top);
  }
  function toolAct(what, value) {
    if (tool.kind === 'pick') {
      const q = tool.list[tool.i], ok = q.choices[Number(value)] === q.a;
      recordAnswer(ok);
      if (ok) tool.right++;
      tool.note = `${ok ? '✓ Yes!' : 'Not quite.'} ${q.why}`;
      tool.i++;
      if (tool.i === tool.list.length) toolScore(tool.right);
    } else if (tool.kind === 'sentence') {
      if (what === 'word') tool.used.push(Number(value));
      else if (what === 'back') tool.used.splice(Number(value), 1);
      else tool.used = [];
      const full = tool.used.length === tool.words.length;
      tool.done = full && tool.used.map(n => tool.words[n]).join(' ') === tool.text;
      if (tool.done) { recordAnswer(true); toolScore(); }
      tool.note = tool.done ? '🎉 That’s it! Great sentence.' : full ? 'Not quite. Tap a word to take it out, then try again.' : 'Tap the words in order.';
    } else if (what === 'run') { if (tool.code.length) runRobot(); else tool.note = 'Add some commands first.'; } else {
      if (what === 'add') { if (tool.code.length < 30) tool.code.push(value); }
      else if (what === 'undo') tool.code.pop();
      else tool.code = [];
      Object.assign(tool, { at: SIZE * (SIZE - 1), facing: 1, trail: [], note: '' });
    }
    renderTool();
    content.querySelector(`[data-nsub-do="tool:${what}${value === undefined ? '' : `:${value}`}"]`)?.focus({ preventScroll: true });
  }

  // ---------- switching subjects ----------
  const nav = document.createElement('nav');
  nav.className = 'nsub-nav hidden';
  mathNav.after(nav);
  const pills = document.createElement('nav');
  pills.className = 'nsub-bar';
  pills.setAttribute('aria-label', 'Subjects');
  pills.innerHTML = [['math', '∑', 'Math'], ...Object.entries(DATA).map(([id, s]) => [id, s.icon, s.name])].map(([id, icon, name]) => `<button type="button" class="nsub-pill" data-nsub="${id}"><span>${icon}</span><span>${esc(name)}</span></button>`).join('');
  topbar.after(pills);

  function openView(view) {
    quiz = null;
    clearInterval(challengeTimer);
    if (subjectId === 'math') {
      const isGame = GAME_VIEWS.some(v => v[0] === view), page = { vocab: 'vocabulary', progress: 'reports' }[view] || 'home';
      if (!isGame) { document.querySelector(`.sidebar .nav-item[data-view="${page}"]`)?.click(); return; }
      mathGame = view;
      mathNav.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.nsubDo === `view:${view}`));
    }
    nav.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.nsubDo === `view:${view}`));
    screens[view]?.();
  }
  function markPills() {
    pills.querySelectorAll('.nsub-pill').forEach(p => { p.classList.toggle('active', p.dataset.nsub === subjectId); p.setAttribute('aria-pressed', String(p.dataset.nsub === subjectId)); });
  }
  // Search, shortcuts and links can open a Math page from another subject.
  // Go back to Math first, so the menu and the page match.
  window.addEventListener('click', event => {
    if (subjectId === 'math' || !(event.target instanceof Element) || !event.target.closest('[data-view]')) return;
    showMath();
  }, true);
  function showMath() {
    subjectId = 'math';
    quiz = null;
    clearInterval(challengeTimer);
    mathNav.classList.remove('hidden');
    nav.classList.add('hidden');
    markPills();
    document.body.style.removeProperty('--violet');
    document.body.style.removeProperty('--violet-dark');
  }
  function switchSubject(id) {
    const isMath = !DATA[id];
    subjectId = isMath ? 'math' : id;
    quiz = null;
    clearInterval(challengeTimer);
    mathNav.classList.toggle('hidden', !isMath);
    nav.classList.toggle('hidden', isMath);
    markPills();
    if (isMath) {
      document.body.style.removeProperty('--violet');
      document.body.style.removeProperty('--violet-dark');
      window.homeView?.();
      document.querySelectorAll('.sidebar .nav-item[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === 'home'));
      return;
    }
    document.body.style.setProperty('--violet', sub().color);
    document.body.style.setProperty('--violet-dark', sub().dark);
    nav.setAttribute('aria-label', `${sub().name} menu`);
    nav.innerHTML = MENU.map(([name, ids]) => menuBox(name || esc(sub().name.toUpperCase()), ids.map(menuButton).join(''), !name)).join('') + menuBox('MORE', `<button type="button" class="nav-item" data-view="today-plan"><span>📋</span> Today’s plan</button><button type="button" class="nav-item" data-nsub="math"><span>∑</span> Back to Math</button>`);
    openView('home');
  }

  // Signing in redraws the Math home screen; keep the learner in the subject they chose.
  const mathHome = window.homeView;
  if (typeof mathHome === 'function') {
    window.homeView = function () {
      if (subjectId === 'math') return mathHome.apply(this, arguments);
      openView('home');
    };
  }

  function runAction(action) {
    const [name, arg, extra] = action.split(':');
    if (name === 'view') openView(arg);
    else if (name === 'level') {
      const s = state();
      s.lv = arg;
      saveState(s);
      const current = subjectId === 'math' ? mathGame : nav.querySelector('.nav-item.active')?.dataset.nsubDo?.split(':')[1] || 'home';
      openView(current);
    } else if (name === 'star') {
      const s = state();
      s.sv = s.sv.includes(arg) ? s.sv.filter(x => x !== arg) : [...s.sv, arg];
      saveState(s);
      const saved = s.sv.includes(arg), star = content.querySelector(`[data-nsub-do="star:${arg}"]`);
      if (star) { star.textContent = saved ? '★' : '☆'; star.setAttribute('aria-pressed', String(saved)); star.setAttribute('aria-label', `${saved ? 'Remove' : 'Save'} ${lessonById(arg).title}`); }
      window.showToast?.(saved ? 'Saved for later' : 'Removed from saved skills');
    } else if (name === 'lesson') { quiz = null; openLesson(arg); }
    else if (name === 'tile') tapTile(arg, Number(extra));
    else if (name === 'scramble') scrambleAct(arg);
    else if (name === 'truth') truthAct(arg);
    else if (name === 'tool') toolAct(arg, extra);
    else if (name === 'daily') dailyAct(Number(arg));
    else if (name === 'practice') startLesson(arg);
    else if (name === 'check') checkAnswer();
    else if (name === 'hint') giveHint();
    else if (name === 'read') readAloud();
    else if (name === 'hunt') huntAct(arg, Number(extra));
    else if (name === 'cross') crossAct(arg, Number(extra));
    else if (name === 'memo') flipMemo(Number(arg));
    else if (name === 'duo') { const y = window.scrollY; if (extra === 'truth') { truthDuo = arg === 'two'; startTruth(); } else if (extra === 'cross') { crossDuo = arg === 'two'; startCross(); } else if (extra === 'hunt') { huntDuo = arg === 'two'; startHunt(); } else if (extra === 'match') { matchDuo = arg === 'two'; startMatch(); } else if (extra === 'scramble') { scrambleDuo = arg === 'two'; startScramble(); } else { memoDuo = arg === 'two'; startMemo(); } window.scrollTo(0, y); content.querySelector(`[data-nsub-do="duo:${arg}:${extra}"]`)?.focus({ preventScroll: true }); }
    else if (name === 'hard') {
      if (arg === hardNow()) return;
      const y = window.scrollY;
      window.numoraGameRoom.tools.setHard(arg);
      openView(extra);
      window.scrollTo(0, y);
      content.querySelector(`[data-nsub-do="hard:${arg}:${extra}"]`)?.focus({ preventScroll: true });
    } else if (name === 'quit') openView('home');
    else if (name === 'mixed') { quiz = { kind: 'mixed', title: 'Mixed quiz', total: Number(arg), done: 0, queue: mixedQuestions(Number(arg)), right: 0, tries: 0 }; renderQuestion(); }
    else if (name === 'fix-mistakes') {
      const queue = readMistakes().slice(0, 10).map(m => ({ ...m, choices: shuffle(m.choices) }));
      if (queue.length) { quiz = { kind: 'mistakes', title: 'Mistake practice', total: queue.length, done: 0, queue, right: 0, tries: 0 }; renderQuestion(); }
    } else if (name === 'fix-words') {
      const queue = state().mw.map(findWord).filter(Boolean).slice(0, 10).map(({ lesson, fact }) => questionsFor({ ...lesson, extra: [] }).find(q => q.term === fact[0] && q.a === fact[0])).filter(Boolean);
      if (queue.length) { quiz = { kind: 'words', title: 'Words I missed', total: queue.length, done: 0, queue: shuffle(queue), right: 0, tries: 0 }; renderQuestion(); }
    } else if (name === 'print-words') printWords();
    else if (name === 'go-weekly') { quiz = { kind: 'weekly', title: 'Weekly mix', total: 12, done: 0, queue: weeklyQuestions(), right: 0, tries: 0 }; renderQuestion(); }
    else if (name === 'go-think') { const queue = thinkQuestions(); quiz = { kind: 'think', title: 'Big thinker', total: queue.length, done: 0, queue, right: 0, tries: 0, missed: [], lv: state().lv }; renderQuestion(); }
    else if (name === 'go-test') { const queue = testQuestions(); quiz = { kind: 'test', title: 'Level test', total: queue.length, done: 0, queue, right: 0, tries: 0, missed: [], lv: state().lv }; renderQuestion(); }
    else if (name === 'go-challenge') startChallenge();
    else if (name === 'flip') { cards.flipped = !cards.flipped; renderCard(); content.querySelector('.nsub-flash')?.focus(); }
    else if (name === 'card') { if (arg === 'yes') cards.known++; cards.i++; cards.flipped = false; renderCard(); }
    else if (name === 'sort') {
      const [word, cat] = lab.list[lab.i], cats = SORTS[subjectId].cats, ok = cat === Number(arg);
      if (ok) lab.right++;
      lab.note = `${ok ? '✓ Yes!' : 'Not quite.'} ${cap(word)}: ${cats[cat]}.`;
      lab.i++;
      renderLab();
    } else if (name === 'event') {
      if (lab.order[lab.placed] === EVENTS[Number(arg)]) { lab.placed++; lab.note = '✓ Right!'; } else { lab.slips++; lab.note = 'Something else happened before that. Try again.'; }
      renderLab();
    } else if (name === 'paint') { lab[arg] = extra; renderLab(); }
  }

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const pill = target.closest('[data-nsub]');
    if (pill) { switchSubject(pill.dataset.nsub); return; }
    const choice = target.closest('[data-nsub-choice]');
    if (choice) { chooseAnswer(Number(choice.dataset.nsubChoice)); return; }
    const action = target.closest('[data-nsub-do]');
    if (action) runAction(action.dataset.nsubDo);
  });
  // Keyboard: 1 to 4 picks an answer, Enter checks it and goes on.
  document.addEventListener('keydown', event => {
    if (subjectId === 'math' || !quiz || event.repeat || event.ctrlKey || event.metaKey || event.altKey || document.querySelector('dialog[open]')) return;
    if (!content.querySelector('.nsub-question') || event.target.closest?.('input,textarea,select')) return;
    const choices = content.querySelectorAll('[data-nsub-choice]'), n = Number(event.key);
    if (n >= 1 && n <= choices.length && !quiz.answered) { event.preventDefault(); chooseAnswer(n - 1); }
    else if (event.key === 'Enter' && quiz.kind !== 'challenge' && quiz.choice !== null && !event.target.closest?.('[data-nsub-do],[data-nsub],a')) {
      // Enter on a choice that isn't picked yet should still pick it.
      const focused = event.target.closest?.('[data-nsub-choice]');
      if (focused && !quiz.answered && Number(focused.dataset.nsubChoice) !== quiz.choice) return;
      event.preventDefault();
      checkAnswer();
    }
  });
  content.addEventListener('input', event => {
    const id = event.target.id;
    if (id === 'nsub-temp' || id === 'nsub-code') updateLiveLab();
    else if (id === 'nsub-notes') writeKey(`numoraSubjectNotes_${subjectId}`, event.target.value);
    else if (id === 'nsub-search') {
      const term = event.target.value.trim().toLowerCase();
      let any = false;
      content.querySelectorAll('.nsub-group').forEach(group => {
        let shown = false;
        group.querySelectorAll('.nsub-lesson-card,.nsub-item').forEach(item => {
          const hit = item.textContent.toLowerCase().includes(term);
          item.classList.toggle('hidden', !hit);
          shown = shown || hit;
        });
        group.classList.toggle('hidden', !shown);
        any = any || shown;
      });
      document.querySelector('#nsub-none')?.classList.toggle('hidden', any);
    }
  });
  markPills();
  const mathGames = mathNav.querySelector('[data-view="game-room"]');
  mathGames?.insertAdjacentHTML('afterend', ['match', 'truth'].map(menuButton).join(''));
  mathGames?.closest('.nav-group')?.insertAdjacentHTML('afterend', menuBox('WORD GAMES', ['scramble', 'hunt', 'cross', 'memo'].map(menuButton).join('')));
  // For Today’s plan (today-plan.js), which mixes every subject.
  window.numoraSubjects = {
    ids: Object.keys(DATA),
    info: id => inSubject(id, () => { const s = state(); return { name: sub().name, icon: sub().icon, state: s, best: key => getBest(s, key), next: nextLesson(s), missed: s.mw.filter(findWord), daily: s.dq.d === dayKey() }; }),
    // Marks every lesson in every subject as finished. Returns how many were new.
    finishAll: () => Object.keys(DATA).reduce((sum, id) => sum + inSubject(id, () => {
      const s = state(), fresh = allLessons().map(l => l.id).filter(l => !s.done.includes(l));
      if (!fresh.length) return 0;
      s.done.push(...fresh);
      s.p = {};
      s.bg = [...new Set([...s.bg, ...Object.values(LEVEL_BADGES)])];
      saveState(s);
      return fresh.length;
    }), 0),
    today: () => dayKey(),
    // Birthday answers (birthday.js): the right answer, when this question is open and may have help.
    openAnswer: () => (quiz?.queue?.length && !quiz.answered && quiz.kind !== 'challenge' && !ONE_TRY.includes(quiz.kind) && content.querySelector('.nsub-question') ? quiz.queue[0].a : null),
    pickAnswer: () => chooseAnswer(quiz.queue[0].choices.indexOf(quiz.queue[0].a)),
    rightToday: () => Object.keys(DATA).reduce((sum, id) => sum + inSubject(id, () => { const s = state(); return s.day === dayKey() ? Number(s.n) || 0 : 0; }), 0),
    // The two hands-on activities in each subject: [subject, page, name].
    labs: () => Object.keys(DATA).flatMap(id => [[id, 'lab', LABS[id]], [id, 'lab2', LABS2[id]]]),
    open(id, action) { if (id === 'math') showMath(); else switchSubject(id); runAction(action); window.scrollTo(0, 0); }
  };
})();
