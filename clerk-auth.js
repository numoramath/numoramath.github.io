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
    guestBar.style.display = 'block';
    try {
      const openPanel = mode === 'signUp' ? clerk.openSignUp : clerk.openSignIn;
      if (typeof openPanel !== 'function') throw new Error('The Clerk sign-in panel did not load.');
      openPanel.call(clerk);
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
    localStorage.removeItem('numoraLocalSession');
    localStorage.removeItem('numoraActiveEmail');
    localStorage.removeItem('numoraUser');
    localStorage.removeItem('numoraEmail');
    localStorage.removeItem('numoraPassword');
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

  function progressScore(progress) {
    if (!progress || typeof progress !== 'object') return -1;
    const keys = Object.keys(progress).length;
    if (!keys) return 0;
    const lifetime = Number(progress.numoraLifetimeXP || progress.numoraXP || 0);
    const completedCount = Number(progress.numoraCompleted || 0);
    return lifetime + completedCount * 10 + keys;
  }

  function compactProgressForClerk(progress) {
    if (!progress || typeof progress !== 'object') return {};
    const out = {};
    for (const [k, v] of Object.entries(progress)) {
      if (typeof v === 'string' && v.length <= 1200) out[k] = v;
    }
    const json = JSON.stringify(out);
    if (json.length <= 6500) return out;
    const priority = [
      'numoraGrade', 'numoraFreshStart', 'numoraCompleted', 'numoraStreak',
      'numoraAccuracyAttempts', 'numoraAccuracyCorrect', 'numoraTodayDate',
      'numoraTodayCompleted', 'numoraMonthKey', 'numoraMonthCompleted',
      'numoraXP', 'numoraLifetimeXP', 'numoraBadgeProgress', 'numoraSavedSkills',
      'numoraTheme', 'numoraLanguage', 'numoraDailyGoal', 'numoraWeeklyGoal',
      'numoraSeasonalTheme', 'numoraAccentColor',
      ...Object.keys(progress).filter(k => k.startsWith('numoraSubject_') && progress[k].length <= 1200)
    ];
    const trimmed = {};
    priority.forEach(k => { if (typeof progress[k] === 'string') trimmed[k] = progress[k]; });
    return trimmed;
  }

  window.numoraSyncClerkProgress = function (progress) {
    if (!clerk?.user || isGuestSession()) return;
    clearTimeout(clerkSyncTimer);
    clerkSyncTimer = setTimeout(() => {
      try {
        const packed = compactProgressForClerk(progress);
        const currentMeta = clerk.user.unsafeMetadata && typeof clerk.user.unsafeMetadata === 'object' ? clerk.user.unsafeMetadata : {};
        clerk.user.update({ unsafeMetadata: { ...currentMeta, numoraProgress: packed } }).catch(() => {});
      } catch {}
    }, 1200);
  };

  function applyClerkUser(user, explicitAuthAction = false) {
    if (!user && hasLocalSession()) {
      guestBar.style.display = 'none';
      document.querySelector('.logout-btn')?.classList.remove('hidden');
      document.querySelector('.login-btn')?.classList.add('hidden');
      document.querySelector('.signup-btn')?.classList.add('hidden');
      return;
    }
    if (!user) {
      if (typeof saveCurrentAccountProgress === 'function') saveCurrentAccountProgress();
      appliedClerkUserId = null;
      clearCurrentSession();
      if (!isGuestSession()) showAuth('signIn', true);
      return;
    }

    if (isGuestSession() && !explicitAuthAction) {
      clearCurrentSession();
      if (user) Promise.resolve(clerk?.signOut?.()).catch(() => {});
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

    const displayName = [user.firstName, user.lastName].filter(Boolean).join(' ').trim()
      || user.username || email.split('@')[0] || 'Learner';
    appliedClerkUserId = user.id || email;
    const existing = findNumoraAccount(email);
    const cloudProgress = user.unsafeMetadata?.numoraProgress && typeof user.unsafeMetadata.numoraProgress === 'object'
      ? user.unsafeMetadata.numoraProgress
      : null;
    // Save active browser progress only when it belongs to this same email.
    if (localStorage.getItem('numoraActiveEmail')?.trim().toLowerCase() === email) saveCurrentAccountProgress();
    const localProgress = findNumoraAccount(email)?.progress || existing?.progress || null;
    // The cloud copy leaves out long lists such as notes, so keep this device's copy of those.
    const useCloud = cloudProgress && progressScore(cloudProgress) > progressScore(localProgress);
    const chosenAccount = existing
      ? { ...existing, username: displayName, progress: useCloud ? { ...(localProgress || {}), ...cloudProgress } : (localProgress || existing.progress || {}) }
      : (cloudProgress ? { username: displayName, joinedAt: localDateKey(), language: 'en', progress: cloudProgress } : null);

    if (chosenAccount) {
      saveNumoraAccount(email, chosenAccount);
      restoreAccountProgress(email, chosenAccount);
    } else {
      localStorage.setItem('numoraActiveEmail', email);
      startFreshAccount();
      saveNumoraAccount(email, { username: displayName, joinedAt: localDateKey(), language: 'en', progress: {} });
      saveCurrentAccountProgress();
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
    if (typeof homeView === 'function') homeView();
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
          clerk.signOut().finally(() => showAuth(mode, true));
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
      if (typeof saveCurrentAccountProgress === 'function') saveCurrentAccountProgress();
      Promise.resolve(clerk?.signOut?.())
        .catch(error => console.error('Clerk sign-out failed:', error))
        .finally(() => {
          appliedClerkUserId = null;
          clearCurrentSession();
          location.reload();
        });
    }
  }, true);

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
      clerk.addListener(({ user }) => applyClerkUser(user));
      applyClerkUser(clerk.user);
      if (pendingAuthMode && !clerk.user) {
        const mode = pendingAuthMode;
        pendingAuthMode = null;
        showAuth(mode, true);
      }
    } catch (error) {
      clerkFailed = true;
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

  window.numoraClerk = { showAuth: (mode = 'signIn') => clerk && showAuth(mode) };
  window.addEventListener('beforeunload', () => {
    if (clerk && !clerk.isSignedIn) modalBody.innerHTML = previousMarkup;
  });
})();
