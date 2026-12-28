/* Safety features for the main page and the Numora AI page: PIN lock, hiding the screen, the safety check in
   Settings, a warning before leaving Numora, and a check for private information in AI messages.
   Loaded in <head>, so a locked page is covered before anything shows.
   The PIN keeps other people at this computer out. It does not replace logging out. */
(() => {
  const PIN = 'numoraPin', LOCKED = 'numoraPinLocked', TRIES = 'numoraPinTries', FORGET = 'numoraPinForget', OPEN = 'numoraPinOpen';
  const AWAY = 5 * 60000;
  const root = document.documentElement;
  const es = () => localStorage.getItem('numoraLanguage') === 'es';
  const say = (en, spanish) => (es() ? spanish : en);
  const get = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const read = key => { try { const v = JSON.parse(get(key) || 'null'); return v && typeof v === 'object' ? v : null; } catch { return null; } };
  const me = () => (get('numoraActiveEmail') || '').trim().toLowerCase();
  const pin = () => { const p = read(PIN); return p && me() && p.email === me() && p.salt && p.hash ? p : null; };
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toast = text => (window.showToast || window.toast)?.(text);
  const ready = run => (document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run());

  function log(type) {
    let list = [];
    try { list = JSON.parse(get('numoraSecurityLog') || '[]'); } catch {}
    if (!Array.isArray(list)) list = [];
    list.unshift({ type, detail: me(), at: new Date().toISOString() });
    try { localStorage.setItem('numoraSecurityLog', JSON.stringify(list.slice(0, 20))); } catch {}
  }

  const style = document.createElement('style');
  style.textContent = `
    html.numora-locked body>*:not(#numora-lock):not(#numora-idle-box):not(.nsafe-top){visibility:hidden!important}
    html.numora-locked body>*:not(#numora-lock):not(#numora-idle-box):not(.nsafe-top) *{visibility:hidden!important}
    html.numora-locked{overflow:hidden}
    [data-nsafe-lock-button][hidden]{display:none!important}
    html.numora-hidden::after{content:"🙈 Numora";position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:#e8eef8;color:#192433;font:700 28px "DM Sans",sans-serif}
    .nsafe-box{width:min(400px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;box-sizing:border-box;padding:26px 24px;border:0;border-radius:18px;background:#fff;color:#192433;font:500 16px/1.5 "DM Sans",sans-serif;text-align:center;box-shadow:0 24px 70px rgba(10,20,40,.4)}
    .nsafe-box::backdrop{background:rgba(15,25,45,.6)}
    #numora-lock::backdrop{background:#e8eef8}
    .nsafe-box .nsafe-icon{font-size:40px;line-height:1.2}
    .nsafe-box h2{margin:8px 0;font-size:22px;color:#192433}
    .nsafe-box p{margin:0 0 16px;color:#46536a;overflow-wrap:anywhere}
    .nsafe-box input{display:block;width:100%;box-sizing:border-box;min-height:50px;margin:0 0 10px;padding:8px 12px;border:1px solid #9aa8bf;border-radius:12px;background:#fff;color:#192433;font:700 22px "DM Sans",sans-serif;text-align:center;letter-spacing:.3em}
    .nsafe-box input::placeholder{font-size:15px;letter-spacing:0;font-weight:500;color:#5d6b83}
    .nsafe-box .nsafe-error{min-height:24px;margin:0 0 8px;color:#b42318;font-weight:700}
    .nsafe-buttons{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
    .nsafe-buttons button{min-height:46px;padding:11px 18px;border:1px solid #c9d3e3;border-radius:12px;background:#fff;color:#192433;font:700 15px "DM Sans",sans-serif;cursor:pointer}
    .nsafe-buttons .main{border-color:#2563eb;background:#2563eb;color:#fff}
    .nsafe-buttons button:disabled{opacity:.55;cursor:default}
    .nsafe-score{height:10px;margin:8px 0 14px;border-radius:9px;background:var(--line,#dfe5ef);overflow:hidden}
    .nsafe-score i{display:block;height:100%;border-radius:9px;background:#16803c}
    .nsafe-card .settings-tool-buttons{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
    .nsafe-log{margin:6px 0 0;padding:0;list-style:none}
    .nsafe-log li{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 12px;padding:7px 0;border-top:1px solid var(--line,#dfe5ef)}`;
  document.head.append(style);

  // A small window with buttons. Gives back the value of the button pressed, or '' for Esc.
  function ask(icon, title, html, buttons, overLock) {
    return new Promise(done => {
      const box = document.createElement('dialog');
      box.className = overLock ? 'nsafe-box nsafe-top' : 'nsafe-box';
      box.setAttribute('aria-labelledby', 'nsafe-title');
      box.innerHTML = `<div class="nsafe-icon" aria-hidden="true">${icon}</div><h2 id="nsafe-title">${title}</h2><p>${html}</p><div class="nsafe-buttons">${buttons.map(([value, words], i) => `<button type="button" value="${value}" class="${i ? '' : 'main'}">${words}</button>`).join('')}</div>`;
      let picked = '';
      box.addEventListener('click', event => { const b = event.target.closest('button'); if (b) { picked = b.value; box.close(); finish(); } });
      // The close event can come late, so a button answers right away.
      const finish = () => { if (box.isConnected) { box.remove(); done(picked); } };
      box.addEventListener('close', finish);
      document.body.append(box);
      box.showModal();
    });
  }

  /* ---------- PIN ---------- */
  const ROUNDS = 200000;
  async function scramble(code, salt) {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: Uint8Array.from(atob(salt), c => c.charCodeAt(0)), iterations: ROUNDS }, key, 256);
    return btoa(String.fromCharCode(...new Uint8Array(bits)));
  }
  const tooEasy = code => /^(\d)\1+$/.test(code) || '01234567890'.includes(code) || '09876543210'.includes(code);
  const field = (name, words) => `<input type="password" name="${name}" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="${words}" aria-label="${words}">`;

  // Checks a PIN and counts wrong tries. Gives back '' when it is right, or what to say.
  async function wrongPin(code) {
    const tries = read(TRIES) || { n: 0, until: 0 };
    const wait = Math.ceil((tries.until - Date.now()) / 1000);
    if (wait > 0) return say(`Too many tries. Wait ${wait} seconds.`, `Demasiados intentos. Espera ${wait} segundos.`);
    const saved = pin();
    if (saved && (await scramble(code, saved.salt)) === saved.hash) { localStorage.removeItem(TRIES); return ''; }
    tries.n += 1;
    if (tries.n % 5 === 0) tries.until = Date.now() + 30000;
    localStorage.setItem(TRIES, JSON.stringify(tries));
    log(say('Wrong PIN', 'PIN incorrecto'));
    if (tries.n >= 10) {
      window.numoraSafeLogOut?.(say('Too many wrong PINs, so Numora is logging this account out.', 'Demasiados PIN incorrectos, así que Numora cerrará esta cuenta.'));
      return say('Logging out…', 'Cerrando sesión…');
    }
    return tries.until > Date.now() ? say('Too many tries. Wait 30 seconds.', 'Demasiados intentos. Espera 30 segundos.') : say('That PIN isn’t right. Try again.', 'Ese PIN no es correcto. Inténtalo otra vez.');
  }

  function pinForm(id, icon, title, text, inputs, buttons, submit) {
    const box = document.createElement('dialog');
    box.className = 'nsafe-box';
    if (id) box.id = id;
    box.setAttribute('aria-labelledby', 'nsafe-pin-title');
    box.innerHTML = `<form novalidate><div class="nsafe-icon" aria-hidden="true">${icon}</div><h2 id="nsafe-pin-title">${title}</h2><p>${text}</p>${inputs}<p class="nsafe-error" role="alert"></p><div class="nsafe-buttons"><button type="submit" class="main">${buttons[0]}</button><button type="button" data-second>${buttons[1]}</button></div></form>`;
    box.addEventListener('input', event => { event.target.value = event.target.value.replace(/\D/g, ''); });
    box.querySelector('form').addEventListener('submit', async event => {
      event.preventDefault();
      const button = box.querySelector('[type=submit]');
      if (button.disabled) return;
      button.disabled = true;
      let message;
      try { message = await submit(Object.fromEntries(new FormData(event.target))); } catch (error) { console.error('Numora PIN:', error); message = say('Something went wrong. Try again.', 'Algo salió mal. Inténtalo otra vez.'); }
      button.disabled = false;
      if (message) { box.querySelector('.nsafe-error').textContent = message; box.querySelectorAll('input').forEach(i => { i.value = ''; }); box.querySelector('input').focus(); }
    });
    document.body.append(box);
    box.showModal();
    return box;
  }

  function setPin() {
    if (!me()) return toast(say('Log in first.', 'Primero inicia sesión.'));
    const old = pin();
    const box = pinForm('', '🔢', old ? say('Change my PIN', 'Cambiar mi PIN') : say('Make a PIN', 'Crea un PIN'),
      say('Pick 4 to 6 numbers. Don’t use your birthday, and don’t tell anyone but a parent.', 'Elige de 4 a 6 números. No uses tu cumpleaños y no se lo digas a nadie, solo a tus padres.'),
      (old ? field('old', say('Old PIN', 'PIN anterior')) : '') + field('one', say('New PIN', 'PIN nuevo')) + field('two', say('New PIN again', 'PIN nuevo otra vez')),
      [say('Save PIN', 'Guardar PIN'), say('Cancel', 'Cancelar')], async values => {
        if (!/^\d{4,6}$/.test(values.one)) return say('Use 4 to 6 numbers.', 'Usa de 4 a 6 números.');
        if (tooEasy(values.one)) return say('That one is too easy to guess.', 'Ese es muy fácil de adivinar.');
        if (values.one !== values.two) return say('The two PINs don’t match.', 'Los dos PIN no son iguales.');
        if (old) { const wrong = await wrongPin(values.old); if (wrong) return wrong; }
        const salt = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
        const email = me(), hash = await scramble(values.one, salt);
        localStorage.setItem(PIN, JSON.stringify({ email, salt, hash }));
        localStorage.removeItem(TRIES);
        sessionStorage.setItem(OPEN, '1');
        log(old ? say('PIN changed', 'PIN cambiado') : say('PIN turned on', 'PIN activado'));
        box.close();
        toast(say('PIN saved.', 'PIN guardado.'));
      });
    box.querySelector('[data-second]').onclick = () => box.close();
    box.addEventListener('close', () => { box.remove(); refresh(); });
  }

  function removePin() {
    const box = pinForm('', '🔓', say('Turn off my PIN', 'Quitar mi PIN'), say('Type your PIN to turn it off.', 'Escribe tu PIN para quitarlo.'), field('old', say('Your PIN', 'Tu PIN')), [say('Turn off', 'Quitar'), say('Cancel', 'Cancelar')], async values => {
      const wrong = await wrongPin(values.old);
      if (wrong) return wrong;
      localStorage.removeItem(PIN);
      log(say('PIN turned off', 'PIN quitado'));
      box.close();
      toast(say('PIN turned off.', 'PIN quitado.'));
    });
    box.querySelector('[data-second]').onclick = () => box.close();
    box.addEventListener('close', () => { box.remove(); refresh(); });
  }

  /* ---------- the lock ---------- */
  let lockBox = null;
  const isLocked = () => root.classList.contains('numora-locked');
  function lock() {
    if (!pin()) return;
    localStorage.setItem(LOCKED, '1');
    root.classList.add('numora-locked');
    ready(showLock);
  }
  function unlock() {
    localStorage.removeItem(LOCKED);
    // Coming back counts as doing something, or the lock would close again.
    localStorage.setItem('numoraLastActive', String(Date.now()));
    openUp();
  }
  function openUp() {
    try { sessionStorage.setItem(OPEN, '1'); } catch {}
    root.classList.remove('numora-locked');
    const box = lockBox;
    lockBox = null;
    box?.remove();
  }
  function showLock() {
    if (lockBox || !isLocked()) return;
    lockBox = pinForm('numora-lock', '🔒', say('Numora is locked', 'Numora está bloqueada'), say('Type your PIN to open it.', 'Escribe tu PIN para abrirla.'), field('old', say('Your PIN', 'Tu PIN')), [say('Unlock', 'Abrir'), say('Forgot PIN', 'Olvidé mi PIN')], async values => {
      const wrong = await wrongPin(values.old || '');
      if (!wrong) unlock();
      return wrong;
    });
    // Esc must not open the lock. Browsers can close a window on the second Esc, so it opens again.
    lockBox.addEventListener('cancel', event => event.preventDefault());
    lockBox.addEventListener('close', () => { if (lockBox && isLocked()) lockBox.showModal(); });
    lockBox.querySelector('[data-second]').onclick = async () => {
      const go = await ask('🔑', say('Forgot your PIN?', '¿Olvidaste tu PIN?'), say('Numora will log you out. When you log in again, the PIN will be gone and you can make a new one.', 'Numora cerrará tu sesión. Cuando vuelvas a entrar, el PIN ya no estará y podrás crear otro.'), [['go', say('Log out', 'Cerrar sesión')], ['', say('Go back', 'Volver')]], true);
      if (go !== 'go') return;
      localStorage.setItem(FORGET, '1');
      window.numoraSafeLogOut?.(say('Logging out so you can make a new PIN.', 'Cerrando sesión para que puedas crear otro PIN.'));
    };
  }

  function away() {
    const last = Number(get('numoraLastActive')) || 0;
    return last > 0 && Date.now() - last > AWAY;
  }
  // Decide straight away, before the page shows.
  let known = me();
  if (!known) {
    // Nobody is logged in here, so whoever logs in next has just shown who they are.
    try { sessionStorage.setItem(OPEN, '1'); } catch {}
    localStorage.removeItem(LOCKED);
  } else if (pin()) {
    let open = false;
    try { open = sessionStorage.getItem(OPEN) === '1'; } catch {}
    if (get(LOCKED) || !open || away()) lock();
  }
  function tick() {
    const now = me();
    if (now !== known) {
      known = now;
      if (!now) {
        localStorage.removeItem(LOCKED);
        localStorage.removeItem(TRIES);
        if (isLocked()) openUp();
      }
    }
    if (!now && get(FORGET)) { localStorage.removeItem(PIN); localStorage.removeItem(FORGET); }
    if (now && !isLocked() && pin() && away()) lock();
    // One line in the activity list each time Numora is opened, so people can spot a visit that wasn't them.
    try { if (now && sessionStorage.getItem('numoraVisitLogged') !== now) { sessionStorage.setItem('numoraVisitLogged', now); log(say('Numora opened', 'Numora abierta')); } } catch {}
    if (now && !isLocked() && !document.querySelector('dialog[open]') && window.numoraPasskeysOn?.() && window.numoraPasskeyWanted(window.Clerk?.user)) offerPasskey();
    const wanted = Boolean(pin());
    document.querySelectorAll('[data-nsafe-lock-button]').forEach(b => { b.hidden = !wanted; b.textContent = say('🔒 Lock Numora', '🔒 Bloquear Numora'); });
  }
  window.addEventListener('storage', event => {
    if (event.key !== LOCKED) return;
    // Another tab locked or opened Numora.
    if (event.newValue && !isLocked()) lock();
    else if (!event.newValue && isLocked() && !away()) openUp();
  });

  /* ---------- hide the screen when this page isn't in front ---------- */
  const cover = () => root.classList.toggle('numora-hidden', get('numoraHideWhenAway') === 'true' && (document.hidden || !document.hasFocus()));
  window.addEventListener('blur', () => setTimeout(cover, 0));
  window.addEventListener('focus', cover);
  document.addEventListener('visibilitychange', cover);

  /* ---------- leaving Numora ---------- */
  document.addEventListener('click', async event => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link || get('numoraWarnLeaving') === 'false' || link.closest('[class*="cl-"]')) return;
    let to;
    try { to = new URL(link.href, location.href); } catch { return; }
    if (!/^https?:$/.test(to.protocol) || to.origin === location.origin) return;
    event.preventDefault();
    const go = await ask('🚪', say('You’re leaving Numora', 'Vas a salir de Numora'), `${say('This link goes to', 'Este enlace va a')} <b>${esc(to.hostname)}</b>. ${say('Numora doesn’t run that website. Don’t type your password or other private things there. Not sure? Ask a grown-up.', 'Numora no maneja ese sitio. No escribas allí tu contraseña ni cosas privadas. ¿Tienes dudas? Pregunta a un adulto.')}`, [['', say('Stay here', 'Quedarme')], ['go', say('Go there', 'Ir allí')]]);
    if (go === 'go') window.open(to.href, '_blank', 'noopener,noreferrer');
  }, true);

  /* ---------- private information in AI messages ---------- */
  // [name, Spanish name, what it looks like]. Kept narrow, so math like 555 - 123 is left alone.
  const PRIVATE = [
    ['an email address', 'un correo', /[^\s@,;:]+@[^\s@]+\.[a-z]{2,}/gi],
    ['a phone number', 'un teléfono', /(?<![\d.])(?:\+?\d{1,3}[ .-]?)?(?:\(\d{3}\) ?|\d{3}[.-])\d{3}[.-]\d{4}(?![\d.])/g],
    ['a phone number', 'un teléfono', /\b(?:my|our) (?:phone|cell|mobile)?(?: number)? is \+?[\d ().-]{7,}/gi],
    ['an ID number', 'un número de identidad', /(?<![\d-])\d{3}-\d{2}-\d{4}(?![\d-])/g],
    ['a card number', 'un número de tarjeta', /(?<!\d)(?:\d{4}[ -]){3}\d{4}(?!\d)/g],
    ['a password', 'una contraseña', /\b(?:password|passcode|contraseña)(?: is| es|:)\s*\S+/gi],
    ['a home address', 'una dirección', /\b(?:i live at|my address is|vivo en|mi dirección es)\s+[^.?!\n]*\d[^.?!\n]*/gi],
    ['a home address', 'una dirección', /\b\d{1,5} (?:[A-Z][a-z]+ ){1,3}(?:Street|St|Avenue|Ave|Road|Rd|Drive|Dr|Lane|Ln|Court|Ct|Boulevard|Blvd)\b/g],
  ];
  window.numoraFindPrivate = text => {
    let clean = String(text);
    const found = new Set();
    PRIVATE.forEach(([en, spanish, look]) => { clean = clean.replace(look, () => { found.add(say(en, spanish)); return say('[private]', '[privado]'); }); });
    return { clean, found: [...found] };
  };
  function guardAI() {
    const question = document.querySelector('#question'), send = window.send;
    if (!question || typeof send !== 'function') return;
    let asking = false;
    window.send = async text => {
      if (asking) return;
      const typed = (typeof text === 'string' && text ? text : question.value).trim();
      const { clean, found } = window.numoraFindPrivate(typed);
      if (get('numoraAIPrivacy') === 'false' || !found.length) return send(text);
      asking = true;
      const pick = await ask('🙊', say('Keep this private?', '¿Mantener esto en privado?'), `${say('Your message looks like it has', 'Parece que tu mensaje tiene')} <b>${esc(found.join(', '))}</b>. ${say('The AI doesn’t need that to help you.', 'La IA no lo necesita para ayudarte.')}`, [['clean', say('Take it out and send', 'Quitarlo y enviar')], ['', say('Change my message', 'Cambiar mi mensaje')], ['send', say('It’s not private, send it', 'No es privado, enviar')]]);
      asking = false;
      if (pick === 'clean') return send(clean);
      if (pick === 'send') return send(typed);
      question.value = typed;
      question.focus();
    };
  }

  /* ---------- passkeys ---------- */
  async function makePasskey(button) {
    button.disabled = true;
    try {
      await window.Clerk.user.createPasskey();
      log(say('Passkey made', 'Passkey creado'));
      toast(say('Passkey saved. You can use it to log in.', 'Passkey guardado. Puedes usarlo para entrar.'));
    } catch (error) {
      console.warn('Numora passkey:', error);
      const code = `${error?.code || ''} ${error?.errors?.[0]?.code || ''}`;
      // Clerk's own page can ask people to prove who they are first.
      if (/reverification/.test(code)) { document.querySelector('#utility-modal')?.classList.add('hidden'); window.Clerk.openUserProfile?.(); toast(say('Open Security, then add a passkey.', 'Abre Seguridad y agrega un passkey.')); }
      else toast(/already_exists/.test(code) ? say('This device already has a passkey for your account.', 'Este dispositivo ya tiene un passkey para tu cuenta.') : say('No passkey was made. You can try again.', 'No se creó el passkey. Puedes intentarlo otra vez.'));
    }
    button.disabled = false;
    refresh();
  }

  // They pressed Turn on a passkey in the sign up message, and now they have logged in.
  async function offerPasskey() {
    const pick = await ask('🔑', say('Turn on your passkey?', '¿Activar tu passkey?'), say('Next time you can log in with your face, fingerprint or device PIN. Only do this on your own device.', 'La próxima vez podrás entrar con tu cara, huella o el PIN de tu dispositivo. Hazlo solo en tu propio dispositivo.'), [['go', say('Turn it on', 'Activarlo')], ['', say('Not now', 'Ahora no')]]);
    if (pick === 'go') makePasskey(document.createElement('button'));
  }

  /* ---------- the card in Settings ---------- */
  const on = key => get(key) !== 'false';
  const checks = () => [
    [Boolean(Number(get('numoraAutoLogoutMinutes'))), say('Logs you out when you’re away', 'Cierra tu sesión si no estás')],
    [Boolean(pin()), say('PIN lock', 'Bloqueo con PIN')],
    [get('numoraHideWhenAway') === 'true', say('Hides the screen when you switch away', 'Oculta la pantalla si cambias de ventana')],
    [on('numoraWarnLeaving'), say('Warns before leaving Numora', 'Avisa antes de salir de Numora')],
    [on('numoraAIPrivacy'), say('Watches for private things in AI messages', 'Busca cosas privadas en los mensajes a la IA')],
  ];
  window.numoraSafetyCard = () => {
    const list = checks(), good = list.filter(c => c[0]).length, away = get('numoraAutoLogoutMinutes') || '0', hasPin = Boolean(pin());
    const tick = (key, checked, words) => `<label class="setting-check"><input type="checkbox" data-extra-setting="${key}" ${checked ? 'checked' : ''}><span>${words}</span></label>`;
    const button = (act, words, main) => `<button type="button" class="${main ? 'primary-btn' : 'secondary-btn'}" data-nsafe="${act}">${words}</button>`;
    const log = (window.readNumoraSecurityLog?.() || []).slice(0, 5);
    return `<div class="answer-setting nsafe-card" data-setting-cat="privacy">
      <strong>${say('🔒 Keep my account safe', '🔒 Protege tu cuenta')}</strong>
      <p>${say(`Safety check: ${good} of ${list.length} protections are on.`, `Revisión: ${good} de ${list.length} protecciones activas.`)}${good === list.length ? ' 🎉' : ''}</p>
      <div class="nsafe-score" aria-hidden="true"><i style="width:${good / list.length * 100}%"></i></div>
      ${good < list.length ? `<div class="settings-tool-buttons">${button('all', say('Turn on all protection', 'Activar toda la protección'), true)}</div>` : ''}
      <label class="setting-row">${say('Log me out when I’m away', 'Cerrar mi sesión si no estoy')}
        <select data-extra-setting="numoraAutoLogoutMinutes">${['0', '5', '15', '30', '60'].map(v => `<option value="${v}" ${away === v ? 'selected' : ''}>${v === '0' ? say('Never', 'Nunca') : say(`After ${v} minutes`, `Después de ${v} minutos`)}</option>`).join('')}</select>
      </label>
      ${tick('numoraHideWhenAway', get('numoraHideWhenAway') === 'true', say('Hide the screen when I switch to something else', 'Ocultar la pantalla cuando cambio a otra cosa'))}
      ${tick('numoraWarnLeaving', on('numoraWarnLeaving'), say('Warn me before I leave Numora for another website', 'Avisarme antes de ir a otro sitio web'))}
      ${tick('numoraAIPrivacy', on('numoraAIPrivacy'), say('Warn me before I send private things to the AI', 'Avisarme antes de enviar cosas privadas a la IA'))}
      ${tick('numoraConfirmLogout', get('numoraConfirmLogout') === 'true', say('Ask me before logging out', 'Preguntar antes de cerrar sesión'))}
      ${me() ? `<p style="margin-top:12px"><b>PIN</b>: ${hasPin ? say('on. Numora locks when you open it, or after 5 minutes away.', 'activado. Numora se bloquea al abrirla o después de 5 minutos.') : say('off. A PIN keeps other people out while you stay logged in.', 'desactivado. Un PIN protege tu cuenta sin cerrar tu sesión.')}</p>
      <div class="settings-tool-buttons">${hasPin ? button('lock', say('Lock now', 'Bloquear ahora')) + button('pin', say('Change PIN', 'Cambiar PIN')) + button('nopin', say('Turn off PIN', 'Quitar PIN')) : button('pin', say('Make a PIN', 'Crear un PIN'))}</div>
      <div class="settings-tool-buttons">${window.Clerk?.user ? button('devices', say('My devices and password', 'Mis dispositivos y contraseña')) : ''}<button type="button" class="secondary-btn" data-safe-logout>${say('Log out now', 'Cerrar sesión ahora')}</button></div>
      ${window.Clerk?.user && window.numoraPasskeysOn?.() ? `<p style="margin-top:12px"><b>${say('Passkey', 'Passkey')}</b>: ${window.Clerk.user.passkeys?.length ? say('on. You can log in with your face, fingerprint or device PIN.', 'activado. Puedes entrar con tu cara, huella o el PIN de tu dispositivo.') : say('off. A passkey lets you log in with your face, fingerprint or device PIN. Only make one on your own device.', 'desactivado. Un passkey te deja entrar con tu cara, huella o el PIN de tu dispositivo. Créalo solo en tu propio dispositivo.')}</p>
      <div class="settings-tool-buttons">${button('passkey', window.Clerk.user.passkeys?.length ? say('Add another passkey', 'Agregar otro passkey') : say('🔑 Make a passkey', '🔑 Crear un passkey'))}</div>` : ''}
      <p style="margin:12px 0 0"><b>${say('What happened on this device', 'Lo que pasó en este dispositivo')}</b></p>
      <ul class="nsafe-log">${log.map(item => `<li><span>${esc(item.type)}</span><small>${esc(new Date(item.at).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }))}</small></li>`).join('') || `<li>${say('Nothing yet.', 'Nada todavía.')}</li>`}</ul>` : `<p>${say('Log in to use a PIN.', 'Inicia sesión para usar un PIN.')}</p>`}
    </div>`;
  };
  function refresh() {
    tick();
    const card = document.querySelector('.nsafe-card');
    if (!card) return;
    const hidden = card.style.display;
    card.outerHTML = window.numoraSafetyCard();
    document.querySelector('.nsafe-card').style.display = hidden;
  }
  window.addEventListener('numora:setting-changed', event => {
    if (!/AutoLogout|HideWhenAway|WarnLeaving|AIPrivacy/.test(event.detail?.key || '')) return;
    const key = event.detail.key;
    refresh();
    document.querySelector(`.nsafe-card [data-extra-setting="${key}"]`)?.focus({ preventScroll: true });
  });
  document.addEventListener('click', event => {
    const act = event.target instanceof Element && event.target.closest('[data-nsafe]')?.dataset.nsafe;
    if (!act) return;
    if (act === 'lock') lock();
    if (act === 'pin') setPin();
    if (act === 'nopin') removePin();
    if (act === 'passkey') makePasskey(event.target.closest('button'));
    if (act === 'devices') { document.querySelector('#utility-modal')?.classList.add('hidden'); window.Clerk?.openUserProfile?.(); }
    if (act === 'all') {
      if (!Number(get('numoraAutoLogoutMinutes'))) localStorage.setItem('numoraAutoLogoutMinutes', '15');
      ['numoraHideWhenAway', 'numoraWarnLeaving', 'numoraAIPrivacy'].forEach(key => localStorage.setItem(key, 'true'));
      window.saveCurrentAccountProgress?.();
      window.refreshSettingsCodeDisplay?.();
      refresh();
      if (me() && !pin()) setPin(); else toast(say('All protection is on.', 'Toda la protección está activada.'));
    }
  });

  ready(() => {
    const button = '<button type="button" data-nsafe="lock" data-nsafe-lock-button hidden></button>';
    const menu = document.querySelector('#top-menu [data-group="account"] > div'), side = document.querySelector('#settingsBtn');
    menu?.insertAdjacentHTML('beforeend', button.replace('type=', 'class="header-btn" type='));
    side?.insertAdjacentHTML('afterend', button.replace('type=', 'class="side-btn" type='));
    guardAI();
    tick();
    setInterval(tick, 1000);
  });
})();
