/* Clerk log in for the Numora AI page. It is the same log in as the main Numora page, so
   logging in on one page logs you in on the other. Clerk decides how long that lasts
   (Clerk dashboard > Sessions, set to 30 days). */
(() => {
  const key = String(window.NUMORA_CLERK_PUBLISHABLE_KEY || '').trim();
  if (!key) return; // Without Clerk, the form in ai-auth.js stays the way to log in.
  const $ = selector => document.querySelector(selector);
  const openForm = window.openAuth;
  const active = () => (localStorage.getItem('numoraActiveEmail') || '').trim().toLowerCase();
  let clerk = null, failed = false, waiting = '', leaving = false;
  window.numoraClerkState = 'loading';

  // Accounts made with this page's old form only exist on this device, so they need the old form.
  const hasDeviceAccounts = () => {
    let old = {};
    try { old = JSON.parse(localStorage.getItem('numoraAIAccounts') || '{}') || {}; } catch {}
    return Object.values(aiReadAccounts()).some(a => a?.passwordHash || a?.password) || Object.keys(old).length > 0;
  };
  const usedEmailMessage = () => Boolean(window.numoraUsedEmailMessage?.(mode => openClerk(mode === 'signUp' ? 'signup' : 'login')));
  const deviceSession = () => Boolean(active()) && localStorage.getItem('numoraLocalSession') === active() && Boolean(aiAccountFor(active())?.passwordHash);

  const bar = document.createElement('div');
  bar.className = 'clerk-bar hidden';
  bar.innerHTML = '<button type="button" data-clerk-bar="device">Use my old Numora AI login</button>';
  document.body.appendChild(bar);
  const closeClerk = () => { clerk?.closeSignIn?.(); clerk?.closeSignUp?.(); bar.classList.add('hidden'); };
  bar.addEventListener('click', event => {
    if (!event.target.closest('[data-clerk-bar]')) return;
    closeClerk();
    openForm('login');
  });
  // Clerk's own × closes only its box, so hide the bar as well.
  new MutationObserver(() => {
    if (!bar.classList.contains('hidden') && bar.dataset.seen && !$('.cl-modalBackdrop')) bar.classList.add('hidden');
    if ($('.cl-modalBackdrop')) bar.dataset.seen = '1';
  }).observe(document.body, { childList: true, subtree: true });

  function openClerk(mode) {
    $('#authModal').classList.add('hidden');
    if (window.numoraNeedsWebsite?.(() => localStorage.setItem('numoraGuestSession', '1'))) { bar.classList.toggle('hidden', !hasDeviceAccounts()); return; }
    const here = location.origin + location.pathname;
    const options = { fallbackRedirectUrl: here, signUpFallbackRedirectUrl: here, signInFallbackRedirectUrl: here };
    try {
      if (mode === 'signup') clerk.openSignUp({ ...options, oidcPrompt: 'select_account' }); else clerk.openSignIn(options);
      delete bar.dataset.seen;
      bar.classList.toggle('hidden', !hasDeviceAccounts());
    } catch (error) {
      console.error('Numora AI: Clerk could not open:', error);
      bar.classList.add('hidden');
      openForm(mode);
    }
  }

  window.openAuth = mode => {
    if (failed) return openForm(mode);
    if (clerk) return clerk.user ? toast('You are already logged in') : openClerk(mode);
    waiting = mode;
    toast('Getting log in ready…');
  };

  function showLoggedIn(account) {
    aiShowName(account.name);
    localStorage.setItem('numoraUser', account.name);
    localStorage.setItem('numoraAIUser', account.name);
    const ends = clerk.session?.expireAt ? new Date(clerk.session.expireAt) : null;
    $('#accountStatus').textContent = ends && !Number.isNaN(+ends) ? `Logged in until ${ends.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}` : 'Logged in';
  }

  // Someone signed up with an email that already has an account. Log them out again and tell them.
  async function refuseUsedEmail() {
    leaving = true;
    closeClerk();
    try { await clerk.signOut({ redirectUrl: location.origin + location.pathname }); } catch (error) {
      console.error('Numora AI: Clerk could not log out:', error);
      window.numoraForgetUsedEmail?.();
    }
    leaving = false;
    if (clerk.user) applyUser(clerk.user); else usedEmailMessage();
  }

  function applyUser(user) {
    if (leaving) return;
    if (user && active() !== user.primaryEmailAddress?.emailAddress?.trim().toLowerCase() && window.numoraSignUpUsedEmail?.(user)) { refuseUsedEmail(); return; }
    if (user) {
      localStorage.removeItem('numoraGuestSession');
      const email = user.primaryEmailAddress?.emailAddress?.trim().toLowerCase();
      if (!email) return;
      if (active() === email) aiSaveProgress();
      const picked = numoraClerkAccount(user, aiAccountFor(email));
      const accounts = aiReadAccounts();
      accounts[email] = picked.account;
      aiSaveAccounts(accounts);
      localStorage.setItem('numoraAIHasVisited', 'true');
      // Don't close a chat that is already open for this person.
      if (active() !== email || window.aiChatStorageKey !== `numoraAIChats:${email}`) aiSignIn(email, picked.name);
      localStorage.removeItem('numoraLocalSession');
      closeClerk();
      $('#authModal').classList.add('hidden');
      showLoggedIn(picked);
      return;
    }
    if (deviceSession()) return;
    if (active() || localStorage.getItem('numoraAIUser')) {
      aiSignOut('Your log in ended. Please log in again.');
      openClerk('login');
    }
  }

  $('#signoutBtn').onclick = async () => {
    if (!clerk?.user) {
      // Never say "signed out" while Clerk may still have this person logged in.
      if (!deviceSession() && !clerk) return toast(failed ? 'You’re offline. Connect to the internet to log out.' : 'Still loading. Try again in a moment.');
      return aiSignOut();
    }
    leaving = true;
    const button = $('#signoutBtn');
    button.disabled = true;
    aiSaveProgress();
    try {
      await clerk.signOut({ redirectUrl: location.origin + location.pathname });
      aiSignOut();
    } catch (error) {
      console.error('Numora AI: Clerk could not log out:', error);
      toast('Log out didn’t work. Check your internet and try again.');
    }
    leaving = false;
    button.disabled = false;
  };

  // Another tab logged in, logged out or changed account.
  window.addEventListener('storage', event => {
    if (event.key === 'numoraActiveEmail' && (event.newValue || '').trim().toLowerCase() !== shownEmail()) location.reload();
    // The nickname was changed on the main page.
    if (event.key === 'numoraMySpace' && active()) aiShowName(localStorage.getItem('numoraUser'));
  });
  const shownEmail = () => String(window.aiChatStorageKey || '').split('numoraAIChats:')[1] || '';

  const loadScript = (src, attributes = {}) => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.crossOrigin = 'anonymous';
    Object.entries(attributes).forEach(([name, value]) => script.setAttribute(name, value));
    script.onload = resolve;
    script.onerror = () => reject(new Error('Clerk could not load.'));
    document.head.appendChild(script);
  });

  (async () => {
    try {
      const domain = atob(key.split('_')[2]).replace(/\$$/, '');
      await loadScript(`https://${domain}/npm/@clerk/ui@1/dist/ui.browser.js`);
      await loadScript(`https://${domain}/npm/@clerk/clerk-js@6/dist/clerk.browser.js`, { 'data-clerk-publishable-key': key });
      await window.Clerk.load({ ui: { ClerkUI: window.__internal_ClerkUICtor } });
      clerk = window.Clerk;
      window.numoraClerkState = 'ready';
      // undefined means Clerk is still working it out; only null means logged out.
      clerk.addListener(({ user }) => { if (user !== undefined) applyUser(user); });
      applyUser(clerk.user || null);
      const firstVisit = localStorage.getItem('numoraAIHasVisited') !== 'true' && localStorage.getItem('numoraGuestSession') !== '1';
      localStorage.setItem('numoraAIHasVisited', 'true');
      if (leaving || (!clerk.user && usedEmailMessage())) return;
      if (!clerk.user && !active() && (waiting || firstVisit)) openClerk(waiting || 'signup');
    } catch (error) {
      failed = true;
      window.numoraClerkState = 'failed';
      console.error('Numora AI: Clerk setup:', error);
      if (waiting) { openForm(waiting); aiSetError('The main log in couldn’t load. You can use a login saved on this device.'); }
    }
  })();
})();
