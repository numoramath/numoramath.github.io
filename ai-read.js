// The "Read it to me" button on AI answers. The voice and speed come from Settings (numora-voice.js).
(() => {
  const synth = window.speechSynthesis, box = document.getElementById('messages');
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined' || !box) return;
  let reading = null; // the message being read

  // Math signs as words, so 6 × 7 = 42 is read as "6 times 7 equals 42".
  function spoken(text) {
    return text
      .replace(/```[^\n]*\n?|[*`#]|\p{Extended_Pictographic}|\uFE0F/gu, '')
      .replace(/(\d)\s*\/\s*(\d)/g, '$1 over $2')
      .replace(/×|·/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/≈/g, ' is about ')
      .replace(/≤/g, ' is less than or equal to ').replace(/≥/g, ' is greater than or equal to ')
      .replace(/ < /g, ' is less than ').replace(/ > /g, ' is greater than ')
      .replace(/\+/g, ' plus ').replace(/−/g, ' minus ').replace(/([\d)a-z])\s+-\s+(?=[\d(a-z])/g, '$1 minus ').replace(/(\d)-(?=\d)/g, '$1 minus ')
      .replace(/(^|[\s(])-(?=\d)/g, '$1negative ')
      .replace(/²/g, ' squared').replace(/³/g, ' cubed').replace(/\^/g, ' to the power of ').replace(/√/g, ' the square root of ').replace(/π/g, ' pi ')
      .replace(/[ \t]+/g, ' ').trim();
  }
  // Browsers can stop in the middle of long text, so it is read in short parts.
  function parts(text) {
    const list = [];
    for (const sentence of text.split(/\n+|(?<=\D[.!?])\s+/)) {
      let part = '';
      for (const word of sentence.trim().split(' ')) {
        if (part.length + word.length > 180) { list.push(part); part = ''; }
        part += (part && ' ') + word;
      }
      if (/[\p{L}\d]/u.test(part)) list.push(part);
    }
    return list;
  }

  const label = message => (message === reading ? '■ Stop reading' : '🔊 Read it to me');
  function show() {
    box.querySelectorAll('[data-read]').forEach(button => { button.textContent = label(active[button.dataset.read]); });
  }
  function stop() {
    if (!reading) return;
    reading = null;
    synth.cancel();
    show();
  }
  function read(message) {
    stop();
    synth.cancel();
    const list = parts(spoken(cleanMath(message.text)));
    if (!list.length) return;
    reading = message;
    const next = () => {
      if (reading !== message) return;
      if (!list.length) { reading = null; show(); return; }
      const line = new SpeechSynthesisUtterance(list.shift());
      line.onend = next;
      line.onerror = () => { if (reading === message) stop(); };
      synth.speak(line);
    };
    next();
    show();
  }

  const draw = render;
  render = function () {
    draw();
    // Opening another chat stops the reading.
    if (reading && !active.includes(reading)) stop();
    box.querySelectorAll('[data-copy]').forEach(copy => {
      const button = document.createElement('button');
      button.dataset.read = copy.dataset.copy;
      button.textContent = label(active[copy.dataset.copy]);
      copy.before(button);
    });
  };
  box.addEventListener('click', event => {
    const message = active[event.target.closest('[data-read]')?.dataset.read];
    if (!message) return;
    if (message === reading) stop(); else read(message);
  });
  document.getElementById('newChat')?.addEventListener('click', stop);
  window.addEventListener('pagehide', stop);
  if (active.length) render();
})();
