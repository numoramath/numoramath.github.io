// One drawing for each kind of lesson, shown on the teacher's board while the idea is explained.
(() => {
  const line = (d, c = 'k') => `<path class="${c}" d="${d}"/>`;
  const dot = (x, y, c = 'fb', r = 5) => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
  const text = (x, y, t, c = '') => `<text class="${c}" x="${x}" y="${y}">${t}</text>`;
  const rect = (x, y, w, h, c = 'k') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`;
  const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const axes = line('M60 12V112H190') + text(198, 116, 'x') + text(52, 20, 'y');
  const numberLine = (from, a, b) => line('M14 84H226') + many(9, i => line(`M${24 + i * 24} 78v12`) + text(24 + i * 24, 108, String(from + i).replace('-', '−'))) + line(`M${24 + a * 24} 72Q${12 * (a + b) + 24} 16 ${24 + b * 24} 72`, 'o') + dot(24 + a * 24, 84) + dot(24 + b * 24, 84, 'fo');
  const table = (rows, x, y, w, h, hot = () => '') => rows.map((row, r) => row.map((cell, c) => rect(x + c * w, y + r * h, w, h, `k ${hot(r, c)}`) + text(x + c * w + w / 2, y + r * h + h / 2 + 5, cell)).join('')).join('');
  const bars = list => line('M50 12V108H200') + list.map((h, i) => rect(66 + i * 34, 108 - h * 14, 22, h * 14, i % 2 ? 'fo' : 'fb')).join('');
  const bell = 'M20 108C80 108 88 24 120 24S160 108 220 108';
  const triangle = line('M60 104H180V24Z') + line('M168 104V92H180');

  const ART = {
    count: ['Six dots counted one by one', many(6, i => dot(35 + i * 34, 52, 'fb', 12) + text(35 + i * 34, 92, i + 1))],
    compare: ['Two rows of dots. The bottom row has two more.', many(4, i => dot(50 + i * 28, 42, 'fb', 10)) + many(6, i => dot(50 + i * 28, 84, 'fo', 10)) + line('M150 70H202V98H150Z', 'g')],
    sort: ['Blue dots in one group and orange dots in another', rect(20, 24, 92, 84) + rect(128, 24, 92, 84) + many(4, i => dot(46 + (i % 2) * 40, 48 + (i > 1) * 36, 'fb', 10)) + many(3, i => dot(154 + (i % 2) * 40, 48 + (i > 1) * 36, 'fo', 10))],
    inside: ['Two dots inside a ring and three outside', '<ellipse class="g" cx="85" cy="64" rx="58" ry="42"/>' + dot(66, 64, 'fb', 10) + dot(102, 64, 'fb', 10) + many(3, i => dot(170 + i * 24, 40 + (i % 2) * 44, 'fo', 10))],
    order: ['Bars from shortest to tallest', many(5, i => rect(48 + i * 30, 104 - i * 18 - 14, 20, i * 18 + 14, 'fb'))],
    line: ['A hop on a number line', numberLine(0, 2, 5)],
    minus: ['A number line with zero in the middle', numberLine(-4, 2, 6)],
    pattern: ['Steps that go up by the same amount', many(5, i => rect(40 + i * 34, 104 - i * 18 - 12, 26, i * 18 + 12, 'fb')) + many(4, i => line(`M${56 + i * 34} ${84 - i * 18}q10 -18 26 -16`, 'o'))],
    grow: ['Dots that double: 1, 2, 4, 8', many(4, i => many(2 ** i, j => dot(30 + i * 54 + (j % 2) * 18, 100 - Math.floor(j / 2) * 20, i % 2 ? 'fo' : 'fb', 7))) + text(60, 60, '×2') + text(114, 40, '×2') + text(168, 20, '×2')],
    whole: ['A whole split into two parts', '<circle class="k" cx="120" cy="30" r="25"/><circle class="b" cx="70" cy="98" r="20"/><circle class="o" cx="170" cy="98" r="20"/>' + line('M103 50L83 82M137 50L157 82') + text(120, 35, 'whole', 's') + text(70, 103, 'part', 's') + text(170, 103, 'part', 's')],
    fraction: ['A bar with 4 equal parts and 3 colored in', many(4, i => rect(30 + i * 45, 36, 45, 40, i < 3 ? 'k fbx' : 'k')) + text(120, 104, '3 of 4 equal parts')],
    fractions: ['One half is the same size as two fourths', rect(30, 20, 90, 34, 'k fbx') + rect(120, 20, 90, 34) + many(4, i => rect(30 + i * 45, 72, 45, 34, i < 2 ? 'k fox' : 'k')) + text(16, 42, '½') + text(16, 94, '²⁄₄')],
    bars: ['A bar graph', bars([3, 5, 2, 6])],
    ruler: ['Something measured along a ruler', rect(24, 34, 120, 16, 'fo') + rect(20, 60, 200, 38) + many(9, i => line(`M${24 + i * 24} 60v${i % 2 ? 8 : 14}`) + text(24 + i * 24, 92, i, 's'))],
    clock: ['A clock', '<circle class="k" cx="120" cy="65" r="52"/>' + [[12, 120, 28], [3, 162, 70], [6, 120, 112], [9, 78, 70]].map(([t, x, y]) => text(x, y, t, 's')).join('') + line('M120 65V36', 'b') + line('M120 65L142 78', 'o') + dot(120, 65, 'fb', 4)],
    coins: ['Coins', [[60, 24, '25¢'], [120, 18, '10¢'], [174, 20, '5¢']].map(([x, r, t]) => `<circle class="k fox" cx="${x}" cy="64" r="${r}"/>` + text(x, 69, t, 's')).join('')],
    array: ['Three rows with five dots in each', many(15, i => dot(60 + (i % 5) * 30, 34 + Math.floor(i / 5) * 32, 'fb', 10))],
    share: ['Twelve dots shared into three equal groups', many(3, g => `<ellipse class="g" cx="${44 + g * 76}" cy="64" rx="34" ry="42"/>` + many(4, i => dot(34 + g * 76 + (i % 2) * 20, 52 + (i > 1) * 24, g % 2 ? 'fo' : 'fb', 7)))],
    story: ['A story with a number missing', rect(30, 30, 110, 40, 'k fbx') + rect(140, 30, 70, 40, 'k fox') + text(85, 55, 'part') + text(175, 55, 'part') + line('M30 84v10H210v-10') + text(120, 114, '? in all')],
    add: ['Two groups put together', many(4, i => dot(30 + (i % 2) * 26, 50 + (i > 1) * 28, 'fb', 10)) + text(94, 70, '+', 'l') + many(3, i => dot(128 + (i % 2) * 26, 50 + (i > 1) * 28, 'fo', 10)) + text(190, 70, '=', 'l') + text(218, 70, '?', 'l')],
    take: ['Six dots with two crossed out', many(6, i => dot(35 + i * 34, 60, i < 4 ? 'fb' : 'fo', 12)) + line('M160 48l22 24M182 48l-22 24M194 48l22 24M216 48l-22 24')],
    place: ['Hundreds, tens and ones', table([['Hundreds', 'Tens', 'Ones'], ['2', '3', '4']], 6, 26, 76, 38, r => (r ? 'fbx' : ''))],
    decimal: ['Ones, a point, tenths and hundredths', table([['Ones', '.', 'Tenths', 'Hundr.'], ['4', '.', '2', '3']], 12, 26, 54, 38, r => (r ? 'fbx' : ''))],
    pairs: ['Dots in pairs with one left over', many(7, i => dot(50 + Math.floor(i / 2) * 44, i === 6 ? 46 : 46 + (i % 2) * 34, i === 6 ? 'fo' : 'fb', 11))],
    split: ['A big number split into tens and ones', rect(24, 34, 130, 56, 'k fbx') + rect(154, 34, 62, 56, 'k fox') + text(89, 67, 'tens') + text(185, 67, 'ones') + text(120, 114, 'Then add the parts')],
    grid: ['A rectangle filled with squares', many(12, i => rect(60 + (i % 4) * 30, 18 + Math.floor(i / 4) * 30, 30, 30, 'k fbx')) + text(120, 126, 'length') + text(206, 68, 'width')],
    around: ['A rectangle with its edge marked', rect(56, 26, 130, 70, 'o') + text(120, 118, 'length') + text(212, 66, 'width')],
    halfbox: ['A triangle that is half of a rectangle', rect(56, 20, 130, 80, 'g') + line('M56 100H186L110 20Z', 'k fbx') + line('M110 20V100', 'g') + text(120, 120, 'base') + text(214, 64, 'height')],
    net: ['The six faces of a cube laid flat', many(4, i => rect(60 + i * 32, 48, 32, 32, 'k fbx')) + rect(92, 16, 32, 32, 'k fox') + rect(92, 80, 32, 32, 'k fox')],
    box: ['A box with length, width and height', line('M60 48H150V108H60ZM60 48L92 20H182L150 48M182 20V80L150 108', 'k fbx') + text(105, 126, 'length', 's') + text(188, 108, 'width', 's') + text(36, 82, 'height', 's')],
    cylinder: ['A cylinder', '<path class="k fbx" d="M80 30V96A40 14 0 0 0 160 96V30"/><ellipse class="k fox" cx="120" cy="30" rx="40" ry="14"/>' + line('M120 30H160', 'o') + text(140, 24, 'r') + text(182, 68, 'height', 's')],
    cone: ['A cone', '<path class="k fbx" d="M120 14L72 98A48 14 0 0 0 168 98Z"/>' + line('M120 14V98', 'g') + line('M120 98H168', 'o') + text(146, 94, 'r') + text(196, 60, 'height', 's')],
    circle: ['A circle with its radius', '<circle class="k fbx" cx="120" cy="65" r="52"/>' + line('M120 65H172', 'o') + dot(120, 65, 'fo', 4) + text(146, 58, 'radius', 's')],
    unit: ['A point on a circle, with its across and up parts', '<circle class="k" cx="120" cy="65" r="52"/>' + line('M60 65H180M120 6V124', 'g') + line('M120 65L160 32', 'k') + line('M120 65H160', 'b') + line('M160 65V32', 'o') + dot(160, 32, 'fo') + text(146, 82, 'cos', 's') + text(180, 54, 'sin', 's')],
    mirror: ['A shape with a fold line down the middle', line('M120 20L176 104H64Z', 'k fbx') + line('M120 8V120', 'od')],
    triangles: ['Acute, right and obtuse triangles', line('M44 34L74 96H14Z', 'k fbx') + line('M96 34V96H142Z', 'k fbx') + line('M150 40L180 96H228Z', 'k fbx') + text(44, 116, 'acute', 's') + text(118, 116, 'right', 's') + text(198, 116, 'obtuse', 's')],
    shapes: ['A triangle, a square, a pentagon and a hexagon', line('M34 40L60 88H8Z', 'k fbx') + rect(72, 42, 46, 46, 'k fox') + line('M154 38L180 57L170 88H138L128 57Z', 'k fbx') + line('M194 63L204 42H224L234 63L224 86H204Z', 'k fox') + [[34, 3], [95, 4], [154, 5], [214, 6]].map(([x, t]) => text(x, 112, t)).join('')],
    angle: ['Two angles on a straight line', line('M20 96H220M120 96L170 28') + line('M152 96A32 32 0 0 0 139 70', 'b') + line('M133 78A22 22 0 0 0 98 96', 'o') + text(172, 84, 'b') + text(94, 72, 'a') + text(120, 120, 'a + b = 180°')],
    point: ['A point on a grid, across 3 and up 2', axes + many(5, i => line(`M${84 + i * 24} 108v8`)) + many(3, i => line(`M56 ${88 - i * 24}h8`)) + line('M60 112H132', 'b') + line('M132 112V64', 'o') + dot(132, 64, 'fo', 6) + text(162, 60, '(3, 2)')],
    order2: ['Brackets, powers, multiply and divide, add and subtract', ['( )', 'x²', '× ÷', '+ −'].map((t, i) => rect(14 + i * 55, 42, 46, 40, 'k fbx') + text(37 + i * 55, 68, t) + text(37 + i * 55, 104, i + 1, 's')).join('')],
    percent: ['25 of 100 squares colored', many(100, i => rect(70 + (i % 10) * 10, 14 + Math.floor(i / 10) * 10, 9, 9, i < 25 ? 'fb' : 'fg'))],
    similar: ['A small triangle and a bigger one with the same shape', line('M24 100H74V66Z', 'k fbx') + line('M112 104H212V36Z', 'k fox') + text(92, 60, '×2')],
    ratio: ['Two blue beads for every three orange beads', many(2, r => many(2, i => dot(60 + i * 26, 44 + r * 40, 'fb', 10)) + text(114, 50 + r * 40, ':', 'l') + many(3, i => dot(142 + i * 26, 44 + r * 40, 'fo', 10)))],
    range: ['A number line with the answers marked', line('M14 74H226') + many(9, i => line(`M${24 + i * 24} 68v12`) + text(24 + i * 24, 100, i)) + line('M76 74H206', 'b') + '<circle class="k open" cx="72" cy="74" r="6"/>' + line('M200 66l10 8l-10 8', 'b')],
    balance: ['A balance with equal sides', line('M120 26V108M84 112H156M44 42H196M44 42L26 72H62ZM196 42L178 72H214Z') + line('M20 72H68M172 72H220', 'o') + text(44, 98, 'x + 3') + text(196, 98, '7')],
    machine: ['A machine that turns x into y', rect(78, 36, 84, 56, 'k fbx') + text(120, 69, 'rule') + text(24, 70, 'x', 'l') + text(216, 70, 'y', 'l') + line('M40 64H70M62 56l8 8l-8 8M170 64H200M192 56l8 8l-8 8', 'o')],
    slope: ['A line that goes across 2 and up 1', axes + line('M60 92L184 30', 'b') + line('M92 76H140V52', 'o') + text(116, 92, 'across', 's') + text(160, 72, 'up', 's')],
    cross: ['Two lines that cross at one point', axes + line('M66 100L182 24', 'b') + line('M66 30L182 98', 'o') + dot(120, 64, 'fg2', 6)],
    scatter: ['Dots that follow a line', axes + line('M66 100L186 24', 'g') + [[76, 98], [92, 78], [106, 80], [122, 60], [138, 62], [152, 42], [172, 38]].map(([x, y]) => dot(x, y)).join('')],
    parabola: ['A curve with its turning point marked', axes + line('M78 18Q124 178 170 18', 'b') + dot(124, 98, 'fo', 6)],
    hill: ['A hill-shaped curve with the top marked', axes + line('M74 106Q124 -46 174 106', 'b') + line('M94 30H154', 'g') + dot(124, 30, 'fo', 6)],
    tangent: ['A curve with a line that shows how steep it is', axes + line('M66 106Q150 104 180 18', 'b') + line('M104 108L182 48', 'o') + dot(143, 78, 'fo', 5)],
    area: ['The area under a curve, colored in', axes + '<path class="fbx" d="M84 112V80Q130 60 166 28V112Z"/>' + line('M66 88Q130 66 178 16', 'b') + line('M84 112V80M166 112V28', 'g')],
    near: ['A curve that gets close to one point from both sides', axes + line('M66 96Q100 88 119 66M129 60Q150 46 184 40', 'b') + '<circle class="o open" cx="124" cy="63" r="6"/>' + line('M60 63H116', 'g')],
    wave: ['A wave that goes up and down between 1 and −1', line('M30 12V116M30 64H224', 'g') + line('M30 64C54 4 74 4 98 64S142 124 166 64S206 8 222 40', 'b') + text(16, 24, '1') + text(16, 114, '−1')],
    right: ['A right triangle', triangle + text(120, 122, 'adjacent', 's') + text(210, 68, 'opposite', 's') + text(86, 54, 'hypotenuse', 's')],
    squares: ['A right triangle with sides a, b and c', triangle + text(120, 122, 'a') + text(194, 68, 'b') + text(110, 56, 'c') + text(52, 26, 'a² + b² = c²', 's')],
    square: ['A square with the same length on each side', many(9, i => rect(84 + (i % 3) * 26, 18 + Math.floor(i / 3) * 26, 26, 26, 'k fbx')) + text(66, 62, '3') + text(122, 116, '3 × 3 = 9')],
    slide: ['A triangle that slides across', line('M36 96H76V44Z', 'k fbx') + line('M150 82H190V30Z', 'k fox') + line('M88 76L138 60M128 56l10 4l-7 9', 'g')],
    power: ['Ten to the power of three is 1,000', text(120, 48, '10³ = 10 × 10 × 10', '') + text(120, 88, '= 1,000', 'l')],
    letters: ['Letter tiles and number tiles sorted into groups', many(3, i => rect(28 + i * 32, 34, 26, 50, 'k fbx') + text(41 + i * 32, 64, 'x')) + many(4, i => rect(142 + (i % 2) * 34, 34 + (i > 1) * 28, 26, 22, 'k fox') + text(155 + (i % 2) * 34, 50 + (i > 1) * 28, '1', 's')) + text(120, 112, '3x + 4')],
    cancel: ['The same part crossed out on the top and the bottom', text(120, 48, '(x + 2)(x − 2)') + line('M62 64H178') + text(120, 92, '(x − 2)') + line('M130 52L172 32M98 98L142 78', 'o')],
    table: ['A two-way table', table([['', 'Yes', 'No'], ['A', '12', '18'], ['B', '9', '6']], 45, 14, 50, 34, (r, c) => (r === 1 && c === 1 ? 'fox' : ''))],
    bag: ['A bag with 2 blue and 3 orange counters', line('M82 30Q60 118 84 118H156Q180 118 158 30M74 30H166') + dot(100, 98) + dot(122, 100, 'fo') + dot(142, 96, 'fo') + dot(110, 76, 'fo') + dot(132, 74)],
    tree: ['A tree that shows every choice', line('M40 64L104 34M40 64L104 94M104 34L170 18M104 34L170 48M104 94L170 80M104 94L170 112') + dot(40, 64, 'fo', 7) + dot(104, 34) + dot(104, 94) + many(4, i => dot(170, [18, 48, 80, 112][i], 'fb'))],
    mean: ['Bars with a line at their average', bars([3, 5, 2, 6]) + line('M50 52H204', 'od') + text(222, 57, 'mean', 's')],
    bell: ['A bell curve with the mean in the middle', line('M14 108H226') + line(bell, 'b') + line('M120 24V108', 'od') + text(120, 126, 'mean', 's')],
    sample: ['A small group taken out of a big one', '<ellipse class="k" cx="84" cy="64" rx="70" ry="50"/>' + many(12, i => dot(48 + (i % 4) * 24, 44 + Math.floor(i / 4) * 20, i === 5 || i === 6 ? 'fo' : 'fb', 6)) + line('M160 64H186M178 56l8 8l-8 8', 'g') + dot(204, 54, 'fo', 6) + dot(204, 76, 'fo', 6)],
    matrix: ['Numbers in rows and columns', line('M70 18H58V112H70M170 18H182V112H170') + [[2, 0], [0, 3]].map((row, r) => row.map((n, c) => text(92 + c * 56, 50 + r * 44, n, 'l')).join('')).join('')],
    vector: ['An arrow with its across and up parts', axes + line('M60 112L160 38M146 40l14 -2l-5 14', 'b') + line('M60 112H160', 'g') + line('M160 112V38', 'od') + text(112, 126, 'across', 's') + text(182, 80, 'up', 's')],
    ellipse: ['An ellipse with its middle and edge marked', line('M20 65H220M120 8V122', 'g') + '<ellipse class="b" cx="120" cy="65" rx="76" ry="44"/>' + dot(196, 65, 'fo', 6) + dot(120, 65, 'fb', 4)],
    corners: ['An area with its corners marked', axes + line('M60 112V44L150 112Z', 'k fbx') + dot(60, 112, 'fo') + dot(60, 44, 'fo') + dot(150, 112, 'fo')],
    proof: ['Three steps, one after the other', ['Know', 'Why', 'So'].map((t, i) => rect(14 + i * 78, 44, 56, 40, i === 2 ? 'k fox' : 'k fbx') + text(42 + i * 78, 69, t, 's') + (i < 2 ? line(`M${72 + i * 78} 64h16m-6 -6l6 6l-6 6`, 'o') : '')).join('')],
    ask: ['A question to work out', '<circle class="k fbx" cx="120" cy="64" r="44"/>' + text(120, 78, '?', 'xl')]
  };

  // The first line that fits the lesson's name is used.
  const FITS = [
    ['counting to|counting objects|count to 5', 'count'], ['count to|before and after|left and right|shapes and positions', 'line'], ['inside', 'inside'], ['sort by size', 'order'], ['sort', 'sort'],
    ['^rational numbers|negative numbers|integer op|add rational|divide rational', 'minus'], ['^real numbers|radical|rational exponent|factor quadratic|complete the square', 'square'],
    ['quadratic|polynomial zeros|function transform|transformations of func', 'parabola'], ['optimization', 'hill'], ['bivariate|scatter|regression', 'scatter'],
    ['skip-count|count by|missing number|pattern|arithmetic seq|^sequence|parametric', 'pattern'], ['geometric seq|series|exponential|compound interest|^exponents|integer exp|logarithm', 'grow'],
    ['two-way|frequency|conditional probability|bayes', 'table'], ['scientific|multiply by 10', 'power'],
    ['decimal', 'decimal'], ['compare functions|slope|graph a line|proportional graphs|linear functions', 'slope'],
    ['equivalent fractions|compare fractions|unlike|^fractions on a number|operations with fractions|divide fractions|multiply fractions|convert fractions', 'fractions'], ['line plots with|fraction|mixed number', 'fraction'],
    ['statistical', 'mean'], ['length|measure|convert units', 'ruler'], ['more or less|more and fewer|big and small|compare|make groups', 'compare'], ['number bond|compose', 'whole'],
    ['line plot|picture graph|bar graph|data and charts', 'bars'], ['hypothesis|confidence|normal', 'bell'], ['inference|sampl', 'sample'], ['statistic|data', 'mean'],
    ['time', 'clock'], ['money|coins', 'coins'], ['equal groups|repeated|arrays|multiplication facts', 'array'], ['probability|expected value', 'bag'], ['permutation|counting principles|discrete', 'tree'],
    ['area models|unit squares', 'grid'], ['perimeter', 'around'], ['area of triangle', 'halfbox'], ['surface', 'net'], ['cylinder', 'cylinder'], ['cones', 'cone'], ['volume', 'box'],
    ['unit circle', 'unit'], ['circle', 'circle'], ['symmetry', 'mirror'], ['classify triangle', 'triangles'], ['percent|financial', 'percent'], ['word problem|stories', 'story'], ['place value|tens and ones', 'place'], ['odd and even', 'pairs'], ['\\bround|number line', 'line'],
    ['shape|quadrilateral', 'shapes'], ['proof', 'proof'], ['pythagorean', 'squares'], ['trigonometric functions', 'wave'], ['trigonometry|sine', 'right'], ['congruence|similarity|scale', 'similar'], ['\\bangle', 'angle'], ['coordinate', 'point'],
    ['multi-digit multiplication|two-digit numbers', 'split'], ['factor|multiple|divi', 'share'], ['order of op', 'order2'], ['\\bratios?\\b|\\brate|proportion', 'ratio'],
    ['inequal', 'range'], ['matrix systems|systems', 'cross'], ['matri|eigen|linear algebra', 'matrix'], ['linear programming', 'corners'], ['area under|integra', 'area'], ['derivative|calculus|differential', 'tangent'], ['limit', 'near'], ['vector|complex', 'vector'], ['conic', 'ellipse'],
    ['rational expression', 'cancel'], ['polynomial', 'letters'], ['transformation|translation', 'slide'], ['function|model', 'machine'], ['equation|expression', 'balance'], ['add', 'add'], ['subtract', 'take']
  ].map(([words, name]) => [new RegExp(words), name]);
  window.numoraLessonArt = lesson => {
    const name = (FITS.find(([words]) => words.test(String(lesson).toLowerCase())) || [null, 'ask'])[1], [label, art] = ART[name];
    return { name, label, svg: `<svg class="teach-drawing" viewBox="0 0 240 130" role="img" aria-label="${label}">${art}</svg>` };
  };
  window.numoraLessonArt.all = ART;
})();
