// The Game room (tic-tac-toe, Make 24, Pair pop) and the daily quests card.
// Saved in numoraGameRoom: { day, wins: games won that day, chest: day the last chest was opened,
//                            star: day the game of the day was last won, stars: how many in all,
//                            starRun: days in a row, starBest: longest run, chests: how many in all, best: { 'pairs-10': seconds },
//                            hard: 'easy', 'medium' or 'hard' for every game, tough: { 'Make 24': wins on Hard }, bosses: { winter: times beaten } }
(() => {
  const root = document.querySelector('#app-content');
  const title = document.querySelector('#page-title');
  if (!root || !title) return;

  const KEY = 'numoraGameRoom';
  const WIN_XP = 5, PAID_WINS = 10, DAY_XP = 20, WEEK_XP = 50, CHEST_XP = 30;
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = rand(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const localDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const readJson = key => { try { const v = JSON.parse(localStorage.getItem(key) || '{}'); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };

  function saved() {
    const v = readJson(KEY), today = v.day === localDay();
    return { day: localDay(), wins: today ? Math.max(0, Number(v.wins) || 0) : 0, chest: String(v.chest || ''), chests: Math.max(0, Number(v.chests) || 0), star: String(v.star || ''), stars: Math.max(v.star ? 1 : 0, Number(v.stars) || 0), starRun: Math.max(v.star ? 1 : 0, Number(v.starRun) || 0), starBest: Math.max(v.star ? 1 : 0, Number(v.starBest) || 0), hard: ['easy', 'medium', 'hard'].includes(v.hard) ? v.hard : 'medium', bosses: v.bosses && typeof v.bosses === 'object' ? v.bosses : {}, tough: v.tough && typeof v.tough === 'object' ? v.tough : {}, best: v.best && typeof v.best === 'object' ? v.best : {}, total: v.total && typeof v.total === 'object' ? v.total : {}, run: Math.max(v.chest ? 1 : 0, Number(v.run) || 0) };
  }
  function store(change) {
    localStorage.setItem(KEY, JSON.stringify({ ...saved(), ...change }));
    window.saveCurrentAccountProgress?.();
  }
  function addXp(amount, reason) { if (typeof setXpBalance === 'function') setXpBalance(getXpBalance() + amount, reason); }

  // 0 = Pre-K to Grade 1, 1 = Grades 2 and 3, 2 = Grades 4 and 5, 3 = Grade 6 and up
  function gradeLevel() {
    const grade = localStorage.getItem('numoraGrade') || 'Pre-K', n = Number(grade.match(/\d+/)?.[0] || (grade === 'College' ? 13 : 0));
    return n <= 1 ? 0 : n <= 3 ? 1 : n <= 5 ? 2 : 3;
  }
  // Easy, Medium or Hard, picked above every game. Medium is the usual level for the grade.
  const HARD = { easy: ['🙂', 'Easy', -1], medium: ['😎', 'Medium', 0], hard: ['🔥', 'Hard', 1] };
  const hard = () => HARD[saved().hard][2];
  // -1 (easy for the youngest) to 4 (hard for Grade 6 and up)
  const level = () => gradeLevel() + hard();
  const byHard = (easy, medium, tough) => [easy, medium, tough][hard() + 1];

  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return localDay(d); };
  // Days in a row with an opened chest. Missing a day starts it again.
  const chestRun = () => { const s = saved(); return s.chest === s.day || s.chest === yesterday() ? s.run : 0; };
  // Season bosses you have beaten. The others stay in the dark.
  function bossShelf() {
    const beaten = saved().bosses;
    return `<div class="gr-shelf" role="group" aria-label="Season bosses">${Object.entries(window.numoraGameRoom?.seasonBosses || {}).map(([id, [face, name]]) => {
      const times = Number(beaten[id]) || 0;
      return `<div class="${times ? '' : 'dark'}"><span aria-hidden="true">${face}</span><strong>${times ? name : '???'}</strong><small>${times ? `Beaten ${times === 1 ? 'once' : `${times} times`}` : `Beat the ${id} boss`}</small></div>`;
    }).join('')}</div>`;
  }
  function trophies() {
    const s = saved(), counts = Object.values(s.total).map(n => Number(n) || 0), all = counts.reduce((a, b) => a + b, 0), kinds = counts.filter(Boolean).length, words = Object.values(WORD_GAMES).reduce((sum, [, name]) => sum + (Number(s.total[name]) || 0), 0);
    const tough = Object.values(s.tough).map(n => Number(n) || 0), toughAll = tough.reduce((a, b) => a + b, 0), toughKinds = tough.filter(Boolean).length, bosses = ['winter', 'spring', 'summer', 'fall'].filter(id => Number(s.bosses[id]) > 0).length;
    return [['First win', 'Win a game', all, 1], ['On a roll', 'Win 10 games', all, 10], ['Game master', 'Win 50 games', all, 50], ['Try them all', 'Win 7 different games', kinds, 7], ['Word wizard', 'Win 10 word games', words, 10], ['Star player', 'Win the game of the day 5 times', s.stars, 5], ['Star streak', 'Win it 3 days in a row', s.starBest, 3], ['Great memory', 'Win Memory match 5 times', Number(s.total['Memory match']) || 0, 5], ['Super fan', 'Win one game 10 times', Math.max(0, ...counts), 10], ['Treasure hunter', 'Open 7 quest chests', s.chests, 7], ['Brave start', 'Win a game on Hard', toughAll, 1], ['Hard mode hero', 'Win 10 games on Hard', toughAll, 10], ['Fearless', 'Win 5 different games on Hard', toughKinds, 5], ['Season star', 'Beat a season boss', bosses, 1], ['All-season champion', 'Beat the bosses of all 4 seasons', bosses, 4]]
      .map(([name, text, have, need]) => ({ name, text, have: Math.min(have, need), need, done: have >= need }));
  }

  // One game each day gives extra XP the first time you win it: [card id, icon, name].
  function dayGame() {
    const all = [...Object.entries(GAMES).map(([id, [icon, name]]) => [`game:${id}`, icon, name]), ...Object.entries(window.numoraSubjects ? WORD_GAMES : {}).map(([id, [icon, name]]) => [`word:${id}`, icon, name])];
    return all[Math.floor(new Date(`${localDay()}T12:00:00`).getTime() / 864e5) % all.length];
  }

  // Days in a row with a win in the game of the day. Missing a day starts it again.
  const starRun = () => { const s = saved(); return s.star === s.day || s.star === yesterday() ? s.starRun : 0; };
  function dayHtml() {
    const [id, icon, name] = dayGame(), done = saved().star === localDay(), run = starRun(), shown = name === 'Make 24' && gradeLevel() === 0 ? 'Make 10' : name;
    const streak = run ? ` <b>🔥 ${run} ${run === 1 ? 'day' : 'days'} in a row</b>` : '';
    return `<span aria-hidden="true">${icon}</span><div><strong>⭐ Game of the day: ${shown}</strong><small>${done ? 'You won it today! A new one comes tomorrow.' : `Win it today for ${DAY_XP + ((run + 1) % 7 ? 0 : WEEK_XP)} extra XP.`}${streak}</small></div>${done ? '<b>✅</b>' : `<button type="button" class="primary-btn" data-gr="${id}" aria-label="Play ${shown}">Play →</button>`}`;
  }

  // After a win, one button plays the same game on the next level up.
  let lastWin = '';
  function harderHtml() {
    const next = { easy: 'medium', medium: 'hard' }[saved().hard];
    return next && !wordGame && lastWin === GAMES[game][1] ? `<div class="gr-row"><button type="button" class="secondary-btn" data-gr="hard:${next}">${HARD[next][0]} Play it on ${HARD[next][1]} →</button></div>` : '';
  }
  // Every win counts for the quest; the first ten each day also earn XP.
  function won(game, season = '') {
    lastWin = game;
    const wins = saved().wins + 1, paid = wins <= PAID_WINS;
    const total = saved().total, before = trophies().filter(t => t.done).length;
    const star = dayGame()[2] === game && saved().star !== localDay(), run = starRun() + 1;
    const xp = (paid ? WIN_XP : 0) + (star ? DAY_XP + (run % 7 ? 0 : WEEK_XP) : 0); // Every 7th day in a row gives more.
    const stars = star && { star: localDay(), stars: saved().stars + 1, starRun: run, starBest: Math.max(run, saved().starBest) };
    const onHard = saved().hard === 'hard', tough = saved().tough;
    store({ wins, ...stars, ...(season && { bosses: { ...saved().bosses, [season]: (Number(saved().bosses[season]) || 0) + 1 } }), ...(onHard && { tough: { ...tough, [game]: (Number(tough[game]) || 0) + 1 } }), total: { ...total, [game]: (Number(total[game]) || 0) + 1 } });
    if (xp) addXp(xp, `${game} win`);
    window.showToast?.(star ? `⭐ Game of the day${run > 1 ? `, ${run} days in a row` : ''}! +${xp} XP` : paid ? `You won! +${xp} XP` : 'You won!');
    if (trophies().filter(t => t.done).length > before) setTimeout(() => window.showToast?.('🏆 New trophy in the Game room!'), 1800);
    if (typeof awardEarnedBadges === 'function') awardEarnedBadges();
    return xp ? ` +${xp} XP` : '';
  }

  /* ---------- tic-tac-toe ---------- */
  const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  function problem() {
    const l = level();
    if (l < 0) { const a = rand(1, 5), b = rand(1, 2); return [`${a} + ${b}`, a + b]; }
    if (l > 3) { const a = rand(11, 20), b = rand(6, 15); return Math.random() < 0.5 ? [`${a} × ${b}`, a * b] : [`${a * b} ÷ ${b}`, a]; }
    if (l === 0) { const a = rand(1, 5), b = rand(1, 5); return [`${a} + ${b}`, a + b]; }
    if (l === 1) { const a = rand(4, 12), b = rand(2, 8); return Math.random() < 0.5 ? [`${a} + ${b}`, a + b] : [`${a + b} − ${b}`, a]; }
    const a = rand(l === 2 ? 2 : 6, l === 2 ? 9 : 15), b = rand(l === 2 ? 2 : 3, l === 2 ? 9 : 12);
    return l === 2 || Math.random() < 0.5 ? [`${a} × ${b}`, a * b] : [`${a * b} ÷ ${b}`, a];
  }
  const winner = cells => { for (const line of LINES) if (cells[line[0]] && line.every(i => cells[i] === cells[line[0]])) return { who: cells[line[0]], line }; return null; };
  function computerMove(cells) {
    const free = cells.map((c, i) => (c ? -1 : i)).filter(i => i >= 0);
    // Sometimes it just guesses, so it can be beaten.
    if (Math.random() < byHard(0.75, gradeLevel() === 0 ? 0.6 : 0.45, 0.15)) return free[rand(0, free.length - 1)];
    for (const mark of ['O', 'X']) for (const i of free) { const next = [...cells]; next[i] = mark; if (winner(next)) return i; }
    return free.includes(4) ? 4 : free[rand(0, free.length - 1)];
  }
  let ttt, friends = false; // friends: two people take turns on one screen, with no XP
  const newTtt = () => { ttt = { cells: Array(9).fill(''), problems: Array.from({ length: 9 }, problem), pick: -1, turn: 'X', note: friends ? '⭐ goes first. Pick a square!' : 'Pick a square. Answer it to win the square.', over: false }; };
  const FACE = { X: '⭐', O: '🌙' };
  // The two buttons for playing alone or with a friend on the same screen.
  const playersHtml = (two, alone) => `<div class="gr-row" role="group" aria-label="Who is playing">${[['one', alone], ['two', '👫 Two players']].map(([id, text]) => `<button type="button" class="secondary-btn ${(id === 'two') === two ? 'on' : ''}" aria-pressed="${(id === 'two') === two}" data-gr="players:${id}">${text}</button>`).join('')}</div>${two ? '<small>Two players is just for fun, so it gives no XP.</small>' : ''}`;
  function friendTurn(claimed) {
    const me = ttt.turn, next = me === 'X' ? 'O' : 'X';
    if (claimed) ttt.cells[ttt.pick] = me;
    ttt.pick = -1;
    ttt.turn = next;
    if (winner(ttt.cells)) { ttt.over = true; ttt.note = `🎉 ${FACE[me]} wins! Good game, ${FACE[next]}.`; }
    else if (!ttt.cells.includes('')) { ttt.over = true; ttt.note = 'It’s a tie. Good game!'; }
    else ttt.note += ` ${FACE[next]}, it’s your turn.`;
  }
  function tttTurn(claimed) {
    if (friends) { friendTurn(claimed); return; }
    if (claimed) ttt.cells[ttt.pick] = 'X';
    ttt.pick = -1;
    let end = winner(ttt.cells);
    if (!end && ttt.cells.includes('')) { ttt.cells[computerMove(ttt.cells)] = 'O'; end = winner(ttt.cells); }
    if (end) { ttt.over = true; ttt.note = end.who === 'X' ? `🎉 Three in a row! You win.${won('Tic-tac-toe')}` : 'The computer got three in a row. Try again!'; }
    else if (!ttt.cells.includes('')) { ttt.over = true; ttt.note = 'It’s a tie. Good game!'; }
  }
  function tttHtml() {
    const line = winner(ttt.cells)?.line || [];
    const other = friends ? FACE.O : '🤖';
    return `${playersHtml(friends, '🤖 Play the computer')}
      <div class="gr-board">${ttt.cells.map((c, i) => `<button type="button" class="gr-cell ${c === 'X' ? 'me' : c ? 'them' : ''} ${i === ttt.pick ? 'on' : ''} ${line.includes(i) ? 'win' : ''}" data-gr="cell:${i}" ${c || ttt.over ? 'disabled' : ''} aria-label="${c === 'X' ? 'Your square' : c ? (friends ? 'Moon’s square' : 'Computer’s square') : ttt.problems[i][0]}">${c === 'X' ? '⭐' : c ? other : ttt.problems[i][0]}</button>`).join('')}</div>
      <p class="gr-note" role="status">${ttt.note}</p>
      ${ttt.pick >= 0 ? `<form class="gr-answer" data-gr-form><label for="gr-answer">${ttt.problems[ttt.pick][0]} =</label><input id="gr-answer" type="text" inputmode="numeric" autocomplete="off"><button class="primary-btn">Answer</button></form>` : ''}
      <button type="button" class="secondary-btn" data-gr="new">New game</button>`;
  }

  /* ---------- make 24 ---------- */
  const OPS = { '+': (a, b) => a + b, '−': (a, b) => (a >= b ? a - b : NaN), '×': (a, b) => a * b, '÷': (a, b) => (b && a % b === 0 ? a / b : NaN) };
  // Whole numbers only, so every step is something a learner can do by hand.
  function solve(items, target) {
    if (items.length === 1) return items[0].v === target ? items[0].t : '';
    for (let i = 0; i < items.length; i++) for (let j = 0; j < items.length; j++) {
      if (i === j) continue;
      for (const [op, run] of Object.entries(OPS)) {
        const v = run(items[i].v, items[j].v);
        if (!Number.isFinite(v)) continue;
        const found = solve([...items.filter((_, k) => k !== i && k !== j), { v, t: `(${items[i].t} ${op} ${items[j].t})` }], target);
        if (found) return found;
      }
    }
    return '';
  }
  let make;
  function newMake() {
    const little = gradeLevel() === 0, target = little ? 10 : 24;
    const count = byHard(3, little ? 3 : 4, 4), top = little ? byHard(6, 9, 9) : byHard(9, 9, 13);
    let numbers, answer;
    do { numbers = Array.from({ length: count }, () => rand(1, top)); answer = solve(numbers.map(v => ({ v, t: String(v) })), target); } while (!answer);
    make = { target, start: numbers, now: numbers, past: [], first: -1, op: '', answer: answer.replace(/^\((.*)\)$/, '$1'), note: `Use every number once to make ${target}. Tap a number, then a sign, then another number.`, over: false };
  }
  function makeTap(i) {
    if (make.first < 0 || !make.op) { make.first = make.first === i ? -1 : i; return; }
    if (i === make.first) { make.first = -1; make.op = ''; return; }
    const a = make.now[make.first], b = make.now[i], v = OPS[make.op](a, b);
    if (!Number.isFinite(v)) { make.note = make.op === '÷' ? `${a} ÷ ${b} is not a whole number. Try another way.` : `${a} − ${b} goes below zero. Try it the other way around.`; make.op = ''; return; }
    make.past.push(make.now);
    make.note = `${a} ${make.op} ${b} = ${v}`;
    make.now = [...make.now.filter((_, k) => k !== i && k !== make.first), v];
    make.op = '';
    make.first = make.now.length > 1 ? make.now.length - 1 : -1;
    if (make.now.length > 1) return;
    if (v === make.target) { make.over = true; make.note = `🎉 You made ${make.target}!${won('Make 24')}`; }
    else make.note = `That makes ${v}, not ${make.target}. Press Undo and try again.`;
  }
  function makeHtml() {
    return `<div class="gr-target">Make <strong>${make.target}</strong></div>
      <div class="gr-row">${make.now.map((n, i) => `<button type="button" class="gr-number ${i === make.first ? 'on' : ''}" aria-pressed="${i === make.first}" data-gr="num:${i}" ${make.over ? 'disabled' : ''}>${n}</button>`).join('')}</div>
      <div class="gr-row">${Object.keys(OPS).map(op => `<button type="button" class="gr-op ${op === make.op ? 'on' : ''}" aria-pressed="${op === make.op}" data-gr="op:${op}" ${make.over ? 'disabled' : ''}>${op}</button>`).join('')}</div>
      <p class="gr-note" role="status">${make.note}</p>
      <div class="gr-row"><button type="button" class="secondary-btn" data-gr="undo" ${make.past.length && !make.over ? '' : 'disabled'}>↩ Undo</button><button type="button" class="secondary-btn" data-gr="show" ${make.over ? 'disabled' : ''}>Show me</button><button type="button" class="primary-btn" data-gr="new">New numbers</button></div>`;
  }

  /* ---------- pair pop ---------- */
  let pairs, clock = 0;
  function newPairs() {
    const target = [5, 10, 20, 50, 100, 200][level() + 1];
    const list = Array.from({ length: 8 }, () => { const a = rand(1, target - 1); return [a, target - a]; }).flat();
    pairs = { target, tiles: shuffle(list).map(n => ({ n, gone: false })), pick: -1, start: 0, time: 0, note: `Tap two numbers that add up to ${target}.`, over: false };
    clearInterval(clock);
  }
  const bestKey = () => `pairs-${pairs.target}`;
  function pairTap(i) {
    if (!pairs.start) {
      pairs.start = Date.now();
      const run = pairs;
      clock = setInterval(() => {
        const box = root.querySelector('.gr-time');
        if (!box || pairs !== run || run.over) { clearInterval(clock); return; }
        box.textContent = `${Math.floor((Date.now() - run.start) / 1000)}s`;
      }, 250);
    }
    if (pairs.pick < 0) { pairs.pick = i; return; }
    if (pairs.pick === i) { pairs.pick = -1; return; }
    const a = pairs.tiles[pairs.pick], b = pairs.tiles[i], sum = a.n + b.n;
    pairs.pick = -1;
    if (sum !== pairs.target) { pairs.note = `${a.n} + ${b.n} = ${sum}. You need ${pairs.target}.`; return; }
    a.gone = b.gone = true;
    pairs.note = `✓ ${a.n} + ${b.n} = ${pairs.target}`;
    if (pairs.tiles.some(t => !t.gone)) return;
    pairs.over = true;
    pairs.time = Math.max(1, Math.round((Date.now() - pairs.start) / 1000));
    const old = Number(saved().best[bestKey()]) || 0, record = !old || pairs.time < old;
    if (record) store({ best: { ...saved().best, [bestKey()]: pairs.time } });
    pairs.note = `🎉 All cleared in ${pairs.time} seconds!${record && old ? ' New best time!' : ''}${won('Pair pop')}`;
  }
  function pairsHtml() {
    const best = Number(saved().best[bestKey()]) || 0, seconds = pairs.over ? pairs.time : pairs.start ? Math.floor((Date.now() - pairs.start) / 1000) : 0;
    return `<div class="gr-target">Make <strong>${pairs.target}</strong><span>⏱ <b class="gr-time">${seconds}s</b>${best ? ` · Best ${best}s` : ''}</span></div>
      <div class="gr-tiles">${pairs.tiles.map((t, i) => `<button type="button" class="gr-tile ${t.gone ? 'gone' : ''} ${i === pairs.pick ? 'on' : ''}" data-gr="tile:${i}" ${t.gone ? 'disabled' : ''}>${t.gone ? '' : t.n}</button>`).join('')}</div>
      <p class="gr-note" role="status">${pairs.note}</p>
      <button type="button" class="${pairs.over ? 'primary-btn' : 'secondary-btn'}" data-gr="new">${pairs.over ? 'Play again' : 'New numbers'}</button>`;
  }

  /* ---------- daily quests ---------- */
  function quests() {
    const today = localDay(), book = readJson('numoraSeasonBook'), puzzles = readJson('numoraDailyPuzzleState');
    const answered = localStorage.getItem('numoraTodayDate') === todayKey ? Number(localStorage.getItem('numoraTodayCompleted')) || 0 : 0;
    const extra = [
      { icon: '🧩', text: 'Solve the daily math puzzle', done: Object.entries(puzzles).some(([k, v]) => k.startsWith(`${today}|`) && v?.solved), go: 'data-view="daily-puzzle"' },
      { icon: '🎮', text: 'Win a game in the Game room', done: saved().wins > 0, go: 'data-view="game-room"' }
    ];
    const learned = Object.keys(localStorage).some(k => k.startsWith('numoraSubject_') && k !== 'numoraSubject_math' && readJson(k).day === today);
    extra.push({ icon: '🔬', text: 'Get one right in another subject', done: learned, go: 'data-nsub="science"' });
    if (document.body.dataset.season) extra.push({ icon: '📖', text: 'Answer a season question of the day', done: Object.values(book.days || {}).includes(today) || book.day === today, go: 'data-gr="season"' });
    // Two of these each day, taking turns.
    const turn = Math.floor(new Date(`${today}T12:00:00`).getTime() / 864e5);
    const todays = [extra[turn % extra.length], extra[(turn + 1) % extra.length]];
    return [{ icon: '✏️', text: `Answer 5 math questions (${Math.min(5, answered)} of 5)`, done: answered >= 5, go: 'data-gr="practice"' }, ...todays];
  }
  function questsHtml() {
    const list = quests(), left = list.filter(q => !q.done).length, s = saved(), opened = s.chest === s.day;
    return `<div class="gr-quest-head"><h2>🗺️ Daily quests</h2><span>${list.length - left} of ${list.length} done</span></div>
      <ul>${list.map(q => `<li class="${q.done ? 'done' : ''}"><span aria-hidden="true">${q.done ? '✅' : q.icon}</span><strong>${q.text}</strong>${q.done ? '<small>Done</small>' : `<button type="button" class="text-link" ${q.go}>Go →</button>`}</li>`).join('')}</ul>
      <button type="button" class="${left || opened ? 'secondary-btn' : 'primary-btn'} gr-chest" data-gr="chest" ${left || opened ? 'disabled' : ''}>${opened ? `🎉 Chest opened! New quests tomorrow` : left ? `🔒 Finish ${left} more to open the chest` : `🎁 Open your chest! +${CHEST_XP} XP`}</button>
      ${s.chests ? `<small>${chestRun() ? `🔥 ${chestRun()} ${chestRun() === 1 ? 'day' : 'days'} in a row. Every 7th day gives 50 extra XP. ` : ''}Chests opened: ${s.chests}</small>` : ''}`;
  }
  function openChest() {
    const s = saved();
    if (s.chest === s.day || quests().some(q => !q.done)) return;
    const run = chestRun() + 1, xp = CHEST_XP + (run % 7 === 0 ? 50 : 0);
    store({ chest: s.day, chests: s.chests + 1, run });
    addXp(xp, 'Daily quests chest');
    if (localStorage.getItem('numoraReduceMotion') !== 'true' && localStorage.getItem('numoraLessonCelebrations') !== 'false') window.launchNumoraConfetti?.();
    window.showToast?.(xp > CHEST_XP ? `${run} days in a row! +${xp} XP` : `Chest opened! +${xp} XP`);
  }
  function refreshQuests() {
    const home = root.querySelector('.continue-card');
    let card = root.querySelector('.gr-quests');
    if (home && !card) {
      card = document.createElement('section');
      card.className = 'card gr-quests';
      (root.querySelector('.season-corner') || home.parentElement).after(card);
    }
    // The list of games is complete only after every script has loaded.
    if (home && window.numoraSubjects) {
      let day = root.querySelector('.gr-day');
      if (!day) { day = document.createElement('section'); day.className = 'card gr-day gr-day-home'; home.parentElement.before(day); }
      const text = dayHtml();
      if (day.dataset.shown !== text) { day.innerHTML = text; day.dataset.shown = text; }
    }
    if (!card) return;
    const html = questsHtml();
    if (card.dataset.shown !== html) { card.innerHTML = html; card.dataset.shown = html; }
  }
  new MutationObserver(() => { if (root.querySelector('.continue-card') && !root.querySelector('.gr-quests')) refreshQuests(); }).observe(root, { childList: true, subtree: true });

  /* ---------- the page ---------- */
  const GAMES = {
    ttt: ['⭐', 'Tic-tac-toe', 'Answer a problem to claim the square.', newTtt, tttHtml],
    make: ['🃏', 'Make 24', 'Use all the numbers to hit the target.', newMake, makeHtml],
    pairs: ['🎈', 'Pair pop', 'Find all the pairs as fast as you can.', newPairs, pairsHtml]
  };
  // Word games work with every subject's words, so these cards ask which subject to play.
  const WORD_GAMES = { match: ['🔗', 'Match up', 'Match words with their meanings.'], scramble: ['🔤', 'Word scramble', 'Put the letters back in order.'], truth: ['⚖️', 'True or false', 'Does the meaning go with the word?'], hunt: ['🔎', 'Word search', 'Read the clues and find the hidden words.'], cross: ['✏️', 'Crossword', 'Use the clues to fill in the squares.'], memo: ['💭', 'Word memory', 'Match each word to its meaning.'] };
  let wordGame = '';
  // Best scores are kept with each subject under these short names.
  const howToWin = () => ({ match: 'Match every pair to win!', scramble: `Get all ${byHard(5, 8, 8)} words to win!`, truth: `Get ${byHard(3, 5, 8)} in a row to win!`, memo: 'Find every pair to win!' }[wordGame] || 'Finish with no help to win!');
  const BEST_TIME = { match: 'mt', truth: 'tf', hunt: 'ht', cross: 'ct', memo: 'me' };
  const clockText = seconds => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  const bestText = best => (wordGame === 'scramble' ? `${byHard(5, 8, 8)} words` : !best ? 'Not won yet' : wordGame === 'truth' ? `Best ${best} in a row` : wordGame === 'memo' ? `Best ${best} turns` : `Best ${clockText(best)}`);
  function wordHtml() {
    const [icon, name] = WORD_GAMES[wordGame], { ids, info } = window.numoraSubjects;
    return `<h2>${icon} ${name}</h2><p class="gr-note" role="status">Pick a subject to play. ${howToWin()}</p><div class="gr-row gr-subjects">${['math', ...ids].map(id => `<button type="button" class="primary-btn" data-gr="play:${id}">${info(id).icon} ${info(id).name}<small>${bestText(info(id).best(BEST_TIME[wordGame]))}</small></button>`).join('')}</div>`;
  }
  let game = 'ttt';
  // A game waits for you when you leave it, unless your grade level or account changes.
  const started = {};
  function resume(id) {
    const who = `${localStorage.getItem('numoraUser') || ''}|${gradeLevel()}|${hard()}`;
    game = id;
    if (id !== 'pairs' && started[id] === who) return;
    started[id] = who;
    start(id);
  }
  const hardHtml = () => `<div class="gr-row gr-hard" role="group" aria-label="How hard">${Object.entries(HARD).map(([id, [icon, name]]) => `<button type="button" class="secondary-btn ${id === saved().hard ? 'on' : ''}" aria-pressed="${id === saved().hard}" data-gr="hard:${id}">${icon} ${name}</button>`).join('')}</div>`;
  function render(focus = '') {
    title.textContent = 'Game room';
    root.innerHTML = `<div class="page-wrap gr-page"><div class="hero-row"><div><span class="eyebrow">PLAY AND LEARN</span><h1>Game room</h1><p>Win a game to earn ${WIN_XP} XP, up to ${PAID_WINS} wins a day. Wins today: ${saved().wins}</p></div></div>
      <section class="card gr-day">${dayHtml()}</section>
      <div class="gr-tabs" role="group" aria-label="Choose a game">${Object.entries(GAMES).map(([id, [icon, name, text]]) => `<button type="button" class="card ${id === game && !wordGame ? 'on' : ''}" aria-pressed="${id === game && !wordGame}" data-gr="game:${id}"><span>${icon}</span><strong>${id === 'make' && gradeLevel() === 0 ? 'Make 10' : name}</strong><small>${text}</small></button>`).join('')}${Object.entries(window.numoraSubjects ? WORD_GAMES : {}).map(([id, [icon, name, text]]) => `<button type="button" class="card ${id === wordGame ? 'on' : ''}" aria-pressed="${id === wordGame}" data-gr="word:${id}"><span>${icon}</span><strong>${name}</strong><small>${text}</small></button>`).join('')}</div>
      <section class="card gr-play">${hardHtml()}${wordGame ? wordHtml() : GAMES[game][4]()}${harderHtml()}</section>
      ${window.numoraSubjects ? `<section class="gr-more"><h2>🎒 Games from the other subjects</h2><div class="gr-tabs">${window.numoraSubjects.labs().map(([id, view, name]) => `<button type="button" class="card" data-gr="lab:${id}-${view}"><span>${window.numoraSubjects.info(id).icon}</span><strong>${name}</strong><small>${window.numoraSubjects.info(id).name}</small></button>`).join('')}</div></section>` : ''}
      <section class="card gr-trophies"><div class="gr-quest-head"><h2>🏆 Trophies</h2><span>${trophies().filter(t => t.done).length} of ${trophies().length}</span></div>${bossShelf()}<ul>${trophies().map(t => `<li class="${t.done ? 'done' : ''}"><span aria-hidden="true">${t.done ? '🏆' : '🔒'}</span><strong>${t.name}</strong><small>${t.text}${t.done ? '' : ` (${t.have} of ${t.need})`}</small></li>`).join('')}</ul></section>
      <section class="card gr-quests"></section></div>`;
    refreshQuests();
    if (focus) root.querySelector(`[data-gr="${focus}"]:not([disabled])`)?.focus({ preventScroll: true });
    root.querySelector('#gr-answer')?.focus({ preventScroll: true });
  }
  function start(id) { game = id; GAMES[id][3](); }

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const nav = target.closest('[data-view="game-room"]');
    if (nav) {
      event.preventDefault();
      event.stopImmediatePropagation();
      wordGame = '';
      resume(game);
      render();
      document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.view === 'game-room'));
      scrollTo({ top: 0 });
      return;
    }
    setTimeout(refreshQuests, 80); // a click may have finished a quest
    const button = target.closest('[data-gr]');
    if (!button) return;
    const [act, value] = button.dataset.gr.split(':');
    lastWin = '';
    if (act === 'chest') { openChest(); refreshQuests(); return; }
    if (act === 'practice') { practiceView(resumeLessonName()); return; }
    if (act === 'season') {
      const show = () => root.querySelector('.season-corner')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (!root.querySelector('.season-corner')) document.querySelector('.sidebar [data-view="home"]')?.click();
      setTimeout(show, 120);
      return;
    }
    if (act === 'lab') { const [id, view] = value.split('-'); window.numoraSubjects.open(id, `view:${view}`); return; }
    if (act === 'play') { window.numoraSubjects.open(value, `view:${wordGame}`); return; }
    if ((act === 'game' || act === 'word') && button.closest('.gr-day')) {
      // From the gold card, go straight to the game.
      wordGame = act === 'word' ? value : '';
      if (!wordGame) resume(value);
      render();
      document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.view === 'game-room'));
      root.querySelector('.gr-play').scrollIntoView({ block: 'center' });
      return;
    }
    if (act === 'word') { wordGame = value; render(button.dataset.gr); root.querySelector('.gr-play').scrollIntoView({ block: 'nearest' }); return; }
    if (act === 'game') { wordGame = ''; resume(value); render(button.dataset.gr); root.querySelector('.gr-play').scrollIntoView({ block: 'nearest' }); return; }
    if (act === 'hard') { if (value !== saved().hard) { store({ hard: value }); resume(game); } }
    else if (act === 'new') GAMES[game][3]();
    else if (act === 'cell') { ttt.pick = Number(value); ttt.note = friends ? `What is the answer, ${FACE[ttt.turn]}?` : 'What is the answer?'; }
    else if (act === 'players' && game === 'ttt') { friends = value === 'two'; newTtt(); }
    else if (act === 'num') makeTap(Number(value));
    else if (act === 'op') { if (make.first < 0) make.note = 'Tap a number first.'; else make.op = value; }
    else if (act === 'undo') { make.now = make.past.pop(); make.first = -1; make.op = ''; make.note = 'Went back one step.'; }
    else if (act === 'show') { make.over = true; make.note = `One way: ${make.answer} = ${make.target}`; }
    else if (act === 'tile') pairTap(Number(value));
    else GAMES[game][5]?.(act, value);
    render(button.dataset.gr);
  }, true);

  root.addEventListener('submit', event => {
    setTimeout(refreshQuests, 80);
    if (!event.target.matches('[data-gr-form]')) return;
    event.preventDefault();
    const typed = root.querySelector('#gr-answer').value.trim().replace(/[−–]/g, '-');
    if (!/^-?\d+$/.test(typed)) { ttt.note = 'Type a number first.'; render(); return; }
    const [text, answer] = ttt.problems[ttt.pick], right = Number(typed) === answer;
    if (friends) ttt.note = right ? `✓ ${text} = ${answer}.` : `Not quite, ${text} = ${answer}.`;
    else ttt.note = right ? `✓ ${text} = ${answer}. That square is yours! Your turn again.` : `${text} = ${answer}. The computer took a turn. Your turn again.`;
    if (!right) ttt.problems[ttt.pick] = problem();
    tttTurn(right);
    render();
  });
  refreshQuests();
  document.addEventListener('DOMContentLoaded', refreshQuests);

  window.numoraGameRoom = { add: (id, item) => { GAMES[id] = item; }, current: () => wordGame || game, trophies, dayGame, tools: { problem, rand, shuffle, level, gradeLevel, byHard, HARD, hardId: () => saved().hard, setHard: id => store({ hard: id }), playersHtml, won, render, best: key => Number(saved().best[key]) || 0, setBest: (key, value) => store({ best: { ...saved().best, [key]: value } }) }, solve, winner, computerMove, quests, state: () => ({ ttt, make, pairs }) };
})();
