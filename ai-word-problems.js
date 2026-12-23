// Everyday word problems with two or three numbers. Mostly used when the main solver isn't sure,
// and it says nothing unless the words clearly show what to do.
(() => {
  if (typeof answer !== 'function') return;
  const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, twenty: 20, dozen: 12 };
  const tidy = n => String(Number(n.toFixed(4)));
  const reply = (know, why, sum, value, extra = '') => `Let’s solve this word problem step by step:\n\n1. What we know: ${know}\n2. ${why}\n3. ${sum} = ${value}${extra}\n\nAnswer: **${value}**.`;

  // ---------- three numbers ----------
  const NUM = /\$?(\d+(?:\.\d+)?)/g;
  const LOSE = /\b(gives?|gave|lost|loses?|ate|eats?|sold|sells?|spends?|spent|used|uses|broke|breaks?|flew|flies|took|takes|dropped|drops|threw|left the|leave|leaves|popped|donated?|donates|rotten|got off|gets? off|away|melted|died|(?:go|goes|went) home)\b/;
  const GAIN = /\b(gets?|got|found|finds?|buys?|bought|more|another|earns?|earned|receives?|received|picks?|picked|adds?|added|joins?|joined|collects?|collected|makes?|made|wins?|won|saves?|saved|arrived?|came|got on)\b/;
  const EACH = /\b(each|every|per|apiece)\b|\b(?:a|an) (?:day|week|hour|minute|night)\b/;
  function solveThree(q) {
    if (/[%=:\/]|\btwice|half|double|triple|times (?:as|more)|\bthan\b|\bfewer\b|average|percent/.test(q)) return null;
    const box = q.match(/(\d+)(?: ?\w+)? (?:by|x|×) (\d+)(?: ?\w+)? (?:by|x|×) (\d+)/);
    if (box) {
      if (!/\bvolume\b|\bhow much (?:space|water|sand|can)/.test(q)) return null;
      const [a, b, c] = box.slice(1).map(Number);
      return write([`Multiply the length by the width: ${a} × ${b} = ${a * b}.`, `Multiply by the height: ${a * b} × ${c} = ${a * b * c}.`], String(a * b * c));
    }
    const asks = q.match(/[^.?!,]*\bhow (?:many|much|far)\b[^.?!]*/)?.[0];
    if (!asks || /\d/.test(asks)) return null;
    const money = /\$\d/.test(q) && /how much/.test(asks) ? '$' : '', story = q.replace(asks, ' . ');
    // One idea at a time: "she ate 3", "4 bags with 6 apples each"
    const parts = story.split(/[.!?;,]|\b(?:and then|then|but|and|after that)\b(?=[^.!?;,]*\d)/).filter(part => /\d/.test(part));
    const terms = [], steps = [], show = n => tidy(n);
    let sharing = 0;
    for (const part of parts) {
      const n = [...part.matchAll(NUM)].map(m => Number(m[1])), last = terms[terms.length - 1];
      if (n.length > 2) return null;
      const lose = LOSE.test(part), gain = GAIN.test(part);
      if (n.length === 2) {
        if (!EACH.test(part) && !/\b(?:bags?|boxes|packs?|rows?|bunches|groups?|teams?|jars?|baskets?|cartons?|plates?|shelves|stacks?) (?:of|with) \d/.test(part) && !/\bfor \d+ (?:days|weeks|hours|minutes|nights)\b/.test(part)) return null;
        steps.push(`Equal groups, so multiply: ${show(n[0])} × ${show(n[1])} = ${show(n[0] * n[1])}.`);
        terms.push({ n: n[0] * n[1], lose, gain, made: true });
      } else if (/\b(shares?|shared|split|splits|divides?|divided|equally|evenly)\b/.test(part)) {
        if (sharing) return null;
        sharing = n[0];
      } else if (EACH.test(part) && last && !last.made && !/\d+ (?:\w+ )?more/.test(part)) {
        steps.push(`Equal groups, so multiply: ${show(last.n)} × ${show(n[0])} = ${show(last.n * n[0])}.`);
        Object.assign(last, { n: last.n * n[0], lose: last.lose || lose, gain: last.gain || gain, made: true });
      } else if (last?.each && !last.made && !/\$/.test(part)) {
        // "Tickets cost $6 each. I bought 3"
        steps.push(`Equal groups, so multiply: ${show(last.n)} × ${show(n[0])} = ${show(last.n * n[0])}.`);
        Object.assign(last, { n: last.n * n[0], made: true });
      } else terms.push({ n: n[0], lose, gain, each: EACH.test(part) });
    }
    if (!terms.length || parts.reduce((sum, part) => sum + part.match(NUM).length, 0) !== 3) return null;
    const rest = terms.slice(1), wantsAll = /\b(in all|altogether|total|combined|all together)\b/.test(asks), wantsLeft = /\b(left|remain|remaining|still|now)\b/.test(asks);
    const wantsChange = /\bchange\b/.test(asks), wantsCost = /\b(spend|spent|cost|pay|paid)\b/.test(asks);
    let list = terms.map((term, i) => ({ n: term.n, sign: i && term.lose ? -1 : 1 }));
    if (wantsChange) {
      const paid = terms.length === 2 && parts.findIndex(part => /\b(paid|pays?|gives?|gave|had|has|with a?)\b/.test(part));
      if (terms.length !== 2 || paid < 0) return null;
      const [high, low] = [...terms].sort((x, y) => y.n - x.n);
      list = [{ n: high.n, sign: 1 }, { n: low.n, sign: -1 }];
    } else if (wantsLeft && money && rest.length && rest.every(term => term.lose || /\b(buys?|bought|costs?)\b/.test(q))) list = terms.map((term, i) => ({ n: term.n, sign: i ? -1 : 1 }));
    else if (/\bleft|remain/.test(asks)) { if (!rest.some(term => term.lose)) return null; }
    else if (wantsAll || wantsCost) {
      const lost = terms.filter(term => term.lose).length;
      // "Sam ate 3, Jo ate 4 and Max ate 5. How many in all?" adds them; a mix isn't clear enough.
      if (lost && lost !== terms.length && !(wantsCost && !/\b(had|has|left)\b/.test(q))) return null;
      list = terms.map(term => ({ n: term.n, sign: 1 }));
    } else if (!sharing && !(wantsLeft || /\b(have|has|are there|is there)\b/.test(asks) && rest.length && rest.every(term => term.lose || term.gain))) return null;
    if (sharing && !/\beach\b|\bper\b|\bevery\b/.test(asks)) return null;
    if (!sharing && /\beach\b|\bper\b|\bevery\b/.test(asks)) return null;
    let sum = list[0].n;
    for (const { n, sign } of list.slice(1)) {
      const next = sum + sign * n;
      if (next < 0) return null;
      steps.push(`${sign < 0 ? 'Take away' : 'Add'}: ${show(sum)} ${sign < 0 ? '−' : '+'} ${show(n)} = ${show(next)}.`);
      sum = next;
    }
    if (sharing) {
      const whole = !money && Number.isInteger(sum) && sum % sharing, each = whole ? Math.floor(sum / sharing) : sum / sharing;
      steps.push(`Share equally, so divide: ${show(sum)} ÷ ${show(sharing)} = ${show(each)}${whole ? `, with ${sum % sharing} left over` : ''}.`);
      sum = each;
    }
    return steps.length ? write(steps, money + show(sum)) : null;
  }
  const write = (steps, value) => `Let’s solve this word problem step by step:\n\n${steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nAnswer: **${value}**.`;

  function solve(question) {
    let q = String(question).toLowerCase().replace(/[’]/g, "'").replace(/(\d),(?=\d{3}\b)/g, '$1');
    q = q.replace(/\b(?:a )?dozen\b/g, '12').replace(/\b(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty)\b/g, w => WORDS[w]);
    const found = [...q.matchAll(/\$?(\d+(?:\.\d+)?)/g)];
    if (found.length === 3) return solveThree(q);
    if (found.length !== 2 || /[%=]|\d\s*\/\s*\d|\btwice|half|double|triple|times (?:as|more)/.test(q)) return null;
    const [a, b] = found.map(m => Number(m[1])), money = found.some(m => m[0][0] === '$') ? '$' : '';
    const sides = q.match(/(\d+(?:\.\d+)?)(?: ?\w+)? (?:by|x|×) (\d+(?:\.\d+)?)/);
    if (sides && /rectangle|rectangular|garden|room|yard|field|floor|rug|wall|poster|\barea\b|\bperimeter\b/.test(q)) {
      if (/\bperimeter|\bfence|around\b/.test(q)) return reply(`the sides are ${tidy(a)} and ${tidy(b)}.`, 'Perimeter is the distance around, so add all four sides.', `2 × (${tidy(a)} + ${tidy(b)})`, tidy(2 * (a + b)));
      if (/\barea\b/.test(q)) return reply(`the sides are ${tidy(a)} and ${tidy(b)}.`, 'Area is length times width.', `${tidy(a)} × ${tidy(b)}`, tidy(a * b));
    }
    const asks = q.match(/[^.?!]*\bhow (?:many|much|old|far|long|tall)\b[^.?!]*/)?.[0] || '';
    if (!asks) return null;
    const know = `the numbers are ${tidy(a)} and ${tidy(b)}.`, big = Math.max(a, b), small = Math.min(a, b);
    const plus = why => reply(know, why, `${tidy(a)} + ${tidy(b)}`, money + tidy(a + b));
    const minus = why => reply(know, why, `${tidy(big)} − ${tidy(small)}`, money + tidy(big - small));

    if (/\bchange\b/.test(asks) && /\b(costs?|bought|buys?|paid|pays?|spent)\b/.test(q)) return minus('Change is what you paid minus the cost.');
    // Sharing: 20 coins, 4 friends, how many each?
    const divvy = !/\b(each|every|per)\b/.test(q.replace(asks, '')) && /\b(?:at|on|in|for|does|will|did|should|can) each\b/.test(asks);
    if (divvy || /\b(shares?|shared|split|splits|divides?|divided|equally|evenly|equal (?:groups|rows|teams|piles))\b/.test(q) && /\beach|\bper\b|every|equal/.test(q)) {
      if (!small) return null;
      const left = big % small, each = Number.isInteger(big) && Number.isInteger(small) && left && !money;
      return reply(know, 'Sharing equally means divide.', `${tidy(big)} ÷ ${tidy(small)}`, money + (each ? Math.floor(big / small) : tidy(big / small)), each ? `, with ${left} left over` : '');
    }
    // Ages and sizes: 4 years younger, 3 inches taller
    const step = q.match(/(\d+(?:\.\d+)?) (?:\w+ )?(younger|shorter|older|taller|longer|heavier|lighter)\b/);
    if (step && Number(step[1]) === b && /\bhow (?:old|tall|long|many|much)\b/.test(asks) && !/how much|than/.test(asks)) {
      const less = /younger|shorter|lighter/.test(step[2]);
      return less ? (a < b ? null : reply(know, `“${step[2]}” means the number is smaller, so subtract.`, `${tidy(a)} − ${tidy(b)}`, tidy(a - b))) : plus(`“${step[2]}” means the number is bigger, so add.`);
    }
    // How many more does one have than the other?
    if (/\bhow (?:many|much) (?:more|fewer|less|older|taller|longer|farther|further|heavier)\b/.test(asks)) return minus('Finding how much bigger one number is means subtract.');
    // "He has 3 more than Jim. How many does Jim have?"
    const than = q.match(/(\w+) (?:has|have|had|got|scored|read|ate|found|made|picked|collected) (\d+(?:\.\d+)?) (more|fewer|less)\b[^.?!]*\bthan (\w+)/);
    if (than && Number(than[2]) === b) {
      const [, who, , way, other] = than, askedOther = new RegExp(`\\b${other}\\b`).test(asks) && !/^(him|her|them|me|that)$/.test(other), askedWho = new RegExp(`\\b${who}\\b`).test(asks);
      if (askedOther === askedWho) return null;
      const up = askedWho ? way === 'more' : way !== 'more';
      return up ? plus('The one we want is bigger, so add.') : a < b ? null : reply(know, 'The one we want is smaller, so subtract.', `${tidy(a)} − ${tidy(b)}`, money + tidy(a - b));
    }
    if (/\bthan\b/.test(q)) return null;
    // Groups the same size: 12 eggs in a box, 5 boxes
    const takes = /\b(gives?|gave|lost|loses?|ate|eats?|sold|sells?|spends?|spent|left|remain|used|uses|broke|flew|away|took|takes)\b/.test(q);
    const group = /\b(each|every|per|apiece)\b/.test(q) || /\b(?:a|an|one) \w+(?: \w+)? (?:holds?|has|costs?|contains?|fits?|seats?|weighs?|is|takes?)\b/.test(q) && /\bin\b|\bdo\b|\bfor\b|\bwill\b|\bof\b/.test(asks);
    if (group && !takes && !/\beach\b|\bper\b|\bevery\b/.test(asks)) {
      return reply(know, 'The groups are all the same size, so multiply.', `${tidy(a)} × ${tidy(b)}`, money + tidy(a * b));
    }
    if (group) return null;
    if (takes && !divvy && a >= b && /\b(left|remain|remaining|still)\b/.test(asks) && /\b(gives?|gave|lost|loses?|ate|eats?|sold|sells?|spent|used|broke|flew|took)\b/.test(q)) return minus('Some were taken away, so subtract.');
    if (/\b(bought|buys?|paid|pays?)\b/.test(q) && /\b(spend|spent|cost|pay|paid)\b/.test(asks) && (q.match(/\$\d/g) || []).length === 2 && !/\b(had|has|change|left|discount|off|coupon)\b/.test(q)) return plus('We want the cost of everything together, so add.');
    // 2 weeks and 3 days can't just be added.
    const units = ['weeks?', 'days?', 'months?', 'years?', 'hours?', 'minutes?', 'seconds?', 'f(?:oo|ee)t', 'inch(?:es)?', 'yards?', 'miles?', 'pounds?', 'ounces?', 'meters?', 'centimeters?'].filter(w => new RegExp(`\\d ?${w}\\b`).test(q));
    if (units.length > 1) return null;
    // Two parts of one total
    if (!takes && (/\b(in all|altogether|in total|total|combined|both|all together)\b/.test(asks) || /\band (?:then )?(?:\w+ ){0,3}\$?\d/.test(q) && /\bhow (?:many|much|far)\b[^?]*\b(?:did|does|do|are|were|has|have|is)\b/.test(asks))) return plus('We want everything together, so add.');
    return null;
  }

  const normalAnswer = answer;
  answer = (question, history) => {
    const usual = normalAnswer(question, history), mine = solve(question);
    // The main solver sometimes chats about a word like "Mom", or multiplies when it should share.
    // It also stops after two numbers, so three-number stories are always done here.
    return mine && (mine.includes('What we know') === false || !/Answer:/.test(usual) || /means divide|Change is/.test(mine)) ? mine : usual;
  };
  window.numoraWordProblems = solve;
})();
