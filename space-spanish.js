/* Spanish for My space, Today's plan, Progress, Badges and other pages that were still partly in English.
   Needs home-spanish.js first. */
(() => {
  const more = window.numoraSpanishMore;
  if (!more) return;
  const tr = text => window.numoraTranslate?.(text) || text;
  const many = (n, one, lots) => `${n} ${Number(n) === 1 ? one : lots}`;

  // Numbers in words, for My space > Play.
  const ONES = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' ');
  const TENS = '   treinta cuarenta cincuenta sesenta setenta ochenta noventa'.split(' ');
  const HUNDREDS = ' ciento doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos'.split(' ');
  const under1000 = n => {
    if (n === 100) return 'cien';
    const h = Math.floor(n / 100), r = n % 100, parts = [];
    if (h) parts.push(HUNDREDS[h]);
    if (r) parts.push(r < 30 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? ` y ${ONES[r % 10]}` : ''));
    return parts.join(' ');
  };
  // "uno" gets shorter before mil and millones: veintiún mil, un millón.
  const short = text => text.replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un');
  const under1e6 = n => [n >= 1000 ? (n < 2000 ? 'mil' : `${short(under1000(Math.floor(n / 1000)))} mil`) : '', under1000(n % 1000)].filter(Boolean).join(' ');
  window.numoraSpanishNumber = n => {
    if (!Number.isInteger(n) || Math.abs(n) >= 1e12) return 'Escribe un número entero menor que un billón.';
    if (n === 0) return 'cero';
    const all = Math.abs(n), millions = Math.floor(all / 1e6);
    return (n < 0 ? 'menos ' : '') + [millions ? (millions === 1 ? 'un millón' : `${short(under1e6(millions))} millones`) : '', under1e6(all % 1e6)].filter(Boolean).join(' ');
  };

  more.words({
    // My space
    'Your profile, plans, games and helpers.': 'Tu perfil, planes, juegos y ayudas.', 'Profile': 'Perfil', 'Focus': 'Concentración', 'Planner': 'Agenda', 'Helpers': 'Ayudas', 'About you': 'Sobre ti', 'Nickname': 'Apodo', 'Motto': 'Lema', 'What should Numora call you?': '¿Cómo te llama Numora?', 'I can do hard things': 'Puedo hacer cosas difíciles',
    'Profile meter': 'Medidor del perfil', 'You’ve been with Numora for': 'Llevas en Numora', 'Best day ever:': 'Tu mejor día:', 'not set yet': 'todavía no hay', 'Log in to count your days with Numora.': 'Inicia sesión para contar tus días en Numora.',
    'Favorite number': 'Número favorito', 'Type a number from 0 to 9999.': 'Escribe un número del 0 al 9999.', 'It is even.': 'Es par.', 'It is odd.': 'Es impar.', 'It is prime: only 1 and itself go into it.': 'Es primo: solo se divide entre 1 y él mismo.',
    'Trophy shelf': 'Estante de trofeos', 'Empty': 'Vacío', 'Add a badge': 'Agregar una insignia', 'Add a badge…': 'Agregar una insignia…', 'Empty the shelf': 'Vaciar el estante', 'Earn a badge in a lesson, then show it here.': 'Gana una insignia en una lección y muéstrala aquí.',
    'Learner card': 'Tarjeta de estudiante', 'Make a picture with your nickname, level, streak and motto.': 'Haz una imagen con tu apodo, nivel, racha y lema.', 'Download my card': 'Descargar mi tarjeta',
    'Your account': 'Tu cuenta', 'Hide my name on the screen': 'Ocultar mi nombre en la pantalla', 'Your work saves by itself.': 'Tu trabajo se guarda solo.', 'Save now': 'Guardar ahora', 'Leave a shared computer': 'Salir de una computadora compartida', 'Yes, log out and forget me': 'Sí, cerrar sesión y olvidarme', 'Saved.': 'Guardado.',
    'Focus timer': 'Temporizador de concentración', 'Time to focus': 'Hora de concentrarse', 'Time for a break': 'Hora de descansar', 'Start': 'Empezar', 'Stop': 'Parar', 'Pause': 'Pausa', 'Reset': 'Reiniciar', 'Focus minutes': 'Minutos de concentración', 'Break idea:': 'Idea para descansar:', 'Another idea': 'Otra idea',
    'Drink some water.': 'Toma un poco de agua.', 'Stretch your arms up high.': 'Estira los brazos hacia arriba.', 'Look out of a window.': 'Mira por una ventana.', 'Walk around the room twice.': 'Da dos vueltas por el cuarto.', 'Do 10 star jumps.': 'Haz 10 saltos de estrella.', 'Tidy one thing on your desk.': 'Ordena una cosa de tu escritorio.', 'Tell someone what you just learned.': 'Cuéntale a alguien lo que aprendiste.', 'Roll your shoulders 5 times.': 'Gira los hombros 5 veces.', 'Close your eyes for 20 seconds.': 'Cierra los ojos 20 segundos.', 'Pet your pet, or hug someone.': 'Acaricia a tu mascota o abraza a alguien.',
    'Focus this week': 'Concentración esta semana', 'Minutes finished with the focus timer.': 'Minutos terminados con el temporizador.', 'How do you feel today?': '¿Cómo te sientes hoy?', 'Bad': 'Mal', 'Not great': 'No muy bien', 'Okay': 'Más o menos', 'Good': 'Bien', 'Great': 'Muy bien',
    'Breathing helper': 'Ayuda para respirar', 'Start breathing': 'Empezar a respirar', 'Stopwatch': 'Cronómetro', 'Kitchen timer': 'Temporizador de cocina', 'Calm sounds': 'Sonidos tranquilos', 'Rain': 'Lluvia', 'Waves': 'Olas', 'Hum': 'Zumbido', 'Off': 'Apagado', 'Keep the screen on': 'Mantener la pantalla encendida',
    'Reminders': 'Recordatorios', 'Rest my eyes every 20 minutes': 'Descansar los ojos cada 20 minutos', 'Study time': 'Hora de estudiar', 'Bedtime': 'Hora de dormir', 'Reminders show while Numora is open.': 'Los recordatorios salen mientras Numora está abierta.',
    'To-do list': 'Lista de tareas', 'Add': 'Agregar', 'Nothing to do yet.': 'Nada que hacer todavía.', 'Clear finished': 'Quitar las terminadas', 'New task': 'Tarea nueva', 'Read for 10 minutes': 'Leer 10 minutos', 'Important': 'Importante', 'Delete task': 'Borrar tarea', 'Homework': 'Deberes', 'No homework saved.': 'No hay deberes guardados.', 'Science poster': 'Cartel de ciencias', 'Due date': 'Fecha de entrega', 'Tomorrow': 'Mañana',
    'Big day countdown': 'Cuenta regresiva', 'A test, a trip or a birthday.': 'Un examen, un viaje o un cumpleaños.', 'Math test': 'Examen de matemáticas', 'Big day name': 'Nombre del gran día', 'Big day date': 'Fecha del gran día', 'What I learned today': 'Lo que aprendí hoy', 'Your last days will show here.': 'Aquí verás tus últimos días.',
    'Win jar': 'Frasco de logros', 'Drop it in': 'Meterlo', 'Pull one out': 'Sacar uno', 'New win': 'Logro nuevo', 'I got 10 in a row': 'Acerté 10 seguidas', 'Promise and reward': 'Promesa y premio', 'Lessons to finish': 'Lecciones por terminar', 'My reward': 'Mi premio', 'Movie night': 'Noche de película', 'Promise': 'Prometer', 'Start over': 'Empezar de nuevo', 'You did it! Time for:': '¡Lo lograste! Es hora de:', 'Then:': 'Luego:',
    'Sticky note': 'Nota adhesiva', 'Show a sticky note on every page': 'Mostrar una nota en cada página', 'Type right on the note. Drag it by the top.': 'Escribe en la nota. Arrástrala desde arriba.',
    'Times table chart': 'Tabla de multiplicar', 'Tap a number to see how it’s made.': 'Toca un número para ver cómo se forma.', 'Times table test': 'Prueba de tablas', 'Times table': 'Tabla', '10 questions. Pick a table and press Start.': '10 preguntas. Elige una tabla y presiona Empezar.', 'Number of the day': 'Número del día', 'Perfect!': '¡Perfecto!',
    'Fraction picture': 'Dibujo de fracciones', 'Top number': 'Número de arriba', 'Bottom number': 'Número de abajo', 'Use whole numbers: top 0 to 48, bottom 1 to 12.': 'Usa números enteros: arriba de 0 a 48, abajo de 1 a 12.', 'Guess the number': 'Adivina el número', 'I’m thinking of a number from 1 to 100.': 'Estoy pensando en un número del 1 al 100.', 'Guess': 'Adivinar', 'Your guess': 'Tu número',
    'Match each question with its answer.': 'Une cada pregunta con su respuesta.', 'Which is bigger?': '¿Cuál es mayor?', 'Tap the bigger one.': 'Toca el mayor.', 'In a row:': 'Seguidas:', 'New one': 'Otro', 'Next number': 'Número siguiente', 'Make the target': 'Llega a la meta', 'Your sum': 'Tu cuenta', 'Show one way': 'Mostrar una forma',
    'Skip counter': 'Contar a saltos', 'Count by': 'Contar de', 'Type two numbers.': 'Escribe dos números.', 'Rounding helper': 'Ayuda para redondear', 'Number to round': 'Número para redondear', 'Nearest tenth:': 'A la décima:', 'Nearest whole number:': 'Al entero:', 'Type a number.': 'Escribe un número.', 'Numbers in words': 'Números en palabras', 'Number': 'Número',
    'Long division steps': 'Pasos de la división larga', 'Number to divide': 'Número que se divide', 'Divide by': 'Dividir entre', 'Use whole numbers. You can’t divide by zero.': 'Usa números enteros. No se puede dividir entre cero.', 'Score keeper': 'Marcador', 'Back to zero': 'Volver a cero',
    'Worksheet maker': 'Creador de hojas', 'Kind of question': 'Tipo de pregunta', 'Adding': 'Sumas', 'Taking away': 'Restas', 'Times': 'Multiplicaciones', 'Dividing': 'Divisiones', 'Mixed': 'Mezcla', 'Number size': 'Tamaño de los números', 'How many': 'Cuántas', 'The answers print on their own page.': 'Las respuestas se imprimen en otra página.', 'Make and print': 'Crear e imprimir',
    'Your pages': 'Tus páginas', 'Favorites show on My learning.': 'Las favoritas salen en Mi aprendizaje.', 'Add a favorite page': 'Agregar una página favorita', 'Add a favorite…': 'Agregar una favorita…', 'No favorites yet.': 'Todavía no hay favoritas.', 'Opened lately': 'Abiertas hace poco', 'Pages you open will show here.': 'Aquí verás las páginas que abras.',
    'Easier to see': 'Más fácil de ver', 'Reading line that follows the pointer': 'Línea de lectura que sigue al puntero', 'Big pointer': 'Puntero grande', 'Screen tint': 'Tono de la pantalla', 'No screen tint': 'Sin tono', 'Warm tint': 'Tono cálido', 'Blue tint': 'Tono azul', 'Green tint': 'Tono verde', 'Dark from 7 at night to 7 in the morning': 'Oscuro de 7 de la noche a 7 de la mañana',
    'Read and ask': 'Leer y preguntar', 'Show a Read button when I select words': 'Mostrar un botón Leer cuando selecciono palabras', 'Hide “Ask Numora AI” in lessons': 'Ocultar «Preguntar a Numora AI» en las lecciones', 'In a lesson, “Ask Numora AI” opens the chat with the question already typed.': 'En una lección, «Preguntar a Numora AI» abre el chat con la pregunta ya escrita.', 'All 100 new features': 'Las 100 funciones nuevas', 'Search features': 'Buscar funciones', 'No feature has that name.': 'Ninguna función tiene ese nombre.',
    'Add a name and a date.': 'Agrega un nombre y una fecha.', 'Break is over. Ready to focus?': 'Se acabó el descanso. ¿Listo para concentrarte?', 'Ding! Your timer is done.': '¡Din! Tu temporizador terminó.', 'Homework done!': '¡Deberes terminados!', 'Pick 1 to 50 lessons and write a reward.': 'Elige de 1 a 50 lecciones y escribe un premio.', 'Rest your eyes. Look at something far away for 20 seconds.': 'Descansa los ojos. Mira algo lejano durante 20 segundos.',
    // Today's plan and the weekly mix
    'A LITTLE OF EVERYTHING': 'UN POCO DE TODO', 'Picked from Math and all your other subjects. A new plan comes every day.': 'Elegido de Matemáticas y de tus otras materias. Cada día hay un plan nuevo.', 'Play the Weekly mix with every subject': 'Juega la mezcla semanal con todas las materias', '🎉 Plan finished! See you tomorrow': '🎉 ¡Plan terminado! Hasta mañana', 'EVERY LESSON AT ONCE': 'TODAS LAS LECCIONES A LA VEZ',
    'Grade test': 'Examen del grado', 'Level test': 'Examen del nivel', 'You passed the test!': '¡Aprobaste el examen!', 'Start the test →': 'Empezar el examen →', 'Lessons to practice': 'Lecciones para practicar', 'You know every lesson!': '¡Sabes todas las lecciones!', 'Back to the tests': 'Volver a los exámenes', '🔊 Read to me': '🔊 Leer en voz alta',
    // Progress, notes and other pages
    'Try a little practice today to start a new streak.': 'Practica un poco hoy para empezar otra racha.', '🖨 Print / Save PDF': '🖨 Imprimir o guardar PDF', 'Show more numbers': 'Mostrar más números', 'Grade lesson progress': 'Progreso de las lecciones del grado',
    'Your learning circle': 'Tu círculo de aprendizaje', 'Compare your progress with your own best results on this device.': 'Compara tu progreso con tus mejores resultados en este dispositivo.', 'Keep practicing to beat your personal best.': 'Sigue practicando para superar tu mejor marca.',
    'Questions you missed are saved privately to this account so you can revisit them.': 'Las preguntas que fallaste se guardan en privado en esta cuenta para que las repases.', 'Your notebook is empty': 'Tu cuaderno está vacío', 'If an answer is incorrect, Numora will save the question here for another look.': 'Si una respuesta es incorrecta, Numora guardará la pregunta aquí para que la veas otra vez.',
    'YOUR STUDY NOTEBOOK': 'TU CUADERNO DE ESTUDIO', 'Your lesson notes are saved to this account on this device.': 'Tus notas se guardan en esta cuenta en este dispositivo.', 'Save note': 'Guardar nota', 'Write a quick math reminder or formula…': 'Escribe un recordatorio o una fórmula…',
    'Finish a lesson and it will appear here for review.': 'Termina una lección y aparecerá aquí para repasarla.', 'Start a lesson →': 'Empezar una lección →', 'Keep lessons you want to practice again in one place.': 'Guarda en un solo lugar las lecciones que quieres repetir.',
    'PRACTICE AT YOUR OWN SPEED': 'PRACTICA A TU RITMO', 'One question at a time, for as long as you like. Each right answer gives 5 XP.': 'Una pregunta a la vez, todo el tiempo que quieras. Cada acierto da 5 XP.', 'Pick a kind and type the answer.': 'Elige un tipo y escribe la respuesta.',
    'When you miss a question in a lesson, its kind shows up here.': 'Cuando fallas una pregunta en una lección, su tipo aparece aquí.', 'Do a lesson and come back any time.': 'Haz una lección y vuelve cuando quieras.', '5-Question Quick Sprint': 'Carrera rápida de 5 preguntas', 'Your challenge records': 'Tus récords del desafío', 'Choose daily goal': 'Elegir la meta diaria', 'Progress toward next badge': 'Progreso hacia la próxima insignia'
  });

  const PARTS = { 'a nickname': 'un apodo', 'a motto': 'un lema', 'a picture color': 'un color para tu foto', 'a favorite subject': 'una materia favorita', 'a favorite number': 'un número favorito', 'a trophy': 'un trofeo' };
  const gradeEs = name => tr(name);
  more.words({
    'Big thinker quiz': 'Reto para pensar', 'Big thinker': 'Reto para pensar', 'Start thinking →': 'Empezar a pensar →', 'Think again →': 'Pensar otra vez →',
    'You got every question right!': '¡Acertaste todas las preguntas!', 'Get all 10 right to win the prize. The questions change each time!': 'Acierta las 10 para ganar el premio. ¡Las preguntas cambian cada vez!'
  });
  more.first([
    [/^10 questions that make you think\. One try each\. Get all 10 right to win (\d+) XP!$/, n => `10 preguntas para pensar. Un intento en cada una. ¡Acierta las 10 para ganar ${n} XP!`],
    [/^Big thinker: (\d+) of (\d+)!$/, (a, b) => `Reto para pensar: ¡${a} de ${b}!`],
    [/^Best score: (\d+) of 10( ⭐)?$/, (a, star) => `Mejor puntaje: ${a} de 10${star || ''}`],
    [/^(.+) · Big thinker$/, subject => `${tr(subject)} · Reto para pensar`],
    [/^Level test: (\d+) of (\d+)!$/, (a, b) => `Examen del nivel: ¡${a} de ${b}!`],
    [/^Level test: (.+)$/, subject => `Examen de ${tr(subject)}`],
    [/^(.+) · Level test$/, subject => `${tr(subject)} · Examen del nivel`],
    [/^(\d+) questions from every (.+) lesson\. At the end you see what to practice\. Get (\d+) right for a certificate!$/, (a, level, b) => `${a} preguntas de todas las lecciones de ${tr(level).toLowerCase()}. Al final ves qué practicar. ¡Acierta ${b} para ganar un certificado!`],
    [/^Grade test: (\d+) of (\d+)!$/, (a, b) => `Examen del grado: ¡${a} de ${b}!`],
    [/^Grade test: (.+)$/, grade => `Examen de ${gradeEs(grade)}`],
    [/^One question from each of your (\d+) lessons\. At the end you see what to practice\. Get (\d+) right for a certificate!$/, (a, b) => `Una pregunta de cada una de tus ${a} lecciones. Al final ves qué practicar. ¡Acierta ${b} para ganar un certificado!`],
    [/^Best score: (\d+) of (\d+) · Tests finished: (\d+)$/, (a, b, c) => `Mejor resultado: ${a} de ${b} · Exámenes terminados: ${c}`],
    [/^Continue at question (\d+) →$/, n => `Seguir en la pregunta ${n} →`],
    [/^You passed the (.+) test!$/, grade => `¡Aprobaste el examen de ${gradeEs(grade)}!`],
    [/^Get (\d+) right to pass\. Practice a little and try again!$/, n => `Acierta ${n} para aprobar. ¡Practica un poco y vuelve a intentarlo!`],
    [/^(.+)’s space$/, name => `Espacio de ${name}`],
    [/^(\d+) of (\d+) done\. Next: add (.+)\.$/, (a, b, part) => PARTS[part] && `${a} de ${b} listas. Ahora agrega ${PARTS[part]}.`],
    [/^(\d+) of (\d+) done\. Your profile is complete!$/, (a, b) => `${a} de ${b} listas. ¡Tu perfil está completo!`],
    [/^Numbers that go into it: (.+)$/, list => `Se divide entre: ${list}`],
    [/^It is a square number: (.+)$/, sum => `Es un cuadrado perfecto: ${sum}`],
    [/^Double it: (\d+)\. Times itself: (.+)$/, (a, b) => `El doble: ${a}. Por sí mismo: ${b}`],
    [/^Space used on this device: (\d+)%$/, n => `Espacio usado en este dispositivo: ${n}%`],
    [/^([^\s:]{2,5}: \d+ minutes(?:, .+)?)$/, text => text.replace(/minutes/g, 'minutos')],
    [/^(\d+) wins? in the jar\.$/, n => `${many(n, 'logro', 'logros')} en el frasco.`],
    [/^(\d+) days? late$/, n => `${many(n, 'día', 'días')} de retraso`],
    [/^(\d+) days left$/, n => `Faltan ${n} días`],
    [/^days? until (.+)$/, name => `días para ${name}`],
    [/^Today is the day: (.+)!$/, name => `¡Hoy es el día: ${name}!`],
    [/^(.+) has passed\.$/, name => `${name} ya pasó.`],
    [/^(\d+) of (\d+) new lessons finished\.$/, (a, b) => `${a} de ${b} lecciones nuevas terminadas.`],
    [/^(\d+) times table$/, n => `Tabla del ${n}`],
    [/^Today is day (\d+) of the year\.$/, n => `Hoy es el día ${n} del año.`],
    [/^Use (.+) once each to make (\d+)\.$/, (list, n) => `Usa ${list} una vez cada uno para llegar a ${n}.`],
    [/^Nearest ([\d,]+):$/, n => `A ${n}:`],
    [/^(\d+) goes into (\d+)$/, (a, b) => `${a} cabe en ${b}`],
    [/^(times?)\. (.+)$/, (t, sum) => `${t === 'time' ? 'vez' : 'veces'}. ${sum}`],
    [/^(\d+) is bigger than (\d+), so it goes in 0 times\.$/, (a, b) => `${a} es mayor que ${b}, así que cabe 0 veces.`],
    [/^(\d+) remainder (\d+)$/, (a, b) => `${a}, sobran ${b}`],
    [/^Card (\d+)$/, n => `Carta ${n}`],
    [/^Player (\d) name$/, n => `Nombre del jugador ${n}`],
    [/^Up to (\d+)$/, n => `Hasta ${n}`],
    [/^Open (Profile|Focus|Planner|Play)$/, name => `Abrir ${tr(name)}`],
    [/^New best day: (\d+) questions!$/, n => `¡Nuevo mejor día: ${n} preguntas!`],
    [/^(?:Start: )(.+)$/, text => { const es = more.find(text); return es && `Empezar: ${es}`; }],
    [/^Math: get to question (\d+) in “(.+)”$/, (n, name) => `Matemáticas: llega a la pregunta ${n} de «${tr(name)}»`],
    [/^(.+): get (\d+) right in “(.+)”$/, (s, n, name) => `${tr(s)}: acierta ${n} en «${window.numoraSubjectSpanishTitle?.(name) || name}»`],
    [/^(.+): answer the question of the day$/, s => `${tr(s)}: responde la pregunta del día`],
    [/^(.+): get (\d+) missed words? right$/, (s, n) => `${tr(s)}: acierta ${many(n, 'palabra fallada', 'palabras falladas')}`],
    [/^Picked from Math and all your other subjects\. A new plan comes every day\. Plans finished: (\d+)\.$/, n => `Elegido de Matemáticas y de tus otras materias. Cada día hay un plan nuevo. Planes terminados: ${n}.`],
    [/^🔒 (\d+) more to finish$/, n => `🔒 ${Number(n) === 1 ? 'Falta' : 'Faltan'} ${n} por terminar`],
    [/^🎁 Get \+(\d+) XP$/, n => `🎁 Recibir +${n} XP`],
    [/^Plan finished! \+(\d+) XP$/, n => `¡Plan terminado! +${n} XP`],
    [/^(\d+) questions from your (.+) lessons\. Your first try each week is the one that counts\.$/, (n, g) => `${n} preguntas de tus lecciones de ${tr(g).toLowerCase()}. Cuenta tu primer intento de cada semana.`],
    [/^(\d+) questions? in your mistake notebook\.$/, n => `${many(n, 'pregunta', 'preguntas')} en tu cuaderno de errores.`],
    [/^Estimated study time: (\d+) minutes$/, n => `Tiempo de estudio estimado: ${many(n, 'minuto', 'minutos')}`],
    [/^Based on ([\d,]+) solved questions \(~1\.5 min each\)$/, n => `Según ${n} preguntas resueltas (unos 1.5 min cada una)`],
    [/^([\d,]+) correct of ([\d,]+) attempts$/, (a, b) => `${a} correctas de ${b} intentos`],
    [/^(\d+) a day$/, n => `${n} al día`],
    [/^(?:([\d,]+) )?of ([\d,]+) earned$/, (a, b) => `${a ? `${a} ` : ''}de ${b} ganadas`],
    [/^Show all ([\d,]+) badges$/, n => `Mostrar las ${n} insignias`],
    [/^Answer ([\d,]+) questions correctly in one day\.$/, n => `Responde bien ${n} preguntas en un día.`],
    [/^Practice Pal ([\d,]+)$/, n => `Amigo de la práctica ${n}`],
    [/^Practice on ([\d,]+) different days\.$/, n => `Practica en ${n} días diferentes.`],
    [/^Question Finisher ([\d,]+)$/, n => `Campeón de preguntas ${n}`],
    [/^Complete ([\d,]+) questions by answering them correctly\.$/, n => `Completa ${n} preguntas respondiendo bien.`],
    [/^Practice ([\d,]+) different lessons\.$/, n => `Practica ${n} lecciones diferentes.`]
  ]);

  // The names in My space > Helpers > All 100 new features.
  more.words({
    'Remember my email': 'Recordar mi correo', 'Pick a saved email': 'Elegir un correo guardado', 'Forget a saved email': 'Olvidar un correo guardado', 'Email spelling fixer': 'Corrector del correo', 'Email ending buttons': 'Botones para terminar el correo', 'Clear email button': 'Botón para borrar el correo', 'Email check mark': 'Marca de correo correcto', 'Caps Lock warning': 'Aviso de mayúsculas', 'Press Enter to log in': 'Presiona Enter para entrar', 'Tries left': 'Intentos que quedan', 'Wait timer': 'Tiempo de espera', 'No internet warning': 'Aviso sin internet', 'Checking button': 'Botón que avisa que espera', 'Escape closes the box': 'Escape cierra la ventana', 'Tab stays in the box': 'Tab se queda en la ventana', 'Starts in the right box': 'Empieza en la casilla correcta', 'Hello for the time of day': 'Saludo según la hora', 'Last log in date': 'Fecha de la última entrada', 'Mistakes shake and are read aloud': 'Los errores se mueven y se leen en voz alta', 'Password hides itself': 'La contraseña se oculta sola',
    'Password checklist': 'Lista para la contraseña', 'Passwords match sign': 'Aviso de contraseñas iguales', 'Letters left counter': 'Contador de letras', 'Capital letters for names': 'Mayúsculas en los nombres', 'Picture preview': 'Vista previa de la foto', 'Picture color': 'Color de la foto', 'Pick your grade': 'Elige tu grado', 'Pick a daily goal': 'Elige una meta diaria', 'Pick a favorite subject': 'Elige tu materia favorita', 'Copy password': 'Copiar la contraseña', 'Password I can remember': 'Contraseña fácil de recordar', 'Email already used': 'Correo ya usado', 'Sign up steps bar': 'Barra de pasos del registro', 'Keeps what you typed': 'Guarda lo que escribiste', 'Name in password warning': 'Aviso si tu nombre está en la contraseña', 'Ask a grown-up note': 'Nota para pedir ayuda a un adulto',
    'Guest or account table': 'Tabla: invitado o cuenta', 'Try a question first': 'Prueba una pregunta primero', 'Log in help': 'Ayuda para entrar', 'Log in status light': 'Luz de estado de la entrada', 'First-day checklist': 'Lista del primer día', 'Set up card': 'Tarjeta para empezar', 'Learner card picture': 'Imagen de la tarjeta', 'Favorite number facts': 'Datos de tu número favorito', 'Days with Numora': 'Días con Numora', 'Hide my name': 'Ocultar mi nombre', 'Last saved time': 'Hora del último guardado', 'Storage meter': 'Medidor de espacio',
    'Break ideas': 'Ideas para descansar', 'Focus week chart': 'Gráfica de la semana', 'Eye rest reminder': 'Recordatorio para los ojos', 'Bedtime reminder': 'Recordatorio para dormir', 'Study reminder': 'Recordatorio para estudiar', 'Mood check-in': 'Cómo te sientes', 'Star a task': 'Marcar una tarea', 'Clear finished tasks': 'Quitar tareas terminadas', 'Homework due dates': 'Fechas de los deberes', 'Daily journal': 'Diario', 'Pages you opened': 'Páginas que abriste', 'Favorite pages': 'Páginas favoritas', 'Reading line': 'Línea de lectura', 'Read selected words': 'Leer palabras seleccionadas', 'Ask the AI about a question': 'Preguntar a la IA', 'Dark at night': 'Oscuro de noche', 'Welcome back note': 'Nota de bienvenida', 'Best day record': 'Récord del mejor día', 'Guest page': 'Página de invitado',
    // Badges
    'First Streak': 'Primera racha', 'Brain Builder': 'Mente en forma', 'Bright Idea': 'Idea brillante', 'Century Solver': 'Cien aciertos', 'Quick Thinker': 'Mente rápida', 'Math Star': 'Estrella de las matemáticas', 'Lesson Learner': 'Aprendiz de lecciones', 'Lesson Pro': 'Experto en lecciones', 'Lesson Champion': 'Campeón de lecciones', 'Week of Wins': 'Semana ganadora', 'Two-Week Trail': 'Dos semanas seguidas', 'Big Momentum': 'Gran impulso', 'Steady Learner': 'Estudiante constante', 'Dedicated Learner': 'Estudiante dedicado', 'Skill Collector': 'Coleccionista de habilidades', 'Skill Explorer': 'Explorador de habilidades', 'Daily Goal': 'Meta diaria', 'Double Digits': 'Dos cifras', 'Monthly Momentum': 'Impulso del mes', 'Level Hopper': 'Salto de nivel', 'Grade Explorer': 'Explorador de grados', 'Math Traveler': 'Viajero de las matemáticas', 'Across Levels': 'Entre niveles', 'All-Round Learner': 'Estudiante completo',
    'Weekly Starter': 'Primera semana', 'Weekly Regular': 'Cada semana', 'Perfect Mix': 'Mezcla perfecta', 'Good Planner': 'Buen planificador', 'Plan Keeper': 'Fiel al plan', 'Plan Champion': 'Campeón del plan', 'Star Player': 'Jugador estrella', 'Superstar': 'Superestrella', 'Star Streak': 'Racha de estrellas', 'Game Lover': 'Amante de los juegos', 'Game Legend': 'Leyenda de los juegos', 'Every Game': 'Todos los juegos', 'Tough Cookie': 'Hueso duro de roer', 'Hard Hitter': 'Golpe fuerte', 'Hard Mode Master': 'Maestro del modo difícil',
    'Practice on your first day.': 'Practica en tu primer día.', 'Finish Today’s plan.': 'Termina el plan de hoy.', 'Win the game of the day.': 'Gana el juego del día.', 'Finish a Weekly mix.': 'Termina una mezcla semanal.'
  });
  more.first([
    [/^Get ([\d,]+) questions right\.$/, n => `Acierta ${n} preguntas.`],
    [/^Finish ([\d,]+) (different )?lessons\.$/, (n, d) => `Termina ${n} lecciones${d ? ' diferentes' : ''}.`],
    [/^Try (\d+) different lessons\.$/, n => `Prueba ${n} lecciones diferentes.`],
    [/^Practice (\d+) days in a row\.$/, n => `Practica ${n} días seguidos.`],
    [/^Practice in (\d+) different grades\.$/, n => `Practica en ${n} grados diferentes.`],
    [/^Finish a lesson in (\d+) different grades\.$/, n => `Termina una lección en ${n} grados diferentes.`],
    [/^Answer (\d+) questions correctly in one month\.$/, n => `Responde bien ${n} preguntas en un mes.`],
    [/^Lesson Milestone (\d+)$/, n => `Meta de lecciones ${n}`],
    [/^Streak Star (\d+)$/, n => `Estrella de racha ${n}`],
    [/^Play the same Weekly mix in (\d+) different weeks\.$/, n => `Juega la misma mezcla semanal en ${n} semanas diferentes.`],
    [/^Get (\d+) of (\d+) in a Weekly mix\.$/, (a, b) => `Acierta ${a} de ${b} en una mezcla semanal.`],
    [/^Finish Today’s plan (\d+) times\.$/, n => `Termina el plan de hoy ${n} veces.`],
    [/^Win the game of the day (\d+) times\.$/, n => `Gana el juego del día ${n} veces.`],
    [/^Win the game of the day (\d+) days in a row\.$/, n => `Gana el juego del día ${n} días seguidos.`],
    [/^Win (\d+) (different )?games (on Hard )?in the Game room\.$/, (n, d, hard) => `Gana ${n} juegos${d ? ' diferentes' : ''}${hard ? ' en Difícil' : ''} en la Sala de juegos.`],
    [/^· ([\d,]+) correct answers · ([\d,]+) lessons finished$/, (a, b) => `· ${a} respuestas correctas · ${b} lecciones terminadas`]
  ]);

  // The math labs
  more.words({
    'Quadratic & parabola lab': 'Laboratorio de parábolas', 'ALGEBRA II': 'ÁLGEBRA II', 'Explore y = ax² + bx + c, vertex, discriminant, and real roots.': 'Explora y = ax² + bx + c, el vértice, el discriminante y las raíces reales.',
    'Vertex': 'Vértice', 'Discriminant': 'Discriminante', 'Real roots': 'Raíces reales', 'No real roots': 'Sin raíces reales',
    'Pythagorean theorem lab': 'Laboratorio del teorema de Pitágoras', 'GEOMETRY': 'GEOMETRÍA', 'Explore right triangles and see how a² + b² = c² works.': 'Explora triángulos rectángulos y mira cómo funciona a² + b² = c².', 'Leg a:': 'Cateto a:', 'Leg b:': 'Cateto b:', '✦ Exact Pythagorean triple!': '✦ ¡Terna pitagórica exacta!',
    '2×2 Matrix lab': 'Laboratorio de matrices 2×2', 'LINEAR ALGEBRA': 'ÁLGEBRA LINEAL', '2×2 Matrix calculator': 'Calculadora de matrices 2×2', 'Add, subtract, multiply 2×2 matrices and check determinants.': 'Suma, resta y multiplica matrices 2×2 y mira sus determinantes.', 'Matrix A': 'Matriz A', 'Matrix B': 'Matriz B', 'Result': 'Resultado',
    'Sequences & patterns lab': 'Laboratorio de sucesiones', 'PATTERNS': 'PATRONES', 'Sequences & series lab': 'Laboratorio de sucesiones y series', 'Explore arithmetic and geometric progressions, nth terms, and sums.': 'Explora sucesiones aritméticas y geométricas, sus términos y sus sumas.', 'Arithmetic (+ d)': 'Aritmética (+ d)', 'Geometric (× r)': 'Geométrica (× r)', 'First term (a₁)': 'Primer término (a₁)', 'Common difference (d)': 'Diferencia (d)', 'Common ratio (r)': 'Razón (r)', 'Find term n': 'Buscar el término n', 'Term a': 'Término a',
    'Roman numerals & bases': 'Números romanos y bases', 'NUMBER SYSTEMS': 'SISTEMAS DE NUMERACIÓN', 'Convert between standard numbers, Roman numerals, binary, and hex.': 'Convierte entre números normales, romanos, binarios y hexadecimales.', 'Decimal → Bases': 'Decimal → Bases', 'Number (1–3999)': 'Número (1–3999)', 'Roman': 'Romano', 'Binary (Base 2)': 'Binario (base 2)', 'Hex (Base 16)': 'Hexadecimal (base 16)', 'Roman → Decimal': 'Romano → Decimal', 'Roman numeral': 'Número romano', 'Invalid Roman numeral': 'Número romano no válido', 'Valid symbols: I, V, X, L, C, D, M': 'Símbolos válidos: I, V, X, L, C, D, M',
    'Venn diagram & sets lab': 'Laboratorio de conjuntos', 'SET THEORY': 'CONJUNTOS', 'Compare two sets to find their union, intersection, and differences.': 'Compara dos conjuntos y halla su unión, su intersección y sus diferencias.', 'Set A (comma-separated)': 'Conjunto A (separado por comas)', 'Set B (comma-separated)': 'Conjunto B (separado por comas)', 'A ∪ B (Union):': 'A ∪ B (unión):', 'A ∩ B (Intersection):': 'A ∩ B (intersección):', 'A − B (Only A):': 'A − B (solo A):', 'B − A (Only B):': 'B − A (solo B):',
    'Elapsed time & clock lab': 'Laboratorio del tiempo', 'MEASUREMENT': 'MEDIDAS', 'Find exact elapsed hours and minutes or add minutes to any time.': 'Halla las horas y minutos que pasaron o suma minutos a una hora.', 'Start time': 'Hora de inicio', 'End time': 'Hora final', 'Add minutes to start time': 'Suma minutos a la hora de inicio', 'Minutes to add': 'Minutos para sumar',
    'Statistics & summary lab': 'Laboratorio de estadística', 'DATA & STATISTICS': 'DATOS Y ESTADÍSTICA', 'Enter a dataset to compute mean, median, mode, range, and standard deviation.': 'Escribe unos datos y mira su media, mediana, moda, rango y desviación estándar.', 'Numbers (comma-separated)': 'Números (separados por comas)', 'Mean': 'Media', 'Median': 'Mediana', 'Mode': 'Moda', 'Range': 'Rango', 'Std Dev (σ)': 'Desv. estándar (σ)', 'Count (n)': 'Cantidad (n)', 'None': 'Ninguna',
    '3D Volume & surface area': 'Volumen y superficie en 3D', '3D GEOMETRY': 'GEOMETRÍA 3D', 'Explore solids, dimensions, formulas, volume, and surface area.': 'Explora cuerpos, medidas, fórmulas, volumen y área de la superficie.', 'Cube': 'Cubo', 'Prism': 'Prisma', 'Cylinder': 'Cilindro', 'Cone': 'Cono', 'Sphere': 'Esfera', 'Side (s)': 'Lado (s)', 'Radius (r)': 'Radio (r)', 'Height (h)': 'Altura (h)', 'Length (l)': 'Largo (l)', 'Width (w)': 'Ancho (w)', 'Surface Area': 'Área de la superficie', 'Formulas': 'Fórmulas',
    'Slope & equation challenge': 'Reto de pendientes y ecuaciones', 'ALGEBRA CHALLENGE': 'RETO DE ÁLGEBRA', 'Find the line y = mx + b passing through the two points and earn +10 XP.': 'Halla la línea y = mx + b que pasa por los dos puntos y gana +10 XP.', 'Slope (m)': 'Pendiente (m)', 'y-intercept (b)': 'Corte con el eje y (b)', 'Check equation': 'Comprobar la ecuación', 'New points →': 'Otros puntos →', 'solved': 'resueltos'
  });
  more.first([
    [/^24-hour clock: (\d+:\d+)$/, t => `Reloj de 24 horas: ${t}`],
    [/^Sum of first (\d+) terms?:$/, n => `Suma de ${Number(n) === 1 ? 'el primer término' : `los primeros ${n} términos`}:`],
    [/^det\(A\) = (\S+) \((Singular|Invertible)\)$/, (d, kind) => `det(A) = ${d} (${kind === 'Singular' ? 'singular' : 'invertible'})`],
    [/^Points: (.+) and (.+)$/, (a, b) => `Puntos: ${a} y ${b}`],
    [/^Correct! (y = .+) \(\+10 XP\)$/, line => `¡Correcto! ${line} (+10 XP)`],
    [/^Not quite — use (m = .+)$/, line => `Casi: usa ${line}`]
  ]);
})();
