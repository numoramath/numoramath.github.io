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

  // KJ, the cartoon guide. A made-up character, not a picture of a real person.
  const KJ = `<svg class="kj" viewBox="0 0 130 140" role="img" aria-label="KJ">
    <g class="kj-arm"><path d="M104 118C116 104 118 92 115 78" fill="none" stroke="#6658e8" stroke-width="15" stroke-linecap="round"/><circle cx="114" cy="70" r="9" fill="#c98d62"/><path d="M108 65L105 57M113 62L112 53M119 63L121 55" stroke="#c98d62" stroke-width="4.5" stroke-linecap="round"/></g>
    <path d="M12 140V118C12 102 26 96 42 94H82C98 96 112 102 112 118V140Z" fill="#6658e8"/>
    <path d="M52 82H72V94Q62 104 52 94Z" fill="#b87b52"/>
    <text x="62" y="118" class="kj-name">KJ</text><text x="62" y="134" class="kj-job">Creator</text>
    <circle cx="28" cy="58" r="7" fill="#c98d62"/><circle cx="96" cy="58" r="7" fill="#c98d62"/>
    <rect x="30" y="24" width="64" height="66" rx="30" fill="#d79b6f"/>
    <path d="M29 50C25 24 42 14 62 14S99 24 95 50C90 44 88 40 86 36H38C36 41 33 45 29 50Z" fill="#4a3023"/>
    <path d="M31 33C32 13 46 6 62 6S92 13 93 33Z" fill="#ff9a5c"/><path d="M28 34Q62 24 112 36Q113 42 106 42Q66 34 30 40Q26 38 28 34Z" fill="#e97f3f"/>
    <path d="M62 12L64.6 17.4L70.5 18.2L66.2 22.3L67.3 28.2L62 25.4L56.7 28.2L57.8 22.3L53.5 18.2L59.4 17.4Z" fill="#ffd76a"/>
    <g class="kj-eyes" fill="#26180f"><circle cx="49" cy="56" r="4.6"/><circle cx="75" cy="56" r="4.6"/><circle cx="50.6" cy="54.4" r="1.5" fill="#fff"/><circle cx="76.6" cy="54.4" r="1.5" fill="#fff"/></g>
    <path d="M43 47Q49 43 55 47M69 47Q75 43 81 47" fill="none" stroke="#4a3023" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="41" cy="67" r="5" fill="#e98a6b" opacity=".5"/><circle cx="83" cy="67" r="5" fill="#e98a6b" opacity=".5"/>
    <path class="kj-smile" d="M48 69Q62 84 76 69Z" fill="#fff" stroke="#8a3b2c" stroke-width="2.4" stroke-linejoin="round"/>
    <g class="kj-talk"><path d="M50 69Q62 66 74 69Q73 85 62 85T50 69Z" fill="#8a3b2c"/><path d="M53 69.6Q62 67.6 71 69.6L70 73H54Z" fill="#fff"/><ellipse cx="62" cy="81" rx="6" ry="3" fill="#ef8a80"/></g>
  </svg>`;

  // KJ's voice. Voice, speed and pitch come from Settings (numora-voice.js).
  const synth = window.speechSynthesis, canTalk = Boolean(synth && window.SpeechSynthesisUtterance);
  const silent = () => !canTalk || localStorage.getItem('numoraTourMuted') === 'true' || localStorage.getItem('numoraMasterMute') === 'true';
  let turn = 0, line = null, started = false, blocked = false, words = '', timer = 0;
  const mouth = on => layer?.querySelector('.kj')?.classList.toggle('talking', on);
  const note = text => { const spot = layer?.querySelector('.tour-note'); if (spot && spot.textContent !== text) { spot.textContent = text; place(); } };
  function hush() {
    turn++;
    clearTimeout(timer);
    if (line) synth.cancel();
    line = null;
    started = false;
    mouth(false);
  }
  function talk(text) {
    const cut = started;
    hush();
    words = text;
    blocked = false;
    note('');
    if (silent()) return;
    if (!line && (synth.speaking || synth.pending)) synth.cancel();
    // Chrome can skip a line that comes right after another one was cut off, so wait a moment.
    if (cut) timer = setTimeout(() => speak(text, 1), 150); else speak(text, 1);
  }
  // Some voices never start. Then KJ tries again, with a voice that is saved on the device.
  function speak(text, attempt) {
    const mine = ++turn, es = say(false, true), now = new SpeechSynthesisUtterance(text);
    line = now; // Kept here, because Chrome can lose a line that nothing points to.
    started = false;
    now.lang = es ? 'es-US' : 'en-US';
    const voices = synth.getVoices().filter(v => (es ? /^es/i : /^en/i).test(v.lang));
    if (attempt > 1) { now.numoraKeepVoice = true; now.voice = voices.find(v => v.localService) || voices[0] || null; }
    else if (es) now.voice = voices.find(v => /US|MX|419/i.test(v.lang)) || voices[0] || null;
    if (now.voice) now.lang = now.voice.lang;
    const again = () => {
      if (mine !== turn) return;
      clearTimeout(timer);
      synth.cancel();
      if (attempt < 3) { timer = setTimeout(() => speak(text, attempt + 1), 200); return; }
      line = null;
      note(say('I can’t find a voice on this device. You can read the words instead.', 'No encuentro una voz en este dispositivo. Puedes leer las palabras.'));
    };
    now.onstart = () => { if (mine !== turn) return; started = true; clearTimeout(timer); mouth(true); note(''); };
    now.onend = () => { if (mine !== turn) return; if (!started) { again(); return; } line = null; started = false; mouth(false); };
    now.onerror = event => {
      if (mine !== turn) return;
      mouth(false);
      if (event.error === 'not-allowed') { clearTimeout(timer); line = null; blocked = true; note(say('Tap “Hear KJ” to turn on the sound.', 'Toca “Oír a KJ” para activar el sonido.')); }
      else if (/interrupted|canceled/.test(event.error) || started) { clearTimeout(timer); line = null; started = false; }
      else again();
    };
    synth.resume();
    synth.speak(now);
    timer = setTimeout(again, 3500);
  }
  const voiceButton = () => (canTalk ? `<div class="tour-sound"><button type="button" class="tour-voice" data-tour="hear">${say('🔊 Hear KJ', '🔊 Oír a KJ')}</button>${silent() ? '' : `<button type="button" class="tour-voice" data-tour="mute">${say('🔇 Mute', '🔇 Silenciar')}</button>`}</div>` : '');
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
      else if (does === 'hear' || does === 'mute') {
        // Hearing KJ also turns the sound back on.
        localStorage.setItem('numoraTourMuted', String(does === 'mute'));
        if (does === 'hear') localStorage.removeItem('numoraMasterMute');
        layer.querySelector('.tour-sound').outerHTML = voiceButton();
        layer.querySelector('[data-tour="hear"]').focus({ preventScroll: true });
        if (does === 'hear') talk(words); else { hush(); note(''); }
      }
      else if (does === 'lesson') { close(); find('.continue-card .primary-btn')?.click(); }
      // The browser wanted a click before any sound, and this was one.
      else if (blocked) talk(words);
    });
    document.body.append(layer);
  }
  function close() {
    hush();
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
    card(`${KJ}<h2 id="tour-title">${say('Do you want a quick tour?', '¿Quieres un recorrido rápido?')}</h2><p id="tour-words">${say('Hi, I’m KJ, the creator of Numora! I’ll show you where everything is. It takes about one minute.', '¡Hola, soy KJ, el creador de Numora! Te mostraré dónde está todo. Toma más o menos un minuto.')}</p>${voiceButton()}<p class="tour-note" role="status"></p><div class="tour-row"><button type="button" class="secondary-btn" data-tour="no">${say('No, thanks', 'No, gracias')}</button><button type="button" class="primary-btn" data-tour="yes">${say('Yes, show me', 'Sí, muéstrame')}</button></div>`);
    talk(say('Hi, I’m KJ, the creator of Numora! Do you want a quick tour?', '¡Hola, soy KJ, el creador de Numora! ¿Quieres un recorrido rápido?'));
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
      card(`${KJ}<h2 id="tour-title">${say('You’re ready!', '¡Ya estás listo!')}</h2><p id="tour-words">${say('That’s the tour. You can see it again in Help center.', 'Ese fue el recorrido. Puedes verlo otra vez en el Centro de ayuda.')}</p><div class="tour-row"><button type="button" class="secondary-btn" data-tour="close">${say('Look around', 'Explorar')}</button><button type="button" class="primary-btn" data-tour="lesson">${say('Start a lesson', 'Empezar una lección')}</button></div>`);
      talk(say('You’re ready! Have fun learning.', '¡Ya estás listo! Diviértete aprendiendo.'));
      return;
    }
    const [, , title, about] = stops[at];
    card(`<button type="button" class="tour-x" data-tour="close" aria-label="${say('End the tour', 'Terminar el recorrido')}">×</button><div class="tour-top">${KJ}<div><small>${at + 1} / ${stops.length}</small><h2 id="tour-title">${title()}</h2>${voiceButton()}</div></div><p id="tour-words">${about()}</p><p class="tour-note" role="status"></p><div class="tour-row">${at ? `<button type="button" class="secondary-btn" data-tour="back">${say('Back', 'Atrás')}</button>` : ''}<button type="button" class="primary-btn" data-tour="next">${say('Next', 'Siguiente')}</button></div>`);
    const el = target(stops[at]), menu = el?.closest('.sidebar'), spot = el?.getBoundingClientRect();
    // Things in the side menu move only the menu, so the page doesn't jump.
    if (menu) { menu.scrollTop += spot.top + spot.height / 2 - window.innerHeight / 2; window.scrollTo({ top: 0, behavior: 'instant' }); }
    else if (el) {
      el.scrollIntoView({ block: 'center', behavior: 'instant' });
      // When the card doesn't fit above or below, move the stop up under the top bar to make room.
      const now = el.getBoundingClientRect(), room = layer.querySelector('.tour-card').offsetHeight + 30;
      if (now.top < room && window.innerHeight - now.bottom < room) window.scrollBy({ top: now.top - 84, behavior: 'instant' });
    }
    place();
    talk(about());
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