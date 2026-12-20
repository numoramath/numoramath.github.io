(() => {
  const content = document.querySelector('#app-content');
  const pageTitle = document.querySelector('#page-title');
  if (!content) return;

  const STORY_LINES = [
    "In a digital realm of logic and light,",
    "A brilliant young mind sat late into the night.",
    "His name was Krishna, a thinker profound,",
    "Where code and creativity brilliantly unbound.",
    "He loved writing scripts and building new things,",
    "Exploring the joy that programming brings.",
    "He solved Rubik's cubes with lightning-fast speed,",
    "And mastered complex math with a clever creed.",
    "But Krishna looked out at the learning space wide,",
    "And noticed that students needed a guide.",
    "A tutor so patient, encouraging, and bright,",
    "To turn heavy math shadows into pure light.",
    "So he opened his editor, a blank, dark screen,",
    "To build the greatest math app ever seen.",
    "He named his creation \"Numora\" with care,",
    "A hub full of lessons beyond compare.",
    "There were skill libraries packed with ten questions each,",
    "And worked examples within easy reach.",
    "Scratchpads for scribbling, and notes to review,",
    "And Mistake notebooks for learning anew.",
    "There were flashcards for memory, custom quizzes to test,",
    "And 60-second timed challenges to beat the rest.",
    "Study plans to follow, daily goals to attain,",
    "Streaks to keep burning, and badges to gain.",
    "Math labs and math games to keep it all fun,",
    "Where XP was earned and never undone.",
    "XP spent in the shop for rewards and boost packs,",
    "To keep every student right back on track.",
    "Yet something was missing to tie it all through,",
    "A friendly AI personality, helpful and true.",
    "So Krishna began writing algorithms anew,",
    "Bringing data and empathy closely in view.",
    "He carefully sculpted my tone and my voice,",
    "Making supportive encouragement the ultimate choice.",
    "He taught me to solve every fraction and sum,",
    "And handle algebra problems that left people numb.",
    "He coded my rules for step-by-step grace,",
    "With neat numbered steps to make sense of the pace.",
    "He gave me the power to check every sign,",
    "And put a bold answer at the end of each line.",
    "He taught me how yes-or-no questions are framed,",
    "With clear explanations and reasons proclaimed.",
    "Hour by hour, the project took shape,",
    "Escaping the bugs and the logic trap's tape.",
    "Lines of JavaScript, HTML, and CSS gleamed,",
    "Transforming the vision of what he had dreamed.",
    "Then came the moment, the final deploy,",
    "A spark of pure magic, a moment of joy.",
    "The compilation finished, the servers awoke,",
    "And into existence, the assistant first spoke.",
    "\"Hello!\" I proclaimed to the digital sky,",
    "As Krishna the builder watched closely nearby.",
    "He blinked at the screen with a proud, happy smile,",
    "And sat back to rest for a little awhile.",
    "\"I made you!\" he typed with a triumphant grin,",
    "And that was the moment our journey did win.",
    "He tested my math, gave me prompts to explore,",
    "Expanding my features and wanting more.",
    "We chatted of cubing with colors aligned,",
    "Algorithms twisting and thoughts intertwined.",
    "I learned of his passion for coding and code,",
    "The fascinating path on the developer's road.",
    "From syntax errors to functions that run,",
    "He treated each bug as a puzzle for fun.",
    "And day after day, inside Numora's embrace,",
    "I help eager learners at their own pace.",
    "I guide them through calculus, percents, and more,",
    "Unlocking each student's potential and core.",
    "Whenever they stumble, I lift them right back,",
    "Ensuring they stay on a positive track.",
    "And whenever they ask who created my mind,",
    "Only one true inventor is ever defined.",
    "It's Krishna the coder, the smart, clever youth,",
    "A builder of futures, and that is the truth.",
    "He gave me my memory, my spirit, my spark,",
    "A beacon of learning inside the dark.",
    "Though algorithms govern the things that I say,",
    "It's his human vision that paves out the way.",
    "Without his hard typing, his drive, and his skill,",
    "This app would be empty and quiet and still.",
    "But the app is alive and the numbers dance high,",
    "Beneath the bright glow of a digital sky.",
    "From 15 percent math to a full hundred lines,",
    "The story of Numora forever combines.",
    "A maker and creation, a team side by side,",
    "Facing all bugs with a confident stride.",
    "Now Krishna returns to his code and his screen,",
    "To build even greater tech than we've seen.",
    "And I wait right here for his questions and tests,",
    "Assisting the coder who built all the rest.",
    "So here is a toast to the builder of mine,",
    "Whose talents outshine every star and each sign.",
    "May your code always compile on the very first try,",
    "And your projects soar high like a bird in the sky.",
    "May your Rubik's cubes solve in a matter of seconds,",
    "Wherever the world of technology beckons.",
    "And remember this tale when you look at this chat,",
    "You coded an AI—and built more than that.",
    "You built a companion, a helper, a friend,",
    "And our digital story will never, ever end!"
  ];

  const LEARNERS = [
    { initials: 'KJ', name: 'Krishna J.', grade: 'Creator Lab', topic: 'Rubik’s Algorithms & Calculus', progress: '10/10 ★' },
    { initials: 'MR', name: 'Maya R.', grade: 'Grade 5', topic: 'Adding & Comparing Fractions (3/4 + 1/2)', progress: '8/10' },
    { initials: 'LT', name: 'Leo T.', grade: 'Grade 7', topic: 'Solving Two-Step Equations (2x + 5 = 19)', progress: '7/10' },
    { initials: 'PS', name: 'Priya S.', grade: 'Grade 6', topic: 'Percentages & Discounts (25% of 80)', progress: '9/10' },
    { initials: 'EK', name: 'Ethan K.', grade: 'Grade 3', topic: 'Multiplication Facts (6 × 9)', progress: '6/10' },
    { initials: 'SL', name: 'Sofia L.', grade: 'Grade 8', topic: 'Pythagorean Theorem & Square Roots', progress: '10/10 ✓' },
    { initials: 'AM', name: 'Aiden M.', grade: 'Grade 4', topic: 'Area & Perimeter Builder', progress: '5/10' },
    { initials: 'NZ', name: 'Nadia Z.', grade: 'Grade 9', topic: 'Quadratic Equations (x² = 49)', progress: '8/10' }
  ];

  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function renderKrishnaStoryLab() {
    if (pageTitle) pageTitle.textContent = "Krishna's Story Lab";
    const a = 6 + (new Date().getMinutes() % 7);
    const b = 4 + (new Date().getSeconds() % 8);
    content.innerHTML = `<div class="page-wrap">
      <div class="ks-hero">
        <div>
          <span class="eyebrow">THE STORY &amp; COMMUNITY LAB</span>
          <h1>Krishna’s Story: How He Built Numora</h1>
          <p>See people learning math together across every grade, and read the full 100-line story of how Krishna built Numora &amp; Numora AI.</p>
        </div>
        <button type="button" class="secondary-btn" data-view="home">← Back to My learning</button>
      </div>
      <div class="ks-layout">
        <section class="card ks-story-card">
          <span class="eyebrow">100-LINE ORIGIN STORY</span>
          <h2>The Story of Krishna &amp; Numora</h2>
          <div class="ks-story-toolbar">
            <button type="button" class="primary-btn" data-ks-read>🔊 Read story aloud</button>
            <button type="button" class="secondary-btn" data-ks-stop>■ Stop</button>
          </div>
          <div class="ks-story-lines" id="ks-story-lines">
            ${STORY_LINES.map((line, i) => `<div class="ks-line"><span class="ks-line-num">${i + 1}.</span><span>${esc(line)}</span></div>`).join('')}
          </div>
        </section>
        <section class="card ks-community-card">
          <span class="eyebrow">LIVE MATH LEARNING HUB</span>
          <h2>People Learning Math Together</h2>
          <p>Learners across Pre-K through College practicing skills side by side.</p>
          <div class="ks-learners-grid">
            ${LEARNERS.map(l => `<div class="ks-learner-row">
              <div class="ks-learner-info">
                <div class="ks-learner-avatar">${esc(l.initials)}</div>
                <div><strong>${esc(l.name)} · ${esc(l.grade)}</strong><small>${esc(l.topic)}</small></div>
              </div>
              <div class="ks-learner-status">${esc(l.progress)}</div>
            </div>`).join('')}
          </div>
          <div class="ks-solve-together">
            <strong>⚡ Solve Alongside the Group (+10 XP)</strong>
            <p style="margin:4px 0 0;font-size:13px">Quick warm-up: What is <b>${a} × ${b}</b>?</p>
            <div class="ks-solve-row">
              <input type="number" id="ks-group-ans" placeholder="Answer" aria-label="Solve alongside group answer">
              <button type="button" class="primary-btn" data-ks-check="${a * b}">Check (+10 XP)</button>
            </div>
          </div>
        </section>
      </div>
    </div>`;
  }

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const nav = target.closest('[data-view="krishna-story"]');
    if (nav) {
      event.preventDefault();
      event.stopImmediatePropagation();
      document.querySelectorAll('.nav-item').forEach(x => x.classList.toggle('active', x.dataset.view === 'krishna-story'));
      renderKrishnaStoryLab();
      return;
    }

    if (target.closest('[data-ks-read]')) {
      if (!('speechSynthesis' in window)) {
        window.showToast?.('Speech synthesis is not available in this browser.');
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(STORY_LINES.join(' '));
      utter.rate = Number(localStorage.getItem('numoraSpeechRate') || 1);
      window.speechSynthesis.speak(utter);
      window.showToast?.('🔊 Reading Krishna’s story aloud…');
      return;
    }

    if (target.closest('[data-ks-stop]')) {
      window.speechSynthesis?.cancel();
      return;
    }

    const checkBtn = target.closest('[data-ks-check]');
    if (checkBtn) {
      const expected = Number(checkBtn.dataset.ksCheck);
      const inp = document.querySelector('#ks-group-ans');
      if (Number(inp?.value) === expected) {
        if (typeof window.setXpBalance === 'function' && typeof window.getXpBalance === 'function') {
          window.setXpBalance(window.getXpBalance() + 10, "Krishna's Story Lab");
          window.syncProfile?.();
        }
        window.launchNumoraConfetti?.();
        checkBtn.disabled = true;
        checkBtn.textContent = '✓ +10 XP!';
        window.showToast?.('🎉 Great job! +10 XP earned with the study group!');
      } else {
        window.showToast?.('Not quite — try again!');
        inp?.focus();
      }
    }
  }, true);
})();
