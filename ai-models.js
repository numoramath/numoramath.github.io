// The models you can pick in Numora AI: Fast, Normal and Careful.
// main: the online helper to ask first. backup: the one to try if the first is slow (after "wait" ms) or fails.
(() => {
  const KEY = 'numoraAIModel';
  const LITE = 'gemini-3.5-flash-lite', QUICK = 'gemini-3.1-flash-lite';
  const MODELS = {
    fast: {
      icon: '⚡', name: 'Fast', about: 'Short answers, as quick as possible. Simple sums are instant.',
      main: QUICK, backup: LITE, wait: 2500, limit: 12000,
      rule: 'FAST MODE: Keep it short. Use at most 4 short steps and no extra talk, then the answer.'
    },
    normal: {
      icon: '🙂', name: 'Normal', about: 'Clear steps for every answer.',
      backup: '', wait: 5000, limit: 20000, rule: ''
    },
    careful: {
      icon: '🧠', name: 'Careful', about: 'Takes longer. Checks its answer in a second way.',
      main: LITE, backup: QUICK, wait: 9000, limit: 30000,
      rule: 'CAREFUL MODE: Take your time. Work through every step and explain why it works. For math, then check the answer a second way under the heading "Check:". If the two do not match, find the mistake and fix it before you give the final answer.'
    }
  };
  const current = () => { const id = localStorage.getItem(KEY); return Object.hasOwn(MODELS, id || '') ? id : 'normal'; };

  window.numoraAIModel = () => {
    const id = current(), model = MODELS[id];
    if (id !== 'normal') return { id, ...model };
    // Normal uses the helper picked in Settings.
    const main = localStorage.getItem('numoraGeminiModel') === QUICK ? QUICK : LITE;
    return { id, ...model, main, backup: main === LITE ? QUICK : LITE };
  };
  // Fast does plain sums, such as 48 × 25, right here with no waiting.
  window.numoraInstantSum = question => current() === 'fast' && !!window.numoraThinking?.checkSum?.(question);

  // A new answer flows in word by word. The first words show right away and it never takes more than 0.8 seconds.
  window.numoraFlowIn = bubble => {
    if (!bubble || localStorage.getItem('numoraReduceMotion') === 'true' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const walker = document.createTreeWalker(bubble, NodeFilter.SHOW_TEXT), texts = [], words = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    for (const node of texts) {
      node.replaceWith(...node.data.split(/(\s+)/).filter(Boolean).map(part => {
        if (!part.trim()) return part;
        const word = document.createElement('span');
        word.className = 'flow-word';
        word.textContent = part;
        words.push(word);
        return word;
      }));
    }
    const gap = Math.min(30, 600 / words.length);
    words.forEach((word, i) => { word.style.animationDelay = `${Math.round(i * gap)}ms`; });
  };

  const picker = document.getElementById('aiModelSelect');
  if (!picker) return;
  picker.innerHTML = Object.entries(MODELS).map(([id, { icon, name }]) => `<option value="${id}">${icon} ${name}</option>`).join('');
  const show = () => { picker.value = current(); picker.title = MODELS[current()].about; };
  picker.addEventListener('change', () => {
    localStorage.setItem(KEY, picker.value);
    show();
    if (typeof toast === 'function') toast(`${MODELS[current()].name}: ${MODELS[current()].about}`);
  });
  window.addEventListener('storage', event => { if (event.key === KEY) show(); });
  show();
})();
