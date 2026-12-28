(function () {
  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const grades = ['Pre-K', 'Kindergarten', ...Array.from({ length: 12 }, (_, index) => `Grade ${index + 1}`), 'College'];

  function accountJoinedToday() {
    const email = localStorage.getItem('numoraActiveEmail')?.trim().toLowerCase();
    if (!email) return false;
    try {
      const accounts = JSON.parse(localStorage.getItem('numoraAccounts') || '{}');
      const accountKey = Object.keys(accounts).find(key => key.toLowerCase() === email);
      const account = accountKey ? accounts[accountKey] : null;
      return String(account?.joinedAt || '').slice(0, 10) === todayKey;
    } catch {
      return false;
    }
  }

  function cleanDashboard() {
    document.querySelectorAll('.dots').forEach(node => node.remove());
    // Activity is rendered from the learner's saved lesson state. Do not
    // replace it based on the account creation date.
  }

  // The extra top buttons live in one menu, sorted into groups. "More" opens it.
  const topActions = document.querySelector('.topbar .top-actions');
  if (topActions) {
    const say = (en, es) => (localStorage.getItem('numoraLanguage') === 'es' ? es : en);
    // [id, title, the buttons in order: [selector, words to add next to a button that is only a sign]]
    const GROUPS = [
      ['progress', () => say('Play and progress', 'Juego y progreso'), [
        ['.fpp-topbar-blitz'], ['.fp-xp-pill'], ['.fp30-lv-pill'], ['.fp-session-pill', () => say('this visit', 'esta visita')]]],
      ['look', () => say('How it looks', 'Apariencia'), [
        ['.numora-theme-wrap'], ['.numora-season-wrap'], ['[data-fp="toggle-theme"]', () => say('Light or dark', 'Claro u oscuro')], ['[data-fp="fullscreen"]', () => say('Full screen', 'Pantalla completa')]]],
      ['find', () => say('Find and help', 'Buscar y ayuda'), [
        ['[data-fp="quick-jump"]', () => say('Search', 'Buscar')], ['[data-fp="shortcuts"]', () => say('Keyboard keys', 'Teclas')]]],
      ['account', () => say('Account', 'Cuenta'), []],
    ];
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'topbar-more';
    more.setAttribute('aria-expanded', 'false');
    more.setAttribute('aria-controls', 'top-menu');
    const menu = document.createElement('div');
    menu.id = 'top-menu';
    menu.className = 'top-menu';
    menu.hidden = true;
    menu.innerHTML = GROUPS.map(([id]) => `<section data-group="${id}" aria-labelledby="top-menu-${id}"><h2 id="top-menu-${id}"></h2><div></div></section>`).join('');
    const box = id => menu.querySelector(`[data-group="${id}"] > div`);

    // Other files add their buttons to the top bar at different times, so sort again when one comes in.
    function sort() {
      GROUPS.forEach(([id, , items]) => items.forEach(([selector, words], place) => {
        const item = topActions.querySelector(selector);
        if (!item) return;
        if (words && !item.querySelector('.top-menu-word')) item.insertAdjacentHTML('beforeend', '<span class="top-menu-word"></span>');
        item.style.order = place;
        if (item.parentElement !== box(id)) box(id).appendChild(item);
      }));
      const tools = topActions.querySelector('.fp-topbar-tools');
      if (tools && !tools.children.length) tools.remove();
    }
    function name() {
      const words = say('More ⌄', 'Más ⌄');
      if (more.textContent !== words) more.textContent = words;
      const theme = menu.querySelector('.numora-theme-btn');
      if (theme) theme.textContent = say('🎨 Theme ⌄', '🎨 Tema ⌄');
      GROUPS.forEach(([id, title, items]) => {
        menu.querySelector(`#top-menu-${id}`).textContent = title();
        items.forEach(([selector, label]) => { const spot = label && menu.querySelector(`${selector} .top-menu-word`); if (spot) spot.textContent = label(); });
      });
    }
    function show(open) {
      if (open) name();
      menu.hidden = !open;
      more.setAttribute('aria-expanded', String(open));
    }

    // On phones there is no room for Log out in the bar, so it goes in the menu too.
    const logout = topActions.querySelector('.logout-btn');
    const phone = window.matchMedia('(max-width: 850px)');
    const placeLogout = () => { if (!logout) return; if (phone.matches) box('account').appendChild(logout); else more.before(logout); };

    name();
    topActions.append(more, menu);
    sort();
    placeLogout();
    phone.addEventListener('change', placeLogout);
    new MutationObserver(sort).observe(topActions, { childList: true });

    more.addEventListener('click', () => show(menu.hidden));
    document.addEventListener('click', event => {
      const target = event.target instanceof Element ? event.target : null;
      if (menu.hidden || !target || target.closest('.topbar-more, .numora-theme-menu, .numora-season-menu') || !target.isConnected) return;
      // These open something else, so the menu gets out of the way.
      if (!menu.contains(target) || target.closest('.fpp-topbar-blitz, .fp-xp-pill, [data-fp="quick-jump"], [data-fp="shortcuts"], [data-fp="fullscreen"], .logout-btn')) show(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || menu.hidden) return;
      show(false);
      more.focus();
    });
  }
  const dashboardObserver =new MutationObserver(cleanDashboard);
  dashboardObserver.observe(document.body, { childList: true, subtree: true });
  cleanDashboard();

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const logoutButton = target.closest('.logout-btn');
    // Clerk sign-ins must really be ended by Clerk (clerk-auth.js), or a refresh logs the person back in.
    if (logoutButton && window.numoraClerk) return;
    if (logoutButton) {
      event.preventDefault();
      event.stopImmediatePropagation();
      saveCurrentAccountProgress();
      numoraForgetIdentity();
      numoraProgressKeys().forEach(key => localStorage.removeItem(key));
      userName = 'Guest';
      selectedGrade = 'Pre-K';
      freshStart = true;
      completed = 0;
      streak = 0;
      accuracyAttempts = 0;
      accuracyCorrect = 0;
      todayCompleted = 0;
      monthCompleted = 0;
      lessonQuestionCount = 0;
      activeLesson = '';
      activeLessonIndex = 0;
      badgeProgress = { earned: [], practiceDays: [], practicedLessons: [], finishedLessons: [] };
      window.currentActiveLesson = '';
      window.currentLessonQuestionCount = 0;
      document.querySelector('#app-content').innerHTML = '<div class="page-wrap"><section class="card empty-state"><h2>You’re logged out</h2><p>Log in or create an account to continue learning.</p></section></div>';
      document.querySelector('#page-title').textContent = 'Welcome';
      document.querySelector('.logout-btn')?.classList.add('hidden');
      document.querySelector('.login-btn')?.classList.remove('hidden');
      document.querySelector('.signup-btn')?.classList.remove('hidden');
      document.querySelector('#email-input').value = '';
      document.querySelector('#password-input').value = '';
      document.querySelector('#name-input').value = '';
      document.querySelector('#auth-modal').classList.add('hidden');
      syncProfile();
      openAuth('login');
      showToast('You have been logged out');
      return;
    }

    const videoButton = target.closest('.lesson-video .video-play');
    if (videoButton) {
      event.preventDefault();
      event.stopImmediatePropagation();
      const video = videoButton.closest('.lesson-video');
      const isPlaying = !video.classList.contains('playing');
      video.classList.toggle('playing', isPlaying);
      videoButton.textContent = isPlaying ? '❚❚' : '▶';
      videoButton.setAttribute('aria-label', isPlaying ? 'Pause lesson example' : 'Play lesson example');
      videoButton.setAttribute('aria-pressed', String(isPlaying));
      if (typeof showToast === 'function') showToast(isPlaying ? 'Example playing' : 'Example paused');
      return;
    }

    const gradeButton = target.closest('.secondary-btn');
    const isGradeButton = gradeButton && /^(?:Grade \d+|Pre-K|Kindergarten|College|Grado \d+|Preescolar|Jardín de infancia|Universidad) ⌄$/.test(gradeButton.textContent.trim());
    const existingMenu = document.querySelector('.grade-menu');

    if (!isGradeButton) {
      if (existingMenu && !target.closest('.grade-menu')) existingMenu.remove();
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();
    if (existingMenu) {
      existingMenu.remove();
      return;
    }

    const menu = document.createElement('div');
    menu.className = 'grade-menu';
    menu.setAttribute('role', 'menu');
    grades.forEach(grade => {
      const option = document.createElement('button');
      option.type = 'button';
      option.setAttribute('role', 'menuitem');
      option.textContent = grade;
      option.addEventListener('click', () => {
        selectedGrade = grade;
        localStorage.setItem('numoraGrade', grade);
        saveCurrentAccountProgress();
        syncProfile();
        menu.remove();
        skillsView();
        showToast('Now viewing ' + grade + ' Explorer');
      });
      menu.appendChild(option);
    });

    document.body.appendChild(menu);
    const rect = gradeButton.getBoundingClientRect();
    menu.style.position = 'fixed';
    menu.style.top = `${rect.bottom + 6}px`;
    menu.style.left = `${Math.max(8, rect.right - 145)}px`;
  }, true);
})();
