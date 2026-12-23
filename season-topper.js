/* Decorates the top of the first lesson card on My learning to match the season theme:
   snow in winter, flowers in spring, sunshine in summer and leaves in fall. */
(() => {
  const content = document.querySelector('#app-content');
  if (!content) return;

  const EDGE = 46, HEIGHT = 86, SIDE = 6; // EDGE is where the top of the card sits inside the drawing.
  // The same "random" number each time, so the picture doesn't jump around when it is redrawn.
  const rnd = n => { const v = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const pick = (list, n) => list[Math.floor(rnd(n) * list.length)];
  const f = n => n.toFixed(1);

  // A blanket lying on the card: bumps along the top, drips along the bottom.
  function blanket(w, { bump, rise, drip, hang, seed }) {
    const tops = Math.max(3, Math.round(w / bump)), drips = Math.max(5, Math.round(w / drip));
    let d = `M2 ${EDGE + 4}`;
    for (let i = 0; i < tops; i++) {
      const x1 = 2 + (w - 4) * (i + 1) / tops, mid = 2 + (w - 4) * (i + .5) / tops;
      d += ` Q${f(mid)} ${f(EDGE - rise * (1.1 + rnd(seed + i) * .9))} ${f(x1)} ${f(i === tops - 1 ? EDGE + 4 : EDGE - rise * .45)}`;
    }
    for (let i = drips; i > 0; i--) {
      const x1 = 2 + (w - 4) * (i - 1) / drips, mid = 2 + (w - 4) * (i - .5) / drips;
      d += ` Q${f(mid)} ${f(EDGE + hang * (.7 + rnd(seed + 50 + i) * 1.5))} ${f(x1)} ${EDGE + 4}`;
    }
    return d + 'Z';
  }

  function winter(w) {
    // Lots of round chunks. Drawing every outline first, then every fill, joins them into one pile.
    let shapes = `<rect x="4" y="${EDGE - 16}" width="${w - 8}" height="24" rx="12"/>`, shade = '';
    for (let x = 16, i = 0; x < w - 12; i++) {
      const r = (i % 3 === 1 ? 24 : 11) + rnd(i + 3) * 7, cx = Math.min(x + r * .4, w - r - 3), cy = EDGE - 12 - rnd(i + 60) * 5;
      shapes += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/>`;
      if (r > 15) shade += `<path d="M${f(cx - r * .6)} ${f(cy - r * .25)}A${f(r * .7)} ${f(r * .7)} 0 0 1 ${f(cx)} ${f(cy - r * .68)}" stroke="#fff"/><path d="M${f(cx + r * .2)} ${f(cy + r * .55)}A${f(r * .7)} ${f(r * .7)} 0 0 0 ${f(cx + r * .68)} ${f(cy + r * .1)}" stroke="#bcd5f3"/>`;
      x += r * 1.45;
    }
    for (let x = 8, i = 0; x < w - 22; i++) {
      const size = 16 + rnd(i + 80) * 22, drop = 4 + rnd(i + 120) * 17;
      shapes += `<rect x="${f(x)}" y="${EDGE - 14}" width="${f(Math.min(size, w - 6 - x))}" height="${f(16 + drop)}" rx="${f(size / 2)}"/>`;
      x += size * .86;
    }
    return `<defs><linearGradient id="st-snow" gradientUnits="userSpaceOnUse" x1="0" y1="8" x2="0" y2="${EDGE + 22}"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f3f8ff"/><stop offset="1" stop-color="#c9defa"/></linearGradient></defs>
      <g fill="#8fb4e3" opacity=".35" transform="translate(0 4)">${shapes}</g><g fill="#a9c6ec" stroke="#a9c6ec" stroke-width="2.500">${shapes}</g><g fill="url(#st-snow)">${shapes}</g><g fill="none" stroke-width="2.500" stroke-linecap="round">${shade}</g>`;
  }
  function fall(w) {
    const colors = ['#e4572e', '#f08a24', '#f6b73c', '#c8401f', '#b5651d', '#d99a1c'];
    const plain = '<path d="M0-13C10-8 10 6 0 13C-10 6-10-8 0-13Z"/><path d="M0-10V17" fill="none" stroke="#7a3b12" stroke-width="1.3" stroke-opacity=".6"/>';
    const maple = '<path d="M0-15L3.500-8L8-11L7-4L14-4L9.500 1L11 6L2.500 5L0 9L-2.500 5L-11 6L-9.500 1L-14-4L-7-4L-8-11L-3.500-8Z"/><path d="M0-9V17" fill="none" stroke="#7a3b12" stroke-width="1.3" stroke-opacity=".6"/>';
    let out = '';
    // Three layers, so it looks like a pile: the back leaves sit highest.
    [[EDGE - 18, 15, 100], [EDGE - 8, 13, 300], [EDGE + 2, 15, 500]].forEach(([y, step, seed]) => {
      for (let x = 12, i = 0; x < w - 8; x += step, i++) {
        const n = seed + i;
        out += `<g transform="translate(${f(x + rnd(n) * 6)} ${f(y + (rnd(n + .3) - .5) * 14)}) rotate(${f(rnd(n + .6) * 360)}) scale(${f(.8 + rnd(n + .8) * .5)})" fill="${pick(colors, n + .5)}" stroke="#8a3d12" stroke-opacity=".35" stroke-width=".8">${rnd(n + .9) > .55 ? maple : plain}</g>`;
      }
    });
    return out;
  }

  function summer(w) {
    const sun = Math.max(70, w - 92);
    let rays = '';
    for (let i = 0; i < 16; i++) rays += `<path d="M-4-30L0-${i % 2 ? 38 : 44}L4-30Z" transform="rotate(${i * 22.5})"/>`;
    let shine = '';
    for (let x = 100, i = 0; x < sun - 60; x += 62, i++) {
      const y = EDGE - 16 - rnd(i + 5) * 16, s = 4 + rnd(i + 9) * 4;
      shine += `<path d="M${f(x)} ${f(y - s)}L${f(x + s * .28)} ${f(y - s * .28)}L${f(x + s)} ${f(y)}L${f(x + s * .28)} ${f(y + s * .28)}L${f(x)} ${f(y + s)}L${f(x - s * .28)} ${f(y + s * .28)}L${f(x - s)} ${f(y)}L${f(x - s * .28)} ${f(y - s * .28)}Z" fill="#fbbf24"/>`;
    }
    const d = blanket(w, { bump: 120, rise: 7, drip: 44, hang: 11, seed: 7 });
    return `<defs><radialGradient id="st-sun"><stop offset="0" stop-color="#fff3a8"/><stop offset="1" stop-color="#ffc21f"/></radialGradient>
        <linearGradient id="st-glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#ffb020"/></linearGradient>
        <clipPath id="st-sky"><rect width="${w}" height="${EDGE}"/></clipPath></defs>
      <g clip-path="url(#st-sky)"><g transform="translate(${sun} ${EDGE - 1})"><g class="season-rays" fill="#ffb020">${rays}</g><circle r="28" fill="url(#st-sun)" stroke="#f59e0b" stroke-width="1.5"/>
        <path d="M-19-17H19" stroke="#1f2937" stroke-width="2.500"/><path d="M-18-17H-3V-12Q-3-6-10-6Q-18-6-18-12ZM18-17H3V-12Q3-6 10-6Q18-6 18-12Z" fill="#1f2937"/><path d="M-15-14L-11-14M6-14L10-14" stroke="#fff" stroke-width="1.6" stroke-opacity=".7"/></g></g>
      ${shine}
      <g transform="translate(46 ${EDGE - 4}) rotate(-9)"><rect x="-2.500" y="-10" width="5" height="14" rx="2" fill="#dcb482"/><path d="M-11-10V-29A11 11 0 0 1 11-29V-10Q11-8 9-8H-9Q-11-8-11-10Z" fill="#ff8a3d"/><path d="M-11-25V-29A11 11 0 0 1 11-29V-25Z" fill="#ff5c8a"/><path d="M-11-16H11V-10Q11-8 9-8H-9Q-11-8-11-10Z" fill="#ffd23f"/><path d="M-6-30V-14" stroke="#fff" stroke-width="2.500" stroke-linecap="round" stroke-opacity=".6"/></g>
      <path d="${d}" fill="url(#st-glow)" stroke="#f0a01a" stroke-width="1"/>`;
  }

  function spring(w) {
    const greens = ['#3fa34d', '#57b85c', '#2f8f46', '#74c365'], petals = ['#f472b6', '#fbbf24', '#a78bfa', '#fb7185', '#ffffff'];
    let grass = '', flowers = '';
    for (let x = 6, i = 0; x < w - 4; x += 5.5, i++) {
      const h = 12 + rnd(i + 11) * 13, lean = (rnd(i + 12) - .5) * 12;
      grass += `<path d="M${f(x - 3)} ${EDGE + 4}Q${f(x - 1 + lean * .3)} ${f(EDGE - h * .5)} ${f(x + lean)} ${f(EDGE - h)}Q${f(x + 2 + lean * .3)} ${f(EDGE - h * .4)} ${f(x + 3)} ${EDGE + 4}Z" fill="${pick(greens, i + 13)}"/>`;
    }
    for (let x = 28, i = 0; x < w - 18; x += 44 + rnd(i + 40) * 24, i++) {
      const top = EDGE - 24 - rnd(i + 41) * 9, color = petals[i % petals.length];
      flowers += `<path d="M${f(x)} ${EDGE + 2}Q${f(x + 3)} ${f((EDGE + top) / 2)} ${f(x)} ${f(top)}" fill="none" stroke="#2f8f46" stroke-width="2.500"/><path d="M${f(x + 1)} ${EDGE - 6}q9-10 14-6q-4 8-14 6Z" fill="#57b85c"/>`;
      if (i % 2) flowers += `<g transform="translate(${f(x)} ${f(top)})"><path d="M-8-9L-4-4L0-11L4-4L8-9Q10 5 0 6Q-10 5-8-9Z" fill="${color}" stroke="#00000022"/></g>`;
      else {
        let ring = '';
        for (let p = 0; p < 6; p++) ring += `<ellipse cy="-6.500" rx="4" ry="5.500" transform="rotate(${p * 60})" fill="${color}" stroke="#00000022" stroke-width=".8"/>`;
        flowers += `<g transform="translate(${f(x)} ${f(top)})">${ring}<circle r="4" fill="${color === '#fbbf24' ? '#b45309' : '#fcd34d'}"/></g>`;
      }
    }
    return `${grass}${flowers}<path d="${blanket(w, { bump: 60, rise: 6, drip: 30, hang: 11, seed: 21 })}" fill="#57b85c" stroke="#3fa34d" stroke-width="1"/>`;
  }

  const DRAW = { winter, spring, summer, fall };

  function decorate() {
    const card = content.querySelector('.dashboard-grid > .continue-card');
    if (!card) return;
    const draw = DRAW[document.body.dataset.season];
    const old = card.querySelector('.season-topper');
    if (!draw) {
      if (old) { old.remove(); card.querySelector('.season-wave')?.remove(); card.classList.remove('has-topper'); card.parentElement.classList.remove('season-room'); }
      return;
    }
    const width = Math.round(card.offsetWidth) + SIDE * 2, look = `${document.body.dataset.season}:${width}`;
    if (width < 60 || old?.dataset.look === look) return;
    old?.remove();
    const topper = document.createElement('div');
    topper.className = 'season-topper';
    topper.dataset.look = look;
    topper.setAttribute('aria-hidden', 'true');
    topper.innerHTML = `<svg width="${width}" height="${HEIGHT}" viewBox="0 0 ${width} ${HEIGHT}" focusable="false">${draw(width)}</svg>`;
    card.prepend(topper);
    if (!card.querySelector('.season-wave')) {
      const wave = document.createElement('span');
      wave.className = 'season-wave';
      wave.setAttribute('aria-hidden', 'true');
      card.prepend(wave);
    }
    card.classList.add('has-topper');
    card.parentElement.classList.add('season-room');
    if (watched !== card) { sizes.disconnect(); sizes.observe(card); watched = card; }
  }

  let watched = null;
  const sizes = new ResizeObserver(decorate);
  new MutationObserver(decorate).observe(content, { childList: true });
  new MutationObserver(decorate).observe(document.body, { attributes: true, attributeFilter: ['data-season'] });
  decorate();
})();
