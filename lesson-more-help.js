// Two helpers under a lesson question: a picture of the math, and (after a miss)
// another question of the same kind with new numbers.
(() => {
  const content = document.querySelector('#app-content');
  if (!content) return;
  const say = (en, es) => (localStorage.getItem('numoraLanguage') === 'es'
    ? es.replace(/\b1 puntos (azul|naranja)(?:e?s)\b/g, '1 punto $1').replace(/\b1 puntos\b/g, '1 punto').replace(/\b1 filas\b/g, '1 fila')
    : en.replace(/\b1 ((?:blue |orange )?dot|row|square|hundred|ten|one)s\b/g, '1 $1'));

  // Dots in rows of ten. `color(i)` names the class for each dot.
  const dots = (count, color, wide = 10) => `<span class="lmh-dots" style="--wide:${Math.min(wide, count)}">${Array.from({ length: count }, (_, i) => `<i class="${color(i)}"></i>`).join('')}</span>`;
  const bar = (whole, color) => `<span class="lmh-bar">${Array.from({ length: whole }, (_, i) => `<i class="${color(i)}"></i>`).join('')}</span>`;
  const picture = (label, art, text) => ({ label, art, text });

  function addPicture(a, b) {
    if (!a || !b) return null;
    if (a + b > 100) return a < 1000 && b < 1000 ? blocksPicture([a, b], say('Add the ones, then the tens, then the hundreds. Ten of one kind makes one of the next.', 'Suma las unidades, luego las decenas y luego las centenas. Diez de un tipo forman una del siguiente.')) : null;
    return picture(say(`${a} blue dots and ${b} orange dots`, `${a} puntos azules y ${b} puntos naranjas`), dots(a + b, i => (i < a ? 'a' : 'b')),
      say(`${a} blue dots and ${b} orange dots. Each full row has 10. How many are there altogether?`, `${a} puntos azules y ${b} puntos naranjas. Cada fila completa tiene 10. ¿Cuántos hay en total?`));
  }
  function takePicture(a, b) {
    if (!a || !b || b > a) return null;
    if (a > 100) return a < 1000 ? blocksPicture([a, b], say('Take the second number away from the first: ones, then tens, then hundreds.', 'Resta el segundo número del primero: unidades, luego decenas y luego centenas.')) : null;
    return picture(say(`${a} dots with ${b} crossed out`, `${a} puntos con ${b} tachados`), dots(a, i => (i < a - b ? 'a' : 'x')),
      say(`Start with ${a} dots and cross out ${b}. Each full row has 10. How many are left?`, `Empieza con ${a} puntos y tacha ${b}. Cada fila completa tiene 10. ¿Cuántos quedan?`));
  }
  function timesPicture(rows, across) {
    if (!rows || !across) return null;
    if (across <= 20 && rows <= 12) {
      return picture(say(`${rows} rows with ${across} dots in each row`, `${rows} filas con ${across} puntos en cada fila`), dots(across * rows, i => (Math.floor(i / across) % 2 ? 'b' : 'a'), across),
        say(`${rows} rows with ${across} dots in each row. How many dots are there?`, `${rows} filas con ${across} puntos en cada fila. ¿Cuántos puntos hay?`));
    }
    // Too many dots to draw, so cut the bigger number into hundreds, tens and ones.
    const big = Math.max(rows, across), small = Math.min(rows, across);
    if (small > 12 || big > 999) return null;
    const pieces = [...String(big)].map((digit, i, all) => digit * 10 ** (all.length - 1 - i)).filter(Boolean);
    return picture(pieces.map(piece => `${piece} × ${small}`).join(', '), `<span class="lmh-boxes">${pieces.map((piece, i) => `<b class="${i % 2 ? 'b' : 'a'}">${piece} × ${small}</b>`).join('')}</span>`,
      pieces.length > 1 ? say(`Cut ${big} into ${pieces.join(' + ')}. Do each box, then add the boxes together.`, `Divide ${big} en ${pieces.join(' + ')}. Resuelve cada caja y luego súmalas.`) : say('Do the easy times fact first, then put the zeros back.', 'Haz primero la multiplicación fácil y luego añade los ceros.'));
  }
  function sharePicture(a, b) {
    if (!a || !b || b > 10 || a > 100 || a % b) return null;
    return picture(say(`${a} dots shared into ${b} equal groups`, `${a} puntos repartidos en ${b} grupos iguales`), `<span class="lmh-groups">${Array.from({ length: b }, (_, i) => dots(a / b, () => (i % 2 ? 'b' : 'a'), 5)).join('')}</span>`,
      say(`${a} dots shared into ${b} equal groups. How many are in one group?`, `${a} puntos repartidos en ${b} grupos iguales. ¿Cuántos hay en un grupo?`));
  }
  function comparePicture(a, b) {
    if (!a || !b || a > 50 || b > 50) return null;
    return picture(say(`${a} blue dots above ${b} orange dots`, `${a} puntos azules sobre ${b} puntos naranjas`), `<span class="lmh-two"><b>${a}</b>${dots(a, () => 'a')}<b>${b}</b>${dots(b, () => 'b')}</span>`,
      say('Look at the two groups. Which one has more dots, and how many more?', 'Mira los dos grupos. ¿Cuál tiene más puntos, y cuántos más?'));
  }
  function linePicture(start, hops, back) {
    const end = back ? start - hops : start + hops;
    if (end < 0 || hops > 12 || !hops) return null;
    const from = Math.max(0, Math.min(start, end) - 1), to = Math.max(start, end) + 1;
    const way = back ? say('left', 'la izquierda') : say('right', 'la derecha');
    return picture(say(`A number line from ${from} to ${to} with ${start} marked`, `Una recta numérica del ${from} al ${to} con el ${start} marcado`), `<span class="lmh-line">${Array.from({ length: to - from + 1 }, (_, i) => `<b class="${from + i === start ? 'here' : ''}">${from + i}</b>`).join('')}</span>`,
      say(`Put your finger on ${start}. Hop ${hops} to the ${way}. Where do you land?`, `Pon el dedo en el ${start}. Salta ${hops} hacia ${way}. ¿Dónde caes?`));
  }
  // Hundreds are big squares, tens are sticks and ones are small squares.
  function blocksPicture(numbers, text) {
    const one = n => { const [h, d, u] = String(n).padStart(3, '0').split('').map(Number); return `<span class="lmh-blocks"><b>${n}</b>${'<i class="h"></i>'.repeat(h)}${'<i class="t"></i>'.repeat(d)}${'<i class="o"></i>'.repeat(u)}</span>`; };
    const words = n => { const [h, d, u] = String(n).padStart(3, '0').split('').map(Number); return say(`${n}: ${h} hundreds, ${d} tens and ${u} ones`, `${n}: ${h} centenas, ${d} decenas y ${u} unidades`); };
    return picture(numbers.map(words).join('. '), numbers.map(one).join(''), `${say('A big square is 100, a stick is 10 and a small square is 1.', 'Un cuadrado grande es 100, una barra es 10 y un cuadrado pequeño es 1.')} ${text}`);
  }
  function areaPicture(long, wide, around) {
    if (!long || !wide || long > 20 || wide > 20) return null;
    return picture(say(`A rectangle ${long} squares long and ${wide} squares wide`, `Un rectángulo de ${long} cuadrados de largo y ${wide} de ancho`), `<span class="lmh-dots lmh-area" style="--wide:${long}">${'<i></i>'.repeat(long * wide)}</span>`,
      around ? say(`Walk all the way around the edge: ${long}, then ${wide}, then ${long}, then ${wide}.`, `Recorre todo el borde: ${long}, luego ${wide}, luego ${long}, luego ${wide}.`) : say(`There are ${wide} rows with ${long} squares in each row. How many squares are inside?`, `Hay ${wide} filas con ${long} cuadrados en cada fila. ¿Cuántos cuadrados hay dentro?`));
  }
  function partsPicture(whole, colored, crossed = 0) {
    if (!whole || whole > 24 || colored > whole || crossed > colored) return null;
    return picture(say(`A bar cut into ${whole} equal parts`, `Una barra dividida en ${whole} partes iguales`) + `, ${colored}${crossed ? ` − ${crossed}` : ''}`, bar(whole, i => (i >= colored ? '' : i >= colored - crossed ? 'x' : 'a')),
      crossed ? say(`${colored} of the ${whole} equal parts are colored. Cross out ${crossed}. How many are left?`, `${colored} de las ${whole} partes iguales tienen color y se tachan ${crossed}. ¿Cuántas quedan?`) : say(`The bar has ${whole} equal parts. How many are colored in?`, `La barra tiene ${whole} partes iguales. ¿Cuántas tienen color?`));
  }

  // Each kind of question with the picture that fits it. The numbers come from the brackets.
  const KINDS = [
    [/^(?:What is|[^:]+: solve) (\d+) \+ (\d+)[?.]$/, addPicture],
    [/^(?:What is|[^:]+: solve) (\d+) [−-] (\d+)[?.]$/, takePicture],
    [/^(?:What is|[^:]+: solve) (\d+) × (\d+)[?.]$/, (a, b) => timesPicture(Math.min(a, b), Math.max(a, b))],
    [/^(?:What is|[^:]+: solve) (\d+) ÷ (\d+)[?.]$/, sharePicture],
    [/^You have (\d+) \w+\. A friend gives you (\d+) more\. How many/, addPicture],
    [/^A class reads (\d+) pages on Monday and (\d+) pages on Tuesday\. How many/, addPicture],
    [/^A chart shows (\d+) \w+ and (\d+) \w+\. How many pets/, addPicture],
    [/^(\d+) birds? (?:is|are) in a tree\. (\d+) more birds? lands?\. How many/, addPicture],
    [/^There are (\d+) ducks\. (\d+) (?:is|are) inside the pond\. The rest are outside\. How many are outside/, takePicture],
    [/^A number bond has a total of (\d+)\. One part is (\d+)\. What is the missing part/, takePicture],
    [/^A group needs (\d+) blocks\. You have (\d+)\. How many more/, takePicture],
    [/^What number goes with (\d+) to make (\d+)\?/, (part, total) => takePicture(total, part)],
    [/^\w+ has \$(\d+)\. \w+ buys [\w ]+ for \$(\d+)\. How many dollars/, takePicture],
    [/^There are (\d+) \w+ with (\d+) \w+ in each \w+\. How many/, timesPicture],
    [/^An array has (\d+) rows with (\d+) dots in each row/, timesPicture],
    [/^Which (?:number )?is (?:bigger|greater): (\d+) or (\d+)\?$/, comparePicture],
    [/^A \w+ is (\d+) (?:blocks|cm) long(?: and (?:another|a \w+) is |\. A \w+ is )(\d+) (?:blocks|cm) long\. How many/, comparePicture],
    [/^\w+ has (\d+) \w+\. \w+ has (\d+) \w+\. How many (?:fewer|more)/, comparePicture],
    [/^A graph shows (\d+) \w+ and (\d+) \w+\. How many more/, comparePicture],
    [/^What number comes (?:just )?after (\d+)\?/, n => linePicture(n, 1, false)],
    [/^What number comes (?:just )?before (\d+)\?/, n => linePicture(n, 1, true)],
    [/^A \w+ starts at (\d+)(?: on a number line)? and (?:moves|hops) (\d+) (?:steps?|spaces?) (?:to the right|forward)/, (n, hops) => linePicture(n, hops, false)],
    [/^You are at (\d+) on a number line\. Move (\d+) steps? to the right/, (n, hops) => linePicture(n, hops, false)],
    [/^You are at (\d+) on a number line\. Move (\d+) steps? to the left/, (n, hops) => linePicture(n, hops, true)],
    [/^(?:How many (?:tens|ones) are in|In) (?:the ones place of )?(\d{2,3})(?:\?|, what is the value of the (?:hundreds|tens|ones) digit)/, n => blocksPicture([n], '')],
    [/^A rectangle is (\d+) units long and (\d+) units wide\. What is its area/, areaPicture],
    [/^A rectangle is (\d+) units long and (\d+) units wide\. What is its perimeter/, (a, b) => areaPicture(a, b, true)],
    [/^A garden is (\d+) m long and (\d+) m wide\. How many meters of fence/, (a, b) => areaPicture(a, b, true)],
    [/^A shape is split into (\d+) equal parts\. (\d+) parts? (?:is|are) shaded/, (whole, colored) => partsPicture(whole, colored)],
    [/^What is (\d+)\/(\d+) − (\d+)\/(\d+)\?/, (a, whole, b, other) => (whole === other ? partsPicture(whole, a, b) : null)],
    [/^What is (\d+)\/(\d+) \+ (\d+)\/(\d+)\?/, (a, whole, b, other) => (whole !== other || whole > 24 || a + b > whole ? null
      : picture(say(`A bar cut into ${whole} equal parts, with ${a} blue and ${b} orange`, `Una barra dividida en ${whole} partes iguales, con ${a} azules y ${b} naranjas`), bar(whole, i => (i < a ? 'a' : i < a + b ? 'b' : '')),
        say(`The bar has ${whole} equal parts. How many are colored in?`, `La barra tiene ${whole} partes iguales. ¿Cuántas tienen color?`)))],
    [/^Which fraction is greater: (\d+)\/(\d+) or (\d+)\/(\d+)\?/, (a, whole, b, other) => (whole > 24 || other > 24 || a > whole || b > other ? null
      : picture(say(`Two bars, one showing ${a}/${whole} and one showing ${b}/${other}`, `Dos barras, una con ${a}/${whole} y otra con ${b}/${other}`), `<b>${a}/${whole}</b>${bar(whole, i => (i < a ? 'a' : ''))}<b>${b}/${other}</b>${bar(other, i => (i < b ? 'b' : ''))}`,
        say('Both bars are the same size. Which one has more colored in?', 'Las dos barras son del mismo tamaño. ¿Cuál tiene más parte con color?')))],
  ];
  // The picture for a question, or null when there isn't a good one.
  function pictureFor(prompt) {
    for (const [pattern, draw] of KINDS) {
      const found = String(prompt || '').match(pattern);
      if (found) return draw(...found.slice(1).map(Number));
    }
    return null;
  }
  const prompt = () => (typeof currentQuestion === 'object' && currentQuestion ? String(currentQuestion.prompt || '') : '');
  const inLesson = () => content.querySelector('.practice-shell .explain') && !content.querySelector('[data-challenge-time]');

  function addRow() {
    if (!inLesson() || content.querySelector('.lmh')) return;
    const box = document.createElement('div');
    box.className = 'lmh';
    box.innerHTML = `<div class="lmh-row">${pictureFor(prompt()) ? `<button type="button" class="secondary-btn" data-lmh="picture" aria-expanded="false">🎨 ${say('Show me a picture', 'Muéstrame un dibujo')}</button>` : ''}</div><div class="lmh-picture" hidden></div>`;
    content.querySelector('.practice-shell .explain').after(box);
  }

  // The "one like this" button comes after a miss and stays until the next question.
  function addLikeButton() {
    const row = content.querySelector('.lmh-row');
    if (!row || row.querySelector('[data-lmh="like"]') || !window.questionLikeThis?.(prompt())) return;
    row.insertAdjacentHTML('beforeend', `<button type="button" class="secondary-btn" data-lmh="like">🔁 ${say('Give me one like this', 'Dame una parecida')}</button>`);
  }

  content.addEventListener('click', event => {
    const what = event.target.closest?.('[data-lmh]')?.dataset.lmh;
    if (what === 'picture') {
      const button = event.target.closest('[data-lmh]'), box = content.querySelector('.lmh-picture');
      const now = pictureFor(prompt());
      if (box.hidden && !now) return;
      if (box.hidden) box.innerHTML = `<div role="img" aria-label="${now.label}">${now.art}</div><p>${now.text}</p>`;
      box.hidden = !box.hidden;
      button.setAttribute('aria-expanded', String(!box.hidden));
      button.textContent = `🎨 ${box.hidden ? say('Show me a picture', 'Muéstrame un dibujo') : say('Hide the picture', 'Ocultar el dibujo')}`;
      if (!box.hidden) box.scrollIntoView({ block: 'nearest' });
    } else if (what === 'like') {
      const next = window.questionLikeThis(prompt());
      if (!next) return;
      window.askQuestion(next);
      window.showToast?.(say('Same kind of question, new numbers.', 'El mismo tipo de pregunta, con otros números.'));
      const answer = content.querySelector('.practice-shell .answer-input');
      answer?.focus({ preventScroll: true });
      content.querySelector('.practice-shell .question-card h1')?.scrollIntoView({ block: 'center' });
    }
  });

  new MutationObserver(() => {
    addRow();
    const feedback = inLesson() && content.querySelector('.practice-shell .feedback');
    if (!feedback) return;
    if (feedback.classList.contains('error')) addLikeButton();
    // On the last question the only thing left is to finish the lesson.
    else if (feedback.classList.contains('success') && /Finish|Terminar|Finalizar/.test(content.querySelector('.check-btn')?.textContent || '')) content.querySelector('[data-lmh="like"]')?.remove();
  }).observe(content, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  addRow();
  window.numoraPictureFor = pictureFor;
})();
