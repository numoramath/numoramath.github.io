(() => {
  const content = document.querySelector('#app-content');
  const topbar = document.querySelector('.topbar');
  const pageTitle = document.querySelector('#page-title');
  if (!content || !topbar) return;

  const SUBJECTS = [
    { id: 'math', icon: '∑', name: 'Math' },
    {
      id: 'science', icon: '🔬', name: 'Science',
      tagline: 'Explore physics, biology, chemistry, and Earth space science.',
      lessons: [
        { title: 'States of Matter', desc: 'Solids, liquids, gases, and phase changes.', qs: [
          { q: 'Which state of matter has a definite volume but takes the shape of its container?', choices: ['Solid', 'Liquid', 'Gas'], a: 'Liquid', exp: 'Liquids keep their volume but flow to match their container.' },
          { q: 'What process turns liquid water into water vapor?', choices: ['Evaporation', 'Freezing', 'Condensation'], a: 'Evaporation', exp: 'Heating liquid water turns it into gas (evaporation).' },
          { q: 'At 0°C (32°F), liquid water turns into…', choices: ['Steam', 'Ice', 'Plasma'], a: 'Ice', exp: '0°C is the freezing point of water.' }
        ]},
        { title: 'Solar System & Space', desc: 'Planets, orbits, moons, and gravity.', qs: [
          { q: 'Which planet is closest to the Sun?', choices: ['Venus', 'Mercury', 'Mars'], a: 'Mercury', exp: 'Mercury is the innermost planet in our solar system.' },
          { q: 'Which planet is known as the Red Planet?', choices: ['Mars', 'Jupiter', 'Saturn'], a: 'Mars', exp: 'Iron oxide on Mars gives it a reddish appearance.' },
          { q: 'What force keeps planets orbiting around the Sun?', choices: ['Magnetism', 'Gravity', 'Friction'], a: 'Gravity', exp: 'The Sun’s gravity pulls planets into orbit.' }
        ]},
        { title: 'Cells & Biology', desc: 'Plant cells, animal cells, and photosynthesis.', qs: [
          { q: 'Which organelle is known as the powerhouse of the cell?', choices: ['Mitochondria', 'Nucleus', 'Ribosome'], a: 'Mitochondria', exp: 'Mitochondria generate cellular energy (ATP).' },
          { q: 'Plants make food from sunlight using…', choices: ['Respiration', 'Photosynthesis', 'Fermentation'], a: 'Photosynthesis', exp: 'Chloroplasts convert sunlight, water, and CO₂ into glucose.' },
          { q: 'Which part of a cell stores DNA?', choices: ['Nucleus', 'Cell wall', 'Vacuole'], a: 'Nucleus', exp: 'The nucleus acts as the control center holding DNA.' }
        ]},
        { title: 'Forces & Motion', desc: 'Newton’s laws, speed, and energy.', qs: [
          { q: 'What unit is force measured in?', choices: ['Watt', 'Newton', 'Joule'], a: 'Newton', exp: 'Force is measured in Newtons (N).' },
          { q: 'If a car travels 120 miles in 2 hours, its average speed is…', choices: ['60 mph', '40 mph', '240 mph'], a: '60 mph', exp: 'Speed = distance ÷ time = 120 ÷ 2 = 60 mph.' },
          { q: 'What force slows down a rolling ball on grass?', choices: ['Friction', 'Gravity', 'Buoyancy'], a: 'Friction', exp: 'Friction opposes motion between surfaces.' }
        ]}
      ]
    },
    {
      id: 'english', icon: '📖', name: 'English / ELA',
      tagline: 'Master grammar, vocabulary, reading comprehension, and writing.',
      lessons: [
        { title: 'Parts of Speech', desc: 'Nouns, verbs, adjectives, and adverbs.', qs: [
          { q: 'Which word in "The quick fox jumps" is a verb?', choices: ['quick', 'fox', 'jumps'], a: 'jumps', exp: '"Jumps" is the action word (verb).' },
          { q: 'An adjective describes a…', choices: ['Verb', 'Noun', 'Conjunction'], a: 'Noun', exp: 'Adjectives modify nouns or pronouns.' },
          { q: 'Which word is an adverb in "She ran swiftly"?', choices: ['She', 'ran', 'swiftly'], a: 'swiftly', exp: '"Swiftly" describes how she ran.' }
        ]},
        { title: 'Synonyms & Antonyms', desc: 'Build stronger vocabulary and word choice.', qs: [
          { q: 'Which word is a synonym for "abundant"?', choices: ['Scarce', 'Plentiful', 'Tiny'], a: 'Plentiful', exp: 'Abundant means existing in large quantities (plentiful).' },
          { q: 'Which word is an antonym for "ancient"?', choices: ['Modern', 'Historic', 'Old'], a: 'Modern', exp: 'Ancient means very old; modern is its opposite.' },
          { q: 'Which word means the same as "courageous"?', choices: ['Brave', 'Timid', 'Careless'], a: 'Brave', exp: 'Courageous and brave are synonyms.' }
        ]},
        { title: 'Punctuation & Sentences', desc: 'Commas, apostrophes, and sentence structure.', qs: [
          { q: 'Which punctuation mark ends an interrogative sentence (a question)?', choices: ['Period (.)', 'Question mark (?)', 'Comma (,)'], a: 'Question mark (?)', exp: 'Questions always end with a question mark.' },
          { q: 'Choose the correct contraction for "do not":', choices: ["don't", "do'nt", "dont'"], a: "don't", exp: 'The apostrophe replaces the missing "o" in not.' },
          { q: 'A sentence with two independent clauses joined by ", and" is a…', choices: ['Fragment', 'Compound sentence', 'Simple sentence'], a: 'Compound sentence', exp: 'Two independent clauses joined by a coordinating conjunction form a compound sentence.' }
        ]}
      ]
    },
    {
      id: 'history', icon: '🌍', name: 'History',
      tagline: 'Journey through world civilizations, US history, and key milestones.',
      lessons: [
        { title: 'Ancient Civilizations', desc: 'Egypt, Mesopotamia, Greece, and Rome.', qs: [
          { q: 'Which river was essential to Ancient Egyptian civilization?', choices: ['Amazon', 'Nile', 'Danube'], a: 'Nile', exp: 'The Nile River provided fertile soil and water in Egypt.' },
          { q: 'Which city-state is known as the birthplace of democracy?', choices: ['Sparta', 'Athens', 'Carthage'], a: 'Athens', exp: 'Ancient Athens developed early direct democracy.' },
          { q: 'The Great Wall was built primarily to protect which country?', choices: ['India', 'China', 'Japan'], a: 'China', exp: 'The Great Wall of China protected northern borders.' }
        ]},
        { title: 'U.S. History & Constitution', desc: 'Founding documents, rights, and leaders.', qs: [
          { q: 'In what year was the U.S. Declaration of Independence signed?', choices: ['1776', '1789', '1812'], a: '1776', exp: 'The Declaration of Independence was adopted on July 4, 1776.' },
          { q: 'Who was the first President of the United States?', choices: ['Thomas Jefferson', 'George Washington', 'Abraham Lincoln'], a: 'George Washington', exp: 'George Washington served as the first U.S. President (1789–1797).' },
          { q: 'How many branches are in the U.S. federal government?', choices: ['2', '3', '4'], a: '3', exp: 'Executive, Legislative, and Judicial branches.' }
        ]}
      ]
    },
    {
      id: 'coding', icon: '💻', name: 'Coding',
      tagline: 'Learn JavaScript, HTML, CSS, logic, and algorithms.',
      lessons: [
        { title: 'JavaScript Basics', desc: 'Variables, functions, loops, and arrays.', qs: [
          { q: 'Which keyword declares a block-scoped constant in JavaScript?', choices: ['var', 'const', 'let'], a: 'const', exp: 'const declares a variable whose binding cannot be reassigned.' },
          { q: 'What does `[10, 20, 30].length` return?', choices: ['2', '3', '30'], a: '3', exp: 'There are 3 elements in the array.' },
          { q: 'What is `typeof "Numora"` in JavaScript?', choices: ['"text"', '"string"', '"char"'], a: '"string"', exp: 'Text values have type "string".' }
        ]},
        { title: 'HTML & CSS Web Design', desc: 'Tags, selectors, flexbox, and styling.', qs: [
          { q: 'Which HTML tag creates a clickable hyperlink?', choices: ['<a>', '<link>', '<p>'], a: '<a>', exp: 'The anchor tag <a> creates hyperlinks.' },
          { q: 'In CSS, which property changes text color?', choices: ['font-color', 'color', 'text-style'], a: 'color', exp: 'The color property sets foreground text color.' },
          { q: 'Which CSS display mode arranges items easily in a row or column?', choices: ['flex', 'float', 'hidden'], a: 'flex', exp: 'display: flex enables Flexbox layout.' }
        ]}
      ]
    },
    {
      id: 'geography', icon: '🗺', name: 'Geography',
      tagline: 'Continents, oceans, capitals, and Earth landmarks.',
      lessons: [
        { title: 'Continents & Oceans', desc: 'Explore the 7 continents and 5 oceans.', qs: [
          { q: 'Which is the largest ocean on Earth?', choices: ['Atlantic', 'Indian', 'Pacific'], a: 'Pacific', exp: 'The Pacific Ocean covers about one-third of Earth’s surface.' },
          { q: 'Which continent has the most countries?', choices: ['Asia', 'Africa', 'Europe'], a: 'Africa', exp: 'Africa has 54 sovereign nations.' },
          { q: 'What imaginary line divides the Northern and Southern Hemispheres?', choices: ['Prime Meridian', 'Equator', 'Tropic of Cancer'], a: 'Equator', exp: 'The Equator is at 0° latitude.' }
        ]}
      ]
    },
    {
      id: 'art', icon: '🎨', name: 'Art & Music',
      tagline: 'Color theory, rhythm, instruments, and famous works.',
      lessons: [
        { title: 'Color Theory & Music', desc: 'Primary colors, notes, and tempo.', qs: [
          { q: 'Mixing blue and yellow paint makes…', choices: ['Purple', 'Green', 'Orange'], a: 'Green', exp: 'Blue + yellow = green!' },
          { q: 'How many beats does a quarter note get in 4/4 time?', choices: ['1', '2', '4'], a: '1', exp: 'A quarter note gets 1 beat in 4/4 time.' },
          { q: 'Which instrument belongs to the woodwind family?', choices: ['Trumpet', 'Flute', 'Violin'], a: 'Flute', exp: 'The flute is a woodwind instrument.' }
        ]}
      ]
    }
  ];

  let activeSubjectId = 'math';
  let activeLessonIdx = 0;
  let activeQIdx = 0;
  let selectedChoice = '';

  function readSubjectDone() {
    try {
      const obj = JSON.parse(localStorage.getItem('numoraSubjectCompleted') || '{}');
      return obj && typeof obj === 'object' ? obj : {};
    } catch {
      return {};
    }
  }

  function markSubjectLessonDone(subId, title) {
    const done = readSubjectDone();
    done[`${subId}|${title}`] = true;
    localStorage.setItem('numoraSubjectCompleted', JSON.stringify(done));
    window.saveCurrentAccountProgress?.();
  }

  function ensureSubjectBar() {
    if (document.querySelector('.nsub-bar')) return;
    const bar = document.createElement('nav');
    bar.className = 'nsub-bar';
    bar.setAttribute('aria-label', 'Subjects');
    bar.innerHTML = SUBJECTS.map(s => `<button type="button" class="nsub-pill ${s.id === activeSubjectId ? 'active' : ''}" data-nsub="${s.id}"><span>${s.icon}</span><span>${s.name}</span></button>`).join('');
    topbar.after(bar);
  }

  function renderSubjectHome(sub) {
    if (pageTitle) pageTitle.textContent = `Numora ${sub.name}`;
    const done = readSubjectDone();
    const completedCount = sub.lessons.filter(l => done[`${sub.id}|${l.title}`]).length;
    const pct = Math.round((completedCount / sub.lessons.length) * 100);
    content.innerHTML = `<div class="page-wrap">
      <section class="card nsub-banner">
        <div>
          <span class="eyebrow">NUMORA ${sub.name.toUpperCase()} EDITION</span>
          <h1>${sub.icon} Welcome to Numora ${sub.name}</h1>
          <p>${sub.tagline}</p>
        </div>
        <div>
          <strong>${completedCount}/${sub.lessons.length} lessons (${pct}%)</strong>
          <div class="progress-line" style="width:180px;margin-top:6px"><span style="width:${pct}%"></span></div>
        </div>
      </section>
      <div class="section-heading"><h2>${sub.name} Skill Library</h2><button type="button" class="secondary-btn" data-nsub="math">← Back to Math</button></div>
      <div class="nsub-grid">
        ${sub.lessons.map((l, idx) => {
          const isDone = Boolean(done[`${sub.id}|${l.title}`]);
          return `<article class="card nsub-skill-card" data-nsub-lesson="${idx}">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="skill-icon">${isDone ? '✓' : sub.icon}</span>
              <span class="level ${isDone ? 'finished' : ''}">${isDone ? '✓ Finished' : `${l.qs.length} questions`}</span>
            </div>
            <h3>${l.title}</h3>
            <p style="font-size:13px;color:var(--muted)">${l.desc}</p>
            <button type="button" class="primary-btn">Start lesson →</button>
          </article>`;
        }).join('')}
      </div>
    </div>`;
  }

  function renderSubjectQuestion(sub) {
    const lesson = sub.lessons[activeLessonIdx];
    const q = lesson.qs[activeQIdx];
    selectedChoice = '';
    if (pageTitle) pageTitle.textContent = `${sub.name} · ${lesson.title}`;
    const pct = Math.round((activeQIdx / lesson.qs.length) * 100);
    content.innerHTML = `<div class="page-wrap">
      <div class="practice-meta" style="margin-bottom:12px">
        <button type="button" class="secondary-btn" data-nsub-back>← ${sub.name} lessons</button>
        <span>Question ${activeQIdx + 1} of ${lesson.qs.length}</span>
      </div>
      <div class="progress-line" style="margin-bottom:16px"><span style="width:${pct}%"></span></div>
      <section class="card nsub-practice-card">
        <span class="skill-tag">${sub.icon} ${sub.name.toUpperCase()} · ${lesson.title.toUpperCase()}</span>
        <h1>${q.q}</h1>
        <div class="nsub-choices">
          ${q.choices.map(c => `<button type="button" class="nsub-choice-btn" data-nsub-choice="${c.replace(/"/g, '&quot;')}">${c}</button>`).join('')}
        </div>
        <div class="practice-controls">
          <button type="button" class="primary-btn" data-nsub-check>Check answer</button>
        </div>
        <div class="feedback" id="nsub-feedback"></div>
      </section>
    </div>`;
  }

  function renderSubjectComplete(sub) {
    const lesson = sub.lessons[activeLessonIdx];
    markSubjectLessonDone(sub.id, lesson.title);
    window.launchNumoraConfetti?.();
    content.innerHTML = `<div class="page-wrap">
      <section class="card empty-state lesson-finish-card">
        <div class="lesson-finish-icon">🎉</div>
        <h2>Awesome! You finished ${lesson.title} in ${sub.name}!</h2>
        <p>You completed all ${lesson.qs.length} questions and earned XP.</p>
        <div class="lesson-finish-actions">
          <button type="button" class="primary-btn" data-nsub-back>Back to ${sub.name} lessons</button>
          <button type="button" class="secondary-btn" data-nsub="math">Switch to Math</button>
        </div>
      </section>
    </div>`;
  }

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const subBtn = target.closest('[data-nsub]');
    if (subBtn) {
      activeSubjectId = subBtn.dataset.nsub;
      document.querySelectorAll('.nsub-pill').forEach(p => p.classList.toggle('active', p.dataset.nsub === activeSubjectId));
      if (activeSubjectId === 'math') {
        window.homeView?.();
        return;
      }
      const sub = SUBJECTS.find(s => s.id === activeSubjectId);
      if (sub) renderSubjectHome(sub);
      return;
    }

    const lessonCard = target.closest('[data-nsub-lesson]');
    if (lessonCard) {
      const sub = SUBJECTS.find(s => s.id === activeSubjectId);
      if (!sub) return;
      activeLessonIdx = Number(lessonCard.dataset.nsubLesson) || 0;
      activeQIdx = 0;
      renderSubjectQuestion(sub);
      return;
    }

    if (target.closest('[data-nsub-back]')) {
      const sub = SUBJECTS.find(s => s.id === activeSubjectId);
      if (sub) renderSubjectHome(sub);
      return;
    }

    const choiceBtn = target.closest('[data-nsub-choice]');
    if (choiceBtn) {
      selectedChoice = choiceBtn.dataset.nsubChoice;
      document.querySelectorAll('.nsub-choice-btn').forEach(b => b.classList.toggle('selected', b === choiceBtn));
      return;
    }

    const checkBtn = target.closest('[data-nsub-check]');
    if (checkBtn) {
      const sub = SUBJECTS.find(s => s.id === activeSubjectId);
      if (!sub) return;
      const lesson = sub.lessons[activeLessonIdx];
      const q = lesson.qs[activeQIdx];
      const fb = document.querySelector('#nsub-feedback');
      if (!selectedChoice) {
        window.showToast?.('Pick an answer first!');
        return;
      }
      if (checkBtn.dataset.nsubNext === 'true') {
        activeQIdx++;
        if (activeQIdx >= lesson.qs.length) renderSubjectComplete(sub);
        else renderSubjectQuestion(sub);
        return;
      }
      if (selectedChoice === q.a) {
        if (fb) {
          fb.className = 'feedback success';
          fb.textContent = `✓ Correct! ${q.exp} (+10 XP)`;
        }
        if (typeof window.setXpBalance === 'function' && typeof window.getXpBalance === 'function') {
          window.setXpBalance(window.getXpBalance() + 10, `${sub.name}: ${lesson.title}`);
          window.syncProfile?.();
        }
        checkBtn.textContent = activeQIdx + 1 >= lesson.qs.length ? 'Finish lesson ✓' : 'Next question →';
        checkBtn.dataset.nsubNext = 'true';
      } else {
        if (fb) {
          fb.className = 'feedback error';
          fb.textContent = `Not quite — hint: ${q.exp}`;
        }
      }
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureSubjectBar);
  else ensureSubjectBar();
})();
