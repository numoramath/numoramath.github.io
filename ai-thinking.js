// Records what Numora AI does for each question, so the Thinking Room
// (thinking.html) can show it live and replay it later. Loaded by both pages.
// Everything stays in this browser, in a separate list for each account.
(() => {
  const PREFIX = 'numoraThinkingRoom:';
  const MOST_QUESTIONS = 100;
  const STALE_MS = 120000;

  const accountKey = () => PREFIX + (String(localStorage.getItem('numoraActiveEmail') || localStorage.getItem('numoraAIEmail') || '').trim().toLowerCase() || 'guest');

  function read(key = accountKey()) {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(saved) ? saved.filter(item => item && item.id && Array.isArray(item.steps)) : [];
    } catch { return []; }
  }

  function write(key, item) {
    const list = read(key).filter(other => other.id !== item.id);
    list.push(item);
    list.sort((a, b) => a.startedAt - b.startedAt);
    // If the browser's storage is full, keep fewer of the oldest questions and try again.
    for (const most of [MOST_QUESTIONS, 40, 10, 1]) {
      try { localStorage.setItem(key, JSON.stringify(list.slice(-most))); return; } catch {}
    }
  }

  const TOPICS = [
    ['Fractions', /\d+\s*\/\s*\d+|\bfractions?\b/i],
    ['Percents', /%|\bpercent/i],
    ['Algebra', /\b(solve|equation|algebra|factor|inequality)\b|\d*[xyz]\s*[\^+\-=]|[xyz]²/i],
    ['Geometry', /\b(area|perimeter|volume|triangle|circle|angle|rectangle|radius|hypotenuse|geometry)\b/i],
    ['Arithmetic', /\d\s*[+\-*×÷x]\s*\d|\b(plus|minus|times|divided by|multiply|subtract)\b/i],
    ['Math', /\b(math|calculate|number|average|mean|median|prime|square root|derivative|integral)\b|\bhow (many|much)\b.*\d|\d.*\bhow (many|much)\b/i],
    ['Science', /\b(science|planet|cell|atom|energy|gravity|photosynthesis|animal|plant|chemical|space|weather|body)\b/i],
    ['Coding', /\b(code|coding|program|javascript|python|html|css|loop|function)\b/i],
    ['Geography', /\b(capital|country|continent|ocean|river|mountain|map)\b/i],
    ['History', /\b(history|war|president|king|queen|empire|ancient|century|invented)\b/i],
    ['English', /\b(grammar|noun|verb|essay|poem|spell|sentence|synonym|write|story)\b/i],
    ['Art & Music', /\b(art|paint|music|song|instrument|artist|composer|colou?r)\b/i]
  ];
  const topicOf = question => (TOPICS.find(([, pattern]) => pattern.test(question)) || ['General question'])[0];

  // "Answer: **36**." -> "36"
  const finalAnswer = text => (String(text).match(/Answer:?\s*\**\s*([^*\n]+)/i)?.[1] || '').trim().replace(/\.$/, '');

  // Only plain sums are double-checked: the calculator cannot misread those.
  function plainSum(question) {
    const sum = question.replace(/^\s*(?:what(?:'s|’s|\s+is)|calculate|compute|solve|work out|find)\s+/i, '').replace(/[=?.!\s]+$/, '').trim();
    return /^[\d\s.+\-*/×÷−()^]+$/.test(sum) && /\d\s*[+\-*/×÷−^]\s*[\d(]/.test(sum) ? sum : '';
  }

  // Finds the worked steps in an answer, written as "Step 1: ..." or "1. ...".
  function workedSteps(text) {
    const lines = text.replace(/\*\*/g, '').split('\n').map(line => line.trim()).filter(Boolean);
    const collect = pattern => lines.map((line, i) => {
      if (!pattern.test(line)) return '';
      const rest = line.replace(pattern, '').trim();
      return rest || (lines[i + 1] && !pattern.test(lines[i + 1]) ? lines[i + 1] : '');
    }).filter(Boolean);
    const named = collect(/^(?:\d+[.)]\s+|[•-]\s+)?step\s+\d+(?:\s*[:.)–—-]\s*|\s*$)/i);
    return named.length ? named : collect(/^\d+[.)]\s+/);
  }

  function start({ question, hasImage = false, earlier = 0, model = '', onStep } = {}) {
    const key = accountKey();
    const startedAt = Date.now();
    const item = {
      id: `${startedAt}-${Math.random().toString(36).slice(2, 7)}`,
      question: String(question || '').slice(0, 1000), topic: hasImage ? 'Picture' : topicOf(question || ''),
      hasImage, model, startedAt, status: 'thinking', helper: '', steps: [], answer: ''
    };
    const step = (label, detail = '') => {
      item.steps.push({ label, detail: String(detail).slice(0, 600), at: Date.now() - startedAt });
      write(key, item);
      onStep?.(label);
    };
    const words = item.question.trim().split(/\s+/).filter(Boolean).length;
    const numbers = item.question.match(/\d+(?:\.\d+)?/g) || [];
    step('Reading the question', `${words} word${words === 1 ? '' : 's'}${numbers.length ? `. Numbers I see: ${numbers.slice(0, 8).join(', ')}` : ''}${hasImage ? '. There is a picture too' : ''}.`);
    step('Working out the topic', `This looks like: ${item.topic}.`);
    if (earlier) step('Remembering our chat', `There ${earlier === 1 ? 'is 1 earlier message' : `are ${earlier} earlier messages`} in this chat.`);
    // Closing or reloading the chat stops the answer, so say so right away.
    window.addEventListener('pagehide', () => {
      if (item.status !== 'thinking') return;
      item.status = 'stopped';
      write(key, item);
    });
    return {
      id: item.id,
      step,
      helper(name) { item.helper = name; write(key, item); },
      finish(reply) {
        const text = window.numoraCleanMath ? window.numoraCleanMath(reply) : String(reply || '');
        const worked = workedSteps(text);
        if (worked.length) step('Working through the steps', worked.slice(0, 8).join('\n'));
        const sum = item.helper === 'Gemini' && plainSum(item.question);
        if (sum && typeof window.numoraEnhancedAnswer === 'function') {
          let checked = '';
          try { checked = finalAnswer(window.numoraEnhancedAnswer(sum)); } catch {}
          if (checked && Number.isFinite(Number(checked))) {
            const said = text.replace(/(\d),(?=\d{3}\b)/g, '$1').match(/-?\d+(?:\.\d+)?/g) || [];
            const agrees = said.some(value => Math.abs(Number(value) - Number(checked)) < 0.01);
            step('Double-checking', agrees ? `Numora’s calculator also got ${checked}.` : `Numora’s calculator got ${checked}, which is different. Check this one carefully!`);
          }
        }
        item.answer = text.slice(0, 4000);
        item.status = 'done';
        item.took = Date.now() - startedAt;
        step('Sending the answer to Numora AI', 'The answer is now in the chat.');
      }
    };
  }

  // True when a question is a plain sum and the calculator has a number for it.
  function checkSum(question) {
    const sum = plainSum(String(question || ''));
    if (!sum || typeof window.numoraEnhancedAnswer !== 'function') return false;
    try { const value = finalAnswer(window.numoraEnhancedAnswer(sum)).replace(/,/g, ''); return value !== '' && Number.isFinite(Number(value)); } catch { return false; }
  }

  // A question left "thinking" because its page was closed is shown as stopped.
  const statusOf = item => (item.status === 'thinking' && Date.now() - item.startedAt > STALE_MS ? 'stopped' : item.status);

  window.numoraThinking = {
    start, read, checkSum, statusOf, accountKey,
    clear: () => localStorage.removeItem(accountKey()),
    open: id => window.open(`thinking.html${id ? `#${id}` : ''}`, 'numoraThinkingRoom')
  };
})();
