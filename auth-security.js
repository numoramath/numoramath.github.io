(() => {
  const ATTEMPTS_KEY = 'numoraLoginAttempts';
  const LOG_KEY = 'numoraSecurityLog';
  const COMMON_WEAK = new Set(['password', '123456', '12345678', 'qwerty', 'abc123', 'letmein', 'numora', '111111', '000000', 'admin123']);
  const MAX_FAILS = 5;
  const LOCK_MS = 30 * 1000;

  function readJson(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      return v && typeof v === 'object' ? v : fallback;
    } catch {
      return fallback;
    }
  }

  function logSecurityEvent(type, detail = '') {
    const logs = readJson(LOG_KEY, []);
    const list = Array.isArray(logs) ? logs : [];
    list.unshift({ type, detail: String(detail).slice(0, 60), at: new Date().toISOString() });
    localStorage.setItem(LOG_KEY, JSON.stringify(list.slice(0, 20)));
  }
  window.logNumoraSecurityEvent = logSecurityEvent;
  window.readNumoraSecurityLog = () => {
    const logs = readJson(LOG_KEY, []);
    // Only your own activity is shown, and nothing at all when you are logged out.
    const me = (localStorage.getItem('numoraActiveEmail') || '').toLowerCase();
    return me && Array.isArray(logs) ? logs.filter(item => !String(item.detail).includes('@') || String(item.detail).toLowerCase() === me) : [];
  };

  function passwordStrength(pw) {
    const s = String(pw || '');
    if (!s) return { score: 0, label: 'Enter a password', color: '#94a3b8' };
    if (COMMON_WEAK.has(s.toLowerCase())) return { score: 15, label: 'Too common — choose a stronger password', color: '#dc2626' };
    let pts = 0;
    if (s.length >= 8) pts += 30;
    else if (s.length >= 6) pts += 15;
    if (/[A-Z]/.test(s) && /[a-z]/.test(s)) pts += 25;
    if (/\d/.test(s)) pts += 20;
    if (/[^A-Za-z0-9]/.test(s)) pts += 25;
    if (pts >= 80) return { score: 100, label: 'Strong password', color: '#10b981' };
    if (pts >= 55) return { score: 65, label: 'Good — add a symbol or uppercase letter', color: '#f59e0b' };
    return { score: 35, label: 'Weak — use 8+ chars with letters & numbers', color: '#ef4444' };
  }

  function ensureAuthSecurityUI() {
    const pwInput = document.querySelector('#password-input');
    const authModal = document.querySelector('#auth-modal');
    if (!pwInput || !authModal) return;

    const pwLabel = pwInput.closest('label');
    if (pwLabel && !pwLabel.querySelector('.asec-meter-wrap')) {
      const meter = document.createElement('div');
      meter.className = 'asec-meter-wrap';
      meter.innerHTML = '<div class="asec-meter-bar"><span id="asec-meter-fill"></span></div><small class="asec-meter-label" id="asec-meter-text">Use 8+ characters with a number or symbol</small>';
      pwLabel.appendChild(meter);

      const confirmWrap = document.createElement('label');
      confirmWrap.className = 'asec-confirm-wrap hidden';
      confirmWrap.innerHTML = 'Confirm password<input id="asec-confirm-pw" type="password" autocomplete="new-password" placeholder="Re-enter your password">';
      pwLabel.after(confirmWrap);
    }
  }

  function syncSignupFields() {
    ensureAuthSecurityUI();
    const title = document.querySelector('#auth-title')?.textContent || '';
    const isSignup = title.startsWith('Create') || title.toLowerCase().includes('reset password');
    const confirmLabel = document.querySelector('.asec-confirm-wrap');
    const meterWrap = document.querySelector('.asec-meter-wrap');
    const confirmInput = document.querySelector('#asec-confirm-pw');
    const pwInput = document.querySelector('#password-input');
    if (confirmLabel) confirmLabel.classList.toggle('hidden', !isSignup);
    if (meterWrap) meterWrap.classList.toggle('hidden', !isSignup);
    if (!isSignup && confirmInput) confirmInput.value = '';
    if (pwInput) pwInput.type = 'password';
  }

  // Live password strength updates
  document.addEventListener('input', event => {
    const t = event.target;
    if (!(t instanceof HTMLInputElement) || t.id !== 'password-input') return;
    ensureAuthSecurityUI();
    const res = passwordStrength(t.value);
    const fill = document.querySelector('#asec-meter-fill');
    const label = document.querySelector('#asec-meter-text');
    if (fill) {
      fill.style.width = `${res.score}%`;
      fill.style.background = res.color;
    }
    if (label) {
      label.textContent = res.label;
      label.style.color = res.color;
    }
  });

  // Sync confirm field whenever modal opens or mode switches
  const authModalEl = document.querySelector('#auth-modal');
  if (authModalEl) {
    new MutationObserver(syncSignupFields).observe(authModalEl, { attributes: true, attributeFilter: ['class'], subtree: true, childList: true });
  }

  // Guard on #auth-submit: rate limiting + signup strength/confirm checks. This listens on
  // window because app.js handles the same click on document and stops it there.
  window.addEventListener('click', event => {
    const submit = event.target instanceof Element ? event.target.closest('#auth-submit') : null;
    if (!submit) return;

    const email = (document.querySelector('#email-input')?.value || '').trim().toLowerCase();
    const pw = document.querySelector('#password-input')?.value || '';
    const err = document.querySelector('#auth-error');
    const showErr = msg => {
      if (err) { err.textContent = msg; err.classList.add('show'); }
      event.preventDefault();
      event.stopImmediatePropagation();
    };

    const title = document.querySelector('#auth-title')?.textContent || '';
    const isSignup = title.startsWith('Create');

    // 1. Login rate limit check
    if (!isSignup && email) {
      const attempts = readJson(ATTEMPTS_KEY, {});
      const rec = attempts[email];
      if (rec && rec.lockedUntil && Date.now() < rec.lockedUntil) {
        const secs = Math.ceil((rec.lockedUntil - Date.now()) / 1000);
        showErr(`Too many failed login attempts. Please wait ${secs}s before trying again.`);
        return;
      }
    }

    // 2. Signup strong password + confirm match check
    if (isSignup) {
      if (COMMON_WEAK.has(pw.toLowerCase())) {
        showErr('That password is too common. Choose a stronger password.');
        return;
      }
      if (pw.length < 8 || !/\d/.test(pw)) {
        showErr('Password must be at least 8 characters and include at least 1 number.');
        return;
      }
      const confirmPw = document.querySelector('#asec-confirm-pw')?.value || '';
      if (pw !== confirmPw) {
        showErr('Passwords do not match. Please re-enter both.');
        return;
      }
      whenAuthEnds(ok => { if (ok) logSecurityEvent('Sign up', email); });
    } else if (email) {
      // Track attempt; cleared if modal closes cleanly
      whenAuthEnds(modalHidden => {
        const attempts = readJson(ATTEMPTS_KEY, {});
        if (modalHidden) {
          delete attempts[email];
          localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));
          logSecurityEvent('Log in', email);
        } else {
          const cur = attempts[email] || { count: 0, lockedUntil: 0 };
          cur.count = (cur.count || 0) + 1;
          if (cur.count >= MAX_FAILS) {
            cur.lockedUntil = Date.now() + LOCK_MS;
            cur.count = 0;
            logSecurityEvent('Locked (5 fails)', email);
          }
          attempts[email] = cur;
          localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));
        }
      });
    }
  }, true);

  // Checking a password can take a second on slow devices, so wait for the real result.
  function whenAuthEnds(done) {
    const err = document.querySelector('#auth-error');
    if (err) { err.textContent = ''; err.classList.remove('show'); }
    const started = Date.now();
    const timer = setInterval(() => {
      const hidden = document.querySelector('#auth-modal')?.classList.contains('hidden');
      const failed = document.querySelector('#auth-error')?.classList.contains('show');
      if (!hidden && !failed && Date.now() - started < 20000) return;
      clearInterval(timer);
      if (hidden || failed) done(Boolean(hidden));
    }, 60);
  }

  // Capture-phase guard on .logout-btn: optional confirmation + clean sensitive session reset
  document.addEventListener('click', event => {
    const logoutBtn = event.target instanceof Element ? event.target.closest('.logout-btn') : null;
    if (!logoutBtn) return;
    if (localStorage.getItem('numoraConfirmLogout') === 'true') {
      if (!window.confirm('Are you sure you want to log out?')) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
    }
    const active = localStorage.getItem('numoraActiveEmail') || localStorage.getItem('numoraUser') || 'User';
    logSecurityEvent('Log out', active);
    sessionStorage.clear();
    const pw = document.querySelector('#password-input');
    if (pw) { pw.value = ''; pw.type = 'password'; }
  }, true);

  // Idle auto-logout timer
  let lastActivity = Date.now();
  ['click', 'keydown', 'mousemove', 'touchstart'].forEach(ev => {
    document.addEventListener(ev, () => { lastActivity = Date.now(); }, { passive: true });
  });
  setInterval(() => {
    const mins = Number(localStorage.getItem('numoraAutoLogoutMinutes') || 0);
    if (!mins || !localStorage.getItem('numoraUser')) return;
    if (Date.now() - lastActivity >= mins * 60 * 1000) {
      lastActivity = Date.now();
      logSecurityEvent('Auto-logout (idle)', `${mins}m`);
      document.querySelector('.logout-btn:not(.hidden)')?.click();
    }
  }, 15000);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureAuthSecurityUI);
  else ensureAuthSecurityUI();
})();
