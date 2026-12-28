// The read-aloud voice. Everything Numora reads goes through speechSynthesis.speak, so the
// voice, speed and pitch from Settings are put on here, in one place.
// Saved in numoraVoiceName (a voice on this device), numoraSpeechRate and numoraVoicePitch.
(() => {
  const synth = window.speechSynthesis;
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return;
  const isEs = () => localStorage.getItem('numoraLanguage') === 'es';
  const number = (key, min, max) => { const n = Number(localStorage.getItem(key)); return n >= min && n <= max ? n : 1; };
  const language = lang => String(lang || '').slice(0, 2).toLowerCase();
  const esc = text => String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SPEEDS = [['0.5', 'Very slow', 'Muy lenta'], ['0.8', 'Slow', 'Lenta'], ['1', 'Normal', 'Normal'], ['1.2', 'Fast', 'Rápida'], ['1.5', 'Very fast', 'Muy rápida'], ['2', 'Super fast', 'Súper rápida']];

  const chosen = () => { const name = localStorage.getItem('numoraVoiceName'); return name ? synth.getVoices().find(v => v.name === name) : undefined; };
  const speak = Object.getPrototypeOf(synth).speak;
  Object.getPrototypeOf(synth).speak = function (utterance) {
    const voice = chosen();
    // An English voice can't read Spanish well, so it is only used for its own language.
    if (voice && !utterance.numoraKeepVoice && (!utterance.lang || language(utterance.lang) === language(voice.lang))) { utterance.voice = voice; utterance.lang = voice.lang; }
    utterance.rate = number('numoraSpeechRate', 0.5, 2);
    utterance.pitch = number('numoraVoicePitch', 0.5, 2);
    return speak.call(this, utterance);
  };

  // "Microsoft Ava Online (Natural) - English (United States)" is shown as "Ava".
  const shortName = name => name.replace(/^Microsoft /, '').replace(/ - .*$/, '').replace(/ Online \(Natural\)| Multilingual| Desktop/g, '').trim();
  function place(lang) {
    const region = String(lang).split(/[-_]/).pop().toUpperCase();
    try { return /^[A-Z]{2}$/.test(region) && String(lang).length > 2 ? new Intl.DisplayNames([isEs() ? 'es' : 'en'], { type: 'region' }).of(region) : ''; } catch { return ''; }
  }
  function voiceOptions() {
    const saved = localStorage.getItem('numoraVoiceName') || '', want = isEs() ? 'es' : 'en', home = isEs() ? 'ES' : 'US';
    const groups = new Map();
    synth.getVoices().filter(v => language(v.lang) === want).forEach(v => {
      const key = place(v.lang) || (isEs() ? 'Otras' : 'Other'), group = groups.get(key) || { home: v.lang.toUpperCase().endsWith(home), list: [] };
      const same = group.list.filter(x => x.base === shortName(v.name)).length;
      group.list.push({ name: v.name, base: shortName(v.name), label: shortName(v.name) + (same ? ` ${same + 1}` : '') });
      groups.set(key, group);
    });
    const sorted = [...groups].sort((a, b) => b[1].home - a[1].home || a[0].localeCompare(b[0]));
    return `<option value="">${isEs() ? 'Voz normal' : 'Normal voice'}</option>${sorted.map(([name, group]) => `<optgroup label="${esc(name)}">${group.list.map(v => `<option value="${esc(v.name)}" ${v.name === saved ? 'selected' : ''}>${esc(v.label)}</option>`).join('')}</optgroup>`).join('')}`;
  }
  function speedOptions() {
    const now = String(number('numoraSpeechRate', 0.5, 2));
    return SPEEDS.map(([value, en, es]) => `<option value="${value}" ${value === now ? 'selected' : ''}>${isEs() ? es : en} (${value}×)</option>`).join('');
  }
  // Says one line, so a new voice or speed is heard right away.
  function sample() {
    synth.cancel();
    const line = new SpeechSynthesisUtterance(isEs() ? 'Hola, así voy a leer tus preguntas.' : 'Hello! This is how I will read your questions.');
    line.lang = isEs() ? 'es-ES' : 'en-US';
    synth.speak(line);
  }

  // Browsers load their voices a moment after the page opens.
  synth.addEventListener?.('voiceschanged', () => { const box = document.querySelector('[data-voice-choice]'); if (box) box.innerHTML = voiceOptions(); });
  synth.getVoices();
  document.addEventListener('change', event => {
    if (!event.target.matches?.('[data-voice-choice]')) return;
    localStorage.setItem('numoraVoiceName', event.target.value);
    window.saveCurrentAccountProgress?.();
    sample();
    window.showToast?.(isEs() ? 'Voz cambiada.' : 'Voice changed.');
  });
  window.addEventListener('numora:setting-changed', event => { if (event.detail?.key === 'numoraVoicePitch') sample(); });
  window.numoraVoice = { voiceOptions, speedOptions, sample };
})();