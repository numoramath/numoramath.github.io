(() => {
  const STORAGE_KEY = 'numoraAIUsage';
  const DAILY_LIMIT = 1500;
  const LOCK_DAYS = 30;
  const LOCK_MS = LOCK_DAYS * 24 * 60 * 60 * 1000;

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function formatRemaining(targetMs) {
    const diffMs = Math.max(0, targetMs - Date.now());
    const days = Math.floor(diffMs / 86400000);
    const hrs = Math.floor((diffMs % 86400000) / 3600000);
    const mins = Math.floor((diffMs % 3600000) / 60000);
    if (days > 0) return `${days}d ${hrs}h`;
    return `${hrs}h ${mins}m`;
  }

  function timeUntilMidnight() {
    const next = new Date();
    next.setHours(24, 0, 0, 0);
    return formatRemaining(next.getTime());
  }

  function readUsage() {
    const today = todayKey();
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      // Only a used-up request allowance locks chat. Older versions also saved a
      // lock after a single Gemini 429, so ignore locks from below the limit.
      const lockedUntil = Number(raw?.geminiRequests) >= DAILY_LIMIT ? Number(raw.lockedUntil) || 0 : 0;
      // If a 1-month lock is active and hasn't expired yet, keep it even across days
      if (lockedUntil > Date.now()) {
        return {
          date: raw.date || today,
          geminiRequests: Number(raw.geminiRequests) || DAILY_LIMIT,
          builtinRequests: Number(raw.builtinRequests) || 0,
          tokens: Number(raw.tokens) || 0,
          limitHit: true,
          lockedUntil,
          lastError: raw.lastError || ''
        };
      }
      // Lock expired -> reset fresh
      if (lockedUntil && lockedUntil <= Date.now()) {
        const fresh = { date: today, geminiRequests: 0, builtinRequests: 0, tokens: 0, limitHit: false, lockedUntil: 0, lastError: '' };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        return fresh;
      }
      if (raw && raw.date === today) {
        return {
          date: today,
          geminiRequests: Number(raw.geminiRequests) || 0,
          builtinRequests: Number(raw.builtinRequests) || 0,
          tokens: Number(raw.tokens) || 0,
          limitHit: Boolean(raw.limitHit),
          lockedUntil: 0,
          lastError: raw.lastError || ''
        };
      }
    } catch {}
    return { date: today, geminiRequests: 0, builtinRequests: 0, tokens: 0, limitHit: false, lockedUntil: 0, lastError: '' };
  }

  function saveUsage(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function isLocked(u = readUsage()) {
    return Boolean(u.lockedUntil && u.lockedUntil > Date.now());
  }

  function applyLockToComposer(u) {
    const locked = isLocked(u);
    const qInput = document.getElementById('question');
    const sendBtn = document.getElementById('sendBtn');
    const attachBtn = document.getElementById('attachImgBtn');
    const composer = document.querySelector('.composer');

    if (composer) composer.classList.toggle('usage-locked', locked);
    if (sendBtn) sendBtn.disabled = locked;
    if (attachBtn) attachBtn.disabled = locked;
    if (qInput) {
      qInput.disabled = locked;
      if (locked) {
        const unlockDate = new Date(u.lockedUntil).toLocaleDateString();
        qInput.placeholder = `All usage is gone — sending locked for ${formatRemaining(u.lockedUntil)} (until ${unlockDate})`;
      } else {
        qInput.placeholder = 'Message Numora AI or add a picture...';
      }
    }
  }

  function updateUsageUI() {
    const u = readUsage();
    const locked = isLocked(u);
    const totalUsed = u.geminiRequests;
    const pct = Math.min(100, Math.round((totalUsed / DAILY_LIMIT) * 100));
    const remaining = Math.max(0, DAILY_LIMIT - totalUsed);
    const resetText = locked ? formatRemaining(u.lockedUntil) : timeUntilMidnight();
    const unlockDate = locked ? new Date(u.lockedUntil).toLocaleDateString() : '';

    applyLockToComposer(u);

    const sideBtn = document.getElementById('usageBtn');
    if (sideBtn) {
      sideBtn.textContent = locked
        ? `🔒 Usage gone (Unlocks in ${resetText})`
        : `📊 Usage: ${totalUsed} / ${DAILY_LIMIT} (${pct}%)`;
    }

    const bar = document.getElementById('usageBarFill');
    const summary = document.getElementById('usageSummaryText');
    const details = document.getElementById('usageDetailsGrid');
    if (bar) {
      bar.style.width = `${locked ? 100 : pct}%`;
      bar.classList.toggle('warn', pct >= 80 || locked);
    }
    if (summary) {
      summary.textContent = locked
        ? `All usage is used up. You cannot send messages for 1 month (${resetText} remaining, unlocks on ${unlockDate}).`
        : `${remaining.toLocaleString()} Gemini requests remaining (${pct}% used). Resets in ${resetText}.`;
    }
    if (details) {
      const savedChats = (() => {
        try {
          const key = window.aiChatStorageKey || 'numoraAIChats';
          const list = JSON.parse(localStorage.getItem(key) || '[]');
          return Array.isArray(list) ? list.length : 0;
        } catch { return 0; }
      })();
      details.innerHTML = `
        <div class="usage-stat"><span>Gemini requests</span><strong>${u.geminiRequests} / ${DAILY_LIMIT}</strong></div>
        <div class="usage-stat"><span>Built-in solver replies</span><strong>${u.builtinRequests}</strong></div>
        <div class="usage-stat"><span>Tokens used</span><strong>${u.tokens.toLocaleString()}</strong></div>
        <div class="usage-stat"><span>Saved conversations</span><strong>${savedChats}</strong></div>
        <div class="usage-stat"><span>${locked ? 'Unlocks in (1 month)' : 'Daily reset in'}</span><strong>${resetText}</strong></div>
        <div class="usage-stat"><span>Chat status</span><strong>${locked ? '🔒 Locked' : 'Active'}</strong></div>
      `;
    }
  }

  window.numoraIsUsageLocked = function () {
    const u = readUsage();
    return isLocked(u) ? u : null;
  };

  window.numoraRecordUsage = function ({ source = 'builtin', tokens = 0, limitHit = false, error = '' } = {}) {
    const u = readUsage();
    if (source === 'gemini') {
      u.geminiRequests += 1;
      u.tokens += Number(tokens) || 0;
      if (u.geminiRequests >= DAILY_LIMIT) {
        u.limitHit = true;
        u.lockedUntil = Date.now() + LOCK_MS;
      }
    } else {
      u.builtinRequests += 1;
      // A 429 is temporary: the built-in solver answers and Gemini is tried again next time.
      if (limitHit) {
        u.limitHit = true;
        u.lastError = error || 'Rate limit reached';
      }
    }
    saveUsage(u);
    updateUsageUI();
  };

  window.numoraGetUsage = readUsage;

  const usageBtn = document.getElementById('usageBtn');
  const usageModal = document.getElementById('usageModal');
  const resetUsageBtn = document.getElementById('resetUsageBtn');

  if (usageBtn && usageModal) {
    usageBtn.addEventListener('click', () => {
      updateUsageUI();
      usageModal.classList.remove('hidden');
    });
  }

  if (resetUsageBtn) {
    resetUsageBtn.addEventListener('click', () => {
      saveUsage({ date: todayKey(), geminiRequests: 0, builtinRequests: 0, tokens: 0, limitHit: false, lockedUntil: 0, lastError: '' });
      updateUsageUI();
      if (typeof toast === 'function') toast('Usage counter reset');
    });
  }

  updateUsageUI();
  setInterval(updateUsageUI, 60000);
})();
