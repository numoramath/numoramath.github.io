(() => {
  const content = document.querySelector('#app-content');
  if (!content) return;

  let questionStartAt = Date.now();
  let lessonStartAt = Date.now();
  let lastPromptSeen = '';
  let halfwayShown = false, lastQ = 0, lastLesson = '';

  const WARMUP_TIPS = [
    'Tip: Read the numbers carefully before typing your answer.',
    'Tip: Use the Scratchpad or Number Pad if you want to work step by step.',
    'Tip: Answer within 6 seconds for a +5 Speed XP bonus!',
    'Tip: Stuck? Try "Peek 1st digit" or "Show explanation" to learn the pattern.'
  ];

  function applyPack30Vars() {
    const b = document.body.dataset;
    b.cardGlow = localStorage.getItem('numoraCardGlow') === 'true' ? 'true' : 'false';
    b.animatedBg = localStorage.getItem('numoraAnimatedBg') === 'true' ? 'true' : 'false';
    b.largeAnswer = localStorage.getItem('numoraLargeAnswerBox') === 'true' ? 'true' : 'false';
  }
  applyPack30Vars();

  function updateTopbarLevelPill() {
    const actions = document.querySelector('.topbar .top-actions');
    if (!actions) return;
    let pill = actions.querySelector('.fp30-lv-pill');
    if (!pill) {
      pill = document.createElement('span');
      pill.className = 'fp30-lv-pill';
      actions.querySelector('.streak-pill')?.after(pill);
    }
    const life = Number(localStorage.getItem('numoraLifetimeXP') || localStorage.getItem('numoraXP') || 0);
    const lv = Math.min(99, Math.floor(life / 100) + 1);
    pill.textContent = `✦ Lv.${lv}`;
    pill.title = `Level ${lv} (${window.numoraXpText(life)} lifetime XP)`;
  }

  function updateSidebarGoalBar() {
    const tip = document.querySelector('.tip-card > div');
    if (!tip) return;
    let bar = tip.querySelector('.fp30-sidebar-progress');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'fp30-sidebar-progress';
      bar.innerHTML = '<span></span>';
      tip.appendChild(bar);
    }
    const today = Number(localStorage.getItem('numoraTodayCompleted') || 0);
    const goal = Math.max(1, Number(localStorage.getItem('numoraDailyGoal') || 5));
    const pct = Math.min(100, Math.round((today / goal) * 100));
    bar.querySelector('span').style.width = `${pct}%`;
  }

  function enhancePracticeView() {
    const shell = content.querySelector('.practice-shell');
    if (!shell || content.querySelector('[data-challenge-time]')) return;

    const card = shell.querySelector('.question-card');
    const h1 = card?.querySelector('h1');
    const input = card?.querySelector('.answer-input');
    const controls = card?.querySelector('.practice-controls');
    const meta = shell.querySelector('.practice-meta');

    if (h1 && h1.textContent !== lastPromptSeen) {
      lastPromptSeen = h1.textContent;
      questionStartAt = Date.now();
    }

    // 1. Difficulty tag on question card
    if (card && !card.querySelector('.fp30-diff-pill')) {
      const grade = localStorage.getItem('numoraGrade') || 'Pre-K';
      const level = /Pre-K|Kindergarten|Grade 1|Grade 2/.test(grade) ? 'Starter' : /Grade 3|Grade 4|Grade 5|Grade 6/.test(grade) ? 'Intermediate' : 'Challenge';
      const pill = document.createElement('span');
      pill.className = 'fp30-diff-pill';
      pill.textContent = `◆ ${level} · ${grade}`;
      h1?.before(pill);
    }

    // 2. Warm-up tip banner
    if (card && !shell.querySelector('.fp30-warmup-tip')) {
      const tip = document.createElement('div');
      tip.className = 'fp30-warmup-tip';
      const idx = Math.floor(Math.random() * WARMUP_TIPS.length);
      tip.textContent = `💡 ${WARMUP_TIPS[idx]}`;
      card.before(tip);
    }

    // 3. Meta pills: Live accuracy + Quick lesson length switcher
    if (meta && !meta.querySelector('.fp30-acc-pill')) {
      const att = Number(localStorage.getItem('numoraAccuracyAttempts') || 0);
      const cor = Number(localStorage.getItem('numoraAccuracyCorrect') || 0);
      const pct = att ? Math.round((cor / att) * 100) : 100;
      const acc = document.createElement('span');
      acc.className = 'fp30-acc-pill';
      acc.textContent = `✓ ${pct}% accuracy`;
      meta.appendChild(acc);

      const curLen = Number(localStorage.getItem('numoraDefaultLessonLength') || 10);
      const lenWrap = document.createElement('span');
      lenWrap.className = 'fp30-len-switch';
      lenWrap.innerHTML = `<small>${localStorage.getItem('numoraLanguage') === 'es' ? 'Próxima lección:' : 'Next lesson:'}</small>` + [5, 10, 15, 20].map(n => `<button type="button" class="${curLen === n ? 'active' : ''}" data-fp30-len="${n}">${n}Q</button>`).join('');
      meta.appendChild(lenWrap);
    }

    // 4. Controls: Peek 1st digit, Copy question, Focus dimmer
    if (controls && !controls.querySelector('[data-fp30-peek]')) {
      const peek = document.createElement('button');
      peek.type = 'button';
      peek.className = 'secondary-btn';
      peek.dataset.fp30Peek = '';
      peek.textContent = '👁 Peek 1st digit';
      controls.appendChild(peek);

      const dim = document.createElement('button');
      dim.type = 'button';
      dim.className = 'secondary-btn';
      dim.dataset.fp30Dim = '';
      dim.textContent = document.body.classList.contains('fp30-focus-dim') ? '☀ Un-dim' : '🎯 Focus dim';
      controls.appendChild(dim);
    }

    // 5. Optional On-screen Number Pad
    if (input && localStorage.getItem('numoraNumberPad') === 'true' && !card.querySelector('.fp30-numpad')) {
      const pad = document.createElement('div');
      pad.className = 'fp30-numpad';
      const keys = ['7', '8', '9', '⌫', '4', '5', '6', '-', '1', '2', '3', '.', '0', '/', 'C', '✓'];
      pad.innerHTML = keys.map(k => `<button type="button" data-fp30-key="${k}">${k}</button>`).join('');
      input.after(pad);
    } else if (localStorage.getItem('numoraNumberPad') !== 'true') {
      card?.querySelector('.fp30-numpad')?.remove();
    }

    // 6. Halfway lesson milestone toast
    const counterText = meta?.textContent || '';
    const m = counterText.match(/Question\s+(\d+)\s+of\s+(\d+)/i);
    if (m) {
      const q = Number(m[1]), tot = Number(m[2]);
      // This runs many times on one screen, so start the clock only once per lesson.
      const lessonNow = window.currentActiveLesson || meta.textContent.split(' · ')[0];
      if (q === 1 && (lastQ !== 1 || lessonNow !== lastLesson)) lessonStartAt = Date.now();
      lastQ = q;
      lastLesson = lessonNow;
      if (q === 1) {
        halfwayShown = false;
      } else if (!halfwayShown && tot >= 4 && q === Math.ceil(tot / 2) + 1) {
        halfwayShown = true;
        window.showToast?.('🎯 Halfway there! Keep it up!');
      }
    }
  }

  function enhanceSkillLibrary() {
    const heading = content.querySelector('.section-heading');
    const grid = content.querySelector('.skill-library-grid');
    if (!grid || !heading || heading.querySelector('.fp30-grade-pct')) return;
    const total = grid.querySelectorAll('.skill-card').length;
    const done = grid.querySelectorAll('.skill-card.skill-finished').length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const pill = document.createElement('span');
    pill.className = 'fp30-grade-pct';
    pill.textContent = `${done}/${total} done (${pct}%)`;
    heading.querySelector('h2')?.appendChild(document.createTextNode(' '));
    heading.querySelector('h2')?.appendChild(pill);
  }

  function enhanceHomeDashboard() {
    const wrap = content.querySelector('.page-wrap');
    if (!wrap || !content.querySelector('.dashboard-grid') || wrap.querySelector('.fp30-daily-challenge')) return;
    const solved = localStorage.getItem('numoraHomeChallengeDate') === localDateKey();
    const a = 3 + (new Date().getDate() % 9);
    const b = 4 + (new Date().getHours() % 8);
    const card = document.createElement('section');
    card.className = 'card fp30-daily-challenge';
    card.innerHTML = `<div><span class="eyebrow">⚡ QUICK HOME CHALLENGE</span><h3>What is ${a} × ${b}?</h3><small>${solved ? 'Solved! A new one comes tomorrow.' : 'Solve this quick warm-up for +15 bonus XP!'}</small></div>
      <div class="fp30-daily-challenge-form"><input type="number" id="fp30-home-ans" placeholder="Answer" aria-label="Quick home challenge answer"><button type="button" class="primary-btn" data-fp30-home-check="${a * b}" ${solved ? 'disabled' : ''}>${solved ? '✓ Solved!' : 'Check (+15 XP)'}</button></div>`;
    const grid = wrap.querySelector('.dashboard-grid');
    grid?.after(card);
  }

  function enhanceLessonFinish() {
    const finish = content.querySelector('.lesson-finish-card');
    if (!finish || finish.querySelector('.fp30-time-summary')) return;
    const secs = Math.max(1, Math.round((Date.now() - lessonStartAt) / 1000));
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    const label = mins > 0 ? `${mins}m ${rem}s` : `${rem}s`;
    const p = document.createElement('p');
    p.className = 'fp30-time-summary';
    p.innerHTML = `⏱ Lesson time: <strong>${label}</strong>`;
    finish.querySelector('.finish-xp-balance')?.after(p);

    const certBtn = document.createElement('button');
    certBtn.type = 'button';
    certBtn.className = 'secondary-btn';
    certBtn.dataset.certificate = finish.querySelector('p strong')?.textContent || 'Math lesson';
    certBtn.dataset.group = `${localStorage.getItem('numoraGrade') || 'Pre-K'} · Math`;
    certBtn.textContent = '🏆 Get your certificate';
    finish.querySelector('.lesson-finish-actions')?.appendChild(certBtn);
  }

  function runEnhancers() {
    updateTopbarLevelPill();
    updateSidebarGoalBar();
    enhancePracticeView();
    enhanceSkillLibrary();
    enhanceHomeDashboard();
    enhanceLessonFinish();
  }

  // Speed bonus observer when feedback.success appears
  const speedObserver = new MutationObserver(() => {
    const fb = content.querySelector('.practice-shell .feedback.success');
    if (fb && !fb.dataset.fp30SpeedChecked) {
      fb.dataset.fp30SpeedChecked = 'true';
      const elapsed = (Date.now() - questionStartAt) / 1000;
      if (elapsed <= 6 && localStorage.getItem('numoraSpeedBonus') !== 'false') {
        const cur = Number(localStorage.getItem('numoraXP') || 0) + 5;
        localStorage.setItem('numoraXP', String(cur));
        const life = Number(localStorage.getItem('numoraLifetimeXP') || 0) + 5;
        localStorage.setItem('numoraLifetimeXP', String(life));
        window.saveCurrentAccountProgress?.();
        updateTopbarLevelPill();
        setTimeout(() => window.showToast?.('⚡ Speed bonus! +5 XP'), 450);
      }
    }
    runEnhancers();
  });
  speedObserver.observe(content, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });

  document.addEventListener('click', async event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (target.closest('[data-fp30-peek]')) {
      const promptText = content.querySelector('.question-card h1')?.textContent || '';
      const answer = String((typeof currentQuestion !== 'undefined' && currentQuestion?.answer) ?? '').trim();
      if (answer) {
        window.showToast?.(`💡 Hint: Starts with "${answer[0]}"`);
      } else {
        window.showToast?.(`💡 Look closely at: "${promptText.slice(0, 32)}…"`);
      }
      return;
    }

    if (target.closest('[data-fp30-copy-q]')) {
      const q = content.querySelector('.question-card h1')?.textContent?.trim() || '';
      try {
        await navigator.clipboard.writeText(q);
        window.showToast?.('📋 Question copied!');
      } catch {
        window.showToast?.('Could not copy question.');
      }
      return;
    }

    const dimBtn = target.closest('[data-fp30-dim]');
    if (dimBtn) {
      const active = document.body.classList.toggle('fp30-focus-dim');
      dimBtn.textContent = active ? '☀ Un-dim' : '🎯 Focus dim';
      return;
    }

    const lenBtn = target.closest('[data-fp30-len]');
    if (lenBtn) {
      const n = lenBtn.dataset.fp30Len;
      localStorage.setItem('numoraDefaultLessonLength', n);
      document.querySelectorAll('[data-fp30-len]').forEach(b => b.classList.toggle('active', b === lenBtn));
      window.saveCurrentAccountProgress?.();
      window.showToast?.(`Your next lesson will have ${n} questions.`);
      return;
    }

    const padBtn = target.closest('[data-fp30-key]');
    if (padBtn) {
      const k = padBtn.dataset.fp30Key;
      const input = content.querySelector('.answer-input');
      if (!input) return;
      if (k === '⌫') input.value = input.value.slice(0, -1);
      else if (k === 'C') input.value = '';
      else if (k === '✓') content.querySelector('.check-btn')?.click();
      else input.value += k;
      input.focus();
      return;
    }

    const homeBtn = target.closest('[data-fp30-home-check]');
    if (homeBtn) {
      const expected = Number(homeBtn.dataset.fp30HomeCheck);
      const input = document.querySelector('#fp30-home-ans');
      const val = Number(input?.value);
      if (localStorage.getItem('numoraHomeChallengeDate') === localDateKey()) return;
      if (val === expected) {
        localStorage.setItem('numoraHomeChallengeDate', localDateKey());
        const cur = Number(localStorage.getItem('numoraXP') || 0) + 15;
        localStorage.setItem('numoraXP', String(cur));
        const life = Number(localStorage.getItem('numoraLifetimeXP') || 0) + 15;
        localStorage.setItem('numoraLifetimeXP', String(life));
        window.saveCurrentAccountProgress?.();
        updateTopbarLevelPill();
        homeBtn.disabled = true;
        homeBtn.textContent = '✓ Solved!';
        window.showToast?.('⚡ Correct! +15 bonus XP!');
      } else {
        window.showToast?.('Not quite — try again!');
        input?.focus();
      }
      return;
    }

    if (target.closest('[data-fp30-random-theme]')) {
      const presets = window.numoraThemePresets || [];
      if (presets.length) {
        const pick = presets[Math.floor(Math.random() * presets.length)];
        window.selectNumoraThemePreset?.(pick.id);
      }
    }
  });

  window.addEventListener('numora:setting-changed', () => {
    applyPack30Vars();
    runEnhancers();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runEnhancers);
  } else {
    runEnhancers();
  }
})();
