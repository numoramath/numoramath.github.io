/* Two more "think about it" questions for every lesson outside Math.
   Load it right after numora-subjects-data.js; subjects-spanish.js reads the Spanish lines.
     # subject lesson
     question|right answer|wrong|wrong|wrong|why
     the same line in Spanish (not for the English subject, which stays in English) */
(() => {
  const DATA = window.NUMORA_SUBJECT_DATA;
  if (!DATA) return;
  const LINES = `
# science e0
A puddle disappears on a hot, sunny day. What happened to the water?|It evaporated|It froze|It melted|It turned into soil|Heat turned the liquid water into a gas in the air.
Un charco desaparece en un día de mucho sol. ¿Qué le pasó al agua?|Se evaporó|Se congeló|Se derritió|Se volvió tierra|El calor convirtió el agua líquida en un gas en el aire.
Water drops form on the outside of a cold glass of lemonade. Where did they come from?|Water vapor in the air|The lemonade leaking out|The glass melting|The ice inside|Gas in the air touched the cold glass and turned into liquid.
Se forman gotas de agua por fuera de un vaso frío de limonada. ¿De dónde vienen?|Del vapor de agua del aire|De la limonada que se sale|Del vaso que se derrite|Del hielo de adentro|El gas del aire tocó el vaso frío y se volvió líquido.
# science e1
You pull up a plant and see thin parts that were under the ground. What are they?|Its roots|Its petals|Its fruit|Its pollen|Roots grow in the soil and take in water.
Arrancas una planta y ves partes finas que estaban bajo tierra. ¿Qué son?|Sus raíces|Sus pétalos|Su fruto|Su polen|Las raíces crecen en el suelo y absorben agua.
A bee flies from flower to flower. How does it help the plants?|It moves pollen|It waters them|It makes them shorter|It eats their roots|Moving pollen helps flowers make seeds.
Una abeja vuela de flor en flor. ¿Cómo ayuda a las plantas?|Lleva el polen|Las riega|Las hace más cortas|Se come sus raíces|Llevar el polen ayuda a las flores a producir semillas.
# science e2
A frog begins life as a tadpole in water and later lives on land. Which group is it in?|Amphibians|Reptiles|Mammals|Fish|Amphibians usually start in water and later live on land.
Una rana empieza su vida como renacuajo en el agua y luego vive en la tierra. ¿A qué grupo pertenece?|Anfibios|Reptiles|Mamíferos|Peces|Los anfibios suelen empezar en el agua y luego vivir en la tierra.
You count eight legs on a tiny animal. What is it most likely to be?|A spider|An ant|A butterfly|A beetle|Spiders have eight legs. Insects have six.
Cuentas ocho patas en un animalito. ¿Qué es lo más probable que sea?|Una araña|Una hormiga|Una mariposa|Un escarabajo|Las arañas tienen ocho patas. Los insectos tienen seis.
# science e3
You see lightning and hear the thunder a few seconds later. Why?|Light travels faster than sound|Thunder happens on another day|Sound travels faster than light|Your eyes are bigger than your ears|Light reaches you almost at once, but sound takes longer.
Ves un relámpago y oyes el trueno unos segundos después. ¿Por qué?|La luz viaja más rápido que el sonido|El trueno ocurre otro día|El sonido viaja más rápido que la luz|Tus ojos son más grandes que tus oídos|La luz te llega casi al instante, pero el sonido tarda más.
Dark clouds are coming and you hear thunder. What is the safest thing to do?|Go indoors|Stand under a tall tree|Go swimming|Fly a kite|Lightning can hit trees, water and kites. A building is safer.
Se acercan nubes oscuras y oyes truenos. ¿Qué es lo más seguro?|Entrar a un edificio|Pararte bajo un árbol alto|Ir a nadar|Volar una cometa|Los rayos pueden caer en árboles, agua y cometas. Un edificio es más seguro.
# science e4
In a dark room your pupils get bigger. Why?|To let in more light|To keep out dust|To help you hear|To make you sleepy|A bigger opening lets more light into your eyes.
En un cuarto oscuro tus pupilas se agrandan. ¿Por qué?|Para dejar entrar más luz|Para que no entre polvo|Para ayudarte a oír|Para darte sueño|Una abertura más grande deja entrar más luz en los ojos.
Food can seem to have less flavor when your nose is stuffy. Why?|Smell helps you taste|Your tongue falls asleep|Your ears are blocked|Your food gets colder|Your brain uses smell and taste together to sense flavor.
La comida puede parecer tener menos sabor cuando tienes la nariz tapada. ¿Por qué?|El olfato te ayuda a saborear|Tu lengua se duerme|Tus oídos están tapados|Tu comida se enfría|Tu cerebro usa el olfato y el gusto juntos para sentir el sabor.
# science m0
Why do we have day and night?|Earth spins on its axis|The Sun turns off|The Moon blocks the Sun|Earth moves far from the Sun|The side of Earth facing the Sun has day.
¿Por qué tenemos día y noche?|La Tierra gira sobre su eje|El Sol se apaga|La Luna tapa el Sol|La Tierra se aleja del Sol|El lado de la Tierra que mira al Sol tiene día.
You would weigh less on the Moon than on Earth. Why?|The Moon’s gravity is weaker|You lose body parts|The Moon is hotter|The Moon has more air|The Moon has less mass, so it pulls on you less.
Pesarías menos en la Luna que en la Tierra. ¿Por qué?|La gravedad de la Luna es más débil|Pierdes partes del cuerpo|La Luna es más caliente|La Luna tiene más aire|La Luna tiene menos masa, así que te atrae menos.
# science m1
A muscle cell needs lots of energy. Which part would it have many of?|Mitochondria|Cell walls|Chloroplasts|Seeds|Mitochondria release energy from food.
Una célula muscular necesita mucha energía. ¿De qué parte tendría muchas?|Mitocondrias|Paredes celulares|Cloroplastos|Semillas|Las mitocondrias liberan la energía de los alimentos.
Put these in order from smallest to largest: organ, cell, tissue.|Cell, tissue, organ|Organ, tissue, cell|Tissue, cell, organ|Cell, organ, tissue|Cells make up tissues, and tissues make up organs.
Ordénalos de menor a mayor: órgano, célula, tejido.|Célula, tejido, órgano|Órgano, tejido, célula|Tejido, célula, órgano|Célula, órgano, tejido|Las células forman tejidos, y los tejidos forman órganos.
# science m2
Two teams pull a rope with equal force in opposite directions. What does the rope do?|It stays still|It moves left|It moves right|It flies up|Equal and opposite forces add up to a net force of zero.
Dos equipos tiran de una cuerda con la misma fuerza en sentidos opuestos. ¿Qué hace la cuerda?|Se queda quieta|Se mueve a la izquierda|Se mueve a la derecha|Sale volando|Fuerzas iguales y opuestas dan una fuerza neta de cero.
The same push is given to an empty cart and a full cart. Which one speeds up more?|The empty cart|The full cart|Both the same|Neither can move|With the same force, less mass means more acceleration.
Se da el mismo empujón a un carrito vacío y a uno lleno. ¿Cuál acelera más?|El carrito vacío|El carrito lleno|Los dos igual|Ninguno puede moverse|Con la misma fuerza, menos masa significa más aceleración.
# science m3
You find a fish fossil on top of a mountain. What does it suggest?|The rock was once under water|Fish can climb|The fish was cooked by lava|The fossil fell from space|The land was under water long ago and was pushed up later.
Encuentras el fósil de un pez en lo alto de una montaña. ¿Qué indica?|La roca estuvo bajo el agua|Los peces pueden trepar|La lava cocinó al pez|El fósil cayó del espacio|Hace mucho esa tierra estaba bajo el agua y luego fue empujada hacia arriba.
Limestone is squeezed and heated deep underground and becomes marble. What kind of rock is marble?|Metamorphic rock|Igneous rock|Sedimentary rock|Magma|Heat and pressure change old rock into metamorphic rock.
La caliza se comprime y se calienta a gran profundidad y se vuelve mármol. ¿Qué tipo de roca es el mármol?|Roca metamórfica|Roca ígnea|Roca sedimentaria|Magma|El calor y la presión cambian una roca vieja en roca metamórfica.
# science m4
Grass → rabbit → fox. What will most likely happen first if most of the rabbits disappear?|Foxes will have less food|Grass will stop growing|Foxes will turn into plants|There will be more rabbits to eat|Foxes eat rabbits, so they lose a source of food.
Hierba → conejo → zorro. ¿Qué es lo más probable que pase primero si desaparecen casi todos los conejos?|Los zorros tendrán menos comida|La hierba dejará de crecer|Los zorros se volverán plantas|Habrá más conejos para comer|Los zorros comen conejos, así que pierden una fuente de comida.
A bear eats berries and fish. What is it?|An omnivore|A herbivore|A producer|A decomposer|Omnivores eat both plants and animals.
Un oso come bayas y peces. ¿Qué es?|Un omnívoro|Un herbívoro|Un productor|Un descomponedor|Los omnívoros comen plantas y animales.
# science h0
A neutral atom loses one electron. What charge does it have now?|Positive|Negative|No charge|Half negative|It now has one more proton than electrons.
Un átomo neutro pierde un electrón. ¿Qué carga tiene ahora?|Positiva|Negativa|Ninguna carga|Medio negativa|Ahora tiene un protón más que electrones.
An atom has 8 protons and 10 neutrons. What is its mass number?|18|8|10|2|Mass number = protons + neutrons = 8 + 10 = 18.
Un átomo tiene 8 protones y 10 neutrones. ¿Cuál es su número másico?|18|8|10|2|Número másico = protones + neutrones = 8 + 10 = 18.
# science h1
Two parents both have the genotype Bb. What is the chance that a child has bb?|25%|50%|75%|100%|The four equal results are BB, Bb, Bb and bb, so 1 out of 4.
Los dos padres tienen el genotipo Bb. ¿Qué probabilidad hay de que un hijo tenga bb?|25%|50%|75%|100%|Los cuatro resultados iguales son BB, Bb, Bb y bb, así que 1 de cada 4.
One DNA strand reads A-T-G. What does the matching strand read?|T-A-C|A-T-G|G-T-A|C-G-T|A pairs with T, and G pairs with C.
Una cadena de ADN dice A-T-G. ¿Qué dice la cadena que le corresponde?|T-A-C|A-T-G|G-T-A|C-G-T|A va con T, y G va con C.
# science h2
How many oxygen atoms are on the left side of 2H₂ + O₂ → 2H₂O?|2|1|4|3|O₂ means two oxygen atoms, and the right side has two as well.
¿Cuántos átomos de oxígeno hay en el lado izquierdo de 2H₂ + O₂ → 2H₂O?|2|1|4|3|O₂ significa dos átomos de oxígeno, y en el lado derecho también hay dos.
A hand warmer gets hot when its chemicals react. What kind of reaction is it?|Exothermic|Endothermic|Frozen|Magnetic|An exothermic reaction gives off heat.
Un calentador de manos se calienta cuando reaccionan sus sustancias. ¿Qué tipo de reacción es?|Exotérmica|Endotérmica|Congelada|Magnética|Una reacción exotérmica desprende calor.
# science h3
A wave has a frequency of 5 Hz and a wavelength of 2 m. How fast does it travel?|10 m/s|7 m/s|2.5 m/s|3 m/s|Wave speed = frequency × wavelength = 5 × 2 = 10 m/s.
Una onda tiene una frecuencia de 5 Hz y una longitud de onda de 2 m. ¿A qué velocidad viaja?|10 m/s|7 m/s|2.5 m/s|3 m/s|Velocidad = frecuencia × longitud de onda = 5 × 2 = 10 m/s.
A circuit has 12 volts and a resistance of 4 ohms. What is the current?|3 amps|48 amps|8 amps|16 amps|Current = voltage ÷ resistance = 12 ÷ 4 = 3 amps.
Un circuito tiene 12 voltios y una resistencia de 4 ohmios. ¿Cuál es la corriente?|3 amperios|48 amperios|8 amperios|16 amperios|Corriente = voltaje ÷ resistencia = 12 ÷ 4 = 3 amperios.
# science h4
You run a race and your heart beats faster. Why?|Your muscles need more oxygen|Your bones are growing|Your stomach is full|Your skin is drying|Faster beats carry more oxygen-rich blood to your muscles.
Corres una carrera y tu corazón late más rápido. ¿Por qué?|Tus músculos necesitan más oxígeno|Tus huesos están creciendo|Tu estómago está lleno|Tu piel se está secando|Al latir más rápido lleva más sangre con oxígeno a los músculos.
You touch something hot and pull your hand away at once. Which two systems work together?|Nervous and muscular|Digestive and skeletal|Immune and digestive|Endocrine and digestive|Nerves carry the message and muscles move your hand.
Tocas algo caliente y quitas la mano al instante. ¿Qué dos sistemas trabajan juntos?|Nervioso y muscular|Digestivo y esquelético|Inmunitario y digestivo|Endocrino y digestivo|Los nervios llevan el mensaje y los músculos mueven la mano.
# english e0
Which word is the adjective in “The tiny kitten slept”?|tiny|kitten|slept|The|“Tiny” describes the kitten.
Which word is the adverb in “Maya ran quickly to school”?|quickly|Maya|ran|school|“Quickly” tells how Maya ran.
# english e1
Which sentence is written correctly?|We live in Texas.|we live in Texas.|We live in texas.|We live in Texas|A sentence starts with a capital, ends with a mark, and place names need a capital.
Which mark belongs at the end of “Where is my shoe”?|?|.|!|,|It asks something, so it needs a question mark.
# english e2
Which word is a synonym for “happy”?|glad|sad|angry|sleepy|Synonyms mean the same or almost the same thing.
Which pair are antonyms?|hot and cold|big and large|fast and quick|small and tiny|Antonyms are opposites.
# english e3
A girl loses her dog. She looks everywhere and finds him at the park. What is the problem?|Her dog is lost|She finds the dog|The park is big|She likes dogs|The problem is the trouble the character has to fix.
“Slow and steady wins the race.” In a fable, what is a sentence like this?|The moral|The setting|A character|The title|A moral is the lesson the story teaches.
# english e4
Which word is a compound word?|sunflower|happy|garden|running|“Sunflower” is made from “sun” and “flower.”
What is the plural of “baby”?|babies|babys|babyes|babie|When a word ends in a consonant and y, change the y to i and add es.
# english m0
“The wind whispered through the trees.” What is this?|Personification|A simile|Hyperbole|An oxymoron|Wind can’t really whisper. That is something people do.
“I’ve told you a million times!” What is this?|Hyperbole|A simile|Onomatopoeia|Alliteration|It is a big exaggeration, not a real count.
# english m1
“Aqua” means water and “port” means carry. What does “portable” mean?|Able to be carried|Full of water|Not finished|Too heavy to lift|“Port” means carry and “-able” means able to be.
If “marine” means of the sea, where does a submarine go?|Under the sea|Over the land|Across the desert|Into space|“Sub-” means under.
# english m2
“I wanted to play, but it was raining.” What kind of sentence is this?|A compound sentence|A simple sentence|A fragment|A run-on|Two complete thoughts are joined by a comma and “but.”
What is the subject of “My little brother broke the lamp”?|My little brother|broke|the lamp|the|The subject is who or what the sentence is about.
# english m3
“I opened the door and my heart jumped.” Which point of view is this?|First person|Third person|Second person|No point of view|“I” and “my” mean the narrator is in the story.
“The arid desert had no rain for months.” What does “arid” most likely mean?|Very dry|Very cold|Very green|Very loud|“No rain for months” is the context clue.
# english m4
Which word fits? “I think ___ going to win!”|you’re|your|yore|you|“You’re” is short for “you are.”
Which word fits? “My sister is taller ___ me.”|than|then|them|that|Use “than” to compare.
# english h0
An ad shows a sad puppy and asks for money. Which appeal is this mostly?|Pathos|Logos|Ethos|Kairos|Pathos works on the reader’s feelings.
“As a doctor for 20 years, I recommend this.” Which appeal is this mostly?|Ethos|Pathos|Logos|Anaphora|Ethos builds trust in the speaker.
# english h1
The audience knows the villain is behind the door, but the hero does not. What is this?|Dramatic irony|Flashback|Allusion|A motif|In dramatic irony, the audience knows more than the character.
A story says a character “has the patience of Job.” What device is this?|Allusion|Foreshadowing|Flashback|A foil|It points to a well-known person from another text.
# english h2
Which one works best as a thesis statement?|Schools should start later because teens need more sleep.|This essay is about school.|What time does school start?|I like school.|A thesis makes a clear claim and says why.
Which one is evidence, not an opinion?|A study found that teens slept 45 minutes longer.|Sleep is the best thing ever.|Everyone should agree with me.|Mornings are awful.|Evidence is something that can be checked.
# english h3
How many lines does a sonnet usually have?|14|3|10|20|A sonnet is a poem of 14 lines.
In a poem, the end words are cat, dog, hat, log. What is the rhyme scheme?|ABAB|AABB|ABBA|AAAA|Cat rhymes with hat, and dog rhymes with log.
# english h4
You put an author’s idea into your own words. What do you still have to do?|Cite the source|Add quotation marks to everything|Nothing at all|Change the author’s name|The idea is still theirs, so give credit.
Which source is the best choice for facts about a new medicine?|A peer-reviewed study|An ad for the medicine|A stranger’s comment|A cartoon|Experts check a peer-reviewed study before it is published.
# history e0
Your grandmother tells you about the day she started school. What kind of source is she?|A primary source|A made-up story|A map|A museum|She was there, so she is a primary source.
Tu abuela te cuenta el día en que empezó la escuela. ¿Qué tipo de fuente es ella?|Una fuente primaria|Un cuento inventado|Un mapa|Un museo|Ella estuvo allí, así que es una fuente primaria.
Which year is in the 20th century?|1950|1850|2050|1750|The 20th century is the years 1901 to 2000.
¿Qué año está en el siglo XX?|1950|1850|2050|1750|El siglo XX son los años de 1901 a 2000.
# history e1
Who helped many people escape slavery on the Underground Railroad?|Harriet Tubman|George Washington|Benjamin Franklin|Amelia Earhart|She went back many times to lead people to freedom.
¿Quién ayudó a muchas personas a escapar de la esclavitud por el Ferrocarril Subterráneo?|Harriet Tubman|George Washington|Benjamin Franklin|Amelia Earhart|Volvió muchas veces para llevar a la gente a la libertad.
Whose face is on the U.S. one-dollar bill?|George Washington|Abraham Lincoln|Benjamin Franklin|Martin Luther King Jr.|George Washington was the first U.S. president.
¿De quién es la cara del billete de un dólar de EE. UU.?|George Washington|Abraham Lincoln|Benjamin Franklin|Martin Luther King Jr.|George Washington fue el primer presidente de EE. UU.
# history e2
How many stripes are on the U.S. flag?|13|50|7|20|The stripes stand for the 13 original colonies.
¿Cuántas franjas tiene la bandera de EE. UU.?|13|50|7|20|Las franjas representan las 13 colonias originales.
Which country gave the Statue of Liberty to the United States?|France|Canada|Spain|Japan|It was a gift from the people of France.
¿Qué país le regaló la Estatua de la Libertad a Estados Unidos?|Francia|Canadá|España|Japón|Fue un regalo del pueblo de Francia.
# history e3
Before the printing press, how were most books in Europe copied?|By hand|By computer|By telephone|By camera|Copying by hand was slow, so books cost a lot.
Antes de la imprenta, ¿cómo se copiaba la mayoría de los libros en Europa?|A mano|Con computadora|Por teléfono|Con cámara|Copiar a mano era lento, así que los libros costaban mucho.
A sailor is far out at sea under cloudy skies. Which invention helps find north?|A compass|A light bulb|A telephone|A vaccine|A compass needle points north, even when you can’t see the stars.
Un marinero está en alta mar con el cielo nublado. ¿Qué invento le ayuda a encontrar el norte?|Una brújula|Una bombilla|Un teléfono|Una vacuna|La aguja de la brújula apunta al norte aunque no se vean las estrellas.
# history e4
Which modern machine does the job of a washboard?|A washing machine|A toaster|A television|A vacuum cleaner|People rubbed wet clothes on a washboard to clean them.
¿Qué máquina moderna hace el trabajo de una tabla de lavar?|Una lavadora|Una tostadora|Un televisor|Una aspiradora|La gente frotaba la ropa mojada en la tabla para limpiarla.
Why did an icebox need new ice every few days?|The ice melted|Someone ate the ice|The ice got too cold|The ice turned to salt|It had no motor, so only the ice kept food cold.
¿Por qué una nevera antigua necesitaba hielo nuevo cada pocos días?|El hielo se derretía|Alguien se comía el hielo|El hielo se enfriaba demasiado|El hielo se volvía sal|No tenía motor, así que solo el hielo enfriaba la comida.
# history m0
Which came first?|The first pyramids in Egypt|The Roman Empire|The Middle Ages|The printing press in Europe|Egypt’s first pyramids are more than 4,500 years old.
¿Qué fue primero?|Las primeras pirámides de Egipto|El Imperio romano|La Edad Media|La imprenta en Europa|Las primeras pirámides de Egipto tienen más de 4,500 años.
In ancient Athens, some citizens voted on laws. What is this kind of government called?|Democracy|Monarchy|Feudalism|Dictatorship|In a democracy, the people have a say. In Athens, only free adult men could vote.
En la antigua Atenas, algunos ciudadanos votaban las leyes. ¿Cómo se llama este gobierno?|Democracia|Monarquía|Feudalismo|Dictadura|En una democracia, el pueblo participa. En Atenas solo votaban los hombres adultos libres.
# history m1
Why did castles have thick walls and moats?|To protect against attacks|To grow food|To keep fish as pets|To look modern|Walls and water made it hard for enemies to get in.
¿Por qué los castillos tenían muros gruesos y fosos?|Para protegerse de ataques|Para cultivar comida|Para tener peces de mascota|Para verse modernos|Los muros y el agua hacían difícil que entraran los enemigos.
What important idea did the Magna Carta support?|Even a king must follow the law|Kings can do anything|Knights must be farmers|Castles must be round|In 1215 it put limits on the English king’s power.
¿Qué idea importante apoyó la Carta Magna?|Hasta un rey debe cumplir la ley|Los reyes pueden hacer cualquier cosa|Los caballeros deben ser granjeros|Los castillos deben ser redondos|En 1215 puso límites al poder del rey inglés.
# history m2
Congress passes a bill, but the president vetoes it. What can Congress do?|Override it with a two-thirds vote|Fire the president that day|Ask a king|Nothing at all|Two-thirds of both houses can make it a law anyway.
El Congreso aprueba un proyecto, pero el presidente lo veta. ¿Qué puede hacer el Congreso?|Anular el veto con dos tercios de los votos|Despedir al presidente ese día|Preguntarle a un rey|Nada en absoluto|Dos tercios de ambas cámaras pueden convertirlo en ley de todos modos.
Which amendment protects freedom of speech?|The 1st Amendment|The 2nd Amendment|The 13th Amendment|The 19th Amendment|It protects speech, religion, the press and peaceful meetings.
¿Qué enmienda protege la libertad de expresión?|La 1.ª Enmienda|La 2.ª Enmienda|La 13.ª Enmienda|La 19.ª Enmienda|Protege la expresión, la religión, la prensa y las reuniones pacíficas.
# history m3
Who was president of the United States during most of the Civil War?|Abraham Lincoln|George Washington|Thomas Jefferson|Theodore Roosevelt|Lincoln was president from 1861 until he was killed in April 1865.
¿Quién fue presidente de Estados Unidos durante casi toda la Guerra Civil?|Abraham Lincoln|George Washington|Thomas Jefferson|Theodore Roosevelt|Lincoln fue presidente desde 1861 hasta que lo mataron en abril de 1865.
What was the main cause of the Southern states leaving the Union?|Keeping slavery|A tax on tea|A war with France|A lost election in Canada|Their own statements named slavery as the main reason.
¿Cuál fue la causa principal de que los estados del Sur dejaran la Unión?|Mantener la esclavitud|Un impuesto al té|Una guerra con Francia|Unas elecciones perdidas en Canadá|Sus propias declaraciones nombraron la esclavitud como razón principal.
# history m4
In 1492 Columbus sailed west from Spain. Where was he trying to go?|Asia|Australia|Antarctica|Africa|He wanted a sea route to Asia, but he reached the Americas.
En 1492 Colón navegó al oeste desde España. ¿Adónde quería llegar?|Asia|Australia|Antártida|África|Buscaba una ruta por mar a Asia, pero llegó a América.
Why did so many Native Americans die after Europeans arrived?|New diseases like smallpox|A volcano|Too much farming|Eating potatoes|People in the Americas had no protection against these diseases.
¿Por qué murieron tantos nativos americanos tras la llegada de los europeos?|Enfermedades nuevas como la viruela|Un volcán|Demasiada agricultura|Comer papas|La gente de América no tenía defensas contra esas enfermedades.
# history h0
Colonists said, “No taxation without representation.” What did they mean?|They should not be taxed without a say|They wanted higher taxes|They wanted a new king|They did not like tea|They had no one to speak for them in the British Parliament.
Los colonos decían: «No hay impuestos sin representación». ¿Qué querían decir?|No debían pagar impuestos sin poder opinar|Querían impuestos más altos|Querían otro rey|No les gustaba el té|Nadie los representaba en el Parlamento británico.
Why did many people move to cities during the Industrial Revolution?|To work in factories|To find farmland|To escape trains|To see the ocean|New machines created factory jobs in cities.
¿Por qué mucha gente se mudó a las ciudades durante la Revolución Industrial?|Para trabajar en fábricas|Para encontrar tierras de cultivo|Para huir de los trenes|Para ver el mar|Las nuevas máquinas crearon trabajos de fábrica en las ciudades.
# history h1
How did alliances help turn one killing into a world war?|Countries joined in to back their allies|They stopped all fighting|They made weapons illegal|They ended trade by sea|When one country went to war, its allies followed.
¿Cómo ayudaron las alianzas a convertir un asesinato en una guerra mundial?|Los países entraron para apoyar a sus aliados|Detuvieron todas las peleas|Prohibieron las armas|Terminaron el comercio por mar|Cuando un país iba a la guerra, sus aliados lo seguían.
On which date did the fighting on the Western Front stop?|November 11, 1918|July 4, 1776|December 7, 1941|June 6, 1944|The armistice began at 11 a.m. on that day.
¿En qué fecha pararon los combates en el Frente Occidental?|11 de noviembre de 1918|4 de julio de 1776|7 de diciembre de 1941|6 de junio de 1944|El armisticio empezó a las 11 de la mañana de ese día.
# history h2
What happened soon after the attack on Pearl Harbor?|The United States entered the war|The war ended|Japan joined the Allies|The League of Nations began|The U.S. declared war on Japan the next day.
¿Qué pasó poco después del ataque a Pearl Harbor?|Estados Unidos entró en la guerra|La guerra terminó|Japón se unió a los Aliados|Empezó la Sociedad de Naciones|EE. UU. declaró la guerra a Japón al día siguiente.
In which year did World War II end?|1945|1918|1939|1963|Germany surrendered in May 1945 and Japan in September 1945.
¿En qué año terminó la Segunda Guerra Mundial?|1945|1918|1939|1963|Alemania se rindió en mayo de 1945 y Japón en septiembre de 1945.
# history h3
Why was it called a “cold” war?|The two rivals did not fight each other directly|It happened only in winter|It was fought in Antarctica|It lasted one week|They competed with spies, weapons and smaller wars elsewhere.
¿Por qué se llamó guerra «fría»?|Los dos rivales no lucharon directamente entre sí|Ocurrió solo en invierno|Se luchó en la Antártida|Duró una semana|Compitieron con espías, armas y guerras más pequeñas en otros lugares.
In which year did people first walk on the Moon?|1969|1957|1989|1945|Apollo 11 landed in July 1969.
¿En qué año caminaron personas en la Luna por primera vez?|1969|1957|1989|1945|El Apolo 11 aterrizó en julio de 1969.
# history h4
The Montgomery bus boycott lasted over a year. Why did it work?|The buses lost money and a court ruled for equal seats|The buses broke down|The city gave out free cars|Nobody noticed it|People refused to ride, and segregated buses were ruled illegal.
El boicot a los autobuses de Montgomery duró más de un año. ¿Por qué funcionó?|Los autobuses perdieron dinero y un tribunal falló a favor de asientos iguales|Los autobuses se averiaron|La ciudad regaló autos|Nadie se dio cuenta|La gente se negó a viajar, y los autobuses segregados fueron declarados ilegales.
What did the 19th Amendment to the U.S. Constitution do?|Gave women the right to vote|Ended slavery|Lowered taxes|Created Congress|It was added in 1920, after many years of work.
¿Qué hizo la 19.ª Enmienda de la Constitución de EE. UU.?|Dio a las mujeres el derecho al voto|Terminó con la esclavitud|Bajó los impuestos|Creó el Congreso|Se añadió en 1920, tras muchos años de trabajo.
# coding e0
A robot must put on socks and shoes. Its code says shoes first, then socks. What is wrong?|The sequence|The loop|The speaker|The color|The steps are right, but they are in the wrong order.
Un robot debe ponerse calcetines y zapatos. Su código dice primero zapatos y luego calcetines. ¿Qué está mal?|La secuencia|El bucle|El altavoz|El color|Los pasos son correctos, pero están en el orden equivocado.
You want a cat to jump 100 times. What is the easiest way?|Use a loop|Write jump 100 times|Draw 100 cats|Turn off the computer|A loop repeats a step for you.
Quieres que un gato salte 100 veces. ¿Cuál es la forma más fácil?|Usar un bucle|Escribir saltar 100 veces|Dibujar 100 gatos|Apagar la computadora|Un bucle repite un paso por ti.
# coding e1
You save a drawing and turn the computer off. Where is the drawing kept?|In storage|On the monitor|In the mouse|In the speaker|Storage keeps files even when the power is off.
Guardas un dibujo y apagas la computadora. ¿Dónde se queda el dibujo?|En el almacenamiento|En el monitor|En el ratón|En el altavoz|El almacenamiento guarda los archivos aunque no haya energía.
Which one is an input device?|A microphone|A printer|A speaker|A monitor|A microphone sends sound into the computer.
¿Cuál es un dispositivo de entrada?|Un micrófono|Una impresora|Un altavoz|Un monitor|Un micrófono envía sonido a la computadora.
# coding e2
A pop-up says, “You won a free phone! Type your password.” What should you do?|Close it and tell a trusted adult|Type your password|Send it to a friend|Type a friend’s password|It is a trick to steal your password.
Un aviso dice: «¡Ganaste un teléfono gratis! Escribe tu contraseña». ¿Qué debes hacer?|Cerrarlo y avisar a un adulto de confianza|Escribir tu contraseña|Enviárselo a un amigo|Escribir la contraseña de un amigo|Es un truco para robarte la contraseña.
Your best friend asks for your password. What is the best answer?|No, passwords are private|Yes, but only today|Yes, if they say please|Post it for everyone|Only share a password with a parent or guardian.
Tu mejor amigo te pide tu contraseña. ¿Cuál es la mejor respuesta?|No, las contraseñas son privadas|Sí, pero solo hoy|Sí, si lo pide por favor|Publicarla para todos|Comparte tu contraseña solo con tus padres o tutores.
# coding e3
A ride says: age 8 or more AND 4 feet tall or more. You are 9 and 3 feet tall. Can you ride?|No|Yes|Only on Mondays|Only with a loop|With AND, both parts must be true.
Un juego pide: 8 años o más Y medir 4 pies o más. Tienes 9 años y mides 3 pies. ¿Puedes subir?|No|Sí|Solo los lunes|Solo con un bucle|Con Y, las dos partes deben ser verdaderas.
A game says: if score is greater than 10, show a star. Your score is 10. What happens?|No star is shown|A star is shown|Ten stars are shown|The game crashes|10 is equal to 10, not greater than 10.
Un juego dice: si los puntos son mayores que 10, muestra una estrella. Tienes 10 puntos. ¿Qué pasa?|No se muestra ninguna estrella|Se muestra una estrella|Se muestran diez estrellas|El juego falla|10 es igual a 10, no mayor que 10.
# coding e4
Your program worked until you changed one line. Where should you look first?|The line you changed|The keyboard|The first line, always|The internet|The newest change is the most likely cause.
Tu programa funcionaba hasta que cambiaste una línea. ¿Dónde debes mirar primero?|La línea que cambiaste|El teclado|Siempre la primera línea|Internet|El cambio más nuevo es la causa más probable.
A program should add 2 + 3, but it shows 6. What did the coder most likely type?|× instead of +|− instead of +|= instead of +|Nothing|2 × 3 = 6, so the wrong sign was used.
Un programa debe sumar 2 + 3, pero muestra 6. ¿Qué escribió seguramente el programador?|× en vez de +|− en vez de +|= en vez de +|Nada|2 × 3 = 6, así que se usó el signo equivocado.
# coding m0
In JavaScript, what does "2" + "3" give you?|"23"|5|"5"|An error|The quotes make them strings, so + joins them.
En JavaScript, ¿qué da "2" + "3"?|"23"|5|"5"|Un error|Las comillas los hacen cadenas de texto, así que + las une.
let x = 5; x = x + 2; What is x now?|7|5|2|52|The computer finds 5 + 2 and stores it back in x.
let x = 5; x = x + 2; ¿Cuánto vale x ahora?|7|5|2|52|La computadora calcula 5 + 2 y lo guarda otra vez en x.
# coding m1
What should you add to an image so people who can’t see it know what it shows?|alt text|A bigger border|A second image|More margin|Screen readers read the alt text out loud.
¿Qué debes añadir a una imagen para que quien no puede verla sepa qué muestra?|Texto alt|Un borde más grande|Otra imagen|Más margen|Los lectores de pantalla leen el texto alt en voz alta.
Which HTML tag is for the biggest, most important heading?|<h1>|<h6>|<p>|<li>|Headings go from h1, the most important, to h6.
¿Qué etiqueta HTML es para el título más grande e importante?|<h1>|<h6>|<p>|<li>|Los títulos van de h1, el más importante, a h6.
# coding m2
In Python, what numbers does range(3) give you?|0, 1, 2|1, 2, 3|0, 1, 2, 3|3, 2, 1|range starts at 0 and stops before 3.
En Python, ¿qué números da range(3)?|0, 1, 2|1, 2, 3|0, 1, 2, 3|3, 2, 1|range empieza en 0 y se detiene antes de 3.
In Python, what does len("cat") give you?|3|cat|2|4|“cat” has three letters.
En Python, ¿qué da len("cat")?|3|cat|2|4|«cat» tiene tres letras.
# coding m3
A web page address starts with https. What does the “s” tell you?|The connection is secure|The page is short|The page is silly|The site is slow|What you send is encrypted on the way. It doesn’t prove the site is honest.
La dirección de una página empieza con https. ¿Qué indica la «s»?|La conexión es segura|La página es corta|La página es graciosa|El sitio es lento|Lo que envías va cifrado. Eso no prueba que el sitio sea honesto.
You type a website’s name. What finds the number address of its server?|DNS|A cookie|The monitor|A pixel|DNS works like a phone book for the internet.
Escribes el nombre de un sitio web. ¿Qué encuentra la dirección numérica de su servidor?|DNS|Una cookie|El monitor|Un píxel|El DNS funciona como una guía telefónica de internet.
# coding m4
How many different values can 3 bits make?|8|3|6|9|Each bit has 2 choices: 2 × 2 × 2 = 8.
¿Cuántos valores distintos pueden formar 3 bits?|8|3|6|9|Cada bit tiene 2 opciones: 2 × 2 × 2 = 8.
How do you write 6 in binary?|110|101|111|011|110 means one 4, one 2 and no 1: 4 + 2 = 6.
¿Cómo se escribe 6 en binario?|110|101|111|011|110 significa un 4, un 2 y ningún 1: 4 + 2 = 6.
# coding h0
A printer prints files in the order they were sent. Which data structure fits?|A queue|A stack|A tree|A set|In a queue, the first one in is the first one out.
Una impresora imprime los archivos en el orden en que se enviaron. ¿Qué estructura de datos conviene?|Una cola|Una pila|Un árbol|Un conjunto|En una cola, el primero en entrar es el primero en salir.
You need to look up a phone number by name very fast. Which data structure fits best?|A hash map|A stack|A linked list|A queue|A hash map goes from a key to its value in about one step.
Necesitas buscar un teléfono por nombre muy rápido. ¿Qué estructura de datos conviene más?|Un mapa hash|Una pila|Una lista enlazada|Una cola|Un mapa hash va de una clave a su valor en más o menos un paso.
# coding h1
Binary search looks through 1,000 sorted names. About how many checks does it need at most?|10|1,000|500|100|Each check cuts the list in half, and 2¹⁰ = 1,024.
La búsqueda binaria busca entre 1,000 nombres ordenados. ¿Cuántas revisiones necesita como máximo, más o menos?|10|1,000|500|100|Cada revisión corta la lista a la mitad, y 2¹⁰ = 1,024.
A recursive function has no base case. What happens?|It keeps calling itself until it crashes|It runs once|It gets faster|It returns 0|The base case is what tells it to stop.
Una función recursiva no tiene caso base. ¿Qué pasa?|Se llama a sí misma hasta que falla|Se ejecuta una vez|Se vuelve más rápida|Devuelve 0|El caso base es lo que le dice que pare.
# coding h2
You make three cars from one Car class. What are the three cars?|Objects|Classes|Methods|Interfaces|A class is the plan. Each thing made from it is an object.
Creas tres autos a partir de una clase Auto. ¿Qué son los tres autos?|Objetos|Clases|Métodos|Interfaces|Una clase es el plano. Cada cosa hecha con ella es un objeto.
Dog.speak() says “Woof” and Cat.speak() says “Meow.” Which idea is this?|Polymorphism|Recursion|Compression|Sorting|The same method name acts differently for each kind of object.
Perro.hablar() dice «Guau» y Gato.hablar() dice «Miau». ¿Qué idea es esta?|Polimorfismo|Recursión|Compresión|Ordenamiento|El mismo nombre de método actúa distinto en cada tipo de objeto.
# coding h3
What does SELECT name FROM students WHERE grade = 8 give you?|The names of students in grade 8|All students|The grade of every student|A new student|WHERE keeps only the rows that match.
¿Qué da SELECT name FROM students WHERE grade = 8?|Los nombres de los estudiantes de grado 8|Todos los estudiantes|El grado de cada estudiante|Un estudiante nuevo|WHERE deja solo las filas que coinciden.
Two people changed the same line in different branches. What will Git show when you merge?|A merge conflict|A blank screen|A new password|A faster computer|Git can’t tell which change to keep, so it asks you.
Dos personas cambiaron la misma línea en ramas distintas. ¿Qué mostrará Git al fusionar?|Un conflicto de fusión|Una pantalla en blanco|Una contraseña nueva|Una computadora más rápida|Git no sabe qué cambio dejar, así que te pregunta.
# coding h4
Why should a site store hashed passwords, not plain ones?|Stolen hashes are hard to turn back into passwords|Hashes are prettier|Hashes are easier to guess|It makes typing faster|A hash works one way, so a thief can’t just read it.
¿Por qué un sitio debe guardar contraseñas con hash y no en texto normal?|Es difícil convertir un hash robado en la contraseña|Los hash son más bonitos|Los hash son más fáciles de adivinar|Hace que se escriba más rápido|Un hash va en un solo sentido, así que un ladrón no puede leerla sin más.
Ransomware locks all your files. What helps you most to get them back safely?|A recent backup|A bigger monitor|Paying right away|A new mouse|With a backup you can restore your files. Paying does not always work.
Un ransomware bloquea todos tus archivos. ¿Qué te ayuda más a recuperarlos con seguridad?|Una copia de seguridad reciente|Un monitor más grande|Pagar enseguida|Un ratón nuevo|Con una copia puedes restaurar los archivos. Pagar no siempre funciona.
# geography e0
Which continent is the United States in?|North America|South America|Europe|Asia|Canada and Mexico are in North America too.
¿En qué continente está Estados Unidos?|América del Norte|América del Sur|Europa|Asia|Canadá y México también están en América del Norte.
About how much of Earth’s surface is covered by water?|About 70%|About 10%|About 30%|About 100%|Most of that water is in the oceans.
¿Qué parte de la superficie de la Tierra está cubierta de agua, más o menos?|Cerca del 70%|Cerca del 10%|Cerca del 30%|Cerca del 100%|La mayor parte de esa agua está en los océanos.
# geography e1
You are facing north. Which direction is on your right?|East|West|South|Up|Facing north, east is on the right and west is on the left.
Estás mirando al norte. ¿Qué dirección queda a tu derecha?|Este|Oeste|Sur|Arriba|Mirando al norte, el este está a la derecha y el oeste a la izquierda.
A map has small blue lines, and you want to know what they mean. Where do you look?|The map key|The scale|The title|The back of the map|The map key explains every symbol.
Un mapa tiene pequeñas líneas azules y quieres saber qué significan. ¿Dónde miras?|La leyenda|La escala|El título|El reverso del mapa|La leyenda explica cada símbolo.
# geography e2
Hawaii was made by volcanoes and has water all around. What are its pieces of land called?|Islands|Plains|Valleys|Deserts|An island has water on every side.
Hawái se formó por volcanes y tiene agua alrededor. ¿Cómo se llaman sus partes de tierra?|Islas|Llanuras|Valles|Desiertos|Una isla tiene agua por todos lados.
Why do many farmers like plains?|The land is flat|The land is steep|There is no soil|It is always snowing|Flat land is easier to plant and to drive tractors on.
¿Por qué a muchos agricultores les gustan las llanuras?|El terreno es plano|El terreno es empinado|No hay suelo|Siempre nieva|El terreno plano es más fácil de sembrar y de recorrer en tractor.
# geography e3
You see tall buildings, buses and lots of people. What kind of community is it?|Urban|Rural|A farm|A desert|Urban means city.
Ves edificios altos, autobuses y mucha gente. ¿Qué tipo de comunidad es?|Urbana|Rural|Una granja|Un desierto|Urbana significa de ciudad.
What do towns often use tax money for?|Roads, schools and firefighters|Birthday presents for everyone|Making it rain|Buying toys for the mayor|Taxes pay for things that everyone shares.
¿Para qué suelen usar los pueblos el dinero de los impuestos?|Carreteras, escuelas y bomberos|Regalos de cumpleaños para todos|Hacer que llueva|Comprar juguetes para el alcalde|Los impuestos pagan cosas que todos compartimos.
# geography e4
The Pyramids of Giza are in Egypt. Which continent is that?|Africa|Asia|Europe|South America|Most of Egypt is in the northeast corner of Africa.
Las pirámides de Guiza están en Egipto. ¿Qué continente es?|África|Asia|Europa|América del Sur|La mayor parte de Egipto está en el noreste de África.
You want to visit both the Colosseum and a pizza shop in Rome. Which country do you go to?|Italy|Greece|Peru|India|Rome is the capital of Italy.
Quieres visitar el Coliseo y una pizzería en Roma. ¿A qué país vas?|Italia|Grecia|Perú|India|Roma es la capital de Italia.
# geography m0
Which city is the capital of the United States?|Washington, D.C.|New York City|Los Angeles|Chicago|New York is bigger, but the government is in Washington, D.C.
¿Qué ciudad es la capital de Estados Unidos?|Washington D. C.|Nueva York|Los Ángeles|Chicago|Nueva York es más grande, pero el gobierno está en Washington D. C.
Your plane lands in Nairobi. Which country are you in?|Kenya|Egypt|Brazil|Japan|Nairobi is the capital of Kenya, in East Africa.
Tu avión aterriza en Nairobi. ¿En qué país estás?|Kenia|Egipto|Brasil|Japón|Nairobi es la capital de Kenia, en África Oriental.
# geography m1
Which way does the Nile River flow?|North, to the Mediterranean Sea|South, to Antarctica|West, to Brazil|It does not move|Rivers flow downhill, and the Nile runs from high land in the south to the sea in the north.
¿Hacia dónde corre el río Nilo?|Al norte, al mar Mediterráneo|Al sur, a la Antártida|Al oeste, a Brasil|No se mueve|Los ríos bajan, y el Nilo va de tierras altas en el sur al mar en el norte.
You climb high into the Alps. What usually happens to the temperature?|It gets colder|It gets hotter|It never changes|It becomes 100°|Air gets colder as you go higher.
Subes a lo alto de los Alpes. ¿Qué suele pasar con la temperatura?|Baja|Sube|Nunca cambia|Llega a 100°|El aire es más frío cuanto más subes.
# geography m2
A place is very cold, has no trees, and the ground below stays frozen. Which biome is it?|Tundra|Savanna|Hot desert|Tropical rainforest|Frozen ground called permafrost keeps trees from growing in the tundra.
Un lugar es muy frío, no tiene árboles y el suelo de abajo está siempre congelado. ¿Qué bioma es?|Tundra|Sabana|Desierto cálido|Selva tropical|El suelo congelado, llamado permafrost, no deja crecer árboles en la tundra.
How does a cactus live with so little rain?|It stores water in its thick stem|It moves to a lake|It drinks sand|It grows only at night|Thick stems hold water for the dry months.
¿Cómo vive un cactus con tan poca lluvia?|Guarda agua en su tallo grueso|Se muda a un lago|Bebe arena|Crece solo de noche|Los tallos gruesos guardan agua para los meses secos.
# geography m3
It is noon in New York. What time is it in Los Angeles?|9 a.m.|3 p.m.|Noon|Midnight|Los Angeles is 3 hours behind New York.
Es mediodía en Nueva York. ¿Qué hora es en Los Ángeles?|9 a. m.|3 p. m.|Mediodía|Medianoche|Los Ángeles va 3 horas por detrás de Nueva York.
It is winter in Canada. What season is it in Australia?|Summer|Winter|Spring|Fall|The hemispheres tilt toward the Sun at opposite times of the year.
Es invierno en Canadá. ¿Qué estación es en Australia?|Verano|Invierno|Primavera|Otoño|Los hemisferios se inclinan hacia el Sol en épocas opuestas del año.
# geography m4
A river cuts through rock for millions of years. What does it make?|A canyon|A volcano|An earthquake|A tsunami|The Colorado River helped carve the Grand Canyon this way.
Un río corta la roca durante millones de años. ¿Qué forma?|Un cañón|Un volcán|Un terremoto|Un tsunami|Así ayudó el río Colorado a formar el Gran Cañón.
You are at the beach and feel a strong earthquake. What should you do when the shaking stops?|Move to high ground|Go swimming|Wait by the water|Build a sandcastle|An earthquake can cause a tsunami, so get away from the water.
Estás en la playa y sientes un terremoto fuerte. ¿Qué debes hacer cuando deje de temblar?|Ir a un lugar alto|Ir a nadar|Esperar junto al agua|Hacer un castillo de arena|Un terremoto puede causar un tsunami, así que aléjate del agua.
# geography h0
A town has 5,000 people on 10 square miles. What is its population density?|500 people per square mile|50,000 people per square mile|5,010 people per square mile|50 people per square mile|Density = people ÷ area = 5,000 ÷ 10 = 500.
Un pueblo tiene 5,000 personas en 10 millas cuadradas. ¿Cuál es su densidad de población?|500 personas por milla cuadrada|50,000 personas por milla cuadrada|5,010 personas por milla cuadrada|50 personas por milla cuadrada|Densidad = personas ÷ área = 5,000 ÷ 10 = 500.
People leave a region because of a war. What is the war?|A push factor|A pull factor|A birth rate|A census|Push factors make people want to leave.
La gente deja una región por una guerra. ¿Qué es la guerra?|Un factor de expulsión|Un factor de atracción|Una tasa de natalidad|Un censo|Los factores de expulsión hacen que la gente quiera irse.
# geography h1
A country puts a tariff on foreign shoes. What usually happens to their price there?|It goes up|It goes down|It becomes zero|It never changes|Part of the tax is usually passed on to buyers.
Un país pone un arancel a los zapatos extranjeros. ¿Qué suele pasar con su precio allí?|Aumenta|Disminuye|Se vuelve cero|Nunca cambia|Parte del impuesto suele pasar a los compradores.
A teacher, a nurse and a bus driver all work in which sector?|The tertiary sector|The primary sector|The secondary sector|The mining sector|The tertiary sector gives services.
Un maestro, una enfermera y un conductor de autobús trabajan en ¿qué sector?|El sector terciario|El sector primario|El sector secundario|El sector minero|El sector terciario ofrece servicios.
# geography h2
Lesotho is a country completely surrounded by South Africa. What is it?|An enclave|An island|A peninsula|An ocean|An enclave is completely surrounded by another country.
Lesoto es un país totalmente rodeado por Sudáfrica. ¿Qué es?|Un enclave|Una isla|Una península|Un océano|Un enclave está totalmente rodeado por otro país.
Two countries use a river as their border. What kind of border is it?|A natural border|A straight-line border|A secret border|A sea wall|Rivers and mountains are natural borders.
Dos países usan un río como frontera. ¿Qué tipo de frontera es?|Una frontera natural|Una frontera en línea recta|Una frontera secreta|Un muro marino|Los ríos y las montañas son fronteras naturales.
# geography h3
What happens to carbon dioxide when a forest is cut down and burned?|More goes into the air|It all disappears|It turns into gold|Less goes into the air|Trees store carbon, and burning them lets it out.
¿Qué pasa con el dióxido de carbono cuando se tala y se quema un bosque?|Va más al aire|Desaparece todo|Se convierte en oro|Va menos al aire|Los árboles guardan carbono, y al quemarlos se libera.
A fishing town catches fish no faster than new ones grow. What is this an example of?|Sustainability|Desertification|Smog|Deforestation|Sustainable use leaves enough for the future.
Un pueblo pesca los peces no más rápido de lo que crecen otros nuevos. ¿De qué es ejemplo?|Sostenibilidad|Desertificación|Esmog|Deforestación|El uso sostenible deja suficiente para el futuro.
# geography h4
On many world maps, Greenland looks almost as big as Africa. Why?|A flat map stretches land near the poles|Greenland is bigger|Africa is shrinking|The map is upside down|Africa is really about 14 times bigger.
En muchos mapas del mundo, Groenlandia parece casi tan grande como África. ¿Por qué?|Un mapa plano estira la tierra cerca de los polos|Groenlandia es más grande|África se encoge|El mapa está al revés|África es en realidad unas 14 veces más grande.
You want to show which states have the most people by using darker colors. Which map do you make?|A choropleth map|A topographic map|A globe|A road map|A choropleth map uses shades of color to show data.
Quieres mostrar qué estados tienen más gente con colores más oscuros. ¿Qué mapa haces?|Un mapa coropleto|Un mapa topográfico|Un globo terráqueo|Un mapa de carreteras|Un mapa coropleto usa tonos de color para mostrar datos.
# art e0
You have only red, yellow and blue paint. Which two make orange?|Red and yellow|Red and blue|Blue and yellow|Blue and blue|Orange sits between red and yellow on the color wheel.
Solo tienes pintura roja, amarilla y azul. ¿Cuáles dos hacen naranja?|Rojo y amarillo|Rojo y azul|Azul y amarillo|Azul y azul|El naranja está entre el rojo y el amarillo en el círculo cromático.
A mouse squeaks and a lion roars. Which sound has the higher pitch?|The squeak|The roar|Both the same|Neither has a pitch|Pitch is how high or low a sound is.
Un ratón chilla y un león ruge. ¿Qué sonido es más agudo?|El chillido|El rugido|Los dos igual|Ninguno tiene tono|El tono es lo agudo o grave que es un sonido.
# art e1
How does a violin player usually make a sound?|By moving a bow over the strings|By blowing into it|By hitting it with sticks|By shaking it|The bow makes the strings shake.
¿Cómo suele producir el sonido un violinista?|Pasando un arco por las cuerdas|Soplando|Golpeándolo con baquetas|Agitándolo|El arco hace vibrar las cuerdas.
Which instrument belongs to the percussion family?|A tambourine|A flute|A trumpet|A cello|You play percussion by hitting or shaking it.
¿Qué instrumento es de la familia de percusión?|Una pandereta|Una flauta|Una trompeta|Un violonchelo|La percusión se toca golpeando o agitando.
# art e2
You draw a bear with fur that looks soft. Which element of art are you showing?|Texture|Space|Line|Outline|Texture is how something feels, or looks like it would feel.
Dibujas un oso con un pelaje que parece suave. ¿Qué elemento del arte muestras?|Textura|Espacio|Línea|Contorno|La textura es cómo se siente algo, o cómo parece que se sentiría.
You add white paint to red. What do you get?|A tint|A shade|A form|A line|A tint is a color with white added. This one is pink.
Agregas pintura blanca al rojo. ¿Qué obtienes?|Un tinte|Una sombra|Una forma|Una línea|Un tinte es un color con blanco. Este es rosa.
# art e3
You glue magazine pictures and ribbon onto paper. What are you making?|A collage|A sculpture|A mural|Pottery|A collage is made by sticking different things together.
Pegas fotos de revistas y cinta en un papel. ¿Qué estás haciendo?|Un collage|Una escultura|Un mural|Cerámica|Un collage se hace pegando cosas distintas.
You can walk all the way around it and see it from every side. What kind of art is it?|A sculpture|A drawing|A photo|A mural|A sculpture has height, width and depth.
Puedes caminar a su alrededor y verla desde todos los lados. ¿Qué tipo de arte es?|Una escultura|Un dibujo|Una foto|Un mural|Una escultura tiene alto, ancho y profundidad.
# art e4
You tap your foot evenly along with a song. What are you tapping?|The beat|The melody|The harmony|The solo|The beat is the steady pulse of the music.
Marcas el paso con el pie, siempre igual, al oír una canción. ¿Qué estás marcando?|El pulso|La melodía|La armonía|El solo|El pulso es el latido constante de la música.
Everyone in the band stops, and one guitar plays alone. What is this called?|A solo|A choir|A rest for the guitar|A measure|In a solo, one person plays or sings alone.
Toda la banda se detiene y una guitarra toca sola. ¿Cómo se llama?|Un solo|Un coro|Un silencio para la guitarra|Un compás|En un solo, una persona toca o canta sola.
# art m0
In 4/4 time, how many beats is a half note plus a quarter note?|3|2|4|6|A half note is 2 beats and a quarter note is 1: 2 + 1 = 3.
En compás de 4/4, ¿cuántos tiempos son una blanca más una negra?|3|2|4|6|Una blanca dura 2 tiempos y una negra 1: 2 + 1 = 3.
A sharp sign is placed in front of a note. What happens to its pitch?|It goes a half step higher|It goes a half step lower|It gets louder|It gets longer|A sharp raises a note and a flat lowers it.
Hay un sostenido delante de una nota. ¿Qué pasa con su tono?|Sube medio tono|Baja medio tono|Suena más fuerte|Dura más|Un sostenido sube la nota y un bemol la baja.
# art m1
Claude Monet painted the same haystacks many times. What was he studying?|How light changes them|How to count hay|How to farm|How to build walls|He painted them at different times of day and in different seasons.
Claude Monet pintó los mismos pajares muchas veces. ¿Qué estudiaba?|Cómo los cambia la luz|Cómo contar paja|Cómo cultivar|Cómo construir muros|Los pintó a distintas horas del día y en distintas estaciones.
Which artist painted the ceiling of the Sistine Chapel?|Michelangelo|Pablo Picasso|Claude Monet|Frida Kahlo|It took him about four years, from 1508 to 1512.
¿Qué artista pintó el techo de la Capilla Sixtina?|Miguel Ángel|Pablo Picasso|Claude Monet|Frida Kahlo|Tardó unos cuatro años, de 1508 a 1512.
# art m2
You fold a picture of a butterfly in half and the sides match. What does it have?|Symmetry|Contrast|Movement|Variety|Both halves are the same, like in a mirror.
Doblas por la mitad el dibujo de una mariposa y los lados coinciden. ¿Qué tiene?|Simetría|Contraste|Movimiento|Variedad|Las dos mitades son iguales, como en un espejo.
Light gray words on a white page are hard to read. What does the page need more of?|Contrast|Unity|Pattern|White space|Dark words on a light page are easy to see.
Las letras gris claro en una página blanca son difíciles de leer. ¿Qué le falta a la página?|Contraste|Unidad|Patrón|Espacio en blanco|Las letras oscuras en una página clara se ven bien.
# art m3
A lullaby should help a baby sleep. Which markings fit best?|Piano and adagio|Forte and allegro|Forte and staccato|Crescendo and allegro|Piano means soft and adagio means slow.
Una canción de cuna debe ayudar a dormir a un bebé. ¿Qué indicaciones van mejor?|Piano y adagio|Forte y allegro|Forte y staccato|Crescendo y allegro|Piano significa suave y adagio significa lento.
Music for a storm starts quietly and slowly grows louder. What is this called?|A crescendo|A diminuendo|A fermata|Vibrato|Crescendo means getting louder little by little.
La música de una tormenta empieza suave y poco a poco suena más fuerte. ¿Cómo se llama?|Un crescendo|Un diminuendo|Un calderón|Vibrato|Crescendo significa aumentar el volumen poco a poco.
# art m4
You draw a long straight road. Its two sides meet at one dot far away. What is the dot?|The vanishing point|The foreground|A silhouette|A contour|Parallel lines seem to meet at the vanishing point.
Dibujas una carretera larga y recta. Sus dos lados se juntan en un punto lejano. ¿Qué es ese punto?|El punto de fuga|El primer plano|Una silueta|Un contorno|Las líneas paralelas parecen unirse en el punto de fuga.
The light comes from the left side of a ball. Where should the darkest shading go?|On the right side|On the left side|All over it|Nowhere|The side away from the light is the darkest.
La luz viene del lado izquierdo de una pelota. ¿Dónde va el sombreado más oscuro?|En el lado derecho|En el lado izquierdo|Por toda la pelota|En ningún lugar|El lado opuesto a la luz es el más oscuro.
# art h0
A painting shows melting clocks in a strange, dreamlike desert. Which movement is it from?|Surrealism|Realism|Baroque|Minimalism|Surrealists like Salvador Dalí painted scenes from dreams.
Un cuadro muestra relojes que se derriten en un desierto extraño, como un sueño. ¿De qué movimiento es?|Surrealismo|Realismo|Barroco|Minimalismo|Los surrealistas, como Salvador Dalí, pintaban escenas de sueños.
A face is painted from the front and the side at the same time, in sharp shapes. Which movement is it?|Cubism|Impressionism|Renaissance|Realism|Cubists showed many views of a thing at once.
Una cara está pintada de frente y de lado a la vez, con formas angulosas. ¿Qué movimiento es?|Cubismo|Impresionismo|Renacimiento|Realismo|Los cubistas mostraban varias vistas de una cosa a la vez.
# art h1
Which composer kept writing music after losing his hearing?|Ludwig van Beethoven|Antonio Vivaldi|Scott Joplin|Haydn|He was almost completely deaf when he wrote his Ninth Symphony.
¿Qué compositor siguió escribiendo música después de perder el oído?|Ludwig van Beethoven|Antonio Vivaldi|Scott Joplin|Haydn|Estaba casi totalmente sordo cuando escribió su Novena Sinfonía.
Who wrote “The Four Seasons,” with music for spring, summer, fall and winter?|Antonio Vivaldi|Frédéric Chopin|Scott Joplin|Debussy|They are four violin concertos, one for each season.
¿Quién escribió «Las cuatro estaciones», con música para la primavera, el verano, el otoño y el invierno?|Antonio Vivaldi|Frédéric Chopin|Scott Joplin|Debussy|Son cuatro conciertos para violín, uno para cada estación.
# art h2
A song moves from the key of C to the key of D for its last chorus. What is this?|Modulation|A cadence|An octave|An arpeggio|Modulation means changing key.
Una canción pasa de la tonalidad de do a la de re en el último estribillo. ¿Qué es esto?|Modulación|Una cadencia|Una octava|Un arpegio|Modulación significa cambiar de tonalidad.
How many half steps are in one octave?|12|8|7|10|From one C to the next C on a piano there are 12 half steps.
¿Cuántos medios tonos hay en una octava?|12|8|7|10|De un do al siguiente en el piano hay 12 medios tonos.
# art h3
A film shows 24 pictures each second. How many pictures are in 10 seconds?|240|24|34|2,400|24 × 10 = 240 frames.
Una película muestra 24 imágenes por segundo. ¿Cuántas imágenes hay en 10 segundos?|240|24|34|2,400|24 × 10 = 240 fotogramas.
A director wants you to see one tear on an actor’s face. Which shot fits best?|A close-up|A long shot|A dissolve|A montage|A close-up fills the screen with a small detail.
Un director quiere que veas una lágrima en la cara de un actor. ¿Qué toma conviene más?|Un primer plano de la cara|Un plano general|Un fundido|Un montaje|Una toma muy cercana llena la pantalla con un detalle pequeño.
# art h4
Why did Gothic cathedrals use flying buttresses?|To hold up tall walls with big windows|To help birds land|To make the roof fly|To hide the doors|They carry the push of the roof away from the walls.
¿Por qué las catedrales góticas usaban arbotantes?|Para sostener muros altos con ventanas grandes|Para ayudar a los pájaros a posarse|Para que el techo volara|Para esconder las puertas|Llevan el empuje del techo lejos de los muros.
A picture is made from hundreds of tiny colored tiles. What is it?|A mosaic|A fresco|Calligraphy|Origami|Romans used mosaics to decorate floors and walls.
Una imagen está hecha con cientos de piezas pequeñas de colores. ¿Qué es?|Un mosaico|Un fresco|Caligrafía|Origami|Los romanos usaban mosaicos para decorar suelos y paredes.
`.trim().split('\n');

  const spanish = window.NUMORA_THINKING_SPANISH = {}, bad = window.NUMORA_THINKING_BAD = [];
  let at = 0;
  while (at < LINES.length) {
    const [, id, lv] = LINES[at++].split(' '), lesson = DATA[id]?.[lv?.[0]]?.[lv?.[1]];
    if (!lesson) { bad.push(LINES[at - 1]); break; }
    lesson[4] = [...(lesson[4] || [])];
    while (at < LINES.length && !LINES[at].startsWith('# ')) {
      const parts = LINES[at++].split('|');
      if (parts.length !== 6) bad.push(parts[0]);
      lesson[4].push([parts[0], parts.slice(1, 5), parts[1], parts[5]]);
      if (id !== 'english') (spanish[`${id} ${lv}`] ||= []).push(LINES[at++]);
    }
  }
})();
