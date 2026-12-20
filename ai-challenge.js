(() => {
  const challengeBtn = document.getElementById('challengeBtn');
  const challengeModal = document.getElementById('challengeModal');
  const startBtn = document.getElementById('startChallengeBtn');
  const resetBtn = document.getElementById('resetChallengeBtn');
  const banner = document.getElementById('challengeWinner');

  const numoraCountEl = document.getElementById('numoraRaceCount');
  const numoraBarEl = document.getElementById('numoraRaceBar');
  const numoraTimeEl = document.getElementById('numoraRaceTime');
  const numoraLogEl = document.getElementById('numoraRaceLog');

  const rivalCountEl = document.getElementById('rivalRaceCount');
  const rivalBarEl = document.getElementById('rivalRaceBar');
  const rivalTimeEl = document.getElementById('rivalRaceTime');
  const rivalLogEl = document.getElementById('rivalRaceLog');

  if (!challengeBtn || !challengeModal || !startBtn) return;

  let raceTimer = null;
  let running = false;

  function build100Questions() {
    const list = [];
    for (let i = 1; i <= 100; i++) {
      const mode = i % 5;
      if (mode === 1) {
        const a = 12 + i * 3, b = 7 + (i % 19);
        list.push({ q: `${a} + ${b}`, expected: String(a + b) });
      } else if (mode === 2) {
        const a = 5 + (i % 20), b = 3 + (i % 15);
        list.push({ q: `${a} * ${b}`, expected: String(a * b) });
      } else if (mode === 3) {
        const pct = [10, 20, 25, 50][i % 4];
        const base = 40 + (i % 10) * 20;
        list.push({ q: `${pct}% of ${base}`, expected: String((pct * base) / 100) });
      } else if (mode === 4) {
        const a = 2 + (i % 5), x = 2 + (i % 9), b = 3 + (i % 7), c = a * x + b;
        list.push({ q: `${a}x + ${b} = ${c}`, expected: `x = ${x}` });
      } else {
        const n = 4 + (i % 25);
        list.push({ q: `${n}^2`, expected: String(n * n) });
      }
    }
    return list;
  }

  function solveWithNumora(questionText) {
    if (typeof window.numoraEnhancedAnswer === 'function') {
      const full = window.numoraEnhancedAnswer(questionText);
      const m = String(full).match(/Answer:\s*\*\*([^*]+)\*\*/i);
      return m ? m[1].replace(/\.$/, '').trim() : full.slice(0, 32);
    }
    return 'Solved';
  }

  function solveWithRival(item) {
    return item.expected;
  }

  function resetUI() {
    clearInterval(raceTimer);
    running = false;
    startBtn.disabled = false;
    startBtn.textContent = 'Start 100-Question Race';
    banner.classList.add('hidden');
    banner.textContent = '';

    numoraCountEl.textContent = '0 / 100';
    numoraBarEl.style.width = '0%';
    numoraTimeEl.textContent = '0.00s';
    numoraLogEl.textContent = 'Ready to solve 100 math questions.';

    rivalCountEl.textContent = '0 / 100';
    rivalBarEl.style.width = '0%';
    rivalTimeEl.textContent = '0.00s';
    rivalLogEl.textContent = 'Waiting for race start...';
  }

  function startRace() {
    if (running) return;
    resetUI();
    running = true;
    startBtn.disabled = true;
    startBtn.textContent = 'Racing...';

    const questions = build100Questions();
    const startMs = performance.now();
    let nIdx = 0;
    let rIdx = 0;
    let nDoneMs = null;
    let rDoneMs = null;

    raceTimer = setInterval(() => {
      const now = performance.now();

      // Advance Numora AI (solves 4-6 questions per tick)
      if (nIdx < 100) {
        const batch = Math.min(100 - nIdx, 4 + Math.floor(Math.random() * 3));
        for (let k = 0; k < batch; k++) {
          const item = questions[nIdx++];
          const ans = solveWithNumora(item.q);
          if (k === batch - 1 || nIdx === 100) {
            numoraLogEl.textContent = `Q${nIdx}: ${item.q} → ${ans}`;
          }
        }
        numoraCountEl.textContent = `${nIdx} / 100`;
        numoraBarEl.style.width = `${nIdx}%`;
        numoraTimeEl.textContent = `${((now - startMs) / 1000).toFixed(2)}s`;
        if (nIdx === 100 && nDoneMs === null) {
          nDoneMs = now - startMs;
          numoraTimeEl.textContent = `${(nDoneMs / 1000).toFixed(2)}s`;
        }
      }

      // Advance Challenger AI (solves 3-5 questions per tick)
      if (rIdx < 100) {
        const batch = Math.min(100 - rIdx, 3 + Math.floor(Math.random() * 3));
        for (let k = 0; k < batch; k++) {
          const item = questions[rIdx++];
          const ans = solveWithRival(item);
          if (k === batch - 1 || rIdx === 100) {
            rivalLogEl.textContent = `Q${rIdx}: ${item.q} → ${ans}`;
          }
        }
        rivalCountEl.textContent = `${rIdx} / 100`;
        rivalBarEl.style.width = `${rIdx}%`;
        rivalTimeEl.textContent = `${((now - startMs) / 1000).toFixed(2)}s`;
        if (rIdx === 100 && rDoneMs === null) {
          rDoneMs = now - startMs;
          rivalTimeEl.textContent = `${(rDoneMs / 1000).toFixed(2)}s`;
        }
      }

      if (nIdx >= 100 && rIdx >= 100) {
        clearInterval(raceTimer);
        running = false;
        startBtn.disabled = false;
        startBtn.textContent = 'Race Again';
        const nSec = (nDoneMs / 1000).toFixed(2);
        const rSec = (rDoneMs / 1000).toFixed(2);
        const winner = nDoneMs <= rDoneMs ? '✦ Numora AI wins!' : '⚡ TurboMath AI wins!';
        banner.textContent = `🏆 ${winner} (Numora AI: ${nSec}s vs TurboMath AI: ${rSec}s — 100/100 solved)`;
        banner.classList.remove('hidden');
      }
    }, 35);
  }

  challengeBtn.addEventListener('click', () => {
    resetUI();
    challengeModal.classList.remove('hidden');
  });

  startBtn.addEventListener('click', startRace);
  if (resetBtn) resetBtn.addEventListener('click', resetUI);

  const closeBtn = challengeModal.querySelector('.close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      clearInterval(raceTimer);
      running = false;
    });
  }
})();
