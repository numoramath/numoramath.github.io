// The bar at the bottom and the slide-out menu on phones. The look is in phone.css.
(() => {
  const shell = document.querySelector('.app-shell'), sidebar = document.querySelector('.sidebar'), content = document.querySelector('#app-content');
  if (!shell || !sidebar || !content) return;
  const small = window.matchMedia('(max-width: 850px)');
  const subjectNav = () => sidebar.querySelector('.nsub-nav:not(.hidden)');
  // Each button opens the same page as the menu: [name, icon, page in Math, page in the other subjects].
  const TABS = { home: ['Home', '⌂', 'home', 'home'], lessons: ['Lessons', '◈', 'skills', 'library'], games: ['Games', '🎮', 'game-room', 'match'] };

  const bar = document.createElement('nav');
  bar.className = 'phone-bar';
  bar.setAttribute('aria-label', 'Quick menu');
  bar.innerHTML = `${Object.entries(TABS).map(([id, [name, icon]]) => `<button type="button" data-phone="${id}"><span aria-hidden="true">${icon}</span>${name}</button>`).join('')}<a href="ai.html"><span aria-hidden="true">✦</span>AI</a><button type="button" data-phone="menu" aria-expanded="false"><span aria-hidden="true">☰</span>Menu</button>`;
  document.body.appendChild(bar);
  const menuButton = bar.querySelector('[data-phone="menu"]');

  const shade = document.createElement('button');
  shade.type = 'button';
  shade.className = 'phone-shade';
  shade.tabIndex = -1;
  shade.setAttribute('aria-label', 'Close menu');
  shell.appendChild(shade);
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'phone-close';
  close.textContent = '×';
  close.setAttribute('aria-label', 'Close menu');
  sidebar.prepend(close);

  const isOpen = () => document.body.classList.contains('phone-menu');
  function setMenu(open) {
    if (open === isOpen()) return;
    document.body.classList.toggle('phone-menu', open);
    menuButton.setAttribute('aria-expanded', String(open));
    // The menu can only take focus once it is showing.
    setTimeout(() => (isOpen() ? close : menuButton).focus({ preventScroll: true }), 60);
  }
  function navButton(tab) {
    const [, , math, subject] = TABS[tab], nav = subjectNav();
    return nav ? nav.querySelector(`[data-nsub-do="view:${subject}"]`) : sidebar.querySelector(`.nav-item[data-view="${math}"]`);
  }
  function sync() {
    Object.keys(TABS).forEach(tab => {
      const button = bar.querySelector(`[data-phone="${tab}"]`), on = Boolean(navButton(tab)?.classList.contains('active'));
      button.classList.toggle('on', on);
      if (on) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current');
    });
  }
  bar.addEventListener('click', event => {
    const tab = event.target.closest('[data-phone]')?.dataset.phone;
    if (!tab) return;
    if (tab === 'menu') { setMenu(!isOpen()); return; }
    navButton(tab)?.click();
    window.scrollTo(0, 0);
  });
  shade.addEventListener('click', () => setMenu(false));
  close.addEventListener('click', () => setMenu(false));
  sidebar.addEventListener('click', event => {
    if (!isOpen() || !event.target.closest('.nav-item, .sidebar-shortcuts :is(a, button:not(.nav-label))')) return;
    setMenu(false);
    window.scrollTo(0, 0);
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
  small.addEventListener('change', () => { if (!small.matches) setMenu(false); });

  const TYPING = 'input:not([type=checkbox], [type=radio], [type=range], [type=button], [type=color]), textarea';
  const touch = window.matchMedia('(pointer: coarse)');
  document.addEventListener('focusin', event => document.body.classList.toggle('phone-typing', touch.matches && event.target.matches?.(TYPING)));
  document.addEventListener('focusout', () => document.body.classList.remove('phone-typing'));

  let waiting = false;
  new MutationObserver(() => {
    if (waiting) return;
    waiting = true;
    setTimeout(() => { waiting = false; sync(); }, 30);
  }).observe(sidebar, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  sync();
})();
