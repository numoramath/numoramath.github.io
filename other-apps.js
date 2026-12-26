// The Other apps page: more things to open besides the lessons. To add an app, add one entry to APPS.
(() => {
  const root = document.querySelector('#app-content'), title = document.querySelector('#page-title');
  if (!root || !title) return;
  const APPS = [
    { name: 'Blacktide Shooter', kind: '3D shooting game', text: 'Beat the bots, then fight the boss. Every one of the 20 maps has its own boss, and you can earn coins for skins, wraps and avatars.', note: 'Best for older kids, on a computer with a mouse.', url: 'https://numoramath.github.io/blacktide-shooter/', image: 'other-apps-blacktide.jpg', go: 'Play', away: true },
    { name: 'Numora AI', kind: 'Homework helper', text: 'Ask a question and get help one step at a time.', icon: '✦', url: 'ai.html', go: 'Open' },
    { name: 'Thinking Room', kind: 'See how the AI thinks', text: 'Watch the steps Numora AI takes to work out an answer.', icon: '🧠', url: 'thinking.html', go: 'Open' },
    { name: 'Code AI', kind: 'Coding helper', text: 'Get help with writing code and fixing it.', icon: '💻', url: 'code-ai.html', go: 'Open' }
  ];
  const card = app => `<article class="card oa-card${app.image ? ' oa-big' : ''}">
      ${app.image ? `<img src="${app.image}" alt="A soldier in yellow armor in the snowy lobby of ${app.name}" width="720" height="405" />` : `<span class="oa-icon" aria-hidden="true">${app.icon}</span>`}
      <div class="oa-text"><small>${app.kind}</small><h2>${app.name}</h2><p>${app.text}</p>${app.note ? `<p class="oa-note">${app.note}</p>` : ''}
      <a class="primary-btn" href="${app.url}"${app.away ? ' target="_blank" rel="noopener"' : ''} aria-label="${app.go} ${app.name}${app.away ? ' in a new tab' : ''}">${app.go}${app.away ? ' ↗' : ''}</a></div>
    </article>`;
  function render() {
    title.textContent = 'Other apps';
    root.innerHTML = `<div class="page-wrap oa-page"><div class="hero-row"><div><span class="eyebrow">MORE TO TRY</span><h1>Other apps</h1><p>Take a break with a game, or open another helper.</p></div></div><div class="oa-grid">${APPS.map(card).join('')}</div></div>`;
    document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.view === 'other-apps'));
    scrollTo({ top: 0 });
  }
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element) || !event.target.closest('[data-view="other-apps"]')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    render();
  }, true);
})();
