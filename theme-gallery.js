/* Theme gallery: the colors of every theme, plus favorites, go back, make your own theme,
   theme of the day, day and night themes, and theme friends. theme-studio.js picks and saves the theme. */
(() => {
  const PRESETS = window.numoraThemePresets;
  if (!PRESETS) return;
  const body = document.body, KEY = 'numoraThemePlus', MAX_OWN = 6;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- colors: page background, cards, soft areas, words ---------- */
  const honeycomb = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="56" height="97"><path d="M28 0v16L56 32v33L28 81v16M28 16L0 32v33l28 16" fill="none" stroke="#e9b93a" stroke-opacity=".35" stroke-width="2"/></svg>')}")`;
  const squares = 'linear-gradient(#ffffff1c 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,#ffffff1c 1px,transparent 1px) 0 0/24px 24px';
  const LOOKS = {
    'ocean-breeze': ['linear-gradient(135deg,#c9ebff,#d8fbff 50%,#e4f4ff)', '#ffffff', '#e4f5fd', '#12304a'],
    'sunset-glow': ['linear-gradient(135deg,#ffdde1,#ffe2c4 55%,#fdeeb4)', '#fffdfb', '#fff0e4', '#4a2320'],
    'forest-mint': ['linear-gradient(135deg,#d3f7e3,#e3fbe9 55%,#c2f5ea)', '#ffffff', '#e5f9ef', '#143a2c'],
    'candy-pop': ['linear-gradient(135deg,#fcdcef,#f5d9ff 50%,#dfe5ff)', '#ffffff', '#fbeafa', '#431a42'],
    'lavender-dream': ['linear-gradient(135deg,#e9e3ff,#ded5fe 55%,#d3dcff)', '#ffffff', '#f0ebff', '#2b2352'],
    'paper-sepia': ['#f1e7d3', '#fbf6ec', '#efe5d3', '#3d3020'],
    'arctic-frost': ['linear-gradient(160deg,#d9f1ff,#f2fbff 55%,#dcebfb)', '#ffffff', '#e8f5fd', '#17324d'],
    'midnight-neon': ['linear-gradient(135deg,#090d1f,#111936 60%,#0b132b)', '#131c38', '#1b264a', '#e2e8f0'],
    'retro-arcade': ['#141824', '#1d2333', '#272f45', '#f8fafc'],
    'galaxy-space': ['radial-gradient(circle at 20% 20%,#3b3499,#1e1b4b 45%,#0f172a)', '#252158', '#312d70', '#f1f5f9'],
    'cyber-gold': ['linear-gradient(135deg,#131009,#2b2210 60%,#171208)', '#2a2312', '#3a3018', '#fdf6dc'],
    'popsicle-party': ['linear-gradient(160deg,#ffc9da,#ffdfb0 50%,#fff3a6)', '#fffdfb', '#ffefe6', '#4a1d33'],
    'rainbow-day': ['linear-gradient(135deg,#ffd0d0,#ffe3bf 20%,#fbf4b4 40%,#cdf1d3 60%,#c8e0ff 80%,#dfd0ff)', '#ffffff', '#f3f1ff', '#1f2450'],
    'honey-bee': [`${honeycomb},#ffefb8`, '#fffdf4', '#fdf0c4', '#3d2a08'],
    'dino-land': ['linear-gradient(170deg,#d2ebaa,#ecf0bd 50%,#f8e3b0)', '#fffef6', '#eef3d3', '#26351a'],
    'cherry-blossom': ['radial-gradient(circle at 85% 8%,#ffb9d1,transparent 48%),linear-gradient(160deg,#ffe6ee,#f3e4f7)', '#ffffff', '#fdeaf1', '#4b2138'],
    'under-the-sea': ['linear-gradient(180deg,#0f6b86,#0a3f5c 45%,#04233a)', '#0d3a52', '#114a66', '#e6f7ff'],
    'lava-volcano': ['radial-gradient(circle at 50% 110%,#d9480f,#6d1a12 42%,#240d0e 82%)', '#35171a', '#4a2222', '#ffeee6'],
    'northern-lights': ['linear-gradient(160deg,#07162b,#0e4450 35%,#1f6a56 55%,#41307a 80%,#0b1330)', '#13283f', '#1b3753', '#e8fbf4'],
    'chalkboard': ['radial-gradient(circle at 30% 20%,#2f5a4b,#1f3f34 70%)', '#28503f', '#32614d', '#f7faf2'],
    'blueprint': [`${squares},#123a7a`, '#16458f', '#1c52a5', '#eef5ff'],
    'new-year': ['radial-gradient(circle at 80% 5%,#5b4a1a,transparent 45%),linear-gradient(160deg,#0d0c26,#2a2359 60%,#110f2e)', '#1d1b3f', '#2a2755', '#fdf8e6'],
    'valentines': ['linear-gradient(150deg,#ffc2d1,#ffe0e8 50%,#ffb8c9)', '#fffafb', '#ffe9ee', '#4d1226'],
    'st-patricks': ['linear-gradient(150deg,#b8ebc2,#e2f7c4 60%,#c5efb5)', '#fcfffa', '#e6f6e4', '#12351f'],
    'easter': ['linear-gradient(135deg,#dccfff,#ffd6ea 35%,#fff3b8 68%,#c6f3dd)', '#ffffff', '#f8f1fd', '#35284f'],
    'fourth-of-july': ['linear-gradient(160deg,#c3d6ff,#ffffff 50%,#ffcaca)', '#ffffff', '#eef3ff', '#14234a'],
    'halloween': ['radial-gradient(circle at 50% 112%,#b4530a,#43205c 45%,#170c26 85%)', '#2b1838', '#3b234b', '#fff1e0'],
    'diwali': ['radial-gradient(circle at 50% 0%,#97306f,#4d1663 50%,#270b3a)', '#431753', '#542266', '#fff3d9'],
    'thanksgiving': ['linear-gradient(150deg,#f6cf98,#fbe7bf 50%,#efb98b)', '#fffaf2', '#fbecd6', '#43240f'],
    'hanukkah': ['linear-gradient(160deg,#0c2558,#1d4f9f 60%,#0f2f6b)', '#143473', '#1d4189', '#eef5ff'],
    'christmas': ['linear-gradient(150deg,#0c3a25,#17603a 45%,#6d1626)', '#143d2d', '#1d4f3b', '#fff8ee']
  };
  // Little pictures that float behind the page.
  const FRIENDS = {
    'popsicle-party': '🍦🍓🍊🍧', 'rainbow-day': '🌈☁️🌟🎈', 'honey-bee': '🐝🍯🌼🐝', 'dino-land': '🦖🌿🦕🥚', 'cherry-blossom': '🌸🌸🐦🌸',
    'under-the-sea': '🐠🐙🫧🐢', 'lava-volcano': '🌋🔥🪨🔥', 'northern-lights': '🌠⭐🦌🌲', 'chalkboard': '✏️📐🍎➗', 'new-year': '🎆🎉🕛🥳', 'valentines': '💖🌹💌🍫', 'st-patricks': '🍀🌈🪙🎩', 'easter': '🐰🥚🐣🌷', 'fourth-of-july': '🎇🎆⭐🌭',
    'halloween': '🎃👻🦇🍬', 'diwali': '🪔🎆🌼✨', 'thanksgiving': '🦃🥧🌽🍁', 'hanukkah': '🕎🕯️🍩⭐', 'christmas': '🎄🎁🎅🦌',
    'blueprint': '📐📏⚙️🚀',
    'ocean-breeze': '🌊🐚', 'sunset-glow': '🌅🌴', 'forest-mint': '🌿🍃', 'candy-pop': '🍬🍭', 'lavender-dream': '💜🦋', 'paper-sepia': '📜🪶', 'arctic-frost': '🧊🐧',
    'midnight-neon': '⚡💡', 'retro-arcade': '🕹️👾', 'galaxy-space': '🪐🚀', 'cyber-gold': '🪙✨'
  };
  const letters = text => [...new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(text)].map(s => s.segment);

  /* ---------- saved choices ---------- */
  const hex = v => /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : '';
  function state() {
    let v = {};
    try { v = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch {}
    const own = (Array.isArray(v.own) ? v.own : []).filter(t => t && /^mine-\w+$/.test(t.id) && hex(t.bg) && hex(t.paper) && hex(t.accent)).slice(0, MAX_OWN)
      .map(t => ({ id: t.id, name: String(t.name || 'My theme').slice(0, 20), icon: ICONS.includes(t.icon) ? t.icon : ICONS[0], bg: hex(t.bg), paper: hex(t.paper), accent: hex(t.accent) }));
    return { favs: Array.isArray(v.favs) ? v.favs.filter(x => typeof x === 'string') : [], own, mode: ['daily', 'daynight', 'holiday'].includes(v.mode) ? v.mode : 'off', day: String(v.day || 'rainbow-day'), night: String(v.night || 'galaxy-space'), base: String(v.base || 'default'), friends: v.friends !== false };
  }
  function put(change) {
    localStorage.setItem(KEY, JSON.stringify({ ...state(), ...change }));
    window.saveCurrentAccountProgress?.();
  }
  const ICONS = ['🎨', '⭐', '🐶', '🐱', '🦄', '🐉', '⚽', '🎮', '🎸', '🍕', '🚀', '👑'];

  /* ---------- color math, so words can always be read ---------- */
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const light = h => { const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const contrast = (a, b) => { const x = light(a), y = light(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const mix = (a, b, part) => `#${rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * part).toString(16).padStart(2, '0')).join('')}`;
  function ownLook(t) {
    const dark = contrast(t.paper, '#ffffff') > contrast(t.paper, '#14202e'), ink = dark ? '#ffffff' : '#14202e';
    let paper = t.paper, bg = t.bg, accent = t.accent;
    for (let i = 0; i < 12 && contrast(paper, ink) < 7; i++) paper = mix(paper, dark ? '#000000' : '#ffffff', .15);
    // Page titles sit right on the background, so it has to suit the same words.
    for (let i = 0; i < 12 && contrast(bg, ink) < 5; i++) bg = mix(bg, dark ? '#000000' : '#ffffff', .15);
    for (let i = 0; i < 12 && contrast(accent, paper) < 3.2; i++) accent = mix(accent, ink, .15);
    return { dark, ink, paper, bg, accent, wash: mix(paper, ink, .07), on: contrast(accent, '#ffffff') >= 3 ? '#ffffff' : '#14202e' };
  }

  const style = document.head.appendChild(document.createElement('style'));
  function rule(id, [bg, paper, wash, ink], more = '') {
    return `body[data-theme-look="${id}"]{--tp-bg:${bg};--paper:${paper};--wash:${wash};--ink:${ink};--muted:color-mix(in srgb,${ink} 72%,${paper});--line:color-mix(in srgb,${ink} 16%,${paper});--violet-dark:color-mix(in srgb,var(--violet) 72%,#000);--tp-btn:color-mix(in srgb,var(--violet) 84%,#000);${more}}`;
  }
  const builtIn = Object.entries(LOOKS).map(([id, look]) => rule(id, look)).join('');
  let ownText = '';
  function syncOwn() {
    const own = state().own, text = JSON.stringify(own);
    if (text === ownText) return;
    ownText = text;
    for (let i = PRESETS.length - 1; i >= 0; i--) if (PRESETS[i].own) PRESETS.splice(i, 1);
    let css = builtIn;
    own.forEach(t => {
      const l = ownLook(t);
      PRESETS.push({ id: t.id, label: t.name, icon: t.icon, dark: l.dark, own: true });
      css += rule(t.id, [l.bg, l.paper, l.wash, l.ink], `--violet:${l.accent};--accent:${l.accent};--tp-on:${l.on};--tp-btn:${l.accent};`);
    });
    style.textContent = css;
  }
  const find = id => PRESETS.find(p => p.id === id);
  const current = () => find(localStorage.getItem('numoraThemePreset'))?.id || 'default';

  /* ---------- put the theme on the page ---------- */
  function friends(id) {
    const old = document.querySelector('.theme-friends'), list = id && state().friends ? letters(FRIENDS[id] || find(id)?.icon || '') : [];
    if (!list.length) { old?.remove(); return; }
    if (old?.dataset.id === id) return;
    old?.remove();
    const layer = document.createElement('div');
    layer.className = 'theme-friends';
    layer.dataset.id = id;
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = Array.from({ length: 8 }, (_, i) => `<span style="left:${[4, 88, 30, 70, 12, 94, 52, 80][i]}%;top:${[18, 26, 88, 8, 66, 74, 44, 52][i]}%;font-size:${30 + i * 13 % 26}px;animation-duration:${9 + i * 7 % 8}s;animation-delay:-${i * 2.3}s">${list[i % list.length]}</span>`).join('');
    body.prepend(layer);
  }
  function show() {
    syncOwn();
    const preset = find(current());
    // Dark mode switched the other way, or high contrast, means plain colors.
    const on = preset && preset.id !== 'default' && preset.dark === (body.dataset.theme === 'dark') && body.dataset.highContrast !== 'true';
    if (on) { if (body.dataset.themeLook !== preset.id) body.dataset.themeLook = preset.id; } else delete body.dataset.themeLook;
    friends(on ? preset.id : '');
  }

  /* ---------- holidays ---------- */
  const DIWALI = { 2026: [11, 8], 2027: [10, 29], 2028: [10, 17], 2029: [11, 5], 2030: [10, 26] }; // follows the moon, so it is a list
  function easterDay(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    return [Math.floor(n / 31), n % 31 + 1];
  }
  const hebrew = new Intl.DateTimeFormat('en-u-ca-hebrew', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  function holiday(date = new Date()) {
    const y = date.getFullYear(), now = Date.UTC(y, date.getMonth(), date.getDate()), day = 864e5;
    // From this many days before the holiday until this many days after it.
    const near = ([month, d], before, after = 0) => { const gap = Math.round((now - Date.UTC(y, month - 1, d)) / day); return gap >= -before && gap <= after; };
    // Hanukkah starts the evening before 25 Kislev and lasts eight days.
    const isHanukkah = () => { for (let i = -1; i < 8; i++) { const p = Object.fromEntries(hebrew.formatToParts(now - i * day).map(x => [x.type, x.value])); if (p.month === 'Kislev' && p.day === '25') return true; } return false; };
    if (near([12, 31], 0) || near([1, 1], 0, 1)) return 'new-year';
    if (near([2, 14], 7)) return 'valentines';
    if (near([3, 17], 3)) return 'st-patricks';
    if (near(easterDay(y), 6, 1)) return 'easter';
    if (near([7, 4], 3)) return 'fourth-of-july';
    if (DIWALI[y] && near(DIWALI[y], 2, 2)) return 'diwali';
    if (near([10, 31], 14)) return 'halloween';
    if (near([11, 22 + (11 - new Date(y, 10, 1).getDay()) % 7], 6)) return 'thanksgiving';
    if (isHanukkah()) return 'hanukkah';
    return near([12, 25], 12, 1) ? 'christmas' : '';
  }

  /* ---------- themes that change by themselves ---------- */  function wanted(date = new Date()) {
    const s = state();
    if (s.mode === 'daynight') return find(date.getHours() >= 7 && date.getHours() < 19 ? s.day : s.night)?.id || '';
    if (s.mode === 'holiday') return holiday(date) || find(s.base)?.id || 'default';
    if (s.mode !== 'daily') return '';
    const list = PRESETS.filter(p => p.id !== 'default' && !p.own && !p.holiday), day = Math.floor((date - date.getTimezoneOffset() * 6e4) / 864e5);
    return list[day * 8 % list.length].id; // 8 and 21 share no factor, so every theme gets a turn
  }
  function auto() {
    const id = wanted();
    if (id && id !== current()) window.selectNumoraThemePreset(id, { auto: true });
  }
  window.numoraThemeLook = () => { show(); setTimeout(auto); };
  window.numoraThemePicked = (id, options) => {
    if (!options?.auto && state().mode !== 'off') put({ mode: 'off' });
    show();
    if (dialog?.open) draw();
  };
  setInterval(auto, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) auto(); });
  new MutationObserver(show).observe(body, { attributes: true, attributeFilter: ['data-theme', 'data-high-contrast'] });

  /* ---------- gallery ---------- */
  let dialog = null, filter = 'all', before = null, editing = null;
  const LOOKED = ['numoraThemePreset', 'numoraTheme', 'numoraAccentColor', KEY];
  const snapshot = () => LOOKED.map(k => [k, localStorage.getItem(k)]);

  function tile(p, now, favs) {
    const mine = p.own && ownLook(state().own.find(t => t.id === p.id));
    const [bg, paper, , ink] = mine ? [mine.bg, mine.paper, '', mine.ink] : LOOKS[p.id] || ['#f6f8fb', '#ffffff', '', '#192433'];
    const accent = mine ? mine.accent : (window.numoraAccentColors || {})[p.accent] || '#6356eb', fav = favs.includes(p.id);
    return `<div class="tg-tile${p.id === now ? ' on' : ''}"><button type="button" data-tg-pick="${p.id}" aria-pressed="${p.id === now}">
        <span class="tg-look" style="background:${esc(bg)}"><span style="background:${paper};color:${ink}">${p.icon}<i style="background:${accent}"></i></span></span><strong>${esc(p.label)}</strong><small>${p.id === now ? '✓ Using now' : p.dark ? 'Dark' : 'Light'}</small></button>
      <button type="button" class="tg-heart" data-tg-fav="${p.id}" aria-pressed="${fav}" aria-label="${fav ? 'Remove from' : 'Add to'} favorites: ${esc(p.label)}">${fav ? '♥' : '♡'}</button>
      ${p.own ? `<div class="tg-own"><button type="button" data-tg-edit="${p.id}">Edit</button><button type="button" data-tg-delete="${p.id}">Delete</button></div>` : ''}</div>`;
  }
  const FILTERS = { all: 'All', light: 'Light', dark: 'Dark', holiday: '🎉 Holidays', fav: '♥ Favorites', own: 'My themes' };

  function maker() {
    if (!editing) return state().own.length < MAX_OWN ? '<button type="button" class="secondary-btn" data-tg-new>＋ Make my own theme</button>' : `<p class="tg-note">You have ${MAX_OWN} of your own themes. Delete one to make another.</p>`;
    return `<form class="tg-maker"><h3>${editing.id ? 'Change my theme' : 'Make my own theme'}</h3>
      <label>Name<input name="name" maxlength="20" value="${esc(editing.name)}" placeholder="My theme"></label>
      <label>Picture<select name="icon">${ICONS.map(i => `<option${i === editing.icon ? ' selected' : ''}>${i}</option>`).join('')}</select></label>
      <label>Background<input type="color" name="bg" value="${editing.bg}"></label><label>Cards<input type="color" name="paper" value="${editing.paper}"></label><label>Buttons<input type="color" name="accent" value="${editing.accent}"></label>
      <div class="tg-sample"></div><p class="tg-note">Numora adjusts your colors a little if the words would be hard to read.</p>
      <div class="tg-row"><button type="submit" class="primary-btn">Save my theme</button><button type="button" class="secondary-btn" data-tg-cancel>Cancel</button></div></form>`;
  }
  function sample() {
    const form = dialog.querySelector('.tg-maker');
    if (!form) return;
    const v = Object.fromEntries(new FormData(form)), l = ownLook(v);
    editing = { ...editing, ...v };
    form.querySelector('.tg-sample').innerHTML = `<div style="background:${l.bg};color:${l.ink}"><strong>Hello!</strong><div style="background:${l.paper};color:${l.ink}">7 × 8 = ? <b style="background:${l.accent};color:${l.on}">Check</b></div></div>`;
  }

  function draw() {
    const s = state(), now = current(), y = dialog.querySelector('.tg-body')?.scrollTop || 0;
    const list = PRESETS.filter(p => filter === 'light' ? !p.dark : filter === 'dark' ? p.dark : filter === 'fav' ? s.favs.includes(p.id) : filter === 'own' ? p.own : filter === 'holiday' ? p.holiday : true);
    const choose = (name, value, label) => `<label>${label}<select data-tg-set="${name}">${PRESETS.map(p => `<option value="${p.id}"${p.id === value ? ' selected' : ''}>${p.icon} ${esc(p.label)}</option>`).join('')}</select></label>`;
    const changed = before && snapshot().slice(0, 3).some(([k, v], i) => v !== before[i][1]);
    dialog.innerHTML = `<header><h2>🎨 Theme gallery</h2><button type="button" class="tg-close" data-tg-close aria-label="Close">×</button></header>
      <div class="tg-body"><div class="tg-row" role="group" aria-label="Show themes">${Object.entries(FILTERS).map(([id, name]) => `<button type="button" class="tg-chip" data-tg-filter="${id}" aria-pressed="${id === filter}">${name}</button>`).join('')}</div>
      ${list.length ? `<div class="tg-grid">${list.map(p => tile(p, now, s.favs)).join('')}</div>` : `<p class="tg-note">${filter === 'fav' ? 'No favorites yet. Tap the heart on a theme to add it here.' : 'You haven’t made a theme yet.'}</p>`}
      <section>${maker()}</section>
      <section><h3>Change by itself</h3><label class="tg-check"><input type="radio" name="tg-mode" value="off"${s.mode === 'off' ? ' checked' : ''}> Off. Keep the theme I pick</label>
        <label class="tg-check"><input type="radio" name="tg-mode" value="daily"${s.mode === 'daily' ? ' checked' : ''}> Theme of the day. A new one every day</label>
        <label class="tg-check"><input type="radio" name="tg-mode" value="daynight"${s.mode === 'daynight' ? ' checked' : ''}> Day and night themes. They swap at 7 AM and 7 PM</label>
        <label class="tg-check"><input type="radio" name="tg-mode" value="holiday"${s.mode === 'holiday' ? ' checked' : ''}> Holiday themes. They turn on near each holiday, then your own theme comes back</label>
        ${s.mode === 'daynight' ? `<div class="tg-row tg-pair">${choose('day', s.day, '☀️ Day')}${choose('night', s.night, '🌙 Night')}</div>` : ''}</section>
      <section><h3>Extras</h3><label class="tg-check"><input type="checkbox" data-tg-friends${s.friends ? ' checked' : ''}> Theme friends. Little pictures float behind the page</label></section></div>
      <footer><button type="button" class="secondary-btn" data-tg-back${changed ? '' : ' disabled'}>↩ Go back</button><button type="button" class="secondary-btn" data-tg-random>🎲 Surprise me</button><button type="button" class="primary-btn" data-tg-close>Done</button></footer>`;
    dialog.querySelector('.tg-body').scrollTop = y;
    sample();
  }
  // Redrawing replaces the buttons, so put the keyboard focus back on the same one.
  function redraw(selector) { draw(); (dialog.querySelector(selector) || dialog.querySelector('[data-tg-filter]')).focus({ preventScroll: true }); }

  function open() {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'theme-gallery';
      dialog.setAttribute('aria-label', 'Theme gallery');
      body.append(dialog);
      dialog.addEventListener('click', click);
      dialog.addEventListener('change', change);
      dialog.addEventListener('input', event => { if (event.target.closest('.tg-maker')) sample(); });
      dialog.addEventListener('submit', save);
      dialog.addEventListener('close', () => { editing = null; before = null; });
    }
    if (dialog.open) return;
    before = snapshot();
    filter = 'all';
    draw();
    dialog.showModal();
  }

  function click(event) {
    if (event.target === dialog) { dialog.close(); return; }
    const b = event.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if ('tgClose' in d) dialog.close();
    else if (d.tgPick) { window.selectNumoraThemePreset(d.tgPick); redraw(`[data-tg-pick="${d.tgPick}"]`); }
    else if (d.tgFav) { const favs = state().favs; put({ favs: favs.includes(d.tgFav) ? favs.filter(x => x !== d.tgFav) : [...favs, d.tgFav] }); redraw(`[data-tg-fav="${d.tgFav}"]`); }
    else if (d.tgFilter) { filter = d.tgFilter; redraw(`[data-tg-filter="${filter}"]`); }
    else if ('tgRandom' in d) { const list = PRESETS.filter(p => p.id !== current() && p.id !== 'default'); window.selectNumoraThemePreset(list[Math.floor(Math.random() * list.length)].id); redraw('[data-tg-random]'); dialog.querySelector('.tg-tile.on')?.scrollIntoView({ block: 'nearest' }); }
    else if ('tgBack' in d) {
      // Themes and favorites made in the meantime stay; only the look goes back.
      const was = JSON.parse(before[3][1] || '{}');
      before.slice(0, 3).forEach(([k, v]) => v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v));
      put({ mode: was.mode || 'off' });
      window.numoraApplyAllVisualSettings?.();
      show();
      redraw('[data-tg-random]');
    } else if ('tgNew' in d) { editing = { name: '', icon: '🎨', bg: '#cfe8ff', paper: '#ffffff', accent: '#2563eb' }; redraw('.tg-maker input'); }
    else if (d.tgEdit) { editing = { ...state().own.find(t => t.id === d.tgEdit) }; redraw('.tg-maker input'); dialog.querySelector('.tg-maker').scrollIntoView({ block: 'nearest' }); }
    else if ('tgCancel' in d) { editing = null; redraw('[data-tg-new]'); }
    else if (d.tgDelete) {
      if (b.dataset.sure !== 'yes') { b.dataset.sure = 'yes'; b.textContent = 'Really delete?'; return; }
      const s = state(), wasOn = current() === d.tgDelete;
      if (editing?.id === d.tgDelete) editing = null;
      if (before?.[0][1] === d.tgDelete) before = [['numoraThemePreset', null], ['numoraTheme', 'light'], ['numoraAccentColor', null], before[3]];
      put({ own: s.own.filter(t => t.id !== d.tgDelete), favs: s.favs.filter(x => x !== d.tgDelete), day: s.day === d.tgDelete ? '' : s.day, night: s.night === d.tgDelete ? '' : s.night });
      syncOwn();
      if (wasOn) window.selectNumoraThemePreset('default');
      redraw('[data-tg-new]');
    }
  }
  function change(event) {
    const t = event.target;
    if (t.name === 'tg-mode') {
      put(t.value === 'holiday' ? { mode: t.value, base: current() } : { mode: t.value });
      // My space has its own "Dark at night", and the two would fight.
      if (t.value === 'daynight') { try { const space = JSON.parse(localStorage.getItem('numoraMySpace') || '{}'); if (space.night) { localStorage.setItem('numoraMySpace', JSON.stringify({ ...space, night: false })); window.saveCurrentAccountProgress?.(); } } catch {} }
      auto();
      redraw(`[name="tg-mode"][value="${t.value}"]`);
    } else if (t.dataset.tgSet) { put({ [t.dataset.tgSet]: t.value }); auto(); redraw(`[data-tg-set="${t.dataset.tgSet}"]`); }
    else if ('tgFriends' in t.dataset) { put({ friends: t.checked }); show(); }
  }
  function save(event) {
    event.preventDefault();
    sample();
    const own = state().own, theme = { ...editing, id: editing.id || `mine-${Date.now().toString(36)}`, name: editing.name.trim() || 'My theme' };
    const at = own.findIndex(t => t.id === theme.id);
    if (at >= 0) own[at] = theme; else own.push(theme);
    editing = null;
    put({ own });
    syncOwn();
    window.selectNumoraThemePreset(theme.id);
    redraw(`[data-tg-pick="${theme.id}"]`);
  }

  document.addEventListener('click', event => {
    if (!event.target.closest?.('[data-open-theme-gallery]')) return;
    document.querySelector('.numora-theme-menu')?.remove();
    document.querySelector('.numora-theme-btn')?.setAttribute('aria-expanded', 'false');
    open();
  });

  window.numoraThemeGallery = { open, wanted, holiday, ownLook, contrast, LOOKS };
  window.numoraThemeLook();
})();
