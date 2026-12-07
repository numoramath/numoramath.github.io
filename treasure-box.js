(() => {
  const STORAGE_KEY = 'numoraTreasureCodes';
  const MILESTONE_KEY = 'numoraTreasureMilestones';
  const STEP = 15;
  const isEs = () => localStorage.getItem('numoraLanguage') === 'es';

  function readTreasureCodes() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeTreasureCodes(map) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    window.saveCurrentAccountProgress?.();
  }

  function readTreasureMilestones() {
    try {
      const parsed = JSON.parse(localStorage.getItem(MILESTONE_KEY) || '{}');
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeTreasureMilestones(map) {
    localStorage.setItem(MILESTONE_KEY, JSON.stringify(map));
    window.saveCurrentAccountProgress?.();
  }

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

  function openTreasureModal(grade) {
    document.querySelector('#numora-treasure-modal')?.remove();
    const codes = readTreasureCodes();
    const existingCode = codes[grade] || '';
    const es = isEs();
    const modal = document.createElement('div');
    modal.id = 'numora-treasure-modal';
    modal.className = 'utility-modal';
    const count = finishedCountForGrade(grade);
    const milestone = Math.floor(count / STEP) * STEP || STEP;
    modal.innerHTML = `<section class="utility-panel treasure-box-panel" role="dialog" aria-modal="true" aria-labelledby="treasure-title">
      <button type="button" class="utility-close" data-close-treasure aria-label="Close">×</button>
      <div class="treasure-chest-icon" aria-hidden="true">🎁</div>
      <span class="xp-eyebrow">${es ? 'COFRE DEL TESORO DESBLOQUEADO' : 'TREASURE BOX UNLOCKED'}</span>
      <h2 id="treasure-title">${es ? `¡${milestone} lecciones terminadas en ${grade}!` : `You finished ${milestone} lessons in ${grade}!`}</h2>
      <p>${es ? 'Escribe tu código secreto abajo. Si luego pones este código en Ajustes → Datos y perfil, ¡completarás todo este grado!' : 'Type your secret code below. Keep it safe—if you enter this code in Settings → Data & Profile, it will finish the whole grade!'}</p>
      <div class="treasure-code-form">
        <input type="text" id="treasure-secret-code-input" class="setting-code-input" maxlength="24" value="${String(existingCode).replace(/"/g, '&quot;')}" placeholder="${es ? 'Escribe tu código secreto (ej. ESTRELLA6)' : 'Type a secret code (e.g. STAR6)'}" aria-label="Secret treasure code">
        <button type="button" class="primary-btn" data-save-treasure-code="${String(grade).replace(/"/g, '&quot;')}">${es ? 'Guardar código secreto' : 'Save secret code'}</button>
      </div>
    </section>`;
    document.body.appendChild(modal);
    setTimeout(() => modal.querySelector('#treasure-secret-code-input')?.focus(), 40);
  }

  window.checkNumoraTreasureBox = function (grade) {
    if (!grade) return;
    const count = finishedCountForGrade(grade);
    const milestone = Math.floor(count / STEP) * STEP;
    if (milestone < STEP) return;
    const milestones = readTreasureMilestones();
    if (Number(milestones[grade] || 0) < milestone) {
      milestones[grade] = milestone;
      writeTreasureMilestones(milestones);
      openTreasureModal(grade);
    }
  };

  window.redeemNumoraTreasureCode = function (rawCode) {
    const code = String(rawCode || '').trim().toLowerCase();
    if (!code) return null;
    const codes = readTreasureCodes();
    const match = Object.entries(codes).find(([, val]) => String(val || '').trim().toLowerCase() === code);
    if (!match) return null;
    const [grade] = match;
    const total = window.finishWholeGradeInNumora?.(grade) || 0;
    return { grade, total };
  };

  window.openNumoraTreasureModal = openTreasureModal;
  window.finishedCountForNumoraGrade = finishedCountForGrade;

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
