(() => {
  const SEASONS = {
    winter: {
      label: 'Winter',
      labelEs: 'Invierno',
      icon: '❄',
      particles: ['❄', '❅', '❆', '•'],
      colors: ['#93c5fd', '#bae6fd', '#e0f2fe', '#60a5fa'],
      accent: '#2563eb'
    },
    spring: {
      label: 'Spring',
      labelEs: 'Primavera',
      icon: '🌸',
      particles: ['🌸', '✿', '❀', '🌱'],
      colors: ['#f472b6', '#fb7185', '#f9a8d4', '#34d399'],
      accent: '#10b981'
    },
    summer: {
      label: 'Summer',
      labelEs: 'Verano',
      icon: '☀',
      particles: ['✨', '☀', '✦', '🌟'],
      colors: ['#f59e0b', '#fbbf24', '#38bdf8', '#fde047'],
      accent: '#d97706'
    },
    fall: {
      label: 'Fall',
      labelEs: 'Otoño',
      icon: '🍂',
      particles: ['🍂', '🍁', '🍃', '✦'],
      colors: ['#ea580c', '#d97706', '#dc2626', '#ca8a04'],
      accent: '#d97706'
    }
  };

  function detectSeason(date = new Date()) {
    const md = (date.getMonth() + 1) * 100 + date.getDate();
    if (md >= 320 && md <= 620) return 'spring';
    if (md >= 621 && md <= 921) return 'summer';
    if (md >= 922 && md <= 1220) return 'fall';
    return 'winter';
  }

  function resolveSeason() {
    const pref = localStorage.getItem('numoraSeasonalTheme') || 'auto';
    if (pref === 'off') return 'off';
    if (Object.hasOwn(SEASONS, pref)) return pref;
    return detectSeason();
  }

  function ensureLayer(season) {
    let layer = document.querySelector('.numora-season-layer');
    if (season === 'off') {
      layer?.remove();
      return;
    }
    const cfg = SEASONS[season];
    if (!cfg) return;
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'numora-season-layer';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    }
    const intensity = localStorage.getItem('numoraSeasonIntensity') || 'normal';
    if (layer.dataset.season === season && layer.dataset.intensity === intensity && layer.childElementCount > 0) return;
    layer.dataset.season = season;
    layer.dataset.intensity = intensity;
    const count = intensity === 'gentle' ? 10 : intensity === 'festive' ? 40 : 24;
    let html = '';
    for (let i = 0; i < count; i++) {
      const char = cfg.particles[i % cfg.particles.length];
      const color = cfg.colors[i % cfg.colors.length];
      const left = ((i * 37 + 11) % 98) + 1;
      const size = 11 + ((i * 5) % 12);
      const dur = 8 + ((i * 3) % 9);
      const delay = -((i * 1.37) % 12);
      const drift = ((i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 8));
      const alpha = (0.45 + ((i % 4) * 0.12)).toFixed(2);
      html += `<span class="numora-season-particle" style="--x:${left}%;--size:${size}px;--dur:${dur}s;--delay:${delay.toFixed(2)}s;--drift:${drift}px;--alpha:${alpha};color:${color}">${char}</span>`;
    }
    layer.innerHTML = html;
  }

  function updateBadge(season) {
    const actions = document.querySelector('.topbar .top-actions');
    if (!actions) return;
    let wrap = actions.querySelector('.numora-season-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'numora-season-wrap';
      const badge = document.createElement('button');
      badge.type = 'button';
      badge.className = 'numora-season-badge';
      badge.setAttribute('aria-haspopup', 'menu');
      badge.setAttribute('aria-expanded', 'false');
      wrap.appendChild(badge);
      actions.prepend(wrap);
    }
    const badge = wrap.querySelector('.numora-season-badge');
    const isEs = localStorage.getItem('numoraLanguage') === 'es';
    const pref = localStorage.getItem('numoraSeasonalTheme') || 'auto';
    if (season === 'off') {
      badge.textContent = isEs ? '✦ Temporada: Off' : '✦ Season: Off';
      badge.title = isEs ? 'Cambiar tema de temporada' : 'Change seasonal theme';
      return;
    }
    const cfg = SEASONS[season];
    if (!cfg) return;
    badge.textContent = `${cfg.icon} ${isEs ? cfg.labelEs : cfg.label} ⌄`;
    badge.title = isEs ? `Tema de temporada: ${cfg.labelEs} (clic para cambiar)` : `Seasonal theme: ${cfg.label} (click to change)`;
    badge.dataset.seasonPref = pref;
  }

  function closeSeasonMenu() {
    document.querySelector('.numora-season-menu')?.remove();
    const badge = document.querySelector('.numora-season-badge');
    if (badge) badge.setAttribute('aria-expanded', 'false');
  }

  function openSeasonMenu(wrap, badge) {
    if (document.querySelector('.numora-season-menu')) {
      closeSeasonMenu();
      return;
    }
    const isEs = localStorage.getItem('numoraLanguage') === 'es';
    const pref = localStorage.getItem('numoraSeasonalTheme') || 'auto';
    const current = detectSeason();
    const currentCfg = SEASONS[current];
    const items = [
      ['auto', `✦ ${isEs ? 'Auto' : 'Auto'} (${currentCfg ? (isEs ? currentCfg.labelEs : currentCfg.label) : ''})`],
      ['winter', `❄ ${isEs ? 'Invierno' : 'Winter'}`],
      ['spring', `🌸 ${isEs ? 'Primavera' : 'Spring'}`],
      ['summer', `☀ ${isEs ? 'Verano' : 'Summer'}`],
      ['fall', `🍂 ${isEs ? 'Otoño' : 'Fall'}`],
      ['off', `✕ ${isEs ? 'Desactivado' : 'Off'}`]
    ];
    const menu = document.createElement('div');
    menu.className = 'numora-season-menu';
    menu.setAttribute('role', 'menu');
    menu.innerHTML = items.map(([val, label]) => `<button type="button" role="menuitem" class="${pref === val ? 'active' : ''}" data-pick-season="${val}"><span>${label}</span>${pref === val ? '<span>✓</span>' : ''}</button>`).join('');
    document.body.appendChild(menu);
    const rect = badge.getBoundingClientRect();
    menu.style.top = `${Math.min(window.innerHeight - 240, rect.bottom + 8)}px`;
    menu.style.left = `${Math.max(12, Math.min(window.innerWidth - 216, rect.left))}px`;
    badge.setAttribute('aria-expanded', 'true');
  }

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const badge = target.closest('.numora-season-badge');
    if (badge) {
      const wrap = badge.closest('.numora-season-wrap');
      if (wrap) openSeasonMenu(wrap, badge);
      return;
    }
    const pick = target.closest('[data-pick-season]');
    if (pick) {
      const val = pick.dataset.pickSeason;
      localStorage.setItem('numoraSeasonalTheme', val);
      const settingsSelect = document.querySelector('select[data-extra-setting="numoraSeasonalTheme"]');
      if (settingsSelect) settingsSelect.value = val;
      applySeasonalTheme();
      window.saveCurrentAccountProgress?.();
      window.refreshSettingsCodeDisplay?.();
      closeSeasonMenu();
      const isEs = localStorage.getItem('numoraLanguage') === 'es';
      const label = val === 'auto' ? (isEs ? 'Automático' : 'Auto') : val === 'off' ? (isEs ? 'Desactivado' : 'Off') : (SEASONS[val]?.[isEs ? 'labelEs' : 'label'] || val);
      window.showToast?.(isEs ? `Temporada: ${label}` : `Season set to ${label}.`);
      return;
    }
    if (!target.closest('.numora-season-wrap') && !target.closest('.numora-season-menu')) closeSeasonMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeSeasonMenu();
  });

  function applySeasonalTheme() {
    const season = resolveSeason();
    document.body.dataset.season = season;
    if (season !== 'off' && !localStorage.getItem('numoraAccentColor')) {
      const accent = SEASONS[season]?.accent;
      if (accent) {
        document.documentElement.style.setProperty('--violet', accent);
        document.documentElement.style.setProperty('--accent', accent);
      }
    }
    ensureLayer(season);
    updateBadge(season);
  }

  window.applySeasonalTheme = applySeasonalTheme;
  window.detectNumoraSeason = detectSeason;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applySeasonalTheme);
  } else {
    applySeasonalTheme();
  }

  window.addEventListener('numora:setting-changed', event => {
    if (event?.detail?.key === 'numoraSeasonalTheme' || event?.detail?.key === 'numoraSeasonIntensity' || event?.detail?.key === 'numoraAccentColor') {
      applySeasonalTheme();
    }
  });

  // Re-check automatically when tab regains focus or every hour so season transitions apply live
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) applySeasonalTheme();
  });
  setInterval(applySeasonalTheme, 60 * 60 * 1000);
})();
