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
    const labels = [a, b, c].map((n, i) => text(P[i][0] + (P[i][0] - mid[0]) * 0.16, P[i][1] + (i === 2 ? -5 : 15), n === '?' ? '?' : `${n}°`)).join('');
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
    ['^How many subsets does a set with N elements', n => (n > 8 ? null : picture(say(`${n} things, each in or out`, `${n} cosas, cada una dentro o fuera`), boxes(Array.from({ length: n }, (_, i) => [say('in or out', 'dentro o fuera'), i % 2 ? 'b' : 'a'])), say('Each thing is in or out, so there are 2 choices for each box. Multiply the choices.', 'Cada cosa está dentro o fuera, así que hay 2 opciones por caja. Multiplica las opciones.')))],
    ['^There are N cells and the number doubles every hour\\. How many are there after N hours', (cells, hours) => (hours > 8 ? null : picture(say(`Start at ${cells} and double ${hours} times`, `Empieza en ${cells} y duplica ${hours} veces`), boxes([[cells], ...Array.from({ length: hours }, () => ['× 2', 'b']), ['?']], 'lmh-steps'), say('Every orange box is one hour. Double the number each time.', 'Cada caja naranja es una hora. Duplica el número cada vez.')))],
    ['^A two-way table has N students in one group and N in another', (a, b) => (a + b > 50 ? null : someOf(a + b, a, say(`${a} orange dots are one group and ${b} blue dots are the other. Count them all.`, `${a} puntos naranjas son un grupo y ${b} azules son el otro. Cuéntalos todos.`)))],
    ['^A normal distribution has mean N and standard deviation N\\. What value is 2 standard deviations above', bellPicture],
    ['^A sample mean is N and the margin of error is N\\. What is the (upper|lower) end', (mean, margin, end) => rangePicture(mean, margin, end === 'upper')]
  ].map(([words, draw]) => [new RegExp(words.replace(/N/g, N)), draw]);

  const toNumber = part => (/^[−-]?\d+(?:\.\d+)?$/.test(part || '') ? Number(part.replace('−', '-')) : part);
  window.numoraHighPicture = prompt => {
    const question = String(prompt || ''), sum = question.match(/^What is (\d+(?:\.\d+)?) ([+−]) (\d+(?:\.\d+)?)\?$/);
    if (sum && /\./.test(question)) return linedUp(sum[1], sum[2], sum[3]);
    for (const [pattern, draw] of KINDS) {
      const found = question.match(pattern);
      if (found) return draw(...found.slice(1).map(toNumber)) || null;
    }
    return null;
  };
})();
