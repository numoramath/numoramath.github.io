/* The birthday surprise: 1,000 XP, a gift pack with something from the XP shop, and a free answer for every
   5 questions finished that day. Only the month and day are kept (in numoraMySpace), never the year, because
   Numora doesn't need to know how old anyone is. */
(() => {
  const content = document.querySelector('#app-content');
  if (!content) return;
  const XP = 1000, EVERY = 5, LATE_DAYS = 7, DAY = 864e5;
  const es = () => localStorage.getItem('numoraLanguage') === 'es';
  const say = (en, spanish) => (es() ? spanish : en);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const space = () => { try { const v = JSON.parse(localStorage.getItem('numoraMySpace') || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch { return {}; } };
  const keep = change => { localStorage.setItem('numoraMySpace', JSON.stringify({ ...space(), ...change })); window.saveCurrentAccountProgress?.(); };
  const loggedIn = () => Boolean(localStorage.getItem('numoraActiveEmail')) && !window.numoraGuestMode;
  const months = () => Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(es() ? 'es' : 'en', { month: 'long' }).format(new Date(2024, i, 15)));
  const two = n => String(n).padStart(2, '0');
  const dayNumber = key => Math.round(new Date(`${key}T12:00:00Z`) / DAY);
  const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`; };

  // The birthday that is today or came last: { date, since } or null.
  function lastBirthday() {
    const saved = /^(\d\d)-(\d\d)$/.exec(space().bday || '');
    if (!saved || !loggedIn()) return null;
    const today = todayKey(), year = Number(today.slice(0, 4));
    const inYear = y => {
      // Leap day birthdays are on February 28 in other years.
      const leap = new Date(Date.UTC(y, 1, 29)).getUTCMonth() === 1;
      return `${y}-${saved[1]}-${saved[1] === '02' && saved[2] === '29' && !leap ? '28' : saved[2]}`;
    };
    const date = inYear(year) <= today ? inYear(year) : inYear(year - 1);
    return { date, since: dayNumber(today) - dayNumber(date) };
  }
  function daysToGo() {
    const b = lastBirthday();
    if (!b || !b.since) return 0;
    const [y, m, d] = b.date.split('-').map(Number), saved = space().bday, next = y + 1;
    const leap = new Date(Date.UTC(next, 1, 29)).getUTCMonth() === 1;
    const day = saved === '02-29' ? (leap ? '02-29' : '02-28') : `${two(m)}-${two(d)}`;
    return dayNumber(`${next}-${day}`) - dayNumber(todayKey());
  }
  // One party a year. Changing the date doesn't give another one.
  function party() {
    const b = lastBirthday();
    if (!b || b.since > LATE_DAYS) return null;
    const had = space().bdayParty;
    if (had && had !== b.date && Math.abs(dayNumber(b.date) - dayNumber(had)) < 300) return null;
    return { ...b, today: b.since === 0 };
  }

  /* ---------- the card in My space ---------- */
  const picker = (m, d) => `
      <select data-bday="month" aria-label="${say('Month', 'Mes')}"><option value="">${say('Month', 'Mes')}</option>${months().map((name, i) => `<option value="${i + 1}" ${m === i + 1 ? 'selected' : ''}>${name}</option>`).join('')}</select>
      <select data-bday="day" aria-label="${say('Day', 'Día')}"><option value="">${say('Day', 'Día')}</option>${Array.from({ length: 31 }, (_, i) => `<option ${d === i + 1 ? 'selected' : ''}>${i + 1}</option>`).join('')}</select>
      <button type="button" class="secondary-btn" data-bday="save">${say('Save', 'Guardar')}</button>`;
  window.numoraBirthdayCard = card => {
    const [m, d] = (space().bday || '').split('-').map(Number);
    if (!loggedIn()) return card('birthday', say('🎂 My birthday', '🎂 Mi cumpleaños'), `<p>${say('Log in to save your birthday and get a surprise.', 'Inicia sesión para guardar tu cumpleaños y recibir una sorpresa.')}</p>`);
    return card('birthday', say('🎂 My birthday', '🎂 Mi cumpleaños'), `<div class="ms-row">${picker(m, d)}</div>
      ${daysToGo() ? `<p><b>${daysToGo() === 1 ? say('Your birthday is tomorrow!', '¡Tu cumpleaños es mañana!') : say(`${daysToGo()} days until your birthday.`, `Faltan ${daysToGo()} días para tu cumpleaños.`)}</b></p>` : ''}
      <p>${say('On your birthday you get 1,000 XP, a gift pack from the XP shop, and a free answer for every 5 questions. Numora never asks what year you were born.', 'En tu cumpleaños recibes 1,000 XP, un regalo de la tienda de XP y una respuesta gratis cada 5 preguntas. Numora nunca pregunta en qué año naciste.')}</p>`);
  };
  function saveBirthday(button) {
    const box = button.closest('.ms-card, .bday-banner'), m = Number(box.querySelector('[data-bday="month"]').value), d = Number(box.querySelector('[data-bday="day"]').value);
    if (!m || !d) return window.showToast?.(say('Pick a month and a day.', 'Elige un mes y un día.'));
    if (d > new Date(2024, m, 0).getDate()) return window.showToast?.(say(`${months()[m - 1]} doesn’t have ${d} days.`, `${months()[m - 1]} no tiene ${d} días.`));
    keep({ bday: `${two(m)}-${two(d)}` });
    if (document.querySelector('.ms-tabs')) window.numoraOpenMySpace?.();
    refresh();
    window.showToast?.(party()?.today ? say('🎂 That’s today! Open your gifts in My learning.', '🎂 ¡Es hoy! Abre tus regalos en Mi aprendizaje.') : say('🎂 Birthday saved!', '🎂 ¡Cumpleaños guardado!'));
  }

  /* ---------- the banner on My learning ---------- */
  function banner() {
    const hero = content.querySelector('.hero-row'), old = content.querySelector('.bday-banner'), now = party();
    // On My learning, people who haven't saved a birthday are asked for it until they save it or say no.
    if (content.querySelector('.continue-card') && hero && loggedIn() && !space().bday && !space().bdayNo) {
      const lang = es() ? 'es' : 'en';
      if (old?.dataset.ask === lang) return;
      old?.remove();
      hero.insertAdjacentHTML('afterend', `<section class="card bday-banner bday-ask" translate="no" data-ask="${lang}" aria-label="${say('Add your birthday', 'Agrega tu cumpleaños')}"><span class="bday-cake" aria-hidden="true">🎂</span><div><strong>${say('Add your birthday', 'Agrega tu cumpleaños')}</strong><small>${say('Get 1,000 XP and a present on your day!', '¡Recibe 1,000 XP y un regalo en tu día!')}</small></div><span class="bday-pick">${picker()}<button type="button" class="bday-no" data-bday="no">${say('No thanks', 'No, gracias')}</button></span></section>`);
      return;
    }
    if (old?.dataset.ask) { old.remove(); return banner(); }
    if (!hero || !now) { old?.remove(); return; }
    const mine = space(), left = mine.bdayXp !== now.date || mine.bdayPack !== now.date;
    if (!left && !now.today) { old?.remove(); return; }
    const html = `<span class="bday-cake" aria-hidden="true">🎂</span><div><strong>${now.today ? say('Happy birthday!', '¡Feliz cumpleaños!') : say('Happy late birthday!', '¡Feliz cumpleaños atrasado!')}</strong><small>${left ? say('Your presents are here.', 'Tus regalos están aquí.') + (now.today ? say(' You also get a free answer for every 5 questions in your lessons!', ' ¡Y una respuesta gratis cada 5 preguntas en tus lecciones!') : '') : say('Today you get a free answer for every 5 questions in your lessons.', 'Hoy recibes una respuesta gratis cada 5 preguntas en tus lecciones.')}</small></div>${left ? `<button type="button" class="primary-btn" data-bday="open">🎁 ${say('Open my gifts', 'Abrir mis regalos')}</button>` : ''}`;
    if (old?.dataset.html === html) return;
    const section = old || document.createElement('section');
    section.className = 'card bday-banner';
    section.dataset.html = html;
    section.innerHTML = html;
    if (!old) hero.after(section);
  }

  /* ---------- the gifts ---------- */
  const shop = () => [...xpAvatarRewards, ...xpRewardCatalog];
  function pickItem() {
    // Things you only need once are left out if you have them.
    const owned = readOwnedXpRewards(), list = shop().filter(item => !(['avatar', 'title', 'theme'].includes(item.category) && owned.includes(item.id)));
    return list[crypto.getRandomValues(new Uint32Array(1))[0] % list.length];
  }
  function openGifts() {
    const now = party();
    if (!now) return;
    let gotXp = false;
    if (space().bdayXp !== now.date) {
      keep({ bdayParty: now.date, bdayXp: now.date });
      window.setXpBalance(window.getXpBalance() + XP, 'Birthday gift');
      gotXp = true;
    }
    window.syncProfile?.();
    window.launchNumoraConfetti?.();
    const box = document.createElement('dialog');
    box.className = 'bday-box';
    box.setAttribute('aria-labelledby', 'bday-title');
    const packLeft = space().bdayPack !== now.date;
    box.innerHTML = `<div class="bday-cake" aria-hidden="true">🎂</div><h2 id="bday-title">${say('Happy birthday', 'Feliz cumpleaños')}, ${esc(numoraShownName(userName))}!</h2>
      ${gotXp ? `<p><b>+1,000 XP</b> ${say('is yours!', '¡son tuyos!')}</p>` : ''}
      <div data-bday-pack role="status">${packLeft ? `<p>${say('Now pick a present. It can be anything from the XP shop!', 'Ahora elige un regalo. ¡Puede ser cualquier cosa de la tienda de XP!')}</p><div class="bday-gifts">${['🎁', '🎁', '🎁'].map((g, i) => `<button type="button" data-bday="pick" aria-label="${say('Present', 'Regalo')} ${i + 1}">${g}</button>`).join('')}</div>` : ''}</div>
      <button type="button" class="${packLeft ? 'secondary-btn' : 'primary-btn'}" data-bday="close">${packLeft ? say('Open it later', 'Abrirlo después') : say('Thank you!', '¡Gracias!')}</button>`;
    box.addEventListener('close', () => { box.remove(); if (content.querySelector('.hero-row')) window.homeView?.(); });
    document.body.append(box);
    box.showModal();
  }
  function pickGift(button) {
    const now = party(), box = button.closest('dialog');
    if (!now || space().bdayPack === now.date) return;
    const item = pickItem();
    applyShopReward(item);
    keep({ bdayParty: now.date, bdayPack: now.date });
    window.saveCurrentAccountProgress?.();
    window.syncProfile?.();
    window.refreshVisibleHintButton?.();
    window.launchNumoraConfetti?.();
    box.querySelector('[data-bday-pack]').innerHTML = `<div class="bday-prize"><span aria-hidden="true">${item.icon}</span><b>${esc(item.name)}</b><small>${esc(item.description || '')}</small></div>`;
    const close = box.querySelector('[data-bday="close"]');
    close.className = 'primary-btn';
    close.textContent = say('Thank you!', '¡Gracias!');
    close.focus();
  }

  /* ---------- a free answer for every 5 questions ---------- */
  // Right answers from Math and from the other subjects count together.
  const doneToday = () => todayCompleted + (window.numoraSubjects?.rightToday() || 0);
  function answersLeft(now) {
    const used = space().bdayUsed;
    return Math.floor(doneToday() / EVERY) - (used?.day === now.date ? used.n : 0);
  }
  function answerButton() {
    const subject = content.querySelector('.nsub-question'), now = party();
    const row = subject ? subject.querySelector('[data-nsub-do="check"]')?.parentElement : content.querySelector('.practice-controls .check-btn')?.closest('.practice-controls');
    let button = content.querySelector('[data-bday="answer"]');
    if (!row || !now?.today || content.querySelector('[data-challenge-time]') || (subject && !button && window.numoraSubjects.openAnswer() === null)) { button?.remove(); return; }
    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.className = 'secondary-btn bday-answer';
      button.dataset.bday = 'answer';
      row.before(button); // Above the other buttons, so it's easy to see.
    }
    const left = answersLeft(now), more = EVERY - doneToday() % EVERY;
    const words = left > 0 ? say(`🎂 Free answer · ${left} left`, `🎂 Respuesta gratis · ${left}`) : say(`🎂 Free answer in ${more} ${more === 1 ? 'question' : 'questions'}`, `🎂 Respuesta gratis en ${more} ${more === 1 ? 'pregunta' : 'preguntas'}`);
    const off = left < 1 || Boolean(content.querySelector('.feedback.success')) || Boolean(content.querySelector('.bday-shown')) || Boolean(subject && window.numoraSubjects.openAnswer() === null);
    if (button.textContent !== words) button.textContent = words;
    if (button.disabled !== off) button.disabled = off;
  }
  function showAnswer() {
    const now = party(), card = content.querySelector('.question-card'), input = card?.querySelector('.answer-input');
    const subject = content.querySelector('.nsub-question'), choice = subject && window.numoraSubjects.openAnswer();
    if (subject) {
      if (!now?.today || answersLeft(now) < 1 || choice === null || subject.querySelector('.bday-shown')) return;
      useOne(now);
      window.numoraSubjects.pickAnswer();
      tell(say('We picked the right answer for you!', '¡Elegimos la respuesta correcta por ti!'), subject.querySelector('.bday-answer'));
      return;
    }
    if (!now?.today || answersLeft(now) < 1 || !currentQuestion || !card || card.querySelector('.bday-shown')) return;
    useOne(now);
    if (input) { input.value = currentQuestion.answer; input.dispatchEvent(new Event('input', { bubbles: true })); }
    tell(currentQuestion.answer, content.querySelector('.practice-controls'));
  }
  function useOne(now) {
    const used = space().bdayUsed;
    keep({ bdayParty: now.date, bdayUsed: { day: now.date, n: (used?.day === now.date ? used.n : 0) + 1 } });
  }
  function tell(answer, before) {
    const note = document.createElement('p');
    note.className = 'xp-hint bday-shown';
    note.setAttribute('role', 'status');
    note.textContent = `🎂 ${say('Birthday answer', 'Respuesta de cumpleaños')}: ${answer}`;
    before.before(note);
    answerButton();
  }

  document.addEventListener('click', event => {
    const button = event.target instanceof Element && event.target.closest('button[data-bday]');
    if (!button) return;
    const act = button.dataset.bday;
    if (act === 'save') saveBirthday(button);
    if (act === 'no') { keep({ bdayNo: 1 }); refresh(); window.showToast?.(say('Okay! You can add it later in My space.', '¡Está bien! Puedes agregarlo luego en Mi espacio.')); }
    if (act === 'open') openGifts();
    if (act === 'pick') pickGift(button);
    if (act === 'close') button.closest('dialog').close();
    if (act === 'answer') showAnswer();
  });
  let waiting = 0;
  const refresh = () => { waiting = 0; banner(); answerButton(); };
  new MutationObserver(() => { waiting = waiting || setTimeout(refresh, 60); }).observe(content, { childList: true, subtree: true });
  refresh();
})();
