/* Your year in Numora: what this learner did this year, a picture to keep, and a goal for the year.
   It opens from Progress all year, and from My learning between December 15 and January 15.
   Everything comes from the days and lessons already saved with the account. The goal is in numoraMySpace. */
(() => {
  const content = document.querySelector('#app-content'), pageTitle = document.querySelector('#page-title');
  if (!content || !pageTitle) return;
  const say = (en, es) => (localStorage.getItem('numoraLanguage') === 'es' ? es : en);
  const lang = () => say('en', 'es');
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const space = () => { try { const v = JSON.parse(localStorage.getItem('numoraMySpace') || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch { return {}; } };
  const keep = change => { localStorage.setItem('numoraMySpace', JSON.stringify({ ...space(), ...change })); window.saveCurrentAccountProgress?.(); };
  const many = (n, one, more) => `${Number(n).toLocaleString('en-US')} ${n === 1 ? one : more}`;
  const GOALS = [10, 25, 50, 100], prize = n => Math.min(500, n * 10);

  // In January the year that just ended is shown, and in December the goal is already for next year.
  const now = () => new Date();
  const recapYear = () => now().getFullYear() - (now().getMonth() === 0 ? 1 : 0);
  const goalYear = () => now().getFullYear() + (now().getMonth() === 11 ? 1 : 0);
  const season = () => { const m = now().getMonth(), d = now().getDate(); return (m === 11 && d >= 15) || (m === 0 && d <= 15); };

  const lessonDays = () => Object.entries(badgeProgress.finishedAt || {}).map(([key, at]) => ({ key, at: new Date(at) })).filter(x => !Number.isNaN(+x.at));
  const lessonsIn = year => lessonDays().filter(x => x.at.getFullYear() === year);
  function facts(year) {
    const days = [...new Set(badgeProgress.practiceDays || [])].filter(d => String(d).startsWith(`${year}-`)).sort();
    let run = 0, streakBest = 0, before = 0;
    days.forEach(d => { const at = Date.parse(`${d}T00:00:00Z`); run = at - before === 864e5 ? run + 1 : 1; streakBest = Math.max(streakBest, run); before = at; });
    const months = Array.from({ length: 12 }, (_, i) => days.filter(d => Number(d.slice(5, 7)) === i + 1).length);
    const lessons = lessonsIn(year), last = lessons.sort((a, b) => b.at - a.at)[0];
    return { year, days: days.length, streakBest, months, top: Math.max(...months), lessons: lessons.length, last: last?.key.split('|').slice(1).join('|') || '', badges: (badgeProgress.earned || []).length };
  }
  const month = (i, size) => new Intl.DateTimeFormat(lang(), { month: size }).format(new Date(2024, i, 15));

  /* ---------- the goal ---------- */
  function goalInfo() {
    const goal = space().yearGoal;
    if (!goal || !(goal.n > 0) || goal.y !== goalYear()) return null;
    const done = lessonsIn(goal.y).length;
    return { ...goal, done, reached: done >= goal.n, started: goal.y <= now().getFullYear() };
  }
  function goalHtml() {
    const goal = goalInfo(), year = goalYear();
    const title = `<h2>🎯 ${say(`My ${year} goal`, `Mi meta de ${year}`)}</h2>`;
    if (!goal) return `${title}<p>${say('How many lessons will you finish? You get XP when you reach it.', '¿Cuántas lecciones vas a terminar? Recibes XP cuando llegues.')}</p><div class="yr-row">${GOALS.map(n => `<button type="button" class="secondary-btn" data-year="goal" data-n="${n}">${say(`${n} lessons`, `${n} lecciones`)} · ${prize(n)} XP</button>`).join('')}</div>`;
    const part = Math.min(100, Math.round((goal.done / goal.n) * 100));
    return `${title}<p>${goal.won ? say('You reached your goal! 🎉', '¡Llegaste a tu meta! 🎉') : goal.started ? say(`${goal.done} of ${goal.n} lessons finished.`, `${goal.done} de ${goal.n} lecciones terminadas.`) : say(`Finish ${goal.n} lessons in ${goal.y}. It starts on January 1.`, `Termina ${goal.n} lecciones en ${goal.y}. Empieza el 1 de enero.`)}</p>
      <div class="ms-bar" role="progressbar" aria-label="${say('Goal', 'Meta')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${part}"><i style="width:${part}%"></i></div>
      <div class="yr-row">${goal.reached && !goal.won ? `<button type="button" class="primary-btn" data-year="prize">🎁 ${say(`Get ${prize(goal.n)} XP`, `Recibir ${prize(goal.n)} XP`)}</button>` : ''}${goal.won ? '' : `<button type="button" class="secondary-btn" data-year="change">${say('Change my goal', 'Cambiar mi meta')}</button>`}</div>`;
  }

  /* ---------- the page ---------- */
  function render() {
    const f = facts(recapYear()), name = numoraShownName(userName);
    const box = (icon, n, words) => `<div class="yr-fact"><span aria-hidden="true">${icon}</span><strong>${Number(n).toLocaleString('en-US')}</strong><small>${words}</small></div>`;
    pageTitle.textContent = say('Your year', 'Tu año');
    content.innerHTML = `<div class="page-wrap yr" data-keep-words><div class="hero-row"><div><span class="eyebrow">${say('YOUR YEAR IN NUMORA', 'TU AÑO EN NUMORA')}</span><h1>${say('', '¡')}${f.year}, ${esc(name)}!</h1><p>${f.days ? say(`You practiced on ${many(f.days, 'day', 'days')} this year.`, `Practicaste ${many(f.days, 'día', 'días')} este año.`) : say('Do one lesson and your year starts to fill up.', 'Haz una lección y tu año se empezará a llenar.')}</p></div></div>
      <section class="card yr-facts">${box('📅', f.days, say(f.days === 1 ? 'day practiced' : 'days practiced', f.days === 1 ? 'día de práctica' : 'días de práctica'))}${box('📚', f.lessons, say(f.lessons === 1 ? 'lesson finished' : 'lessons finished', f.lessons === 1 ? 'lección terminada' : 'lecciones terminadas'))}${box('🔥', f.streakBest, say('days in a row, your best', 'días seguidos, tu mejor racha'))}${box('🏅', f.badges, say('badges so far', 'insignias hasta hoy'))}</section>
      <section class="card"><h2>${say('Days you practiced each month', 'Días que practicaste cada mes')}</h2>
        <div class="yr-months" role="img" aria-label="${f.months.map((n, i) => `${month(i, 'long')}: ${n}`).join(', ')}">${f.months.map((n, i) => `<span title="${month(i, 'long')}: ${n}"><b>${n || ''}</b><i style="height:${f.top ? Math.round((n / f.top) * 90) : 0}px"></i><small>${month(i, 'narrow').toUpperCase()}</small></span>`).join('')}</div>
        ${f.top ? `<p>${say(`Your busiest month was <b>${month(f.months.indexOf(f.top), 'long')}</b>.`, `Tu mes con más práctica fue <b>${month(f.months.indexOf(f.top), 'long')}</b>.`)}${f.last ? ` ${say('Your newest finished lesson is', 'Tu última lección terminada es')} <b>${esc(say(f.last, window.numoraTranslate?.(f.last) || f.last))}</b>.` : ''}</p>` : ''}</section>
      <section class="card" data-year-goal>${goalHtml()}</section>
      <div class="yr-row"><button type="button" class="primary-btn" data-year="picture">⬇ ${say('Save as a picture', 'Guardar como imagen')}</button><button type="button" class="secondary-btn" data-view="reports">${say('Back to Progress', 'Volver a Progreso')}</button></div></div>`;
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    window.scrollTo(0, 0);
  }

  function picture() {
    const f = facts(recapYear()), canvas = document.createElement('canvas'), x = canvas.getContext('2d');
    canvas.width = 900; canvas.height = 900;
    const line = (words, px, py, font, fill, room = 780) => { x.font = font; x.fillStyle = fill; x.fillText(words, px, py, room); };
    x.fillStyle = '#5a4bd6'; x.fillRect(0, 0, 900, 900);
    x.fillStyle = '#fff'; x.fillRect(30, 30, 840, 840);
    line(say('MY YEAR IN NUMORA', 'MI AÑO EN NUMORA'), 60, 95, '700 24px sans-serif', '#5a4bd6');
    line(`${f.year} · ${numoraShownName(userName)}`, 60, 165, '700 54px sans-serif', '#192433');
    [[f.days, say('days practiced', 'días de práctica')], [f.lessons, say('lessons finished', 'lecciones terminadas')], [f.streakBest, say('days in a row', 'días seguidos')], [f.badges, say('badges', 'insignias')]].forEach(([n, words], i) => {
      const px = 60 + (i % 2) * 400, py = 280 + Math.floor(i / 2) * 150;
      line(n.toLocaleString('en-US'), px, py, '700 72px sans-serif', '#192433', 360);
      line(words, px, py + 38, '26px sans-serif', '#566274', 360);
    });
    f.months.forEach((n, i) => {
      const h = f.top ? (n / f.top) * 200 : 0, px = 66 + i * 65;
      x.fillStyle = '#5a4bd6'; x.fillRect(px, 780 - h, 40, h || 3);
      x.textAlign = 'center';
      if (n) line(String(n), px + 20, 770 - h, '700 20px sans-serif', '#192433');
      line(month(i, 'narrow').toUpperCase(), px + 20, 812, '20px sans-serif', '#566274');
      x.textAlign = 'left';
    });
    line('✦ numora', 60, 850, '700 22px sans-serif', '#5a4bd6');
    canvas.toBlob(blob => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = `numora-${f.year}.png`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      window.showToast?.(say('Picture saved.', 'Imagen guardada.'));
    }, 'image/png');
  }

  /* ---------- the ways in ---------- */
  function addCards() {
    const home = content.querySelector('.continue-card'), reports = pageTitle.dataset.numoraPage === 'reports' || content.querySelector('.fp500-analytics-toggle');
    if (content.querySelector('.yr-link') || content.querySelector('.yr')) return;
    const goal = goalInfo(), ready = goal?.reached && !goal.won;
    if (!(home && (season() || ready)) && !reports) return;
    const card = document.createElement('section');
    card.className = 'card mw-home yr-link';
    card.setAttribute('data-keep-words', '');
    card.innerHTML = `<span class="mw-flag" aria-hidden="true">${ready ? '🎯' : '🎆'}</span><div><h2>${ready ? say('You reached your goal!', '¡Llegaste a tu meta!') : say(`Your ${recapYear()} in Numora`, `Tu ${recapYear()} en Numora`)}</h2><p>${ready ? say('Your XP is waiting.', 'Tu XP te espera.') : goal ? say('See your year and your goal.', 'Mira tu año y tu meta.') : say('See your year and pick a goal.', 'Mira tu año y elige una meta.')}</p></div><button type="button" class="primary-btn" data-year="open">${say('See it →', 'Verlo →')}</button>`;
    if (home) (content.querySelector('.tp-home') || home.parentElement).after(card);
    else (content.querySelector('.page-wrap') || content).append(card);
  }

  const redrawGoal = () => { const box = content.querySelector('[data-year-goal]'); if (box) box.innerHTML = goalHtml(); };
  document.addEventListener('click', event => {
    const button = event.target instanceof Element && event.target.closest('button[data-year]');
    if (!button) return;
    const act = button.dataset.year;
    if (act === 'open') render();
    if (act === 'picture') picture();
    if (act === 'goal') { keep({ yearGoal: { y: goalYear(), n: Number(button.dataset.n), won: false } }); redrawGoal(); window.showToast?.(say('Goal saved. You can do it!', 'Meta guardada. ¡Tú puedes!')); }
    if (act === 'change') { keep({ yearGoal: null }); redrawGoal(); }
    if (act === 'prize') {
      const goal = goalInfo();
      if (!goal?.reached || goal.won) return;
      keep({ yearGoal: { y: goal.y, n: goal.n, won: true } });
      window.setXpBalance(window.getXpBalance() + prize(goal.n), 'Year goal');
      window.syncProfile?.();
      window.launchNumoraConfetti?.();
      redrawGoal();
      window.showToast?.(`🎉 +${prize(goal.n)} XP`);
    }
  });
  let waiting = 0;
  new MutationObserver(() => { waiting = waiting || setTimeout(() => { waiting = 0; addCards(); }, 60); }).observe(content, { childList: true, subtree: true });
  addCards();
})();
