/* Gifts in Numora messages. The gift account (see treasure-box.js) makes a gift link and sends it to a friend.
   The friend opens the link, and the gift waits in their Numora messages.
   There is no server to check who made a link, so a gift can only be one of these fixed prizes and notes. */
(() => {
  const PRIZES = [
    { icon: '✨', xp: 100 }, { icon: '⭐', xp: 500 }, { icon: '🏆', xp: 1000 }, { icon: '👑', xp: 10000 }, { icon: '💡', hints: 5 },
    { icon: '⚡', boosts: 10 }, { icon: '🧊', freezes: 1 }
  ];
  const NOTES = [
    ['Great job! Keep learning!', '¡Buen trabajo! ¡Sigue aprendiendo!'], ['Happy birthday!', '¡Feliz cumpleaños!'],
    ['Thank you for playing Numora!', '¡Gracias por jugar en Numora!'], ['Welcome to Numora!', '¡Te damos la bienvenida a Numora!'],
    ['You are a math star!', '¡Eres una estrella de las mates!'], ['Happy holidays!', '¡Felices fiestas!'],
    ['Happy New Year!', '¡Feliz Año Nuevo!'], ['Good luck on your test!', '¡Suerte en tu examen!'], ['Get well soon!', '¡Que te mejores pronto!'], ['Have a great day!', '¡Que tengas un gran día!']
  ];
  const CODE = /^([0-6])\.([0-9])\.([a-z0-9]{8})$/;
  const PENDING_KEY = 'numoraPendingGifts', OPENED_KEY = 'numoraRedeemedBonusCodes';
  const es = () => localStorage.getItem('numoraLanguage') === 'es';
  const say = (en, sp) => (es() ? sp : en);
  const prizeName = p => (p.xp ? `${p.xp.toLocaleString()} XP` : p.hints ? say(`${p.hints} hints`, `${p.hints} pistas`) : p.boosts ? say(`${p.boosts} double XP answers`, `${p.boosts} respuestas con doble XP`) : say('1 streak freeze', '1 protector de racha'));
  const addTo = (key, amount) => localStorage.setItem(key, String((Number(localStorage.getItem(key)) || 0) + amount));
  const loggedIn = () => !!localStorage.getItem('numoraActiveEmail') && !window.numoraGuestMode && localStorage.getItem('numoraGuestSession') !== '1';
  const isSender = () => loggedIn() && window.hasEndlessXp?.() === true;
  const read = (key, fallback) => { try { const v = JSON.parse(localStorage.getItem(key) || 'null'); return v && Array.isArray(v) === Array.isArray(fallback) && typeof v === 'object' ? v : fallback; } catch { return fallback; } };
  const opened = code => !!read(OPENED_KEY, {})[`G-${code.split('.')[2]}`];
  const waiting = () => read(PENDING_KEY, []).filter(code => typeof code === 'string' && CODE.test(code));
  const setWaiting = list => (list.length ? localStorage.setItem(PENDING_KEY, JSON.stringify(list.slice(-5))) : localStorage.removeItem(PENDING_KEY));

  // Someone followed a gift link. Remember the gift, because they may have to log in or sign up first.
  const address = new URL(location.href), linked = address.searchParams.get('gift');
  if (linked !== null) {
    address.searchParams.delete('gift');
    history.replaceState(history.state, '', address.href);
    if (CODE.test(linked)) setWaiting([...new Set([...waiting(), linked])]);
    else setTimeout(() => window.showToast?.(say('That gift link is not complete. Ask for it again.', 'Ese enlace de regalo está incompleto. Pídelo otra vez.')), 2500);
  }

  let timer = 0, told = '';
  function checkGifts() {
    const list = waiting();
    if (!list.length) return;
    const who = loggedIn() ? localStorage.getItem('numoraActiveEmail') : 'guest';
    if (who === 'guest') {
      if (told !== who) window.showToast?.(say('🎁 A gift is waiting! Log in or sign up to open it.', '🎁 ¡Te espera un regalo! Inicia sesión o regístrate para abrirlo.'));
      told = who;
      return;
    }
    if (isSender()) {
      setWaiting([]);
      window.showToast?.(say('This is a gift you made. Send the link to a friend.', 'Este regalo lo hiciste tú. Envía el enlace a un amigo.'));
      return;
    }
    const fresh = list.filter(code => !opened(code));
    if (fresh.length !== list.length) setWaiting(fresh);
    if (!fresh.length) { window.showToast?.(say('You already opened that gift.', 'Ya abriste ese regalo.')); return; }
    const button = document.querySelector('.messages-btn');
    if (button && !button.querySelector('i')) button.append(document.createElement('i'));
    button?.classList.add('has-gift');
    if (told !== who) window.showToast?.(say('🎁 You have a gift in Numora messages!', '🎁 ¡Tienes un regalo en los mensajes de Numora!'));
    told = who;
  }
  const profileSync = window.syncProfile;
  if (typeof profileSync === 'function') window.syncProfile = function () {
    clearTimeout(timer);
    timer = setTimeout(checkGifts, 2200);
    return profileSync.apply(this, arguments);
  };
  timer = setTimeout(checkGifts, 3000);

  // app.js adds this to the message that opens from the mail button.
  window.numoraGiftMessage = () => {
    if (isSender()) return `<div class="gift-note"><button type="button" class="primary-btn" data-gift="make">🎁 ${say('Send a gift', 'Enviar un regalo')}</button></div>`;
    if (!loggedIn()) return '';
    return waiting().filter(code => !opened(code)).map(code => {
      const [, prize, note] = code.match(CODE);
      return `<div class="gift-note"><b>🎁 ${say('A gift from Math is the best!', 'Un regalo de Math is the best!')}</b><p>${say(...NOTES[note])}</p><button type="button" class="primary-btn" data-gift="open:${code}">${say('Open', 'Abrir')} · ${prizeName(PRIZES[prize])}</button></div>`;
    }).join('');
  };

  function openGift(code) {
    const parts = code.match(CODE);
    document.querySelector('.notification-popover')?.remove();
    if (!parts || !loggedIn() || opened(code)) return;
    const prize = PRIZES[parts[1]], done = read(OPENED_KEY, {});
    done[`G-${parts[3]}`] = 1;
    localStorage.setItem(OPENED_KEY, JSON.stringify(done));
    setWaiting(waiting().filter(other => other !== code));
    if (prize.xp) window.setXpBalance(window.getXpBalance() + prize.xp, 'Gift from Math is the best!');
    else if (prize.hints) addTo('numoraHintTokens', prize.hints);
    else if (prize.boosts) addTo('numoraDoubleXpAnswers', prize.boosts);
    else addTo('numoraStreakFreezes', prize.freezes);
    if (!waiting().length) document.querySelector('.messages-btn')?.classList.remove('has-gift');
    window.saveCurrentAccountProgress?.();
    window.syncProfile?.();
    window.launchNumoraConfetti?.();
    window.showToast?.(say(`🎁 You got ${prizeName(prize)}!`, `🎁 ¡Recibiste ${prizeName(prize)}!`));
    if (document.querySelector('#page-title')?.textContent.trim() === 'Today') window.homeView?.();
  }

  // ---------- making a gift ----------
  let prize = 0, note = 0, link = '';
  const MADE_KEY = 'numoraGiftsMade';
  const made = () => read(MADE_KEY, []).filter(code => typeof code === 'string' && CODE.test(code));
  const linkFor = code => `${location.origin}${location.pathname}?gift=${code}`;
  // The last few gifts, so a link can be copied again.
  const madeList = () => (made().length ? `<h3>${say('Gifts you made', 'Regalos que hiciste')}</h3><ul class="gift-made">${made().map(code => { const [, p, n] = code.match(CODE); return `<li><span><b>${PRIZES[p].icon} ${prizeName(PRIZES[p])}</b><small>${say(...NOTES[n])}</small></span><button type="button" class="secondary-btn" data-gift="copy:${code}">${say('Copy link', 'Copiar enlace')}</button></li>`; }).join('')}</ul>` : '');
  const pick = (kind, index, on, text) => `<button type="button" class="gift-pick${on ? ' on' : ''}" aria-pressed="${on}" data-gift="${kind}:${index}">${text}</button>`;
  function closeMaker() { document.querySelector('#numora-gift-modal')?.remove(); }
  function drawMaker() {
    if (!isSender()) return closeMaker();
    let modal = document.querySelector('#numora-gift-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'numora-gift-modal';
      modal.className = 'utility-modal';
      document.body.append(modal);
    }
    const scrolled = modal.firstElementChild?.scrollTop || 0;
    modal.innerHTML = `<section class="utility-panel gift-panel" role="dialog" aria-modal="true" aria-labelledby="gift-title">
      <button type="button" class="utility-close" data-gift="close" aria-label="${say('Close', 'Cerrar')}">×</button>
      <h2 id="gift-title">🎁 ${say('Send a gift', 'Enviar un regalo')}</h2>
      ${link ? `<p>${say('Your gift is ready! Send this link to a friend. The gift will be in their Numora messages.', '¡Tu regalo está listo! Envía este enlace a un amigo. El regalo estará en sus mensajes de Numora.')}</p>
        <input class="gift-link" readonly value="${link}" aria-label="${say('Gift link', 'Enlace del regalo')}">
        <div class="gift-row"><button type="button" class="primary-btn" data-gift="copy">${say('Copy link', 'Copiar enlace')}</button>${navigator.share ? `<button type="button" class="secondary-btn" data-gift="share">${say('Share', 'Compartir')}</button>` : ''}<button type="button" class="secondary-btn" data-gift="again">${say('Make another', 'Hacer otro')}</button></div>
        <small>${say('Each account can open this gift one time. Anyone who has the link can use it.', 'Cada cuenta puede abrir este regalo una vez. Cualquiera que tenga el enlace puede usarlo.')}</small>`
      : `<h3>${say('Pick a gift', 'Elige un regalo')}</h3><div class="gift-row">${PRIZES.map((p, i) => pick('prize', i, i === prize, `${p.icon} ${prizeName(p)}`)).join('')}</div>
        <h3>${say('Pick a message', 'Elige un mensaje')}</h3><div class="gift-row">${NOTES.map((n, i) => pick('note', i, i === note, say(...n))).join('')}</div>
        <button type="button" class="primary-btn gift-go" data-gift="create">${say('Make the gift', 'Crear el regalo')} →</button>${madeList()}`}
    </section>`;
    if (!link) modal.firstElementChild.scrollTo({ top: scrolled, behavior: 'instant' });
  }
  function createLink() {
    const id = [...crypto.getRandomValues(new Uint8Array(8))].map(n => 'abcdefghijkmnpqrstuvwxyz23456789'[n % 32]).join('');
    const code = `${prize}.${note}.${id}`;
    link = linkFor(code);
    localStorage.setItem(MADE_KEY, JSON.stringify([code, ...made()].slice(0, 8)));
    window.saveCurrentAccountProgress?.();
  }
  async function copyLink(link) {
    const box = document.querySelector('.gift-link');
    try { await navigator.clipboard.writeText(link); } catch { if (!box) { window.prompt(say('Copy this link:', 'Copia este enlace:'), link); return; } box.select(); document.execCommand('copy'); }
    window.showToast?.(say('Gift link copied!', '¡Enlace copiado!'));
  }
  const focusOn = name => document.querySelector(`#numora-gift-modal [data-gift="${name}"]`)?.focus({ preventScroll: true });

  document.addEventListener('click', event => {
    if (event.target.id === 'numora-gift-modal') return closeMaker();
    const button = event.target.closest?.('[data-gift]');
    if (!button) return;
    event.preventDefault();
    const [action, value] = button.dataset.gift.split(/:(.*)/s);
    if (action === 'open') openGift(value);
    else if (action === 'close') closeMaker();
    else if (action === 'copy') copyLink(CODE.test(value || '') ? linkFor(value) : link);
    else if (action === 'share') navigator.share({ title: 'Numora', text: say('I sent you a gift on Numora!', '¡Te envié un regalo en Numora!'), url: link }).catch(() => {});
    else {
      if (action === 'make') { document.querySelector('.notification-popover')?.remove(); link = ''; }
      if (action === 'again') link = '';
      if (action === 'prize') prize = Number(value);
      if (action === 'note') note = Number(value);
      if (action === 'create') createLink();
      drawMaker();
      focusOn(action === 'create' ? 'copy' : action === 'prize' || action === 'note' ? `${action}:${value}` : `prize:${prize}`);
    }
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMaker(); });
})();
