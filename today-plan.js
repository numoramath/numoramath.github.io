/* Today's plan: a few things to do today, picked from Math and every other subject. */
(() => {
  const root = document.querySelector('#app-content'), title = document.querySelector('#page-title'), api = window.numoraSubjects;
  if (!root || !title || !api) return;
  const KEY = 'numoraSubject_plan', BONUS = 25;
  const esc = value => escapeHtmlText(value);
  const read = key => { try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch { return {}; } };
  const finished = (grade, lesson) => (badgeProgress.finishedLessons || []).includes(`${grade}|${lesson}`);
  const save = plan => localStorage.setItem(KEY, JSON.stringify(plan));

  function mathItem() {
    const grade = selectedGrade, lesson = (gradeSkillNames[grade] || []).find(name => !finished(grade, name));
    return lesson ? { kind: 'math', grade, lesson, from: savedLessonQuestionCount(grade, lesson) } : null;
  }
  // The plan stays the same all day. Today's choices: a math lesson, a lesson and a daily question
  // from the subjects practiced least, and then missed words or the weekly mix.
  // Plans finished before the count was saved only show as "won".
  const finishedPlans = plan => (Number.isFinite(plan.n) ? plan.n : plan.won ? 1 : 0);
  function todayPlan() {
    const today = api.today(), old = read(KEY);
    if (old.d === today && Array.isArray(old.items)) {
      const at = old.items.findIndex(i => i.kind === 'math');
      if (at >= 0 && old.items[at].grade !== selectedGrade) { const item = mathItem(); old.items.splice(at, 1, ...(item ? [item] : [])); save(old); }
      return old;
    }
    const list = api.ids.map(id => ({ id, ...api.info(id) })), started = s => (s.next && Number(s.state.p[s.next.id]) ? 1 : 0);
    const least = [...list].sort((a, b) => started(b) - started(a) || a.state.a - b.state.a);
    const items = [mathItem()], learn = least.find(s => s.next);
    if (learn) items.push({ kind: 'lesson', id: learn.id, lesson: learn.next.id, title: learn.next.title, from: Number(learn.state.p[learn.next.id]) || 0 });
    const ask = least.find(s => s !== learn && !s.daily);
    if (ask) items.push({ kind: 'daily', id: ask.id });
    const missed = [...list].sort((a, b) => b.missed.length - a.missed.length)[0];
    if (missed.missed.length) items.push({ kind: 'missed', id: missed.id, words: missed.missed.slice(0, 15) });
    else if (read('numoraSubject_weekly').w !== monday()) items.push({ kind: 'weekly' });
    const plan = { d: today, items: items.filter(Boolean), won: false, n: finishedPlans(old) };
    save(plan);
    return plan;
  }
  const monday = () => { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  function view(item) {
    if (item.kind === 'math') {
      const goal = Math.min(10, item.from + 5), now = finished(item.grade, item.lesson) ? 10 : savedLessonQuestionCount(item.grade, item.lesson);
      return { icon: '∑', text: `Math: get to question ${goal} in “${item.lesson}”`, done: now >= goal, go: () => { showMathHome(); practiceView(item.lesson); } };
    }
    if (item.kind === 'weekly') return { icon: '🏁', text: 'Play the Weekly mix with every subject', done: read('numoraSubject_weekly').w === monday(), go: () => api.open(api.ids[0], 'view:weekly') };
    const s = api.info(item.id);
    if (item.kind === 'lesson') {
      const goal = Math.min(10, item.from + 5), done = s.state.done.includes(item.lesson) || (Number(s.state.p[item.lesson]) || 0) >= goal;
      return { icon: s.icon, text: `${s.name}: get ${goal - item.from} right in “${item.title}”`, done, go: () => api.open(item.id, `lesson:${item.lesson}`) };
    }
    if (item.kind === 'daily') return { icon: s.icon, text: `${s.name}: answer the question of the day`, done: s.daily, go: () => { api.open(item.id, 'view:home'); root.querySelector('.nsub-daily:not(.nsub-word-day)')?.scrollIntoView({ block: 'center' }); } };
    const need = Math.min(3, item.words.length), fixed = item.words.filter(w => !s.missed.includes(w)).length;
    return { icon: '🎯', text: `${s.name}: get ${need} missed word${need === 1 ? '' : 's'} right`, done: fixed >= need, go: () => api.open(item.id, 'view:missed') };
  }
  const showMathHome = () => document.querySelector('.sidebar .nav-item[data-view="home"]')?.click();

  function check() {
    const plan = todayPlan(), rows = plan.items.map(view), left = rows.filter(r => !r.done).length;
    return { plan, rows, left };
  }
  function render() {
    const { plan, rows, left } = check(), count = rows.length;
    title.textContent = 'Today’s plan';
    root.innerHTML = `<div class="page-wrap"><div class="hero-row"><div><span class="eyebrow">A LITTLE OF EVERYTHING</span><h1>Today’s plan</h1><p>Picked from Math and all your other subjects. A new plan comes every day.${finishedPlans(plan) ? ` Plans finished: ${finishedPlans(plan)}.` : ''}</p></div></div>
      <section class="card tp-list"><h2>${count - left} of ${count} done</h2><ul>${rows.map((r, i) => `<li class="${r.done ? 'done' : ''}"><span aria-hidden="true">${r.done ? '✅' : r.icon}</span><strong>${esc(r.text)}</strong>${r.done ? '<small>Done</small>' : `<button type="button" class="secondary-btn" data-plan="${i}" aria-label="Start: ${esc(r.text)}">Go →</button>`}</li>`).join('')}</ul>
      <button type="button" class="${left || plan.won ? 'secondary-btn' : 'primary-btn'}" data-plan="prize" ${left || plan.won ? 'disabled' : ''}>${plan.won ? '🎉 Plan finished! See you tomorrow' : left ? `🔒 ${left} more to finish` : `🎁 Get +${BONUS} XP`}</button></section></div>`;
  }
  function homeCard() {
    const learn = root.querySelector('.continue-card');
    if (!learn || root.querySelector('.tp-home')) return;
    const { rows, left } = check(), card = document.createElement('section');
    card.className = 'card mw-home tp-home';
    card.innerHTML = `<span class="mw-flag" aria-hidden="true">📋</span><div><h2>Today’s plan</h2><p>${left ? `${rows.length - left} of ${rows.length} done, from all your subjects.` : 'All done for today. Nice work!'}</p></div><button type="button" class="${left ? 'primary-btn' : 'secondary-btn'}" data-view="today-plan">${left ? 'See my plan →' : 'See it again'}</button>`;
    learn.parentElement.after(card);
  }
  new MutationObserver(homeCard).observe(root, { childList: true, subtree: true });
  homeCard();
  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null, nav = target?.closest('[data-view="today-plan"]'), button = target?.closest('[data-plan]');
    if (!nav && !button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (nav) { render(); window.scrollTo(0, 0); document.querySelectorAll('.nav-item').forEach(x => x.classList.toggle('active', x.dataset.view === 'today-plan')); return; }
    const { plan, rows, left } = check();
    if (button.dataset.plan !== 'prize') { rows[Number(button.dataset.plan)]?.go(); return; }
    if (left || plan.won) return;
    plan.n = finishedPlans(plan) + 1;
    plan.won = true;
    save(plan);
    setXpBalance(getXpBalance() + BONUS, 'Today’s plan');
    saveCurrentAccountProgress();
    if (localStorage.getItem('numoraReduceMotion') !== 'true' && localStorage.getItem('numoraLessonCelebrations') !== 'false') window.launchNumoraConfetti?.();
    showToast(`Plan finished! +${BONUS} XP`);
    awardEarnedBadges();
    render();
  }, true);
})();
