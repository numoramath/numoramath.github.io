(() => {
  // Paste your Cloudflare Worker URL here (e.g. 'https://numora-ai-proxy.yourname.workers.dev')
  const DEFAULT_PROXY_URL = 'https://numora-ai-proxy.krishna-jeevanatham.workers.dev/';
  const PROXY_STORAGE = 'numoraGeminiProxyUrl';
  const KEY_STORAGE = 'numoraGeminiApiKey';
  const MODEL_STORAGE = 'numoraGeminiModel';
  const ENABLED_STORAGE = 'numoraGeminiEnabled';

  const SYSTEM_INSTRUCTION = [
    'You are Numora AI, a friendly, encouraging tutor and assistant built inside the Numora learning app (numoramath.github.io) where learners study all subjects, mostly math.',
    'Specialties:',
    '1. All Subjects: Answer questions clearly across math, science, history, English/grammar/writing, geography, computer science/coding, social studies, art, and everyday topics.',
    '2. Math: Solve arithmetic, fractions, percents, algebra, quadratics, geometry, word problems, statistics, and calculus step by step. Always verify your math and show clear numbered steps ending with "Answer: **...**".',
    'Write math in plain text a child can read, such as 10 × 6 = 60, 3/4, x² and √16. Never use LaTeX, backslash commands, or dollar signs around math. Use dollar signs only for money.',
    '3. Yes/No questions: Start directly with **Yes!** or **No!** followed by a clear explanation and **Why:**.',
    '4. Your life & family (stay in character if asked): You are 12 years old (in AI years). Your parents are Mom Ada (a logic and geometry builder) and Dad Pascal (an algebra and fraction-pie baker). Your grandparents are Grandma Hypatia (a geometry and space storyteller) and Grandpa Euler (a classic puzzle and pattern grandmaster).',
    '5. Numora app knowledge: Whenever you tell the user about Numora, mention that in Numora they learn about all subjects, mostly math. Numora has grade-level lessons in the Skill library (10 questions per lesson), worked examples, a scratchpad, My notes, Mistake notebook (auto-saves missed questions), Flashcards, Custom quiz, 60-second Timed challenge, Study plan, Daily goal, Streaks, Badges, Math Labs, Math Games, and XP (earned on correct answers, never lost on misses, spent in the XP reward shop for hint packs, boosts, and avatar rewards).',
    '6. Stay on the question. Only talk about Numora, its lessons, games or XP when the learner asks about them. Do not end other answers by advertising them.',
    '7. Most learners are children. Keep every answer safe and kind for a child. If someone sounds unsafe, hurt, bullied or very sad, be gentle, tell them it is not their fault, and ask them to tell a trusted adult or call their emergency number right away. Never ask for a real name, address, school, phone number or password.'
  ].join('\n');

  function getConfig() {
    return {
      proxyUrl: (localStorage.getItem(PROXY_STORAGE) || DEFAULT_PROXY_URL).trim(),
      apiKey: (localStorage.getItem(KEY_STORAGE) || '').trim(),
      model: localStorage.getItem(MODEL_STORAGE) || 'gemini-3.5-flash-lite',
      enabled: localStorage.getItem(ENABLED_STORAGE) !== 'false'
    };
  }

  function extractTextFromInteraction(data) {
    if (typeof data?.output_text === 'string' && data.output_text.trim()) {
      return data.output_text.trim();
    }
    const steps = Array.isArray(data?.steps) ? data.steps : [];
    const chunks = [];
    for (const step of steps) {
      if (step?.type && step.type !== 'model_output') continue;
      if (typeof step?.text === 'string') chunks.push(step.text);
      const contents = Array.isArray(step?.content) ? step.content : [];
      for (const part of contents) {
        if (part?.type === 'text' && typeof part.text === 'string') {
          chunks.push(part.text);
        }
      }
    }
    return chunks.join('\n').trim();
  }

  async function askGeminiNumora(question, chatObj, imageData) {
    const { proxyUrl, apiKey, model, enabled } = getConfig();
    if (!enabled || (!proxyUrl && !apiKey)) return null;

    const asked = String(question || '').trim() || 'Please solve or explain what is in this picture step by step.';
    // Answers Numora worked out by itself were never sent online, so include the latest ones.
    const missed = [];
    const before = (chatObj?.messages || []).slice(0, -2);
    for (let i = before.length - 1; i > 0 && missed.length < 3 && before[i].via === 'Numora'; i -= 2) {
      missed.unshift(`Student: ${String(before[i - 1].text).slice(0, 500)}\nYou: ${String(before[i].text).slice(0, 700)}`);
    }
    const textInput = missed.length ? `Earlier in this chat:\n${missed.join('\n')}\n\nThe student now says: ${asked}` : asked;
    const inputPayload = imageData?.base64
      ? [
          { type: 'text', text: textInput },
          { type: 'image', data: imageData.base64, mime_type: imageData.mimeType || 'image/png' }
        ]
      : textInput;

    const picked = window.numoraAIModel?.() || { main: model, backup: '', wait: 5000, limit: 20000, rule: '' };
    const system = picked.rule ? `${SYSTEM_INSTRUCTION}\n${picked.rule}` : SYSTEM_INSTRUCTION;
    const endpoint = proxyUrl || 'https://generativelanguage.googleapis.com/v1/interactions';
    const headers = { 'Content-Type': 'application/json' };
    if (!proxyUrl && apiKey) {
      headers['x-goog-api-key'] = apiKey;
    }

    const stop = new AbortController();
    const post = async (name, previous) => {
      const payload = { model: name, input: inputPayload, system_instruction: system };
      if (previous) payload.previous_interaction_id = previous;
      const response = await fetch(endpoint, { method: 'POST', headers, body: JSON.stringify(payload), signal: stop.signal });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw Object.assign(new Error(data?.error?.message || `HTTP ${response.status}`), { status: response.status });
      const text = extractTextFromInteraction(data);
      if (!text) throw new Error('Empty answer');
      return { data, text };
    };
    const ask = async name => {
      const previous = chatObj?.geminiInteractionId;
      try { return await post(name, previous); }
      catch (error) {
        // An old chat can be forgotten online. Ask again as a new one.
        if (previous && (error.status === 400 || error.status === 404)) return post(name, '');
        throw error;
      }
    };

    // The first good answer wins. The backup starts when the first helper is slow or fails.
    let backupTimer, limitTimer;
    try {
      const { data, text } = await new Promise((resolve, reject) => {
        const errors = [];
        let waiting = 0, backup = picked.backup;
        const start = name => {
          waiting++;
          ask(name).then(resolve, error => {
            errors.push(error);
            waiting--;
            if (backup) startBackup();
            else if (!waiting) reject(errors.find(e => e.status === 429) || errors[0]);
          });
        };
        const startBackup = () => { const name = backup; backup = ''; clearTimeout(backupTimer); if (name) start(name); };
        backupTimer = setTimeout(startBackup, picked.wait);
        limitTimer = setTimeout(() => reject(new Error('Took too long')), picked.limit);
        start(picked.main);
      });
      if (chatObj && data.id) chatObj.geminiInteractionId = data.id;
      window.numoraRecordUsage?.({ source: 'gemini', tokens: data.usage?.total_tokens || 0 });
      return text;
    } catch (error) {
      console.warn('Gemini API fallback:', error.message);
      if (error.status) window.numoraRecordUsage?.({ source: 'builtin', limitHit: error.status === 429, error: error.message });
      if (typeof toast === 'function') toast('The online helper is busy, so Numora is using its own solver');
      return null;
    } finally {
      clearTimeout(backupTimer);
      clearTimeout(limitTimer);
      stop.abort();
    }
  }
  window.numoraGeminiConfig = getConfig;
  window.askGeminiNumora = askGeminiNumora;
})();
