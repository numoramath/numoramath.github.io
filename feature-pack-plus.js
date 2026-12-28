(() => {
  const content = document.querySelector('#app-content');
  if (!content) return;

  const MATH_FACTS = [
    'Roman numerals have no symbol for zero.',
    'A "jiffy" is an actual unit of time: 1/100th of a second!',
    '111,111,111 × 111,111,111 = 12,345,678,987,654,321.',
    'Every odd number has the letter "e" in its English spelling.',
    '2 and 5 are the only prime numbers that end in 2 or 5.',
    'Zero is an even number.',
    'A circle has more lines of symmetry than you could ever count.',
    'Multiply any counting number by 9, then keep adding the digits. You always end at 9!',
    'There are 1,440 minutes in a day.',
    'There are 86,400 seconds in a day.',
    'Forty is the only number whose English letters are in ABC order.',
    'On most dice, the opposite sides add up to 7.',
    'A googol is a 1 followed by 100 zeros.',
    'If you add every number from 1 to 100, you get 5,050.',
    'The digits of pi never end and never settle into a repeating pattern.',
    'The equals sign was first used in a book in 1557.',
    'A baker’s dozen is 13, not 12.',
    '6 is a perfect number: its smaller factors 1, 2 and 3 add up to 6.',
    '28 is a perfect number too: 1 + 2 + 4 + 7 + 14 = 28.',
    '2 is the only prime number that is even.',
    'A classic soccer ball has 12 pentagons and 20 hexagons.',
    'The three angles of any flat triangle add up to 180°.',
    'In the Fibonacci numbers 1, 1, 2, 3, 5, 8, each one is the sum of the two before it.',
    'Add odd numbers in order and you get squares: 1 + 3 + 5 = 9 = 3 × 3.',
    'A leap year has 366 days.',
    '111 × 111 = 12,321. It reads the same forward and backward!',
    'In a group of 23 people, there’s about a 50% chance that two share a birthday.',
    'A regular sudoku has 81 squares.',
    '37 × 3 = 111, 37 × 6 = 222 and 37 × 9 = 333.',
    'Ten million seconds is almost 116 days.',
    'A cube has 6 faces, 8 corners and 12 edges.'
  ];

  let factAt = 0;

  function applyPlusVars() {
    document.body.dataset.bgPattern = localStorage.getItem('numoraBgPattern') || 'none';
  }
  applyPlusVars();

  function readPinned() {
    try {
      const arr = JSON.parse(localStorage.getItem('numoraPinnedLessons') || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function writePinned(arr) {
    localStorage.setItem('numoraPinnedLessons', JSON.stringify(arr.slice(0, 6)));
    window.saveCurrentAccountProgress?.();
  }

  function ensureTopbarBlitz() {
    const actions = document.querySelector('.topbar .top-actions');
    if (!actions || actions.querySelector('[data-fpp-blitz]')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fpp-topbar-blitz';
    btn.dataset.fppBlitz = '';
    btn.textContent = '⚡ Blitz';
    btn.title = 'Play 30-second Mental Math Blitz!';
    actions.prepend(btn);
  }

  function enhanceHome() {
    const wrap = content.querySelector('.page-wrap');
    if (!wrap || !content.querySelector('.dashboard-grid') || wrap.querySelector('.fpp-home-row')) return;
    const today = localDateKey();
    const spunToday = localStorage.getItem('numoraLastSpinDate') === today;
    factAt = new Date().getDate() % MATH_FACTS.length;
    const fact = MATH_FACTS[factAt];
    const row = document.createElement('div');
    row.className = 'fpp-home-row';
    row.innerHTML = `
      <section class="card fpp-spin-card">
        <div>
          <span class="eyebrow">🎡 DAILY BONUS SPIN</span>
          <h3>${spunToday ? 'Come back tomorrow!' : 'Spin for bonus XP & hints'}</h3>
          <small>${spunToday ? 'You already claimed today’s spin reward.' : 'Win +25 to +100 XP or Hint Tokens!'}</small>
        </div>
        <button type="button" class="primary-btn" data-fpp-spin ${spunToday ? 'disabled' : ''}>${spunToday ? '✓ Spun' : 'Spin 🎡'}</button>
      </section>
      <section class="card fpp-fact-card">
        <div>
          <span class="eyebrow">🧠 MATH FACT OF THE DAY</span>
          <h3>Did you know?</h3>
          <small role="status">${fact}</small>
        </div>
        <button type="button" class="secondary-btn" data-fpp-fact>Another fact</button>
      </section>`;
    const anchor = wrap.querySelector('.fp30-daily-challenge') || wrap.querySelector('.dashboard-grid');
    anchor?.after(row);
  }

  function enhanceSkills() {
    const grid = content.querySelector('.skill-library-grid');
    if (!grid) return;

    if (!content.querySelector('.fpp-skill-bar')) {
      const bar = document.createElement('div');
      bar.className = 'fpp-skill-bar';
      bar.innerHTML = `<button type="button" class="secondary-btn" data-fpp-next-unfinished>⏭ Jump to next unfinished</button>
        <button type="button" class="secondary-btn" data-fpp-blitz>⚡ Play 30s Math Blitz</button>`;
      grid.before(bar);
    }

    const pinned = new Set(readPinned());
    grid.querySelectorAll('.skill-card').forEach(card => {
      if (card.querySelector('.fpp-pin-btn')) return;
      const key = decodeURIComponent(card.dataset.skillKey || '');
      if (!key) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `fpp-pin-btn ${pinned.has(key) ? 'pinned' : ''}`;
      btn.dataset.fppPin = key;
      btn.textContent = pinned.has(key) ? '📌 Pinned' : '📌 Pin';
      card.querySelector('.skill-top')?.appendChild(btn);
    });
  }

  function enhanceFinish() {
    const finish = content.querySelector('.lesson-finish-card');
    if (!finish || finish.querySelector('.fpp-medal-pill')) return;
    const att = Number(localStorage.getItem('numoraAccuracyAttempts') || 0);
    const cor = Number(localStorage.getItem('numoraAccuracyCorrect') || 0);
    const pct = att ? Math.round((cor / att) * 100) : 100;
    const medal = pct >= 90 ? '🥇 Gold Mastery' : pct >= 70 ? '🥈 Silver Mastery' : '🥉 Bronze Effort';
    const pill = document.createElement('div');
    pill.className = 'fpp-medal-pill';
    pill.textContent = `${medal} · ${pct}% overall accuracy`;
    finish.querySelector('h2')?.after(pill);
  }

  function runAll() {
    ensureTopbarBlitz();
    enhanceHome();
    enhanceSkills();
    enhanceFinish();
  }

  // Blitz Mini-Game
  let blitzTimer = 0;
  function openBlitzModal() {
    clearInterval(blitzTimer);
    document.querySelector('#fpp-blitz-modal')?.remove();
    let time = 30, score = 0, streak = 0, a = 0, b = 0;
    const best = Number(localStorage.getItem('numoraBlitzBest') || 0);

    const modal = document.createElement('div');
    modal.id = 'fpp-blitz-modal';
    modal.className = 'utility-modal';
    modal.innerHTML = `<section class="utility-panel fpp-blitz-panel" role="dialog" aria-modal="true" aria-labelledby="blitz-title">
      <button type="button" class="utility-close" data-fpp-close-blitz aria-label="Close">×</button>
      <span class="xp-eyebrow">30-SECOND CHALLENGE</span>
      <h2 id="blitz-title">⚡ Mental Math Blitz</h2>
      <div class="fpp-blitz-stats">
        <span>⏱ <b id="blitz-time">30</b>s</span>
        <span>✓ Score: <b id="blitz-score">0</b></span>
        <span>🔥 Streak: <b id="blitz-streak">0</b></span>
        <span>🏆 Best: <b id="blitz-best">${best}</b></span>
      </div>
      <div class="fpp-blitz-q" id="blitz-q">7 + 8 = ?</div>
      <div class="fpp-blitz-form">
        <input type="number" id="blitz-input" placeholder="Answer" aria-label="Blitz answer">
        <button type="button" class="primary-btn" id="blitz-submit">Go</button>
      </div>
    </section>`;
    document.body.appendChild(modal);

    const qEl = modal.querySelector('#blitz-q');
    const input = modal.querySelector('#blitz-input');
    const timeEl = modal.querySelector('#blitz-time');
    const scoreEl = modal.querySelector('#blitz-score');
    const streakEl = modal.querySelector('#blitz-streak');
    const bestEl = modal.querySelector('#blitz-best');

    function nextQ() {
      a = 2 + Math.floor(Math.random() * 12);
      b = 2 + Math.floor(Math.random() * 12);
      qEl.textContent = `${a} + ${b} = ?`;
      input.value = '';
      input.focus();
    }

    function submit() {
      if (time <= 0) return;
      if (Number(input.value) === a + b) {
        score++;
        streak++;
        scoreEl.textContent = String(score);
        streakEl.textContent = String(streak);
        if (typeof window.setXpBalance === 'function' && typeof window.getXpBalance === 'function') {
          window.setXpBalance(window.getXpBalance() + 5, 'Math Blitz');
        }
        nextQ();
      } else {
        streak = 0;
        streakEl.textContent = '0';
        input.value = '';
        input.focus();
      }
    }

    modal.querySelector('#blitz-submit').onclick = submit;
    input.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
    nextQ();

    blitzTimer = setInterval(() => {
      time--;
      timeEl.textContent = String(time);
      if (time <= 0) {
        clearInterval(blitzTimer);
        if (score > best) {
          localStorage.setItem('numoraBlitzBest', String(score));
          bestEl.textContent = String(score);
        }
        qEl.textContent = `Time’s up! Score: ${score}`;
        input.disabled = true;
        modal.querySelector('#blitz-submit').disabled = true;
        window.syncProfile?.();
        window.showToast?.(`⚡ Blitz finished! Score: ${score} (+${score * 5} XP)`);
      }
    }, 1000);
  }

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const factButton = target.closest('[data-fpp-fact]');
    if (factButton) {
      factAt = (factAt + 1) % MATH_FACTS.length;
      factButton.parentElement.querySelector('small').textContent = MATH_FACTS[factAt];
      return;
    }

    if (target.closest('[data-fpp-blitz]')) {
      openBlitzModal();
      return;
    }

    if (target.closest('[data-fpp-close-blitz]') || target.id === 'fpp-blitz-modal') {
      clearInterval(blitzTimer);
      document.querySelector('#fpp-blitz-modal')?.remove();
      return;
    }

    const spinBtn = target.closest('[data-fpp-spin]');
    if (spinBtn) {
      const today = localDateKey();
      if (localStorage.getItem('numoraLastSpinDate') === today) return;
      localStorage.setItem('numoraLastSpinDate', today);
      const prizes = [
        { label: '+25 XP', xp: 25 },
        { label: '+50 XP', xp: 50 },
        { label: '+100 XP', xp: 100 },
        { label: '+3 Hint Tokens', hints: 3 },
        { label: '+2 Double-XP Boosts', boosts: 2 }
      ];
      const win = prizes[Math.floor(Math.random() * prizes.length)];
      if (win.xp && typeof window.setXpBalance === 'function' && typeof window.getXpBalance === 'function') {
        window.setXpBalance(window.getXpBalance() + win.xp, 'Daily Bonus Spin');
      }
      if (win.hints) {
        localStorage.setItem('numoraHintTokens', String(Number(localStorage.getItem('numoraHintTokens') || 0) + win.hints));
      }
      if (win.boosts) {
        localStorage.setItem('numoraDoubleXpAnswers', String(Number(localStorage.getItem('numoraDoubleXpAnswers') || 0) + win.boosts));
      }
      window.saveCurrentAccountProgress?.();
      window.syncProfile?.();
      spinBtn.disabled = true;
      spinBtn.textContent = '✓ Spun';
      window.launchNumoraConfetti?.();
      window.showToast?.(`🎡 Daily Spin: You won ${win.label}!`);
      return;
    }

    if (target.closest('[data-fpp-next-unfinished]')) {
      const nextCard = content.querySelector('.skill-card:not(.skill-finished)');
      if (nextCard) {
        nextCard.click();
      } else {
        window.showToast?.('🏆 Every lesson in this grade is finished!');
      }
      return;
    }

    const pinBtn = target.closest('[data-fpp-pin]');
    if (pinBtn) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      const key = pinBtn.dataset.fppPin;
      let arr = readPinned();
      if (arr.includes(key)) {
        arr = arr.filter(k => k !== key);
        pinBtn.classList.remove('pinned');
        pinBtn.textContent = '📌 Pin';
      } else {
        arr.unshift(key);
        pinBtn.classList.add('pinned');
        pinBtn.textContent = '📌 Pinned';
      }
      writePinned(arr);
    }
  }, true);

  new MutationObserver(runAll).observe(content, { childList: true });
  window.addEventListener('numora:setting-changed', applyPlusVars);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runAll);
  } else {
    runAll();
  }
})();
