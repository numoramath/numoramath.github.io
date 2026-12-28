/* The 100 math words and 30 formulas, in English and Spanish, and the two quizzes made from them:
   the Word quiz (on Math vocabulary) and the Formula quiz (on Math reference).
   A topic line is "# Topic | Tema". A word line is "Word | meaning | Palabra | significado".
   Load it before feature-pack-200.js and feature-pack-500.js, which show the same lists. */
(() => {
  const WORDS = `
# Arithmetic | Aritmética
Sum | The answer when you add | Suma | El resultado de sumar
Difference | The answer when you subtract | Diferencia | El resultado de restar
Product | The answer when you multiply | Producto | El resultado de multiplicar
Quotient | The answer when you divide | Cociente | El resultado de dividir
Remainder | What is left over after dividing | Residuo | Lo que sobra al dividir
Factor | A whole number that divides another one evenly | Factor | Un número entero que divide a otro sin que sobre nada
Multiple | A number you get when you skip-count, like 5, 10, 15 | Múltiplo | Un número que sale al contar de tanto en tanto, como 5, 10, 15
Prime | A number with only two factors: 1 and itself | Número primo | Un número con solo dos divisores: 1 y él mismo
Composite | A number with more than two factors | Número compuesto | Un número con más de dos divisores
Absolute Value | How far a number is from zero | Valor absoluto | A qué distancia está un número del cero
# Fractions | Fracciones
Numerator | The top number of a fraction | Numerador | El número de arriba de una fracción
Denominator | The bottom number: how many equal parts make the whole | Denominador | El número de abajo: cuántas partes iguales forman el entero
Equivalent | Fractions that look different but are worth the same | Equivalentes | Fracciones que se ven distintas pero valen lo mismo
Improper | A fraction whose top is as big as the bottom, or bigger | Impropia | Una fracción cuyo número de arriba es igual o mayor que el de abajo
Mixed Number | A whole number together with a fraction | Número mixto | Un número entero junto con una fracción
Reciprocal | A fraction turned upside down | Recíproco | Una fracción puesta al revés
LCD | The smallest bottom number that two fractions can share | Mínimo común denominador | El número de abajo más pequeño que dos fracciones pueden compartir
Simplify | Divide the top and the bottom by the same number until you can’t anymore | Simplificar | Dividir arriba y abajo entre el mismo número hasta no poder más
Unit Fraction | A fraction with 1 on top | Fracción unitaria | Una fracción con un 1 arriba
Ratio | A way to compare two amounts, like 2 to 3 | Razón | Una forma de comparar dos cantidades, como 2 a 3
# Algebra | Álgebra
Variable | A letter that stands for a number | Variable | Una letra que representa un número
Coefficient | The number in front of a letter, like the 4 in 4x | Coeficiente | El número delante de una letra, como el 4 en 4x
Constant | A number that never changes, like the 7 in x + 7 | Constante | Un número que nunca cambia, como el 7 en x + 7
Expression | Numbers and letters together, with no equals sign | Expresión | Números y letras juntos, sin signo igual
Equation | A math sentence that says two things are equal | Ecuación | Una frase matemática que dice que dos cosas son iguales
Inequality | A math sentence with <, >, ≤ or ≥ | Desigualdad | Una frase matemática con <, >, ≤ o ≥
Slope | How steep a line is | Pendiente | Qué tan inclinada está una recta
Intercept | Where a line crosses an axis | Intersección con un eje | Donde una recta cruza un eje
Function | A rule that gives exactly one output for each input | Función | Una regla que da una sola salida para cada entrada
Domain | All the inputs a function can take | Dominio | Todas las entradas que acepta una función
# Geometry | Geometría
Acute Angle | An angle smaller than 90° | Ángulo agudo | Un ángulo menor que 90°
Right Angle | An angle of exactly 90° | Ángulo recto | Un ángulo de exactamente 90°
Obtuse Angle | An angle between 90° and 180° | Ángulo obtuso | Un ángulo entre 90° y 180°
Perimeter | The distance around a shape | Perímetro | La distancia alrededor de una figura
Area | How many squares fit inside a flat shape | Área | Cuántos cuadrados caben dentro de una figura plana
Circumference | The distance around a circle | Circunferencia | La distancia alrededor de un círculo
Radius | The distance from the center of a circle to its edge | Radio | La distancia del centro de un círculo a su borde
Diameter | The distance across a circle through its center | Diámetro | La distancia de lado a lado de un círculo por su centro
Congruent | The same size and the same shape | Congruentes | Del mismo tamaño y la misma forma
Similar | The same shape, but maybe a different size | Semejantes | De la misma forma, pero quizá de otro tamaño
# Statistics | Estadística
Mean | Add all the numbers, then divide by how many there are | Media | Suma todos los números y divide entre cuántos hay
Median | The middle number when they are in order | Mediana | El número del medio cuando están en orden
Mode | The number that shows up the most | Moda | El número que más se repite
Range | The biggest number minus the smallest | Rango | El número mayor menos el menor
Outlier | A number that is far away from all the others | Valor atípico | Un número que está muy lejos de los demás
Quartile | One of the three numbers that split ordered data into four equal parts | Cuartil | Uno de los tres números que dividen los datos ordenados en cuatro partes iguales
IQR | The third quartile minus the first quartile | Rango intercuartílico | El tercer cuartil menos el primero
Variance | The average of the squared distances from the mean | Varianza | El promedio de las distancias a la media, al cuadrado
Std Dev | How spread out the numbers are: the square root of the variance | Desviación estándar | Qué tan separados están los números: la raíz cuadrada de la varianza
Sample | A smaller group picked from a bigger group | Muestra | Un grupo pequeño elegido de uno más grande
# Probability | Probabilidad
Trial | Doing the experiment one time, like one coin flip | Ensayo | Hacer el experimento una vez, como lanzar una moneda
Outcome | One thing that can happen | Resultado posible | Una cosa que puede pasar
Event | A group of outcomes you care about, like rolling an even number | Suceso | Un grupo de resultados que te interesan, como sacar un número par
Sample Space | The list of everything that can happen | Espacio muestral | La lista de todo lo que puede pasar
Theoretical | The chance you work out with math, before you try it | Probabilidad teórica | La probabilidad que calculas antes de probar
Experimental | The chance you find by trying it many times | Probabilidad experimental | La probabilidad que hallas probando muchas veces
Independent | One event does not change the chance of the other | Independientes | Un suceso no cambia la probabilidad del otro
Dependent | The first event changes the chance of the second | Dependientes | El primer suceso cambia la probabilidad del segundo
Complement | The chance that the event does not happen | Complemento | La probabilidad de que el suceso no pase
Mutually Exclusive | Two events that can’t happen at the same time | Mutuamente excluyentes | Dos sucesos que no pueden pasar a la vez
# Trig | Trigonometría
Sine | Opposite side ÷ hypotenuse | Seno | Lado opuesto ÷ hipotenusa
Cosine | Side next to the angle ÷ hypotenuse | Coseno | Lado junto al ángulo ÷ hipotenusa
Tangent | Opposite side ÷ side next to the angle | Tangente | Lado opuesto ÷ lado junto al ángulo
Hypotenuse | The longest side of a right triangle | Hipotenusa | El lado más largo de un triángulo rectángulo
Adjacent | The side next to the angle, not the longest one | Adyacente | El lado junto al ángulo que no es el más largo
Opposite | The side across from the angle | Opuesto | El lado que está enfrente del ángulo
Radian | The angle you get when the arc is as long as the radius | Radián | El ángulo que sale cuando el arco mide lo mismo que el radio
Unit Circle | A circle with a radius of 1 | Círculo unitario | Un círculo de radio 1
Amplitude | How high a wave goes from its middle line | Amplitud | Cuánto sube una onda desde su línea del medio
Period | How long it takes a wave to repeat | Período | Cuánto tarda una onda en repetirse
# Calculus | Cálculo
Limit | The number a function gets closer and closer to | Límite | El número al que una función se acerca cada vez más
Derivative | How fast something is changing at one moment | Derivada | Qué tan rápido cambia algo en un momento
Integral | The total area under a curve | Integral | El área total debajo de una curva
Tangent Line | A line that touches a curve at one point and has the same slope there | Recta tangente | Una recta que toca una curva en un punto y tiene ahí la misma pendiente
Continuity | A graph with no jumps, holes or breaks | Continuidad | Una gráfica sin saltos, huecos ni cortes
Inflection Point | Where a curve changes the way it bends | Punto de inflexión | Donde una curva cambia la forma en que se dobla
Critical Point | Where the derivative is 0 or does not exist | Punto crítico | Donde la derivada es 0 o no existe
Antiderivative | What you get when you undo a derivative | Antiderivada | Lo que sale al deshacer una derivada
Chain Rule | The rule for the derivative of a function inside another function | Regla de la cadena | La regla para derivar una función dentro de otra
Product Rule | The rule for the derivative of two functions multiplied together | Regla del producto | La regla para derivar dos funciones multiplicadas
# Number Theory | Teoría de números
GCF | The biggest number that divides both numbers evenly | Máximo común divisor | El número más grande que divide a los dos sin que sobre nada
LCM | The smallest number that both numbers divide evenly | Mínimo común múltiplo | El número más pequeño que los dos dividen sin que sobre nada
Even | A number you can split into two equal whole numbers | Par | Un número que puedes dividir en dos partes enteras iguales
Odd | A whole number that leaves 1 left over when you divide by 2 | Impar | Un número entero al que le sobra 1 al dividir entre 2
Modulo | A way to ask for just the remainder | Módulo | Una forma de pedir solo el residuo
Coprime | Two numbers whose greatest common factor is 1 | Primos entre sí | Dos números cuyo máximo común divisor es 1
Perfect Square | A whole number times itself, like 7 × 7 = 49 | Cuadrado perfecto | Un número entero por sí mismo, como 7 × 7 = 49
Perfect Cube | A whole number used three times, like 2 × 2 × 2 = 8 | Cubo perfecto | Un número entero multiplicado tres veces, como 2 × 2 × 2 = 8
Fibonacci | A list where each number is the sum of the two before it | Fibonacci | Una lista donde cada número es la suma de los dos anteriores
Factorial | A number times every whole number below it, like 4 × 3 × 2 × 1 | Factorial | Un número por todos los enteros menores que él, como 4 × 3 × 2 × 1
# Logic & Sets | Lógica y conjuntos
Set | A group of different things | Conjunto | Un grupo de cosas diferentes
Union | Everything that is in one set or the other: A ∪ B | Unión | Todo lo que está en un conjunto o en el otro: A ∪ B
Intersection | Only what is in both sets: A ∩ B | Intersección de conjuntos | Solo lo que está en los dos conjuntos: A ∩ B
Subset | A set that fits completely inside another set | Subconjunto | Un conjunto que cabe entero dentro de otro
Empty Set | A set with nothing in it: ∅ | Conjunto vacío | Un conjunto sin nada: ∅
Axiom | Something we agree is true without proving it | Axioma | Algo que aceptamos como cierto sin demostrarlo
Theorem | Something that has been proven true | Teorema | Algo que se ha demostrado que es cierto
Conjecture | A good guess that nobody has proven yet | Conjetura | Una buena suposición que nadie ha demostrado todavía
Counterexample | One example that shows a claim is wrong | Contraejemplo | Un ejemplo que muestra que una afirmación es falsa
Bijection | A perfect match: everything in one set goes with exactly one thing in the other | Biyección | Una pareja perfecta: cada cosa de un conjunto va con exactamente una del otro`;

  // [name, formula, name in Spanish, formula in Spanish when it is different]
  const FORMULAS = [
    ['Quadratic Formula', 'x = (−b ± √(b² − 4ac)) / 2a', 'Fórmula cuadrática'], ['Slope Formula', 'm = (y₂ − y₁) / (x₂ − x₁)', 'Fórmula de la pendiente'],
    ['Slope-Intercept', 'y = mx + b', 'Pendiente e intersección'], ['Point-Slope', 'y − y₁ = m(x − x₁)', 'Punto y pendiente'],
    ['Distance Formula', 'd = √((x₂ − x₁)² + (y₂ − y₁)²)', 'Fórmula de la distancia'], ['Midpoint Formula', 'M = ((x₁ + x₂)/2, (y₁ + y₂)/2)', 'Fórmula del punto medio'],
    ['Pythagorean Theorem', 'a² + b² = c²', 'Teorema de Pitágoras'], ['Circle Area', 'A = πr²', 'Área del círculo'],
    ['Circumference', 'C = 2πr = πd', 'Circunferencia'], ['Triangle Area', 'A = ½bh', 'Área del triángulo'],
    ['Trapezoid Area', 'A = ½(b₁ + b₂)h', 'Área del trapecio'], ['Cylinder Volume', 'V = πr²h', 'Volumen del cilindro'],
    ['Cone Volume', 'V = ⅓πr²h', 'Volumen del cono'], ['Sphere Volume', 'V = ⁴⁄₃πr³', 'Volumen de la esfera'],
    ['Sphere Surface Area', 'SA = 4πr²', 'Superficie de la esfera'], ['Prism Volume', 'V = l × w × h', 'Volumen del prisma'],
    ['Simple Interest', 'I = P × r × t', 'Interés simple'], ['Compound Interest', 'A = P(1 + r/n)^(nt)', 'Interés compuesto'],
    ['Arithmetic nth Term', 'aₙ = a₁ + (n − 1)d', 'Término n aritmético'], ['Geometric nth Term', 'aₙ = a₁ · r^(n − 1)', 'Término n geométrico'],
    ['Combinations', 'nCr = n! / (r!(n − r)!)', 'Combinaciones'], ['Permutations', 'nPr = n! / (n − r)!', 'Permutaciones'],
    ['SOH-CAH-TOA', 'sin = O/H, cos = A/H, tan = O/A', 'SOH-CAH-TOA'], ['Law of Cosines', 'c² = a² + b² − 2ab·cos(C)', 'Ley de cosenos'],
    ['Law of Sines', 'a/sin(A) = b/sin(B) = c/sin(C)', 'Ley de senos'], ['Z-Score', 'z = (x − μ) / σ', 'Puntuación z'],
    ['Mean (Average)', 'x̄ = (Σx) / n', 'Media (promedio)'], ['Percent Change', '% = ((New − Old) / Old) × 100', 'Cambio de porcentaje', '% = ((Nuevo − Viejo) / Viejo) × 100'],
    ['Exponent Product', 'xᵃ · xᵇ = x^(a+b)', 'Producto de potencias'], ['Logarithm Rule', 'log_b(x·y) = log_b(x) + log_b(y)', 'Regla de los logaritmos']
  ];

  const topics = {}, topicNames = {};
  let topic = '';
  WORDS.trim().split('\n').forEach(line => {
    const parts = line.replace(/^#\s*/, '').split('|').map(part => part.trim());
    if (line[0] === '#') { topic = parts[0]; topics[topic] = []; topicNames[topic] = parts[1]; }
    else topics[topic].push({ term: parts[0], clue: parts[1], es: parts[2], clueEs: parts[3] });
  });
  window.numoraGlossary = { topics, topicNames, formulas: FORMULAS };

  // ---------- the quizzes ----------
  const content = document.querySelector('#app-content');
  if (!content) return;
  const KEY = 'numoraWordQuiz', LENGTH = 10, PRIZE = 10;
  const es = () => localStorage.getItem('numoraLanguage') === 'es';
  const say = (en, sp) => (es() ? sp : en);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const saved = () => { try { const data = JSON.parse(localStorage.getItem(KEY) || '{}'); return data && typeof data === 'object' && !Array.isArray(data) ? data : {}; } catch { return {}; } };
  const today = () => new Date().toDateString();

  const QUIZZES = {
    words: {
      page: '.math-vocabulary-page', title: () => say('Word quiz', 'Examen de palabras'),
      about: () => say('Read what it means, then pick the word.', 'Lee el significado y elige la palabra.'),
      make(kind) {
        const from = kind && topics[kind] ? [kind] : Object.keys(topics);
        const pool = from.flatMap(name => topics[name].map(word => ({ word, name })));
        return shuffle(pool).slice(0, LENGTH).map(({ word, name }) => {
          const show = w => say(w.term, w.es);
          return { ask: say(word.clue, word.clueEs), right: show(word), tag: say(name, topicNames[name]), choices: shuffle([word, ...shuffle(topics[name].filter(w => w !== word)).slice(0, 3)]).map(show) };
        });
      }
    },
    formulas: {
      page: '.math-reference-page', title: () => say('Formula quiz', 'Examen de fórmulas'),
      about: () => say('Read the name, then pick the formula.', 'Lee el nombre y elige la fórmula.'),
      make: () => shuffle(FORMULAS).slice(0, LENGTH).map(row => {
        const show = f => say(f[1], f[3] || f[1]);
        return { ask: say(row[0], row[2]), right: show(row), tag: say('Formulas', 'Fórmulas'), choices: shuffle([row, ...shuffle(FORMULAS.filter(f => f !== row)).slice(0, 3)]).map(show) };
      })
    }
  };
  const games = {};

  function start(id, kind = '') { games[id] = { kind, list: QUIZZES[id].make(kind), at: 0, right: 0, missed: [], picked: null, done: false }; }
  function finish(id) {
    const game = games[id], data = saved(), old = data[id] || {}, passed = game.right >= 8;
    game.done = true;
    game.prize = passed && old.day !== today() ? PRIZE : 0;
    data[id] = { best: Math.max(game.right, Number(old.best) || 0), day: game.prize ? today() : old.day || '' };
    localStorage.setItem(KEY, JSON.stringify(data));
    if (game.prize && typeof window.setXpBalance === 'function') window.setXpBalance(window.getXpBalance() + PRIZE, id === 'words' ? 'Word quiz' : 'Formula quiz');
  }

  function html(id) {
    const quiz = QUIZZES[id], game = games[id], best = saved()[id]?.best;
    const head = `<h2>🧩 ${quiz.title()}</h2>`;
    const topicPicker = id === 'words' ? `<label>${say('Topic', 'Tema')}<select data-wq-topic><option value="">${say('All topics', 'Todos los temas')}</option>${Object.keys(topics).map(name => `<option value="${esc(name)}"${game?.kind === name ? ' selected' : ''}>${esc(say(name, topicNames[name]))}</option>`).join('')}</select></label>` : '';
    if (!game) return `${head}<p>${quiz.about()} ${say(`${LENGTH} questions. Get 8 right for ${PRIZE} XP, once a day.`, `${LENGTH} preguntas. Acierta 8 y gana ${PRIZE} XP, una vez al día.`)}${best === undefined ? '' : ` <strong>${say(`Your best: ${best} of ${LENGTH}.`, `Tu mejor resultado: ${best} de ${LENGTH}.`)}</strong>`}</p><div class="wq-row">${topicPicker}<button type="button" class="primary-btn" data-wq="start">${say('Start the quiz →', 'Empezar →')}</button></div>`;
    if (game.done) return `${head}<p role="status" tabindex="-1" data-wq-focus><strong>${say(`You got ${game.right} of ${LENGTH}!`, `¡Acertaste ${game.right} de ${LENGTH}!`)}</strong> ${game.prize ? `🎉 +${game.prize} XP` : game.right >= 8 ? say('Great work! You already got today’s XP.', '¡Muy bien! Ya ganaste los XP de hoy.') : say('Look at the ones below, then try again.', 'Mira las de abajo e inténtalo otra vez.')}</p>
      ${game.missed.length ? `<ul class="wq-missed">${game.missed.map(q => `<li><strong>${esc(q.right)}</strong><span>${esc(q.ask)}</span></li>`).join('')}</ul>` : ''}<div class="wq-row">${topicPicker}<button type="button" class="primary-btn" data-wq="start">${say('Play again →', 'Jugar otra vez →')}</button></div>`;
    const q = game.list[game.at], open = game.picked === null;
    return `${head}<div class="wq-top"><span>${say(`Question ${game.at + 1} of ${LENGTH}`, `Pregunta ${game.at + 1} de ${LENGTH}`)} · ${esc(q.tag)}</span><span>${game.right} ✓</span></div>
      <p class="wq-ask" tabindex="-1" data-wq-focus>${esc(q.ask)}</p>
      <div class="wq-choices">${q.choices.map(c => `<button type="button" data-wq-pick="${esc(c)}" class="${open ? '' : c === q.right ? 'is-right' : c === game.picked ? 'is-wrong' : ''}"${open ? '' : ' disabled'}>${esc(c)}${open ? '' : c === q.right ? ' ✓' : c === game.picked ? ' ✗' : ''}</button>`).join('')}</div>
      <p role="status" class="wq-note">${open ? '' : game.picked === q.right ? say('✓ Right!', '✓ ¡Correcto!') : `${say('Not quite. It is', 'Casi. Es')} <strong>${esc(q.right)}</strong>.`}</p>
      ${open ? '' : `<button type="button" class="primary-btn" data-wq="next">${game.at + 1 === LENGTH ? say('See my score →', 'Ver mi resultado →') : say('Next →', 'Siguiente →')}</button>`}`;
  }
  function draw(id, focus) {
    const card = content.querySelector(`[data-wq-card="${id}"]`);
    if (!card) return;
    card.innerHTML = html(id);
    if (focus) card.querySelector(focus)?.focus({ preventScroll: true });
  }
  function addCards() {
    Object.entries(QUIZZES).forEach(([id, quiz]) => {
      const home = content.querySelector(quiz.page);
      if (!home || home.querySelector('[data-wq-card]')) return;
      delete games[id];
      home.insertAdjacentHTML('beforeend', `<section class="card wq-card" translate="no" data-wq-card="${id}"></section>`);
      draw(id);
    });
  }
  new MutationObserver(addCards).observe(content, { childList: true });
  addCards();

  content.addEventListener('click', event => {
    const button = event.target instanceof Element ? event.target.closest('[data-wq],[data-wq-pick]') : null, card = button?.closest('[data-wq-card]');
    if (!card) return;
    const id = card.dataset.wqCard, game = games[id];
    if (button.dataset.wq === 'start') { start(id, card.querySelector('[data-wq-topic]')?.value || ''); draw(id, '[data-wq-focus]'); return; }
    if (!game || game.done) return;
    if (button.dataset.wq === 'next') {
      if (game.at + 1 === LENGTH) finish(id);
      else { game.at++; game.picked = null; }
      draw(id, '[data-wq-focus]');
    } else if (game.picked === null && button.dataset.wqPick !== undefined) {
      const q = game.list[game.at];
      game.picked = button.dataset.wqPick;
      if (game.picked === q.right) game.right++; else game.missed.push(q);
      draw(id, '[data-wq="next"]');
    }
  });
})();
