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
    '5. Numora app knowledge: Whenever you tell the user about Numora, mention that in Numora they learn about all subjects, mostly math. Numora has grade-level lessons in the Skill library (10 questions per lesson), worked examples, a scratchpad, My notes, Mistake notebook (auto-saves missed questions), Flashcards, Custom quiz, 60-second Timed challenge, Study plan, Daily goal, Streaks, Badges, Math Labs, Math Games, and XP (earned on correct answers, never lost on misses, spent in the XP reward shop for hint packs, boosts, and avatar rewards).'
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

    const textInput = String(question || '').trim() || 'Please solve or explain what is in this picture step by step.';
    const inputPayload = imageData?.base64
      ? [
          { type: 'text', text: textInput },
          { type: 'image', data: imageData.base64, mime_type: imageData.mimeType || 'image/png' }
        ]
      : textInput;

    const payload = {
      model,
      input: inputPayload,
      system_instruction: SYSTEM_INSTRUCTION
    };
    if (chatObj?.geminiInteractionId) {
      payload.previous_interaction_id = chatObj.geminiInteractionId;
    }

    const endpoint = proxyUrl || 'https://generativelanguage.googleapis.com/v1/interactions';
    const headers = { 'Content-Type': 'application/json' };
    if (!proxyUrl && apiKey) {
      headers['x-goog-api-key'] = apiKey;
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        const msg = errData?.error?.message || `HTTP ${response.status}`;
        console.warn('Gemini API fallback:', msg);
        if (window.numoraRecordUsage) {
          window.numoraRecordUsage({ source: 'builtin', limitHit: response.status === 429, error: msg });
        }
        if (typeof toast === 'function') toast('Gemini limit/key error — using built-in Numora solver');
        return null;
      }

      const data = await response.json();
      if (chatObj && data?.id) {
        chatObj.geminiInteractionId = data.id;
      }
      if (window.numoraRecordUsage) {
        window.numoraRecordUsage({ source: 'gemini', tokens: data?.usage?.total_tokens || 0 });
      }
      const text = extractTextFromInteraction(data);
      return text || null;
    } catch (error) {
      console.warn('Gemini API network fallback:', error);
      return null;
    }
  }

  window.numoraGeminiConfig = getConfig;
  window.askGeminiNumora = askGeminiNumora;
})();
