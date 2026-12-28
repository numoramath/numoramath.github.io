(() => {
  const content = document.querySelector('#app-content');
  if (!content) return;

  // Sorted Reference Sheets for Lessons (20+ quick math helpers)
  const MATH_REFS = [
    ['PEMDAS', 'Order of Operations: Parentheses → Exponents → Multiply/Divide (left→right) → Add/Subtract (left→right).'],
    ['Fractions', '1/2 = 0.5 (50%) · 1/4 = 0.25 (25%) · 3/4 = 0.75 (75%) · 1/5 = 0.2 (20%) · 1/8 = 0.125 (12.5%).'],
    ['Geometry', 'Rectangle Area = l × w · Perimeter = 2(l + w) · Triangle Area = ½ × b × h · Circle Area = πr².'],
    ['Primes', 'First 15 primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.'],
    ['Squares', '1²=1, 2²=4, 3²=9, 4²=16, 5²=25, 6²=36, 7²=49, 8²=64, 9²=81, 10²=100, 11²=121, 12²=144.'],
    ['Units', '1 ft = 12 in · 1 yd = 3 ft · 1 m = 100 cm · 1 km = 1000 m · 1 hr = 60 min · 1 min = 60 sec.'],
    ['Angles', 'Acute < 90° · Right = 90° · Obtuse 90°–180° · Straight = 180° · Full circle = 360°.'],
    ['Divisibility', '÷2: even · ÷3: digit sum ÷3 · ÷5: ends 0 or 5 · ÷9: digit sum ÷9 · ÷10: ends 0.']
  ];

  function applySortedVars() {
    const b = document.body.dataset;
    b.borderWeight = localStorage.getItem('numoraBorderWeight') || 'normal';
    b.cardGap = localStorage.getItem('numoraCardGap') || 'normal';
    b.titleCase = localStorage.getItem('numoraTitleCase') || 'normal';
    b.italicQuotes = localStorage.getItem('numoraItalicQuotes') === 'true' ? 'true' : 'false';
    b.hideBreadcrumbs = localStorage.getItem('numoraHideBreadcrumbs') === 'true' ? 'true' : 'false';
    b.hideXpPill = localStorage.getItem('numoraShowLevelPill') === 'false' ? 'true' : 'false';
    b.hideSeasonBadge = localStorage.getItem('numoraShowSeasonBadge') === 'false' ? 'true' : 'false';
    b.hideBlitzBtn = localStorage.getItem('numoraShowBlitzBtn') === 'false' ? 'true' : 'false';
    b.hideThemeBtn = localStorage.getItem('numoraShowThemeBtn') === 'false' ? 'true' : 'false';
    b.dimFinished = localStorage.getItem('numoraDimFinished') === 'true' ? 'true' : 'false';
    b.highlightUnfinished = localStorage.getItem('numoraHighlightUnfinished') === 'true' ? 'true' : 'false';
    b.centerQuestions = localStorage.getItem('numoraCenterQuestions') === 'true' ? 'true' : 'false';
    b.maskAnswer = localStorage.getItem('numoraMaskAnswer') === 'true' ? 'true' : 'false';
    b.sharpInputs = localStorage.getItem('numoraInputStyle') === 'sharp' ? 'true' : 'false';
    b.pillInputs = localStorage.getItem('numoraInputStyle') === 'pill' ? 'true' : 'false';
  }
  applySortedVars();

  function ensureScrollTopButton() {
    if (document.querySelector('.n200-scroll-top')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'n200-scroll-top';
    btn.textContent = '↑ Top';
    btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(btn);
    window.addEventListener('scroll', () => {
      btn.classList.toggle('show', window.scrollY > 360);
    }, { passive: true });
  }

  function enhancePracticeRefs() {
    const card = content.querySelector('.practice-shell .question-card');
    if (!card || card.querySelector('.n200-ref-bar') || content.querySelector('[data-challenge-time]')) return;

    const bar = document.createElement('div');
    bar.className = 'n200-ref-bar';
    bar.innerHTML = MATH_REFS.map(([name], idx) => `<button type="button" data-n200-ref="${idx}">📘 ${name}</button>`).join('') +
      `<button type="button" data-n200-clear-ans>🧹 Clear</button>`;
    const box = document.createElement('div');
    box.className = 'n200-ref-box hidden';
    card.appendChild(bar);
    card.appendChild(box);
  }

  function enhanceHomeSortedTools() {
    const wrap = content.querySelector('.page-wrap');
    const anchorBase = content.querySelector('.dashboard-grid, .guest-explore-card');
    if (!wrap || !anchorBase || wrap.querySelector('.n200-home-tools')) return;

    const section = document.createElement('section');
    section.className = 'card n200-home-tools';
    section.innerHTML = `
      <div class="n200-home-tools-head">
        <div><span class="eyebrow">SORTED STUDY UTILITIES</span><h3>Quick Math &amp; Progress Tools</h3></div>
        <div class="n200-tool-tabs" role="tablist">
          <button type="button" class="active" data-n200-tab="converters">Converters</button>
          <button type="button" data-n200-tab="calculators">Calculators</button>
          <button type="button" data-n200-tab="insights">Study Insights</button>
        </div>
      </div>
      <div class="n200-tool-body" id="n200-tool-body"></div>`;
    const anchor = wrap.querySelector('.fpp-home-row') || anchorBase;
    anchor?.after(section);
    renderHomeToolTab('converters');
  }

  function renderHomeToolTab(tab) {
    const body = document.querySelector('#n200-tool-body');
    if (!body) return;
    if (tab === 'converters') {
      body.innerHTML = `
        <div class="n200-mini-card"><strong>🌡 °C → °F</strong><div class="n200-mini-row"><input type="number" id="n200-c" aria-label="Degrees Celsius" value="20"><span>°C = <b id="n200-f">68</b> °F</span></div></div>
        <div class="n200-mini-card"><strong>📏 cm → in</strong><div class="n200-mini-row"><input type="number" id="n200-cm" aria-label="Centimeters" value="10"><span>cm = <b id="n200-in">3.94</b> in</span></div></div>
        <div class="n200-mini-card"><strong>⚖ kg → lb</strong><div class="n200-mini-row"><input type="number" id="n200-kg" aria-label="Kilograms" value="5"><span>kg = <b id="n200-lb">11.02</b> lb</span></div></div>
        <div class="n200-mini-card"><strong>⏱ hr → min</strong><div class="n200-mini-row"><input type="number" id="n200-hr" aria-label="Hours" value="2"><span>hr = <b id="n200-min">120</b> min</span></div></div>`;
    } else if (tab === 'calculators') {
      body.innerHTML = `
        <div class="n200-mini-card"><strong>% Percent of Number</strong><div class="n200-mini-row"><input type="number" id="n200-p" aria-label="Percent" value="25">% of <input type="number" id="n200-n" aria-label="Number" value="80"> = <b id="n200-po">20</b></div></div>
        <div class="n200-mini-card"><strong>⬜ Rectangle Area</strong><div class="n200-mini-row"><input type="number" id="n200-rw" aria-label="Rectangle width" value="6">×<input type="number" id="n200-rh" aria-label="Rectangle height" value="4"> = <b id="n200-ra">24</b></div></div>
        <div class="n200-mini-card"><strong>△ Triangle Area</strong><div class="n200-mini-row"><input type="number" id="n200-tb" aria-label="Triangle base" value="10">×<input type="number" id="n200-th" aria-label="Triangle height" value="6">÷2 = <b id="n200-ta">30</b></div></div>
        <div class="n200-mini-card"><strong>² Square &amp; Root</strong><div class="n200-mini-row"><input type="number" id="n200-sq" aria-label="Number to square" value="9"><span>x²=<b id="n200-sq2">81</b> √=<b id="n200-sqr">3</b></span></div></div>`;
    } else {
      const xp = Number(localStorage.getItem('numoraXP') || 0);
      const life = Number(localStorage.getItem('numoraLifetimeXP') || xp);
      const comp = Number(localStorage.getItem('numoraCompleted') || 0);
      const att = Number(localStorage.getItem('numoraAccuracyAttempts') || 0);
      const cor = Number(localStorage.getItem('numoraAccuracyCorrect') || 0);
      const acc = att ? Math.round((cor / att) * 100) : 100;
      const toNext = 100 - (life % 100);
      body.innerHTML = `
        <div class="n200-mini-card"><strong>✦ XP Balance</strong><span>${window.numoraXpText(xp.toLocaleString())} XP available · ${window.hasEndlessXp() ? 'Top rank reached' : `${toNext} XP to next level`}</span></div>
        <div class="n200-mini-card"><strong>✓ Overall Accuracy</strong><span>${acc}% (${cor}/${att} answers)</span></div>
        <div class="n200-mini-card"><strong>📚 Questions Solved</strong><span>${comp.toLocaleString()} total questions completed</span></div>
        <div class="n200-mini-card"><strong>⌨ Quick Shortcuts</strong><span>Alt+H Home · Alt+S Skills · Alt+B Blitz · Alt+, Settings</span></div>`;
    }
  }

  function runSortedEnhancers() {
    ensureScrollTopButton();
    enhancePracticeRefs();
    enhanceHomeSortedTools();
  }

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const shortcutLink = target.closest('.sidebar-shortcuts a');
    if (shortcutLink) {
      const href = shortcutLink.getAttribute('href') || '';
      const isExternal = shortcutLink.target === '_blank' || /^https?:/i.test(href) && !href.startsWith(location.origin);
      if (!isExternal && href) {
        event.preventDefault();
        document.querySelectorAll('.sidebar-shortcuts a, .sidebar-shortcuts button').forEach(el => el.classList.toggle('active', el === shortcutLink));
        const label = shortcutLink.textContent.trim() || 'Numora AI';
        const titleEl = document.querySelector('#page-title');
        if (titleEl) titleEl.textContent = label;
        content.innerHTML = `<div class="page-wrap"><section class="n200-embed-wrap">
          <div class="n200-embed-bar">
            <strong>${label}</strong>
            <div class="n200-embed-actions">
              <button type="button" class="secondary-btn" data-view="home">← Back to My learning</button>
              <a class="secondary-btn" href="${href}" target="_blank" rel="noopener noreferrer">↗ New tab</a>
            </div>
          </div>
          <iframe class="n200-embed-frame" src="${href}" title="${label}"></iframe>
        </section></div>`;
        return;
      }
    }

    const shortcutBtn = target.closest('.sidebar-shortcuts button:not(.nav-label)');
    if (shortcutBtn) {
      document.querySelectorAll('.sidebar-shortcuts a, .sidebar-shortcuts button').forEach(el => el.classList.toggle('active', el === shortcutBtn));
    }

    const refBtn = target.closest('[data-n200-ref]');
    if (refBtn) {
      const idx = Number(refBtn.dataset.n200Ref);
      const box = content.querySelector('.n200-ref-box');
      if (box && MATH_REFS[idx]) {
        const same = !box.classList.contains('hidden') && box.dataset.idx === String(idx);
        box.classList.toggle('hidden', same);
        box.dataset.idx = String(idx);
        box.innerHTML = `<strong>${MATH_REFS[idx][0]}:</strong> ${MATH_REFS[idx][1]}`;
      }
      return;
    }

    if (target.closest('[data-n200-clear-ans]')) {
      const inp = content.querySelector('.answer-input');
      if (inp) { inp.value = ''; inp.focus(); }
      return;
    }

    const tabBtn = target.closest('[data-n200-tab]');
    if (tabBtn) {
      document.querySelectorAll('[data-n200-tab]').forEach(b => b.classList.toggle('active', b === tabBtn));
      renderHomeToolTab(tabBtn.dataset.n200Tab);
    }
  });

  document.addEventListener('input', event => {
    const t = event.target;
    if (!(t instanceof HTMLInputElement)) return;
    if (t.id === 'n200-c') { const el = document.querySelector('#n200-f'); if (el) el.textContent = String(Math.round((Number(t.value) * 9 / 5 + 32) * 10) / 10); }
    if (t.id === 'n200-cm') { const el = document.querySelector('#n200-in'); if (el) el.textContent = (Number(t.value) / 2.54).toFixed(2); }
    if (t.id === 'n200-kg') { const el = document.querySelector('#n200-lb'); if (el) el.textContent = (Number(t.value) * 2.20462).toFixed(2); }
    if (t.id === 'n200-hr') { const el = document.querySelector('#n200-min'); if (el) el.textContent = String(Math.round(Number(t.value) * 60)); }
    if (t.id === 'n200-p' || t.id === 'n200-n') {
      const p = Number(document.querySelector('#n200-p')?.value || 0);
      const n = Number(document.querySelector('#n200-n')?.value || 0);
      const el = document.querySelector('#n200-po'); if (el) el.textContent = String(Math.round((p / 100) * n * 100) / 100);
    }
    if (t.id === 'n200-rw' || t.id === 'n200-rh') {
      const w = Number(document.querySelector('#n200-rw')?.value || 0);
      const h = Number(document.querySelector('#n200-rh')?.value || 0);
      const el = document.querySelector('#n200-ra'); if (el) el.textContent = String(Number((w * h).toPrecision(10)));
    }
    if (t.id === 'n200-tb' || t.id === 'n200-th') {
      const b = Number(document.querySelector('#n200-tb')?.value || 0);
      const h = Number(document.querySelector('#n200-th')?.value || 0);
      const el = document.querySelector('#n200-ta'); if (el) el.textContent = String(Number((0.5 * b * h).toPrecision(10)));
    }
    if (t.id === 'n200-sq') {
      const v = Number(t.value || 0);
      const sq2 = document.querySelector('#n200-sq2'); if (sq2) sq2.textContent = String(Number((v * v).toPrecision(10)));
      const sqr = document.querySelector('#n200-sqr'); if (sqr) sqr.textContent = v >= 0 ? String(Math.round(Math.sqrt(v) * 100) / 100) : '—';
    }
  });

  // Global Alt+Key shortcuts
  document.addEventListener('keydown', event => {
    if (!event.altKey) return;
    const k = event.key.toLowerCase();
    if (k === 'h') { event.preventDefault(); document.querySelector('.nav-item[data-view="home"]')?.click(); }
    else if (k === 's') { event.preventDefault(); document.querySelector('.nav-item[data-view="skills"]')?.click(); }
    else if (k === 'r') { event.preventDefault(); document.querySelector('.nav-item[data-view="reports"]')?.click(); }
    else if (k === 'b') { event.preventDefault(); document.querySelector('[data-fpp-blitz]')?.click(); }
    else if (k === ',') { event.preventDefault(); window.openUtilityPanel?.('settings'); }
    else if (k === '/') { event.preventDefault(); window.openUtilityPanel?.('help'); }
  });

  new MutationObserver(runSortedEnhancers).observe(content, { childList: true });
  window.addEventListener('numora:setting-changed', applySortedVars);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runSortedEnhancers);
  } else {
    runSortedEnhancers();
  }
})();
