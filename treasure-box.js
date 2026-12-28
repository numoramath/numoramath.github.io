(() => {
  const STORAGE_KEY = 'numoraTreasureCodes';
  const MILESTONE_KEY = 'numoraTreasureMilestones';
  const SIXTH_ROLL_KEY = 'numoraTreasureSixthRoll';
  const BONUS_REDEEMED_KEY = 'numoraRedeemedBonusCodes';
  const STEP = 15;
  const isEs = () => localStorage.getItem('numoraLanguage') === 'es';

  function readJsonObj(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || '{}');
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeJsonObj(key, map) {
    localStorage.setItem(key, JSON.stringify(map));
    window.saveCurrentAccountProgress?.();
  }

  const readTreasureCodes = () => readJsonObj(STORAGE_KEY);
  const writeTreasureCodes = map => writeJsonObj(STORAGE_KEY, map);
  const readTreasureMilestones = () => readJsonObj(MILESTONE_KEY);
  const writeTreasureMilestones = map => writeJsonObj(MILESTONE_KEY, map);

  function finishedCountForGrade(grade) {
    try {
      const bp = JSON.parse(localStorage.getItem('numoraBadgeProgress') || '{}');
      const list = Array.isArray(bp.finishedLessons) ? bp.finishedLessons : [];
      const prefix = `${grade}|`;
      return list.filter(k => typeof k === 'string' && k.startsWith(prefix)).length;
    } catch {
      return 0;
    }
  }

  function openTreasureModal(grade, isLuckySixth = false) {
    document.querySelector('#numora-treasure-modal')?.remove();
    const codes = readTreasureCodes();
    const existingCode = codes[grade] || '';
    const es = isEs();
    const count = finishedCountForGrade(grade);
    const milestone = Math.floor(count / STEP) * STEP || count || STEP;
    const modal = document.createElement('div');
    modal.id = 'numora-treasure-modal';
    modal.className = 'utility-modal';
    const eyebrow = isLuckySixth
      ? (es ? '🍀 ¡TESORO DE LA SUERTE (2%)!' : '🍀 LUCKY 2% TREASURE BOX!')
      : (es ? 'COFRE DEL TESORO DESBLOQUEADO' : 'TREASURE BOX UNLOCKED');
    const heading = isLuckySixth
      ? (es ? `¡Ganaste un Cofre del Tesoro en tu 6.ª lección de ${grade}!` : `Lucky 2% win on your 6th lesson in ${grade}!`)
      : (es ? `¡${milestone} lecciones terminadas en ${grade}!` : `You finished ${milestone} lessons in ${grade}!`);
    modal.innerHTML = `<section class="utility-panel treasure-box-panel" role="dialog" aria-modal="true" aria-labelledby="treasure-title">
      <button type="button" class="utility-close" data-close-treasure aria-label="Close">×</button>
      <div class="treasure-chest-icon" aria-hidden="true">🎁</div>
      <span class="xp-eyebrow">${eyebrow}</span>
      <h2 id="treasure-title">${heading}</h2>
      <p>${es ? '¡Escribe un código secreto abajo y guárdalo bien!' : 'Type a secret code below and keep it safe!'}</p>
      <div class="treasure-code-form">
        <input type="text" id="treasure-secret-code-input" class="setting-code-input" maxlength="24" value="${String(existingCode).replace(/"/g, '&quot;')}" placeholder="${es ? 'Escribe tu código secreto (ej. ESTRELLA6)' : 'Type a secret code (e.g. STAR6)'}" aria-label="Secret treasure code">
        <button type="button" class="primary-btn" data-save-treasure-code="${String(grade).replace(/"/g, '&quot;')}">${es ? 'Guardar código secreto' : 'Save secret code'}</button>
      </div>
    </section>`;
    document.body.appendChild(modal);
    setTimeout(() => modal.querySelector('#treasure-secret-code-input')?.focus(), 40);
  }

  window.hasNumoraTreasureForGrade = function (grade) {
    if (!grade) return false;
    const rolls = readJsonObj(SIXTH_ROLL_KEY);
    const codes = readTreasureCodes();
    return Boolean(codes[grade] || rolls[grade] === 'won');
  };

  window.checkNumoraTreasureBox = function (grade) {
    if (!grade) return;
    const count = finishedCountForGrade(grade);
    if (count === 6) {
      const rolls = readJsonObj(SIXTH_ROLL_KEY);
      if (!rolls[grade]) {
        const won = Math.random() < 0.02;
        rolls[grade] = won ? 'won' : 'missed';
        writeJsonObj(SIXTH_ROLL_KEY, rolls);
        if (won) {
          openTreasureModal(grade, true);
          return;
        }
      }
    }
    const milestone = Math.floor(count / STEP) * STEP;
    if (milestone < STEP) return;
    const milestones = readTreasureMilestones();
    if (Number(milestones[grade] || 0) < milestone) {
      milestones[grade] = milestone;
      writeTreasureMilestones(milestones);
      openTreasureModal(grade, false);
    }
  };

  // Gifts for one account only: endless XP, every lesson finished and the "First player" label.
  // The lock is a scrambled code of that account's email. Never write the email itself here: this file is public.
  // Much bigger XP numbers can't be stored exactly, and the XP would go back to 0.
  const GIFT_LOCK = '26d2e56a37defd2be075b1ab9b32036e3370feb9cea9f0261ee85b1dfea7aa3f', GIFT_KEY = 'GIFT-MATH-IS-THE-BEST', GIFT_XP = 9e15;
  const activeEmail = () => (localStorage.getItem('numoraActiveEmail') || '').trim().toLowerCase();
  const lockChecks = {};
  let giftTimer = 0;
  function opensGiftLock(email) {
    return lockChecks[email] ||= (async () => {
      try {
        const text = value => new TextEncoder().encode(value);
        const key = await crypto.subtle.importKey('raw', text(email), 'PBKDF2', false, ['deriveBits']);
        const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: text('numora-gift-lock'), iterations: 200000 }, key, 256);
        return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('') === GIFT_LOCK;
      } catch { return false; }
    })();
  }
  const refreshHome = () => { if (['Today', 'My learning'].includes(document.querySelector('#page-title')?.textContent.trim())) window.homeView?.(); };
  // app.js reads numoraGiftEmail to know whose XP shows as endless.
  async function checkGiftLock() {
    const email = activeEmail();
    if (!email || window.numoraGiftEmail === email || !await opensGiftLock(email) || activeEmail() !== email || window.numoraGiftEmail === email) return;
    window.numoraGiftEmail = email;
    if (readJsonObj(BONUS_REDEEMED_KEY)[GIFT_KEY]) refreshHome();
  }
  async function giveGift() {
    await checkGiftLock();
    if (window.numoraGuestMode || localStorage.getItem('numoraGuestSession') === '1' || !activeEmail() || window.numoraGiftEmail !== activeEmail()) return;
    const redeemed = readJsonObj(BONUS_REDEEMED_KEY);
    const said = [];
    if (!redeemed[GIFT_KEY]) {
      redeemed[GIFT_KEY] = true;
      writeJsonObj(BONUS_REDEEMED_KEY, redeemed);
      window.setXpBalance(Math.max(window.getXpBalance(), GIFT_XP), 'Gift from Numora');
      said.push(`${window.numoraXpText(GIFT_XP.toLocaleString())} XP`);
    }
    // Every lesson too. The full list is too long for the online copy, so each device fills it in again.
    const lessons = (window.finishAllLessonsInNumora?.() || 0) + (window.numoraSubjects?.finishAll?.() || 0);
    if (lessons) said.push(`all ${lessons} lessons finished`);
    if (!said.length) return;
    window.launchNumoraConfetti?.();
    window.showToast?.(`🎁 You got ${said.join(' and ')}!`);
    refreshHome();
  }
  // syncProfile runs after logging in. The wait lets the right account finish loading.
  const profileSync = window.syncProfile;
  if (typeof profileSync === 'function') window.syncProfile = function () {
    clearTimeout(giftTimer);
    giftTimer = setTimeout(giveGift, 1500);
    checkGiftLock();
    return profileSync.apply(this, arguments);
  };

  window.redeemNumoraTreasureCode = function (rawCode) {
    const code = String(rawCode || '').trim().toLowerCase();
    if (!code) return null;

    // 1. Check user's saved Treasure Box secret codes
    const codes = readTreasureCodes();
    const match = Object.entries(codes).find(([, val]) => String(val || '').trim().toLowerCase() === code);
    if (match) {
      const [grade] = match;
      const total = window.finishWholeGradeInNumora?.(grade) || 0;
      return { type: 'grade', grade, total };
    }

    // 2. Built-in secret codes (work immediately without needing 15 lessons and finish current grade)
    const upper = code.toUpperCase();
    const tokens = upper.split(/[\s/,;|]+/).filter(Boolean);
    const activeGrade = localStorage.getItem('numoraGrade') || 'Pre-K';
    const gradeFinishCodes = new Set([
      'NUMORA-MASTER', 'FINISHGRADE', 'GOLDCHEST',
      'SUPERNUMORA', 'GRADEBOSS', 'MATHWIZARD', 'LEVELUP100',
      'SECRETKEY', 'STARQUEST', 'TURBOGRADE', 'CROWNME', 'ULTRAWIN'
    ]);
    const matchedGradeCode = gradeFinishCodes.has(upper) ? upper : tokens.find(t => gradeFinishCodes.has(t));
    if (matchedGradeCode) {
      const total = window.finishWholeGradeInNumora?.(activeGrade) || 0;
      return { type: 'grade', grade: activeGrade, total };
    }
    if (upper === 'LUCKY2' || tokens.includes('LUCKY2')) {
      openTreasureModal(activeGrade, true);
      return { type: 'modal', grade: activeGrade };
    }

    const redeemed = readJsonObj(BONUS_REDEEMED_KEY);
    const isXp10k = upper === 'XP10000' || upper === 'MEGA10K' || tokens.includes('XP10000') || tokens.includes('MEGA10K');
    const xpKey = tokens.includes('MEGA10K') ? 'MEGA10K' : 'XP10000';
    if (isXp10k) {
      if (redeemed[xpKey]) return { type: 'already', code: xpKey };
      redeemed[xpKey] = true;
      writeJsonObj(BONUS_REDEEMED_KEY, redeemed);
      if (typeof window.setXpBalance === 'function' && typeof window.getXpBalance === 'function') {
        window.setXpBalance(window.getXpBalance() + 10000, `Secret code ${xpKey}`);
      } else {
        const nextXp = Number(localStorage.getItem('numoraXP') || 0) + 10000;
        localStorage.setItem('numoraXP', String(nextXp));
        const nextLife = Number(localStorage.getItem('numoraLifetimeXP') || 0) + 10000;
        localStorage.setItem('numoraLifetimeXP', String(nextLife));
      }
      window.launchNumoraConfetti?.();
      window.saveCurrentAccountProgress?.();
      window.syncProfile?.();
      return { type: 'xp10k', amount: 10000 };
    }

    if (redeemed[upper]) {
      const total = window.finishWholeGradeInNumora?.(activeGrade) || 0;
      return { type: 'grade', grade: activeGrade, total };
    }

    if (upper === 'TREASURE500' || upper === 'BOOSTXP') {
      redeemed[upper] = true;
      writeJsonObj(BONUS_REDEEMED_KEY, redeemed);
      const nextXp = Number(localStorage.getItem('numoraXP') || 0) + 500;
      localStorage.setItem('numoraXP', String(nextXp));
      const nextLife = Number(localStorage.getItem('numoraLifetimeXP') || 0) + 500;
      localStorage.setItem('numoraLifetimeXP', String(nextLife));
      const total = window.finishWholeGradeInNumora?.(activeGrade) || 0;
      window.saveCurrentAccountProgress?.();
      window.syncProfile?.();
      return { type: 'xp', amount: 500, grade: activeGrade, total };
    }

    if (upper === 'HINTVAULT') {
      redeemed[upper] = true;
      writeJsonObj(BONUS_REDEEMED_KEY, redeemed);
      const nextHints = Number(localStorage.getItem('numoraHintTokens') || 0) + 10;
      localStorage.setItem('numoraHintTokens', String(nextHints));
      const total = window.finishWholeGradeInNumora?.(activeGrade) || 0;
      window.saveCurrentAccountProgress?.();
      window.refreshVisibleHintButton?.();
      return { type: 'hints', amount: 10, grade: activeGrade, total };
    }

    if (upper === 'PARTYTIME') {
      redeemed[upper] = true;
      writeJsonObj(BONUS_REDEEMED_KEY, redeemed);
      const nextXp = Number(localStorage.getItem('numoraXP') || 0) + 100;
      localStorage.setItem('numoraXP', String(nextXp));
      const total = window.finishWholeGradeInNumora?.(activeGrade) || 0;
      window.launchNumoraConfetti?.();
      window.saveCurrentAccountProgress?.();
      window.syncProfile?.();
      return { type: 'party', amount: 100, grade: activeGrade, total };
    }

    return null;
  };

  window.openNumoraTreasureModal = openTreasureModal;
  window.finishedCountForNumoraGrade = finishedCountForGrade;

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') document.querySelector('#numora-treasure-modal')?.remove();
  });
  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (target.closest('[data-close-treasure]') || target.id === 'numora-treasure-modal') {
      document.querySelector('#numora-treasure-modal')?.remove();
      return;
    }

    const openBtn = target.closest('[data-open-treasure-box]');
    if (openBtn) {
      openTreasureModal(openBtn.dataset.openTreasureBox);
      return;
    }

    const saveBtn = target.closest('[data-save-treasure-code]');
    if (saveBtn) {
      const grade = saveBtn.dataset.saveTreasureCode;
      const input = document.querySelector('#treasure-secret-code-input');
      const code = String(input?.value || '').trim();
      if (code.length < 3) {
        window.showToast?.(isEs() ? 'Escribe un código de al menos 3 caracteres.' : 'Type a secret code with at least 3 characters.');
        input?.focus();
        return;
      }
      const codes = readTreasureCodes();
      codes[grade] = code;
      writeTreasureCodes(codes);
      document.querySelector('#numora-treasure-modal')?.remove();
      window.showToast?.(isEs() ? `🎁 ¡Código "${code}" guardado para ${grade}!` : `🎁 Secret code "${code}" saved for ${grade}!`);
    }
  });
})();
