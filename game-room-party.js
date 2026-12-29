// Two more games for the Game room: Balloon pop and Number detective. Load it after game-room-more.js.
(() => {
  const room = window.numoraGameRoom;
  if (!room) return;
  const { rand, shuffle, level, byHard, won } = room.tools;
  const pickOne = list => list[rand(0, list.length - 1)];
  const hearts = n => `<span role="img" aria-label="Hearts left: ${n}">${'❤️'.repeat(n) || '💔'}</span>`;
  const again = (over, text) => `<button type="button" class="${over ? 'primary-btn' : 'secondary-btn'}" data-gr="new">${over ? 'Play again' : text}</button>`;

  /* ---------- balloon pop: pop every balloon that equals the number ---------- */
  const ROUNDS = 3, COLORS = ['#c2335f', '#1f6fc4', '#1b7f4f', '#8a4fc7', '#b4530a', '#0b7a86'];
  let pop;
  const show = n => (n < 0 ? `−${-n}` : String(n));
  // A problem whose answer is exactly n.
  function problemFor(n) {
    const hard = level(), kinds = ['add'];
    if (hard >= 0) kinds.push('take');
    if (hard >= 1 && n > 3) for (let a = 2; a * 2 <= n; a++) if (n % a === 0) { kinds.push('times', 'times'); break; }
    if (hard >= 2 && n > 0) kinds.push('share');
    if (hard >= 3) kinds.push('mix', 'mix');
    const kind = pickOne(kinds);
    if (kind === 'take') { const b = rand(1, hard < 1 ? 5 : 15); return `${show(n + b)} − ${b}`; }
    if (kind === 'times') { const a = pickOne(Array.from({ length: n }, (_, i) => i + 1).filter(a => a > 1 && a < n && n % a === 0)); return `${a} × ${n / a}`; }
    if (kind === 'share') { const b = rand(2, 9); return `${n * b} ÷ ${b}`; }
    if (kind === 'mix') { const a = rand(2, 9), b = rand(2, 9), rest = n - a * b; return rest ? `${a} × ${b} ${rest > 0 ? '+' : '−'} ${Math.abs(rest)}` : `${a} × ${b}`; }
    if (n < 0 || (hard >= 3 && rand(0, 1))) { const b = rand(1, 12); return `${show(n - b)} + ${b}`; }
    const a = rand(0, n);
    return `${a} + ${n - a}`;
  }
  const popRule = target => `Pop every balloon that equals ${show(target)}.`;
  function popRound(round, note = '') {
    const hard = level(), target = hard < 0 ? rand(3, 9) : hard === 0 ? rand(6, 15) : hard === 1 ? rand(10, 40) : hard === 2 ? rand(12, 72) : pickOne([rand(-12, -2), rand(6, 36), rand(6, 36)]);
    const seen = new Set(), balloons = [], right = rand(3, 4);
    for (let i = 0; i < 9; i++) {
      let value = target, text;
      do {
        if (i >= right) { value = target + pickOne([-10, -3, -2, -1, 1, 2, 3, 10]); if (value < 0 && hard < 3) value = target + rand(1, 3); }
        text = problemFor(value);
      } while (seen.has(text));
      seen.add(text);
      balloons.push({ text, value, popped: false });
    }
    Object.assign(pop, { round, target, balloons: shuffle(balloons).map((b, i) => ({ ...b, color: COLORS[(i + round) % COLORS.length] })), note: `${note}${popRule(target)}` });
  }
  function newPop() { pop = { hearts: byHard(5, 4, 3), over: false }; popRound(1); }
  function popAt(i) {
    const balloon = pop.balloons[i];
    if (pop.over || !balloon || balloon.popped) return;
    if (balloon.value !== pop.target) {
      pop.hearts--;
      pop.over = !pop.hearts;
      pop.note = `${balloon.text} = ${show(balloon.value)}, not ${show(pop.target)}.${pop.over ? ' Out of hearts. Try again!' : ''}`;
      return;
    }
    balloon.popped = true;
    const left = pop.balloons.filter(b => !b.popped && b.value === pop.target).length;
    if (left) { pop.note = `💥 Pop! ${left === 1 ? '1 more to find.' : `${left} more to find.`}`; return; }
    if (pop.round < ROUNDS) { popRound(pop.round + 1, '🎈 Round done! '); return; }
    pop.over = true;
    pop.note = `🎉 You popped them all!${won('Balloon pop')}`;
  }
  const popHtml = () => `<div class="gr-target"><span>Round ${pop.round} of ${ROUNDS}</span><strong translate="no">= ${show(pop.target)}</strong>${hearts(pop.hearts)}</div>
    <div class="gr-balloons">${pop.balloons.map((b, i) => (b.popped ? '<span class="gr-popped" aria-hidden="true">💥</span>' : `<button type="button" class="gr-balloon" translate="no" style="--b:${b.color}" data-gr="balloon:${i}" ${pop.over ? 'disabled' : ''}>${b.text}</button>`)).join('')}</div>
    <p class="gr-note" role="status">${pop.note}</p>
    ${again(pop.over, 'New balloons')}`;
  room.add('balloon', ['🎉', 'Balloon pop', 'Pop the balloons that equal the number.', newPop, popHtml, (act, value) => { if (act === 'balloon') popAt(Number(value)); }]);

  /* ---------- number detective: use the clues to find the secret number ---------- */
  const CASES = 3;
  let sleuth;
  const digits = n => String(n).split('').map(Number);
  const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  // Clues that are true for n: [text, test].
  function cluesFor(n, max) {
    const hard = level(), step = max <= 20 ? 1 : max <= 50 ? 2 : 10;
    const more = Math.max(0, n - rand(1, 4) * step), less = n + rand(1, 4) * step, list = [[`It is more than ${more}.`, x => x > more], [`It is less than ${less}.`, x => x < less]];
    const last = n % 10, sum = digits(n).reduce((a, b) => a + b, 0);
    list.push([`Its last digit is ${last}.`, x => x % 10 === last]);
    if (hard < 0) { list.push(n > 9 ? ['It has two digits.', x => x > 9] : ['It has one digit.', x => x < 10]); return list; }
    list.push(n % 2 ? ['It is odd.', x => x % 2 === 1] : ['It is even.', x => x % 2 === 0]);
    if (n > 9) list.push([`Its digits add up to ${sum}.`, x => digits(x).reduce((a, b) => a + b, 0) === sum]);
    if (hard >= 1) [3, 4, 5, 6, 7, 9].filter(k => n % k === 0).forEach(k => list.push([`You can divide it by ${k} with nothing left over.`, x => x % k === 0]));
    if (hard >= 2) {
      list.push(isPrime(n) ? ['It is a prime number.', isPrime] : ['It is not a prime number.', x => !isPrime(x)]);
      if (Number.isInteger(Math.sqrt(n))) list.push(['It is a square number.', x => Number.isInteger(Math.sqrt(x))]);
    }
    return list;
  }
  function makeCase() {
    const hard = level(), max = hard < 0 ? 20 : hard === 0 ? 50 : hard === 1 ? 100 : 200;
    for (;;) {
      const near = new Set(), start = rand(1, max - 19);
      // Numbers close to each other make the clues matter.
      while (near.size < 9) near.add(rand(start, Math.min(max, start + (hard < 0 ? 19 : 45))));
      const tiles = shuffle([...near]), secret = tiles[0];
      let left = tiles, clues = [];
      for (const clue of shuffle(cluesFor(secret, max))) {
        const next = left.filter(clue[1]);
        if (next.length === left.length) continue;
        clues.push(clue);
        left = next;
        if (left.length === 1) break;
      }
      // Leave out a clue when the others already find the number without it.
      for (const clue of [...clues]) { const rest = clues.filter(c => c !== clue); if (tiles.filter(n => rest.every(c => c[1](n))).length === 1) clues = rest; }
      if (left.length === 1 && clues.length >= 2 && clues.length <= 4) return { secret, clues, tiles: tiles.sort((a, b) => a - b).map(n => ({ n, out: false })) };
    }
  }
  const caseRule = 'Which number fits every clue?';
  function newSleuth() { sleuth = { round: 1, hearts: byHard(5, 4, 3), over: false, note: caseRule, ...makeCase() }; }
  function accuse(i) {
    const tile = sleuth.tiles[i];
    if (sleuth.over || !tile || tile.out) return;
    if (tile.n !== sleuth.secret) {
      tile.out = true;
      sleuth.hearts--;
      sleuth.over = !sleuth.hearts;
      sleuth.note = sleuth.over ? `Out of hearts. The secret number was ${sleuth.secret}. Try again!` : `${tile.n} doesn’t fit clue ${sleuth.clues.findIndex(c => !c[1](tile.n)) + 1}.`;
      return;
    }
    if (sleuth.round < CASES) { Object.assign(sleuth, { round: sleuth.round + 1, note: `✓ Yes, it was ${tile.n}! ${caseRule}` }, makeCase()); return; }
    sleuth.over = true;
    sleuth.note = `🎉 You solved all ${CASES} cases!${won('Number detective')}`;
  }
  const sleuthHtml = () => `<div class="gr-target"><span>Case ${sleuth.round} of ${CASES}</span>${hearts(sleuth.hearts)}</div>
    <ol class="gr-clues">${sleuth.clues.map(c => `<li>${c[0]}</li>`).join('')}</ol>
    <div class="gr-tiles gr-suspects" translate="no">${sleuth.tiles.map((t, i) => `<button type="button" class="gr-tile ${t.out ? 'out' : ''} ${sleuth.over && t.n === sleuth.secret ? 'found' : ''}" data-gr="accuse:${i}" ${t.out || sleuth.over ? 'disabled' : ''}>${t.n}</button>`).join('')}</div>
    <p class="gr-note" role="status">${sleuth.note}</p>
    ${again(sleuth.over, 'New case')}`;
  room.add('detective', ['🕵️', 'Number detective', 'Use the clues to find the secret number.', newSleuth, sleuthHtml, (act, value) => { if (act === 'accuse') accuse(Number(value)); }]);

  room.party = { state: () => ({ pop, sleuth }), makeCase, problemFor };
})();
