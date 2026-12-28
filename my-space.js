/* My space: a page for your profile, focus, plans, games and helpers, plus small
   helpers around the app. Settings live in numoraMySpace, longer lists in numoraMySpaceLog. */
(() => {
  const content = document.querySelector('#app-content'), pageTitle = document.querySelector('#page-title');
  if (!content || !pageTitle) return;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const { COLORS, SUBJECTS, GRADES } = window.numoraSetupOptions;
  const read = key => { try { const v = JSON.parse(localStorage.getItem(key) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch { return {}; } };
  const prefs = () => read('numoraMySpace'), log = () => read('numoraMySpaceLog');
  const save = (key, change) => { localStorage.setItem(key, JSON.stringify({ ...read(key), ...change })); window.saveCurrentAccountProgress?.(); };
  const setPref = change => { save('numoraMySpace', change); applyPrefs(); };
  const setLog = change => save('numoraMySpaceLog', change);
  const today = () => localDateKey();
  const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  const uid = () => `${Date.now().toString(36)}${rand(100, 999)}`;
  const list = key => { const v = log()[key]; return Array.isArray(v) ? v : []; };
  const say = message => window.showToast?.(message);
  const clock = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const daysUntil = date => Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${today()}T00:00:00Z`)) / 86400000);
  const lastDays = n => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (n - 1 - i)); return [localDateKey(d), d.toLocaleDateString(localStorage.getItem('numoraLanguage') === 'es' ? 'es' : undefined, { weekday: 'short' })]; });
  const loggedIn = () => Boolean(localStorage.getItem('numoraActiveEmail')) && !window.numoraGuestMode;
  const account = () => (loggedIn() ? findNumoraAccount(localStorage.getItem('numoraActiveEmail')) : null);
  window.numoraSetGrade = grade => { selectedGrade = grade; };

  /* ---------- the 100 features, for the finder ---------- */
  const F = (area, names) => names.map(name => [area, name]);
  const FEATURES = [
    ...F('login', ['Remember my email', 'Pick a saved email', 'Forget a saved email', 'Email spelling fixer', 'Email ending buttons', 'Clear email button', 'Email check mark', 'Caps Lock warning', 'Press Enter to log in', 'Tries left', 'Wait timer', 'No internet warning', 'Checking button', 'Escape closes the box', 'Tab stays in the box', 'Starts in the right box', 'Hello for the time of day', 'Last log in date', 'Mistakes shake and are read aloud', 'Password hides itself']),
    ...F('signup', ['Password checklist', 'Passwords match sign', 'Letters left counter', 'Capital letters for names', 'Picture preview', 'Picture color', 'Pick your grade', 'Pick a daily goal', 'Pick a favorite subject', 'Copy password', 'Password I can remember', 'Email already used', 'Sign up steps bar', 'Keeps what you typed', 'Name in password warning', 'Ask a grown-up note']),
    ...F('guest', ['Guest or account table', 'Try a question first', 'Log in help', 'Log in status light']),
    ...F('home', ['First-day checklist', 'Set up card']),
    ...F('profile', ['Nickname', 'Motto', 'Learner card picture', 'Favorite number facts', 'Profile meter', 'Days with Numora', 'Trophy shelf', 'Hide my name', 'Leave a shared computer', 'Last saved time', 'Save now', 'Storage meter']),
    ...F('focus', ['Focus timer', 'Break ideas', 'Focus week chart', 'Eye rest reminder', 'Breathing helper', 'Stopwatch', 'Kitchen timer', 'Calm sounds', 'Keep the screen on', 'Bedtime reminder', 'Study reminder', 'Mood check-in']),
    ...F('planner', ['To-do list', 'Star a task', 'Clear finished tasks', 'Homework due dates', 'Big day countdown', 'Daily journal', 'Win jar', 'Promise and reward', 'Sticky note']),
    ...F('play', ['Times table chart', 'Times table test', 'Number of the day', 'Fraction picture', 'Guess the number', 'Memory match', 'Which is bigger?', 'What comes next?', 'Make the target', 'Skip counter', 'Rounding helper', 'Numbers in words', 'Long division steps', 'Score keeper']),
    ...F('helpers', ['Worksheet maker', 'Pages you opened', 'Favorite pages', 'Reading line', 'Screen tint', 'Big pointer', 'Read selected words', 'Ask the AI about a question', 'Dark at night', 'Welcome back note', 'Best day record'])
  ];
  window.numoraFeatureList = FEATURES;
  const AREAS = { login: 'Log in', signup: 'Sign up', guest: 'Guest page', home: 'My learning', profile: 'Profile', focus: 'Focus', planner: 'Planner', play: 'Play', helpers: 'Helpers' };

  /* ---------- shared state that must not be saved ---------- */
  let tab = 'profile', lastSaved = 0;
  const timer = { mode: 'focus', left: 25 * 60, total: 25 * 60, on: false, end: 0 };
  const watch = { on: false, start: 0, kept: 0 };
  const kitchen = { left: 0, end: 0 };
  let sound = null, wake = null, breath = null, visibleSeconds = 0;
  const game = {};

  /* ---------- profile ---------- */
  const card = (id, title, body, wide) => `<section class="card ms-card${wide ? ' ms-wide' : ''}" id="ms-card-${id}"><h3>${title}</h3>${body}</section>`;
  const row = html => `<div class="ms-row">${html}</div>`;
  const btn = (action, label, more = '') => `<button type="button" class="secondary-btn" data-ms="${action}" ${more}>${label}</button>`;
  const select = (id, options, value, label) => `<select data-ms-change="${id}" aria-label="${label}">${options.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(value ?? '') ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
  const toggle = (id, label) => `<label class="ms-toggle"><input type="checkbox" data-ms-change="${id}" ${prefs()[id] ? 'checked' : ''}> ${label}</label>`;
  const color = () => COLORS.find(c => c[0] === prefs().color) || COLORS[0];
  const cleanName = v => String(v || '').replace(/[<>&"]/g, '').trim().slice(0, 20);
  const shownName = () => cleanName(prefs().nick) || (typeof userName === 'string' && userName.trim()) || 'Learner';

  function numberFacts(n) {
    const facts = [n % 2 ? 'It is odd.' : 'It is even.'];
    const factors = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) { factors.push(i); if (i * i !== n) factors.push(n / i); }
    factors.sort((a, b) => a - b);
    if (n > 1 && factors.length === 2) facts.push('It is prime: only 1 and itself go into it.');
    else if (n > 1) facts.push(`Numbers that go into it: ${factors.slice(0, 12).join(', ')}${factors.length > 12 ? '…' : ''}.`);
    const root = Math.round(Math.sqrt(n));
    if (n > 0 && root * root === n) facts.push(`It is a square number: ${root} × ${root}.`);
    facts.push(`Double it: ${n * 2}. Times itself: ${(n * n).toLocaleString()}.`);
    return facts;
  }

  function profileParts() {
    const p = prefs();
    return [['a nickname', p.nick], ['a motto', p.motto], ['a picture color', p.color], ['a favorite subject', p.subject], ['a favorite number', p.number !== undefined && p.number !== ''], ['a trophy', p.shelf?.length]];
  }
  const joinedDays = () => { const at = account()?.joinedAt; return at ? Math.max(1, 1 - daysUntil(String(at).slice(0, 10))) : 0; };
  const storageUsed = () => Object.keys(localStorage).reduce((sum, key) => sum + key.length + localStorage.getItem(key).length, 0);

  const views = {
    profile() {
      const p = prefs(), parts = profileParts(), done = parts.filter(x => x[1]).length, missing = parts.find(x => !x[1]);
      const earned = badgeDefinitions.filter(([id]) => badgeProgress.earned.includes(id));
      const shelf = (p.shelf || []).map(id => earned.find(b => b[0] === id)).filter(Boolean);
      const used = storageUsed(), pct = Math.min(100, Math.round(used / 50000));
      const days = joinedDays();
      return card('nick', 'About you', `${row(`<label>Nickname<input maxlength="20" data-ms-text="nick" value="${esc(p.nick || '')}" placeholder="What should Numora call you?"></label>`)}
          ${row(`<label>Motto<input maxlength="60" data-ms-text="motto" value="${esc(p.motto || '')}" placeholder="I can do hard things"></label>`)}
          <div class="ap-colors" role="group" aria-label="Picture color">${COLORS.map(([n, bg]) => `<button type="button" data-ms="color" data-v="${n}" style="background:${bg}" aria-label="${n}" aria-pressed="${color()[0] === n}"></button>`).join('')}</div>
          ${row(select('subject', [['', 'Favorite subject'], ...SUBJECTS.map(s => [s, s])], p.subject, 'Favorite subject'))}`)
        + (window.numoraBirthdayCard?.(card) || '')
        + card('meter', 'Profile meter', `<div class="ms-bar"><i style="width:${(done / parts.length) * 100}%"></i></div><p>${done} of ${parts.length} done.${missing ? ` Next: add ${missing[0]}.` : ' Your profile is complete!'}</p><p>${days ? `You’ve been with Numora for <strong>${days} day${days === 1 ? '' : 's'}</strong>.` : 'Log in to count your days with Numora.'}</p><p>Best day ever: <strong>${p.best?.n ? `${p.best.n} questions` : 'not set yet'}</strong>${p.best?.day ? ` on ${esc(p.best.day)}` : ''}.</p>`)
        + card('number', 'Favorite number', `${row(`<input type="number" min="0" max="9999" data-ms-text="number" value="${esc(p.number ?? '')}" aria-label="Favorite number" placeholder="7">`)}<ul data-ms-out="number">${p.number !== undefined && p.number !== '' ? numberFacts(Number(p.number)).map(f => `<li>${f}</li>`).join('') : '<li>Type a number from 0 to 9999.</li>'}</ul>`)
        + card('shelf', 'Trophy shelf', `<div class="ms-shelf">${[0, 1, 2].map(i => `<span>${shelf[i] ? `<b>${shelf[i][1]}</b><small>${esc(shelf[i][2])}</small>` : '<b class="ms-empty">?</b><small>Empty</small>'}</span>`).join('')}</div>${earned.length ? row(`<select data-ms-change="shelf-add" aria-label="Add a badge"><option value="">Add a badge…</option>${earned.filter(b => !shelf.includes(b)).map(b => `<option value="${esc(b[0])}">${b[1]} ${esc(b[2])}</option>`).join('')}</select>${shelf.length ? btn('shelf-clear', 'Empty the shelf') : ''}`) : '<p>Earn a badge in a lesson, then show it here.</p>'}`)
        + card('card', 'Learner card', `<p>Make a picture with your nickname, level, streak and motto.</p>${row(btn('learner-card', 'Download my card'))}`)
        + card('safe', 'Your account', `${toggle('private', 'Hide my name on the screen')}<p data-ms-out="saved"></p>${row(btn('save-now', 'Save now'))}<p>Space used on this device: ${pct}%</p><div class="ms-bar"><i style="width:${pct}%"></i></div>${loggedIn() ? row(btn('leave-shared', game.leaving ? 'Yes, log out and forget me' : 'Leave a shared computer')) : ''}`);
    },
    focus() {
      const l = log(), days = lastDays(7), top = Math.max(1, ...days.map(([d]) => l.focus?.[d] || 0));
      const moods = ['😞', '😕', '😐', '🙂', '😄'], names = ['Bad', 'Not great', 'Okay', 'Good', 'Great'];
      const p = prefs();
      return card('timer', 'Focus timer', `<p class="ms-big" data-ms-out="timer">${clock(timer.left)}</p><p data-ms-out="timer-note">${timer.mode === 'focus' ? 'Time to focus' : 'Time for a break'}</p>${row(`${btn('timer', timer.on ? 'Pause' : 'Start')}${btn('timer-reset', 'Reset')}${select('timer-min', [[5, '5 min'], [10, '10 min'], [15, '15 min'], [25, '25 min'], [45, '45 min']], p.timerMin || 25, 'Focus minutes')}`)}<p>Break idea: <span data-ms-out="break">${esc(game.break || (game.break = breakIdea()))}</span></p>${row(btn('break-idea', 'Another idea'))}`)
        + card('week', 'Focus this week', `<div class="ms-chart" role="img" aria-label="${days.map(([d, n]) => `${n}: ${l.focus?.[d] || 0} minutes`).join(', ')}">${days.map(([d, n]) => `<span><b>${l.focus?.[d] || 0}</b><i style="height:${((l.focus?.[d] || 0) / top) * 80}px"></i><small>${n}</small></span>`).join('')}</div><p>Minutes finished with the focus timer.</p>`)
        + card('mood', 'How do you feel today?', `<div class="ms-row ms-moods">${moods.map((m, i) => `<button type="button" data-ms="mood" data-v="${i}" aria-label="${names[i]}" aria-pressed="${l.mood?.[today()] === i}">${m}</button>`).join('')}</div><p class="ms-moodweek">${days.map(([d, n]) => `<span>${l.mood?.[d] !== undefined ? moods[l.mood[d]] : '·'}<small>${n}</small></span>`).join('')}</p>`)
        + card('breathe', 'Breathing helper', `<div class="ms-breath${breath ? ' on' : ''}" data-ms-out="breath">${breath ? '' : 'Ready'}</div>${row(btn('breathe', breath ? 'Stop' : 'Start breathing'))}`)
        + card('watch', 'Stopwatch', `<p class="ms-big" data-ms-out="watch">00:00.0</p>${row(btn('watch', watch.on ? 'Stop' : 'Start') + btn('watch-reset', 'Reset'))}`)
        + card('kitchen', 'Kitchen timer', `<p class="ms-big" data-ms-out="kitchen">${clock(kitchen.left)}</p>${row([1, 3, 5, 10].map(n => btn('kitchen', `${n} min`, `data-v="${n}"`)).join('') + btn('kitchen', 'Stop', 'data-v="0"'))}`)
        + card('sounds', 'Calm sounds', `${row(['rain', 'waves', 'hum'].map(s => btn('sound', s[0].toUpperCase() + s.slice(1), `data-v="${s}" aria-pressed="${sound?.name === s}"`)).join('') + btn('sound', 'Off', 'data-v=""'))}${toggle('awake', 'Keep the screen on')}`)
        + card('remind', 'Reminders', `${toggle('eyes', 'Rest my eyes every 20 minutes')}${row(`<label>Study time<input type="time" data-ms-text="studyAt" value="${esc(p.studyAt || '')}"></label><label>Bedtime<input type="time" data-ms-text="bedAt" value="${esc(p.bedAt || '')}"></label>`)}<p>Reminders show while Numora is open.</p>`);
    },
    planner() {
      const l = log(), tasks = list('tasks').slice().sort((a, b) => a.done - b.done || b.star - a.star), work = list('homework').slice().sort((a, b) => a.due.localeCompare(b.due)), wins = list('wins'), big = l.bigDay, promise = l.promise;
      const due = d => { const n = daysUntil(d); return n < 0 ? `${-n} day${n === -1 ? '' : 's'} late` : n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `${n} days left`; };
      const finished = badgeProgress.finishedLessons?.length || 0;
      return card('tasks', 'To-do list', `${row(`<input maxlength="80" data-ms-enter="task-add" id="ms-task" placeholder="Read for 10 minutes" aria-label="New task">${btn('task-add', 'Add')}`)}<ul class="ms-list">${tasks.map(t => `<li class="${t.done ? 'done' : ''}"><label><input type="checkbox" data-ms-change="task-done" data-id="${t.id}" ${t.done ? 'checked' : ''}> ${esc(t.t)}</label><button type="button" data-ms="task-star" data-id="${t.id}" aria-pressed="${Boolean(t.star)}" aria-label="Important">${t.star ? '★' : '☆'}</button><button type="button" data-ms="task-del" data-id="${t.id}" aria-label="Delete task">×</button></li>`).join('') || '<li>Nothing to do yet.</li>'}</ul>${tasks.some(t => t.done) ? btn('task-clear', 'Clear finished') : ''}`)
        + card('homework', 'Homework', `${row(`<input maxlength="80" id="ms-hw" placeholder="Science poster" aria-label="Homework"><input type="date" id="ms-hw-due" value="${today()}" aria-label="Due date">${btn('hw-add', 'Add')}`)}<ul class="ms-list">${work.map(h => `<li><span>${esc(h.t)}</span><small class="${daysUntil(h.due) < 1 ? 'ms-soon' : ''}">${due(h.due)}</small><button type="button" data-ms="hw-del" data-id="${h.id}" aria-label="Done with ${esc(h.t)}">✓</button></li>`).join('') || '<li>No homework saved.</li>'}</ul>`)
        + card('bigday', 'Big day countdown', `${big ? `<p class="ms-big">${Math.max(0, daysUntil(big.date))}</p><p>${daysUntil(big.date) > 0 ? `day${daysUntil(big.date) === 1 ? '' : 's'} until ${esc(big.name)}` : daysUntil(big.date) === 0 ? `Today is the day: ${esc(big.name)}!` : `${esc(big.name)} has passed.`}</p>` : '<p>A test, a trip or a birthday.</p>'}${row(`<input maxlength="40" id="ms-big-name" placeholder="Math test" aria-label="Big day name" value="${esc(big?.name || '')}"><input type="date" id="ms-big-date" value="${esc(big?.date || '')}" aria-label="Big day date">${btn('big-save', 'Save')}`)}`)
        + card('journal', 'What I learned today', `<textarea maxlength="600" rows="4" data-ms-text="journal" aria-label="What I learned today">${esc(l.journal?.[today()] || '')}</textarea><p>${Object.keys(l.journal || {}).filter(d => d !== today()).sort().slice(-3).reverse().map(d => `<span class="ms-past"><b>${esc(d)}</b> ${esc(l.journal[d])}</span>`).join('') || 'Your last days will show here.'}</p>`)
        + card('wins', 'Win jar', `${row(`<input maxlength="80" data-ms-enter="win-add" id="ms-win" placeholder="I got 10 in a row" aria-label="New win">${btn('win-add', 'Drop it in')}`)}<p>${wins.length} win${wins.length === 1 ? '' : 's'} in the jar.</p><p data-ms-out="win" class="ms-quote">${esc(game.win || '')}</p>${wins.length ? btn('win-pull', 'Pull one out') : ''}`)
        + card('promise', 'Promise and reward', `${promise ? `<p>${Math.min(promise.n, finished - promise.from)} of ${promise.n} new lessons finished.</p><div class="ms-bar"><i style="width:${Math.min(100, Math.max(0, ((finished - promise.from) / promise.n) * 100))}%"></i></div><p>${finished - promise.from >= promise.n ? `You did it! Time for: <strong>${esc(promise.reward)}</strong>` : `Then: <strong>${esc(promise.reward)}</strong>`}</p>${btn('promise-clear', 'Start over')}` : `${row(`<label>Lessons to finish<input type="number" min="1" max="50" id="ms-pr-n" value="3"></label><label>My reward<input maxlength="60" id="ms-pr-r" placeholder="Movie night"></label>`)}${btn('promise-save', 'Promise')}`}`)
        + card('sticky', 'Sticky note', `${toggle('sticky', 'Show a sticky note on every page')}<p>Type right on the note. Drag it by the top.</p>`);
    },
    play() {
      if (!game.pick) startGames();
      const n = new Date(), start = new Date(n.getFullYear(), 0, 0), day = Math.round((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())) / 86400000);
      return card('chart', 'Times table chart', `<div class="ms-scroll"><table class="ms-times"><tbody>${Array.from({ length: 13 }, (_, r) => `<tr>${Array.from({ length: 13 }, (_, c) => (r && c ? `<td data-r="${r}" data-c="${c}">${r * c}</td>` : `<th>${r || c || '×'}</th>`)).join('')}</tr>`).join('')}</tbody></table></div><p data-ms-out="chart">Tap a number to see how it’s made.</p>`, true)
        + card('test', 'Times table test', `${row(select('test-table', Array.from({ length: 11 }, (_, i) => [i + 2, `${i + 2} times table`]), game.table, 'Times table') + btn('test-start', 'Start'))}<div data-ms-out="test">${testHtml()}</div>`)
        + card('daynum', 'Number of the day', `<p class="ms-big">${day}</p><p>Today is day ${day} of the year.</p><ul>${numberFacts(day).map(f => `<li>${f}</li>`).join('')}</ul>`)
        + card('fraction', 'Fraction picture', `${row(`<input type="number" min="0" max="48" value="3" id="ms-fr-n" data-ms-live="fraction" aria-label="Top number"> / <input type="number" min="1" max="12" value="4" id="ms-fr-d" data-ms-live="fraction" aria-label="Bottom number">`)}<div data-ms-out="fraction">${fractionHtml(3, 4)}</div>`)
        + card('guess', 'Guess the number', `<p data-ms-out="guess">${esc(game.guessNote)}</p>${row(`<input type="number" min="1" max="100" id="ms-guess" data-ms-enter="guess" aria-label="Your guess">${btn('guess', 'Guess')}${btn('guess-new', 'New game')}`)}`)
        + card('memory', 'Memory match', `<div class="ms-memory" data-ms-out="memory">${memoryHtml()}</div><p data-ms-out="memory-note">Match each question with its answer.</p>${btn('memory-new', 'New game')}`)
        + card('bigger', 'Which is bigger?', `<div data-ms-out="bigger">${biggerHtml()}</div>`)
        + card('next', 'What comes next?', `<p class="ms-seq" data-ms-out="next">${game.seq.show.join(', ')}, ?</p>${row(`<input type="number" id="ms-next" data-ms-enter="next" aria-label="Next number">${btn('next', 'Check')}${btn('next-new', 'New one')}`)}<p data-ms-out="next-note" role="status"></p>`)
        + card('target', 'Make the target', `<p data-ms-out="target">${targetText()}</p>${row(`<input id="ms-target" data-ms-enter="target" autocomplete="off" aria-label="Your sum" placeholder="(3 + 5) × 2">${btn('target', 'Check')}`)}${row(btn('target-show', 'Show one way') + btn('target-new', 'New one'))}<p data-ms-out="target-note" role="status"></p>`)
        + card('skip', 'Skip counter', `${row(`<label>Start<input type="number" value="0" id="ms-sk-a" data-ms-live="skip"></label><label>Count by<input type="number" value="7" id="ms-sk-b" data-ms-live="skip"></label>`)}<p data-ms-out="skip">${skipText(0, 7)}</p>`)
        + card('round', 'Rounding helper', `${row('<input type="number" step="any" value="3748.26" id="ms-round" data-ms-live="round" aria-label="Number to round">')}<ul data-ms-out="round">${roundHtml(3748.26)}</ul>`)
        + card('words', 'Numbers in words', `${row('<input type="number" value="1205" id="ms-words" data-ms-live="words" aria-label="Number">')}<p data-ms-out="words" class="ms-quote">${inWords(1205)}</p>`)
        + card('division', 'Long division steps', `${row(`<input type="number" min="0" value="847" id="ms-dv-a" data-ms-live="division" aria-label="Number to divide"> ÷ <input type="number" min="1" value="6" id="ms-dv-b" data-ms-live="division" aria-label="Divide by">`)}<ol data-ms-out="division">${divisionHtml(847, 6)}</ol>`)
        + card('score', 'Score keeper', `<div class="ms-score">${[0, 1].map(i => `<div><input maxlength="14" value="${esc(game.names[i])}" data-ms-name="${i}" aria-label="Player ${i + 1} name"><p class="ms-big">${game.score[i]}</p>${row(btn('score', '+1', `data-v="${i}" data-n="1"`) + btn('score', '−1', `data-v="${i}" data-n="-1"`))}</div>`).join('')}</div>${btn('score-reset', 'Back to zero')}`);
    },
    helpers() {
      const p = prefs(), pages = navPages();
      return card('sheet', 'Worksheet maker', `${row(select('sheet-op', [['+', 'Adding'], ['-', 'Taking away'], ['×', 'Times'], ['÷', 'Dividing'], ['mix', 'Mixed']], game.op || '+', 'Kind of question') + select('sheet-size', [['10', 'Up to 10'], ['20', 'Up to 20'], ['100', 'Up to 100']], game.size || '10', 'Number size') + select('sheet-count', [['12', '12 questions'], ['24', '24 questions'], ['40', '40 questions']], game.count || '24', 'How many'))}<p>The answers print on their own page.</p>${row(btn('sheet', 'Make and print'))}`)
        + card('pages', 'Your pages', `<p>Favorites show on My learning.</p>${row(`<select data-ms-change="fav-add" aria-label="Add a favorite page"><option value="">Add a favorite…</option>${pages.filter(([v]) => !(p.favs || []).includes(v)).map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select>`)}<div class="ms-row">${(p.favs || []).map(v => `<span class="ms-chip"><button type="button" data-ms="go" data-v="${esc(v)}">${esc(pageName(v))}</button><button type="button" data-ms="fav-del" data-v="${esc(v)}" aria-label="Remove ${esc(pageName(v))}">×</button></span>`).join('') || 'No favorites yet.'}</div><p>Opened lately</p><div class="ms-row">${(p.recent || []).map(v => btn('go', esc(pageName(v)), `data-v="${esc(v)}"`)).join('') || 'Pages you open will show here.'}</div>`)
        + card('see', 'Easier to see', `${toggle('ruler', 'Reading line that follows the pointer')}${toggle('pointer', 'Big pointer')}${row(select('tint', [['', 'No screen tint'], ['warm', 'Warm tint'], ['blue', 'Blue tint'], ['green', 'Green tint']], p.tint, 'Screen tint'))}${toggle('night', 'Dark from 7 at night to 7 in the morning')}`)
        + card('hear', 'Read and ask', `${toggle('readSel', 'Show a Read button when I select words')}${toggle('noAsk', 'Hide “Ask Numora AI” in lessons')}<p>In a lesson, “Ask Numora AI” opens the chat with the question already typed.</p>`)
        + card('finder', 'All 100 new features', `<input type="search" id="ms-find" data-ms-live="find" placeholder="Search features" aria-label="Search features"><div data-ms-out="find" class="ms-find">${findHtml('')}</div>`, true);
    }
  };

  function findHtml(term) {
    const t = term.trim().toLowerCase();
    return Object.entries(AREAS).map(([area, label]) => {
      const names = FEATURES.map((f, i) => [f[0], f[1], i + 1]).filter(f => f[0] === area && (!t || f[1].toLowerCase().includes(t)));
      return names.length ? `<div><h4>${label}</h4><ol>${names.map(f => `<li value="${f[2]}">${esc(f[1])}</li>`).join('')}</ol>${views[area] && area !== 'helpers' ? btn('tab', `Open ${label}`, `data-v="${area}"`) : ''}</div>` : '';
    }).join('') || '<p>No feature has that name.</p>';
  }

  const pageNavs = () => [...document.querySelectorAll('.sidebar nav:not([hidden]) .nav-item[data-view]')];
  const navPages = () => { const seen = new Map(); pageNavs().forEach(b => { if (!seen.has(b.dataset.view)) seen.set(b.dataset.view, [...b.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(' ').trim()); }); return [...seen]; };
  const pageName = view => navPages().find(([v]) => v === view)?.[1] || view;

  function render() {
    pageTitle.textContent = 'My space';
    const p = prefs(), c = color();
    content.innerHTML = `<div class="page-wrap ms"><header class="ms-head"><span class="ms-face" style="background:${c[1]};color:${c[2]}">${esc(shownName().slice(0, 2).toUpperCase())}</span><div><h1 data-ms-out="name">${esc(p.private ? 'My space' : `${shownName()}’s space`)}</h1><p data-ms-out="motto">${esc(p.motto || 'Your profile, plans, games and helpers.')}</p></div></header>
      <div class="ms-tabs" role="tablist">${['profile', 'focus', 'planner', 'play', 'helpers'].map(t => `<button type="button" role="tab" data-ms="tab" data-v="${t}" aria-selected="${t === tab}">${AREAS[t]}</button>`).join('')}</div><div class="ms-grid" role="tabpanel">${views[tab]()}</div></div>`;
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === 'my-space'));
    tick();
  }
  const isHere = () => Boolean(content.querySelector('.ms-tabs'));
  const out = (key, value, html) => { const el = document.querySelector(`[data-ms-out="${key}"]`); if (el) { if (html) el.innerHTML = value; else if (el.textContent !== value) el.textContent = value; } };
  // Redraws one card, so typing in other cards isn't lost.
  function redraw(id) {
    const old = document.getElementById(`ms-card-${id}`);
    if (!old) return;
    const box = document.createElement('div');
    box.innerHTML = views[tab]();
    const fresh = box.querySelector(`#ms-card-${id}`);
    if (fresh) old.replaceWith(fresh);
  }
  window.numoraOpenMySpace = (where = tab) => { tab = views[where] ? where : 'profile'; render(); };

  /* ---------- games and helpers ---------- */
  const breakIdea = () => { const all = ['Drink some water.', 'Stretch your arms up high.', 'Look out of a window.', 'Walk around the room twice.', 'Do 10 star jumps.', 'Tidy one thing on your desk.', 'Tell someone what you just learned.', 'Roll your shoulders 5 times.', 'Close your eyes for 20 seconds.', 'Pet your pet, or hug someone.']; let next; do next = all[rand(0, all.length - 1)]; while (next === game.break); return next; };
  function newSeq() {
    const kind = rand(1, 4), a = rand(1, 12), s = rand(2, 9), seq = [];
    for (let i = 0; i < 6; i++) seq.push(kind === 1 ? a + s * i : kind === 2 ? a * 2 ** i : kind === 3 ? a + (i * (i + 1)) / 2 : a + s * 6 - s * i);
    game.seq = { show: seq.slice(0, 5), next: seq[5], why: kind === 1 ? `Add ${s} each time.` : kind === 2 ? 'Double it each time.' : kind === 3 ? 'Add 1, then 2, then 3, and so on.' : `Take away ${s} each time.` };
  }
  function newBigger() {
    const make = () => { const a = rand(2, 12), b = rand(2, 12), k = rand(1, 3); return k === 1 ? [`${a} × ${b}`, a * b] : k === 2 ? [`${a * 5} + ${b * 3}`, a * 5 + b * 3] : [`${a * 12} − ${b}`, a * 12 - b]; };
    let x, y; do { x = make(); y = make(); } while (x[1] === y[1]);
    game.bigger = [x, y];
  }
  const biggerHtml = () => `<div class="ms-row">${game.bigger.map((x, i) => btn('bigger', x[0], `data-v="${i}"`)).join('')}</div><p role="status">${esc(game.biggerNote || 'Tap the bigger one.')}</p><p>In a row: <strong>${game.biggerRun || 0}</strong></p>`;
  function newMemory() {
    const pairs = new Map();
    while (pairs.size < 6) { const a = rand(2, 9), b = rand(2, 9); if (!pairs.has(a * b)) pairs.set(a * b, `${a} × ${b}`); }
    const cards = [...pairs].flatMap(([v, q]) => [{ v, t: q }, { v, t: String(v) }]);
    for (let i = cards.length - 1; i > 0; i--) { const j = rand(0, i); [cards[i], cards[j]] = [cards[j], cards[i]]; }
    game.cards = cards; game.open = []; game.moves = 0;
  }
  const memoryHtml = () => game.cards.map((c, i) => `<button type="button" data-ms="memory" data-v="${i}" ${c.done ? 'disabled class="done"' : ''} aria-label="${c.done || game.open.includes(i) ? c.t : `Card ${i + 1}`}">${c.done || game.open.includes(i) ? c.t : '?'}</button>`).join('');
  function newTarget() {
    // Built by combining the numbers, so there is always at least one answer.
    let made;
    do {
      const nums = Array.from({ length: 4 }, () => rand(1, 9));
      let value = nums[0], textNow = String(nums[0]);
      for (let i = 1; i < 4; i++) {
        const op = '+-×'[rand(0, 2)], n = nums[i];
        textNow = `${i > 1 ? `(${textNow})` : textNow} ${op} ${n}`;
        value = op === '+' ? value + n : op === '-' ? value - n : value * n;
      }
      made = { nums: nums.slice().sort(() => Math.random() - 0.5), value, way: textNow };
    } while (made.value < 10 || made.value > 60);
    game.target = made;
  }
  const targetText = () => `Use ${game.target.nums.join(', ')} once each to make ${game.target.value}.`;
  // Works out + - × ÷ and brackets by hand, so nothing typed is ever run as code.
  function workOut(source) {
    const tokens = source.replace(/[×x*]/gi, '*').replace(/[÷/]/g, '/').replace(/[−–]/g, '-').match(/\d+|[()+\-*/]|\S/g) || [];
    const used = tokens.filter(t => /^\d+$/.test(t)).map(Number);
    let i = 0;
    const atom = () => { const t = tokens[i++]; if (t === '(') { const v = sum(); if (tokens[i++] !== ')') throw 0; return v; } if (!/^\d+$/.test(t || '')) throw 0; return Number(t); };
    const product = () => { let v = atom(); while (tokens[i] === '*' || tokens[i] === '/') v = tokens[i++] === '*' ? v * atom() : v / atom(); return v; };
    const sum = () => { let v = product(); while (tokens[i] === '+' || tokens[i] === '-') v = tokens[i++] === '+' ? v + product() : v - product(); return v; };
    try { const value = sum(); return i === tokens.length && Number.isFinite(value) ? { value, used } : null; } catch { return null; }
  }
  function startGames() {
    game.pick = true; game.table = game.table || 7; game.names = game.names || ['Player 1', 'Player 2']; game.score = game.score || [0, 0];
    game.secret = rand(1, 100); game.tries = 0; game.guessNote = 'I’m thinking of a number from 1 to 100.';
    newSeq(); newBigger(); newMemory(); newTarget();
  }
  const testHtml = () => (!game.test ? '<p>10 questions. Pick a table and press Start.</p>' : game.test.n >= 10 ? `<p>You got <strong>${game.test.right} out of 10</strong>.${game.test.missed.length ? ` Practice: ${game.test.missed.join(', ')}.` : ' Perfect!'}</p>` : `<p>Question ${game.test.n + 1} of 10: <strong>${game.table} × ${game.test.order[game.test.n]}</strong></p><div class="ms-row"><input type="number" id="ms-test" data-ms-enter="test" aria-label="Answer">${btn('test', 'Check')}</div><p role="status">${esc(game.test.note || '')}</p>`);
  const fractionHtml = (n, d) => {
    if (!(d >= 1 && d <= 12 && n >= 0 && n <= 48) || !Number.isInteger(n) || !Number.isInteger(d)) return '<p>Use whole numbers: top 0 to 48, bottom 1 to 12.</p>';
    const bars = Math.max(1, Math.ceil(n / d));
    return `${Array.from({ length: bars }, (_, b) => `<div class="ms-fraction">${Array.from({ length: d }, (_, i) => `<i class="${b * d + i < n ? 'on' : ''}"></i>`).join('')}</div>`).join('')}<p>${n}/${d} = ${Math.round((n / d) * 1000) / 1000}${n >= d && n % d ? ` = ${Math.floor(n / d)} and ${n % d}/${d}` : ''}</p>`;
  };
  const skipText = (a, b) => (Number.isFinite(a) && Number.isFinite(b) ? Array.from({ length: 13 }, (_, i) => Math.round((a + b * i) * 1000) / 1000).join(', ') : 'Type two numbers.');
  const roundTo = (n, places) => { const [m, e = 0] = String(Math.abs(n)).split('e'); const up = Math.round(`${m}e${Number(e) + places}`); return Math.sign(n) * Number(`${up}e${-places}`) || 0; };
  const roundHtml = n => (Number.isFinite(n) ? [['tenth', 1], ['whole number', 0], ['10', -1], ['100', -2], ['1,000', -3]].map(([t, p]) => `<li>Nearest ${t}: <strong>${roundTo(n, p).toLocaleString(undefined, { maximumFractionDigits: 6 })}</strong></li>`).join('') : '<li>Type a number.</li>');
  function inWords(n) {
    if (localStorage.getItem('numoraLanguage') === 'es' && window.numoraSpanishNumber) return window.numoraSpanishNumber(n);
    if (!Number.isInteger(n) || Math.abs(n) >= 1e12) return 'Type a whole number smaller than a trillion.';
    if (n === 0) return 'zero';
    const ones = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), tens = '  twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
    const small = x => (x < 20 ? ones[x] : x < 100 ? tens[Math.floor(x / 10)] + (x % 10 ? `-${ones[x % 10]}` : '') : `${ones[Math.floor(x / 100)]} hundred${x % 100 ? ` ${small(x % 100)}` : ''}`);
    const parts = []; let left = Math.abs(n);
    [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand']].forEach(([size, name]) => { if (left >= size) { parts.push(`${small(Math.floor(left / size))} ${name}`); left %= size; } });
    if (left) parts.push(small(left));
    return (n < 0 ? 'minus ' : '') + parts.join(', ');
  }
  function divisionHtml(a, b) {
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 1 || a > 1e9) return '<li>Use whole numbers. You can’t divide by zero.</li>';
    let carry = 0, steps = [], started = false;
    for (const digit of String(a)) {
      const now = carry * 10 + Number(digit), times = Math.floor(now / b);
      if (times || started || String(a).length === 1) { steps.push(`<li>${b} goes into ${now} <strong>${times}</strong> time${times === 1 ? '' : 's'}. ${now} − ${times * b} = ${now - times * b}.</li>`); started = true; }
      carry = now - times * b;
    }
    if (!steps.length) steps.push(`<li>${b} is bigger than ${a}, so it goes in 0 times.</li>`);
    return `${steps.join('')}<li>Answer: <strong>${Math.floor(a / b)}${a % b ? ` remainder ${a % b}` : ''}</strong></li>`;
  }
  Object.assign(window, { numoraMySpaceMath: { workOut, inWords, divisionHtml, roundTo, numberFacts } });

  function worksheet() {
    const op = game.op || '+', max = Number(game.size || 10), count = Number(game.count || 24), rows = [];
    for (let i = 0; i < count; i++) {
      const kind = op === 'mix' ? '+-×÷'[rand(0, 3)] : op, limit = kind === '×' || kind === '÷' ? Math.min(max, 12) : max;
      let a = rand(1, limit), b = rand(1, limit);
      if (kind === '-' && b > a) [a, b] = [b, a];
      rows.push(kind === '+' ? [`${a} + ${b}`, a + b] : kind === '-' ? [`${a} − ${b}`, a - b] : kind === '×' ? [`${a} × ${b}`, a * b] : [`${a * b} ÷ ${b}`, a]);
    }
    const grid = answers => `<div class="g">${rows.map((r, i) => `<p><small>${i + 1}.</small> ${r[0]} = ${answers ? `<b>${r[1]}</b>` : '______'}</p>`).join('')}</div>`;
    document.querySelector('#ms-print')?.remove();
    const frame = document.createElement('iframe');
    frame.id = 'ms-print'; frame.title = 'Worksheet'; frame.style.cssText = 'position:fixed;width:0;height:0;border:0;visibility:hidden';
    frame.srcdoc = `<!doctype html><title>Numora worksheet</title><style>body{font:18px sans-serif;margin:32px}.g{display:grid;grid-template-columns:1fr 1fr;gap:4px 40px}h1{font-size:22px}.n{break-before:page}small{color:#666}</style><h1>Numora worksheet</h1><p>Name: ____________________ Date: ____________</p>${grid(false)}<h1 class="n">Answers</h1>${grid(true)}`;
    frame.onload = () => { frame.contentWindow.focus(); frame.contentWindow.print(); };
    document.body.appendChild(frame);
    game.sheet = rows;
  }

  function learnerCard() {
    const p = prefs(), c = color(), canvas = document.createElement('canvas');
    canvas.width = 900; canvas.height = 500;
    const x = canvas.getContext('2d'), line = (t, px, py, font, fill) => { x.font = font; x.fillStyle = fill; x.fillText(t, px, py, 820 - px + 40); };
    x.fillStyle = c[1]; x.fillRect(0, 0, 900, 500); x.fillStyle = '#fff'; x.fillRect(24, 24, 852, 452);
    x.fillStyle = c[1]; x.beginPath(); x.arc(130, 150, 66, 0, 7); x.fill();
    x.textAlign = 'center'; x.font = '700 48px sans-serif'; x.fillStyle = c[2]; x.fillText(shownName().slice(0, 2).toUpperCase(), 130, 167); x.textAlign = 'left';
    line(shownName(), 230, 140, '700 50px sans-serif', '#192433');
    line(`${selectedGrade} · Level ${numoraXpText(Math.floor(getLifetimeXp() / 100) + 1)}`, 230, 185, '26px sans-serif', '#566274');
    line(`${completed} questions solved · ${streak} day streak`, 60, 290, '700 30px sans-serif', '#192433');
    if (p.subject) line(`Favorite subject: ${p.subject}`, 60, 340, '26px sans-serif', '#566274');
    if (p.motto) line(`“${p.motto}”`, 60, 400, 'italic 28px serif', c[2]);
    line('✦ numora', 60, 448, '700 22px sans-serif', '#6658e8');
    canvas.toBlob(blob => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'numora-learner-card.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); game.cardSize = blob.size; }, 'image/png');
  }

  /* ---------- sounds ---------- */
  function beep() {
    if (localStorage.getItem('numoraMuteAll') === 'true') return;
    try {
      const ctx = new AudioContext(), now = ctx.currentTime;
      [660, 880, 660].forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.12, now + i * 0.25); g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.25 + 0.22); o.connect(g).connect(ctx.destination); o.start(now + i * 0.25); o.stop(now + i * 0.25 + 0.24); });
      setTimeout(() => ctx.close(), 1500);
    } catch {}
  }
  function playSound(name) {
    sound?.ctx.close(); sound = null;
    if (!name) return;
    try {
      const ctx = new AudioContext(), gain = ctx.createGain();
      gain.gain.value = 0.06; gain.connect(ctx.destination);
      if (name === 'hum') [110, 165, 220].forEach(f => { const o = ctx.createOscillator(); o.frequency.value = f; o.connect(gain); o.start(); });
      else {
        const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        const noise = ctx.createBufferSource(), filter = ctx.createBiquadFilter();
        noise.buffer = buffer; noise.loop = true; filter.type = 'lowpass'; filter.frequency.value = name === 'rain' ? 2400 : 500;
        noise.connect(filter).connect(gain); noise.start();
        if (name === 'waves') { gain.gain.value = 0.12; const wave = ctx.createOscillator(), depth = ctx.createGain(); wave.frequency.value = 0.12; depth.gain.value = 0.09; wave.connect(depth).connect(gain.gain); wave.start(); }
      }
      sound = { name, ctx };
    } catch { say('Sound isn’t available in this browser.'); }
  }
  async function keepAwake(on) {
    try {
      if (on && !wake && document.visibilityState === 'visible') { if (!navigator.wakeLock) return say('This browser can’t keep the screen on.'); wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); }
      else if (!on && wake) await wake.release();
    } catch { wake = null; }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && prefs().awake) keepAwake(true); });

  /* ---------- things shown all over the app ---------- */
  let applied = '';
  function applyPrefs() {
    const p = prefs(), raw = JSON.stringify(p);
    const [name, bg, ink] = p.color ? color() : ['', '', ''];
    document.querySelectorAll('.avatar,.mini-avatar').forEach(a => { if (a.dataset.msColor !== name) { a.dataset.msColor = name; a.style.background = bg; a.style.color = ink; } });
    if (raw === applied) return;
    applied = raw;
    Object.assign(document.body.dataset, { msPrivate: Boolean(p.private), msPointer: Boolean(p.pointer) });
    let tint = document.querySelector('.ms-tint');
    if (p.tint && !tint) { tint = document.createElement('div'); tint.className = 'ms-tint'; document.body.appendChild(tint); }
    if (tint) { tint.hidden = !p.tint; tint.dataset.tint = p.tint || ''; }
    let ruler = document.querySelector('.ms-ruler');
    if (p.ruler && !ruler) { ruler = document.createElement('div'); ruler.className = 'ms-ruler'; document.body.appendChild(ruler); }
    if (ruler) ruler.hidden = !p.ruler;
    sticky(p);
  }
  document.addEventListener('pointermove', event => { const r = document.querySelector('.ms-ruler:not([hidden])'); if (r) r.style.top = `${event.clientY + 14}px`; }, { passive: true });

  function sticky(p) {
    let note = document.querySelector('.ms-sticky');
    if (!p.sticky) { note?.remove(); return; }
    if (!note) {
      note = document.createElement('aside');
      note.className = 'ms-sticky';
      note.innerHTML = '<div><span>Sticky note</span><button type="button" aria-label="Close sticky note">×</button></div><textarea maxlength="300" aria-label="Sticky note"></textarea>';
      document.body.appendChild(note);
      const place = (x, y) => { note.style.left = `${Math.min(Math.max(4, x), innerWidth - note.offsetWidth - 4)}px`; note.style.top = `${Math.min(Math.max(4, y), innerHeight - 60)}px`; note.style.right = note.style.bottom = 'auto'; };
      const spot = prefs().stickyAt; if (spot) place(spot[0], spot[1]);
      note.querySelector('button').onclick = () => { setPref({ sticky: false }); if (isHere()) redraw('sticky'); };
      note.querySelector('textarea').value = log().sticky || '';
      note.querySelector('textarea').oninput = event => setLog({ sticky: event.target.value });
      const bar = note.firstElementChild;
      bar.onpointerdown = event => {
        if (event.target.tagName === 'BUTTON') return;
        const box = note.getBoundingClientRect(), dx = event.clientX - box.left, dy = event.clientY - box.top;
        bar.setPointerCapture(event.pointerId);
        bar.onpointermove = move => place(move.clientX - dx, move.clientY - dy);
        bar.onpointerup = () => { bar.onpointermove = bar.onpointerup = null; const b = note.getBoundingClientRect(); save('numoraMySpace', { stickyAt: [Math.round(b.left), Math.round(b.top)] }); applied = JSON.stringify(prefs()); };
      };
    }
  }

  let reader = null;
  document.addEventListener('selectionchange', () => {
    const words = String(getSelection() || '').trim();
    if (!prefs().readSel || !words || !window.speechSynthesis || document.activeElement?.matches('input,textarea')) { reader?.remove(); reader = null; return; }
    const box = getSelection().getRangeAt(0).getBoundingClientRect();
    if (!reader) {
      reader = document.createElement('button'); reader.type = 'button'; reader.className = 'ms-reader'; reader.textContent = '🔊 Read';
      reader.onpointerdown = event => { event.preventDefault(); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(getSelection()).slice(0, 1200)); u.rate = Number(localStorage.getItem('numoraSpeechRate')) || 1; speechSynthesis.speak(u); };
      document.body.appendChild(reader);
    }
    reader.style.top = `${Math.max(4, box.top - 40)}px`; reader.style.left = `${Math.min(innerWidth - 90, Math.max(4, box.left))}px`;
  });

  // Nickname and "hide my name" change what the app calls the learner.
  const plainName = window.firstName;
  window.firstName = () => { const p = prefs(); return p.private ? 'Learner' : cleanName(p.nick) || plainName(); };
  const plainSave = window.saveCurrentAccountProgress;
  window.saveCurrentAccountProgress = function () { plainSave(); if (loggedIn()) lastSaved = Date.now(); };

  let recap = '';
  function visit() {
    if (!loggedIn()) return;
    const p = prefs();
    if (p.seen === today()) return;
    const gap = p.seen ? -daysUntil(p.seen) : 0;
    if (gap >= 2) recap = `Welcome back! It’s been ${gap} days. ${completed ? `You’ve solved ${completed} questions so far.` : 'Ready for a new question?'}`;
    save('numoraMySpace', { seen: today() });
  }

  function homeExtras() {
    const grid = content.querySelector('.dashboard-grid');
    if (!grid || !loggedIn() || content.querySelector('.ms-home')) return;
    visit();
    const p = prefs(), fresh = joinedDays() <= 3, steps = [['Set up your profile', p.setupDone || profileParts().some(x => x[1])], ['Answer your first question', completed > 0], [`Reach today’s goal of ${dailyQuestionGoal()}`, todayCompleted >= dailyQuestionGoal()], ['Look around My space', p.visited]];
    const options = (items, first, value) => `<option value="">${first}</option>${items.map(x => `<option ${x === value ? 'selected' : ''}>${esc(x)}</option>`).join('')}`;
    const parts = [];
    if (recap) parts.push(`<section class="card"><p><strong>${esc(recap)}</strong></p></section>`);
    if (fresh && !p.setupDone) parts.push(`<section class="card ms-setup"><h3>Set up Numora for you</h3><div class="ap-colors" role="group" aria-label="Picture color">${COLORS.map(([n, bg]) => `<button type="button" data-ms="setup-color" data-v="${n}" style="background:${bg}" aria-label="${n}" aria-pressed="false"></button>`).join('')}</div><div class="ms-row"><select id="ms-set-grade" aria-label="Your grade">${options(GRADES, 'Your grade', '')}</select><select id="ms-set-goal" aria-label="Daily goal"><option value="">Daily goal</option>${[3, 5, 10, 15, 20].map(n => `<option value="${n}">${n} questions a day</option>`).join('')}</select><select id="ms-set-subject" aria-label="Favorite subject">${options(SUBJECTS, 'Favorite subject', '')}</select>${btn('setup-save', 'Save')}${btn('setup-skip', 'Not now')}</div></section>`);
    if (fresh && !p.checkDone) parts.push(`<section class="card"><h3>Your first steps</h3><ul class="ms-list">${steps.map(([t, ok]) => `<li class="${ok ? 'done' : ''}">${ok ? '✓' : '○'} ${esc(t)}</li>`).join('')}</ul>${steps.every(s => s[1]) ? btn('check-done', 'Finish') : ''}</section>`);
    const quick = [...new Set([...(p.favs || []), ...(p.recent || [])])].slice(0, 7);
    if (quick.length) parts.push(`<section class="card"><h3>Jump back in</h3><div class="ms-row">${quick.map(v => btn('go', `${(p.favs || []).includes(v) ? '★ ' : ''}${esc(pageName(v))}`, `data-v="${esc(v)}"`)).join('')}</div></section>`);
    if (parts.length) grid.insertAdjacentHTML('afterend', `<div class="ms-home">${parts.join('')}</div>`);
  }
  function askButton() {
    const box = content.querySelector('.practice-shell .question-card');
    if (!box || box.querySelector('.ms-ask') || content.querySelector('[data-challenge-time]') || prefs().noAsk) return;
    box.insertAdjacentHTML('beforeend', '<button type="button" class="text-link ms-ask" data-ms="ask">✦ Ask Numora AI about this</button>');
  }
  new MutationObserver(() => { homeExtras(); askButton(); applyPrefs(); }).observe(content, { childList: true, subtree: true });

  /* ---------- once a second ---------- */
  const fired = {};
  function tick() {
    const p = prefs(), now = new Date();
    applyPrefs();
    if (timer.on) {
      const before = timer.left;
      timer.left = Math.max(0, Math.round((timer.end - Date.now()) / 1000));
      if (timer.mode === 'focus') {
        const gained = Math.floor((timer.total - timer.left) / 60) - Math.floor((timer.total - before) / 60);
        if (gained > 0) { const focus = { ...(log().focus || {}) }; focus[today()] = (focus[today()] || 0) + gained; setLog({ focus: Object.fromEntries(Object.entries(focus).sort().slice(-30)) }); redraw('week'); }
      }
      if (!timer.left) {
        timer.on = false; beep();
        if (timer.mode === 'focus') { game.break = breakIdea(); say(`Focus time done! ${game.break}`); timer.mode = 'break'; timer.total = timer.left = 5 * 60; } else { say('Break is over. Ready to focus?'); timer.mode = 'focus'; timer.total = timer.left = (p.timerMin || 25) * 60; }
        redraw('timer');
      }
      out('timer', clock(timer.left));
    }
    if (kitchen.end) { kitchen.left = Math.max(0, Math.round((kitchen.end - Date.now()) / 1000)); out('kitchen', clock(kitchen.left)); if (!kitchen.left) { kitchen.end = 0; beep(); say('Ding! Your timer is done.'); } }
    if (document.visibilityState === 'visible') visibleSeconds++;
    if (p.eyes && visibleSeconds >= 1200) { visibleSeconds = 0; say('Rest your eyes. Look at something far away for 20 seconds.'); }
    if (!p.eyes) visibleSeconds = 0;
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    [['studyAt', 'It’s your study time. One question to start?'], ['bedAt', 'It’s almost bedtime. Your work is saved, so you can stop here.']].forEach(([key, message]) => { if (p[key] === time && fired[key] !== today() + time) { fired[key] = today() + time; beep(); say(message); } });
    if (p.night) { const period = now.getHours() >= 19 || now.getHours() < 7 ? 'dark' : 'light'; if (p.period !== period) { setPref({ period }); applyTheme(period); } }
    if (loggedIn() && todayCompleted > (p.best?.n || 0)) { const old = p.best; setPref({ best: { n: todayCompleted, day: today() } }); if (old?.n >= 5 && old.day !== today()) say(`New best day: ${todayCompleted} questions!`); }
    out('saved', loggedIn() ? (lastSaved ? `Last saved ${Math.round((Date.now() - lastSaved) / 1000) < 60 ? 'just now' : `${Math.round((Date.now() - lastSaved) / 60000)} min ago`}.` : 'Your work saves by itself.') : 'You’re a guest, so your work isn’t saved.');
  }
  setInterval(tick, 1000);
  setInterval(() => { if (watch.on) { const t = watch.kept + Date.now() - watch.start; out('watch', `${clock(Math.floor(t / 1000))}.${Math.floor((t % 1000) / 100)}`); } }, 100);

  /* ---------- clicks ---------- */
  const val = id => document.getElementById(id)?.value.trim() ?? '';
  const num = id => (val(id) === '' ? NaN : Number(val(id)));
  const change = (key, id, edit) => setLog({ [key]: list(key).map(x => (x.id === id ? { ...x, ...edit(x) } : x)) });
  const drop = (key, id) => setLog({ [key]: list(key).filter(x => x.id !== id) });
  const acts = {
    tab(b) { game.leaving = false; tab = b.dataset.v; render(); scrollTo({ top: 0 }); },
    color(b) { setPref({ color: b.dataset.v }); render(); },
    'shelf-clear'() { setPref({ shelf: [] }); redraw('shelf'); redraw('meter'); },
    'learner-card': learnerCard,
    'save-now'() { if (!loggedIn()) return say('Log in first, so there is somewhere to save.'); window.saveCurrentAccountProgress(); say('Saved.'); tick(); },
    'leave-shared'() { if (!game.leaving) { game.leaving = true; redraw('safe'); return; } game.leaving = false; window.numoraForgetEmails?.(); document.querySelector('.logout-btn')?.click(); },
    timer() { timer.on = !timer.on; if (timer.on) timer.end = Date.now() + timer.left * 1000; redraw('timer'); },
    'timer-reset'() { Object.assign(timer, { on: false, mode: 'focus' }); timer.total = timer.left = (prefs().timerMin || 25) * 60; redraw('timer'); },
    'break-idea'() { game.break = breakIdea(); out('break', game.break); },
    mood(b) { setLog({ mood: Object.fromEntries(Object.entries({ ...(log().mood || {}), [today()]: Number(b.dataset.v) }).sort().slice(-30)) }); redraw('mood'); },
    breathe() {
      if (breath) { clearInterval(breath.id); breath = null; redraw('breathe'); return; }
      const steps = ['Breathe in', 'Hold', 'Breathe out', 'Hold']; let n = 0;
      const draw = () => { const el = document.querySelector('[data-ms-out="breath"]'); if (!el) { clearInterval(breath?.id); breath = null; return; } el.textContent = steps[n % 4]; el.dataset.step = n % 4; n++; };
      breath = { id: 0 }; redraw('breathe'); draw(); breath.id = setInterval(draw, 4000);
    },
    watch() { if (watch.on) watch.kept += Date.now() - watch.start; else watch.start = Date.now(); watch.on = !watch.on; const text = document.querySelector('[data-ms-out="watch"]').textContent; redraw('watch'); out('watch', text); },
    'watch-reset'() { Object.assign(watch, { on: false, kept: 0 }); redraw('watch'); },
    kitchen(b) { const m = Number(b.dataset.v); kitchen.left = m * 60; kitchen.end = m ? Date.now() + m * 60000 : 0; out('kitchen', clock(kitchen.left)); },
    sound(b) { playSound(b.dataset.v); redraw('sounds'); },
    'task-add'() { const t = val('ms-task'); if (!t) return; setLog({ tasks: [...list('tasks'), { id: uid(), t, star: false, done: false }].slice(-60) }); redraw('tasks'); document.getElementById('ms-task').focus(); },
    'task-star'(b) { change('tasks', b.dataset.id, x => ({ star: !x.star })); redraw('tasks'); },
    'task-del'(b) { drop('tasks', b.dataset.id); redraw('tasks'); },
    'task-clear'() { setLog({ tasks: list('tasks').filter(t => !t.done) }); redraw('tasks'); },
    'hw-add'() { const t = val('ms-hw'), due = val('ms-hw-due'); if (!t || !due) return say('Add a name and a date.'); setLog({ homework: [...list('homework'), { id: uid(), t, due }].slice(-40) }); redraw('homework'); },
    'hw-del'(b) { drop('homework', b.dataset.id); redraw('homework'); say('Homework done!'); },
    'big-save'() { const name = val('ms-big-name'), date = val('ms-big-date'); if (!name || !date) return say('Add a name and a date.'); setLog({ bigDay: { name, date } }); redraw('bigday'); },
    'win-add'() { const t = val('ms-win'); if (!t) return; setLog({ wins: [...list('wins'), t].slice(-100) }); redraw('wins'); },
    'win-pull'() { const w = list('wins'); game.win = w[rand(0, w.length - 1)] || ''; out('win', game.win); },
    'promise-save'() { const n = Math.floor(num('ms-pr-n')), reward = val('ms-pr-r'); if (!(n >= 1 && n <= 50) || !reward) return say('Pick 1 to 50 lessons and write a reward.'); setLog({ promise: { n, reward, from: badgeProgress.finishedLessons?.length || 0 } }); redraw('promise'); },
    'promise-clear'() { setLog({ promise: null }); redraw('promise'); },
    'test-start'() { const order = Array.from({ length: 12 }, (_, i) => i + 1).sort(() => Math.random() - 0.5).slice(0, 10); game.test = { n: 0, right: 0, missed: [], order }; out('test', testHtml(), true); document.getElementById('ms-test')?.focus(); },
    test() { const t = game.test, a = num('ms-test'); if (Number.isNaN(a)) return; const right = game.table * t.order[t.n]; if (a === right) { t.right++; t.note = 'Yes!'; } else { t.missed.push(`${game.table} × ${t.order[t.n]} = ${right}`); t.note = `Not quite. It was ${right}.`; } t.n++; out('test', testHtml(), true); document.getElementById('ms-test')?.focus(); },
    guess() { const g = num('ms-guess'); if (!(g >= 1 && g <= 100) || !Number.isInteger(g)) return out('guess', 'Guess a whole number from 1 to 100.'); game.tries++; game.guessNote = g === game.secret ? `Yes, ${g}! You got it in ${game.tries} ${game.tries === 1 ? 'try' : 'tries'}.` : `${g} is too ${g < game.secret ? 'small' : 'big'}. Try again.`; out('guess', game.guessNote); const i = document.getElementById('ms-guess'); i.value = ''; i.focus(); },
    'guess-new'() { game.secret = rand(1, 100); game.tries = 0; game.guessNote = 'New number, from 1 to 100.'; out('guess', game.guessNote); },
    memory(b) {
      const i = Number(b.dataset.v); if (game.open.length === 2 || game.open.includes(i)) return;
      game.open.push(i);
      if (game.open.length === 2) {
        game.moves++; const [x, y] = game.open;
        if (game.cards[x].v === game.cards[y].v) { game.cards[x].done = game.cards[y].done = true; game.open = []; } else { const cards = game.cards; setTimeout(() => { if (cards === game.cards) { game.open = []; out('memory', memoryHtml(), true); } }, 900); }
        out('memory-note', game.cards.every(c => c.done) ? `All matched in ${game.moves} turns!` : `Turns: ${game.moves}`);
      }
      out('memory', memoryHtml(), true);
    },
    'memory-new'() { newMemory(); redraw('memory'); },
    bigger(b) { const i = Number(b.dataset.v), [x, y] = game.bigger, ok = game.bigger[i][1] > game.bigger[1 - i][1]; game.biggerRun = ok ? (game.biggerRun || 0) + 1 : 0; game.biggerNote = `${ok ? 'Right!' : 'Not this time.'} ${x[0]} = ${x[1]} and ${y[0]} = ${y[1]}.`; newBigger(); out('bigger', biggerHtml(), true); },
    next() { const a = num('ms-next'); if (Number.isNaN(a)) return; out('next-note', a === game.seq.next ? `Yes! ${game.seq.why}` : 'Not yet. Look at how each number changes.'); },
    'next-new'() { newSeq(); redraw('next'); },
    target() { const r = workOut(val('ms-target')); if (!r) return out('target-note', 'Use numbers, + − × ÷ and brackets.'); const same = [...r.used].sort().join() === [...game.target.nums].sort().join(); out('target-note', !same ? `Use ${game.target.nums.join(', ')} once each.` : Math.abs(r.value - game.target.value) < 1e-9 ? 'You did it!' : `That makes ${Math.round(r.value * 100) / 100}, not ${game.target.value}.`); },
    'target-show'() { out('target-note', `One way: ${game.target.way.replace(/-/g, '−')} = ${game.target.value}`); },
    'target-new'() { newTarget(); redraw('target'); },
    score(b) { game.score[b.dataset.v] += Number(b.dataset.n); redraw('score'); },
    'score-reset'() { game.score = [0, 0]; redraw('score'); },
    sheet: worksheet,
    go(b) { const target = pageNavs().find(n => n.dataset.view === b.dataset.v); if (target) target.click(); else say('That page isn’t in this subject.'); },
    'fav-del'(b) { setPref({ favs: (prefs().favs || []).filter(v => v !== b.dataset.v) }); redraw('pages'); },
    ask() { const q = content.querySelector('.question-card h1')?.textContent.trim() || ''; window.open(`ai.html#ask=${encodeURIComponent(`Help me understand this question. Don't just give me the answer: ${q}`)}`, '_blank'); },
    'setup-color'(b) { game.setupColor = b.dataset.v; content.querySelectorAll('[data-ms="setup-color"]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); },
    'setup-save'() { window.numoraApplySetup({ color: game.setupColor || '', grade: val('ms-set-grade'), goal: val('ms-set-goal'), subject: val('ms-set-subject') }); say('Numora is set up for you.'); },
    'setup-skip'() { setPref({ setupDone: true }); content.querySelector('.ms-setup')?.remove(); },
    'check-done'(b) { setPref({ checkDone: true }); b.closest('.card').remove(); }
  };

  document.addEventListener('click', event => {
    const t = event.target instanceof Element ? event.target : null;
    if (!t) return;
    const nav = t.closest('[data-view]');
    if (nav?.dataset.view === 'my-space') { event.preventDefault(); event.stopImmediatePropagation(); if (loggedIn() && !prefs().visited) setPref({ visited: true }); render(); scrollTo({ top: 0 }); return; }
    if (nav?.matches('.nav-item') && nav.dataset.view !== 'home') { const v = nav.dataset.view; save('numoraMySpace', { recent: [v, ...(prefs().recent || []).filter(x => x !== v)].slice(0, 5) }); }
    const b = t.closest('[data-ms]');
    if (b && acts[b.dataset.ms]) { event.preventDefault(); acts[b.dataset.ms](b); return; }
    const cell = t.closest('.ms-times td');
    if (cell) { const { r, c } = cell.dataset; content.querySelectorAll('.ms-times td').forEach(x => x.classList.toggle('on', (x.dataset.r === r && +x.dataset.c <= +c) || (x.dataset.c === c && +x.dataset.r <= +r))); out('chart', `${r} × ${c} = ${r * c}. It’s also ${c} × ${r}.`); }
  }, true);
  content.addEventListener('keydown', event => { const id = event.target.dataset?.msEnter; if (id && event.key === 'Enter') { event.preventDefault(); acts[id](); } });
  content.addEventListener('input', event => {
    const t = event.target, d = t.dataset || {};
    if (d.msText) {
      const key = d.msText, v = t.value;
      if (key === 'journal') { const j = { ...(log().journal || {}) }; if (v.trim()) j[today()] = v; else delete j[today()]; setLog({ journal: Object.fromEntries(Object.entries(j).sort().slice(-30)) }); return; }
      if (key === 'number') { const n = Number(v), ok = v !== '' && Number.isInteger(n) && n >= 0 && n <= 9999; out('number', ok ? numberFacts(n).map(f => `<li>${f}</li>`).join('') : '<li>Type a number from 0 to 9999.</li>', true); if (ok || v === '') setPref({ number: v }); }
      else setPref({ [key]: key === 'nick' ? cleanName(v) : v.trim() });
      if (key === 'nick') window.syncProfile?.();
      if (key === 'nick' && !prefs().private) { out('name', `${shownName()}’s space`); content.querySelector('.ms-face').textContent = shownName().slice(0, 2).toUpperCase(); }
      if (key === 'motto') out('motto', v.trim() || 'Your profile, plans, games and helpers.');
      redraw('meter');
    } else if (d.msLive) {
      if (d.msLive === 'fraction') out('fraction', fractionHtml(num('ms-fr-n'), num('ms-fr-d')), true);
      if (d.msLive === 'skip') out('skip', skipText(num('ms-sk-a'), num('ms-sk-b')));
      if (d.msLive === 'round') out('round', roundHtml(num('ms-round')), true);
      if (d.msLive === 'words') out('words', inWords(num('ms-words')));
      if (d.msLive === 'division') out('division', divisionHtml(num('ms-dv-a'), num('ms-dv-b')), true);
      if (d.msLive === 'find') out('find', findHtml(t.value), true);
    } else if (d.msName) game.names[d.msName] = t.value;
  });
  content.addEventListener('change', event => {
    const t = event.target, id = t.dataset?.msChange;
    if (!id) return;
    if (t.type === 'checkbox' && id !== 'task-done') {
      setPref({ [id]: t.checked, ...(id === 'night' ? { period: '' } : {}) });
      if (id === 'awake') keepAwake(t.checked);
      if (id === 'private') { window.syncProfile?.(); out('name', t.checked ? 'My space' : `${shownName()}’s space`); }
    } else if (id === 'task-done') { change('tasks', t.dataset.id, () => ({ done: t.checked })); redraw('tasks'); }
    else if (id === 'subject') { setPref({ subject: t.value }); redraw('meter'); }
    else if (id === 'timer-min') { setPref({ timerMin: Number(t.value) }); acts['timer-reset'](); }
    else if (id === 'tint') setPref({ tint: t.value });
    else if (id === 'test-table') { game.table = Number(t.value); game.test = null; out('test', testHtml(), true); }
    else if (id.startsWith('sheet-')) game[id.slice(6)] = t.value;
    else if (id === 'shelf-add' && t.value) { setPref({ shelf: [...(prefs().shelf || []), t.value].slice(-3) }); redraw('shelf'); redraw('meter'); }
    else if (id === 'fav-add' && t.value) { setPref({ favs: [...(prefs().favs || []), t.value].slice(-6) }); redraw('pages'); }
  });

  applyPrefs(); homeExtras(); askButton();
  if (prefs().awake) keepAwake(true);
})();
