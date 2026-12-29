/* Spanish for the calculators, quick solvers, unit tables, formulas and the extra numbers on the Progress page.
   Needs home-spanish.js first. The 100 math words have their own Spanish in math-glossary.js. */
(() => {
  const more = window.numoraSpanishMore;
  if (!more) return;
  more.words(window.numoraGlossary?.topicNames || {});
  more.words({
    // Everyday calculators
    'Everyday calculators': 'Calculadoras para todos los días', 'Pick one and type your numbers.': 'Elige una y escribe tus números.', 'Finance': 'Dinero', 'Conversions': 'Conversiones', 'Type a number': 'Escribe un número',
    'Square & Cube': 'Cuadrado y cubo', 'Percent Change': 'Cambio de porcentaje', 'Tip & Split': 'Propina y dividir', 'Discount Price': 'Precio con descuento', 'Simple Interest (t=1yr)': 'Interés simple (1 año)', 'Compound (2 yrs)': 'Interés compuesto (2 años)', 'Distance (d = r×t)': 'Distancia (velocidad × tiempo)', 'Simplify Ratio a:b': 'Simplificar la razón a:b', 'Proportion a/b = x/100': 'Proporción a/b = x/100', 'Unit Price ($/qty)': 'Precio por unidad', 'Midpoint (0,0)→(x,y)': 'Punto medio (0,0)→(x,y)', 'Distance (0,0)→(x,y)': 'Distancia (0,0)→(x,y)', 'Slope (0,0)→(x,y)': 'Pendiente (0,0)→(x,y)',
    'Circle Area & Circ.': 'Área y circunferencia', 'Triangle Area': 'Área del triángulo', 'Trapezoid (h=4)': 'Trapecio (altura 4)', 'Parallelogram Area': 'Área del paralelogramo', 'Cylinder Volume': 'Volumen del cilindro', 'Sphere Volume': 'Volumen de la esfera', 'Cone Volume': 'Volumen del cono', 'Hypotenuse √(a²+b²)': 'Hipotenusa √(a²+b²)', 'Comp. & Supp. Angle': 'Ángulo complementario y suplementario', 'Polygon Angle Sum': 'Suma de ángulos de un polígono',
    'Factorial (n!)': 'Factorial (n!)', 'Combinations nCr': 'Combinaciones nCr', 'Permutations nPr': 'Permutaciones nPr', 'Modulo (a mod b)': 'Residuo (a mod b)', 'Divisibility Check': '¿Entre qué se divide?', 'Prime Checker': '¿Es primo?', 'Fibonacci F(n)': 'Fibonacci F(n)', 'Decimal → Binary': 'Decimal → binario', 'Decimal → Hex': 'Decimal → hexadecimal', '°C → °F & K': '°C → °F y K', 'Miles → Kilometers': 'Millas → kilómetros', 'Pounds → Kilograms': 'Libras → kilogramos', 'Feet → Centimeters': 'Pies → centímetros', 'Hours & Min → Sec': 'Horas y minutos → segundos', 'Fraction a/b → %': 'Fracción a/b → %', 'Improper a/b → Mixed': 'Impropia a/b → mixto', 'Scientific Notation': 'Notación científica',
    'Old': 'Antes', 'New': 'Después', 'Bill ($)': 'Cuenta ($)', 'People': 'Personas', 'Price ($)': 'Precio ($)', 'Off (%)': 'Descuento (%)', 'Principal': 'Dinero inicial', 'Rate (%)': 'Interés (%)', 'Speed': 'Velocidad', 'Qty': 'Cantidad', 'Radius r': 'Radio r', 'Radius': 'Radio', 'Base': 'Base', 'Base 1': 'Base 1', 'Base 2': 'Base 2', 'Height': 'Altura', 'Angle (°)': 'Ángulo (°)', 'Sides n': 'Lados n', 'Miles': 'Millas', 'Pounds': 'Libras', 'Feet': 'Pies', 'Hours': 'Horas', 'Minutes': 'Minutos', 'Num a': 'Arriba a', 'Den b': 'Abajo b',
    'Undefined (vertical)': 'No existe (vertical)', 'n is a whole number from 0 to 20': 'n es un número entero de 0 a 20', 'Not prime': 'No es primo', 'Use whole numbers': 'Usa números enteros', 'Not div. by 2,3,4,5,6,9,10': 'No se divide entre 2, 3, 4, 5, 6, 9 ni 10', 'Try a number up to 1,000,000,000,000': 'Prueba un número hasta 1,000,000,000,000', 'Old ≠ 0': 'Antes no puede ser 0', 'People > 0': 'Escribe al menos 1 persona', 'Qty > 0': 'La cantidad debe ser mayor que 0',
    // Quick solvers
    'Quick solvers': 'Resultados rápidos', 'Pick a topic and type two numbers. Every answer shows up at once.': 'Elige un tema y escribe dos números. Verás todos los resultados a la vez.', 'Decimals': 'Decimales', 'Percents': 'Porcentajes', 'Stats': 'Estadística', 'Combinatorics': 'Contar formas', 'Sequences': 'Sucesiones',
    'The bottom number can’t be 0': 'El número de abajo no puede ser 0', 'Use numbers that are 0 or more': 'Usa números de 0 o más', 'Use whole numbers here': 'Aquí usa números enteros', 'a is: Even': 'a es: par', 'a is: Odd': 'a es: impar', 'a + b is: Even': 'a + b es: par', 'a + b is: Odd': 'a + b es: impar', 'Is a prime? Yes': '¿a es primo? Sí', 'Is a prime? No': '¿a es primo? No', 'Which is bigger? a': '¿Cuál es mayor? a', 'Which is bigger? b': '¿Cuál es mayor? b', 'Which is bigger? They are equal': '¿Cuál es mayor? Son iguales',
    // Units, formulas, words and mental math
    'More units': 'Más unidades', 'Type a number to change it into ten units at once.': 'Escribe un número y cámbialo a diez unidades a la vez.', 'Your number': 'Tu número', 'Length': 'Longitud', 'Mass': 'Masa', 'Area': 'Área', 'Angles': 'Ángulos', 'Data': 'Datos', 'Energy': 'Energía', 'Pressure': 'Presión', 'Ratios': 'Razones', 'Power': 'Potencia',
    'Formulas': 'Fórmulas', 'No formulas match your search.': 'No hay fórmulas con esa búsqueda.', 'More math words': 'Más palabras de matemáticas', 'Pick a topic, or use the search box at the top.': 'Elige un tema o usa el buscador de arriba.', 'No words here match your search.': 'No hay palabras con esa búsqueda.',
    'Mental math': 'Cálculo mental', 'One question at a time, for as long as you like. Each right answer gives 5 XP.': 'Una pregunta a la vez, todo el tiempo que quieras. Cada acierto da 5 XP.', 'Adding': 'Sumar', 'Taking away': 'Restar', 'Times': 'Multiplicar', 'Find x': 'Hallar x', 'Squares': 'Cuadrados', 'Pick a kind and type the answer.': 'Elige un tipo y escribe la respuesta.', 'Type the answer.': 'Escribe la respuesta.', 'Type an answer first!': '¡Primero escribe una respuesta!',
    // Progress
    'All badges': 'Todas las insignias', '⬇ Export CSV Report': '⬇ Descargar informe CSV', '📈 Show more numbers': '📈 Ver más números', 'Rank': 'Rango', 'Total Solved': 'Total resueltas', 'Current Streak': 'Racha actual', 'XP / Question': 'XP por pregunta', 'Est. Focus Time': 'Tiempo de estudio', 'Next Milestone': 'Próxima meta'
  });

  // Number line-up (game-room-more.js) and the two-player notes in the word games
  more.words({
    'Number line-up': 'Números en fila', 'Tap the numbers in order.': 'Toca los números en orden.', 'New numbers': 'Otros números',
    'Tap the numbers from smallest to biggest.': 'Toca los números de menor a mayor.', 'Tap the numbers from biggest to smallest.': 'Toca los números de mayor a menor.',
    '✓ Row done! Tap the numbers from smallest to biggest.': '✓ ¡Fila lista! Toca los números de menor a mayor.', '✓ Row done! Tap the numbers from biggest to smallest.': '✓ ¡Fila lista! Toca los números de mayor a menor.',
    '. The answer is': '. La respuesta es', 'Tap the first letter of a word, then its last letter.': 'Toca la primera letra de una palabra y luego la última.', 'Pick a clue and fill in its word.': 'Elige una pista y escribe su palabra.', 'Tap a word, then tap what it means.': 'Toca una palabra y luego su significado.',
    'That’s not one of the words.': 'Esa no es una de las palabras.', 'Those don’t match.': 'Esas no van juntas.'
  });
  const tr = text => more.find(text) || text;
  // Balloon pop and Number detective (game-room-party.js)
  more.words({
    'Balloon pop': 'Revienta globos', 'Pop the balloons that equal the number.': 'Revienta los globos que valen ese número.', 'New balloons': 'Otros globos',
    'Number detective': 'Detective de números', 'Use the clues to find the secret number.': 'Usa las pistas para hallar el número secreto.', 'New case': 'Otro caso', 'Which number fits every clue?': '¿Qué número cumple todas las pistas?',
    'It is odd.': 'Es impar.', 'It is even.': 'Es par.', 'It has one digit.': 'Tiene una cifra.', 'It has two digits.': 'Tiene dos cifras.',
    'It is a prime number.': 'Es un número primo.', 'It is not a prime number.': 'No es un número primo.', 'It is a square number.': 'Es un cuadrado perfecto.'
  });
  more.first([
    [/^Round (\d+) of (\d+)$/, (a, b) => `Ronda ${a} de ${b}`], [/^Case (\d+) of (\d+)$/, (a, b) => `Caso ${a} de ${b}`],
    [/^(🎈 Round done! )?Pop every balloon that equals (\S+)\.$/, (done, n) => `${done ? '🎈 ¡Ronda lista! ' : ''}Revienta todos los globos que valen ${n}.`],
    [/^💥 Pop! (\d+) more to find\.$/, n => `💥 ¡Pum! ${n === '1' ? 'Falta 1.' : `Faltan ${n}.`}`],
    [/^(.+ = \S+), not (\S+)\.( Out of hearts\. Try again!)?$/, (sum, n, out) => `${sum}, no ${n}.${out ? ' Te quedaste sin corazones. ¡Inténtalo otra vez!' : ''}`],
    [/^(🎉 )?You popped them all!( \+\d+ XP)?$/, (party, xp) => `${party || ''}¡Los reventaste todos!${xp || ''}`], [/^(🎉 )?You solved all (\d+) cases!( \+\d+ XP)?$/, (party, n, xp) => `${party || ''}¡Resolviste los ${n} casos!${xp || ''}`],
    [/^It is (more|less) than (\d+)\.$/, (how, n) => `Es ${how === 'more' ? 'mayor' : 'menor'} que ${n}.`], [/^Its last digit is (\d)\.$/, n => `Su última cifra es ${n}.`], [/^Its digits add up to (\d+)\.$/, n => `Sus cifras suman ${n}.`],
    [/^You can divide it by (\d) with nothing left over\.$/, n => `Se puede dividir entre ${n} sin que sobre nada.`],
    [/^(\d+) doesn’t fit clue (\d)\.$/, (n, clue) => `${n} no cumple la pista ${clue}.`], [/^✓ Yes, it was (\d+)! Which number fits every clue\?$/, n => `✓ ¡Sí, era ${n}! ¿Qué número cumple todas las pistas?`],
    [/^Out of hearts\. The secret number was (\d+)\. Try again!$/, n => `Te quedaste sin corazones. El número secreto era ${n}. ¡Inténtalo otra vez!`]
  ]);
  more.first([
    [/^Row (\d+) of (\d+)$/, (a, b) => `Fila ${a} de ${b}`], [/^Hearts left: (\d+)$/, n => `Corazones: ${n}`],
    [/^Not (\S+) yet\. Look for a (bigger|smaller) number\.$/, (n, how) => `Todavía no es ${n}. Busca un número ${how === 'bigger' ? 'mayor' : 'menor'}.`],
    [/^Out of hearts\. The next number was (\S+)\. Try again!$/, n => `Te quedaste sin corazones. El siguiente número era ${n}. ¡Inténtalo otra vez!`],
    [/^✓ (\S+) is right\. What comes next\?$/, n => `✓ ${n} está bien. ¿Cuál sigue?`],
    [/^(🎉 )?You lined up all (\d+) rows!$/, (party, n) => `${party || ''}¡Ordenaste las ${n} filas!`],
    [/^(⭐|🌙) goes first! (.+)$/, (who, rest) => `¡Empieza ${who}! ${tr(rest)}`], [/^(⭐|🌙) goes first!$/, who => `¡Empieza ${who}!`], [/^✓ (.+)! (⭐|🌙), go again!$/, (word, who) => `✓ ¡${tr(word)}! ${who}, ¡otra vez!`], [/^There’s one letter\. (⭐|🌙), it’s your turn\.$/, who => `Ahí va una letra. ${who}, te toca.`],
    [/^(⭐|🌙) goes next →$/, who => `Sigue ${who} →`],
    [/^(⭐|🌙) passed\. (⭐|🌙), you can try it!$/, (who, other) => `${who} pasó. ¡${other}, inténtalo tú!`],
    [/^(That’s not one of the words\.|Those don’t match\.|(?:⭐|🌙) passed\.) (⭐|🌙), it’s your turn\.$/, (why, who) => `${tr(why)} ${who}, te toca.`],
    [/^Practice (?:(\d+) of )?(\d+) missed questions? →$/, (some, n) => `Practica ${some ? `${some} de ` : ''}${n} ${n === '1' ? 'pregunta fallada' : 'preguntas falladas'} →`],
    [/^Practice (\d+) words? →$/, n => `Practica ${n} ${n === '1' ? 'palabra' : 'palabras'} →`]
  ]);

  // Answers with a number after the words. [words, words in Spanish]
  const LABELS = [
    ['Average', 'Promedio'], ['How far apart', 'Distancia entre ellos'], ['Simplest form', 'Forma más simple'], ['Upside down', 'Al revés'], ['Doubled', 'El doble'], ['Half', 'La mitad'], ['Squared', 'Al cuadrado'], ['Plus 1', 'Más 1'], ['Minus 1', 'Menos 1'], ['Times 3', 'Por 3'],
    ['Rounded to 1 place', 'Redondeado a 1 decimal'], ['Rounded to 2 places', 'Redondeado a 2 decimales'], ['Rounded down', 'Redondeado hacia abajo'], ['Rounded up', 'Redondeado hacia arriba'], ['Part after the point', 'Parte después del punto'], ['Distance from 0', 'Distancia al 0'],
    ['If ax + b = 0', 'Si ax + b = 0'], ['If x + a = b', 'Si x + a = b'], ['If ax = b', 'Si ax = b'], ['Slope from (0, 0) to (a, b)', 'Pendiente de (0, 0) a (a, b)'], ['Halfway from (0, 0) to (a, b)', 'La mitad entre (0, 0) y (a, b)'],
    ['Rectangle area', 'Área del rectángulo'], ['Rectangle perimeter', 'Perímetro del rectángulo'], ['Triangle area', 'Área del triángulo'], ['Right triangle’s longest side', 'Lado más largo del triángulo rectángulo'], ['Circle area, radius a', 'Área del círculo, radio a'], ['Around a circle, radius a', 'Alrededor del círculo, radio a'], ['Cube volume, side a', 'Volumen del cubo, lado a'], ['Sphere volume, radius a', 'Volumen de la esfera, radio a'], ['Cylinder volume, radius a, height b', 'Volumen del cilindro, radio a, altura b'], ['Cone volume, radius a, height b', 'Volumen del cono, radio a, altura b'],
    ['In radians', 'En radianes'], ['Average change of x² from a to b', 'Cambio promedio de x² de a a b'],
    ['Mean', 'Media'], ['Range', 'Rango'], ['Sum', 'Suma'], ['Biggest', 'Mayor'], ['Smallest', 'Menor'], ['Variance', 'Varianza'], ['Standard deviation', 'Desviación estándar'], ['Geometric mean', 'Media geométrica'], ['Harmonic mean', 'Media armónica'], ['Z-score of a, with mean b and spread 1', 'Puntuación z de a, con media b y desviación 1'],
    ['Remainder of a ÷ b', 'Residuo de a ÷ b'], ['Next multiple of 5', 'Próximo múltiplo de 5'], ['Next multiple of 10', 'Próximo múltiplo de 10'], ['Factors of a', 'Divisores de a'], ['Add 1 up to a', 'Suma de 1 hasta a'], ['Last digit of a²', 'Última cifra de a²'],
    ['Chance of doubles on 2 dice', 'Probabilidad de dobles con 2 dados'], ['Chance of a total of 7 on 2 dice', 'Probabilidad de sumar 7 con 2 dados'], ['Ways to line up 3 things', 'Formas de ordenar 3 cosas'], ['Ways to line up 4 things', 'Formas de ordenar 4 cosas'], ['Outfits with a shirts and b pants', 'Conjuntos con a camisas y b pantalones'],
    ['Interest', 'Interés'], ['Divisible by', 'Se divide entre']
  ];
  const byName = new Map(LABELS), safe = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const N = '(-?[\\d.,]+)', line = (text, out) => [new RegExp(`^${text}$`), out];
  more.first([
    line(`(${LABELS.map(([en]) => safe(en)).sort((a, b) => b.length - a.length).join('|')}): (-?[\\d(∞—x].*)`, (name, rest) => `${byName.get(name)}: ${rest}`),
    line(`${N}% of ${N} = (.+)`, (a, b, c) => `${a}% de ${b} = ${c}`), line(`${N} is ${N}% of ${N}`, (a, b, c) => `${a} es el ${b}% de ${c}`),
    line('(.+) = no value', a => `${a} = no existe`), line(`(d/dx\\(.+\\)) at x = ${N}: (.+)`, (f, x, y) => `${f} en x = ${x}: ${y}`), line(`Slope of x² at x = ${N}: (.+)`, (x, y) => `Pendiente de x² en x = ${x}: ${y}`), line(`Area under y = ${N} from 0 to ${N}: (.+)`, (a, b, c) => `Área bajo y = ${a} de 0 a ${b}: ${c}`),
    line(`Groups you can make from ${N} things: (.+)`, (n, r) => `Grupos que puedes hacer con ${n} cosas: ${r}`), line(`Pairs from ${N} things: (.+)`, (n, r) => `Parejas con ${n} cosas: ${r}`), line(`Handshakes between ${N} people: (.+)`, (n, r) => `Saludos entre ${n} personas: ${r}`), line(`Ways ${N} dice can land: (.+)`, (n, r) => `Formas en que caen ${n} dados: ${r}`), line(`Ways ${N} coins can land: (.+)`, (n, r) => `Formas en que caen ${n} monedas: ${r}`),
    line(`Start at ${N}, add ${N} each time\\. 5th number: (.+)`, (a, b, r) => `Empieza en ${a} y suma ${b} cada vez. 5.º número: ${r}`), line(`Start at ${N}, times ${N} each time\\. 3rd number: (.+)`, (a, b, r) => `Empieza en ${a} y multiplica por ${b} cada vez. 3.er número: ${r}`),
    line(`(Triangular|Square|Cube) number ${N}: (.+)`, (k, n, r) => `Número ${{ Triangular: 'triangular', Square: 'cuadrado', Cube: 'cúbico' }[k]} ${n}: ${r}`), line(`Add 1 up to ${N}: (.+)`, (n, r) => `Suma de 1 hasta ${n}: ${r}`),
    line('15% tip: (\\$.+) · (\\$.+)/person', (a, b) => `Propina del 15%: ${a} · ${b} por persona`), line('Final: (\\$.+) \\(Save (\\$.+)\\)', (a, b) => `Precio final: ${a} (ahorras ${b})`), line('Interest: (\\$.+) · Total: (\\$.+)', (a, b) => `Interés: ${a} · Total: ${b}`), line('Distance = (.+)', d => `Distancia = ${d}`), line('(\\$.+) per unit', a => `${a} por unidad`), line('Area = (.+)', a => `Área = ${a}`), line('Sum = (.+)', a => `Suma = ${a}`), line('Composite \\(÷ (\\d+)\\)', d => `Compuesto (÷ ${d})`), line('(\\d+) is Prime!', p => `¡${p} es primo!`), line('Comp: (.+) · Supp: (.+)', (a, b) => `Complementario: ${a} · Suplementario: ${b}`), line('([\\d,]+) sec', s => `${s} segundos`),
    line('([\\d,]+) formulas for every grade\\. The search box at the top looks here too\\.', n => `${n} fórmulas para todos los grados. El buscador de arriba también las encuentra.`),
    line('✓ Right, it’s (.+)! \\+5 XP\\. Here’s another one\\.', a => `✓ ¡Sí, es ${a}! +5 XP. Aquí va otra.`), line('(.+) isn’t it\\. Try again!', a => `${a} no es. ¡Inténtalo otra vez!`), line('x \\+ (\\d+) = (\\d+)\\. What is x\\?', (a, b) => `x + ${a} = ${b}. ¿Cuánto es x?`), line('A rectangle is (\\d+) by (\\d+)\\. What is its area\\?', (a, b) => `Un rectángulo mide ${a} por ${b}. ¿Cuál es su área?`),
    line('(.+) learning progress', month => `Tu progreso de ${month}`), line('You’re on a (\\d+)-day streak\\. Keep it going!', n => `¡Llevas ${n} ${n === '1' ? 'día' : 'días seguidos'}! ¡Sigue así!`), line('Grade Rating: (.+)', l => `Tu nota: ${l}`), line('(.+) avg', x => `${x} de promedio`), line('([\\d,]+) mins', n => `${n} ${n === '1' ? 'minuto' : 'minutos'}`), line('([\\d,]+) / ([\\d,]+) lessons finished', (a, b) => `${a} / ${b} lecciones terminadas`)
  ]);
})();
