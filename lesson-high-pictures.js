// Pictures for questions in the higher grades, drawn with the numbers from the question.
// lesson-more-help.js asks for one here when it has no picture of its own. The pictures show
// what is known and put a "?" on what to find, so they never give the answer in words.
(() => {
  const say = (en, es) => (localStorage.getItem('numoraLanguage') === 'es' ? es : en);
  const picture = (label, art, text) => ({ label, art, text });
  const r = value => Number(value.toFixed(1));
  const neat = value => String(Number(value.toFixed(2))).replace('-', '−');
  const svg = (inner, h = 124) => `<svg class="lmh-svg wide" viewBox="0 0 200 ${h}">${inner}</svg>`;
  const text = (x, y, words) => `<text x="${r(x)}" y="${r(y)}">${words}</text>`;
  const line = (x1, y1, x2, y2, c = '') => `<line class="${c}" x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}"/>`;
  const dot = (x, y, c = 'fb') => `<circle class="${c}" cx="${r(x)}" cy="${r(y)}" r="4.5"/>`;
  const boxes = (list, c = '') => `<span class="lmh-boxes ${c}">${list.map(([words, color = 'a']) => `<b class="${color}">${words}</b>`).join('')}</span>`;
  const strip = (whole, colored, c = 'a') => `<span class="lmh-bar">${Array.from({ length: whole }, (_, i) => `<i class="${i < colored ? c : ''}"></i>`).join('')}</span>`;

  /* A graph that always fits its points. `draw` gets X and Y, which turn numbers into places. */
  function graph(points, draw) {
    const axis = values => {
      let low = Math.min(0, ...values), high = Math.max(0, ...values);
      const step = [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find(size => (high - low) / size <= 6) || (high - low) / 5;
      if (low < 0) low = Math.floor(low / step) * step - step / 2;
      return { low, high: Math.floor(high / step) * step + step, step };
    };
    const x = axis(points.map(p => p[0])), y = axis(points.map(p => p[1]));
    const X = v => 26 + (v - x.low) / (x.high - x.low) * 166, Y = v => 134 - (v - y.low) / (y.high - y.low) * 124;
    let art = '';
    for (let v = Math.ceil(x.low / x.step) * x.step; v <= x.high; v += x.step) art += line(X(v), 10, X(v), 134, 'grid') + (Math.abs(v) < 1e-9 ? '' : text(X(v), Math.min(Y(0) + 13, 147), neat(v)));
    for (let v = Math.ceil(y.low / y.step) * y.step; v <= y.high; v += y.step) art += line(26, Y(v), 192, Y(v), 'grid') + (Math.abs(v) < 1e-9 ? '' : text(Math.max(X(0) - 11, 11), Y(v) + 4, neat(v)));
    art += line(26, Y(0), 192, Y(0)) + line(X(0), 10, X(0), 134);
    const curve = (rule, from, to, c = 'sa') => {
      let path = '', on = false;
      for (let i = 0; i <= 60; i++) {
        const px = from + (to - from) * i / 60, py = rule(px);
        if (py > y.high || py < y.low || px < x.low || px > x.high) { on = false; continue; }
        path += `${on ? 'L' : 'M'}${r(X(px))} ${r(Y(py))}`;
        on = true;
      }
      return `<path class="${c}" d="${path}"/>`;
    };
    return `<svg class="lmh-svg wide graph" viewBox="0 0 200 150">${art}${draw(X, Y, curve, x, y)}</svg>`;
  }
  const upDown = (X, Y, x, y) => line(X(x), Y(0), X(x), Y(y), 'sg') + line(X(0), Y(y), X(x), Y(y), 'sg');

  const pointPicture = (x, y) => picture(say(`A point at ${x}, ${y} on a graph`, `Un punto en ${x}, ${y} en una gráfica`), graph([[x, y]], (X, Y) => upDown(X, Y, x, y) + dot(X(x), Y(y))),
    say('Go straight down from the point to read x. Go straight across to the side to read y.', 'Baja recto desde el punto para leer x. Ve recto hacia el lado para leer y.'));
  // y = m x + b, with the spot for one x marked.
  const lineRule = (m, b, at, words) => picture(say(`The line y = ${neat(m)}x + ${b}`, `La recta y = ${neat(m)}x + ${b}`), graph([[at, m * at + b], [0, b]], (X, Y, curve, x) => curve(v => m * v + b, 0, x.high) + upDown(X, Y, at, m * at + b) + dot(X(at), Y(m * at + b))), words);
  const predictPicture = (m, b, x) => lineRule(m, b, x, say(`Find ${x} on the bottom line. Go up to the blue line, then across to the side. To be exact, put ${x} in for x.`, `Busca ${x} en la línea de abajo. Sube hasta la recta azul y luego ve hacia el lado. Para ser exacto, pon ${x} en lugar de x.`));
  const slopePicture = (x1, y1, x2, y2) => picture(say(`A line through ${x1}, ${y1} and ${x2}, ${y2}`, `Una recta por ${x1}, ${y1} y ${x2}, ${y2}`),
    svg(line(20, 116, 184, 16, 'sa') + line(46, 100, 158, 100, 'sg') + line(158, 100, 158, 32, 'sb') + dot(46, 100) + dot(158, 32) + text(52, 119, `(${x1}, ${y1})`) + text(140, 22, `(${x2}, ${y2})`) + text(110, 116, `${neat(x2)} − ${neat(x1)}`) + text(180, 70, `${neat(y2)} − ${neat(y1)}`)),
    say('Slope is how far up, divided by how far across.', 'La pendiente es cuánto sube, dividido entre cuánto avanza.'));
  const riseOne = (m, b) => picture(say('A line that goes up the same amount for each step across', 'Una recta que sube lo mismo en cada paso'), graph([[0, b], [3, 3 * m + b]], (X, Y, curve, x) => curve(v => m * v + b, 0, x.high) + [0, 1, 2].map(i => line(X(i), Y(m * i + b), X(i + 1), Y(m * i + b), 'sg') + line(X(i + 1), Y(m * i + b), X(i + 1), Y(m * (i + 1) + b), 'sb')).join('')),
    say('Slope is how much the line goes up (orange) for each 1 step across. Look at the number next to x.', 'La pendiente es cuánto sube la recta (naranja) por cada paso de 1. Mira el número junto a x.'));
  const startPicture = (m, b) => picture(say('A line that crosses the y-axis', 'Una recta que cruza el eje y'), graph([[0, b], [3, 3 * m + b]], (X, Y, curve, x) => curve(v => m * v + b, 0, x.high) + dot(X(0), Y(b))),
    say('The orange dot is where the line crosses the y-axis. There, x is 0.', 'El punto naranja es donde la recta cruza el eje y. Ahí, x vale 0.'));
  const crossPicture = (b, c) => { const at = (c - b) / 2; return picture(say('Two lines that cross', 'Dos rectas que se cruzan'), graph([[0, b], [0, c], [c, 0]], (X, Y, curve, x) => curve(v => v + b, 0, x.high) + curve(v => c - v, 0, c, 'sb') + line(X(at), Y(at + b), X(at), Y(0), 'sg') + dot(X(at), Y(at + b), 'fa')),
    say('Find where the lines cross, then go straight down to read x.', 'Busca dónde se cruzan las rectas y baja recto para leer x.')); };
  const vertexPicture = (h, k, down) => { const rule = v => k + (down ? -1 : 1) * (v - h) ** 2, reach = 3; return picture(say('A curve with its turning point marked', 'Una curva con su punto de giro marcado'),
    graph([[h + reach, 0], [0, down ? k : k + 9]], (X, Y, curve) => curve(rule, h - 4, h + 4) + upDown(X, Y, h, k) + dot(X(h), Y(k))),
    down ? say('The top of the hill is where the brackets are 0.', 'La cima de la colina está donde el paréntesis vale 0.') : say('The turning point is where the brackets are 0. Follow the dashed lines to read x and y.', 'El punto de giro está donde el paréntesis vale 0. Sigue las líneas punteadas para leer x e y.')); };
  const movePicture = (x, y, by) => picture(say(`The point ${x}, ${y} sliding right`, `El punto ${x}, ${y} se mueve a la derecha`), graph([[x + by, y]], (X, Y) => line(X(x), Y(y), X(x + by), Y(y), 'sg') + dot(X(x), Y(y), 'fa') + dot(X(x + by), Y(y))),
    say(`The blue dot slides ${by} to the right and lands on the orange dot. Only x changes.`, `El punto azul se mueve ${by} a la derecha hasta el punto naranja. Solo cambia x.`));
  const flipPicture = (x, y) => picture(say('A point and its mirror image', 'Un punto y su reflejo'), graph([[x, y], [-x, y]], (X, Y) => line(X(x), Y(y), X(-x), Y(y), 'sg') + dot(X(x), Y(y), 'fa') + dot(X(-x), Y(y))),
    say('The y-axis is a mirror. The orange dot is just as far away, on the other side.', 'El eje y es un espejo. El punto naranja está a la misma distancia, al otro lado.'));
  const turnPicture = (x, y) => picture(say('A point turned a quarter turn', 'Un punto girado un cuarto de vuelta'), graph([[x, y], [-y, x]], (X, Y) => line(X(0), Y(0), X(x), Y(y), 'sa') + line(X(0), Y(0), X(-y), Y(x), 'sb') + dot(X(x), Y(y), 'fa') + dot(X(-y), Y(x))),
    say('The blue line makes a quarter turn to the left. x and y trade places, and the new x is negative.', 'La línea azul da un cuarto de vuelta a la izquierda. x e y cambian de lugar, y la nueva x es negativa.'));
  const vectorPicture = (x, y) => picture(say(`An arrow going ${x} across and ${y} up`, `Una flecha que avanza ${x} y sube ${y}`), graph([[x, y]], (X, Y) => line(X(0), Y(0), X(x), Y(y), 'sa') + line(X(0), Y(0), X(x), Y(0), 'sg') + line(X(x), Y(0), X(x), Y(y), 'sb') + dot(X(x), Y(y), 'fa')),
    say(`The arrow is the longest side of a right triangle with sides ${x} and ${y}.`, `La flecha es el lado más largo de un triángulo rectángulo con lados ${x} e ${y}.`));
  const addArrows = (a, b, c, d) => picture(say('Two arrows, one after the other', 'Dos flechas, una después de la otra'), graph([[a + c, b + d]], (X, Y) => line(X(0), Y(0), X(a), Y(b), 'sa') + line(X(a), Y(b), X(a + c), Y(b + d), 'sb') + line(X(a + c), Y(0), X(a + c), Y(b + d), 'sg') + dot(X(a), Y(b), 'fa') + dot(X(a + c), Y(b + d))),
    say(`First go ${a} across, then ${c} more across.`, `Primero avanza ${a} y luego ${c} más.`));
  // The area between a line through zero and the bottom.
  const areaPicture = (m, end) => picture(say(`The area under y = ${m}x from 0 to ${end}`, `El área bajo y = ${m}x de 0 a ${end}`), graph([[end, m * end]], (X, Y, curve, x) => `<path class="a" d="M${r(X(0))} ${r(Y(0))}L${r(X(end))} ${r(Y(m * end))}V${r(Y(0))}Z"/>` + curve(v => m * v, 0, x.high)),
    say(`The blue area is a triangle. It is ${end} wide, and its height is ${m} × ${end}.`, `El área azul es un triángulo. Mide ${end} de ancho y su altura es ${m} × ${end}.`));
  const steepPicture = (at, rule, steep) => picture(say('A curve with a line that just touches it', 'Una curva con una recta que apenas la toca'), graph([[at * 1.4, rule(at * 1.4)]], (X, Y, curve, x) => curve(rule, 0, x.high) + curve(v => rule(at) + steep * (v - at), 0, x.high, 'sb') + dot(X(at), Y(rule(at)), 'fa')),
    say(`The derivative is how steep the orange line is, where x is ${at}.`, `La derivada es lo inclinada que está la recta naranja donde x vale ${at}.`));
  const nearPicture = (x, y) => picture(say(`A line that gets close to one point near x = ${x}`, `Una línea que se acerca a un punto cerca de x = ${x}`), graph([[x * 1.6, y * 1.3]], (X, Y, curve) => curve(v => y + (v - x) * y / (5 * x), 0, x * 0.94) + curve(v => y + (v - x) * y / (5 * x), x * 1.06, x * 1.6) + upDown(X, Y, x, y) + `<circle class="hole" cx="${r(X(x))}" cy="${r(Y(y))}" r="4.5"/>`),
    say('Come from the left and from the right. Both sides get close to the same height.', 'Acércate por la izquierda y por la derecha. Los dos lados se acercan a la misma altura.'));
  const cornerPicture = (a, b) => picture(say('An area with its corners marked', 'Un área con sus esquinas marcadas'), graph([[a, b]], (X, Y) => `<path class="a" d="M${r(X(0))} ${r(Y(0))}H${r(X(a))}L${r(X(0))} ${r(Y(b))}Z"/>` + dot(X(0), Y(0)) + dot(X(a), Y(0)) + dot(X(0), Y(b))),
    say('The best answer is always at a corner. Put each orange corner into P and keep the biggest.', 'La mejor respuesta siempre está en una esquina. Pon cada esquina naranja en P y quédate con la mayor.'));

  /* Shapes with their sizes written on them. */
  const rightTriangle = (up, across, long, words, angle = '') => picture(say('A right triangle with its sides labeled', 'Un triángulo rectángulo con sus lados marcados'), svg('<polygon class="a" points="40,100 160,100 160,14"/>' + '<path d="M150 100V90H160"/>' + text(100, 116, across) + text(/\d/.test(up) ? 180 : 126, /\d/.test(up) ? 62 : 74, up) + text(88, 50, long) + text(68, 95, angle)), words);
  const boxPicture = (long, wide, tall, words) => picture(say(`A box ${long} long, ${wide} wide and ${tall} tall`, `Una caja de ${long} de largo, ${wide} de ancho y ${tall} de alto`), svg('<path class="a" d="M44 40H130V104H44ZM44 40L72 16H158L130 40ZM130 40L158 16V80L130 104Z"/>' + text(87, 119, long) + text(154, 104, wide) + text(30, 76, tall)), words);
  const cylinderPicture = (radius, height) => picture(say(`A cylinder with radius ${radius} and height ${height}`, `Un cilindro de radio ${radius} y altura ${height}`), svg(`<path class="a" d="M60 26V96A40 14 0 0 0 140 96V26"/><ellipse class="b" cx="100" cy="26" rx="40" ry="14"/>${line(100, 26, 140, 26, 'sb')}` + text(154, 24, radius) + text(158, 68, height)),
    say('Find the area of the orange circle, then multiply by the height.', 'Halla el área del círculo naranja y luego multiplica por la altura.'));
  const conePicture = (radius, height) => picture(say(`A cone with radius ${radius} and height ${height}`, `Un cono de radio ${radius} y altura ${height}`), svg(`<path class="a" d="M100 10L52 96A48 14 0 0 0 148 96Z"/>${line(100, 10, 100, 96, 'sg')}${line(100, 96, 148, 96, 'sb')}` + text(124, 90, radius) + text(88, 66, height)),
    say('A cone is one third of the cylinder with the same circle and height.', 'Un cono es un tercio del cilindro con el mismo círculo y la misma altura.'));
  const circlePicture = (radius, around) => picture(say(`A circle with radius ${radius}`, `Un círculo de radio ${radius}`), svg(`<circle class="${around ? 'sb' : 'a'}" cx="100" cy="62" r="52"/>${line(100, 62, 152, 62, 'sa')}` + dot(100, 62, 'fa') + text(126, 55, radius)),
    around ? say('The orange edge is the circumference. It is 2 × π × the radius.', 'El borde naranja es la circunferencia. Es 2 × π × el radio.') : say('The blue part inside is the area. It is π × the radius × the radius.', 'La parte azul de adentro es el área. Es π × el radio × el radio.'));
  const squarePicture = area => picture(say(`A square with area ${area}`, `Un cuadrado de área ${area}`), svg(`<rect class="a" x="58" y="10" width="86" height="86"/>` + text(101, 58, area) + text(101, 113, '?') + text(44, 58, '?')),
    say(`This square has an area of ${area}. What number times itself makes ${area}?`, `Este cuadrado tiene un área de ${area}. ¿Qué número por sí mismo da ${area}?`));
  // x squared and its pieces, as a square cut into four boxes.
  const tilePicture = (right, side, corner, words) => picture(say('A square cut into four boxes', 'Un cuadrado dividido en cuatro cajas'), svg('<rect class="a" x="52" y="20" width="66" height="60"/><rect class="b" x="118" y="20" width="34" height="60"/><rect class="b" x="52" y="80" width="66" height="30"/><rect x="118" y="80" width="34" height="30"/>' + text(85, 54, 'x²') + text(135, 54, right) + text(85, 100, side) + text(135, 100, corner)), words);
  function trianglePicture(a, b, c, words) {
    const A = a * Math.PI / 180, B = b * Math.PI / 180, C = Math.PI - A - B;
    if (C <= 0 || A <= 0 || B <= 0) return null;
    const side = Math.sin(B) / Math.sin(C), px = side * Math.cos(A), py = side * Math.sin(A), low = Math.min(0, px), wide = Math.max(1, px) - low, size = Math.min(150 / wide, 88 / py);
    const at = (x, y) => [100 + (x - low - wide / 2) * size, 104 - y * size], P = [at(0, 0), at(1, 0), at(px, py)], mid = [0, 1].map(i => (P[0][i] + P[1][i] + P[2][i]) / 3);
    const labels = [a, b, c].map((n, i) => text(Math.min(184, Math.max(16, P[i][0] + (P[i][0] - mid[0]) * 0.16)), P[i][1] + (i === 2 ? -5 : 15), n === '?' ? '?' : `${n}°`)).join('');
    return picture(say('A triangle with its angles labeled', 'Un triángulo con sus ángulos marcados'), svg(`<polygon class="a" points="${P.map(p => p.map(r).join(',')).join(' ')}"/>${labels}`, 126), words);
  }
  function parallelPicture(angle, inside) {
    if (angle < 20 || angle > 160) return null;
    const lean = 62 / Math.tan(angle * Math.PI / 180), top = [100 + lean / 2, 30], low = [100 - lean / 2, 92], end = 24 / Math.tan(angle * Math.PI / 180);
    const spot = (p, turn, far) => [p[0] + far * Math.cos(turn), p[1] - far * Math.sin(turn) + 4], a = angle * Math.PI / 180;
    // The known angle is above the lower line on the right. The other one is below the upper line.
    const known = spot(low, a / 2, 26), other = inside ? spot(top, -(Math.PI - a) / 2, 24) : spot(top, Math.PI + a / 2, 26);
    return picture(say('Two parallel lines with a line across them', 'Dos rectas paralelas cortadas por otra'), svg(line(10, 30, 190, 30, 'sa') + line(10, 92, 190, 92, 'sa') + line(top[0] + end, 6, low[0] - end, 116, 'sb') + text(...known, `${angle}°`) + text(...other, '?')),
      inside ? say('The two angles are on the same side, between the blue lines. Together they make 180°.', 'Los dos ángulos están del mismo lado, entre las rectas azules. Juntos suman 180°.') : say('The two angles make a Z shape, so they are the same size.', 'Los dos ángulos forman una Z, así que miden lo mismo.'));
  }
  const copyPicture = (small, big, words) => picture(say('A small triangle and a bigger copy', 'Un triángulo pequeño y una copia más grande'), svg('<polygon class="a" points="14,96 64,96 64,62"/><polygon class="b" points="88,96 178,96 178,24"/>' + text(39, 113, small) + text(133, 113, big)), words);
  function circleSpot(way, angle) {
    const a = angle * Math.PI / 180, x = 100 + 50 * Math.cos(a), y = 62 - 50 * Math.sin(a), up = way === 'sin';
    return picture(say(`A circle with a point at ${angle} degrees`, `Un círculo con un punto a ${angle} grados`), svg('<circle cx="100" cy="62" r="50"/>' + line(36, 62, 164, 62, 'sg') + line(100, 4, 100, 120, 'sg') + line(100, 62, x, y, 'sa') + (up ? line(x, 62, x, y, 'sb') : line(100, 62, x, 62, 'sb')) + dot(x, y, 'fa') + text(174, 66, '1') + text(26, 66, '−1')),
      up ? say('Sine is how high the dot is above the middle line. Below the line is negative.', 'El seno es qué tan alto está el punto sobre la línea del medio. Debajo es negativo.') : say('Cosine is how far across the dot is from the middle. Left is negative.', 'El coseno es qué tan lejos está el punto del centro hacia un lado. A la izquierda es negativo.'));
  }

  /* Number lines, bars and boxes. */
  function numberLine(marks, words, hop) {
    const all = [0, ...marks.map(m => m[0])], low = Math.min(...all), high = Math.max(...all), room = (high - low) * 0.1 || 1;
    const X = v => 14 + (v - low + room) / (high - low + room * 2) * 172;
    return picture(say(`A number line with ${marks.map(m => m[1]).join(', ')} marked`, `Una recta numérica con ${marks.map(m => m[1]).join(', ')}`), svg(line(8, 62, 192, 62) + line(X(0), 56, X(0), 68) + (marks.some(m => m[0] === 0 || Math.abs(X(m[0]) - X(0)) < 16) ? '' : text(X(0), 84, '0')) + (hop ? `<path class="sg" d="M${r(X(marks[0][0]))} 54Q${r((X(marks[0][0]) + X(hop)) / 2)} 14 ${r(X(hop))} 54"/>` : '') + marks.map(([v, words2, c = 'fb'], i) => dot(X(v), 62, c) + text(X(v), i && Math.abs(X(v) - X(marks[i - 1][0])) < 34 ? 48 : 84, words2)).join(''), 96), words);
  }
  const wallPicture = (a, b, total) => (a > 12 ? null : picture(say(`${a} boxes of x${b ? ` and ${b}` : ''} make ${total}`, `${a} cajas de x${b ? ` y ${b}` : ''} forman ${total}`), svg(Array.from({ length: a }, (_, i) => { const wide = (b ? 126 : 172) / a; return `<rect class="a" x="${r(14 + i * wide)}" y="24" width="${r(wide)}" height="38"/>` + text(14 + (i + 0.5) * wide, 48, 'x'); }).join('') + (b ? `<rect class="b" x="140" y="24" width="46" height="38"/>` + text(163, 48, b) : '') + `<path d="M14 74V82H186V74"/>` + text(100, 100, total), 108),
    b ? say(`The whole bar is ${total}. Take away the orange ${b} first${a > 1 ? `, then share what’s left into ${a} equal boxes` : ''}.`, `La barra entera es ${total}. Primero quita el ${b} naranja${a > 1 ? ` y luego reparte lo que queda en ${a} cajas iguales` : ''}.`) : say(`The whole bar is ${total}. Share it into ${a} equal boxes.`, `La barra entera es ${total}. Repártela en ${a} cajas iguales.`)));
  const machinePicture = (m, b, x) => picture(say(`A number machine: times ${m}, then plus ${b}`, `Una máquina de números: por ${m} y luego más ${b}`), boxes([[`x = ${x}`], [`× ${m}`, 'b'], [`+ ${b}`, 'b'], ['?']], 'lmh-steps'), say(`Put ${x} into the machine. Do the orange boxes in order.`, `Mete ${x} en la máquina. Haz las cajas naranjas en orden.`));
  const barsPicture = (...values) => { const top = Math.max(...values); return picture(say(`Bars for ${values.join(', ')}`, `Barras de ${values.join(', ')}`), svg(values.map((v, i) => { const h = v / top * 80, x = 100 + (i - (values.length - 1) / 2) * 44; return `<rect class="${i % 2 ? 'b' : 'a'}" x="${x - 15}" y="${r(106 - h)}" width="30" height="${r(h)}"/>` + text(x, 100 - h, v); }).join('') + line(20, 106, 180, 106)),
    say('The mean is a fair share. Add the bars together, then share them into equal bars.', 'La media es un reparto justo. Suma las barras y luego repártelas en barras iguales.')); };
  const medianPicture = (...values) => picture(say(`Boxes with ${values.join(', ')}`, `Cajas con ${values.join(', ')}`), boxes(values.map(v => [v]), 'lmh-steps'), say('Put the boxes in order from smallest to biggest. Then cross off one from each end until one is left.', 'Ordena las cajas de menor a mayor. Luego tacha una de cada lado hasta que quede una.'));
  const percentPicture = (part, whole, sign = '') => { const step = part % 10 ? 5 : 10; if (part % step || part > 100) return null;
    return picture(say(`A bar with ${part} percent colored`, `Una barra con ${part} por ciento en color`), strip(100 / step, part / step) + `<b>${part}% → ? &nbsp; 100% → ${sign}${whole}</b>`, say(`The whole bar is ${sign}${whole}. Each box is ${step}%. How much are the blue boxes?`, `La barra entera es ${sign}${whole}. Cada caja es ${step}%. ¿Cuánto son las cajas azules?`)); };
  const someOf = (whole, some, words) => (whole > 50 || some > whole ? null : picture(say(`${whole} dots with ${some} orange`, `${whole} puntos con ${some} naranjas`), `<span class="lmh-dots" style="--wide:10">${Array.from({ length: whole }, (_, i) => `<i class="${i < some ? 'b' : 'a'}"></i>`).join('')}</span>`, words));
  const bagPicture = (red, blue) => (red + blue > 40 ? null : picture(say(`${red} red and ${blue} blue counters`, `${red} fichas rojas y ${blue} azules`), `<span class="lmh-things">${'🔴'.repeat(red)}<br>${'🔵'.repeat(blue)}</span>`, say('Divide the number of red ones by the number of all of them.', 'Divide el número de rojas entre el número total.')));
  const twoStrips = (a, whole, b, other, words) => (whole > 24 || other > 24 || a > whole || b > other ? null : picture(say(`Two bars, showing ${a}/${whole} and ${b}/${other}`, `Dos barras, con ${a}/${whole} y ${b}/${other}`), `<b>${a}/${whole}</b>${strip(whole, a)}<b>${b}/${other}</b>${strip(other, b, 'b')}`, words));
  // Decimals written one under the other, with the points in line.
  const linedUp = (a, sign, b) => { const places = Math.max(...[a, b].map(n => (n.split('.')[1] || '').length)), row = n => { const [left, right = ''] = n.split('.'); return `${left}.${right.padEnd(places, '0')}`; };
    return picture(say(`${a} above ${b} with the points lined up`, `${a} sobre ${b} con los puntos alineados`), `<span class="lmh-sum"><b>${row(a)}</b><b>${sign} ${row(b)}</b></span>`, say('Keep the points in a straight line. Work from right to left.', 'Mantén los puntos en línea recta. Trabaja de derecha a izquierda.')); };
  const digitPicture = (ones, tenths, hundredths) => picture(say(`A place value chart for ${ones}.${tenths}${hundredths}`, `Una tabla de valor posicional de ${ones}.${tenths}${hundredths}`), boxes([[`${ones}<small>${say('ones', 'unidades')}</small>`], [`${tenths}<small>${say('tenths', 'décimas')}</small>`, 'b'], [`${hundredths}<small>${say('hundredths', 'centésimas')}</small>`]], 'lmh-steps lmh-places'), say('A tenth is 0.1 and a hundredth is 0.01. Multiply the digit by its place.', 'Una décima es 0.1 y una centésima es 0.01. Multiplica la cifra por su posición.'));
  const powerPicture = (base, power) => (power < 1 || power > 8 ? null : picture(Array(power).fill(base).join(' × '), boxes(Array.from({ length: power }, (_, i) => [`${i ? '× ' : ''}${base}`, i % 2 ? 'b' : 'a']), 'lmh-steps'), say(`The small number says to use ${base} this many times. Multiply the boxes.`, `El número pequeño dice cuántas veces usar ${base}. Multiplica las cajas.`)));
  const equalBoxes = (count, words, note) => (count > 12 ? picture(note, boxes([[words], [words, 'b'], ['…'], [words]], 'lmh-steps') + `<b class="lmh-times">× ${count}</b>`, note) : picture(note, boxes(Array.from({ length: count }, (_, i) => [words, i % 2 ? 'b' : 'a']), 'lmh-steps'), note));
  const beadPicture = (red, blue, have) => (red + blue > 16 ? null : picture(say(`A group of ${red} red and ${blue} blue beads`, `Un grupo de ${red} cuentas rojas y ${blue} azules`), `<span class="lmh-things">${'🔴'.repeat(red)}<br>${'🔵'.repeat(blue)}</span>`, say(`This is one group. How many groups make ${have} red beads? Every group has ${blue} blue ones.`, `Este es un grupo. ¿Cuántos grupos dan ${have} cuentas rojas? Cada grupo tiene ${blue} azules.`)));
  const bellPicture = (mean, step) => picture(say(`A bell curve with mean ${mean}`, `Una curva de campana con media ${mean}`), svg(`<path class="sa" d="M10 96C62 96 72 14 100 14S138 96 190 96"/>${line(8, 96, 192, 96)}${line(100, 14, 100, 96, 'sg')}${line(134, 60, 134, 96, 'sg')}${line(168, 88, 168, 96, 'sg')}<path class="sb" d="M100 82H134M134 82H168"/>` + text(100, 113, mean) + text(117, 77, `+${step}`) + text(151, 77, `+${step}`) + text(168, 113, '?')), say(`The middle is ${mean}. Each orange step is ${step}. Take 2 steps to the right.`, `El centro es ${mean}. Cada paso naranja es ${step}. Da 2 pasos a la derecha.`));
  const rangePicture = (mean, margin, upper) => picture(say(`A range around ${mean}`, `Un intervalo alrededor de ${mean}`), svg(line(8, 62, 192, 62) + `<path class="sb" d="M40 62H160M40 52V72M160 52V72"/>` + dot(100, 62, 'fa') + text(100, 88, mean) + text(70, 50, `− ${margin}`) + text(130, 50, `+ ${margin}`) + text(upper ? 160 : 40, 88, '?'), 100), say('Start at the blue dot in the middle and go one margin of error to the end you need.', 'Empieza en el punto azul del medio y avanza un margen de error hasta el extremo que necesitas.'));
  const pairPicture = (a, b, c, d) => picture(say(`${a} times ${c}, and ${b} times ${d}`, `${a} por ${c}, y ${b} por ${d}`), boxes([[`${a} × ${c}`], [`${b} × ${d}`, 'b']]), say('Multiply the first numbers, multiply the second numbers, then add the two boxes.', 'Multiplica los primeros números, multiplica los segundos y luego suma las dos cajas.'));

  /* Bars that are cut to size, for fractions with too many parts to draw one by one. */
  const sizedBars = (parts, words) => picture(parts.map(([a, whole]) => `${a}/${whole}`).join(', '), svg(parts.map(([a, whole], i) => { const y = 8 + i * 40; return `<rect class="${i ? 'b' : 'a'}" x="50" y="${y}" width="${r(Math.max(1, 140 * a / whole))}" height="26"/><path d="M50 ${y}H190V${y + 26}H50Z"/>` + text(25, y + 18, `${a}/${whole}`); }).join(''), parts.length * 40 + 2), words);
  const steps = (label, list, words) => picture(label, boxes(list, 'lmh-steps'), words);
  // A bar cut into equal boxes, with the whole amount under it.
  const sharePicture = (count, inside, total, words) => (count > 12 || count < 1 || count % 1 ? steps(words, [[inside], [inside, 'b'], ['…'], [inside], [`= ${total}`, 'b']], words) : picture(words, svg(Array.from({ length: count }, (_, i) => `<rect class="${i % 2 ? 'b' : 'a'}" x="${r(14 + i * 172 / count)}" y="10" width="${r(172 / count)}" height="38"/>` + text(14 + (i + 0.5) * 172 / count, 34, inside)).join('') + '<path d="M14 58V66H186V58"/>' + text(100, 84, total), 92), words));
  const flatShape = (points, words) => picture(say('A shape with four sides', 'Una figura de cuatro lados'), svg(`<polygon class="a" points="${points}"/>`, 112), words);
  const SHAPES = { square: '60,16 140,16 140,96 60,96', rectangle: '30,28 170,28 170,88 30,88', rhombus: '80,20 160,20 120,92 40,92', parallelogram: '62,26 176,26 138,90 24,90', trapezoid: '68,24 132,24 172,90 28,90' };
  const shapeClue = name => flatShape(SHAPES[name], say('Look at the corners and the sides. Are the corners square? Are all the sides the same? Which sides never meet?', 'Mira las esquinas y los lados. ¿Las esquinas son rectas? ¿Todos los lados son iguales? ¿Qué lados nunca se juntan?'));
  // Breaks 672 × 7 into 600 × 7, 70 × 7 and 2 × 7.
  function timesPicture(a, b) {
    if (String(a).includes('.') || String(b).includes('.') || a < 0 || b < 0) {
      const whole = n => Number(String(Math.abs(n)).replace('.', '')), places = [a, b].reduce((sum, n) => sum + (String(n).split('.')[1] || '').length, 0);
      const list = [[`${whole(a)} × ${whole(b)}`]];
      if (places) list.push([say(`${places} decimal place${places === 1 ? '' : 's'}`, `${places} decimal${places === 1 ? '' : 'es'}`), 'b']);
      if ((a < 0) !== (b < 0)) list.push([say('put − in front', 'pon − delante'), 'b']);
      return steps(`${neat(a)} × ${neat(b)}`, list, say('Multiply as if they were whole numbers first. Then do the orange boxes.', 'Primero multiplica como si fueran números enteros. Luego haz las cajas naranjas.'));
    }
    const [cut, keep] = b > 9 && a % 10 === 0 ? [b, a] : a > 9 ? [a, b] : [b, a];
    const parts = String(cut).split('').map((digit, i, all) => Number(digit) * 10 ** (all.length - 1 - i)).filter(Boolean);
    return parts.length < 2 && keep < 10 && cut < 10 ? null : steps(`${a} × ${b}`, parts.map((part, i) => [`${part} × ${keep}`, i % 2 ? 'b' : 'a']), parts.length < 2 ? say(`Multiply the digits, then put the zeros back.`, 'Multiplica las cifras y luego vuelve a poner los ceros.') : say(`${cut} is cut into easy pieces. Multiply each box, then add them.`, `${cut} está cortado en partes fáciles. Multiplica cada caja y luego súmalas.`));
  }
  const factorsOf = n => Array.from({ length: n }, (_, i) => i + 1).filter(i => n % i === 0);
  const twoLists = (a, first, b, second, words) => picture(`${first.join(', ')}. ${second.join(', ')}.`, `<b>${a}</b>${boxes(first.map(n => [n]), 'lmh-steps')}<b>${b}</b>${boxes(second.map(n => [n, 'b']), 'lmh-steps')}`, words);
  const limitPicture = (edge, more) => picture(say('A number line with one side colored', 'Una recta numérica con un lado en color'), svg(line(8, 50, 192, 50) + (more ? line(106, 50, 184, 50, 'sb') + '<path class="sb" d="M176 42L186 50L176 58"/>' : line(94, 50, 16, 50, 'sb') + '<path class="sb" d="M24 42L14 50L24 58"/>') + '<circle class="hole" cx="100" cy="50" r="6"/>' + text(100, 78, edge), 88),
    more ? say('Work out the number under the circle. x is on the orange side, and the circle itself doesn’t count.', 'Calcula el número debajo del círculo. x está en el lado naranja, y el círculo no cuenta.') : say('Work out the number under the circle. x is on the orange side, and the circle itself doesn’t count.', 'Calcula el número debajo del círculo. x está en el lado naranja, y el círculo no cuenta.'));
  // 1 + 3 + 5 + … fits together into a square.
  const oddPicture = last => { const n = (last + 1) / 2, size = 104 / Math.min(n, 8), shown = Math.min(n, 8); return picture(say('Odd numbers fitting together into a square', 'Números impares que forman un cuadrado'), svg(Array.from({ length: shown * shown }, (_, i) => { const x = i % shown, y = Math.floor(i / shown); return `<rect class="${Math.max(x, y) % 2 ? 'b' : 'a'}" x="${r(48 + x * size)}" y="${r(8 + y * size)}" width="${r(size)}" height="${r(size)}"/>`; }).join('')), say(`1 box, then 3 around it, then 5 around those. They always make a square. How many odd numbers are there from 1 to ${last}?`, `1 caja, luego 3 alrededor, luego 5 más. Siempre forman un cuadrado. ¿Cuántos números impares hay del 1 al ${last}?`)); };
  const growPicture = (start, by, times, words) => steps(words, [[start], ...(times > 7 ? [[by, 'b'], ['…', 'b'], [by, 'b']] : Array.from({ length: times }, () => [by, 'b'])), ['?']], words);
  const inOrderPicture = (first, then, words) => steps(words, [[first, 'b'], [then], ['?']], words);

  const N = '([−-]?\\d+(?:\\.\\d+)?)';
  // Each kind of question with its picture. N stands for a number in the question.
  const KINDS = [
    ['^Point P is \\(N, N\\)', pointPicture],
    ['^A right triangle has legs N and N\\.', (a, b) => rightTriangle(b, a, '?', say('Square the two short sides, add them, then take the square root to get the long side.', 'Eleva al cuadrado los dos lados cortos, súmalos y saca la raíz cuadrada para hallar el lado largo.'))],
    ['^In a right triangle, the side opposite angle A is N and the hypotenuse is N\\.', (a, b) => rightTriangle(a, '', b, say('Sine is the side across from A divided by the longest side.', 'El seno es el lado opuesto a A dividido entre el lado más largo.'), 'A')],
    ['^In a right triangle, the side opposite angle A is N and the side next to it is N\\.', (a, b) => rightTriangle(a, b, '', say('Tangent is the side across from A divided by the side next to A.', 'La tangente es el lado opuesto a A dividido entre el lado junto a A.'), 'A')],
    ['^In a right triangle, what is (?:sin|cos|tan)\\(N°\\)', angle => (angle < 90 ? rightTriangle(say('opposite', 'opuesto'), say('next to it', 'junto a él'), '', say('Sine is opposite ÷ longest side, cosine is next to it ÷ longest side, and tangent is opposite ÷ next to it. A calculator in degrees gives the number.', 'Seno es opuesto ÷ lado más largo, coseno es junto a él ÷ lado más largo y tangente es opuesto ÷ junto a él. Una calculadora en grados da el número.'), `${angle}°`) : null)],
    ['^In a triangle, two angles measure N° and N°', (a, b) => trianglePicture(a, b, '?', say('All three angles together make 180°.', 'Los tres ángulos juntos suman 180°.'))],
    ['Angle A is N° and angle B is N°', (a, b) => trianglePicture(a, b, '?', say('The triangles match, so F is the same as C. All three angles make 180°.', 'Los triángulos coinciden, así que F es igual a C. Los tres ángulos suman 180°.'))],
    ['^A triangle has angles N°, N° and N°', (a, b, c) => trianglePicture(a, b, c, say('Find the biggest angle. Is it less than 90°, exactly 90°, or more than 90°?', 'Busca el ángulo más grande. ¿Mide menos de 90°, exactamente 90° o más de 90°?'))],
    ['^Two parallel lines .* One interior angle is N°', angle => parallelPicture(angle, true)],
    ['^Two parallel lines .* One angle is N°', angle => parallelPicture(angle, false)],
    ['^A cube has side length N\\. What is its (volume|surface area)', (s, what) => boxPicture(s, s, s, what === 'volume' ? say('Every side is the same. Multiply length × width × height.', 'Todos los lados son iguales. Multiplica largo × ancho × alto.') : say('A cube has 6 square faces. Find the area of one, then multiply by 6.', 'Un cubo tiene 6 caras cuadradas. Halla el área de una y multiplica por 6.'))],
    ['^A box is N cm long, N cm wide and N cm tall', (a, b, c) => boxPicture(a, b, c, say('Multiply length × width × height.', 'Multiplica largo × ancho × alto.'))],
    ['^A cylinder has radius N and height N', cylinderPicture],
    ['^A cone has radius N and height N', conePicture],
    ['^A circle has radius N\\..* what is its (circumference|area)', (radius, what) => circlePicture(radius, what === 'circumference')],
    ['^(?:What is the positive solution of x² = N|What is √N)\\?', (a, b) => squarePicture(a ?? b)],
    ['^What number makes x² \\+ Nx \\+ \\? a perfect square', b => tilePicture(`${b / 2}x`, `${b / 2}x`, '?', say(`Cut ${b}x in half, so each orange box is ${b / 2}x. What fills the empty corner?`, `Divide ${b}x a la mitad: cada caja naranja es ${b / 2}x. ¿Qué llena la esquina vacía?`))],
    ['^x² \\+ Nx \\+ N = \\(x \\+ N\\)\\(x \\+ \\?\\)', (b, c, p) => tilePicture('?x', `${p}x`, c, say(`The corner is ${p} × ? = ${c}. The orange boxes add up to ${b}x.`, `La esquina es ${p} × ? = ${c}. Las cajas naranjas suman ${b}x.`))],
    ['^Similar figures have a scale factor of N\\. A side on the smaller figure is N', (scale, side) => copyPicture(side, '?', say(`Each side of the orange copy is ${scale} times as long.`, `Cada lado de la copia naranja es ${scale} veces más largo.`))],
    ['^A side that is N cm long becomes N cm long', (small, big) => copyPicture(small, big, say(`How many times bigger is ${big} than ${small}?`, `¿Cuántas veces más grande es ${big} que ${small}?`))],
    ['^On the unit circle, what is (sin|cos) N°', circleSpot],
    ['^If Nx \\+ N = N, what is x', wallPicture],
    ['^Solve Nx = N\\.', (a, total) => wallPicture(a, 0, total)],
    ['^Solve x \\+ N = N\\.', (b, total) => wallPicture(1, b, total)],
    ['^If f\\(x\\) = Nx \\+ N, what is f\\(N\\)', machinePicture],
    ['^What is Nx \\+ N when x = N', machinePicture],
    ['^What is lim x→N of \\(Nx \\+ N\\)', (x, m, b) => machinePicture(m, b, x)],
    ['^A linear model is y = Nx \\+ N\\. What value does it predict when x = N', predictPicture],
    ['^A scatter plot follows the trend y = Nx\\. What y-value is predicted when x = N', (m, x) => predictPicture(m, 0, x)],
    ['^A linear function starts at N when x = 0 and goes up N for each step of x\\. What is its value when x = N', (b, m, x) => predictPicture(m, b, x)],
    ['^A line goes through \\(0, 0\\) and \\(N, N\\)', (x, y) => picture(say(`A line through 0, 0 and ${x}, ${y}`, `Una recta por 0, 0 y ${x}, ${y}`), graph([[x, y]], (X, Y, curve, across) => curve(v => v * y / x, 0, across.high) + dot(X(x), Y(y)) + line(X(1), Y(0), X(1), Y(y / x), 'sg') + dot(X(1), Y(y / x), 'fa')), say(`The line goes up ${y} in ${x} steps. How much is that for 1 step?`, `La recta sube ${y} en ${x} pasos. ¿Cuánto es en 1 paso?`))],
    ['^What is the slope of the line through \\(N, N\\) and \\(N, N\\)', slopePicture],
    ['^What is the slope of y = Nx \\+ N', riseOne],
    ['^The graph of y = Nx \\+ N crosses the y-axis', startPicture],
    ['^The lines y = x \\+ N and y = -x \\+ N cross', crossPicture],
    ['^What is the [xy]-coordinate of the vertex of y = \\(x − N\\)² \\+ N', (h, k) => vertexPicture(h, k, false)],
    ['^The function f\\(x\\) = −\\(x − N\\)² \\+ N has its maximum', (h, k) => vertexPicture(h, k, true)],
    ['^Move \\(N, N\\) right N\\.', movePicture],
    ['^Reflect \\(N, N\\) over the y-axis', flipPicture],
    ['^Rotate point \\(N, N\\) 90° counterclockwise', turnPicture],
    ['^What is the magnitude of vector \\(N, N\\)', vectorPicture],
    ['^What is the first number of \\(N, N\\) \\+ \\(N, N\\)', addArrows],
    ['^What is the dot product of \\(N, N\\) and \\(N, N\\)', pairPicture],
    ['^What is the area under y = Nx from x = 0 to x = N', areaPicture],
    ['^What is ∫₀² Nx dx', m => areaPicture(m, 2)],
    ['^If f\\(x\\) = x², what is f′\\(N\\)', at => steepPicture(at, v => v * v, 2 * at)],
    ['^If f\\(x\\) = Nx³, what is f′\\(N\\)', (a, at) => steepPicture(at, v => a * v ** 3, 3 * a * at * at)],
    ['^On a graph, y gets closer to N from both sides as x gets closer to N', (y, x) => nearPicture(x, y)],
    ['The corner points are \\(0, 0\\), \\(N, 0\\) and \\(0, N\\)', cornerPicture],
    ['^What is the radius of the circle .* = N\\?', area => squarePicture(area)],
    ['^For the ellipse x²/N \\+ y²/N = 1', (a, b) => picture(say('An ellipse with a vertex marked', 'Una elipse con un vértice marcado'), svg('<ellipse class="a" cx="100" cy="62" rx="78" ry="42"/>' + line(10, 62, 190, 62, 'sg') + line(100, 8, 100, 116, 'sg') + line(100, 62, 178, 62, 'sb') + dot(178, 62) + text(139, 55, `√${a}`)), say(`The orange line goes from the center to the vertex. What number times itself makes ${a}?`, `La línea naranja va del centro al vértice. ¿Qué número por sí mismo da ${a}?`))],
    ['^(?:What is the mean of|A sample has) N, N, and N\\b', barsPicture],
    ['^What is the median of N, N, N, N, N\\?', medianPicture],
    ['^What is N% of (\\$?)N\\?', (part, sign, whole) => percentPicture(part, whole, sign)],
    ['^A bag has N red and N blue counters', bagPicture],
    ['^N students play a sport\\. N of those', (all, some) => someOf(all, some, say(`The ${all} dots are the ones who play a sport. The orange ones also play music.`, `Los ${all} puntos son quienes hacen deporte. Los naranjas también tocan música.`))],
    ['^A filter flags N emails and N of them', (all, some) => someOf(all, some, say('Every dot is an email that was flagged. The orange ones are really spam.', 'Cada punto es un correo marcado. Los naranjas de verdad son spam.'))],
    ['has a total of N students\\. N of them ride the bus', (all, some) => someOf(all, some, say('The orange dots ride the bus. How many dots are blue?', 'Los puntos naranjas van en autobús. ¿Cuántos puntos son azules?'))],
    ['^In a random sample of N students, N walk', (all, some) => someOf(all, some, say(`This is the sample of ${all}. The orange ones walk. The whole school has the same share of orange.`, `Esta es la muestra de ${all}. Los naranjas caminan. Toda la escuela tiene la misma parte naranja.`))],
    ['^What is N/N \\+ N/N\\? Write', (a, whole, b, other) => twoStrips(a, whole, b, other, say('The pieces are different sizes. Cut both bars into the same size pieces first, then add.', 'Las partes tienen tamaños distintos. Primero corta las dos barras en partes iguales y luego suma.'))],
    ['^What is N/N ÷ N/N\\?', (a, whole, b, other) => twoStrips(a, whole, b, other, say('How many of the orange pieces fit in the blue part?', '¿Cuántas partes naranjas caben en la parte azul?'))],
    ['^What is N/N × N/N\\?', (a, whole, b, other) => (whole > 12 || other > 8 ? null : picture(say(`${b}/${other} of ${a}/${whole}, colored in a box`, `${b}/${other} de ${a}/${whole}, en color en una caja`), svg(Array.from({ length: whole * other }, (_, i) => { const c = i % whole, row = Math.floor(i / whole), wide = 150 / whole, tall = 90 / other; return `<rect class="${c < a && row < b ? 'b' : c < a ? 'a' : ''}" x="${r(25 + c * wide)}" y="${r(12 + row * tall)}" width="${r(wide)}" height="${r(tall)}"/>`; }).join(''), 112), say('The orange boxes are the answer. How many of all the boxes are orange?', 'Las cajas naranjas son la respuesta. ¿Cuántas de todas las cajas son naranjas?')))],
    ['^Write N/N as a decimal', (a, whole) => (whole > 25 || a > whole ? null : picture(say(`A bar with ${a} of ${whole} parts colored`, `Una barra con ${a} de ${whole} partes en color`), strip(whole, a), say(`The whole bar is 1. Divide ${a} by ${whole} to write the blue part as a decimal.`, `La barra entera es 1. Divide ${a} entre ${whole} para escribir la parte azul como decimal.`)))],
    ['^In (\\d)\\.(\\d)(\\d), what is the value', digitPicture],
    ['^What is -N \\+ N\\?', (a, b) => numberLine([[-a, `−${a}`, 'fa']], say(`Start at −${a} and hop ${b} to the right. Where do you land?`, `Empieza en −${a} y salta ${b} a la derecha. ¿Dónde caes?`), -a + b)],
    ['^On a number line, how far apart are -N and N', (a, b) => numberLine([[-a, `−${a}`], [0, '0', 'fa'], [b, String(b)]], say(`Go from −${a} to 0, then from 0 to ${b}. Add the two parts.`, `Ve de −${a} a 0 y luego de 0 a ${b}. Suma las dos partes.`))],
    ['^Which number is greater: -N or -N\\?', (a, b) => numberLine([[-a, `−${a}`], [-b, `−${b}`, 'fa']], say('The number farther to the right is greater.', 'El número que está más a la derecha es mayor.'))],
    ['^How many whole numbers x make N < x < N true', (a, b) => (b - a > 14 ? null : picture(say(`Boxes from ${a} to ${b}`, `Cajas del ${a} al ${b}`), `<span class="lmh-line">${Array.from({ length: b - a + 1 }, (_, i) => `<b class="${i && i < b - a ? 'here' : ''}">${a + i}</b>`).join('')}</span>`, say(`Count the blue numbers. ${a} and ${b} don’t count.`, `Cuenta los números azules. El ${a} y el ${b} no cuentan.`)))],
    ['^For every N red beads there are N blue beads\\. There are N red', beadPicture],
    ['^1 (?:foot|meter) is N \\w+\\. How many (inches|centimeters) are in N', (size, unit, count) => equalBoxes(count, `${size} ${unit === 'inches' ? 'in' : 'cm'}`, say(`Every box is ${size}. There are ${count} boxes in all.`, `Cada caja es ${size}. Hay ${count} cajas en total.`))],
    ['^A drawing uses a scale of 1 cm = N m\\. What real distance does N cm', (size, count) => equalBoxes(count, `${size} m`, say(`Every centimeter on the drawing is ${size} m. There are ${count} of them.`, `Cada centímetro del dibujo son ${size} m. Hay ${count}.`))],
    ['^What is (\\d+)\\^(\\d+)\\?', powerPicture],
    ['^How many subsets does a set with N elements', n => (n > 8 ? equalBoxes(n, say('2 choices', '2 opciones'), say(`Each of the ${n} things is in or out, so there are 2 choices every time. Multiply ${n} twos.`, `Cada una de las ${n} cosas está dentro o fuera: 2 opciones cada vez. Multiplica ${n} veces el 2.`)) : picture(say(`${n} things, each in or out`, `${n} cosas, cada una dentro o fuera`), boxes(Array.from({ length: n }, (_, i) => [say('in or out', 'dentro o fuera'), i % 2 ? 'b' : 'a'])), say('Each thing is in or out, so there are 2 choices for each box. Multiply the choices.', 'Cada cosa está dentro o fuera, así que hay 2 opciones por caja. Multiplica las opciones.')))],
    ['^There are N cells and the number doubles every hour\\. How many are there after N hours', (cells, hours) => (hours > 8 ? null : picture(say(`Start at ${cells} and double ${hours} times`, `Empieza en ${cells} y duplica ${hours} veces`), boxes([[cells], ...Array.from({ length: hours }, () => ['× 2', 'b']), ['?']], 'lmh-steps'), say('Every orange box is one hour. Double the number each time.', 'Cada caja naranja es una hora. Duplica el número cada vez.')))],
    ['^A two-way table has N students in one group and N in another', (a, b) => (a + b > 50 ? null : someOf(a + b, a, say(`${a} orange dots are one group and ${b} blue dots are the other. Count them all.`, `${a} puntos naranjas son un grupo y ${b} azules son el otro. Cuéntalos todos.`)))],
    ['^A normal distribution has mean N and standard deviation N\\. What value is 2 standard deviations above', bellPicture],
    ['^A sample mean is N and the margin of error is N\\. What is the (upper|lower) end', (mean, margin, end) => rangePicture(mean, margin, end === 'upper')],
    ['^N notebooks? costs? \\$N\\.', (count, total) => sharePicture(count, '?', `$${total}`, say(`${count} notebooks share $${total}. Each box is one notebook.`, `${count} cuadernos cuestan $${total} en total. Cada caja es un cuaderno.`))],
    ['^\\$N earns N% interest each year, compounded yearly\\. How many dollars is it worth after N', (money, rate, years) => growPicture(`$${money}`, `× ${neat(1 + rate / 100)}`, years, say(`Every orange box is one year. Each year the money grows ${rate}%.`, `Cada caja naranja es un año. Cada año el dinero crece ${rate}%.`))],
    ['matrix has N and N on its diagonal', (a, b) => picture(say('A square of four numbers', 'Un cuadro de cuatro números'), svg(`<rect class="a" x="52" y="10" width="48" height="44"/><rect x="100" y="10" width="48" height="44"/><rect x="52" y="54" width="48" height="44"/><rect class="b" x="100" y="54" width="48" height="44"/>` + text(76, 37, a) + text(124, 37, 0) + text(76, 81, 0) + text(124, 81, b), 106), say('When the other corners are 0, the eigenvalues are the numbers in the colored boxes.', 'Cuando las otras esquinas son 0, los valores propios son los números de las cajas de color.'))],
    ['^A \\$N jacket is N% off\\. Then N% tax', (price, off, tax) => steps(say(`$${price}, then ${off}% off, then ${tax}% tax`, `$${price}, luego ${off}% menos, luego ${tax}% de impuesto`), [[`$${price}`], [`− ${off}%`, 'b'], [`+ ${tax}%`, 'b'], ['?']], say('Do the orange boxes in order. The tax is on the lower price.', 'Haz las cajas naranjas en orden. El impuesto es sobre el precio ya rebajado.'))],
    ['position is s\\(t\\) = t² \\+ Nt\\. What is its velocity when t = N', (b, at) => steepPicture(at, v => v * v + b * v, 2 * at + b)],
    ['^If f\\(x\\) = \\(x \\+ N\\)², what is f′\\(N\\)', (b, at) => steepPicture(at, v => (v + b) ** 2, 2 * (at + b))],
    ['^A factory checks N lamps and finds N broken\\..*out of N lamps', (all, some, many) => someOf(all, some, say(`These are the ${all} lamps they checked. The orange ones are broken. How many groups like this make ${many}?`, `Estas son las ${all} lámparas que revisaron. Las naranjas están rotas. ¿Cuántos grupos así forman ${many}?`))],
    ['^A game pays \\$N or \\$N', (a, b) => picture(say(`A circle, half $${a} and half $${b}`, `Un círculo, mitad $${a} y mitad $${b}`), svg('<path class="a" d="M100 10A50 50 0 0 0 100 110Z"/><path class="b" d="M100 10A50 50 0 0 1 100 110Z"/>' + text(75, 64, `$${a}`) + text(125, 64, `$${b}`)), say('Half of the time you get blue, and half of the time orange. Take half of each and add.', 'La mitad de las veces sale azul y la otra mitad naranja. Toma la mitad de cada uno y suma.'))],
    ['^A price goes up from \\$N to \\$N', (a, b) => picture(say(`Bars for $${a} and $${b}`, `Barras de $${a} y $${b}`), svg(`<rect class="a" x="10" y="26" width="${r(180 * a / b)}" height="24"/><rect class="a" x="10" y="74" width="${r(180 * a / b)}" height="24"/><rect class="b" x="${r(10 + 180 * a / b)}" y="74" width="${r(180 - 180 * a / b)}" height="24"/>` + text(26, 20, `$${a}`) + text(26, 68, `$${b}`), 104), say(`The orange part is how much it went up. Compare it with the first price, $${a}.`, `La parte naranja es cuánto subió. Compárala con el primer precio, $${a}.`))],
    ['^A proof shows .*\\(?\\bN\\)? = n²', oddPicture],
    ['^A shape has 4 equal sides and 4 right', () => shapeClue('square')],
    ['^A shape has (?:exactly one pair|a top and bottom)', () => shapeClue('trapezoid')],
    ['^A shape has 4 right angles, but', () => shapeClue('rectangle')],
    ['^A shape has 4 equal sides, but', () => shapeClue('rhombus')],
    ['^A shape has 2 pairs of parallel', () => shapeClue('parallelogram')],
    ['^A shape has sides N, N, N, N and angles N°', (a, b, c, d, angle) => shapeClue(angle === 90 ? (a === b ? 'square' : 'rectangle') : a === b ? 'rhombus' : 'parallelogram')],
    ['^A tank fills so that dV/dt = N liters per minute\\. It starts with N liters\\. .* after N minute', (rate, start, time) => growPicture(start, `+ ${rate}`, time, say(`Every orange box is one minute. Each minute adds ${rate} liters.`, `Cada caja naranja es un minuto. Cada minuto suma ${rate} litros.`))],
    ['^An infinite geometric series starts at N', first => picture(say('A bar cut in half again and again', 'Una barra cortada a la mitad una y otra vez'), svg(Array.from({ length: 6 }, (_, i) => `<rect class="${i % 2 ? 'b' : 'a'}" x="${r(10 + 180 * (1 - 0.5 ** i))}" y="14" width="${r(90 * 0.5 ** i)}" height="44"/>`).join('') + '<path d="M10 70V78H190V70M10 14H190V58H10Z"/>' + text(55, 41, first) + text(100, 96, '?'), 104), say(`The first box is ${first}. Each box is half of the one before. Together they fill the whole bar.`, `La primera caja es ${first}. Cada caja es la mitad de la anterior. Juntas llenan toda la barra.`))],
    ['^Evaluate \\(Nx \\+ N\\) \\+ \\(Nx − N\\) when x = N', (a, b, c, d, x) => steps(say(`${a} times ${x}, plus ${b}, plus ${c} times ${x}, minus ${d}`, `${a} por ${x}, más ${b}, más ${c} por ${x}, menos ${d}`), [[`${a} × ${x}`], [`+ ${b}`, 'b'], [`+ ${c} × ${x}`], [`− ${d}`, 'b']], say(`Put ${x} in for each x. Do the blue boxes first.`, `Pon ${x} en lugar de cada x. Haz primero las cajas azules.`))],
    ['^For an integer k, what is the remainder', () => picture(say('Two numbers in a row, drawn as pairs of dots', 'Dos números seguidos, dibujados en pares de puntos'), svg([0, 1, 2, 3].map(i => dot(24 + i * 18, 34, 'fa') + dot(24 + i * 18, 54, 'fa')).join('') + [0, 1, 2, 3].map(i => dot(114 + i * 18, 34) + dot(114 + i * 18, 54)).join('') + dot(186, 34), 72), say('With two numbers in a row, one always splits into pairs with nothing left over.', 'En dos números seguidos, uno siempre se divide en pares sin que sobre nada.'))],
    ['^Function A is y = Nx \\+ N\\. Function B is y = Nx \\+ N', (a, b, c, d) => picture(say('Two lines, blue for A and orange for B', 'Dos rectas: azul para A y naranja para B'), graph([[4, 4 * a + b], [4, 4 * c + d]], (X, Y, curve) => curve(v => a * v + b, 0, 4) + curve(v => c * v + d, 0, 4, 'sb')), say('Blue is A and orange is B. The steeper line grows faster. Compare the numbers next to x.', 'La azul es A y la naranja es B. La más inclinada crece más rápido. Compara los números junto a x.'))],
    ['^How many ways can N runners', n => steps(say(`${n} choices, then ${n - 1}`, `${n} opciones, luego ${n - 1}`), [[`1: ${n}`], [`2: ${n - 1}`, 'b']], say(`Any of the ${n} can be 1st. Then ${n - 1} are left for 2nd. Multiply.`, `Cualquiera de los ${n} puede ser 1.º. Luego quedan ${n - 1} para 2.º. Multiplica.`))],
    ['^How many ways can you choose a team of 2 from N', n => steps(say(`${n} choices, then ${n - 1}, then divide by 2`, `${n} opciones, luego ${n - 1}, luego divide entre 2`), [[n], [`× ${n - 1}`], ['÷ 2', 'b']], say('Pick one person, then another. Divide by 2, because Ana and Ben is the same team as Ben and Ana.', 'Elige a una persona y luego a otra. Divide entre 2, porque Ana y Ben es el mismo equipo que Ben y Ana.'))],
    ['^In a data set, y goes up by N each time x goes up by 1\\. When x = N, y = N\\. What is y when x = N', (by, x, y, end) => growPicture(y, `+ ${by}`, end - x, say(`Start at ${y}, where x is ${x}. Every orange box is one step, until x is ${end}.`, `Empieza en ${y}, donde x es ${x}. Cada caja naranja es un paso, hasta que x sea ${end}.`))],
    ['^In a triangle, angle A = N°, angle B = N° and side a = N', (a, b, side) => trianglePicture(a, b, 180 - a - b, say(`Side a is across from ${a}° and is ${side} long. Side b is across from ${b}°.`, `El lado a está enfrente de ${a}° y mide ${side}. El lado b está enfrente de ${b}°.`))],
    ['^In y = kx, y = N when x = N', (y, x) => sharePicture(x, 'k', y, say(`${x} equal boxes make ${y}. How much is one box?`, `${x} cajas iguales forman ${y}. ¿Cuánto vale una caja?`))],
    ['^y is proportional to x\\. When x = N, y = N\\. What is y when x = N', (x, y, end) => picture(say('Two pairs of numbers', 'Dos pares de números'), boxes([[`x = ${x}`], [`y = ${y}`, 'b']]) + boxes([[`x = ${end}`], ['y = ?', 'b']]), say(`How many times ${x} is ${y}? Multiply ${end} by the same number.`, `¿Cuántas veces ${x} es ${y}? Multiplica ${end} por el mismo número.`))],
    ['^Solve N\\^x = N\\.', (base, total) => steps(say(`${base} times ${base} again and again, up to ${total}`, `${base} por ${base} una y otra vez, hasta ${total}`), [[base], [`× ${base}`, 'b'], ['…'], [`= ${total}`, 'b']], say(`Keep multiplying by ${base} until you reach ${total}. How many ${base}s did you use?`, `Sigue multiplicando por ${base} hasta llegar a ${total}. ¿Cuántas veces usaste ${base}?`))],
    ['^The claimed mean is N, the sample mean is N and the standard error is N', (claim, mean, step) => {
      const count = (mean - claim) / step, hops = Math.ceil(count), wide = 150 / hops;
      if (!(count > 0) || hops > 12) return null;
      return picture(say(`From ${claim} to ${mean} in steps of ${step}`, `De ${claim} a ${mean} en pasos de ${step}`), svg(line(8, 58, 192, 58) + Array.from({ length: hops }, (_, i) => `<path class="sg" d="M${r(25 + i * wide)} 52Q${r(25 + (i + 0.5) * wide)} 24 ${r(25 + (i + 1) * wide)} 52"/>`).join('') + dot(25, 58, 'fa') + dot(25 + count * wide, 58) + text(25, 82, claim) + text(25 + count * wide, 82, mean) + text(25 + wide / 2, 26, step), 92),
        say(`Each hop is ${step}. How many hops is it from ${claim} to ${mean}? It can be part of a hop.`, `Cada salto es ${step}. ¿Cuántos saltos hay de ${claim} a ${mean}? Puede ser una parte de un salto.`)); }],
    ['let u = x² \\+ N\\. What is u when x = N', (b, x) => steps(say(`${x} times ${x}, then plus ${b}`, `${x} por ${x}, luego más ${b}`), [[`x = ${x}`], [`× ${x}`, 'b'], [`+ ${b}`, 'b'], ['?']], say(`Put ${x} in for x. Square it first, then add ${b}.`, `Pon ${x} en lugar de x. Primero elévalo al cuadrado y luego suma ${b}.`))],
    ['^What is N \\+ N × N\\?', (a, b, c) => inOrderPicture(`${b} × ${c}`, `+ ${a}`, say('Multiplying comes before adding, so do the orange box first.', 'Multiplicar va antes que sumar, así que haz primero la caja naranja.'))],
    ['^What is \\(N \\+ N\\) × N\\?', (a, b, c) => inOrderPicture(`${a} + ${b}`, `× ${c}`, say('Parentheses come first, so do the orange box first.', 'Los paréntesis van primero, así que haz primero la caja naranja.'))],
    ['^What is N × N\\?', timesPicture],
    ['^A (rectangle|garden) is N (?:units|m) long and N (?:units|m) wide\\. (.*)', (kind, long, wide, ask) => picture(say(`A rectangle, ${long} by ${wide}`, `Un rectángulo de ${long} por ${wide}`), svg(`<rect class="${/area/.test(ask) ? 'a' : 'sb'}" x="34" y="24" width="132" height="62"/>` + text(100, 18, long) + text(100, 101, long) + text(18, 59, wide) + text(182, 59, wide), 108),
      /area/.test(ask) ? say('The area is all of the blue inside. Multiply the length by the width.', 'El área es todo lo azul de adentro. Multiplica el largo por el ancho.') : say('Walk all the way around the orange edge. Add the four sides.', 'Recorre todo el borde naranja. Suma los cuatro lados.'))],
    ['^A ribbon is N feet long', count => equalBoxes(count, '12', say(`Every foot is 12 inches. There are ${count} feet.`, `Cada pie tiene 12 pulgadas. Hay ${count} pies.`))],
    ['^There (?:are|is) N box(?:es)? with N pens? in each\\. N pens?', (groups, size, used) => steps(`${groups} × ${size} − ${used}`, [[`${groups} × ${size}`], [`− ${used}`, 'b'], ['?']], say('First find how many pens there were. Then take away the used ones.', 'Primero halla cuántos bolígrafos había. Luego quita los usados.'))],
    ['^N bags? (?:have|has) N apples? each\\. Then N more', (groups, size, more) => steps(`${groups} × ${size} + ${more}`, [[`${groups} × ${size}`], [`+ ${more}`, 'b'], ['?']], say('First find how many are in the bags. Then add the extra ones.', 'Primero halla cuántas hay en las bolsas. Luego suma las demás.'))],
    ['^Write N N/N as a decimal', (whole, a, parts) => sizedBars([[a, parts]], say(`Write the blue part as a decimal, then put ${whole} in front of the point.`, `Escribe la parte azul como decimal y luego pon ${whole} delante del punto.`))],
    ['^There are N stickers\\. 1/N of them', (all, parts) => sharePicture(parts, '?', all, say(`Share ${all} stickers into ${parts} equal boxes. One box is gold.`, `Reparte ${all} calcomanías en ${parts} cajas iguales. Una caja es dorada.`))],
    ['^Round N to the nearest 10', n => { const low = Math.floor(n / 10) * 10; return picture(say(`${n} between ${low} and ${low + 10}`, `${n} entre ${low} y ${low + 10}`), svg(line(8, 50, 192, 50) + line(100, 42, 100, 58, 'sg') + dot(20, 50, 'fa') + dot(180, 50, 'fa') + dot(20 + (n - low) * 16, 50) + text(20, 76, low) + text(180, 76, low + 10) + text(20 + (n - low) * 16, 36, n), 86), say(`Which blue dot is ${n} closer to? If it is right in the middle, go up.`, `¿De qué punto azul está más cerca ${n}? Si está justo en el medio, sube.`)); }],
    ['^A shop sells N cups on Monday, N on Tuesday and N on', (a, b, c) => steps(`${a} + ${b} + ${c}`, [[a], [`+ ${b}`, 'b'], [`+ ${c}`], ['?']], say('Add the first two boxes, then add the last one.', 'Suma las dos primeras cajas y luego la última.'))],
    ['^What is N ÷ N\\?', (total, count) => (count > 0 && total > 0 ? sharePicture(count, '?', total, say(`Share ${total} into ${count} equal boxes. How much is in one box?`, `Reparte ${total} en ${count} cajas iguales. ¿Cuánto hay en una caja?`)) : null)],
    ['^What is N/N \\+ N/N\\? Write', (a, whole, b, other) => sizedBars([[a, whole], [b, other]], say('The pieces are different sizes. Find a bottom number that works for both, then add.', 'Las partes tienen tamaños distintos. Busca un número de abajo que sirva para las dos y luego suma.'))],
    ['^What is N/N ÷ N/N\\?', (a, whole, b, other) => sizedBars([[a, whole], [b, other]], say('How many times does the orange part fit in the blue part?', '¿Cuántas veces cabe la parte naranja en la azul?'))],
    ['^What is N/N × N/N\\?', (a, whole, b, other) => steps(`${a}/${whole} × ${b}/${other}`, [[`${a} × ${b}`], ['÷', 'b'], [`${whole} × ${other}`]], say('Multiply the top numbers, multiply the bottom numbers, then divide.', 'Multiplica los números de arriba, multiplica los de abajo y luego divide.'))],
    ['^Write N/N as a decimal', (a, whole) => (a > whole ? null : sizedBars([[a, whole]], say(`The whole bar is 1. Divide ${a} by ${whole} to write the blue part as a decimal.`, `La barra entera es 1. Divide ${a} entre ${whole} para escribir la parte azul como decimal.`)))],
    ['^What is N\\^\\(1/2\\)', area => squarePicture(area)],
    ['^What is N\\^\\(1/3\\)', total => boxPicture('?', '?', '?', say(`This cube has a volume of ${total}. What number times itself, times itself again, makes ${total}?`, `Este cubo tiene un volumen de ${total}. ¿Qué número por sí mismo y otra vez por sí mismo da ${total}?`))],
    ['^What is \\(x² − N\\) ÷ \\(x − N\\) when x = N', (area, side, x) => steps(say(`x minus ${side} on the top and on the bottom`, `x menos ${side} arriba y abajo`), [[`(x − ${side})(x + ${side})`], [`÷ (x − ${side})`, 'b']], say(`x² − ${area} is the same as the blue box. (x − ${side}) is in both boxes, so cross it out. Then put in ${x}.`, `x² − ${area} es igual a la caja azul. (x − ${side}) está en las dos cajas, así que táchalo. Luego pon ${x}.`))],
    ['^What is log₁₀\\((1)(0+)\\)', (one, zeros) => steps(say('A 1 followed by zeros', 'Un 1 seguido de ceros'), [[1], ...String(zeros).split('').map(() => ['0', 'b'])], say('Every zero is one more × 10. How many orange zeros are there?', 'Cada cero es un × 10 más. ¿Cuántos ceros naranjas hay?'))],
    ['^What is log₂\\(2\\^N × 2\\^N\\)', (a, b) => steps(say(`${a} twos and ${b} twos`, `${a} doses y ${b} doses`), [[say(`${a} twos`, `${a} doses`)], [say(`${b} twos`, `${b} doses`), 'b']], say('The log counts how many twos are multiplied. How many are there in both boxes?', 'El logaritmo cuenta cuántos doses se multiplican. ¿Cuántos hay en las dos cajas?'))],
    ['^What is the greatest common factor of N and N', (a, b) => (a > 400 || b > 400 ? null : twoLists(a, factorsOf(a), b, factorsOf(b), say(`Blue numbers divide ${a}. Orange numbers divide ${b}. What is the biggest one in both?`, `Los azules dividen a ${a}. Los naranjas dividen a ${b}. ¿Cuál es el más grande que está en los dos?`)))],
    ['^What is the least common multiple of N and N', (a, b) => { const list = n => [...[1, 2, 3].map(i => i * n), '…']; return twoLists(a, list(a), b, list(b), say(`Count by ${a}s and by ${b}s. Keep going. What is the first number in both rows?`, `Cuenta de ${a} en ${a} y de ${b} en ${b}. Sigue. ¿Cuál es el primer número que está en las dos filas?`)); }],
    ['^What is the greatest value of y = N sin', a => picture(say('A wave that goes up and down', 'Una onda que sube y baja'), svg(`<path class="sa" d="M20 62C36 2 52 2 62 34S88 122 104 90S130 2 146 34S172 122 188 90"/>${line(20, 62, 192, 62)}${line(20, 15, 192, 15, 'sg')}` + text(9, 20, '?') + text(9, 66, '0')), say(`sin(x) goes up to 1 and no higher. The wave is ${a} times as tall.`, `sin(x) sube hasta 1 y nada más. Esta onda es ${a} veces más alta.`))],
    ['^What is the smallest whole number x that makes x \\+ N > N', (b, total) => limitPicture(`${total} − ${b}`, true)],
    ['^What is the greatest whole number x that makes Nx \\+ N < N', (a, b, total) => limitPicture(`(${total} − ${b}) ÷ ${a}`, false)],
    ['^What is the larger zero of \\(x − N\\)\\(x − N\\)', () => picture(say('A curve that crosses a line at two dots', 'Una curva que cruza una línea en dos puntos'), svg('<path class="sa" d="M36 14C70 124 130 124 164 14"/>' + line(10, 60, 190, 60) + dot(57, 60, 'fa') + dot(143, 60) + text(143, 82, '?')), say('The curve is 0 at the two dots. Each bracket is 0 at one of them. Find the one on the right.', 'La curva vale 0 en los dos puntos. Cada paréntesis vale 0 en uno de ellos. Busca el de la derecha.'))],
    ['^What is the real part of \\(N \\+ Ni\\) \\+ \\(N − Ni\\)', (a, b, c, d) => picture(say('Two numbers, each with a real part and an i part', 'Dos números, cada uno con parte real y parte con i'), boxes([[a], [`${b}i`, 'b']]) + boxes([[c], [`−${d}i`, 'b']]), say('The blue boxes are the real parts. Leave the orange i boxes out.', 'Las cajas azules son las partes reales. No uses las cajas naranjas con i.'))],
    ['^Write N × 10\\^N as an ordinary number', (n, power) => growPicture(n, '× 10', power, say(`Every orange box moves the point one place to the right. There are ${power}.`, `Cada caja naranja mueve el punto una posición a la derecha. Hay ${power}.`))],
    ['^dy/dx = N and y\\(0\\) = N\\. What is y\\(N\\)', predictPicture],
    ['^x \\+ y = N and x − y = N\\.', (sum, gap) => picture(say(`x and y together make ${sum}, and x is ${gap} longer`, `x e y juntas forman ${sum}, y x mide ${gap} más`), svg('<rect class="a" x="36" y="10" width="130" height="30"/><rect class="b" x="36" y="52" width="86" height="30"/><path class="sg" d="M122 40V82M166 40V67H122"/>' + text(20, 30, 'x') + text(20, 72, 'y') + text(146, 82, gap), 92), say(`Both bars make ${sum}. Add ${gap} to y and the bars match, so you have two x bars.`, `Las dos barras forman ${sum}. Suma ${gap} a la y quedan iguales: tienes dos barras x.`))],
    ['^y = Nx and x \\+ y = N\\.', (a, total) => sharePicture(a + 1, 'x', total, say(`y is ${a} boxes of x. With one more x, that makes ${total}. How much is one box?`, `y son ${a} cajas de x. Con una x más, forman ${total}. ¿Cuánto vale una caja?`))],
    ['^x = Nt \\+ N and y = .* What is x when t = N', (m, b, t) => steps(say(`${t} times ${m}, then plus ${b}`, `${t} por ${m}, luego más ${b}`), [[`t = ${t}`], [`× ${m}`, 'b'], [`+ ${b}`, 'b'], ['?']], say(`Put ${t} into the x rule. You don’t need y.`, `Pon ${t} en la regla de x. No necesitas y.`))],
    ['^√N = \\?√N', (all, left) => steps(say(`${all} divided by ${left}, then the square root`, `${all} dividido entre ${left}, luego la raíz cuadrada`), [[all], [`÷ ${left}`, 'b'], ['√', 'b'], ['?']], say(`${left} stays inside. Divide by it, then take the square root of what is left.`, `El ${left} se queda dentro. Divide entre él y luego saca la raíz cuadrada de lo que queda.`))]
  ].map(([words, draw]) => [new RegExp(words.replace(/N/g, N)), draw]);

  const toNumber = part => (/^0\d/.test(part || '') ? part : /^[−-]?\d+(?:\.\d+)?$/.test(part || '') ? Number(part.replace('−', '-')) : part);
  window.numoraHighPicture = prompt => {
    const question = String(prompt || ''), sum = question.match(/^What is (\d+(?:\.\d+)?) ([+−]) (\d+(?:\.\d+)?)\?$/);
    if (sum && /\./.test(question)) return linedUp(sum[1], sum[2], sum[3]);
    for (const [pattern, draw] of KINDS) {
      const found = question.match(pattern);
      const art = found && draw(...found.slice(1).map(toNumber));
      if (art) return art;
    }
    return null;
  };
})();
