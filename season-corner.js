/* Season corner on My learning: a buddy, a countdown, a question of the day and a sticker book,
   plus a season burst for right answers. Everything follows the season theme and hides when it is off. */
(() => {
  const content = document.querySelector('#app-content');
  if (!content) return;

  const KEY = 'numoraSeasonBook'; // { got: { winter: 2, ... }, days: { winter: day last answered, ... }, full: seasons answered when already complete }
  const ORDER = ['winter', 'spring', 'summer', 'fall'];
  const SEASONS = {
    winter: {
      name: 'Winter', icon: '❄️', burst: ['❄️', '❄️', '⛄', '✨'], one: '⛄', things: 'snowmen', items: 'snowballs', pack: 'buckets',
      buddy: ['⛄', 'Flurry'],
      says: ['What do snowmen eat for breakfast? Frosted flakes!', 'Most snowflakes have six sides. That’s a hexagon!', 'What do you call a snowman in July? A puddle!', 'Snow looks white, but the tiny ice crystals in it are clear.', 'What falls in winter but never gets hurt? Snow!', 'The first day of winter has the least daylight of the whole year.', 'How does a snowman get around? On an icicle!', 'Penguins can’t fly, but they are great swimmers.', 'What do you call an old snowman? Water!', 'Ice floats because it is less dense than water.', 'What do you get when you cross a snowman and a dog? Frostbite!', 'Polar bears have black skin under their fur.'],
      stickers: [['⛄', 'Snowman'], ['🐧', 'Penguin'], ['🧣', 'Scarf'], ['🛷', 'Sled'], ['☕', 'Hot cocoa'], ['🎿', 'Skis']]
    },
    spring: {
      name: 'Spring', icon: '🌸', burst: ['🌸', '🌷', '🌼', '🦋'], one: '🌷', things: 'tulips', items: 'seeds', pack: 'flower pots',
      buddy: ['🐝', 'Buzzy'],
      says: ['What flower grows on your face? Tulips!', 'Honeybees build their honeycomb out of hexagons.', 'Can February March? No, but April May!', 'On the first day of spring, day and night are almost the same length.', 'What does a bee use to fix its hair? A honeycomb!', 'Lots of flowers have 3, 5 or 8 petals. Look for them outside!', 'What do you call a bee that can’t make up its mind? A maybe!', 'Butterflies taste with their feet.', 'What goes up when the rain comes down? An umbrella!', 'A rainbow is really a full circle, but the ground hides part of it.', 'Why are frogs so happy? They eat whatever bugs them!', 'Some ladybugs have lots of spots, and some have none at all.'],
      stickers: [['🌷', 'Tulip'], ['🐝', 'Bee'], ['🦋', 'Butterfly'], ['🐣', 'Chick'], ['🌈', 'Rainbow'], ['🐞', 'Ladybug']]
    },
    summer: {
      name: 'Summer', icon: '☀️', burst: ['☀️', '🍦', '🌴', '✨'], one: '🍦', things: 'ice creams', items: 'seashells', pack: 'pails',
      buddy: ['🦀', 'Sandy'],
      says: ['Why don’t crabs share? Because they’re shellfish!', 'Crabs have ten legs, if you count the claws.', 'Why did the teacher wear sunglasses? Because the class was so bright!', 'More than one million Earths could fit inside the Sun.', 'What do elephants wear to the beach? Swimming trunks!', 'The first day of summer has the most daylight of the whole year.', 'Why did the Sun go to school? To get brighter!', 'Dolphins are mammals, so they come up to breathe air.', 'What kind of tree fits in your hand? A palm tree!', 'A watermelon is about 92% water.', 'What do you call a fish with no eye? Fsh!', 'Sunlight takes about 8 minutes to reach Earth.'],
      stickers: [['🍦', 'Ice cream'], ['🐬', 'Dolphin'], ['🍉', 'Watermelon'], ['🐚', 'Seashell'], ['🌴', 'Palm tree'], ['🌞', 'Sunshine']]
    },
    fall: {
      name: 'Fall', icon: '🍂', burst: ['🍂', '🍁', '🎃', '🌰'], one: '🎃', things: 'pumpkins', items: 'acorns', pack: 'baskets',
      buddy: ['🐿️', 'Nutmeg'],
      says: ['How do you fix a broken pumpkin? With a pumpkin patch!', 'Leaves turn yellow and orange when their green color fades away.', 'What did the tree say to the wind? Leaf me alone!', 'Squirrels hide nuts in the fall so they can eat them in winter.', 'What do you get when you divide a pumpkin’s circumference by its diameter? Pumpkin pi!', 'On the first day of fall, day and night are almost the same length.', 'Why did the scarecrow win a prize? He was outstanding in his field!', 'Owls can turn their heads about three quarters of the way around.', 'How do trees get on the computer? They log in!', 'Apples float because about a quarter of an apple is air.', 'What is a tree’s favorite drink? Root beer!', 'Pumpkins are fruits, because they have seeds inside.'],
      stickers: [['🎃', 'Pumpkin'], ['🍁', 'Maple leaf'], ['🦉', 'Owl'], ['🍎', 'Apple'], ['🌰', 'Chestnut'], ['🦔', 'Hedgehog']]
    }
  };
  const TOTAL = ORDER.reduce((n, s) => n + SEASONS[s].stickers.length, 0);

  const season = () => SEASONS[document.body.dataset.season] ? document.body.dataset.season : '';
  const grade = () => localStorage.getItem('numoraGrade') || 'Pre-K';
  const today = () => localDateKey();
  function book() {
    let v = {};
    try { v = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch {}
    const got = {}, days = {}; // day and won come from the first version, which gave one sticker a day in all
    ORDER.forEach(s => { got[s] = Math.min(SEASONS[s].stickers.length, Math.max(0, Math.floor(Number(v.got?.[s]) || 0))); days[s] = String(v.days?.[s] || (v.won === s && v.day) || ''); });
    return { got, days, full: Array.isArray(v.full) ? v.full.filter(s => SEASONS[s]) : [] };
  }

  /* ---------- countdown: the same start dates as seasonal-theme.js ---------- */
  function countdown(date = new Date()) {
    const at = (y, m, d) => Date.UTC(y, m - 1, d), y = date.getFullYear(), now = at(y, date.getMonth() + 1, date.getDate());
    const starts = [[at(y - 1, 12, 21), 'winter'], [at(y, 3, 20), 'spring'], [at(y, 6, 21), 'summer'], [at(y, 9, 22), 'fall'], [at(y, 12, 21), 'winter'], [at(y + 1, 3, 20), 'spring']];
    const i = starts.findIndex(s => s[0] > now), [from] = starts[i - 1], [to, next] = starts[i];
    return { next, days: Math.round((to - now) / 864e5), done: Math.round((now - from) / (to - from) * 100) };
  }

  /* ---------- question of the day: the same all day, and made for the learner's grade ---------- */
  function question(s, g, day) {
    let seed = 7;
    for (const c of `${day}|${g}|${s}`) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
    const n = (min, max) => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return min + Math.floor(seed / 4294967296 * (max - min + 1)); };
    const { one, things, items, pack } = SEASONS[s], level = g === 'Pre-K' ? -1 : g === 'Kindergarten' ? 0 : g === 'College' ? 13 : Number(g.replace(/\D/g, '')) || 0;
    if (level <= 0) { const a = level < 0 ? n(2, 6) : n(5, 10); return { q: `How many ${things} do you see?`, show: one.repeat(a), a, hint: 'Point to each one as you count.', why: `There are ${a} ${things}.` }; }
    if (level === 1) { const a = n(3, 9), b = n(2, 9); return { q: `You find ${a} ${items}. Then you find ${b} more. How many do you have?`, a: a + b, hint: `Start at ${a} and count up ${b} more.`, why: `${a} + ${b} = ${a + b}` }; }
    if (level === 2) { const a = n(41, 90), b = n(12, 38); return { q: `There are ${a} ${items}. ${b} of them get lost. How many are left?`, a: a - b, hint: `Take ${b} away from ${a}.`, why: `${a} − ${b} = ${a - b}` }; }
    if (level === 3) { const a = n(3, 9), b = n(4, 9); return { q: `You have ${a} ${pack} with ${b} ${items} in each one. How many ${items} is that?`, a: a * b, hint: `Think of ${a} groups of ${b}.`, why: `${a} × ${b} = ${a * b}` }; }
    if (level === 4) { const a = n(12, 24), b = n(4, 9), c = n(5, 20); return { q: `You fill ${b} ${pack} with ${a} ${items} each. Then you give away ${c} ${items}. How many are left?`, a: a * b - c, hint: 'Multiply first. Then subtract.', why: `${b} × ${a} = ${a * b}, and ${a * b} − ${c} = ${a * b - c}` }; }
    if (level === 5) { const each = n(12, 25), b = n(4, 9), c = n(2, 3); return { q: `${each * b} ${items} are shared equally between ${b} ${pack}. How many ${items} are in ${c} of the ${pack}?`, a: each * c, hint: `First find how many are in one: ${each * b} ÷ ${b}.`, why: `${each * b} ÷ ${b} = ${each}, and ${each} × ${c} = ${each * c}` }; }
    if (level === 6) { const p = 5 * n(3, 15), t = 20 * n(4, 12); return { q: `You collect ${t} ${items}. ${p}% of them are tiny. How many are tiny?`, a: p * t / 100, hint: `${p}% means ${p} out of every 100.`, why: `${p}% of ${t} = ${p * t / 100}` }; }
    if (level === 7) { const u = n(3, 9), k = n(3, 6), j = k + n(3, 9); return { q: `${k} ${pack} cost $${u * k}. At the same price, how many dollars do ${j} ${pack} cost?`, a: u * j, hint: 'Find the price of one first.', why: `$${u * k} ÷ ${k} = $${u} each, and ${j} × $${u} = $${u * j}` }; }
    if (level === 8) { const x = n(6, 15), m = n(3, 9), b = n(4, 25); return { q: `${m} ${pack} each hold x ${items}. With ${b} extra ${items}, there are ${m * x + b} in all. What is x?`, a: x, hint: `Solve ${m}x + ${b} = ${m * x + b}.`, why: `${m}x = ${m * x}, so x = ${x}` }; }
    if (level <= 10) { const a = n(3, 12), d = n(2, 7), t = n(8, 14), last = a + (t - 1) * d; return { q: `You find ${a} ${items} on day 1, and ${d} more each day than the day before. How many do you find in all after ${t} days?`, a: t * (a + last) / 2, hint: 'It’s an arithmetic series: days × (first + last) ÷ 2.', why: `Day ${t} is ${last}, and ${t} × (${a} + ${last}) ÷ 2 = ${t * (a + last) / 2}` }; }
    const a = n(2, 9), t = n(6, 9);
    return { q: `You find ${a} ${items} on day 1, and twice as many each day as the day before. How many do you find in all after ${t} days?`, a: a * (2 ** t - 1), hint: 'It’s a geometric series: first × (2ⁿ − 1).', why: `${a} × (2^${t} − 1) = ${a} × ${2 ** t - 1} = ${a * (2 ** t - 1)}` };
  }

  /* ---------- the corner ---------- */
  const says = {};
  const row = (s, got) => `<div class="sc-stickers" role="list" aria-label="${SEASONS[s].name} stickers">${SEASONS[s].stickers.map(([icon, name], i) => `<span role="listitem" class="${i < got ? 'got' : ''}" title="${i < got ? name : 'Not won yet'}" aria-label="${i < got ? name : 'Not won yet'}">${i < got ? icon : '?'}</span>`).join('')}</div>`;

  function questionHtml(s, b) {
    const set = SEASONS[s];
    if (b.days[s] === today()) {
      const [icon, name] = b.got[s] && !b.full.includes(s) ? set.stickers[b.got[s] - 1] : ['🌟', ''];
      return `<div class="sc-won"><span aria-hidden="true">${icon}</span><p role="status"><strong>Correct!${name ? ` You won the ${name} sticker.` : ' Great work.'}</strong> ${ORDER.some(x => b.days[x] !== today() && b.got[x] < SEASONS[x].stickers.length) ? 'Pick another season at the top to win its sticker too!' : 'Come back tomorrow for new questions.'}</p></div>`;
    }
    const item = question(s, grade(), today());
    return `<p>${item.q}</p>${item.show ? `<p class="sc-count" aria-label="${set.things} to count">${item.show}</p>` : ''}
      <form class="sc-form"><input inputmode="numeric" autocomplete="off" maxlength="12" aria-label="Your answer" placeholder="Your answer"><button class="primary-btn" type="submit">Check</button></form>
      <p class="sc-note" role="status">${b.got[s] < set.stickers.length ? 'Get it right to win a sticker!' : `You have every ${set.name} sticker!`}</p>`;
  }

  function show() {
    const grid = content.querySelector('.dashboard-grid'), old = content.querySelector('.season-corner'), s = season();
    if (!grid?.querySelector('.continue-card') || !s) { old?.remove(); return; }
    const b = book(), look = [s, grade(), today(), localStorage.getItem(KEY)].join('|');
    if (old?.dataset.look === look) return;
    const set = SEASONS[s], c = countdown(), next = SEASONS[c.next], total = ORDER.reduce((n, x) => n + b.got[x], 0), wasOpen = old?.querySelector('details')?.open;
    const corner = document.createElement('div');
    corner.className = 'season-corner';
    corner.dataset.look = look;
    corner.innerHTML = `
      <section class="card"><h3>${set.icon} ${set.name} buddy</h3>
        <div class="sc-buddy"><button type="button" data-sc-buddy aria-label="Ask ${set.buddy[1]} for a joke or a fact">${set.buddy[0]}</button><p role="status">Hi, I’m ${set.buddy[1]}! Tap me for a joke or a fact.</p></div>
        <div class="sc-days"><strong>${c.days}</strong><span>day${c.days === 1 ? '' : 's'} until ${next.name.toLowerCase()} ${next.icon}</span></div><div class="sc-bar" aria-hidden="true"><span style="width:${c.done}%"></span></div></section>
      <section class="card"><h3>${set.icon} Question of the day</h3>${questionHtml(s, b)}</section>
      <section class="card"><h3>📖 Sticker book</h3>${row(s, b.got[s])}<p class="sc-note">${total} of ${TOTAL} stickers</p>
        <details${wasOpen ? ' open' : ''}><summary>See all seasons</summary>${ORDER.filter(x => x !== s).map(x => `<h4>${SEASONS[x].icon} ${SEASONS[x].name}</h4>${row(x, b.got[x])}`).join('')}</details></section>`;
    if (old) old.replaceWith(corner); else grid.after(corner);
    // Other scripts add their cards in the same spot, so move back up next to the first lesson.
    setTimeout(() => { if (corner.isConnected && grid.nextElementSibling !== corner) grid.after(corner); });
  }

  content.addEventListener('click', event => {
    const button = event.target.closest?.('[data-sc-buddy]');
    if (!button) return;
    const s = season(), list = SEASONS[s]?.says;
    if (!list) return;
    says[s] = says[s] === undefined ? new Date().getDate() % list.length : (says[s] + 1) % list.length;
    button.nextElementSibling.textContent = list[says[s]];
    button.classList.remove('hop'); void button.offsetWidth; button.classList.add('hop');
  });

  content.addEventListener('submit', event => {
    const form = event.target.closest?.('.sc-form');
    if (!form) return;
    event.preventDefault();
    const s = season(), b = book(), note = form.nextElementSibling, text = form.querySelector('input').value.replace(/[\s,$]/g, '');
    if (!s || b.days[s] === today()) { show(); return; }
    if (!/^-?\d+(\.\d+)?$/.test(text)) { note.textContent = 'Type a number first.'; return; }
    const item = question(s, grade(), today());
    if (Number(text) !== item.a) { note.textContent = `Not yet. Hint: ${item.hint}`; form.querySelector('input').select(); return; }
    const isNew = b.got[s] < SEASONS[s].stickers.length;
    if (isNew) b.got[s]++;
    localStorage.setItem(KEY, JSON.stringify({ got: b.got, days: { ...b.days, [s]: today() }, full: isNew ? b.full : [...new Set([...b.full, s])] }));
    window.saveCurrentAccountProgress?.();
    show();
    content.querySelector('.sc-won')?.insertAdjacentHTML('beforeend', `<p class="sc-note">${item.why}</p>`);
    burst();
  });

  /* ---------- burst ---------- */
  function burst() {
    const set = SEASONS[season()];
    if (!set || localStorage.getItem('numoraReduceMotion') === 'true' || localStorage.getItem('numoraLessonCelebrations') === 'false' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelector('.season-burst')?.remove();
    const layer = document.createElement('div');
    layer.className = 'season-burst';
    layer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 22; i++) {
      const bit = document.createElement('span'), angle = Math.PI * 2 * i / 22 + Math.random() * .3, far = 110 + Math.random() * 170;
      const x = Math.cos(angle) * far, y = Math.sin(angle) * far * .8, turn = (Math.random() - .5) * 540;
      bit.textContent = set.burst[i % set.burst.length];
      bit.style.fontSize = `${18 + Math.random() * 18}px`;
      layer.append(bit);
      bit.animate([
        { transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 },
        { transform: `translate(calc(-50% + ${x}px),calc(-50% + ${y}px)) rotate(${turn / 2}deg) scale(1)`, opacity: 1, offset: .45 },
        { transform: `translate(calc(-50% + ${x * 1.15}px),calc(-50% + ${y + 190}px)) rotate(${turn}deg) scale(.9)`, opacity: 0 }
      ], { duration: 1500, easing: 'ease-out', fill: 'forwards' });
    }
    document.body.append(layer);
    setTimeout(() => layer.remove(), 1600);
  }
  // Math, the other subjects and the daily puzzle all say this when an answer is right.
  const plainToast = window.showToast;
  if (typeof plainToast === 'function') window.showToast = function (message, ...rest) {
    if (/^(Question complete|Puzzle solved)/.test(String(message))) burst();
    return plainToast.call(this, message, ...rest);
  };

  window.numoraSeasonCorner = { countdown, question, burst };
  new MutationObserver(show).observe(content, { childList: true });
  new MutationObserver(show).observe(document.body, { attributes: true, attributeFilter: ['data-season'] });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) show(); }); // a new day may have started
  show();
})();
