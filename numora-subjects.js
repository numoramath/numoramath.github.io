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
  const LESSON_LENGTH = 10;
  const LABS = {
    science: 'Water lab', english: 'Word sorter', history: 'Timeline builder',
    coding: 'Web page maker', geography: 'Continent sorter', art: 'Color mixer'
  };
  const VIEWS = [
    ['home', '⌂', 'My learning'], ['library', '◈', 'Skill library'], ['saved', '☆', 'Saved skills'],
    ['vocab', '▤', 'Vocabulary'], ['cards', '🗂', 'Flashcards'], ['lab', '🧪', ''],
    ['match', '🔗', 'Match up'], ['scramble', '🔤', 'Word scramble'], ['truth', '⚖️', 'True or false'], ['mixed', '✎', 'Mixed quiz'], ['challenge', '⏱', 'Timed challenge'], ['review', '↺', 'Review lessons'],
    ['mistakes', '📓', 'Mistake notebook'], ['progress', '◒', 'Progress'], ['badges', '✹', 'Badges'], ['notes', '📝', 'My notes']
  ];

  let subjectId = 'math';
  let quiz = null;
  let cards = null;
  let lab = null;
  let challengeTimer = 0;

  // ---------- helpers ----------
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sub = () => DATA[subjectId];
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
      best: Number(saved.best) || 0, mt: Number(saved.mt) || 0, tf: Number(saved.tf) || 0
    };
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
    if (correct) {
      s.c++;
      if (s.day !== dayKey()) {
        s.run = s.day === dayKey(-1) ? s.run + 1 : 1;
        s.day = dayKey();
        s.n = 0;
      }
      s.n++;
    }
    saveState(s);
    // The Math app turns this exact message into XP, including any XP boost.
    if (correct) window.showToast?.('Question complete · +10 XP');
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
    const byClue = lesson.facts.map((f, i) => ({ q: `Which one matches this clue? ${cap(f[1])}`, choices: pick(i, 0), a: f[0], exp: why(f), lesson: lesson.title }));
    const byTerm = lesson.facts.map((f, i) => ({ q: `Which clue best matches “${f[0]}”?`, choices: pick(i, 1), a: f[1], exp: why(f), lesson: lesson.title }));
    const extra = lesson.extra.map(([q, choices, a, exp]) => ({ q, choices: shuffle(choices), a, exp, lesson: lesson.title }));
    return shuffle([...extra, ...byClue, ...shuffle(byTerm)].slice(0, LESSON_LENGTH));
  }
  function mixedQuestions(count) {
    return shuffle(lessonsFor(state().lv).flatMap(questionsFor)).slice(0, count);
  }

  // ---------- shared page pieces ----------
  function page(title, eyebrow, heading, text, body, action = '') {
    if (pageTitle) pageTitle.textContent = `${sub().name} · ${title}`;
    content.innerHTML = `<div class="page-wrap nsub-page"><div class="hero-row"><div><span class="eyebrow">${esc(eyebrow)}</span><h1>${heading}</h1><p>${esc(text)}</p></div>${action}</div>${body}</div>`;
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
  const nextLesson = s => lessonsFor(s.lv).find(l => !s.done.includes(l.id));

  // ---------- screens ----------
  const screens = {
    home() {
      const s = state(), next = nextLesson(s), goal = window.dailyQuestionGoal?.() || 5, today = todayOf(s);
      const levelLessons = lessonsFor(s.lv), finished = levelLessons.filter(l => s.done.includes(l.id)).length;
      const count = next ? Number(s.p[next.id]) || 0 : 0;
      const main = next
        ? `<span class="skill-tag">${esc(LEVELS[s.lv].toUpperCase())} · ${esc(sub().name.toUpperCase())}</span><h2>${esc(next.title)}</h2><p>${esc(next.desc)}</p><p>${count ? `Pick up where you left off · ${count} of ${LESSON_LENGTH} questions` : 'Your next lesson is ready to go.'}</p>${bar(count * 10)}${btn(`lesson:${next.id}`, count ? 'Continue lesson →' : 'Start lesson →', true)}`
        : `<span class="skill-tag">LEVEL COMPLETE</span><h2>You finished ${esc(LEVELS[s.lv])} ${esc(sub().name)}! 🏆</h2><p>Try another level, or keep your skills sharp with a mixed quiz.</p>${btn('view:mixed', 'Take a mixed quiz →', true)}`;
      page('My learning', `NUMORA ${sub().name.toUpperCase()}`, `${sub().icon} Welcome to Numora ${esc(sub().name)}`, sub().tagline,
        `${levelPicker(s)}<div class="nsub-home"><section class="card nsub-next">${main}</section><section class="card nsub-snap"><h3>Your ${esc(sub().name)} snapshot</h3><dl><div><dt>Answer accuracy</dt><dd>${s.a ? Math.round(s.c / s.a * 100) + '%' : '—'}</dd></div><div><dt>${esc(sub().name)} streak</dt><dd>${streakOf(s)} day${streakOf(s) === 1 ? '' : 's'}</dd></div><div><dt>Correct today</dt><dd>${today} of ${goal}</dd></div><div><dt>Lessons finished</dt><dd>${finished} of ${levelLessons.length}</dd></div></dl></section></div>
        <div class="section-heading"><h2>${esc(LEVELS[s.lv])} lessons</h2>${btn('view:library', 'See all lessons')}</div>${grid(levelLessons, s)}
        <div class="section-heading"><h2>More ways to learn</h2></div><div class="nsub-tools">${['lab', 'match', 'scramble', 'truth', 'cards', 'challenge', 'mixed'].map(id => { const v = VIEWS.find(x => x[0] === id); return `<button type="button" class="card" data-nsub-do="view:${id}"><span>${v[1]}</span><strong>${esc(v[2] || LABS[subjectId])}</strong></button>`; }).join('')}</div>`);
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
    progress() {
      const s = state(), total = allLessons().length;
      page('Progress', 'SMALL STEPS, VISIBLE GROWTH', `${esc(sub().name)} progress`, `${s.done.length} of ${total} lessons finished.`,
        `<div class="nsub-stats">${[['Correct answers', s.c], ['Accuracy', s.a ? Math.round(s.c / s.a * 100) + '%' : '—'], ['Current streak', `${streakOf(s)} day${streakOf(s) === 1 ? '' : 's'}`], ['Best challenge', s.best]].map(([k, v]) => `<div class="card"><strong>${v}</strong><small>${k}</small></div>`).join('')}</div>${Object.entries(LEVELS).map(([id, name]) => { const ls = lessonsFor(id), n = ls.filter(l => s.done.includes(l.id)).length; return `<section class="card nsub-level-progress"><div><h3>${name}</h3><span>${n} of ${ls.length} lessons</span></div>${bar(n / ls.length * 100)}<ul>${ls.map(l => `<li>${s.done.includes(l.id) ? '✓' : '○'} ${esc(l.title)}</li>`).join('')}</ul></section>`; }).join('')}`);
    },
    badges() {
      const list = badgeList(state()), earned = list.filter(b => b[3]).length;
      page('Badges', 'CELEBRATE MILESTONES', `${esc(sub().name)} badges`, `${earned} of ${list.length} earned.`, `<div class="nsub-badges">${list.map(([icon, name, how, got]) => `<div class="card ${got ? 'earned' : ''}"><span>${got ? icon : '🔒'}</span><strong>${esc(name)}</strong><small>${esc(how)}</small></div>`).join('')}</div>`);
    },
    notes() {
      page('My notes', 'YOUR SPACE', `${esc(sub().name)} notes`, 'Write anything you want to remember. It saves as you type.', `<label class="nsub-field">Notes<textarea id="nsub-notes" rows="14" maxlength="5000" placeholder="Start writing…">${esc(localStorage.getItem(`numoraSubjectNotes_${subjectId}`) || '')}</textarea></label>`);
    }
  };

  function badgeList(s) {
    const levelDone = id => lessonsFor(id).every(l => s.done.includes(l.id));
    return [
      ['✨', 'First Answer', 'Get 1 question right', s.c >= 1], ['🎯', 'Sharp Shooter', 'Get 25 questions right', s.c >= 25],
      ['💯', 'Century', 'Get 100 questions right', s.c >= 100], ['🌟', 'Subject Star', 'Get 250 questions right', s.c >= 250],
      ['🚀', 'Quick Starter', 'Finish 1 lesson', s.done.length >= 1], ['📚', 'Lesson Learner', 'Finish 6 lessons', s.done.length >= 6],
      ['🌱', 'Elementary Expert', 'Finish every elementary lesson', levelDone('e')], ['🏅', 'Middle School Master', 'Finish every middle school lesson', levelDone('m')],
      ['🎓', 'High School Hero', 'Finish every high school lesson', levelDone('h')], ['🔥', 'On a Roll', 'Reach a 3-day streak', s.run >= 3],
      ['⚡', 'Speedy Thinker', 'Score 10 in a timed challenge', s.best >= 10], ['🧠', 'Precision', 'Have 90% accuracy after 50 answers', s.a >= 50 && s.c / s.a >= 0.9],
      ['🔗', 'Match Master', 'Finish a Match up in 30 seconds', s.mt > 0 && s.mt <= 30],
      ['⚖️', 'Fact Checker', 'Get 10 in a row in True or false', s.tf >= 10]
    ];
  }

  // ---------- reading page, then questions ----------
  function openLesson(id) {
    const lesson = lessonById(id);
    if (!lesson) return;
    const count = Number(state().p[id]) || 0;
    page(lesson.title, `${LEVELS[lesson.level]} · LEARN FIRST`, esc(lesson.title), lesson.desc,
      `<section class="card nsub-read"><p>${esc(lesson.read)}</p><h2>Key ideas</h2><dl>${lesson.facts.map(([t, c]) => `<div><dt>${esc(t)}</dt><dd>${esc(c)}</dd></div>`).join('')}</dl><div class="nsub-row nsub-left">${btn(`practice:${id}`, count ? `Continue practice (${count}/${LESSON_LENGTH}) →` : 'Start practice →', true)}${btn('view:library', 'Back to lessons')}</div></section>`);
  }
  function startLesson(id) {
    const lesson = lessonById(id);
    if (!lesson) return;
    const done = Math.min(LESSON_LENGTH - 1, Number(state().p[id]) || 0);
    quiz = { kind: 'lesson', id, title: lesson.title, total: LESSON_LENGTH, done, queue: questionsFor(lesson).slice(done), right: 0, tries: 0 };
    renderQuestion();
  }
  function renderQuestion() {
    const q = quiz.queue[0], timed = quiz.kind === 'challenge';
    quiz.choice = null;
    quiz.answered = false;
    if (pageTitle) pageTitle.textContent = `${sub().name} · ${quiz.title}`;
    content.innerHTML = `<div class="page-wrap nsub-page"><div class="nsub-meta">${btn('quit', '← Leave')}${timed ? `<strong id="nsub-clock">${Math.max(0, Math.ceil((quiz.ends - Date.now()) / 1000))}s left</strong><span>Score: ${quiz.right}</span>` : `<span>Question ${quiz.done + 1} of ${quiz.total}</span>`}</div>${timed ? '' : bar(quiz.done / quiz.total * 100)}<section class="card nsub-question"><span class="skill-tag">${sub().icon} ${esc(q.lesson)}</span><h1>${esc(q.q)}</h1><div class="nsub-choices">${q.choices.map((c, i) => `<button type="button" aria-pressed="false" data-nsub-choice="${i}">${esc(cap(c))}</button>`).join('')}</div><div class="nsub-feedback" role="status"></div>${timed ? '' : `<div class="nsub-row">${btn('check', 'Check answer', true)}</div>`}</section></div>`;
  }
  function chooseAnswer(index) {
    if (!quiz || quiz.answered) return;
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
    recordAnswer(ok);
    if (ok) quiz.right++;
    const mistakes = readMistakes(), others = mistakes.filter(m => m.q !== q.q);
    if (!ok) saveMistakes([{ q: q.q, choices: q.choices, a: q.a, exp: q.exp, lesson: q.lesson, w: picked }, ...others]);
    else if (quiz.kind === 'mistakes' && others.length !== mistakes.length) saveMistakes(others);

    if (quiz.kind === 'challenge') {
      quiz.queue.shift();
      if (!quiz.queue.length) quiz.queue = mixedQuestions(40);
      renderQuestion();
      return;
    }
    quiz.queue.shift();
    if (ok) {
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
    feedback.textContent = ok ? `✓ Correct! ${q.exp}` : `Not quite. ${q.exp} You’ll see this one again.`;
    const next = content.querySelector('[data-nsub-do="check"]');
    next.textContent = quiz.done >= quiz.total ? 'Finish ✓' : 'Next question →';
  }
  function nextQuestion() {
    if (quiz.done < quiz.total) { renderQuestion(); return; }
    const finished = quiz;
    quiz = null;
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
  let match = null;
  function startMatch() {
    const facts = [];
    shuffle(lessonsFor(state().lv).flatMap(l => l.facts)).forEach(f => { if (facts.length < 6 && !facts.some(g => g[0] === f[0] || g[1] === f[1])) facts.push(f); });
    match = { facts, words: shuffle(facts.map((_, i) => i)), clues: shuffle(facts.map((_, i) => i)), found: [], word: -1, clue: -1, slips: 0, start: Date.now(), note: 'Tap a word, then tap what it means.' };
    renderMatch();
  }
  function renderMatch(focus = '') {
    const s = state(), over = match.found.length === match.facts.length;
    const tile = (side, i, text) => `<button type="button" class="${match.found.includes(i) ? 'found' : match[side] === i ? 'picked' : ''}" aria-pressed="${match[side] === i}" data-nsub-do="tile:${side}:${i}" ${match.found.includes(i) ? 'disabled' : ''}>${esc(text)}</button>`;
    const top = window.scrollY;
    page('Match up', 'WORDS AND MEANINGS', 'Match up', `Match all 6 words with their meanings.${s.mt ? ` Your best time is ${s.mt} seconds.` : ''}`,
      `${levelPicker(s)}<section class="card nsub-match"><p role="status">${esc(match.note)}</p>${over ? `<div class="nsub-row">${btn('view:match', 'Play again →', true)}${btn('view:vocab', 'See all the words')}</div>` : ''}<div class="nsub-match-board"><div>${match.words.map(i => tile('word', i, match.facts[i][0])).join('')}</div><div>${match.clues.map(i => tile('clue', i, cap(match.facts[i][1]))).join('')}</div></div></section>`);
    if (focus) { window.scrollTo?.(0, over ? 0 : top); content.querySelector(`[data-nsub-do="${focus}"]:not(:disabled)`)?.focus({ preventScroll: true }); }
  }
  function tapTile(side, i) {
    match[side] = match[side] === i ? -1 : i;
    const { word, clue, facts } = match;
    if (word >= 0 && clue >= 0) {
      const ok = word === clue;
      match.word = match.clue = -1;
      recordAnswer(ok);
      if (ok) { match.found.push(word); match.note = `✓ ${facts[word][0]}: ${facts[word][1]}.`; }
      else { match.slips++; match.note = `“${facts[word][0]}” doesn’t go with that one. Try again.`; }
      if (match.found.length === facts.length) {
        const s = state(), time = Math.max(1, Math.round((Date.now() - match.start) / 1000)), record = !s.mt || time < s.mt;
        if (record) { s.mt = time; saveState(s); }
        match.note = `🎉 All matched in ${time} seconds${match.slips ? ` with ${match.slips} wrong ${match.slips === 1 ? 'try' : 'tries'}` : ' with no mistakes'}!${record ? ' That’s your best time.' : ''}`;
        if (localStorage.getItem('numoraReduceMotion') !== 'true' && localStorage.getItem('numoraLessonCelebrations') !== 'false') window.launchNumoraConfetti?.();
      }
    }
    renderMatch(`tile:${side}:${i}`);
  }

  // ---------- word scramble: put the letters back in order ----------
  const ROUND = 8;
  let scramble = null;
  const plain = text => String(text).toUpperCase().replace(/[^A-Z]/g, '');
  function mixLetters(word) {
    if (new Set(word).size < 2) return word;
    let mixed = word;
    while (mixed === word) mixed = shuffle([...word]).join('');
    return mixed;
  }
  function startScramble() {
    const facts = shuffle(lessonsFor(state().lv).flatMap(l => l.facts).filter(([t]) => /^[A-Za-z]{3,14}$/.test(t))).filter((f, i, all) => all.findIndex(g => g[0] === f[0]) === i).slice(0, ROUND);
    scramble = { facts, i: 0, right: 0, tries: 0, shown: false, note: '', letters: facts.length ? mixLetters(plain(facts[0][0])) : '' };
    renderScramble();
  }
  function renderScramble() {
    const { facts, i, letters, shown, note } = scramble, s = state();
    if (i >= facts.length) { showResult('🔤', 'You finished the scramble!', `You got ${scramble.right} of ${facts.length} words.`, btn('view:scramble', 'Play again →', true)); return; }
    page('Word scramble', `WORD ${i + 1} OF ${facts.length}`, 'Word scramble', 'Read the clue, then put the letters in order.',
      `${levelPicker(s)}<form class="card nsub-scramble" data-nsub-scramble><p>${esc(cap(facts[i][1]))}</p><div class="nsub-letters" aria-label="Letters: ${letters.split('').join(' ')}">${[...letters].map(c => `<b>${c}</b>`).join('')}</div><label class="nsub-field">Your word<input id="nsub-word" type="text" maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" ${shown ? 'disabled' : ''}></label><p role="status">${esc(note)}</p><div class="nsub-row">${shown ? btn('scramble:next', 'Next word →', true) : `<button class="primary-btn">Check</button>${btn('scramble:hint', 'First letter')}${btn('scramble:mix', 'Mix again')}${btn('scramble:show', 'Show me')}`}</div></form>`);
    (shown ? content.querySelector('[data-nsub-do="scramble:next"]') : content.querySelector('#nsub-word'))?.focus({ preventScroll: true });
  }
  function checkScramble() {
    const typed = plain(content.querySelector('#nsub-word')?.value || ''), word = scramble.facts[scramble.i][0];
    if (scramble.shown) return;
    if (!typed) { window.showToast?.('Type the word first!'); return; }
    const ok = typed === plain(word);
    recordAnswer(ok);
    if (ok) { scramble.right++; scramble.shown = true; scramble.note = `✓ Yes! ${word}.`; } else scramble.note = `“${typed.toLowerCase()}” isn’t it. Try again.`;
    renderScramble();
  }
  function scrambleAct(what) {
    const word = scramble.facts[scramble.i][0];
    if (what === 'hint') scramble.note = `It starts with ${plain(word)[0]}.`;
    else if (what === 'mix') scramble.letters = mixLetters(plain(word));
    else if (what === 'show') { scramble.shown = true; scramble.note = `The word is ${word}.`; }
    else if (what === 'next') { scramble.i++; scramble.shown = false; scramble.note = ''; if (scramble.facts[scramble.i]) scramble.letters = mixLetters(plain(scramble.facts[scramble.i][0])); }
    renderScramble();
  }
  content.addEventListener('submit', event => {
    if (!event.target.matches('[data-nsub-scramble]')) return;
    event.preventDefault();
    checkScramble();
  });

  // ---------- true or false: one miss ends the streak ----------
  let truth = null;
  function startTruth() {
    truth = { row: 0, card: null, answered: false, note: '' };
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
    page('True or false', `${row} IN A ROW`, 'True or false', `Does the meaning go with the word?${s.tf ? ` Your best is ${s.tf} in a row.` : ''}`,
      `${levelPicker(s)}<section class="card nsub-scramble"><span class="skill-tag">${esc(card.lesson)}</span><div class="nsub-lab-word">${esc(card.term)}</div><p>${esc(cap(card.clue))}</p><p role="status">${esc(note)}</p><div class="nsub-row">${answered ? btn('truth:next', 'Next one →', true) : `${btn('truth:yes', '✓ True', true)}${btn('truth:no', '✕ False')}`}</div></section>`);
    if (answered) content.querySelector('[data-nsub-do="truth:next"]')?.focus({ preventScroll: true });
  }
  function truthAct(what) {
    if (what === 'next') { nextTruth(); return; }
    if (truth.answered) return;
    const { card } = truth, ok = (what === 'yes') === card.real;
    truth.answered = true;
    recordAnswer(ok);
    if (ok) {
      truth.row++;
      const s = state();
      if (truth.row > s.tf) { s.tf = truth.row; saveState(s); }
      truth.note = card.real ? '✓ Yes, that’s true!' : `✓ Right, it’s false! ${card.term}: ${card.right}.`;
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
  const EVENTS = [['The Great Pyramid of Giza is built', -2560], ['The first recorded Olympic Games', -776], ['The Magna Carta is sealed', 1215], ['Columbus reaches the Americas', 1492], ['The U.S. Declaration of Independence', 1776], ['The French Revolution begins', 1789], ['The U.S. Civil War begins', 1861], ['The Wright brothers’ first flight', 1903], ['World War I begins', 1914], ['World War II ends', 1945], ['People first walk on the Moon', 1969], ['The Berlin Wall falls', 1989]];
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
    nav.innerHTML = `<p class="nav-label">${esc(sub().name.toUpperCase())}</p>${VIEWS.map(([v, icon, name]) => `<button type="button" class="nav-item" data-nsub-do="view:${v}"><span>${icon}</span> ${esc(name || LABS[subjectId])}</button>`).join('')}<p class="nav-label">MORE</p><button type="button" class="nav-item" data-nsub="math"><span>∑</span> Back to Math</button>`;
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
      const current = nav.querySelector('.nav-item.active')?.dataset.nsubDo?.split(':')[1] || 'home';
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
    else if (name === 'practice') startLesson(arg);
    else if (name === 'check') checkAnswer();
    else if (name === 'quit') openView('home');
    else if (name === 'mixed') { quiz = { kind: 'mixed', title: 'Mixed quiz', total: Number(arg), done: 0, queue: mixedQuestions(Number(arg)), right: 0, tries: 0 }; renderQuestion(); }
    else if (name === 'fix-mistakes') {
      const queue = readMistakes().slice(0, 10).map(m => ({ ...m, choices: shuffle(m.choices) }));
      if (queue.length) { quiz = { kind: 'mistakes', title: 'Mistake practice', total: queue.length, done: 0, queue, right: 0, tries: 0 }; renderQuestion(); }
    } else if (name === 'go-challenge') startChallenge();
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
    if (subjectId === 'math') return;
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
})();
