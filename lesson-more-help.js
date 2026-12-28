// Two helpers under a lesson question: a picture of the math, and (after a miss)
// another question of the same kind with new numbers.
(() => {
  const content = document.querySelector('#app-content');
  if (!content) return;
  const say = (en, es) => (localStorage.getItem('numoraLanguage') === 'es'
    ? es.replace(/\b1 puntos (azul|naranja)(?:e?s)\b/g, '1 punto $1').replace(/\b1 puntos\b/g, '1 punto').replace(/\b1 filas\b/g, '1 fila')
    : en.replace(/\b1 ((?:blue |orange )?dot|row|square|hundred|ten|one|big number)s\b/g, '1 $1'));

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
    if (end < 0 || hops > 20 || !hops) return null;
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

  function sizesPicture(...numbers) {
    if (Math.max(...numbers) > 20) return null;
    return picture(say(`Rows of dots: ${numbers.join(', ')}`, `Filas de puntos: ${numbers.join(', ')}`), `<span class="lmh-two">${numbers.map((n, i) => `<b>${n}</b>${dots(n, () => (i % 2 ? 'b' : 'a'))}`).join('')}</span>`,
      say('Fewer dots means a smaller number. Which row has the fewest?', 'Menos puntos es un número más pequeño. ¿Qué fila tiene menos?'));
  }
  function pairsPicture(limit) {
    if (limit > 60) return null;
    return picture(say(`The numbers from 1 to ${limit} in pairs`, `Los números del 1 al ${limit} en parejas`), `<span class="lmh-pairs">${Array.from({ length: Math.floor(limit / 2) }, (_, i) => `<span>${2 * i + 1} <b>${2 * i + 2}</b></span>`).join('')}</span>`,
      say('Put the numbers in pairs. Each pair has one even number, the one in orange. How many are there?', 'Pon los números en parejas. Cada pareja tiene un número par, el naranja. ¿Cuántos hay?'));
  }
  function buildPicture(h, t, o) {
    if (h > 9 || t > 9 || o > 9) return null;
    return picture(say(`${h} hundreds, ${t} tens and ${o} ones`, `${h} centenas, ${t} decenas y ${o} unidades`), `<span class="lmh-blocks">${'<i class="h"></i>'.repeat(h)}${'<i class="t"></i>'.repeat(t)}${'<i class="o"></i>'.repeat(o)}</span>`,
      say('A big square is 100, a stick is 10 and a small square is 1. Count the big squares first, then the sticks, then the small squares.', 'Un cuadrado grande es 100, una barra es 10 y un cuadrado pequeño es 1. Cuenta primero los cuadrados grandes, luego las barras y luego los pequeños.'));
  }
  function againPicture(sum) {
    const parts = String(sum).split(' + ').map(Number);
    return parts.every(part => part === parts[0]) ? timesPicture(parts.length, parts[0]) : null;
  }
  function rulerPicture(start, end) {
    if (end > 24 || start >= end) return null;
    const to = end + 1, gap = 280 / to, x = n => (10 + n * gap).toFixed(1);
    return picture(say(`A ruler with a leaf from ${start} cm to ${end} cm`, `Una regla con una hoja desde ${start} cm hasta ${end} cm`),
      `<svg class="lmh-svg ruler" viewBox="0 0 300 78"><path class="a" d="M${x(start)} 18 Q${x((start + end) / 2)} -8 ${x(end)} 18 Q${x((start + end) / 2)} 44 ${x(start)} 18 Z"/><rect x="4" y="38" width="292" height="36" rx="4"/>${Array.from({ length: to + 1 }, (_, n) => `<line x1="${x(n)}" y1="38" x2="${x(n)}" y2="50"/><text x="${x(n)}" y="66">${n}</text>`).join('')}</svg>`,
      say(`The leaf doesn’t start at 0. Count the spaces from ${start} to ${end}.`, `La hoja no empieza en 0. Cuenta los espacios desde ${start} hasta ${end}.`));
  }
  function samePicture(a, whole, parts) {
    if (a > whole || whole > 24 || parts > 48) return null;
    return picture(say(`A bar showing ${a}/${whole} above an empty bar with ${parts} parts`, `Una barra con ${a}/${whole} sobre una barra vacía de ${parts} partes`), `<b>${a}/${whole}</b>${bar(whole, i => (i < a ? 'a' : ''))}<b>?/${parts}</b>${bar(parts, () => '')}`,
      say('Both bars are the same size. How many small parts fit under the blue?', 'Las dos barras son del mismo tamaño. ¿Cuántas partes pequeñas caben debajo del azul?'));
  }
  function leftPicture(a, b) {
    if (!b || b > 12 || a > 120) return null;
    const full = a - a % b;
    return picture(say(`${a} dots in rows of ${b}`, `${a} puntos en filas de ${b}`), dots(a, i => (i < full ? 'a' : 'b'), b),
      say(`${a} dots in rows of ${b}. Blue rows are full. The remainder is what doesn’t fill a row.`, `${a} puntos en filas de ${b}. Las filas azules están completas. El residuo es lo que no llena una fila.`));
  }
  function stringPicture(count, part) {
    if (count > 32 || part > 8) return null;
    return picture(say(`${count} pieces, each 1/${part} inch`, `${count} trozos, cada uno de 1/${part} de pulgada`), `<span class="lmh-pairs">${Array.from({ length: count }, () => `<span>1/${part}</span>`).join('')}</span>`,
      say(`${part} of these pieces make 1 whole inch. How many whole inches can you make?`, `${part} de estos trozos forman 1 pulgada entera. ¿Cuántas pulgadas enteras puedes formar?`));
  }
  function multiplesPicture(base, over) {
    const count = Math.floor(over / base) + 2;
    if (count > 14) return null;
    const list = Array.from({ length: count }, (_, i) => base * (i + 1));
    return picture(list.join(', '), `<span class="lmh-boxes lmh-steps">${list.map(n => `<b class="a">${n}</b>`).join('')}</span>`,
      say(`These are multiples of ${base}. Which is the first one bigger than ${over}?`, `Estos son múltiplos de ${base}. ¿Cuál es el primero mayor que ${over}?`));
  }
  function decimalPicture(one, two) {
    const parts = [one, two].map(text => Math.round(Number(text) * 100));
    if (parts.some((n, i) => n > 100 || Math.abs(n / 100 - Number([one, two][i])) > 1e-9)) return null;
    return picture(say(`Two squares of 100 parts: ${parts[0]} colored and ${parts[1]} colored`, `Dos cuadrados de 100 partes: ${parts[0]} con color y ${parts[1]} con color`), `<span class="lmh-boxes">${parts.map((n, i) => `<span class="lmh-hundred"><strong>${[one, two][i]}</strong><span>${Array.from({ length: 100 }, (_, k) => `<i class="${k < n ? (i ? 'b' : 'a') : ''}"></i>`).join('')}</span></span>`).join('')}</span>`,
      say('Each big square is 1 whole cut into 100 parts. Which one has more colored in?', 'Cada cuadrado grande es 1 entero dividido en 100 partes. ¿Cuál tiene más partes con color?'));
  }

  // A clock face. The short hand moves a little past the hour as the minutes go by.
  function clock(hour, minute) {
    const hand = (turn, long, wide) => { const a = turn * Math.PI * 2; return `<line x1="50" y1="50" x2="${(50 + long * Math.sin(a)).toFixed(1)}" y2="${(50 - long * Math.cos(a)).toFixed(1)}" stroke-width="${wide}"/>`; };
    const numbers = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) / 12 * Math.PI * 2; return `<text x="${(50 + 37 * Math.sin(a)).toFixed(1)}" y="${(50 - 37 * Math.cos(a) + 3.5).toFixed(1)}">${i + 1}</text>`; }).join('');
    return `<svg class="lmh-svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47"/>${numbers}<g class="a">${hand((hour % 12 + minute / 60) / 12, 21, 5)}</g><g class="b">${hand(minute / 60, 30, 3)}</g></svg>`;
  }
  const timeText = (hour, minute) => `${hour}:${String(minute).padStart(2, '0')}`;
  function laterPicture(hour, minute, more, unit) {
    return picture(say(`A clock showing ${timeText(hour, minute)}`, `Un reloj que marca las ${timeText(hour, minute)}`), clock(hour, minute),
      /hour/.test(unit) ? say(`The clock shows ${timeText(hour, minute)}. Move the short blue hand ahead ${more} big numbers.`, `El reloj marca las ${timeText(hour, minute)}. Avanza la aguja corta azul ${more} ${more === 1 ? 'número grande' : 'números grandes'}.`)
        : say(`The clock shows ${timeText(hour, minute)}. ${more} minutes is ${more / 5} big numbers for the long orange hand.`, `El reloj marca las ${timeText(hour, minute)}. ${more} minutos son ${more / 5} números grandes para la aguja larga naranja.`));
  }
  function betweenPicture(h1, m1, h2, m2) {
    return picture(say(`Two clocks, showing ${timeText(h1, m1)} and ${timeText(h2, m2)}`, `Dos relojes, con las ${timeText(h1, m1)} y las ${timeText(h2, m2)}`), `<span class="lmh-boxes">${clock(h1, m1)}${clock(h2, m2)}</span>`,
      say('Count by 5s as the long orange hand moves from one big number to the next. All the way around is 60 minutes.', 'Cuenta de 5 en 5 mientras la aguja larga naranja pasa de un número grande al siguiente. Una vuelta entera son 60 minutos.'));
  }
  function coinPicture(quarters, dimes) {
    if (quarters + dimes > 20) return null;
    return picture(say(`Coins: ${quarters} of 25 cents and ${dimes} of 10 cents`, `Monedas: ${quarters} de 25 centavos y ${dimes} de 10 centavos`), `<span class="lmh-boxes">${'<i class="lmh-coin">25¢</i>'.repeat(quarters)}${'<i class="lmh-coin small">10¢</i>'.repeat(dimes)}</span>`,
      say('Count the big coins by 25, then keep counting by 10 for the small ones.', 'Cuenta las monedas grandes de 25 en 25 y luego sigue de 10 en 10 con las pequeñas.'));
  }
  const drawing = points => `<svg class="lmh-svg" viewBox="0 0 100 100"><polygon class="a" points="${points}"/></svg>`;
  // A shape with equal sides. The flat side is at the bottom.
  const regular = sides => drawing(Array.from({ length: sides }, (_, i) => { const a = Math.PI + (i + .5) / sides * Math.PI * 2; return `${(50 + 44 * Math.sin(a)).toFixed(1)},${(50 - 44 * Math.cos(a)).toFixed(1)}`; }).join(' '));
  const SIDES = { triangle: 3, square: 4, pentagon: 5, hexagon: 6, heptagon: 7, octagon: 8, nonagon: 9, decagon: 10 };
  function shapePicture(count, name) {
    if (!SIDES[name] || count > 8) return null;
    return picture(say(`A drawing of ${count} ${name}${count === 1 ? '' : 's'}`, 'Un dibujo de la figura'), `<span class="lmh-boxes">${regular(SIDES[name]).repeat(count)}</span>`, say('Touch each side as you count it.', 'Toca cada lado mientras lo cuentas.'));
  }
  function foldPicture(name) {
    const sides = SIDES[(name.match(/^(?:a|an) (?:regular |equilateral )?(\w+)(?: \(\d+ sides\))?$/) || [])[1]];
    const art = sides ? regular(sides) : /^a rectangle/.test(name) ? drawing('6,25 94,25 94,75 6,75') : /^an isosceles/.test(name) ? drawing('50,6 74,94 26,94') : '';
    return art && picture(say(`A drawing of ${name}`, 'Un dibujo de la figura'), art, say('Pretend it’s paper. How many ways can you fold it so both halves match?', 'Imagina que es de papel. ¿De cuántas formas puedes doblarla para que las mitades coincidan?'));
  }
  function thingsPicture(one, two, a, b) {
    if (a + b > 40) return null;
    return picture(`${a} ${one}, ${b} ${two}`, `<span class="lmh-things">${one.repeat(a)}<br>${two.repeat(b)}</span>`, say('Count only the ones the question asks about.', 'Cuenta solo los que pide la pregunta.'));
  }
  function patternPicture(list) {
    const parts = list.split(',').map(part => part.trim());
    return picture(say(`Number boxes: ${parts.join(', ').replace('?', 'empty')}`, `Cajas con números: ${parts.join(', ').replace('?', 'vacía')}`), `<span class="lmh-boxes lmh-steps">${parts.map(part => `<b class="${part === '?' ? 'b' : 'a'}">${part}</b>`).join('')}</span>`,
      say('How much bigger is each box than the one before it? Do the same to fill the empty box.', '¿Cuánto aumenta cada caja respecto a la anterior? Haz lo mismo para llenar la caja vacía.'));
  }
  function anglePicture(angle) {
    if (angle < 15 || angle > 165) return null;
    const a = angle * Math.PI / 180, at = (r, turn) => `${(100 + r * Math.cos(turn)).toFixed(1)}`, up = (r, turn) => `${(100 - r * Math.sin(turn)).toFixed(1)}`, rest = (a + Math.PI) / 2;
    return picture(say(`A straight line cut into an angle of ${angle} degrees and another angle`, `Una línea recta dividida en un ángulo de ${angle} grados y otro ángulo`),
      `<svg class="lmh-svg wide" viewBox="0 0 200 112"><path class="a" d="M100 100 L136 100 A36 36 0 0 0 ${at(36, a)} ${up(36, a)} Z"/><path class="b" d="M100 100 L${at(28, a)} ${up(28, a)} A28 28 0 0 0 72 100 Z"/><line x1="8" y1="100" x2="192" y2="100" stroke-width="3"/><line x1="100" y1="100" x2="${at(88, a)}" y2="${up(88, a)}" stroke-width="3"/><text x="${at(54, a / 2)}" y="${up(54, a / 2)}">${angle}°</text><text x="${at(46, rest)}" y="${up(46, rest)}">?</text></svg>`,
      say('The blue and orange angles together make a straight line, and that is 180°.', 'Los ángulos azul y naranja juntos forman una línea recta, que mide 180°.'));
  }
  function trianglePicture(base, height) {
    return picture(say(`A triangle with base ${base} and height ${height}, inside a rectangle`, `Un triángulo de base ${base} y altura ${height}, dentro de un rectángulo`),
      `<svg class="lmh-svg wide" viewBox="0 0 200 124"><rect x="30" y="8" width="130" height="90" stroke-dasharray="5 4"/><polygon class="a" points="30,98 160,98 75,8"/><line x1="75" y1="8" x2="75" y2="98" stroke-width="2" stroke-dasharray="4 3"/><text x="95" y="117">${base}</text><text x="86" y="66">${height}</text></svg>`,
      say('The triangle fills half of the rectangle around it.', 'El triángulo ocupa la mitad del rectángulo que lo rodea.'));
  }

  // Each kind of question with the picture that fits it. The numbers come from the brackets.
  const KINDS = [
    [/^It is (\d+):(\d\d)\. What time will it be in (\d+) (hours?|minutes)\?/, laterPicture],
    [/^How many minutes pass from (\d+):(\d\d) to (\d+):(\d\d)\?/, betweenPicture],
    [/^You have (\d+) quarters? and (\d+) dimes?\. How many cents/, coinPicture],
    [/^A picture has (\d+) (\w+?)s?\. How many sides/, shapePicture],
    [/^How many lines of symmetry does (.+) have\?$/, foldPicture],
    [/^A box has (\d+) apples? and (\d+) balls?\. You put only/, (a, b) => thingsPicture('🍎', '⚽', a, b)],
    [/^There are (\d+) red blocks? and (\d+) blue blocks?\. You sort/, (a, b) => thingsPicture('🟥', '🟦', a, b)],
    [/(?:next|missing|^Count by \d+s): ((?:(?:\d+|\?), )+(?:\d+|\?))$/, patternPicture],
    [/^A straight angle is 180°\. One angle is (\d+)°/, anglePicture],
    [/^A triangle has base (\d+) and height (\d+)\. What is its area/, trianglePicture],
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
    [/^What number goes with (\d+) to make (\d+)\?/, (part, total) => (part ? takePicture(total, part) : picture(say(`${total} dots`, `${total} puntos`), dots(total, () => 'a'), say(`You have 0. Here are the ${total} dots you need. Count them.`, `Tienes 0. Aquí están los ${total} puntos que necesitas. Cuéntalos.`)))],
    [/^Sort from smallest to biggest: (\d+), (\d+), (\d+)\./, sizesPicture],
    [/^How many even numbers are there from 1 through (\d+)\?/, pairsPicture],
    [/^What number has (\d+) hundreds?, (\d+) tens? and (\d+) ones?\?/, buildPicture],
    [/^What is (\d+(?: \+ \d+){2,})\?/, againPicture],
    [/^A \w+ starts at (\d+) cm on a ruler and ends at (\d+) cm\./, rulerPicture],
    [/^Complete the equivalent fraction: (\d+)\/(\d+) = \?\/(\d+)\./, samePicture],
    [/^What is the remainder when (\d+) is divided by (\d+)\?/, leftPicture],
    [/^A line plot shows (\d+) pieces of string that are each 1\/(\d+) inch long\./, stringPicture],
    [/^What is the least positive multiple of (\d+) that is greater than (\d+)\?/, multiplesPicture],
    [/^Which decimal is greater: (\d*\.\d+) or (\d*\.\d+)\?/, decimalPicture],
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
      const art = found && draw(...found.slice(1).map(part => (/^\d+$/.test(part) ? Number(part) : part)));
      if (art) return art;
    }
    return window.numoraHighPicture?.(prompt) || null;
  }
  const prompt = () => (typeof currentQuestion === 'object' && currentQuestion ? String(currentQuestion.prompt || '') : '');
  const inLesson = () => content.querySelector('.practice-shell .explain') && !content.querySelector('[data-challenge-time]');

  // "Show less" hides the extra tools under a question. The choice is kept for every lesson.
  const isLess = () => localStorage.getItem('numoraLessonLess') === 'true';
  function nameLess() {
    const button = content.querySelector('[data-lmh="less"]');
    if (!button) return;
    button.textContent = isLess() ? say('Show more ▾', 'Mostrar más ▾') : say('Show less ▴', 'Mostrar menos ▴');
    button.setAttribute('aria-expanded', String(!isLess()));
  }
  function addRow() {
    if (!inLesson() || content.querySelector('.lmh')) return;
    const box = document.createElement('div');
    box.className = 'lmh';
    box.innerHTML = `<div class="lmh-row">${pictureFor(prompt()) ? `<button type="button" class="secondary-btn" data-lmh="picture" aria-expanded="false">🎨 ${say('Show me a picture', 'Muéstrame un dibujo')}</button>` : ''}</div><div class="lmh-picture" hidden></div>`;
    content.querySelector('.practice-shell .explain').after(box);
    const less = document.createElement('div');
    less.className = 'lmh-row lmh-less';
    less.innerHTML = '<button type="button" class="secondary-btn" data-lmh="less"></button>';
    content.querySelector('.practice-shell .practice-controls').after(less);
    nameLess();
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
    } else if (what === 'less') {
      const y = event.target.getBoundingClientRect().top;
      localStorage.setItem('numoraLessonLess', String(!isLess()));
      document.body.dataset.lessonLess = String(isLess());
      nameLess();
      // Keep the button under the finger when the page gets shorter or longer.
      window.scrollBy({ top: event.target.getBoundingClientRect().top - y, behavior: 'instant' });
      if (typeof saveCurrentAccountProgress === 'function') saveCurrentAccountProgress();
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
