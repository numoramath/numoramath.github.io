// The quick tour. A new account is asked once if it wants one, and Help center can start it any time.
// clerk-auth.js and app.js call numoraTour.created(email) when an account is made. The look is in app-tour.css.
(() => {
  const say = (en, es) => (localStorage.getItem('numoraLanguage') === 'es' ? es : en);
  const small = window.matchMedia('(max-width: 850px)');
  const find = selector => [...document.querySelectorAll(selector)].find(el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden');
  // Each stop: where it is on a computer, where it is on a phone, the title and the words.
  const STOPS = [
    ['.continue-card', '.continue-card', () => say('Start here', 'Empieza aquí'), () => say('This is your next lesson. Press the button to start it. Every lesson can show you a picture, and Miss Numi can teach it to you.', 'Esta es tu próxima lección. Toca el botón para empezar. Cada lección puede mostrarte un dibujo, y la señorita Numi te la puede enseñar.')],
    ['.sidebar .nav-item[data-view="skills"]', '[data-phone="lessons"]', () => say('Pick your grade', 'Elige tu grado'), () => say('Every lesson is in here. Choose your grade, from Pre-K to College, then pick any lesson you like.', 'Aquí están todas las lecciones. Elige tu grado, desde preescolar hasta la universidad, y luego la lección que quieras.')],
    ['.nsub-bar', '.nsub-bar', () => say('More than math', 'Más que matemáticas'), () => say('Tap a subject to switch. You can also learn science, English, history, coding, geography, and art and music.', 'Toca una materia para cambiar. También puedes aprender ciencias, inglés, historia, programación, geografía, y arte y música.')],
    ['.sidebar .nav-group[aria-label="GAMES"]', '[data-phone="games"]', () => say('Play games', 'Juega'), () => say('Practice by playing. You can win XP here too.', 'Practica jugando. Aquí también puedes ganar XP.')],
    ['.sidebar .sidebar-shortcuts', '.phone-bar a[href="ai.html"]', () => say('Ask Numora AI', 'Pregunta a Numora AI'), () => (small.matches ? say('Stuck on something? Tap here and Numora AI will help you understand it.', '¿No entiendes algo? Toca aquí y Numora AI te ayudará.') : say('Stuck on something? Open Quick links and choose Numora AI. It will help you understand it.', '¿No entiendes algo? Abre Accesos rápidos y elige Numora AI. Te ayudará a entenderlo.'))],
    ['.stats-card', '.stats-card', () => say('See how you’re doing', 'Mira cómo vas'), () => say('Your right answers, your streak and today’s questions show up here. Practice every day to grow your streak.', 'Aquí ves tus aciertos, tu racha y las preguntas de hoy. Practica cada día para que crezca tu racha.')],
    ['.sidebar [data-action="settings"]', '[data-phone="menu"]', () => say('Make it yours', 'Hazlo tuyo'), () => (small.matches ? say('Everything else is in this menu. Look for Settings to change colors, the voice and the language. Help center is there too.', 'Todo lo demás está en este menú. Busca Configuración para cambiar los colores, la voz y el idioma. El Centro de ayuda también está ahí.') : say('Change colors, the voice and the language in Settings. Help center is right below it.', 'Cambia los colores, la voz y el idioma en Configuración. El Centro de ayuda está justo debajo.'))]
  ];

  let layer = null, at = -1, stops = [], before = null, waiting = 0;
  const target = stop => find(stop[small.matches ? 1 : 0]);

  function open() {
    before = document.activeElement;
    layer = document.createElement('div');
    layer.className = 'app-tour';
    layer.setAttribute('data-keep-words', '');
    layer.innerHTML = '<div class="tour-light"></div><section class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tour-title" aria-describedby="tour-words" tabindex="-1"></section>';
    layer.addEventListener('click', event => {
      const does = event.target.closest('[data-tour]')?.dataset.tour;
      if (does === 'yes') { answered(); start(); }
      else if (does === 'no') { answered(); close(); window.showToast?.(say('Okay! You can take the tour later in Help center.', '¡Está bien! Puedes hacer el recorrido después en el Centro de ayuda.')); }
      else if (does === 'next') show(at + 1);
      else if (does === 'back') show(at - 1);
      else if (does === 'close') close();
      else if (does === 'lesson') { close(); find('.continue-card .primary-btn')?.click(); }
    });
    document.body.append(layer);
  }
  function close() {
    layer?.remove();
    layer = null;
    if (at >= 0) window.scrollTo({ top: 0, behavior: 'instant' });
    at = -1;
    if (before?.isConnected) before.focus({ preventScroll: true });
  }
  function card(html) {
    const box = layer.querySelector('.tour-card');
    box.innerHTML = html;
    (box.querySelector('.primary-btn') || box).focus({ preventScroll: true });
  }

  function ask() {
    open();
    layer.classList.add('middle');
    card(`<span class="tour-star" aria-hidden="true">👋</span><h2 id="tour-title">${say('Do you want a quick tour?', '¿Quieres un recorrido rápido?')}</h2><p id="tour-words">${say('I’ll show you where everything is. It takes about one minute.', 'Te mostraré dónde está todo. Toma más o menos un minuto.')}</p><div class="tour-row"><button type="button" class="secondary-btn" data-tour="no">${say('No, thanks', 'No, gracias')}</button><button type="button" class="primary-btn" data-tour="yes">${say('Yes, show me', 'Sí, muéstrame')}</button></div>`);
  }
  function start() {
    document.querySelector('#utility-modal')?.classList.add('hidden');
    // The tour points at the math home page, so go there first.
    document.querySelector('.nsub-pill[data-nsub="math"]:not(.active)')?.click();
    if (typeof homeView === 'function') homeView();
    window.scrollTo(0, 0);
    if (!layer) open();
    stops = STOPS.filter(target);
    show(0);
  }
  function show(next) {
    if (next < 0) return;
    at = next;
    const done = at >= stops.length;
    layer.classList.toggle('middle', done);
    if (done) {
      card(`<span class="tour-star" aria-hidden="true">🎉</span><h2 id="tour-title">${say('You’re ready!', '¡Ya estás listo!')}</h2><p id="tour-words">${say('That’s the tour. You can see it again in Help center.', 'Ese fue el recorrido. Puedes verlo otra vez en el Centro de ayuda.')}</p><div class="tour-row"><button type="button" class="secondary-btn" data-tour="close">${say('Look around', 'Explorar')}</button><button type="button" class="primary-btn" data-tour="lesson">${say('Start a lesson', 'Empezar una lección')}</button></div>`);
      return;
    }
    const [, , title, words] = stops[at];
    card(`<button type="button" class="tour-x" data-tour="close" aria-label="${say('End the tour', 'Terminar el recorrido')}">×</button><small>${at + 1} / ${stops.length}</small><h2 id="tour-title">${title()}</h2><p id="tour-words">${words()}</p><div class="tour-row">${at ? `<button type="button" class="secondary-btn" data-tour="back">${say('Back', 'Atrás')}</button>` : ''}<button type="button" class="primary-btn" data-tour="next">${say('Next', 'Siguiente')}</button></div>`);
    const el = target(stops[at]), menu = el?.closest('.sidebar'), spot = el?.getBoundingClientRect();
    // Things in the side menu move only the menu, so the page doesn't jump.
    if (menu) { menu.scrollTop += spot.top + spot.height / 2 - window.innerHeight / 2; window.scrollTo({ top: 0, behavior: 'instant' }); }
    else el?.scrollIntoView({ block: 'center', behavior: 'instant' });
    place();
  }
  // Puts the light on the stop and the card beside it, wherever there is room.
  function place() {
    if (!layer || at < 0 || at >= stops.length) return;
    const el = target(stops[at]), box = layer.querySelector('.tour-card'), light = layer.querySelector('.tour-light');
    if (!el) return;
    const wide = document.documentElement.clientWidth, tall = window.innerHeight, r = el.getBoundingClientRect(), gap = 14;
    const left = Math.max(4, r.left - 6), top = Math.max(4, r.top - 6), right = Math.min(wide - 4, r.right + 6), bottom = Math.min(tall - 4, r.bottom + 6);
    Object.assign(light.style, { left: `${left}px`, top: `${top}px`, width: `${right - left}px`, height: `${bottom - top}px` });
    const w = box.offsetWidth, h = box.offsetHeight, keep = (value, size, room) => Math.max(12, Math.min(value, room - size - 12));
    let x = keep((left + right - w) / 2, w, wide), y;
    if (bottom + gap + h < tall - 8) y = bottom + gap;
    else if (top - gap - h > 8) y = top - gap - h;
    else { y = keep(top, h, tall); if (right + gap + w < wide) x = right + gap; else if (left - gap - w > 0) x = left - gap - w; else y = tall - h - 12; }
    if (small.matches === false && el.closest('.sidebar')) { x = right + gap; y = keep(top, h, tall); }
    Object.assign(box.style, { left: `${x}px`, top: `${y}px` });
  }
  window.addEventListener('resize', place);
  document.addEventListener('scroll', place, true);

  // While the tour is open, keys belong to it and not to the page behind it.
  window.addEventListener('keydown', event => {
    if (!layer) return;
    event.stopImmediatePropagation();
    if (event.key === 'Escape') { event.preventDefault(); layer.querySelector('[data-tour="no"], [data-tour="close"]')?.click(); }
    if (at >= 0 && at < stops.length && event.key === 'ArrowRight') show(at + 1);
    if (at > 0 && event.key === 'ArrowLeft') show(at - 1);
    if (event.key === 'Tab') {
      const buttons = [...layer.querySelectorAll('button')], i = buttons.indexOf(document.activeElement);
      event.preventDefault();
      buttons[(i + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
    }
  }, true);

  // The question is kept with the account until it is answered, so a refresh doesn't lose it.
  const me = () => (localStorage.getItem('numoraActiveEmail') || '').trim().toLowerCase();
  const mark = (email, tour) => { const account = findNumoraAccount(email); if (account) saveNumoraAccount(email, { ...account, tour }); };
  const answered = () => mark(me(), 'done');
  function check() {
    clearInterval(waiting);
    waiting = setInterval(() => {
      const email = me();
      if (!email || findNumoraAccount(email)?.tour !== 'ask') { clearInterval(waiting); return; }
      if (layer || find('#auth-modal') || find('#utility-modal') || !find('.continue-card')) return;
      clearInterval(waiting);
      ask();
    }, 500);
  }
  window.numoraTour = {
    start,
    check,
    created(email) {
      if (!findNumoraAccount(email)?.tour) mark(email, 'ask');
      check();
    }
  };
  document.addEventListener('click', event => { if (event.target.closest?.('[data-start-tour]')) start(); });
})();