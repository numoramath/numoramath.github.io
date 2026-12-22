/* Extra help for logging in and signing up. Works on Numora's own form (index.html)
   and on the Numora AI form (ai.html), and adds help to the guest page. */
(() => {
  const FORMS = [
    { modal: '#auth-modal', box: '.auth-modal', name: '#name-input', email: '#email-input', pass: '#password-input', confirm: '#asec-confirm-pw', submit: '#auth-submit', error: '#auth-error', title: '#auth-title', copy: '#auth-copy', toggle: '#toggle-password', switcher: '#auth-switch button', minPass: 8, needsNumber: true },
    { modal: '#authModal', box: '.modal', name: '#nameInput', email: '#emailInput', pass: '#passwordInput', confirm: '', submit: '#authSubmit', error: '#authError', title: '#authTitle', copy: '#authCopy', toggle: '#togglePassword', switcher: '#switchText button', minPass: 6, needsNumber: false }
  ];
  const form = FORMS.find(f => document.querySelector(f.modal));
  const $ = s => (s ? document.querySelector(s) : null);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const readJson = (key, fallback, store = localStorage) => { try { const v = JSON.parse(store.getItem(key) || 'null'); return v && typeof v === 'object' ? v : fallback; } catch { return fallback; } };
  const REMEMBER = 'numoraRememberedEmails', DRAFT = 'numoraSignupDraft', PENDING = 'numoraPendingSetup';
  const COLORS = [['Peach', '#f4c7a9', '#8a4322'], ['Sky', '#bfe0ff', '#1d4d80'], ['Mint', '#bdeed9', '#12614a'], ['Grape', '#d9cfff', '#4a3aa0'], ['Rose', '#ffccd8', '#96264a'], ['Sunny', '#ffe49a', '#775400']];
  const SUBJECTS = ['Math', 'Science', 'English', 'History', 'Geography', 'Coding', 'Art & Music'];
  const GRADES = ['Pre-K', 'Kindergarten', ...Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`), 'College'];
  window.numoraSetupOptions = { COLORS, SUBJECTS, GRADES };

  /* ---------- small helpers ---------- */
  const isEmail = v => /^\S+@\S+\.\S{2,}$/.test(v);
  const accountExists = email => Object.keys(readJson('numoraAccounts', {})).some(key => key.toLowerCase() === email);
  const remembered = () => { const list = readJson(REMEMBER, []); return Array.isArray(list) ? list.filter(x => x && isEmail(x.email || '')) : []; };
  const saveRemembered = list => (list.length ? localStorage.setItem(REMEMBER, JSON.stringify(list.slice(0, 4))) : localStorage.removeItem(REMEMBER));
  window.numoraForgetEmails = () => { localStorage.removeItem(REMEMBER); sessionStorage.removeItem(DRAFT); };

  const DOMAINS = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com'];
  function distance(a, b) {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let last = row[0]; row[0] = i;
      for (let j = 1; j <= b.length; j++) { const keep = row[j]; row[j] = Math.min(row[j] + 1, row[j - 1] + 1, last + (a[i - 1] === b[j - 1] ? 0 : 1)); last = keep; }
    }
    return row[b.length];
  }
  function fixedEmail(email) {
    const at = email.lastIndexOf('@');
    if (at < 1) return '';
    const domain = email.slice(at + 1).toLowerCase();
    if (domain.length < 5 || DOMAINS.includes(domain)) return '';
    const near = DOMAINS.map(d => [distance(domain, d), d]).sort((a, b) => a[0] - b[0])[0];
    return near[0] <= 2 ? `${email.slice(0, at)}@${near[1]}` : '';
  }
  window.numoraFixEmail = fixedEmail;

  const WORDS = 'apple beach bridge bubble cactus candle castle cloud comet cookie coral dragon eagle ember falcon feather forest galaxy garden giraffe guitar harbor hazel island jungle kettle kitten ladder lemon lizard magnet maple marble meadow meteor mango nickel ocean orbit orchid otter paddle panda parrot pebble pepper pirate planet pocket puzzle rabbit raven ribbon river robot rocket saddle sailor shadow silver spider sunset tiger tulip turtle velvet violet walnut window winter wizard yellow zebra zigzag'.split(' ');
  function easyPassword() {
    const pick = max => crypto.getRandomValues(new Uint32Array(1))[0] % max;
    const words = Array.from({ length: 4 }, () => { const w = WORDS[pick(WORDS.length)]; return w[0].toUpperCase() + w.slice(1); });
    return `${words.join('-')}-${10 + pick(90)}`;
  }

  const setValue = (input, value) => { if (!input) return; input.value = value; input.dispatchEvent(new Event('input', { bubbles: true })); };
  const say = message => (typeof window.showToast === 'function' ? window.showToast(message) : typeof window.toast === 'function' ? window.toast(message) : undefined);

  /* ---------- the form ---------- */
  const setup = { color: '', grade: '', goal: '', subject: '' };
  let wasOpen = false, lastMode = '', capsOn = false, hideTimer = 0, busy = 0;

  const mode = () => ($(form.title)?.textContent.startsWith('Create') ? 'signup' : 'login');
  const isOpen = () => { const m = $(form.modal); return Boolean(m && !m.classList.contains('hidden')); };

  function build() {
    const box = $(form.modal)?.querySelector(form.box);
    const email = $(form.email), pass = $(form.pass), name = $(form.name);
    if (!box || !email || !pass) return;
    if (!box.querySelector('.ap-top')) {
      $(form.copy)?.insertAdjacentHTML('afterend', `<div class="ap-top"><p class="ap-greet" data-ap="greet"></p><p class="ap-warn" data-ap="offline" role="status" hidden>You’re offline. Check your internet, then try again.</p>
        <div class="ap-steps" data-ap="steps" hidden><span><i></i></span><small></small></div></div>`);
    }
    if (!box.querySelector('.ap-recent')) email.closest('label').insertAdjacentHTML('beforebegin', '<div class="ap-recent" data-ap="recent" hidden></div>');
    if (!box.querySelector('.ap-email')) {
      email.closest('label').insertAdjacentHTML('afterend', `<div class="ap-email"><p class="ap-line"><span data-ap="emailnote" role="status"></span><button type="button" data-ap-do="clear-email" hidden>Clear</button></p>
        <div class="ap-chips" data-ap="endings" hidden>${DOMAINS.map(d => `<button type="button" data-ap-ending="${d}">@${d}</button>`).join('')}</div>
        <label class="ap-check" data-ap="remember"><input type="checkbox" id="ap-remember"> Remember my email on this device</label></div>`);
      const box2 = box.querySelector('#ap-remember');
      if (box2) box2.checked = remembered().length > 0;
    }
    if (name && !box.querySelector('.ap-name')) name.closest('label').insertAdjacentHTML('afterend', '<div class="ap-name"><span class="ap-face" data-ap="face" aria-hidden="true">?</span><small data-ap="letters"></small></div>');
    if (!box.querySelector('.ap-pass')) {
      pass.closest('label').insertAdjacentHTML('afterend', `<div class="ap-pass"><p class="ap-warn" data-ap="caps" role="status" hidden>Caps Lock is on.</p>
        <ul class="ap-rules" data-ap="rules" hidden></ul><p class="ap-warn" data-ap="nameinpass" hidden>Don’t put your name in your password. It’s easy to guess.</p>
        <div class="ap-chips" data-ap="passtools" hidden><button type="button" data-ap-do="easy-pass">Make one I can remember</button><button type="button" data-ap-do="copy-pass">Copy password</button></div></div>`);
    }
    if (!box.querySelector('.ap-setup')) {
      const options = (list, first) => `<option value="">${first}</option>${list.map(x => `<option>${esc(x)}</option>`).join('')}`;
      $(form.submit).insertAdjacentHTML('beforebegin', `<p class="ap-line ap-tries" data-ap="tries" role="status" hidden></p><fieldset class="ap-setup" data-ap="setup" hidden><legend>Make it yours (you can skip this)</legend>
        <div class="ap-colors" role="group" aria-label="Avatar color">${COLORS.map(([n, bg]) => `<button type="button" data-ap-color="${n}" style="background:${bg}" aria-label="${n}" aria-pressed="false" title="${n}"></button>`).join('')}</div>
        <div class="ap-picks"><select data-ap-set="grade" aria-label="Your grade">${options(GRADES, 'Your grade')}</select>
        <select data-ap-set="goal" aria-label="Daily goal"><option value="">Daily goal</option>${[3, 5, 10, 15, 20].map(n => `<option value="${n}">${n} questions a day</option>`).join('')}</select>
        <select data-ap-set="subject" aria-label="Favorite subject">${options(SUBJECTS, 'Favorite subject')}</select></div>
        <small>Under 13? Ask a grown-up before you sign up.</small></fieldset>`);
    }
  }

  const part = key => $(form.modal)?.querySelector(`[data-ap="${key}"]`);
  const show = (key, on) => { const el = part(key); if (el && el.hidden === on) el.hidden = !on; };
  const text = (key, value) => { const el = part(key); if (el && el.textContent !== value) el.textContent = value; };

  function drawRecent() {
    const el = part('recent');
    if (!el) return;
    const list = mode() === 'login' ? remembered() : [];
    el.hidden = !list.length;
    el.innerHTML = list.map(x => `<span><button type="button" data-ap-pick="${esc(x.email)}">${esc(x.email)}</button><button type="button" data-ap-forget="${esc(x.email)}" aria-label="Forget ${esc(x.email)}">×</button></span>`).join('');
  }

  function refresh() {
    if (!form || !isOpen()) return;
    const signup = mode() === 'signup';
    const email = ($(form.email)?.value || '').trim().toLowerCase(), pass = $(form.pass)?.value || '', name = ($(form.name)?.value || '').trim();
    const confirm = $(form.confirm)?.value || '';
    const hour = new Date().getHours();
    text('greet', hour < 5 ? 'Up late? Welcome.' : hour < 12 ? 'Good morning!' : hour < 18 ? 'Good afternoon!' : 'Good evening!');
    show('offline', navigator.onLine === false);

    // Email: check mark, spelling fix, account already used, last log in.
    const fix = fixedEmail(email), note = part('emailnote');
    const last = remembered().find(x => x.email === email)?.last;
    let html = '';
    if (fix) html = `Did you mean <button type="button" data-ap-fix="${esc(fix)}">${esc(fix)}</button>?`;
    else if (isEmail(email) && signup && accountExists(email)) html = 'This email already has an account. <button type="button" data-ap-do="go-login">Log in instead</button>';
    else if (isEmail(email)) html = `<b class="ap-good">✓</b> Email looks good${!signup && last ? `. Last log in: ${esc(new Date(last).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }))}` : ''}`;
    if (note && note.innerHTML !== html && note.dataset.html !== html) { note.innerHTML = html; note.dataset.html = html; }
    const clear = $(form.modal).querySelector('[data-ap-do="clear-email"]');
    if (clear) clear.hidden = !email;
    show('endings', Boolean(email) && !/@.+/.test(email));

    // Name: letters left and picture preview.
    const letters = name.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, '').length;
    text('letters', letters ? `${Math.max(0, 20 - letters)} letters left` : 'This is how your picture will look.');
    const face = part('face');
    if (face) {
      face.closest('.ap-name').hidden = !signup;
      face.textContent = name ? name.slice(0, 2).toUpperCase() : '?';
      const color = COLORS.find(c => c[0] === setup.color) || COLORS[0];
      face.style.background = color[1]; face.style.color = color[2];
    }

    // Password.
    show('caps', capsOn);
    const rules = [[`At least ${form.minPass} characters`, pass.length >= form.minPass], ['Has a number', /\d/.test(pass)], ['Big and small letters', /[a-z]/.test(pass) && /[A-Z]/.test(pass)]];
    if (form.confirm) rules.push(['Both passwords match', Boolean(pass) && pass === confirm]);
    show('rules', signup);
    const rulesHtml = rules.map(([label, ok]) => `<li class="${ok ? 'ok' : ''}">${ok ? '✓' : '○'} ${label}</li>`).join('');
    const ul = part('rules');
    if (ul && ul.dataset.html !== rulesHtml) { ul.innerHTML = rulesHtml; ul.dataset.html = rulesHtml; }
    const firstName = name.split(/\s+/)[0].toLowerCase();
    show('nameinpass', signup && firstName.length > 2 && pass.toLowerCase().includes(firstName));
    show('passtools', signup);
    show('setup', signup);

    // Sign up steps.
    const steps = [letters >= 2, isEmail(email) && !accountExists(email), pass.length >= form.minPass && (!form.needsNumber || /\d/.test(pass)), ...(form.confirm ? [Boolean(pass) && pass === confirm] : [])];
    const done = steps.filter(Boolean).length;
    show('steps', signup);
    const bar = part('steps');
    if (bar) { bar.querySelector('i').style.width = `${(done / steps.length) * 100}%`; const t = done === steps.length ? 'All set. Press Create account.' : `${done} of ${steps.length} steps done`; if (bar.querySelector('small').textContent !== t) bar.querySelector('small').textContent = t; }

    // Tries left, or how long to wait (the lock itself is in auth-security.js).
    const record = signup || !form.confirm ? null : readJson('numoraLoginAttempts', {})[email];
    const wait = record?.lockedUntil ? Math.ceil((record.lockedUntil - Date.now()) / 1000) : 0;
    show('tries', wait > 0 || record?.count > 0);
    text('tries', wait > 0 ? `Too many tries. You can try again in ${wait} seconds.` : record?.count > 0 ? `${5 - record.count} ${5 - record.count === 1 ? 'try' : 'tries'} left before a short wait.` : '');
    $(form.error)?.setAttribute('role', 'alert');
  }

  function onOpen() {
    build();
    drawRecent();
    if (mode() === 'signup') {
      const draft = readJson(DRAFT, {}, sessionStorage);
      if (draft.name && !$(form.name).value) setValue($(form.name), draft.name);
      if (draft.email && !$(form.email).value) setValue($(form.email), draft.email);
    } else {
      const only = remembered()[0];
      if (only && !$(form.email).value) setValue($(form.email), only.email);
    }
    refresh();
    const first = mode() === 'signup' && !$(form.name).value ? $(form.name) : !$(form.email).value ? $(form.email) : $(form.pass);
    first?.focus({ preventScroll: true });
  }

  function watchSubmit() {
    const button = $(form.submit), email = $(form.email).value.trim().toLowerCase(), signup = mode() === 'signup';
    const keep = $('#ap-remember')?.checked, label = button.textContent, draftName = $(form.name)?.value.trim();
    if (signup && (setup.color || setup.grade || setup.goal || setup.subject)) sessionStorage.setItem(PENDING, JSON.stringify({ email, ...setup }));
    clearInterval(busy);
    const started = Date.now();
    setTimeout(() => {
      if (!isOpen() || $(form.error)?.textContent) return;
      button.disabled = true; button.textContent = signup ? 'Creating…' : 'Checking…'; button.setAttribute('aria-busy', 'true');
    }, 0);
    const finish = () => { clearInterval(busy); button.disabled = false; button.removeAttribute('aria-busy'); if (/…$/.test(button.textContent)) button.textContent = label; refresh(); setTimeout(refresh, 150); };
    busy = setInterval(() => {
      if (!isOpen()) {
        finish();
        if ((localStorage.getItem('numoraActiveEmail') || '').toLowerCase() !== email) return;
        // Tells clerk-auth.js this person logged in here, not through Clerk.
        localStorage.setItem('numoraLocalSession', email);
        // Skip app.js's old one-time progress resets, which would wipe a new account's grade.
        localStorage.setItem('numoraProgressResetV2', 'true'); localStorage.setItem('numoraGradeLevelV3', 'true');
        const others = remembered().filter(x => x.email !== email);
        saveRemembered(keep ? [{ email, last: Date.now() }, ...others] : others);
        sessionStorage.removeItem(DRAFT);
        applySetup();
      } else if ($(form.error)?.textContent) {
        finish();
        const box = $(form.modal).querySelector(form.box);
        box.classList.remove('ap-shake'); void box.offsetWidth; box.classList.add('ap-shake');
        if (signup) { sessionStorage.removeItem(PENDING); sessionStorage.setItem(DRAFT, JSON.stringify({ name: draftName, email })); }
      } else if (Date.now() - started > 20000) finish();
    }, 100);
  }

  /* Gives a new account the picture, grade, goal and subject picked at sign up. */
  function applySetup() {
    const picked = readJson(PENDING, null, sessionStorage);
    const email = (localStorage.getItem('numoraActiveEmail') || '').toLowerCase();
    if (!picked || picked.email !== email) return;
    sessionStorage.removeItem(PENDING);
    window.numoraApplySetup(picked);
  }
  window.numoraApplySetup = picked => {
    const space = { ...readJson('numoraMySpace', {}) };
    if (picked.color) space.color = picked.color;
    if (picked.subject) space.subject = picked.subject;
    space.setupDone = true;
    const values = { numoraMySpace: JSON.stringify(space) };
    if (GRADES.includes(picked.grade)) values.numoraGrade = picked.grade;
    if (picked.goal) values.numoraDailyGoal = String(picked.goal);
    Object.entries(values).forEach(([key, value]) => localStorage.setItem(key, value));
    if (typeof window.saveCurrentAccountProgress === 'function') {
      if (values.numoraGrade) window.numoraSetGrade?.(values.numoraGrade);
      window.saveCurrentAccountProgress();
      window.syncProfile?.();
      window.homeView?.();
    } else {
      const accounts = readJson('numoraAccounts', {}), email = (localStorage.getItem('numoraActiveEmail') || '').toLowerCase();
      if (accounts[email]) { accounts[email].progress = { ...(accounts[email].progress || {}), ...values }; localStorage.setItem('numoraAccounts', JSON.stringify(accounts)); }
    }
  };

  if (form) {
    build();
    const check = () => {
      const open = isOpen(), now = mode();
      if (open && (!wasOpen || now !== lastMode)) { wasOpen = true; lastMode = now; setTimeout(onOpen, 0); }
      else if (!open) { wasOpen = false; capsOn = false; }
    };
    new MutationObserver(check).observe($(form.modal), { attributes: true, attributeFilter: ['class'], subtree: true, childList: true });
    check();
    setInterval(() => { if (isOpen()) { build(); refresh(); } }, 1000);
    ['online', 'offline'].forEach(name => window.addEventListener(name, refresh));

    document.addEventListener('input', event => {
      const t = event.target;
      if (!(t instanceof Element) || !t.closest(form.modal)) return;
      if (t.matches(form.name) && /(^|[ '-])[a-zà-ÿ]/.test(t.value)) {
        const at = t.selectionStart;
        t.value = t.value.replace(/(^|[ '-])([a-zà-ÿ])/g, (_, gap, letter) => gap + letter.toUpperCase());
        t.setSelectionRange(at, at);
      }
      if (mode() === 'signup' && t.matches(`${form.name},${form.email}`)) sessionStorage.setItem(DRAFT, JSON.stringify({ name: $(form.name).value, email: $(form.email).value.trim() }));
      refresh();
    });
    document.addEventListener('change', event => {
      const pick = event.target instanceof Element && event.target.closest('[data-ap-set]');
      if (pick) setup[pick.dataset.apSet] = pick.value;
    });

    // On window so this runs before the page's own submit code.
    window.addEventListener('click', event => {
      const t = event.target instanceof Element ? event.target : null;
      if (!t || !t.closest(form.modal)) return;
      if (t.closest(form.submit)) { if (form.confirm) { const e = $(form.error); if (e) e.textContent = ''; } watchSubmit(); return; }
      if (t.closest(form.toggle)) {
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => { const p = $(form.pass); if (p?.type === 'text') { p.type = 'password'; $(form.toggle).textContent = 'Show password'; } }, 10000);
        return;
      }
      const color = t.closest('[data-ap-color]');
      if (color) { setup.color = color.dataset.apColor; $(form.modal).querySelectorAll('[data-ap-color]').forEach(b => b.setAttribute('aria-pressed', String(b === color))); refresh(); return; }
      const pick = t.closest('[data-ap-pick]');
      if (pick) { setValue($(form.email), pick.dataset.apPick); $(form.pass).focus(); return; }
      const forget = t.closest('[data-ap-forget]');
      if (forget) { if ($(form.email).value === forget.dataset.apForget) setValue($(form.email), ''); saveRemembered(remembered().filter(x => x.email !== forget.dataset.apForget)); drawRecent(); refresh(); return; }
      const fix = t.closest('[data-ap-fix]');
      if (fix) { setValue($(form.email), fix.dataset.apFix); return; }
      const ending = t.closest('[data-ap-ending]');
      if (ending) { setValue($(form.email), `${$(form.email).value.trim().replace(/@.*$/, '')}@${ending.dataset.apEnding}`); $(form.pass).focus(); return; }
      const action = t.closest('[data-ap-do]')?.dataset.apDo;
      if (action === 'clear-email') { setValue($(form.email), ''); $(form.email).focus(); }
      else if (action === 'go-login') { const email = $(form.email).value; $(form.switcher)?.click(); setTimeout(() => setValue($(form.email), email), 30); }
      else if (action === 'easy-pass') {
        const made = easyPassword();
        setValue($(form.pass), made); if ($(form.confirm)) setValue($(form.confirm), made);
        $(form.pass).type = 'text'; $(form.toggle).textContent = 'Don’t show password';
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => { const p = $(form.pass); if (p) { p.type = 'password'; $(form.toggle).textContent = 'Show password'; } }, 20000);
      } else if (action === 'copy-pass') {
        const value = $(form.pass).value;
        if (!value) say('Type or make a password first.');
        else navigator.clipboard?.writeText(value).then(() => say('Password copied. Keep it somewhere safe.'), () => say('Your browser didn’t allow copying.'));
      }
    }, true);

    document.addEventListener('keydown', event => {
      if (!isOpen()) return;
      if (event.getModifierState) { const on = event.getModifierState('CapsLock'); if (on !== capsOn) { capsOn = on; refresh(); } }
      const inside = event.target instanceof Element && event.target.closest(form.modal);
      if (event.key === 'Escape') { $(form.modal).classList.add('hidden'); return; }
      if (event.key === 'Enter' && inside && !$(form.modal).querySelector('form') && event.target.matches('input:not([type=checkbox])')) { event.preventDefault(); if (!$(form.submit).disabled) $(form.submit).click(); return; }
      if (event.key === 'Tab') {
        const stops = [...$(form.modal).querySelectorAll('button,input,select,a[href]')].filter(el => !el.disabled && el.offsetParent !== null);
        if (!stops.length) return;
        const first = stops[0], last = stops[stops.length - 1];
        if (!inside) { event.preventDefault(); first.focus(); }
        else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- guest page ---------- */
  const content = document.querySelector('#app-content');
  if (!content) return;
  let trial = null;
  const newTrial = () => { const a = 2 + Math.floor(Math.random() * 8), b = 2 + Math.floor(Math.random() * 8); trial = { a, b }; };
  const statusText = () => {
    if (navigator.onLine === false) return ['bad', 'You’re offline, so logging in won’t work yet.'];
    const state = window.numoraClerkState;
    if (state === 'ready') return ['good', 'Log in is working.'];
    if (state === 'failed') return ['bad', 'Log in couldn’t load. Try again, or use this device’s own login.'];
    return ['wait', 'Getting log in ready…'];
  };
  function guestPage() {
    const card = content.querySelector('.guest-explore-card') || (content.querySelector('.empty-state [data-clerk-open]') && content.querySelector('.empty-state'));
    if (!card) return;
    let box = content.querySelector('.ap-guest');
    if (!box) {
      if (!trial) newTrial();
      card.insertAdjacentHTML('afterend', `<div class="ap-guest">
        <p class="ap-status" role="status"><i></i><span></span><button type="button" class="text-link" data-ap-guest="retry" hidden>Try again</button></p>
        <section class="card"><h3>Try a question first</h3><p>What is <strong data-ap-trial></strong>?</p><div class="ap-row"><input type="number" inputmode="numeric" aria-label="Your answer" data-ap-answer><button type="button" class="primary-btn" data-ap-guest="check">Check</button></div><p data-ap-result role="status"></p></section>
        <section class="card"><h3>Guest or account?</h3><table><thead><tr><th></th><th>Guest</th><th>Account</th></tr></thead><tbody>${[['Lessons and labs', 1, 1], ['Keeps your XP and streak', 0, 1], ['Keeps notes and mistakes', 0, 1], ['Works on your other devices', 0, 1]].map(([label, g, a]) => `<tr><th>${label}</th><td>${g ? 'Yes' : 'No'}</td><td>${a ? 'Yes' : 'No'}</td></tr>`).join('')}</tbody></table></section>
        <section class="card"><h3>Help with logging in</h3>
          <details><summary>I forgot my password</summary><p>Press Log in, type your email, then choose “Forgot password?”. A code goes to your email.</p></details>
          <details><summary>The code didn’t come</summary><p>Look in your spam or junk mail, check the email is spelled right, then ask for a new code.</p></details>
          <details><summary>I’m on a shared computer</summary><p>Log out when you finish. In My space, “Leave a shared computer” also forgets your email.</p></details>
          <details><summary>Do I need an account?</summary><p>No. You can learn as a guest, but nothing is saved when you leave.</p></details></section></div>`);
      box = content.querySelector('.ap-guest');
    }
    const q = box.querySelector('[data-ap-trial]'), want = `${trial.a} × ${trial.b}`;
    if (q.textContent !== want) q.textContent = want;
    const [kind, line] = statusText(), status = box.querySelector('.ap-status');
    if (status.dataset.kind !== kind) status.dataset.kind = kind;
    if (status.querySelector('span').textContent !== line) status.querySelector('span').textContent = line;
    const retry = status.querySelector('button');
    if (retry.hidden !== (kind !== 'bad')) retry.hidden = kind !== 'bad';
  }
  new MutationObserver(guestPage).observe(content, { childList: true });
  setInterval(guestPage, 1500);
  guestPage();
  const checkTrial = () => {
    const input = content.querySelector('[data-ap-answer]'), out = content.querySelector('[data-ap-result]');
    if (!input.value.trim()) return;
    if (Number(input.value) === trial.a * trial.b) { out.textContent = `Yes! ${trial.a} × ${trial.b} = ${trial.a * trial.b}. Here’s another one.`; newTrial(); input.value = ''; guestPage(); }
    else out.textContent = `Not yet. Try adding ${trial.a} together ${trial.b} times.`;
  };
  content.addEventListener('click', event => {
    const action = event.target instanceof Element && event.target.closest('[data-ap-guest]')?.dataset.apGuest;
    if (action === 'retry') location.reload();
    if (action === 'check') checkTrial();
  });
  content.addEventListener('keydown', event => { if (event.key === 'Enter' && event.target.matches?.('[data-ap-answer]')) checkTrial(); });
})();
