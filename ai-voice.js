(() => {
  const voiceBtn = document.getElementById('voiceBtn');
  const voiceBar = document.getElementById('voiceBar');
  const voiceStatus = document.getElementById('voiceStatus');
  const voicePauseBtn = document.getElementById('voicePauseBtn');
  const voiceStopBtn = document.getElementById('voiceStopBtn');
  const questionInput = document.getElementById('question');
  const sendBtn = document.getElementById('sendBtn');

  if (!voiceBtn || !voiceBar || !questionInput) return;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let state = 'idle'; // 'idle' | 'listening' | 'paused'
  let userPaused = false;
  let fatalError = false;
  let restartTimer = null;
  let baseText = '';

  function showBar(mode, message, showControls = true) {
    voiceBar.classList.remove('hidden', 'paused', 'info');
    if (mode === 'paused') voiceBar.classList.add('paused');
    if (mode === 'info') voiceBar.classList.add('info');
    voiceStatus.textContent = message;
    voicePauseBtn.classList.toggle('hidden', !showControls);
    voiceStopBtn.textContent = showControls ? 'Stop' : 'Dismiss';
  }

  function updateButtons() {
    voiceBtn.classList.toggle('listening', state === 'listening');
    voiceBtn.classList.toggle('paused', state === 'paused');
    voiceBtn.textContent = state === 'listening' ? '🎙 Listening' : state === 'paused' ? '⏸ Paused' : '🎙 Voice';
    voicePauseBtn.textContent = state === 'paused' ? 'Resume' : 'Pause';
    voicePauseBtn.setAttribute('aria-pressed', String(state === 'paused'));
  }

  function normalizeSpoken(text) {
    return text.replace(/\s+/g, ' ').trim();
  }

  function startRecognition() {
    clearTimeout(restartTimer);
    if (!SpeechRecognition) {
      state = 'idle';
      updateButtons();
      showBar('info', 'Voice recognition is not supported in this browser — you don’t need a microphone, just type your question below.', false);
      if (typeof toast === 'function') toast('You can type your question — no microphone needed');
      return;
    }

    fatalError = false;
    userPaused = false;
    state = 'listening';
    updateButtons();
    showBar('listening', 'Starting microphone… Speak your question, pause anytime, then press ↑ to send.', true);

    const rec = new SpeechRecognition();
    recognition = rec;
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.lang = window.numoraSettings?.voice_language || 'en-US';

    baseText = questionInput.value.trim();

    rec.onstart = () => {
      if (state !== 'listening') return;
      showBar('listening', 'Listening on your microphone… Speak your question, pause anytime, then press ↑ to send.', true);
    };

    rec.onaudiostart = () => {
      if (state !== 'listening') return;
      showBar('listening', 'Microphone active — speak your question now.', true);
    };

    rec.onspeechstart = () => {
      if (state !== 'listening') return;
      showBar('listening', 'Hearing you speak…', true);
    };

    rec.onresult = event => {
      let finalPart = '';
      let interimPart = '';
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        const transcript = res[0]?.transcript || '';
        if (res.isFinal) finalPart += transcript + ' ';
        else interimPart += transcript;
      }
      const combined = normalizeSpoken([baseText, finalPart, interimPart].filter(Boolean).join(' '));
      questionInput.value = combined;
      questionInput.dispatchEvent(new Event('input', { bubbles: true }));
      questionInput.scrollTop = questionInput.scrollHeight;
    };

    rec.onerror = event => {
      if (event.error === 'aborted') return;
      if (event.error === 'no-speech') {
        if (state === 'listening') {
          showBar('listening', 'Listening… No speech heard yet. Speak into your microphone or click Pause.', true);
        }
        return;
      }
      fatalError = true;
      state = 'idle';
      updateButtons();
      if (event.error === 'not-allowed' || event.error === 'audio-capture') {
        showBar('info', 'No microphone is active — you don’t need to use a microphone. Type your question below whenever you’re ready.', false);
        if (typeof toast === 'function') toast('No microphone needed — you can type your question');
      } else if (event.error === 'network' || event.error === 'service-not-allowed') {
        showBar('info', 'Browser speech-to-text service is unavailable here (' + event.error + ') — please type your question below (or open in Chrome/Edge).', false);
        if (typeof toast === 'function') toast('Speech service unavailable — please type your question');
      } else {
        showBar('info', 'Voice input stopped (' + event.error + ') — you can type your question below.', false);
      }
    };

    // Only pause when the user clicks Pause! If the browser ends the session naturally while still listening, keep listening.
    rec.onend = () => {
      if (recognition !== rec) return;
      if (state === 'listening' && !userPaused && !fatalError) {
        restartTimer = setTimeout(() => {
          if (state === 'listening' && !userPaused && !fatalError) {
            startRecognition();
          }
        }, 150);
      }
    };

    try {
      rec.start();
    } catch {
      fatalError = true;
      state = 'idle';
      updateButtons();
      showBar('info', 'Could not start microphone — you don’t need a microphone, just type your question below.', false);
    }
  }

  async function handleVoiceClick() {
    if (state === 'listening') {
      pauseVoice();
      return;
    }
    if (state === 'paused') {
      resumeVoice();
      return;
    }

    if (!SpeechRecognition) {
      if (navigator.mediaDevices?.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          stream.getTracks().forEach(track => track.stop());
          showBar('info', 'Microphone detected, but speech-to-text is not supported in this browser — please type your question below.', false);
        } catch {
          showBar('info', 'No microphone detected — you don’t need a microphone, just type your question below.', false);
        }
      } else {
        showBar('info', 'No microphone detected — you don’t need a microphone, just type your question below.', false);
      }
      return;
    }

    // Check mic permission/availability first if needed so the top-left prompt appears reliably
    if (navigator.mediaDevices?.getUserMedia && navigator.permissions?.query) {
      try {
        const perm = await navigator.permissions.query({ name: 'microphone' });
        if (perm.state === 'prompt') {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          stream.getTracks().forEach(track => track.stop());
        } else if (perm.state === 'denied') {
          showBar('info', 'Microphone permission is blocked — you don’t need a microphone, just type your question below (or allow mic in site settings).', false);
          return;
        }
      } catch {
        // Proceed directly to SpeechRecognition if permissions API isn't supported for microphone
      }
    }

    startRecognition();
  }

  function pauseVoice() {
    if (state !== 'listening') return;
    userPaused = true;
    state = 'paused';
    clearTimeout(restartTimer);
    try { recognition?.stop(); } catch {}
    updateButtons();
    showBar('paused', 'Paused — edit your question, click Resume to keep speaking, or press ↑ to send.', true);
  }

  function resumeVoice() {
    if (state !== 'paused') return;
    startRecognition();
  }

  function stopVoice() {
    userPaused = false;
    fatalError = false;
    state = 'idle';
    clearTimeout(restartTimer);
    const rec = recognition;
    recognition = null;
    try { rec?.stop(); } catch {}
    updateButtons();
    voiceBar.classList.add('hidden');
    questionInput.focus();
  }

  voiceBtn.addEventListener('click', handleVoiceClick);
  voicePauseBtn.addEventListener('click', () => {
    if (state === 'listening') pauseVoice();
    else if (state === 'paused') resumeVoice();
  });
  voiceStopBtn.addEventListener('click', stopVoice);

  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      if (state !== 'idle') stopVoice();
    }, true);
  }
  questionInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && state !== 'idle') {
      stopVoice();
    }
  }, true);

  // Text-to-Speech: speak the AI's answer out loud
  function formatForSpeech(text) {
    return String(text || '')
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/\*(.+?)\*/g, '$1')
      .replace(/×/g, ' times ')
      .replace(/÷/g, ' divided by ')
      .replace(/[−–]/g, ' minus ')
      .replace(/²/g, ' squared ')
      .replace(/³/g, ' cubed ')
      .replace(/√/g, ' square root of ')
      .replace(/π/g, ' pi ')
      .replace(/(\d+)\s*\/\s*(\d+)/g, '$1 over $2')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function splitSpeechChunks(text, maxLen = 170) {
    const parts = text.split(/(?<=[.!?\n])\s+/).filter(Boolean);
    const chunks = [];
    for (const part of parts) {
      if (part.length <= maxLen) {
        chunks.push(part);
      } else {
        const words = part.split(/\s+/);
        let current = '';
        for (const w of words) {
          if ((current + ' ' + w).trim().length > maxLen) {
            if (current) chunks.push(current.trim());
            current = w;
          } else {
            current = (current + ' ' + w).trim();
          }
        }
        if (current) chunks.push(current.trim());
      }
    }
    return chunks;
  }

  window.numoraSpeakAnswer = function (text) {
    if (!('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const spoken = formatForSpeech(text);
      if (!spoken) return;
      const chunks = splitSpeechChunks(spoken);
      const lang = window.numoraSettings?.voice_language || 'en-US';
      let idx = 0;
      function speakNext() {
        if (idx >= chunks.length) return;
        const utterance = new SpeechSynthesisUtterance(chunks[idx++]);
        utterance.lang = lang;
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.onend = speakNext;
        window.speechSynthesis.speak(utterance);
      }
      speakNext();
    } catch {}
  };

  window.numoraStopSpeaking = function () {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  };
})();
