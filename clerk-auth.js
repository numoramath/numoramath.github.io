/* Clerk sign-in bridge for the static Numora app. */
(function () {
  const publishableKey = String(window.NUMORA_CLERK_PUBLISHABLE_KEY || '').trim();
  if (!publishableKey) return; // Leave the existing sign-in flow available until configured.
  if (window.numoraSharedWinMode) return; // Shared achievement pages are public guest views.
  const isGuestSession = () => Boolean(window.numoraGuestMode || localStorage.getItem('numoraGuestSession') === '1');

  const modal = document.querySelector('#auth-modal');
  const modalBody = modal?.querySelector('.auth-modal');
  const appContent = document.querySelector('#app-content');
  if (!modal || !modalBody || !appContent) return;

  let clerk;
  window.numoraClerkState = 'loading';
  let appliedClerkUserId = null;
  let pendingAuthMode = null;
  let clerkFailed = false;
  const previousMarkup = modalBody.innerHTML;

  const guestBar = document.createElement('div');
  guestBar.id = 'clerk-guest-bar';
  guestBar.style.cssText = 'position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:2147483647;display:none;';
  guestBar.innerHTML = '<button type="button" class="secondary-btn" data-use-guest-clerk style="box-shadow:0 8px 24px rgba(0,0,0,.22);background:#fff;color:#18263b;border:1px solid #d7dfec;padding:10px 18px;border-radius:999px;font-weight:700;cursor:pointer;">Use guest account (progress will not be saved)</button>';
  document.body.appendChild(guestBar);

  function showAuth(mode = 'signIn', force = false) {
    if (!clerk || (!force && clerk.user)) return;
    modal.classList.add('hidden');
    if (window.numoraNeedsWebsite?.(() => window.enterNumoraGuestMode?.())) return;
    guestBar.style.display = 'block';
    try {
      const openPanel = mode === 'signUp' ? clerk.openSignUp : clerk.openSignIn;
      if (typeof openPanel !== 'function') throw new Error('The Clerk sign-in panel did not load.');
      // Only one panel at a time, so Log in never covers Sign up.
      if (mode === 'signUp') clerk.closeSignIn?.(); else clerk.closeSignUp?.();
      // Always ask which Google or Microsoft account to use. Picking one by itself could open the account of
      // whoever used this computer last.
      openPanel.call(clerk, { oidcPrompt: 'select_account' });
    } catch (error) {
      guestBar.style.display = 'none';
      modalBody.innerHTML = previousMarkup;
      modalBody.querySelector('.auth-error').textContent = 'Clerk could not open. Refresh this page and try again.';
      modalBody.querySelector('.auth-error').classList.add('show');
      modal.classList.remove('hidden');
      console.error('Clerk auth panel failed to open:', error);
    }
  }

  // True when someone logged in with a password saved on this device (the Numora AI page or the
  // backup form). Clerk doesn't know those accounts, so it must not log them out.
  function hasLocalSession() {
    const email = (localStorage.getItem('numoraActiveEmail') || '').trim().toLowerCase();
    return Boolean(email) && !isGuestSession() && localStorage.getItem('numoraLocalSession') === email && Boolean(findNumoraAccount(email)?.passwordHash);
  }

  function clearCurrentSession() {
    numoraForgetIdentity();
    if (typeof numoraProgressKeys === 'function') numoraProgressKeys().forEach(key => localStorage.removeItem(key));
    localStorage.setItem('numoraLanguage', 'en');
    userName = 'Guest';
    selectedGrade = 'Pre-K';
    freshStart = true;
    completed = 0;
    streak = 0;
    accuracyAttempts = 0;
    accuracyCorrect = 0;
    todayCompleted = 0;
    monthCompleted = 0;
    badgeProgress = { earned: [], practiceDays: [], practicedLessons: [], finishedLessons: [] };
    document.querySelector('.logout-btn')?.classList.add('hidden');
    document.querySelector('.login-btn')?.classList.remove('hidden');
    document.querySelector('.signup-btn')?.classList.remove('hidden');
    appContent.innerHTML = '<div class="page-wrap"><section class="card empty-state"><h2>Guest</h2><p>You are browsing Numora as a guest. Log in or sign up to save your learning.</p><button class="primary-btn" data-clerk-open="signIn">Log in</button> <button class="secondary-btn" data-clerk-open="signUp">Sign up</button></section></div>';
    document.querySelector('#page-title').textContent = 'Guest';
    ['#name-input', '#email-input', '#password-input'].forEach(sel => {
      const el = document.querySelector(sel);
      if (el) el.value = '';
    });
    window.applyNumoraLanguage?.();
    if (typeof syncXpAvatarCosmetic === 'function') syncXpAvatarCosmetic();
    if (typeof syncProfile === 'function') syncProfile();
  }

  let clerkSyncTimer = 0;

  function compactProgressForClerk(progress) {
    if (!progress || typeof progress !== 'object') return {};
    const out = {};
    for (const [k, v] of Object.entries(progress)) {
      if (typeof v === 'string' && v.length <= 1200) out[k] = v;
    }
    const json = JSON.stringify(out);
    // When the lesson history was too long for the quick way, the list below makes room for it.
    if (json.length <= 6500 && (!progress.numoraBadgeProgress || out.numoraBadgeProgress)) return out;
    const priority = [
      'numoraGrade', 'numoraFreshStart', 'numoraCompleted', 'numoraStreak',
      'numoraAccuracyAttempts', 'numoraAccuracyCorrect', 'numoraTodayDate',
      'numoraTodayCompleted', 'numoraMonthKey', 'numoraMonthCompleted',
      'numoraXP', 'numoraLifetimeXP', 'numoraRedeemedBonusCodes', 'numoraBadgeProgress', 'numoraSavedSkills',
      'numoraTheme', 'numoraLanguage', 'numoraDailyGoal', 'numoraWeeklyGoal',
      'numoraStreakFreezes', 'numoraCustomTitle', 'numoraBestChallenge', 'numoraBestChallengeStreak',
      'numoraSeasonalTheme', 'numoraSeasonBook', 'numoraThemePreset', 'numoraThemePlus', 'numoraGameRoom', 'numoraLabMissions', 'numoraAccentColor',
      ...Object.keys(progress).filter(k => k.startsWith('numoraSubject_') && progress[k].length <= 1200), ...Object.keys(out)
    ];
    const trimmed = {};
    let room = 6500;
    new Set(priority).forEach(k => {
      let value = progress[k];
      if (typeof value !== 'string') return;
      // A long lesson history doesn't fit online, and Clerk would then refuse to save anything at all.
      if (k === 'numoraBadgeProgress' && value.length > 3500) {
        try {
          const { finishedAt, lessonProgress, practicedLessons, ...short } = JSON.parse(value);
          value = JSON.stringify(short);
        } catch { return; }
      }
      const size = JSON.stringify({ [k]: value }).length;
      if (size > room) return;
      room -= size;
      trimmed[k] = value;
    });
    return trimmed;
  }

  window.numoraSyncClerkProgress = function (progress) {
    if (!clerk?.user || isGuestSession()) return;
    window.numoraCloud?.save(progress);
    clearTimeout(clerkSyncTimer);
    clerkSyncTimer = setTimeout(() => {
      try {
        const packed = compactProgressForClerk(progress);
        const currentMeta = clerk.user.unsafeMetadata && typeof clerk.user.unsafeMetadata === 'object' ? clerk.user.unsafeMetadata : {};
        clerk.user.update({ unsafeMetadata: { ...currentMeta, numoraProgress: packed } }).catch(() => {});
      } catch {}
    }, 1200);
  };

  let knownLoggedOut = false;
  // True when the page was just opened by Google, Microsoft and so on, in the middle of signing up or logging in.
  // Clerk puts its own panel back then. This is read now, because Clerk tidies the address while it loads.
  let comingBack = /__clerk_modal_state|CLERK-ROUTER/i.test(location.href);
  const PANEL_KEY = 'numoraOpenPanel';

  // Opens the right panel for someone who isn't logged in: Sign up if they were signing up, or else Log in.
  function openFirstPanel() {
    if (window.numoraUsedEmailMessage?.(mode => showAuth(mode, true))) { comingBack = false; return; }
    let wanted = '';
    try { wanted = sessionStorage.getItem(PANEL_KEY) || ''; sessionStorage.removeItem(PANEL_KEY); } catch {}
    const open = () => showAuth(wanted === 'signUp' || clerk?.client?.signUp?.status === 'missing_requirements' ? 'signUp' : 'signIn', true);
    if (!comingBack) { open(); return; }
    comingBack = false;
    guestBar.style.display = 'block';
    setTimeout(() => { if (!clerk?.user && !isGuestSession() && !document.querySelector('.cl-modalBackdrop')) open(); }, 2500);
  }

  // Someone signed up with an email that already has an account. Log them out again, then openFirstPanel tells them.
  let refusing = false;
  async function refuseUsedEmail() {
    refusing = true;
    knownLoggedOut = false;
    clerk.closeSignIn?.();
    clerk.closeSignUp?.();
    try { await clerk.signOut(); } catch (error) {
      // Still logged in, so carry on as a normal log in.
      console.error('Clerk sign-out failed:', error);
      window.numoraForgetUsedEmail?.();
    }
    refusing = false;
    applyClerkUser(clerk.user || null);
  }

  function applyClerkUser(user, explicitAuthAction = false) {
    if (refusing) return;
    if (user && !appliedClerkUserId && window.numoraSignUpUsedEmail?.(user)) { refuseUsedEmail(); return; }
    if (!user && hasLocalSession()) {
      guestBar.style.display = 'none';
      document.querySelector('.logout-btn')?.classList.remove('hidden');
      document.querySelector('.login-btn')?.classList.add('hidden');
      document.querySelector('.signup-btn')?.classList.add('hidden');
      return;
    }
    if (!user) {
      // Clerk also reports "nobody is logged in" at every step of signing up. Only the first
      // report counts, or it would open Log in on top of an unfinished Sign up.
      if (knownLoggedOut) return;
      knownLoggedOut = true;
      window.numoraCloud?.stop();
      if (typeof saveCurrentAccountProgress === 'function') saveCurrentAccountProgress();
      appliedClerkUserId = null;
      clearCurrentSession();
      if (!isGuestSession()) openFirstPanel();
      return;
    }
    knownLoggedOut = comingBack = false;
    try { sessionStorage.removeItem(PANEL_KEY); } catch {}

    if (isGuestSession() && !explicitAuthAction) {
      clearCurrentSession();
      // A guest link (?numoraGuest=1) keeps its own data, so it must not log out the other tabs.
      if (!new URLSearchParams(location.search).has('numoraGuest')) Promise.resolve(clerk?.signOut?.()).catch(() => {});
      return;
    }

    localStorage.removeItem('numoraLocalSession');
    localStorage.removeItem('numoraGuestSession');
    window.numoraGuestMode = false;
    guestBar.style.display = 'none';

    if (user.id && user.id === appliedClerkUserId) return;

    const email = user.primaryEmailAddress?.emailAddress?.trim().toLowerCase();
    if (!email) {
      clearCurrentSession();
      showAuth();
      return;
    }

    // Save active browser progress only when it belongs to this same email.
    const samePerson = localStorage.getItem('numoraActiveEmail')?.trim().toLowerCase() === email;
    if (samePerson) saveCurrentAccountProgress();
    const picked = numoraClerkAccount(user, findNumoraAccount(email));
    const displayName = picked.name;
    appliedClerkUserId = user.id || email;
    saveNumoraAccount(email, picked.account);
    if (picked.isNew) {
      localStorage.setItem('numoraActiveEmail', email);
      startFreshAccount();
      saveCurrentAccountProgress();
    } else {
      restoreAccountProgress(email, picked.account);
    }
    userName = displayName;
    localStorage.setItem('numoraUser', displayName);
    localStorage.setItem('numoraEmail', email);
    localStorage.setItem('numoraActiveEmail', email);
    clerk.closeSignIn?.();
    clerk.closeSignUp?.();
    modal.classList.add('hidden');
    document.querySelector('.logout-btn')?.classList.remove('hidden');
    document.querySelector('.login-btn')?.classList.add('hidden');
    document.querySelector('.signup-btn')?.classList.add('hidden');
    if (typeof syncProfile === 'function') syncProfile();
    // Sign-in can finish late on slow internet. Someone who already opened a page or a lesson stays there.
    const onHome = ['Today', 'Guest', 'My learning'].includes(document.querySelector('#page-title')?.textContent.trim());
    if (typeof homeView === 'function' && (!samePerson || onHome)) homeView();
    window.applyNumoraLanguage?.();
    // Someone who made their account today gets asked about the tour, once.
    const made = user.createdAt ? Date.now() - new Date(user.createdAt) < 864e5 : picked.isNew;
    if (made) window.numoraTour?.created(email); else window.numoraTour?.check();
    window.numoraCloud?.start(clerk, () => {
      if (localStorage.getItem('numoraActiveEmail') !== email) return null;
      saveCurrentAccountProgress();
      return findNumoraAccount(email)?.progress;
    }, progress => useOnlineProgress(email, progress));
  }

  // Supabase had newer work from another device, so put it on this one.
  function useOnlineProgress(email, progress) {
    const account = findNumoraAccount(email);
    if (!account || localStorage.getItem('numoraActiveEmail') !== email) return;
    account.progress = progress;
    if (typeof progress.numoraLanguage === 'string') localStorage.setItem(accountLanguageStorageKey(email), progress.numoraLanguage);
    saveNumoraAccount(email, account);
    restoreAccountProgress(email, account);
    window.numoraApplyAllVisualSettings?.();
    syncProfile();
    if (['Today', 'Guest', 'My learning'].includes(document.querySelector('#page-title')?.textContent.trim())) homeView();
    window.applyNumoraLanguage?.();
  }

  function loadScript(src, attrs = {}) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.crossOrigin = 'anonymous';
      Object.entries(attrs).forEach(([name, value]) => script.setAttribute(name, value));
      script.onload = resolve;
      script.onerror = () => reject(new Error('Clerk could not load. Check your internet connection and Publishable Key.'));
      document.head.appendChild(script);
    });
  }

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    if (target.closest('[data-use-guest-clerk]')) {
      event.preventDefault();
      event.stopImmediatePropagation();
      guestBar.style.display = 'none';
      clerk?.closeSignIn?.();
      clerk?.closeSignUp?.();
      window.enterNumoraGuestMode?.();
      if (clerk?.user) Promise.resolve(clerk.signOut()).catch(() => {});
      return;
    }
    const authButton = target.closest('[data-clerk-open]');
    const signupClick = target.closest('.signup-btn') || authButton?.dataset.clerkOpen === 'signUp';
    const loginClick = target.closest('.login-btn') || (authButton && !signupClick);
    if (signupClick || loginClick) {
      event.preventDefault();
      event.stopImmediatePropagation();
      const mode = signupClick ? 'signUp' : 'signIn';
      localStorage.removeItem('numoraGuestSession');
      window.numoraGuestMode = false;
      if (clerk) {
        if (clerk.user) {
          if (typeof saveCurrentAccountProgress === 'function') saveCurrentAccountProgress();
          // Logging out can reload the page, so remember which panel was asked for.
          const remember = () => { try { sessionStorage.setItem(PANEL_KEY, mode); } catch {} };
          remember();
          clerk.signOut().finally(() => { remember(); showAuth(mode, true); });
        } else {
          showAuth(mode, true);
        }
      } else if (clerkFailed && typeof window.openAuth === 'function') {
        window.openAuth(signupClick ? 'signup' : 'login');
      } else {
        pendingAuthMode = mode;
        window.showToast?.('Loading sign-in…');
      }
      return;
    }
    if (target.closest('.logout-btn')) {
      event.preventDefault();
      event.stopImmediatePropagation();
      logOut();
    }
  }, true);

  // Covers the page right away, saves the last bit of work, ends the Clerk log in, then clears everything.
  let loggingOut = false;
  async function logOut() {
    if (loggingOut) return;
    if (!clerk && !hasLocalSession()) {
      // Clerk would log the person straight back in, so don't pretend it worked.
      window.showToast?.(clerkFailed ? 'You’re offline. Connect to the internet to log out.' : 'Still loading. Try again in a moment.');
      return;
    }
    loggingOut = true;
    const cover = document.createElement('div');
    cover.setAttribute('role', 'status');
    cover.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:var(--paper,#fff);color:var(--ink,#192433);font:700 20px "DM Sans",sans-serif;';
    cover.textContent = localStorage.getItem('numoraLanguage') === 'es' ? 'Cerrando sesión…' : 'Logging you out…';
    document.body.appendChild(cover);
    const within = (work, ms) => Promise.race([work, new Promise((_, reject) => setTimeout(() => reject(new Error('Took too long.')), ms))]);
    try {
      saveCurrentAccountProgress();
      clearTimeout(clerkSyncTimer);
      if (clerk?.user && !isGuestSession()) {
        const saved = findNumoraAccount(localStorage.getItem('numoraActiveEmail'))?.progress;
        if (saved) await within(clerk.user.update({ unsafeMetadata: { ...(clerk.user.unsafeMetadata || {}), numoraProgress: compactProgressForClerk(saved) } }), 4000).catch(() => {});
      }
      if (window.numoraCloud) await within(window.numoraCloud.finish(), 6000).catch(() => {});
      if (clerk) await within(clerk.signOut(), 12000);
    } catch (error) {
      console.error('Clerk sign-out failed:', error);
      if (clerk?.user) {
        loggingOut = false;
        cover.remove();
        window.showToast?.('Log out didn’t work. Check your internet and try again.');
        return;
      }
    }
    appliedClerkUserId = null;
    clearCurrentSession();
    location.reload();
  }
  // The Back button can bring back an old copy of the page from before logging out.
  window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });

  (async function initializeClerk() {
    try {
      const encodedDomain = publishableKey.split('_')[2];
      if (!publishableKey.startsWith('pk_') || !encodedDomain) throw new Error('Add a valid Clerk Publishable Key (pk_...) to clerk-config.js.');
      const frontendDomain = atob(encodedDomain).replace(/\$$/, '');
      if (!frontendDomain) throw new Error('The Clerk Publishable Key is invalid.');
      await loadScript(`https://${frontendDomain}/npm/@clerk/ui@1/dist/ui.browser.js`);
      await loadScript(`https://${frontendDomain}/npm/@clerk/clerk-js@6/dist/clerk.browser.js`, {
        'data-clerk-publishable-key': publishableKey,
      });
      if (!window.Clerk || typeof window.Clerk.load !== 'function') throw new Error('Clerk loaded without initializing its browser SDK.');
      clerk = window.Clerk;
      await clerk.load({ ui: { ClerkUI: window.__internal_ClerkUICtor } });
      window.numoraClerkState = 'ready';
      // undefined means Clerk is still working it out; only null means logged out.
      clerk.addListener(({ user }) => { if (user !== undefined) applyClerkUser(user); });
      applyClerkUser(clerk.user);
      if (pendingAuthMode && !clerk.user) {
        const mode = pendingAuthMode;
        pendingAuthMode = null;
        showAuth(mode, true);
      }
    } catch (error) {
      clerkFailed = true;
      // A half-loaded Clerk can't end the log in, so logging out must not look like it worked.
      if (window.numoraClerkState !== 'ready') clerk = null;
      window.numoraClerkState = 'failed';
      modalBody.innerHTML = previousMarkup;
      const errorBox = modalBody.querySelector('#auth-error');
      if (errorBox) {
        errorBox.textContent = `Numora could not connect to Clerk: ${error.message}`;
        errorBox.classList.add('show');
      }
      console.error('Numora Clerk setup:', error);
    }
  })();

  // The AI page or another tab changed who is logged in, so load that person's work.
  window.addEventListener('storage', event => {
    if (event.key === 'numoraMySpace') window.syncProfile?.();
    if (event.key !== 'numoraActiveEmail' || isGuestSession()) return;
    if ((event.newValue || '') !== (event.oldValue || '')) location.reload();
  });

  window.numoraClerk = { showAuth: (mode = 'signIn') => clerk && showAuth(mode) };
  window.addEventListener('beforeunload', () => {
    if (clerk && !clerk.isSignedIn) modalBody.innerHTML = previousMarkup;
  });
})();
