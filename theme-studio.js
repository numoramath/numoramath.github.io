(() => {
  const PRESETS = [
    { id: 'default', label: 'Classic Numora', icon: '✦', accent: 'violet', dark: false },
    { id: 'ocean-breeze', label: 'Ocean Breeze', icon: '🌊', accent: 'ocean', dark: false },
    { id: 'sunset-glow', label: 'Sunset Glow', icon: '🌅', accent: 'coral', dark: false },
    { id: 'forest-mint', label: 'Forest Mint', icon: '🌿', accent: 'emerald', dark: false },
    { id: 'candy-pop', label: 'Candy Pop', icon: '🍬', accent: 'rose', dark: false },
    { id: 'lavender-dream', label: 'Lavender Dream', icon: '💜', accent: 'plum', dark: false },
    { id: 'paper-sepia', label: 'Warm Paper', icon: '📜', accent: 'amber', dark: false },
    { id: 'midnight-neon', label: 'Midnight Neon', icon: '⚡', accent: 'sky', dark: true },
    { id: 'retro-arcade', label: 'Retro Arcade', icon: '🕹', accent: 'emerald', dark: true },
    { id: 'galaxy-space', label: 'Galaxy Space', icon: '🌌', accent: 'indigo', dark: true },
    { id: 'cyber-gold', label: 'Cyber Gold', icon: '🪙', accent: 'gold', dark: true },
    { id: 'arctic-frost', label: 'Arctic Frost', icon: '🧊', accent: 'sky', dark: false },
    { id: 'popsicle-party', label: 'Popsicle Party', icon: '🍦', accent: 'rose', dark: false },
    { id: 'rainbow-day', label: 'Rainbow Day', icon: '🌈', accent: 'plum', dark: false },
    { id: 'honey-bee', label: 'Honey Bee', icon: '🐝', accent: 'amber', dark: false },
    { id: 'dino-land', label: 'Dino Land', icon: '🦖', accent: 'teal', dark: false },
    { id: 'cherry-blossom', label: 'Cherry Blossom', icon: '🌸', accent: 'magenta', dark: false },
    { id: 'under-the-sea', label: 'Under the Sea', icon: '🐠', accent: 'sky', dark: true },
    { id: 'lava-volcano', label: 'Lava Volcano', icon: '🌋', accent: 'coral', dark: true },
    { id: 'northern-lights', label: 'Northern Lights', icon: '🌠', accent: 'teal', dark: true },
    { id: 'chalkboard', label: 'Chalkboard', icon: '🍎', accent: 'amber', dark: true },
    { id: 'blueprint', label: 'Blueprint', icon: '📐', accent: 'coral', dark: true },
    { id: 'new-year', label: 'New Year', icon: '🎆', accent: 'gold', dark: true, holiday: true },
    { id: 'valentines', label: 'Valentine’s Day', icon: '💖', accent: 'crimson', dark: false, holiday: true },
    { id: 'st-patricks', label: 'St. Patrick’s Day', icon: '🍀', accent: 'teal', dark: false, holiday: true },
    { id: 'easter', label: 'Easter', icon: '🐰', accent: 'plum', dark: false, holiday: true },
    { id: 'fourth-of-july', label: 'Fourth of July', icon: '🎇', accent: 'crimson', dark: false, holiday: true },
    { id: 'halloween', label: 'Halloween', icon: '🎃', accent: 'amber', dark: true, holiday: true },
    { id: 'diwali', label: 'Diwali', icon: '🪔', accent: 'gold', dark: true, holiday: true },
    { id: 'thanksgiving', label: 'Thanksgiving', icon: '🦃', accent: 'coral', dark: false, holiday: true },
    { id: 'hanukkah', label: 'Hanukkah', icon: '🕎', accent: 'sky', dark: true, holiday: true },
    { id: 'christmas', label: 'Christmas', icon: '🎄', accent: 'crimson', dark: true, holiday: true }
  ];

  function ensureOrbs() {
    if (document.querySelector('.numora-ambient-orbs')) return;
    const orbs = document.createElement('div');
    orbs.className = 'numora-ambient-orbs';
    orbs.setAttribute('aria-hidden', 'true');
    orbs.innerHTML = '<span></span><span></span><span></span>';
    document.body.prepend(orbs);
  }

  function ensureTopbarThemeButton() {
    const actions = document.querySelector('.topbar .top-actions');
    if (!actions || actions.querySelector('.numora-theme-wrap')) return;
    const wrap = document.createElement('div');
    wrap.className = 'numora-theme-wrap';
    wrap.innerHTML = '<button type="button" class="numora-theme-btn" aria-haspopup="menu" aria-expanded="false">🎨 Theme ⌄</button>';
    actions.prepend(wrap);
  }

  function ensureSidebarThemeButton() {
    const bottom = document.querySelector('.sidebar-bottom');
    if (!bottom || bottom.querySelector('[data-open-theme-gallery]')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-item muted';
    btn.dataset.openThemeGallery = 'true';
    btn.innerHTML = '<span>🎨</span> Theme studio';
    const settingsBtn = bottom.querySelector('[data-action="settings"]');
    if (settingsBtn) settingsBtn.before(btn);
    else bottom.appendChild(btn);
  }

  function applyThemeStudio() {
    const b = document.body.dataset;
    b.themePreset = localStorage.getItem('numoraThemePreset') || 'default';
    b.cardGlass = localStorage.getItem('numoraCardGlass') === 'true' ? 'true' : 'false';
    b.gradientButtons = localStorage.getItem('numoraGradientButtons') === 'true' ? 'true' : 'false';
    b.sidebarStyle = localStorage.getItem('numoraSidebarStyle') || 'default';
    b.topbarStyle = localStorage.getItem('numoraTopbarStyle') || 'default';
    b.progressBarStyle = localStorage.getItem('numoraProgressBarStyle') || 'solid';
    b.lessonCardFrame = localStorage.getItem('numoraLessonCardFrame') || 'clean';
    b.badgeGlow = localStorage.getItem('numoraBadgeGlow') === 'true' ? 'true' : 'false';
    b.fontTheme = localStorage.getItem('numoraFontTheme') || 'dm-sans';
    b.ambientOrbs = localStorage.getItem('numoraAmbientOrbs') === 'true' ? 'true' : 'false';
    ensureOrbs();
    ensureTopbarThemeButton();
    ensureSidebarThemeButton();
    window.numoraThemeLook?.();
  }

  function selectThemePreset(id, options = {}) {
    const preset = PRESETS.find(p => p.id === id) || PRESETS[0];
    localStorage.setItem('numoraThemePreset', preset.id);
    // Classic, and themes people make, have no saved button color.
    if (preset.accent && preset.id !== 'default') localStorage.setItem('numoraAccentColor', preset.accent);
    else localStorage.removeItem('numoraAccentColor');
    window.applyTheme?.(preset.dark ? 'dark' : 'light');
    window.numoraApplyAllVisualSettings?.();
    applyThemeStudio();
    window.numoraThemePicked?.(preset.id, options);
    const sel = document.querySelector('select[data-extra-setting="numoraThemePreset"]');
    if (sel) sel.value = preset.id;
    window.saveCurrentAccountProgress?.();
    window.refreshSettingsCodeDisplay?.();
    if (!options.auto) window.showToast?.(`Theme: ${preset.icon} ${preset.label}`);
  }

  function closeThemeMenu() {
    document.querySelector('.numora-theme-menu')?.remove();
    const btn = document.querySelector('.numora-theme-btn');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function openThemeMenu(btn) {
    if (document.querySelector('.numora-theme-menu')) {
      closeThemeMenu();
      return;
    }
    const current = localStorage.getItem('numoraThemePreset') || 'default';
    const menu = document.createElement('div');
    menu.className = 'numora-theme-menu';
    menu.setAttribute('role', 'menu');
    menu.innerHTML = `<button type="button" data-open-theme-gallery="true"><span>🖼 See all themes</span></button><div class="numora-theme-menu-title">Theme Presets</div>` +
      PRESETS.map(p => `<button type="button" role="menuitem" class="${current === p.id ? 'active' : ''}" data-pick-theme-preset="${p.id}"><span>${p.icon} ${p.label.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`)}</span>${current === p.id ? '<span>✓</span>' : ''}</button>`).join('') +
      `<hr style="border:0;border-top:1px solid var(--line);margin:4px 0"><button type="button" data-fp30-random-theme="true"><span>🎲 Randomize theme</span></button><button type="button" data-open-theme-studio="true"><span>⚙ Customize all themes…</span></button>`;
    document.body.appendChild(menu);
    const rect = btn.getBoundingClientRect();
    menu.style.top = `${Math.min(window.innerHeight - 380, rect.bottom + 8)}px`;
    menu.style.left = `${Math.max(12, Math.min(window.innerWidth - 256, rect.left))}px`;
    btn.setAttribute('aria-expanded', 'true');
  }

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const btn = target.closest('.numora-theme-btn');
    if (btn) {
      openThemeMenu(btn);
      return;
    }

    const pick = target.closest('[data-pick-theme-preset]');
    if (pick) {
      selectThemePreset(pick.dataset.pickThemePreset);
      closeThemeMenu();
      return;
    }

    const studioBtn = target.closest('[data-open-theme-studio]');
    if (studioBtn) {
      closeThemeMenu();
      window.openUtilityPanel?.('settings');
      setTimeout(() => {
        document.querySelector('[data-settings-cat="appearance"]')?.click();
      }, 30);
      return;
    }

    if (!target.closest('.numora-theme-wrap') && !target.closest('.numora-theme-menu')) {
      closeThemeMenu();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeThemeMenu();
  });

  window.applyNumoraThemeStudio = applyThemeStudio;
  window.selectNumoraThemePreset = selectThemePreset;
  window.numoraThemePresets = PRESETS;

  window.addEventListener('numora:setting-changed', event => {
    if (event?.detail?.key === 'numoraThemePreset') {
      selectThemePreset(event.detail.val);
      return;
    }
    applyThemeStudio();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyThemeStudio);
  } else {
    applyThemeStudio();
  }
})();
