// More games for the Game room: Boss battle, Merge up, Mini sudoku, Code breaker and Memory match.
(() => {
  const room = window.numoraGameRoom;
  if (!room) return;
  const { rand, shuffle, level, gradeLevel, byHard, playersHtml, won, render, problem, best, setBest } = room.tools;

  // Two people on one screen: whose turn it is and how each is doing.
  const FACES = ['⭐', '🌙'];
  const scoreHtml = (name, points, turn) => `<div class="gr-row gr-score" role="group" aria-label="${name}">${FACES.map((face, i) => `<span class="${i === turn ? 'on' : ''}" aria-label="${i ? 'Moon' : 'Star'}: ${points[i]}">${face} <b>${points[i]}</b></span>`).join('')}</div>`;

  /* ---------- merge up: slide the tiles, equal tiles add together ---------- */
  let merge;
  // Slides one line toward its start; each tile joins at most once per move.
  function squash(line) {
    const tiles = line.filter(Boolean), out = [];
    for (let i = 0; i < tiles.length; i++) {
      if (tiles[i] === tiles[i + 1]) { out.push(tiles[i] * 2); i++; } else out.push(tiles[i]);
    }
    return [...out, ...Array(line.length - out.length).fill(0)];
  }
  function lines(way) {
    return [0, 1, 2, 3].map(a => {
      const cells = [0, 1, 2, 3].map(b => (way === 'left' || way === 'right' ? a * 4 + b : b * 4 + a));
      return way === 'right' || way === 'down' ? cells.reverse() : cells;
    });
  }
  function slide(cells, way) {
    const next = [...cells];
    lines(way).forEach(line => squash(line.map(i => cells[i])).forEach((v, k) => { next[line[k]] = v; }));
    return next;
  }
  const same = (a, b) => a.every((v, i) => v === b[i]);
  function drop(cells) {
    const free = cells.map((v, i) => (v ? -1 : i)).filter(i => i >= 0);
    if (free.length) cells[free[rand(0, free.length - 1)]] = Math.random() < 0.85 ? 2 : 4;
    return cells;
  }
  function newMerge() {
    const target = [16, 32, 64, 128, 256, 512][level() + 1];
    merge = { target, cells: drop(drop(Array(16).fill(0))), moves: 0, over: false, note: `Slide the tiles. Two equal tiles add together. Make ${target}!` };
  }
  function mergeMove(way) {
    if (merge.over) return;
    const next = slide(merge.cells, way);
    if (same(next, merge.cells)) { merge.note = 'Nothing can slide that way.'; return; }
    merge.cells = next;
    merge.moves++;
    const top = Math.max(...next);
    if (top >= merge.target) { merge.over = true; merge.note = `🎉 You made ${top} in ${merge.moves} moves!${won('Merge up')}`; return; }
    drop(next);
    merge.note = `Biggest tile: ${Math.max(...next)}. Goal: ${merge.target}.`;
    if (['left', 'right', 'up', 'down'].every(w => same(slide(next, w), next))) { merge.over = true; merge.note = `The board is full. Your biggest tile was ${Math.max(...next)}. Try again!`; }
  }
  const mergeHtml = () => `<div class="gr-target">Make <strong>${merge.target}</strong></div>
    <div class="gr-merge" role="img" aria-label="Tiles by row: ${merge.cells.map(v => v || 'empty').join(', ')}">${merge.cells.map(v => `<span style="--n:${v ? Math.log2(v) : 0}" class="${v ? 'full' : ''}">${v || ''}</span>`).join('')}</div>
    <p class="gr-note" role="status">${merge.note}</p>
    <div class="gr-row">${[['left', '←'], ['up', '↑'], ['down', '↓'], ['right', '→']].map(([way, arrow]) => `<button type="button" class="gr-op" data-gr="slide:${way}" aria-label="Slide ${way}" ${merge.over ? 'disabled' : ''}>${arrow}</button>`).join('')}</div>
    <small>You can use the arrow keys, or swipe on the board.</small>
    <button type="button" class="${merge.over ? 'primary-btn' : 'secondary-btn'}" data-gr="new">New game</button>`;

  /* ---------- mini sudoku ---------- */
  let sudoku;
  const shape = size => (size === 4 ? { w: 2, h: 2 } : { w: 3, h: 2 });
  function allowed(cells, i, size) {
    const { w, h } = shape(size), row = Math.floor(i / size), col = i % size, used = new Set();
    for (let k = 0; k < size; k++) {
      used.add(cells[row * size + k]).add(cells[k * size + col]);
      used.add(cells[(Math.floor(row / h) * h + Math.floor(k / w)) * size + Math.floor(col / w) * w + (k % w)]);
    }
    return Array.from({ length: size }, (_, n) => n + 1).filter(n => !used.has(n));
  }
  // How many ways the board can be finished, counting no further than 2.
  function ways(cells, size) {
    let at = -1, best = null;
    for (let i = 0; i < cells.length; i++) if (!cells[i]) { const can = allowed(cells, i, size); if (!best || can.length < best.length) { best = can; at = i; } }
    if (at < 0) return 1;
    let count = 0;
    for (const n of best) { const next = [...cells]; next[at] = n; count += ways(next, size); if (count > 1) return 2; }
    return count;
  }
  function makeSudoku(size) {
    const { w, h } = shape(size), names = shuffle(Array.from({ length: size }, (_, i) => i + 1));
    const mix = (groups, each) => shuffle([...Array(groups).keys()]).flatMap(g => shuffle([...Array(each).keys()]).map(k => g * each + k));
    const rows = mix(size / h, h), cols = mix(size / w, w);
    const answer = rows.flatMap(r => cols.map(c => names[((r % h) * w + Math.floor(r / h) + c) % size]));
    const cells = [...answer];
    let left = size === 4 ? byHard(6, 9, 11) : byHard(14, 20, 24); // squares to empty
    for (const i of shuffle([...cells.keys()])) {
      if (!left) break;
      const old = cells[i];
      cells[i] = 0;
      if (ways(cells, size) === 1) left--; else cells[i] = old;
    }
    return { answer, cells };
  }
  function newSudoku() {
    const size = gradeLevel() < 2 ? 4 : 6, { answer, cells } = makeSudoku(size);
    sudoku = { size, answer, given: cells.map(Boolean), cells, pick: cells.indexOf(0), over: false, note: `Every row, column and box needs the numbers 1 to ${size}, once each.` };
  }
  function clash(i) {
    const { cells, size } = sudoku, v = cells[i];
    if (!v) return false;
    const rest = [...cells];
    rest[i] = 0;
    return !allowed(rest, i, size).includes(v);
  }
  function fillSudoku(n) {
    if (sudoku.over || sudoku.pick < 0 || sudoku.given[sudoku.pick]) return;
    sudoku.cells[sudoku.pick] = n;
    if (n && clash(sudoku.pick)) { sudoku.note = `There is already a ${n} in that row, column or box.`; return; }
    const empty = sudoku.cells.filter(v => !v).length;
    if (empty) { sudoku.note = `${empty} ${empty === 1 ? 'square' : 'squares'} to go.`; return; }
    if (sudoku.cells.some((_, i) => clash(i))) { sudoku.note = 'The board is full, but the red squares don’t fit yet.'; return; }
    sudoku.over = true;
    sudoku.pick = -1;
    sudoku.note = `🎉 You solved it!${won('Mini sudoku')}`;
  }
  function sudokuHtml() {
    const { size, cells, given, pick, over } = sudoku, { w, h } = shape(size);
    return `<div class="gr-sudoku" style="--size:${size}">${cells.map((v, i) => {
      const row = Math.floor(i / size), col = i % size;
      return `<button type="button" data-gr="square:${i}" class="${given[i] ? 'given' : ''} ${i === pick ? 'on' : ''} ${clash(i) ? 'clash' : ''} ${(col + 1) % w === 0 && col + 1 < size ? 'edge-r' : ''} ${(row + 1) % h === 0 && row + 1 < size ? 'edge-b' : ''}" ${given[i] || over ? 'disabled' : ''} aria-label="Row ${row + 1}, column ${col + 1}, ${v || 'empty'}">${v || ''}</button>`;
    }).join('')}</div>
      <p class="gr-note" role="status">${sudoku.note}</p>
      <div class="gr-row">${Array.from({ length: size }, (_, k) => `<button type="button" class="gr-op" data-gr="put:${k + 1}" ${over ? 'disabled' : ''}>${k + 1}</button>`).join('')}<button type="button" class="gr-op" data-gr="put:0" aria-label="Clear this square" ${over ? 'disabled' : ''}>⌫</button></div>
      <button type="button" class="${over ? 'primary-btn' : 'secondary-btn'}" data-gr="new">New puzzle</button>`;
  }

  /* ---------- code breaker ---------- */
  let code;
  function newCode() {
    const size = gradeLevel() < 2 ? 3 : 4, TRIES = byHard(10, 8, 6);
    code = { size, tries: TRIES, secret: shuffle([1, 2, 3, 4, 5, 6]).slice(0, size), guess: [], rows: [], over: false, note: `Find the secret code: ${size} different numbers from 1 to 6. You get ${TRIES} tries.` };
  }
  const score = (guess, secret) => { const exact = guess.filter((n, i) => n === secret[i]).length; return { exact, near: guess.filter(n => secret.includes(n)).length - exact }; };
  function tryCode() {
    if (code.over || code.guess.length < code.size) return;
    const result = score(code.guess, code.secret);
    code.rows.push({ guess: code.guess, ...result });
    code.guess = [];
    if (result.exact === code.size) { code.over = true; code.note = `🎉 You cracked it in ${code.rows.length} ${code.rows.length === 1 ? 'try' : 'tries'}!${won('Code breaker')}`; }
    else if (code.rows.length >= code.tries) { code.over = true; code.note = `Out of tries. The code was ${code.secret.join(' ')}.`; }
    else { const left = code.tries - code.rows.length; code.note = `${result.exact} in the right place, ${result.near} in the wrong place. ${left} ${left === 1 ? 'try' : 'tries'} left.`; }
  }
  function addDigit(n) { if (!code.over && code.guess.length < code.size && !code.guess.includes(n)) code.guess = [...code.guess, n]; }
  function codeHtml() {
    const row = numbers => Array.from({ length: code.size }, (_, i) => `<b>${numbers[i] || ''}</b>`).join('');
    return `<p class="gr-key">🟢 right number, right place &nbsp; 🟡 right number, wrong place</p>
      <div class="gr-code">${code.rows.map(r => `<div>${row(r.guess)}<span aria-label="${r.exact} in the right place, ${r.near} in the wrong place">${'🟢'.repeat(r.exact)}${'🟡'.repeat(r.near) || (r.exact ? '' : '✕ none')}</span></div>`).join('')}${code.over ? '' : `<div class="now">${row(code.guess)}<span></span></div>`}</div>
      <p class="gr-note" role="status">${code.note}</p>
      <div class="gr-row">${[1, 2, 3, 4, 5, 6].map(n => `<button type="button" class="gr-op" data-gr="digit:${n}" ${code.over || code.guess.includes(n) || code.guess.length === code.size ? 'disabled' : ''}>${n}</button>`).join('')}</div>
      <div class="gr-row"><button type="button" class="secondary-btn" data-gr="rub" ${code.guess.length ? '' : 'disabled'}>⌫ Erase</button>${code.over ? '' : `<button type="button" class="primary-btn" data-gr="try" ${code.guess.length === code.size ? '' : 'disabled'}>Try it</button>`}<button type="button" class="${code.over ? 'primary-btn' : 'secondary-btn'}" data-gr="new">New code</button></div>`;
  }

  /* ---------- boss battle: right answers hit the boss, wrong answers cost a heart ---------- */
  const BOSSES = [['🐸', 'Hoppy the Frog'], ['🦀', 'Captain Pinch'], ['🐲', 'Smokey the Dragon'], ['👾', 'Glitch'], ['🧌', 'Grumble the Troll'], ['🦖', 'Count Rex'], ['🐙', 'Inky Eight-Arms'], ['🤖', 'Robo Max'], ['🦁', 'King Roar']];
  // One special boss for each season. It comes first and has 2 more power.
  const SEASON_BOSSES = { winter: ['⛄', 'Frosty the Freezer', '❄️ Winter boss'], spring: ['🐝', 'Queen Buzz', '🌷 Spring boss'], summer: ['🦈', 'Splash the Shark', '☀️ Summer boss'], fall: ['🎃', 'Pumpkin Jack', '🍂 Fall boss'] };
  room.seasonBosses = SEASON_BOSSES; // for the pictures in the Game room
  let boss, team = false; // team: two people take turns against one boss, with no XP
  function nextHit() {
    let text, answer;
    do { [text, answer] = problem(); } while (boss.text === text);
    const wrong = new Set();
    for (const step of shuffle([1, 2, 3, 10, -1, -2, -3, -10])) if (wrong.size < 3 && answer + step >= 0) wrong.add(answer + step);
    Object.assign(boss, { text, answer, options: shuffle([answer, ...wrong]) });
  }
  function newBoss() {
    const old = boss?.face, season = window.detectNumoraSeason?.(), special = SEASON_BOSSES[season];
    const [face, name, tag = ''] = !boss && special ? special : shuffle([...BOSSES, ...(special ? [special] : [])].filter(b => b[0] !== old))[0];
    // A team gets a stronger boss and one more heart.
    const hearts = byHard(5, 3, 2) + Number(team), power = (team ? 16 : 10) + (tag ? 2 : 0);
    boss = { face, name, tag, season: tag ? season : '', hp: power, power, hearts, full: hearts, row: 0, turn: 0, hits: [0, 0], over: false, note: `${name} wants to battle! ${team ? 'Take turns and work together. ⭐ goes first!' : 'Pick the right answer to hit.'}` };
    nextHit();
  }
  function hitBoss(value) {
    if (boss.over) return;
    const me = boss.turn;
    if (team) boss.turn = 1 - me;
    if (value === boss.answer) {
      boss.row++;
      const big = boss.row % 3 === 0, hit = big ? 2 : 1;
      boss.hp = Math.max(0, boss.hp - hit);
      boss.hits[me] += hit;
      if (!boss.hp && team) { boss.over = true; boss.note = `🎉 You beat ${boss.name} together! Great teamwork, ⭐ and 🌙.`; return; }
      if (!boss.hp) { boss.over = true; boss.note = `🎉 You beat ${boss.name} with ${boss.hearts} ${boss.hearts === 1 ? 'heart' : 'hearts'} left!${won('Boss battle', boss.season)}`; return; }
      boss.note = big ? '💥 Three in a row! Double hit!' : `✓ ${boss.text} = ${boss.answer}. Good hit!`;
    } else {
      boss.row = 0;
      boss.hearts--;
      if (!boss.hearts) { boss.over = true; boss.note = `${boss.text} = ${boss.answer}. ${boss.name} won this time. Try again${team ? ' together' : ''}!`; return; }
      boss.note = `${boss.text} = ${boss.answer}. ${boss.name} got you! ${boss.hearts} ${boss.hearts === 1 ? 'heart' : 'hearts'} left.`;
    }
    if (team) boss.note += ` ${FACES[boss.turn]}, it’s your turn.`;
    nextHit();
  }
  const bossHtml = () => `${playersHtml(team, '🙂 One player')}${team ? scoreHtml('Hits', boss.hits, boss.over ? -1 : boss.turn) : ''}
    <div class="gr-boss ${boss.over && !boss.hp ? 'beaten' : ''}"><span aria-hidden="true">${boss.over && !boss.hp ? '🏳️' : boss.face}</span><strong>${boss.name}</strong>${boss.tag ? `<small>${boss.tag}</small>` : ''}<div class="gr-power" role="img" aria-label="Boss power: ${boss.hp} of ${boss.power}"><i style="width:${boss.hp / boss.power * 100}%"></i></div></div>
    <div role="img" aria-label="Your hearts: ${boss.hearts} of ${boss.full}">${'❤️'.repeat(boss.hearts)}${'🤍'.repeat(boss.full - boss.hearts)}</div>
    <p class="gr-note" role="status">${boss.note}</p>
    ${boss.over ? '' : `<div class="gr-target"><strong>${boss.text} = ?</strong></div><div class="gr-row">${boss.options.map(n => `<button type="button" class="gr-number" data-gr="hit:${n}">${n}</button>`).join('')}</div>`}
    <button type="button" class="${boss.over ? 'primary-btn' : 'secondary-btn'}" data-gr="new">New boss</button>`;

  room.add('boss', ['🐲', 'Boss battle', 'Answer fast facts to beat the boss.', newBoss, bossHtml, (act, value) => {
    if (act === 'hit') hitBoss(Number(value));
    else if (act === 'players') { team = value === 'two'; newBoss(); }
  }]);
  room.add('merge', ['🔢', 'Merge up', 'Slide equal tiles together to reach the goal.', newMerge, mergeHtml, (act, value) => { if (act === 'slide') mergeMove(value); }]);
  room.add('sudoku', ['🧮', 'Mini sudoku', 'Fill every row, column and box.', newSudoku, sudokuHtml, (act, value) => {
    if (act === 'square') sudoku.pick = Number(value);
    else if (act === 'put') fillSudoku(Number(value));
  }]);
  room.add('code', ['🔐', 'Code breaker', 'Use the clues to find the secret code.', newCode, codeHtml, (act, value) => {
    if (act === 'digit') addDigit(Number(value));
    else if (act === 'rub') code.guess = code.guess.slice(0, -1);
    else if (act === 'try') tryCode();
  }]);

  /* ---------- memory match: turn over a problem and its answer ---------- */
  let memory, together = false; // together: two people take turns on one screen, with no XP
  function newMemory() {
    const found = new Map(), PAIRS = byHard(4, 6, 8);
    while (found.size < PAIRS) { const [text, answer] = problem(); if (!found.has(answer)) found.set(answer, text); }
    // Each number of cards has its own best score.
    memory = { key: `memory-${gradeLevel()}${byHard('-easy', '', '-hard')}`, cards: shuffle([...found].flatMap(([id, text]) => [{ id, text }, { id, text: String(id) }])), open: [], turns: 0, turn: 0, points: [0, 0], over: false, note: `Find each problem and its answer. ${together ? '⭐ goes first!' : 'Tap a card to turn it over.'}` };
  }
  function flipCard(i) {
    const { cards } = memory;
    // Two cards that don’t match stay open until the next tap.
    if (memory.open.length === 2) memory.open = [];
    if (memory.over || cards[i].found || memory.open.includes(i)) return;
    memory.open.push(i);
    if (memory.open.length === 1) { memory.note = `${cards[i].text}. Now find its match.`; return; }
    memory.turns++;
    const [a, b] = memory.open.map(n => cards[n]);
    if (a.id !== b.id) {
      if (together) memory.turn = 1 - memory.turn;
      memory.note = `${a.text} and ${b.text} don’t match. ${together ? `${FACES[memory.turn]}, it’s your turn.` : 'Try to remember them!'}`;
      return;
    }
    a.found = b.found = true;
    memory.open = [];
    memory.points[memory.turn]++;
    memory.note = `✓ ${a.text.length > b.text.length ? `${a.text} = ${b.text}` : `${b.text} = ${a.text}`}${together ? `. ${FACES[memory.turn]}, go again!` : ''}`;
    if (cards.some(card => !card.found)) return;
    memory.over = true;
    if (together) {
      const [star, moon] = memory.points;
      memory.note = star === moon ? `It’s a tie, ${star} to ${moon}. Good game!` : `🎉 ${FACES[star > moon ? 0 : 1]} wins ${Math.max(star, moon)} to ${Math.min(star, moon)}! Good game, ${FACES[star > moon ? 1 : 0]}.`;
      return;
    }
    const old = best(memory.key), record = !old || memory.turns < old;
    if (record) setBest(memory.key, memory.turns);
    memory.note = `🎉 You found every pair in ${memory.turns} turns!${record && old ? ' New best!' : ''}${won('Memory match')}`;
  }
  const memoryHtml = () => `${playersHtml(together, '🙂 One player')}
    ${together ? scoreHtml('Pairs found', memory.points, memory.over ? -1 : memory.turn) : `<div class="gr-target"><span>Turns: <b>${memory.turns}</b>${best(memory.key) ? ` · Best ${best(memory.key)}` : ''}</span></div>`}
    <div class="gr-tiles gr-memory">${memory.cards.map((card, i) => { const up = card.found || memory.open.includes(i); return `<button type="button" class="gr-tile ${card.found ? 'found' : up ? 'on' : ''}" data-gr="flip:${i}" aria-label="Card ${i + 1}: ${up ? card.text : 'face down'}" ${card.found ? 'disabled' : ''}>${up ? card.text : '❔'}</button>`; }).join('')}</div>
    <p class="gr-note" role="status">${memory.note}</p>
    <button type="button" class="${memory.over ? 'primary-btn' : 'secondary-btn'}" data-gr="new">${memory.over ? 'Play again' : 'New cards'}</button>`;
  room.add('memory', ['🧠', 'Memory match', 'Match each problem to its answer.', newMemory, memoryHtml, (act, value) => {
    if (act === 'flip') flipCard(Number(value));
    else if (act === 'players') { together = value === 'two'; newMemory(); }
  }]);

  /* ---------- number line-up: tap the numbers in order ---------- */
  let line;
  const ROWS = 3;
  function lineNumbers() {
    const hard = level(), size = hard < 1 ? 5 : hard < 3 ? 6 : 7, seen = new Map();
    const FRACTIONS = [[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [1, 5], [4, 5], [3, 2], [5, 4], [1, 8], [7, 8]];
    const whole = (a, b) => { const n = rand(a, b); return [n, String(n)]; }, decimal = (max, places) => { const n = rand(1, max * 10 ** places) / 10 ** places; return [n, String(n)]; };
    const make = () => {
      if (hard < 0) return whole(0, 10);
      if (hard === 0) return whole(0, 30);
      if (hard === 1) return whole(100, 999);
      if (hard === 2) return decimal(3, rand(1, 2));
      const kind = rand(0, 3), minus = rand(0, 1) ? -1 : 1;
      const [value, text] = kind < 2 ? whole(1, 9) : kind === 2 || hard === 3 ? decimal(3, rand(1, hard === 3 ? 1 : 2)) : (([a, b]) => [a / b, `${a}/${b}`])(FRACTIONS[rand(0, FRACTIONS.length - 1)]);
      return [value * minus, minus < 0 ? `−${text}` : text];
    };
    while (seen.size < size) { const [value, text] = make(); if (![...seen.keys()].some(v => Math.abs(v - value) < 1e-9)) seen.set(value, text); }
    return shuffle([...seen].map(([value, text]) => ({ value, text, found: false })));
  }
  const lineRule = down => (down ? 'Tap the numbers from biggest to smallest.' : 'Tap the numbers from smallest to biggest.');
  function lineRow(row, note = '') {
    const down = row % 2 === 0;
    Object.assign(line, { row, down, tiles: lineNumbers(), order: [], note: `${note}${lineRule(down)}` });
  }
  function newLine() { line = { hearts: byHard(5, 4, 3), over: false }; lineRow(1); }
  function tapLine(i) {
    const tile = line.tiles[i];
    if (line.over || !tile || tile.found) return;
    const left = line.tiles.filter(t => !t.found), want = left.reduce((a, b) => ((b.value < a.value) !== line.down ? b : a));
    if (tile !== want) {
      line.hearts--;
      if (line.hearts) line.note = `Not ${tile.text} yet. Look for a ${line.down ? 'bigger' : 'smaller'} number.`;
      else { line.over = true; line.note = `Out of hearts. The next number was ${want.text}. Try again!`; }
      return;
    }
    tile.found = true;
    line.order.push(tile.text);
    if (left.length > 1) { line.note = `✓ ${tile.text} is right. What comes next?`; return; }
    if (line.row < ROWS) { lineRow(line.row + 1, '✓ Row done! '); return; }
    line.over = true;
    line.note = `🎉 You lined up all ${ROWS} rows!${won('Number line-up')}`;
  }
  const lineHtml = () => `<div class="gr-target"><span>Row ${line.row} of ${ROWS}</span><span role="img" aria-label="Hearts left: ${line.hearts}">${'❤️'.repeat(line.hearts) || '💔'}</span></div>
    <div class="gr-tiles">${line.tiles.map((tile, i) => `<button type="button" class="gr-tile ${tile.found ? 'found' : ''}" data-gr="lineup:${i}" ${tile.found || line.over ? 'disabled' : ''}>${tile.text}</button>`).join('')}</div>
    <p class="gr-line" translate="no">${line.order.join(line.down ? ' > ' : ' < ') || '…'}</p>
    <p class="gr-note" role="status">${line.note}</p>
    <button type="button" class="${line.over ? 'primary-btn' : 'secondary-btn'}" data-gr="new">${line.over ? 'Play again' : 'New numbers'}</button>`;
  room.add('lineup', ['📏', 'Number line-up', 'Tap the numbers in order.', newLine, lineHtml, (act, value) => { if (act === 'lineup') tapLine(Number(value)); }]);

  /* ---------- keys and swipes ---------- */
  document.addEventListener('keydown', event => {
    const game = document.querySelector('#app-content .gr-play') && room.current();
    if (!game || event.ctrlKey || event.metaKey || event.altKey || event.target.closest?.('input,textarea,select,dialog,[contenteditable]') || document.querySelector('dialog[open]')) return;
    let focus = '';
    if (game === 'merge' && /^Arrow/.test(event.key) && !merge.over) { focus = `slide:${event.key.slice(5).toLowerCase()}`; mergeMove(event.key.slice(5).toLowerCase()); }
    else if (game === 'sudoku' && !sudoku.over && /^[1-9]$/.test(event.key) && Number(event.key) <= sudoku.size) { focus = `square:${sudoku.pick}`; fillSudoku(Number(event.key)); }
    else if (game === 'sudoku' && !sudoku.over && /^(Backspace|Delete)$/.test(event.key)) { focus = `square:${sudoku.pick}`; fillSudoku(0); }
    else if (game === 'code' && !code.over && /^[1-6]$/.test(event.key)) addDigit(Number(event.key));
    else if (game === 'code' && !code.over && event.key === 'Backspace') code.guess = code.guess.slice(0, -1);
    else return;
    event.preventDefault();
    event.stopImmediatePropagation();
    render(focus);
  }, true);
  let from = null;
  document.addEventListener('pointerdown', event => { from = event.target.closest?.('.gr-merge') ? [event.clientX, event.clientY] : null; });
  document.addEventListener('pointerup', event => {
    if (!from) return;
    const dx = event.clientX - from[0], dy = event.clientY - from[1];
    from = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24 || room.current() !== 'merge') return;
    mergeMove(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up');
    render();
  });

  room.more = { squash, slide, makeSudoku, ways, score, state: () => ({ merge, sudoku, code, boss, memory, line }) };
})();
