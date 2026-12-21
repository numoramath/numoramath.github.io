(() => {
  const STORAGE_KEY = 'numoraAIUsage';
  const DAILY_LIMIT = 1500; // Free-tier daily request reference

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function timeUntilMidnight() {
    const now = new Date();
    const next = new Date(now);
    next.setHours(24, 0, 0, 0);
    const diffMs = Math.max(0, next - now);
    const hrs = Math.floor(diffMs / 3600000);
    const mins = Math.floor((diffMs % 3600000) / 60000);
    return `${hrs}h ${mins}m`;
  }

  function readUsage() {
    const today = todayKey();
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (raw && raw.date === today) {
        return {
          date: today,
          geminiRequests: Number(raw.geminiRequests) || 0,
          builtinRequests: Number(raw.builtinRequests) || 0,
          tokens: Number(raw.tokens) || 0,
          limitHit: Boolean(raw.limitHit),
          lastError: raw.lastError || ''
        };
      }
    } catch {}
    return { date: today, geminiRequests: 0, builtinRequests: 0, tokens: 0, limitHit: false, lastError: '' };
  }

  function saveUsage(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function updateUsageUI() {
    const u = readUsage();
    const totalUsed = u.geminiRequests;
    const pct = Math.min(100, Math.round((totalUsed / DAILY_LIMIT) * 100));
    const remaining = Math.max(0, DAILY_LIMIT - totalUsed);
    const resetText = timeUntilMidnight();

    const sideBtn = document.getElementById('usageBtn');
    if (sideBtn) {
      sideBtn.textContent = u.limitHit
        ? `📊 Usage: Limit hit (Resets ${resetText})`
        : `📊 Usage: ${totalUsed} / ${DAILY_LIMIT} (${pct}%)`;
    }

    const bar = document.getElementById('usageBarFill');
    const summary = document.getElementById('usageSummaryText');
    const details = document.getElementById('usageDetailsGrid');
    if (bar) {
      bar.style.width = `${u.limitHit ? 100 : pct}%`;
      bar.classList.toggle('warn', pct >= 80 || u.limitHit);
    }
    if (summary) {
      summary.textContent = u.limitHit
        ? `Free-tier Gemini limit reached. Chat automatically uses the built-in Numora solver until reset in ${resetText}.`
        : `${remaining.toLocaleString()} Gemini requests remaining today (${pct}% used). Resets in ${resetText}.`;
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
        <div class="usage-stat"><span>Gemini requests today</span><strong>${u.geminiRequests} / ${DAILY_LIMIT}</strong></div>
        <div class="usage-stat"><span>Built-in solver replies</span><strong>${u.builtinRequests}</strong></div>
        <div class="usage-stat"><span>Tokens used today</span><strong>${u.tokens.toLocaleString()}</strong></div>
        <div class="usage-stat"><span>Saved conversations</span><strong>${savedChats}</strong></div>
        <div class="usage-stat"><span>Daily reset in</span><strong>${resetText}</strong></div>
        <div class="usage-stat"><span>Active engine</span><strong>${u.limitHit ? 'Built-in fallback' : 'Gemini + Built-in'}</strong></div>
      `;
    }
  }

  window.numoraRecordUsage = function ({ source = 'builtin', tokens = 0, limitHit = false, error = '' } = {}) {
    const u = readUsage();
    if (source === 'gemini') {
      u.geminiRequests += 1;
      u.tokens += Number(tokens) || 0;
      u.limitHit = false;
      u.lastError = '';
    } else {
      u.builtinRequests += 1;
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
      saveUsage({ date: todayKey(), geminiRequests: 0, builtinRequests: 0, tokens: 0, limitHit: false, lastError: '' });
      updateUsageUI();
      if (typeof toast === 'function') toast('Usage counter reset for today');
    });
  }

  updateUsageUI();
  setInterval(updateUsageUI, 60000);
})();
