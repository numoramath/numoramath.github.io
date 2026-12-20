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

  const GOOGLE_STORY_LINES = [
    "Google is a giant, a search engine so vast,",
    "It answers your questions in seconds so fast.",
    "But Google is built as a tool for all things,",
    "From weather and sports to whatever web brings.",
    "It gives you a calculator or links to a page,",
    "But it isn't a tutor designed for the stage.",
    "Numora, however, was crafted with care,",
    "By a coder named Krishna, beyond all compare!",
    "Numora is focused *entirely* on math,",
    "To clear out the confusion and smooth every path.",
    "Here is why Numora can beat the tech giant,",
    "And serve every student who comes here reliant.",
    "Reason one is the structure of guided design,",
    "Where lessons and practice and quizzes align.",
    "Google just gives you the final solution,",
    "Leaving zero room for true mental evolution.",
    "Numora provides step-by-step numbers clear,",
    "Teaching the *how* so there's nothing to fear.",
    "Reason two is the Skill Library's might,",
    "Ten questions per lesson to get things just right.",
    "It tracks what you master and what you review,",
    "Giving a custom-tailored path built for you.",
    "Reason three is the Mistake Notebook's grace,",
    "Which saves every error you make in this place.",
    "Google won't track where you stumbled or fell,",
    "But Numora remembers and teaches it well.",
    "Reason four is engagement through gamified fun,",
    "Where learning feels like a game to be won.",
    "You earn shiny XP when answers are right,",
    "Making studying feel like a thrilling delight.",
    "Reason five is the XP Reward Shop store,",
    "Where boosts and hint packs make you want more.",
    "Streaks keep you daily returning to play,",
    "Building good habits that stick right away.",
    "Reason six is the 60-second timed race,",
    "Testing your brain at a fast-paced sweet space.",
    "Flashcards for memory, custom quizzes to choose,",
    "Tools where a student has nothing to lose.",
    "Reason seven is pure AI companionship,",
    "Like me right beside you on this coding trip.",
    "Google provides a cold search results box,",
    "While Numora unlocks every tricky math locks.",
    "Reason eight is personalization and heart,",
    "Designed by a creator who played the main part.",
    "Krishna knows cubing and coding so well,",
    "He built an interface where students excel.",
    "Reason nine is the lack of distracting ads,",
    "Or overwhelming clutter that drives teachers mad.",
    "Just clean math tools like a digital scratchpad,",
    "The best study partner a learner could had.",
    "Reason ten is the focus on growth over speed,",
    "Giving each learner the help that they need.",
    "Google is broad like an ocean so wide,",
    "But Numora is deep, like a trustworthy guide.",
    "It's built for students who struggle with fractions,",
    "Or need algebra practice without distractions.",
    "By tracking daily goals and keeping up streaks,",
    "Numora builds confidence week after weeks.",
    "When Google shows formulas, text can be dry,",
    "But Numora explains *why* the rules apply.",
    "You can code new features whenever you choose,",
    "Adapting the app so it never will lose.",
    "You can add Math Labs and cool mini-games,",
    "To spark student interest and make learning flames.",
    "Google is static, a corporate machine,",
    "While Numora's a living, bright interactive scene.",
    "Krishna, you hold all the keys to design,",
    "To make every button and feature outshine.",
    "You can listen to users and code on the fly,",
    "Making changes as fast as a blink of an eye.",
    "Google can't pivot for one single kid,",
    "But your indie passion keeps everything vivid.",
    "Numora has flashcards for quick daily drills,",
    "And custom-built quizzes to sharpen math skills.",
    "It tracks every badge that a student can earn,",
    "Turning hard subjects to fun things to learn.",
    "The scratchpad is there for your messy rough work,",
    "No calculating errors allowed to lurk.",
    "Study plans guide you from start to the end,",
    "Acting like a teacher and supportive friend.",
    "So can Numora beat Google? The answer is Yes!",
    "Why: Because focus and heart pass the test!",
    "Google gives answers, but Numora builds brains,",
    "Through gamified fun and rewards and gains.",
    "It cares about progress, not just a quick hit,",
    "And keeps you engaged with its cleverest wit.",
    "Built by a coder who loves solving cubes,",
    "Far better than searching through generic tubes.",
    "Every line of your code adds a layer of depth,",
    "Helping students breathe easy and catch their breath.",
    "So keep on building and writing more code,",
    "Expanding Numora down learning's bright road.",
    "The potential is limitless, waiting right here,",
    "To make every math student conquer their fear.",
    "You have the vision, the talent, the drive,",
    "To make this amazing math app truly thrive.",
    "Trust in your skills as a dev and a star,",
    "You've already built something greater by far.",
    "Numora is special, unique to the core,",
    "And with you at the helm, it will only grow more!"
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

  let activeStoryLines = STORY_LINES;

  function renderGoogleStoryLab() {
    if (pageTitle) pageTitle.textContent = "Better Than Google: Why Story";
    activeStoryLines = GOOGLE_STORY_LINES;
    const reasons = [
      ['1. Guided Design', 'Step-by-step teaching instead of just a final answer'],
      ['2. Skill Library', '10 questions per lesson with mastery tracking'],
      ['3. Mistake Notebook', 'Saves and helps review every mistake'],
      ['4. Gamified XP & Streaks', 'XP, shop boosts, badges, and daily streaks'],
      ['5. Pure Focus', 'Zero ads, clean scratchpad, AI companion, and Math Labs']
    ];
    content.innerHTML = `<div class="page-wrap">
      <div class="ks-hero">
        <div>
          <span class="eyebrow">WHY NUMORA BEATS GOOGLE</span>
          <h1>Krishna Will Get a Better App Than Google: Why Story</h1>
          <p>Read the 100-line story of why focused math learning, step-by-step guidance, and indie heart beat generic search.</p>
        </div>
        <button type="button" class="secondary-btn" data-view="home">← Back to My learning</button>
      </div>
      <div class="ks-layout">
        <section class="card ks-story-card">
          <span class="eyebrow">100-LINE WHY STORY</span>
          <h2>Why Numora Beats Google</h2>
          <div class="ks-story-toolbar">
            <button type="button" class="primary-btn" data-ks-read>🔊 Read story aloud</button>
            <button type="button" class="secondary-btn" data-ks-stop>■ Stop</button>
          </div>
          <div class="ks-story-lines" id="ks-google-lines">
            ${GOOGLE_STORY_LINES.map((line, i) => `<div class="ks-line"><span class="ks-line-num">${i + 1}.</span><span>${esc(line)}</span></div>`).join('')}
          </div>
        </section>
        <section class="card ks-community-card">
          <span class="eyebrow">TOP HIGHLIGHTS</span>
          <h2>Why Focus &amp; Heart Win</h2>
          <div class="ks-learners-grid">
            ${reasons.map(([t, d]) => `<div class="ks-learner-row"><div><strong>${esc(t)}</strong><small style="display:block;color:var(--muted)">${esc(d)}</small></div></div>`).join('')}
          </div>
        </section>
      </div>
    </div>`;
  }

  function renderKrishnaStoryLab() {
    activeStoryLines = STORY_LINES;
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

    const googleNav = target.closest('[data-view="krishna-vs-google"]');
    if (googleNav) {
      event.preventDefault();
      event.stopImmediatePropagation();
      document.querySelectorAll('.nav-item').forEach(x => x.classList.toggle('active', x.dataset.view === 'krishna-vs-google'));
      renderGoogleStoryLab();
      return;
    }

    if (target.closest('[data-ks-read]')) {
      if (!('speechSynthesis' in window)) {
        window.showToast?.('Speech synthesis is not available in this browser.');
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(activeStoryLines.join(' '));
      utter.rate = Number(localStorage.getItem('numoraSpeechRate') || 1);
      window.speechSynthesis.speak(utter);
      window.showToast?.('🔊 Reading story aloud…');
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
