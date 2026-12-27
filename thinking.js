(() => {
  const room = window.numoraThinking;
  const $ = id => document.getElementById(id);
  const escape = text => String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const format = text => escape(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const seconds = ms => `${(Math.max(0, ms) / 1000).toFixed(1)}s`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let items = [];
  let selected = decodeURIComponent(location.hash.slice(1));
  let shown = { id: '', steps: 0, answer: false };

  if (localStorage.getItem('numoraAIDark') === 'true' || localStorage.getItem('numoraTheme') === 'dark') document.body.classList.add('dark');

  function when(ms) {
    const date = new Date(ms), today = new Date().toDateString() === date.toDateString();
    return date.toLocaleString(undefined, today ? { hour: 'numeric', minute: '2-digit' } : { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  }

  function renderList() {
    const term = $('search').value.trim().toLowerCase();
    const found = items.filter(item => !term || `${item.question} ${item.topic}`.toLowerCase().includes(term)).reverse();
    $('count').textContent = items.length;
    $('clearBtn').hidden = !items.length;
    $('list').innerHTML = found.map(item => {
      const status = room.statusOf(item);
      const note = status === 'thinking' ? '<span class="live">Thinking now</span>' : status === 'stopped' ? 'Stopped before it finished' : `Thought for ${seconds(item.took)}`;
      return `<button type="button" data-id="${escape(item.id)}" aria-current="${item.id === selected}"><b>${escape(item.question)}</b><small>${escape(item.topic)} · ${note} · ${when(item.startedAt)}</small></button>`;
    }).join('') || `<p>${term ? 'No questions match that.' : 'No questions yet.'}</p>`;
  }

  // Steps that are already on screen stay still; new ones arrive one after another.
  function renderCurrent(replay) {
    const item = items.find(other => other.id === selected);
    if (!item) {
      shown = { id: '', steps: 0, answer: false };
      $('current').innerHTML = '<div class="empty"><strong>Nothing to think about yet</strong>Ask Numora AI a question and keep this page open in another tab. You’ll see it think here, and the answer will show up in the chat. <a href="ai.html" target="_blank">Ask a question</a></div>';
      return;
    }
    const status = room.statusOf(item);
    const before = replay || shown.id !== item.id ? { steps: 0, answer: false } : shown;
    const gap = reduced ? 0 : 0.45;
    const facts = [item.topic, item.model && `${item.model} model`, item.helper && `Helped by ${item.helper}`, status === 'done' ? `Thought for ${seconds(item.took)}` : status === 'stopped' ? 'Stopped before it finished' : 'Thinking now'].filter(Boolean);
    const steps = item.steps.map((step, i) => {
      const style = i < before.steps ? 'animation:none' : `animation-delay:${(i - before.steps) * gap}s`;
      return `<li style="${style}"${status === 'thinking' && i === item.steps.length - 1 ? ' class="now"' : ''}><time>${seconds(step.at)}</time><strong>${escape(step.label)}</strong>${step.detail ? `<p>${escape(numoraCleanMath(step.detail))}</p>` : ''}</li>`;
    }).join('');
    const answerStyle = before.answer ? 'animation:none' : `animation-delay:${(item.steps.length - before.steps) * gap}s`;
    $('current').innerHTML = `<p class="question">${escape(item.question)}</p><p class="facts">${facts.map(fact => `<span>${escape(fact)}</span>`).join('')}</p><ol class="steps">${steps}</ol>${status === 'done' ? `<div class="answer" style="${answerStyle}"><h3>Answer sent to Numora AI</h3><div>${format(numoraCleanMath(item.answer))}</div></div><button type="button" class="replay" id="replay">Watch it think again</button>` : ''}`;
    shown = { id: item.id, steps: item.steps.length, answer: status === 'done' };
  }

  function renderMind() {
    const live = items.filter(item => room.statusOf(item) === 'thinking');
    $('mind').classList.toggle('on', live.length > 0);
    const text = live.length ? (live.length === 1 ? 'Thinking about a question right now.' : `Thinking about ${live.length} questions right now.`) : 'Waiting for a question.';
    if ($('mindState').textContent !== text) $('mindState').textContent = text;
  }

  let lastSaved = null;
  function refresh() {
    const key = room.accountKey();
    const saved = `${key}|${items.map(room.statusOf)}|${localStorage.getItem(key) || ''}`;
    if (saved !== lastSaved) {
      const known = new Set(items.map(item => item.id));
      const first = !known.size;
      items = room.read(key);
      const fresh = items.filter(item => !known.has(item.id));
      // Jump to a question that has just been asked.
      if (!first && fresh.length) selected = fresh.at(-1).id;
      if (!items.some(item => item.id === selected)) selected = items.at(-1)?.id || '';
      renderCurrent();
      renderList();
      lastSaved = `${key}|${items.map(room.statusOf)}|${localStorage.getItem(key) || ''}`;
    }
    renderMind();
  }

  $('search').addEventListener('input', renderList);
  $('list').addEventListener('click', event => {
    const button = event.target.closest('[data-id]');
    if (!button) return;
    selected = button.dataset.id;
    renderCurrent(true);
    renderList();
    document.querySelector('.stage').scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
  });
  $('current').addEventListener('click', event => { if (event.target.id === 'replay') renderCurrent(true); });

  let sureTimer;
  $('clearBtn').addEventListener('click', event => {
    const button = event.currentTarget;
    if (!button.classList.contains('sure')) {
      button.classList.add('sure');
      button.textContent = `Delete all ${items.length}?`;
      sureTimer = setTimeout(() => { button.classList.remove('sure'); button.textContent = 'Clear all'; }, 4000);
      return;
    }
    clearTimeout(sureTimer);
    button.classList.remove('sure');
    button.textContent = 'Clear all';
    room.clear();
    refresh();
  });

  window.addEventListener('hashchange', () => { selected = decodeURIComponent(location.hash.slice(1)); renderCurrent(true); renderList(); });
  window.addEventListener('storage', refresh);
  setInterval(refresh, 1000);
  refresh();
})();
