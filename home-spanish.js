/* Spanish for the home page: season corner, quests, daily cards, tips and short messages.
   lesson-spanish.js does the lessons. Words from here are tried first, and anything unknown goes on to it. */
(() => {
  const lesson = window.numoraLessonSpanish;

  // Signs and emoji before and after the words are kept, so leave them out here.
  const WORDS = {
    // Top cards
    'day streak': 'en racha', 'Play': 'Jugar', 'You won it today! A new one comes tomorrow.': '¡Ya lo ganaste hoy! Mañana habrá otro.', 'Not now': 'Ahora no', 'Finish': 'Terminar', 'Check': 'Comprobar', 'Next': 'Siguiente', 'Go': 'Ir', 'Done': 'Listo', 'New': 'Nuevo', 'Correct!': '¡Correcto!', 'Not yet. Try again!': 'Todavía no. ¡Inténtalo otra vez!',
    'Set up Numora for you': 'Prepara Numora a tu gusto', 'Your first steps': 'Tus primeros pasos', 'Set up your profile': 'Prepara tu perfil', 'Answer your first question': 'Responde tu primera pregunta', 'Look around My space': 'Mira Mi espacio', 'Picture color': 'Color de la foto', 'Your grade': 'Tu grado', 'Favorite subject': 'Materia favorita', 'Daily goal': 'Meta diaria', 'Your answer': 'Tu respuesta',
    'See my plan': 'Ver mi plan', 'See it again': 'Verlo otra vez', 'All done for today. Nice work!': '¡Todo listo por hoy. Buen trabajo!',
    'Weekly mix': 'Mezcla semanal', 'Practice again': 'Practicar otra vez', 'Play now': 'Jugar ahora',
    'Math': 'Matemáticas', 'Science': 'Ciencias', 'History': 'Historia', 'Coding': 'Programación', 'Geography': 'Geografía', 'Art & Music': 'Arte y música',
    'Peach': 'Durazno', 'Sky': 'Cielo', 'Mint': 'Menta', 'Grape': 'Uva', 'Rose': 'Rosa', 'Sunny': 'Soleado',
    // Season corner
    'Winter': 'Invierno', 'Spring': 'Primavera', 'Summer': 'Verano', 'Fall': 'Otoño', 'Theme': 'Tema',
    'Winter buddy': 'Amigo de invierno', 'Spring buddy': 'Amiga de primavera', 'Summer buddy': 'Amiga de verano', 'Fall buddy': 'Amiga de otoño',
    'Winter stickers': 'Calcomanías de invierno', 'Spring stickers': 'Calcomanías de primavera', 'Summer stickers': 'Calcomanías de verano', 'Fall stickers': 'Calcomanías de otoño',
    'Question of the day': 'Pregunta del día', 'Get it right to win a sticker!': '¡Acierta y gana una calcomanía!', 'Type a number first.': 'Primero escribe un número.', 'Sticker book': 'Álbum de calcomanías', 'See all seasons': 'Ver todas las estaciones', 'Not won yet': 'Aún no la ganas',
    'Pick another season at the top to win its sticker too!': '¡Elige otra estación arriba para ganar también su calcomanía!', 'Come back tomorrow for new questions.': 'Vuelve mañana para más preguntas.', 'Correct! Great work.': '¡Correcto! Buen trabajo.',
    'Snowman': 'Muñeco de nieve', 'Penguin': 'Pingüino', 'Scarf': 'Bufanda', 'Sled': 'Trineo', 'Hot cocoa': 'Chocolate caliente', 'Skis': 'Esquís', 'Tulip': 'Tulipán', 'Bee': 'Abeja', 'Butterfly': 'Mariposa', 'Chick': 'Pollito', 'Rainbow': 'Arcoíris', 'Ladybug': 'Mariquita', 'Ice cream': 'Helado', 'Dolphin': 'Delfín', 'Watermelon': 'Sandía', 'Seashell': 'Concha', 'Palm tree': 'Palmera', 'Sunshine': 'Sol', 'Pumpkin': 'Calabaza', 'Maple leaf': 'Hoja de arce', 'Owl': 'Búho', 'Apple': 'Manzana', 'Chestnut': 'Castaña', 'Hedgehog': 'Erizo',
    // The buddies. Jokes that only work in English have a Spanish joke in their place.
    'What do snowmen eat for breakfast? Frosted flakes!': '¿Qué desayunan los muñecos de nieve? ¡Copos!', 'Most snowflakes have six sides. That’s a hexagon!': 'Casi todos los copos de nieve tienen seis lados. ¡Eso es un hexágono!', 'What do you call a snowman in July? A puddle!': '¿Cómo se llama un muñeco de nieve en pleno verano? ¡Charco!', 'Snow looks white, but the tiny ice crystals in it are clear.': 'La nieve se ve blanca, pero sus pequeños cristales de hielo son transparentes.', 'What falls in winter but never gets hurt? Snow!': '¿Qué cae en invierno y nunca se lastima? ¡La nieve!', 'The first day of winter has the least daylight of the whole year.': 'El primer día del invierno es el que tiene menos luz de todo el año.',
    'What flower grows on your face? Tulips!': '¿Qué hace una abeja en el gimnasio? ¡Zum-ba!', 'Honeybees build their honeycomb out of hexagons.': 'Las abejas construyen su panal con hexágonos.', 'Can February March? No, but April May!': '¿Qué le dijo una flor a la primavera? ¡Gracias, por ti me abrí!', 'On the first day of spring, day and night are almost the same length.': 'El primer día de la primavera, el día y la noche duran casi lo mismo.', 'What does a bee use to fix its hair? A honeycomb!': '¿Por qué zumban las abejas? ¡Porque olvidaron la letra de la canción!', 'Lots of flowers have 3, 5 or 8 petals. Look for them outside!': 'Muchas flores tienen 3, 5 u 8 pétalos. ¡Búscalas afuera!',
    'Why don’t crabs share? Because they’re shellfish!': '¿Qué hace un pez en la playa? ¡Nada!', 'Crabs have ten legs, if you count the claws.': 'Los cangrejos tienen diez patas, si cuentas las pinzas.', 'Why did the teacher wear sunglasses? Because the class was so bright!': '¿Por qué la maestra usaba lentes de sol? ¡Porque sus alumnos eran muy brillantes!', 'More than one million Earths could fit inside the Sun.': 'Dentro del Sol cabrían más de un millón de Tierras.', 'What do elephants wear to the beach? Swimming trunks!': '¿Qué le dijo una ola a otra? ¡Nos vemos en la orilla!', 'The first day of summer has the most daylight of the whole year.': 'El primer día del verano es el que tiene más luz de todo el año.',
    'How do you fix a broken pumpkin? With a pumpkin patch!': '¿Qué le dijo una calabaza a otra? ¡Nos vemos en la sopa!', 'Leaves turn yellow and orange when their green color fades away.': 'Las hojas se ven amarillas y naranjas cuando pierden su color verde.', 'What did the tree say to the wind? Leaf me alone!': '¿Qué le dijo el árbol al viento? ¡Deja mis hojas en paz!', 'Squirrels hide nuts in the fall so they can eat them in winter.': 'Las ardillas esconden nueces en otoño para comerlas en invierno.', 'What do you get when you divide a pumpkin’s circumference by its diameter? Pumpkin pi!': '¿Qué obtienes al dividir la circunferencia de una calabaza entre su diámetro? ¡Pi de calabaza!', 'On the first day of fall, day and night are almost the same length.': 'El primer día del otoño, el día y la noche duran casi lo mismo.',
    // Quests
    'Daily quests': 'Misiones de hoy', 'Solve the daily math puzzle': 'Resuelve el acertijo del día', 'Win a game in the Game room': 'Gana un juego en la Sala de juegos', 'Get one right in another subject': 'Acierta una en otra materia', 'Answer a season question of the day': 'Responde una pregunta del día de la estación', 'Chest opened! New quests tomorrow': '¡Cofre abierto! Mañana habrá misiones nuevas',
    // Games
    'Tic-tac-toe': 'Tres en raya', 'Make 24': 'Forma 24', 'Make 10': 'Forma 10', 'Pair pop': 'Revienta parejas', 'Match up': 'Une las parejas', 'Word scramble': 'Palabras revueltas', 'True or false': 'Verdadero o falso', 'Word search': 'Sopa de letras', 'Crossword': 'Crucigrama', 'Word memory': 'Memoria de palabras',
    // Daily cards
    'QUICK HOME CHALLENGE': 'RETO RÁPIDO', 'Solve this quick warm-up for +15 bonus XP!': '¡Resuelve este calentamiento y gana 15 XP extra!', 'DAILY BONUS SPIN': 'GIRO DE HOY', 'Spin for bonus XP & hints': 'Gira y gana XP y pistas', 'Win +25 to +100 XP or Hint Tokens!': '¡Gana de 25 a 100 XP o pistas!', 'Spin': 'Girar', 'Spun': 'Listo', 'Come back tomorrow!': '¡Vuelve mañana!', 'You already claimed today’s spin reward.': 'Ya recibiste el premio de hoy.',
    'MATH FACT OF THE DAY': 'DATO MATEMÁTICO DEL DÍA', 'Did you know?': '¿Sabías que…?', 'Roman numerals have no symbol for zero.': 'Los números romanos no tienen un símbolo para el cero.', 'A "jiffy" is an actual unit of time: 1/100th of a second!': 'En inglés, un «jiffy» es una medida de tiempo: ¡una centésima de segundo!', 'Every odd number has the letter "e" in its English spelling.': 'En inglés, todos los números impares se escriben con la letra «e».', '2 and 5 are the only prime numbers that end in 2 or 5.': 'El 2 y el 5 son los únicos números primos que terminan en 2 o en 5.',
    '“Pure mathematics is, in its way, the poetry of logical ideas.” — Albert Einstein': '«Las matemáticas puras son, a su manera, la poesía de las ideas lógicas». — Albert Einstein', '“Mathematics is the music of reason.” — James Joseph Sylvester': '«Las matemáticas son la música de la razón». — James Joseph Sylvester', '“Every problem solved builds a stronger pathway in your brain.”': '«Cada problema que resuelves hace más fuerte tu cerebro».', '“Mistakes are proof that you are trying something new.”': '«Los errores demuestran que estás intentando algo nuevo».',
    // Tools on the home page
    'Infinite Sorted Math Practice': 'Práctica de matemáticas sin fin', 'Random # (1–300,000)': 'Al azar (1–300,000)', 'SORTED A–Z · 300,000+ PROBLEMS': 'DE LA A A LA Z · MÁS DE 300,000 PROBLEMAS', 'SORTED STUDY UTILITIES': 'HERRAMIENTAS DE ESTUDIO', 'Quick Math & Progress Tools': 'Herramientas rápidas', 'Converters': 'Conversores', 'Calculators': 'Calculadoras', 'Study Insights': 'Tu estudio', 'Sorted math topic': 'Tema', 'Problem number': 'Número del problema',
    'DAILY WORKSPACE': 'TU ESPACIO DE HOY', 'Practice, Progress & Habits': 'Práctica, progreso y hábitos', 'Quick Practice': 'Práctica rápida', 'Mastery & XP': 'Dominio y XP', 'Checklist & Moods': 'Lista y ánimo', 'Quick challenge': 'Reto rápido', 'Sprint': 'Carrera', 'Quick': 'Rápida', 'Snap': 'Chispa', 'Dash': 'Veloz', 'Roots': 'Raíces', 'Powers of 2': 'Potencias de 2', '10%/50% Pop': 'Porcentajes 10%/50%', 'Double It': 'El doble', 'Remainder': 'Residuo', 'Quick Mental Math': 'Cálculo mental rápido', 'Recent XP & Labs': 'XP y laboratorios', 'Surprise lab': 'Laboratorio sorpresa', 'Last 7 days:': 'Últimos 7 días:', 'Solve a question to see recent XP here.': 'Resuelve una pregunta para ver aquí tus XP.',
    'Explore math labs': 'Explora los laboratorios', 'Daily puzzle': 'Acertijo del día', 'Powers, roots, trig & history': 'Potencias, raíces, trigonometría e historial', 'Slope, intercepts & points': 'Pendiente, cortes y puntos', '10×10 grid, tax & discounts': 'Cuadrícula de 10×10, impuestos y descuentos', 'Prime factors & divisors': 'Factores primos y divisores', 'Spinners & live trials': 'Ruletas y pruebas', 'Compare shaded parts': 'Compara las partes con color', 'Equation balance': 'Balanza de ecuaciones', 'Solve step-by-step scales': 'Resuelve la balanza paso a paso', 'Geometry explorer': 'Explorador de geometría', 'Angles, shapes & area': 'Ángulos, figuras y área', 'Study & review': 'Estudia y repasa', 'View badges': 'Ver insignias', 'Schedule weekly lessons': 'Planea las lecciones de la semana', 'Revisit missed questions': 'Repasa las preguntas que fallaste', 'Quick spaced practice': 'Repaso rápido por días', 'TODAY’S TARGET': 'META DE HOY',
    'Tip: Use your Practice queue to line up lessons or visit the XP shop for topic hints.': 'Consejo: usa tu lista de práctica para preparar lecciones o visita la tienda de XP para conseguir pistas.',
    'Practice mixed operations and earn XP in a short challenge.': 'Practica operaciones mixtas y gana XP en un reto breve.', 'Start 1-minute challenge': 'Empezar reto de 1 minuto', 'Preview lesson': 'Vista previa', 'Add to queue': 'Añadir a la lista',
    // Lessons and the skill list
    'Tip: Read the numbers carefully before typing your answer.': 'Consejo: lee bien los números antes de escribir tu respuesta.', 'Tip: Answer within 6 seconds for a +5 Speed XP bonus!': 'Consejo: ¡responde en menos de 6 segundos y gana 5 XP extra!', 'Tip: Stuck? Try "Peek 1st digit" or "Show explanation" to learn the pattern.': 'Consejo: ¿no te sale? Prueba «Ver la 1.ª cifra» o «Mostrar explicación».', 'Jump to next unfinished': 'Ir a la siguiente sin terminar', 'Play 30s Math Blitz': 'Jugar 30 s de Blitz', 'Pin': 'Fijar', 'Pinned': 'Fijada', 'Time': 'Tiempo', 'Speed bonus! +5 XP': '¡Premio por rapidez! +5 XP',
    'You won!': '¡Ganaste!', 'New trophy in the Game room!': '¡Trofeo nuevo en la Sala de juegos!', 'Answer accuracy': 'Precisión de respuestas'
  };
  const LEARN = {
    'work out a problem in the right order': 'resolver un problema en el orden correcto', 'work with positive and negative numbers': 'trabajar con números positivos y negativos', 'rewrite expressions in a simpler form': 'escribir expresiones de una forma más simple', 'find the numbers that make two equations true': 'hallar los números que cumplen dos ecuaciones', 'find how steep a line is and where it goes': 'hallar qué tan inclinada está una recta y por dónde pasa', 'count all the ways something can happen': 'contar todas las formas en que algo puede pasar', 'tell where things are': 'decir dónde están las cosas',
    'understand this topic and use it to solve problems': 'entender este tema y a usarlo para resolver problemas', 'count, read, and place numbers': 'contar, leer y ubicar números', 'recognize shapes and use their geometric properties': 'reconocer figuras y a usar sus propiedades geométricas', 'compare values and explain which is greater': 'comparar valores y explicar cuál es mayor', 'spot a rule and use it to predict what comes next': 'encontrar una regla y a usarla para saber qué sigue', 'sort objects into groups and compare the groups': 'clasificar objetos en grupos y comparar los grupos', 'add numbers using a strategy that fits the problem': 'sumar con una estrategia que sirva para el problema', 'subtract numbers and check the result': 'restar números y comprobar el resultado', 'understand how a digit’s position changes its value': 'entender cómo la posición de una cifra cambia su valor', 'read clocks and solve time questions': 'leer relojes y resolver preguntas de tiempo', 'represent, compare, and calculate with fractions': 'representar, comparar y calcular con fracciones', 'measure quantities and use the right units': 'medir cantidades y usar las unidades correctas', 'solve problems using money and financial math': 'resolver problemas con dinero', 'turn a written situation into a math problem': 'convertir una situación escrita en un problema de matemáticas', 'read and interpret information shown in graphs': 'leer e interpretar gráficas', 'multiply using groups, arrays, and place value': 'multiplicar con grupos, arreglos y valor posicional', 'divide into equal groups and interpret quotients': 'dividir en grupos iguales y entender el cociente', 'find area, surface area, or volume': 'hallar el área, el área de la superficie o el volumen', 'measure the distance around shapes': 'medir el contorno de las figuras', 'read and calculate with decimal place value': 'leer decimales y calcular con ellos', 'use factors and multiples to describe number relationships': 'usar factores y múltiplos para relacionar números', 'locate and describe points on a coordinate grid': 'ubicar y describir puntos en un plano de coordenadas', 'compare quantities with ratios, rates, and proportions': 'comparar cantidades con razones, tasas y proporciones', 'connect percents to fractions and solve percent problems': 'relacionar porcentajes con fracciones y resolver problemas', 'write or solve equations and inequalities': 'escribir o resolver ecuaciones y desigualdades', 'describe likelihood and analyze possible outcomes': 'describir la probabilidad y analizar los resultados posibles', 'connect inputs and outputs using functions': 'relacionar entradas y salidas con funciones', 'use exponents to represent repeated multiplication': 'usar exponentes para multiplicaciones repetidas', 'use logarithms to find unknown exponents': 'usar logaritmos para hallar exponentes desconocidos', 'study how functions change and apply derivatives': 'estudiar cómo cambian las funciones y aplicar derivadas', 'use limits and integrals to analyze change and accumulated area': 'usar límites e integrales para analizar cambios y áreas', 'work with vectors and organize values in matrices': 'trabajar con vectores y organizar valores en matrices', 'summarize data and draw conclusions from it': 'resumir datos y sacar conclusiones', 'justify geometric relationships with clear reasoning': 'justificar relaciones geométricas con razones claras', 'use angle and side relationships in triangles': 'usar las relaciones entre ángulos y lados de los triángulos', 'classify numbers and reason about their values': 'clasificar números y razonar sobre sus valores'
  };

  const SEASON = { winter: 'el invierno', spring: 'la primavera', summer: 'el verano', fall: 'el otoño' };
  const OF_SEASON = { Winter: 'de invierno', Spring: 'de primavera', Summer: 'de verano', Fall: 'de otoño' };
  const THINGS = { snowmen: ['Cuántos', 'muñecos de nieve'], tulips: ['Cuántos', 'tulipanes'], 'ice creams': ['Cuántos', 'helados'], pumpkins: ['Cuántas', 'calabazas'] };
  // All of these are feminine words in Spanish, so "cuántas" and "quedan" always fit.
  const ITEMS = { snowballs: 'bolas de nieve', seeds: 'semillas', seashells: 'conchas', acorns: 'bellotas', buckets: 'cubetas', 'flower pots': 'macetas', pails: 'cubetas', baskets: 'canastas' };
  const MONTHS = { January: 'enero', February: 'febrero', March: 'marzo', April: 'abril', May: 'mayo', June: 'junio', July: 'julio', August: 'agosto', September: 'septiembre', October: 'octubre', November: 'noviembre', December: 'diciembre' };
  const SUMS = { Addition: 'Suma', Subtraction: 'Resta', Multiplication: 'Multiplicación', Division: 'División' };
  const LEVEL = { Starter: 'Inicial', Intermediate: 'Intermedio', Challenge: 'Reto' };
  const grade = name => ({ 'Pre-K': 'Preescolar', Kindergarten: 'Jardín de infancia', College: 'Universidad' })[name] || name.replace('Grade ', 'Grado ');
  const G = '(Pre-K|Kindergarten|Grade \\d+|College)', I = `(${Object.keys(ITEMS).join('|')})`;
  const many = (n, one, more) => `${n} ${Number(n) === 1 ? one : more}`;
  const word = text => WORDS[text] || text;

  // [English, (parts in brackets) => Spanish]. Season questions are made in season-corner.js.
  const LINES = [
    [/^Joined (\w+) (\d+), (\d+)$/, (m, d, y) => MONTHS[m] && `Te uniste el ${d} de ${MONTHS[m]} de ${y}`],
    [/^Game of the day: (.+)$/, name => `Juego del día: ${word(name)}`],
    [/^Win it today for (\d+) extra XP\.$/, n => `Gánalo hoy y recibe ${n} XP extra.`],
    [/^(\d+) days? in a row$/, n => many(n, 'día seguido', 'días seguidos')],
    [/^(\d+) days?$/, n => many(n, 'día', 'días')],
    [/^(\d+)% complete$/, n => `${n}% completado`],
    [/^(\d+)\/(\d+) done$/, (a, b) => `${a}/${b} hechas`],
    [/^(\d+) of (\d+) done$/, (a, b) => `${a} de ${b} listas`],
    [/^(\d+) of (\d+) done, from all your subjects\.$/, (a, b) => `${a} de ${b} listas, de todas tus materias.`],
    [/^(\d+) of (\d+) stickers$/, (a, b) => `${a} de ${b} calcomanías`],
    [/^Reach today’s goal of (\d+)$/, n => `Llega a la meta de hoy: ${n}`],
    [/^(\d+) questions a day$/, n => `${n} preguntas al día`],
    [/^(\d+) more questions? to reach today’s goal$/, n => `${Number(n) === 1 ? 'Falta' : 'Faltan'} ${many(n, 'pregunta', 'preguntas')} para la meta de hoy`],
    [new RegExp(`^(\\d+) questions from your ${G} lessons\\. One score each week!$`), (n, g) => `${n} preguntas de tus lecciones de ${grade(g).toLowerCase()}. ¡Una puntuación cada semana!`],
    [/^Your score this week: (\d+) of (\d+)\. A new week starts on Monday\.$/, (a, b) => `Tu puntuación de esta semana: ${a} de ${b}. El lunes empieza otra semana.`],
    [/^(Addition|Subtraction|Multiplication|Division) · Problem #([\d,]+) of ([\d,]+)$/, (kind, a, b) => `${SUMS[kind]} · Problema ${a} de ${b}`],
    [/^(Check|Go) \(\+(\d+) XP\)$/, (what, n) => `${WORDS[what]} (+${n} XP)`],
    [new RegExp(`^${G} Mastery$`), g => `Dominio de ${grade(g).toLowerCase()}`],
    [new RegExp(`^${G} Explorer$`), g => `Explorador de ${grade(g).toLowerCase()}`],
    [new RegExp(`^${G} · (\\d+) questions$`), (g, n) => `${grade(g)} · ${n} preguntas`],
    [new RegExp(`^${G} · MATH$`, 'i'), g => `${grade(g.replace(/^PRE-K$/, 'Pre-K').replace(/^(\w)([A-Z]{3,})/, (_, a, b) => a + b.toLowerCase())).toUpperCase()} · MATEMÁTICAS`],
    [/^Save (.+) to saved skills$/, name => `Guardar «${window.numoraTranslate?.(name) || name}»`],
    [new RegExp(`^${G}$`), g => grade(g)],
    [new RegExp(`^(Starter|Intermediate|Challenge) · ${G}$`), (level, g) => `${LEVEL[level]} · ${grade(g)}`],
    [/^Your next lesson is ready to go · (\d+) of (\d+) questions$/, (a, b) => `Tu próxima lección está lista · ${a} de ${b} preguntas`],
    [/^Pick up where you left off · (\d+) of (\d+) questions$/, (a, b) => `Continúa donde lo dejaste · ${a} de ${b} preguntas`],
    [/^Learn how to (.+)\.$/, what => LEARN[what] && `Aprende a ${LEARN[what]}.`],
    // Quests
    [/^Answer 5 math questions \((\d+) of 5\)$/, n => `Responde 5 preguntas de matemáticas (${n} de 5)`],
    [/^Finish (\d+) more to open the chest$/, n => `Termina ${n} más para abrir el cofre`],
    [/^Open your chest! \+(\d+) XP$/, n => `¡Abre tu cofre! +${n} XP`],
    [/^Chests opened: (\d+)$/, n => `Cofres abiertos: ${n}`],
    [/^(\d+) days? in a row\. Every 7th day gives 50 extra XP\. Chests opened: (\d+)$/, (n, c) => `${many(n, 'día seguido', 'días seguidos')}. Cada 7 días recibes 50 XP extra. Cofres abiertos: ${c}`],
    [/^(Chest opened|You won)! \+(\d+) XP$/, (what, n) => `${what === 'You won' ? '¡Ganaste' : '¡Cofre abierto'}! +${n} XP`],
    [/^Play (.+)$/, name => WORDS[name] && `Jugar ${WORDS[name]}`],
    // Season corner
    [/^Hi, I’m (\w+)! Tap me for a joke or a fact\.$/, name => `¡Hola, soy ${name}! Tócame para oír un chiste o un dato.`],
    [/^Ask (\w+) for a joke or a fact$/, name => `Pídele a ${name} un chiste o un dato`],
    [/^(days?) until (winter|spring|summer|fall)$/, (d, s) => `${d === 'day' ? 'día' : 'días'} para ${SEASON[s]}`],
    [/^You have every (Winter|Spring|Summer|Fall) sticker!$/, s => `¡Tienes todas las calcomanías ${OF_SEASON[s]}!`],
    [/^Correct! You won the (.+) sticker\.$/, name => `¡Correcto! Ganaste la calcomanía: ${word(name)}.`],
    [/^How many (snowmen|tulips|ice creams|pumpkins) do you see\?$/, t => `¿${THINGS[t].join(' ')} ves?`],
    [/^(snowmen|tulips|ice creams|pumpkins) to count$/, t => `${THINGS[t][1]} para contar`],
    [/^There are (\d+) (snowmen|tulips|ice creams|pumpkins)\.$/, (n, t) => `Hay ${n} ${THINGS[t][1]}.`],
    [new RegExp(`^You find (\\d+) ${I}\\. Then you find (\\d+) more\\. How many do you have\\?$`), (a, i, b) => `Encuentras ${a} ${ITEMS[i]}. Luego encuentras ${b} más. ¿Cuántas tienes?`],
    [new RegExp(`^There are (\\d+) ${I}\\. (\\d+) of them get lost\\. How many are left\\?$`), (a, i, b) => `Hay ${a} ${ITEMS[i]}. Se pierden ${b}. ¿Cuántas quedan?`],
    [new RegExp(`^You have (\\d+) ${I} with (\\d+) ${I} in each one\\. How many ${I} is that\\?$`), (a, p, b, i) => `Tienes ${a} ${ITEMS[p]} con ${b} ${ITEMS[i]} en cada una. ¿Cuántas ${ITEMS[i]} son?`],
    [new RegExp(`^You fill (\\d+) ${I} with (\\d+) ${I} each\\. Then you give away (\\d+) ${I}\\. How many are left\\?$`), (b, p, a, i, c) => `Llenas ${b} ${ITEMS[p]} con ${a} ${ITEMS[i]} cada una. Luego regalas ${c} ${ITEMS[i]}. ¿Cuántas quedan?`],
    [new RegExp(`^(\\d+) ${I} are shared equally between (\\d+) ${I}\\. How many ${I} are in (\\d+) of the ${I}\\?$`), (n, i, b, p, _, c) => `Se reparten ${n} ${ITEMS[i]} por igual en ${b} ${ITEMS[p]}. ¿Cuántas ${ITEMS[i]} hay en ${c} de las ${ITEMS[p]}?`],
    [new RegExp(`^You collect (\\d+) ${I}\\. (\\d+)% of them are tiny\\. How many are tiny\\?$`), (n, i, p) => `Juntas ${n} ${ITEMS[i]}. El ${p}% son muy pequeñas. ¿Cuántas son muy pequeñas?`],
    [new RegExp(`^(\\d+) ${I} cost \\$(\\d+)\\. At the same price, how many dollars do (\\d+) ${I} cost\\?$`), (k, p, c, j) => `${k} ${ITEMS[p]} cuestan $${c}. Al mismo precio, ¿cuántos dólares cuestan ${j} ${ITEMS[p]}?`],
    [new RegExp(`^(\\d+) ${I} each hold x ${I}\\. With (\\d+) extra ${I}, there are (\\d+) in all\\. What is x\\?$`), (m, p, i, b, _, t) => `Hay ${m} ${ITEMS[p]} con x ${ITEMS[i]} cada una. Con ${b} ${ITEMS[i]} extra, hay ${t} en total. ¿Cuánto vale x?`],
    [new RegExp(`^You find (\\d+) ${I} on day 1, and (\\d+) more each day than the day before\\. How many do you find in all after (\\d+) days\\?$`), (a, i, d, t) => `Encuentras ${a} ${ITEMS[i]} el día 1, y cada día ${d} más que el día anterior. ¿Cuántas encuentras en total en ${t} días?`],
    [new RegExp(`^You find (\\d+) ${I} on day 1, and twice as many each day as the day before\\. How many do you find in all after (\\d+) days\\?$`), (a, i, t) => `Encuentras ${a} ${ITEMS[i]} el día 1, y cada día el doble que el día anterior. ¿Cuántas encuentras en total en ${t} días?`],
    [/^Not yet\. Hint: (.+)$/, hint => { const es = find(hint, HINTS); return es && `Todavía no. Pista: ${es}`; }],
    [/^(\$?\d+ ÷ \d+) = (\$?\d+) each, and (.+)$/, (a, b, c) => `${a} = ${b} cada una, y ${c}`],
    [/^(.+ = \d+), and (.+ = \d+)$/, (a, b) => `${a}, y ${b}`],
    [/^(\d+x = \d+), so (x = \d+)$/, (a, b) => `${a}, así que ${b}`],
    [/^(\d+)% of (\d+) = (\d+)$/, (p, n, a) => `El ${p}% de ${n} = ${a}`],
    [/^Day (\d+) is (\d+), and (.+)$/, (d, n, rest) => `El día ${d} son ${n}, y ${rest}`]
  ];
  const HINTS = [
    [/^Point to each one as you count\.$/, () => 'Señala cada uno mientras cuentas.'],
    [/^Start at (\d+) and count up (\d+) more\.$/, (a, b) => `Empieza en ${a} y cuenta ${b} más.`],
    [/^Take (\d+) away from (\d+)\.$/, (b, a) => `Quita ${b} de ${a}.`],
    [/^Think of (\d+) groups of (\d+)\.$/, (a, b) => `Piensa en ${a} grupos de ${b}.`],
    [/^Multiply first\. Then subtract\.$/, () => 'Primero multiplica. Luego resta.'],
    [/^First find how many are in one: (.+)\.$/, sum => `Primero halla cuántas hay en una: ${sum}.`],
    [/^(\d+)% means (\d+) out of every 100\.$/, (p, n) => `${p}% significa ${n} de cada 100.`],
    [/^Find the price of one first\.$/, () => 'Primero halla el precio de una.'],
    [/^Solve (.+)\.$/, sum => `Resuelve ${sum}.`],
    [/^It’s an arithmetic series: .+$/, () => 'Es una serie aritmética: días × (primero + último) ÷ 2.'],
    [/^It’s a geometric series: .+$/, () => 'Es una serie geométrica: primero × (2ⁿ − 1).']
  ];

  function find(text, lines) {
    for (const [pattern, make] of lines) {
      const found = text.match(pattern), es = found && make(...found.slice(1));
      if (es) return es;
    }
    return null;
  }
  const whole = text => (Object.hasOwn(WORDS, text) ? WORDS[text] : find(text, LINES));

  // The Spanish for a line, with the signs around it kept, or null when it isn't in these lists.
  function known(text) {
    const all = whole(text);
    if (all) return all;
    const [, before, words, after] = /^([^\p{L}\d]*)(.*?)([^\p{L}\d.!?:)%]*)$/u.exec(text) || [];
    const es = words && words !== text ? whole(words) : null;
    return es ? before + es + after : null;
  }
  // Other files add their pages here (pages-spanish.js).
  window.numoraSpanishMore = { words: list => { for (const [en, es] of Object.entries(list)) if (!Object.hasOwn(WORDS, en)) WORDS[en] = es; }, lines: list => LINES.push(...list), first: list => LINES.unshift(...list), find: known };

  window.numoraLessonSpanish = text => {
    const plain = String(text).replace(/\s+/g, ' ').trim();
    return (plain.length >= 2 && plain.length <= 400 && known(plain)) || (lesson ? lesson(text) : null);
  };
})();
