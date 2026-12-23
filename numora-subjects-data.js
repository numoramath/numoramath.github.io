/* Lessons for every Numora subject except Math.
   Levels: e = Elementary, m = Middle school, h = High school and up.
   Lesson: [title, description, what to read first, [[term, clue] x 8], optional extra questions [[question, choices, answer, why]]]
   Progress is saved by position (e0, e1, ...), so add new lessons at the END of a level. */
window.NUMORA_SUBJECT_DATA = {
  science: {
    icon: '🔬', name: 'Science', color: '#0c7d62', dark: '#0b6b55',
    tagline: 'Explore living things, matter, forces, Earth and space.',
    e: [
      ['States of Matter', 'Solids, liquids, gases and how they change.', 'Everything around you is made of matter. Heating or cooling matter can change it from one state to another, like ice melting into water.', [
        ['Solid', 'keeps its own shape'], ['Liquid', 'flows and takes the shape of its container, but keeps its volume'], ['Gas', 'spreads out to fill all the space it is in'], ['Melting', 'a solid turning into a liquid'], ['Freezing', 'a liquid turning into a solid'], ['Evaporation', 'a liquid turning into a gas'], ['Condensation', 'a gas turning into a liquid'], ['Matter', 'anything that takes up space and has mass']
      ], [['At 0°C (32°F), liquid water turns into…', ['Steam', 'Ice', 'Sand', 'Oil'], 'Ice', '0°C is the freezing point of water.']]],
      ['Plants', 'Plant parts and the job each one does.', 'Plants are living things that make their own food. Each part of a plant has a special job that helps it live and grow.', [
        ['Roots', 'hold the plant in the soil and take in water'], ['Stem', 'holds the plant up and carries water to the leaves'], ['Leaves', 'use sunlight to make food'], ['Flower', 'makes seeds and attracts pollinators'], ['Seed', 'can grow into a new plant'], ['Fruit', 'covers and protects seeds'], ['Pollen', 'a fine powder that helps flowers make seeds'], ['Photosynthesis', 'how plants use light to make their own food']
      ]],
      ['Animal Groups', 'Mammals, birds, reptiles, fish and more.', 'Scientists sort animals into groups by looking at their bodies and how they live.', [
        ['Mammals', 'have hair or fur and feed milk to their babies'], ['Birds', 'have feathers'], ['Reptiles', 'have dry scales and breathe with lungs'], ['Fish', 'breathe with gills their whole lives and have fins'], ['Amphibians', 'usually start life in water and later live on land'], ['Insects', 'have six legs and three body parts'], ['Arachnids', 'have eight legs, like spiders'], ['Vertebrates', 'all the animals that have a backbone']
      ]],
      ['Weather', 'Clouds, rain, wind and storms.', 'Weather is what the air outside is like right now. It can change from hour to hour.', [
        ['Thermometer', 'measures temperature'], ['Rain gauge', 'measures how much rain falls'], ['Wind', 'moving air'], ['Cloud', 'many tiny water drops or ice crystals floating in the sky'], ['Hail', 'balls of ice that fall during some storms'], ['Meteorologist', 'a scientist who studies the weather'], ['Tornado', 'a spinning column of air that touches the ground'], ['Lightning', 'a giant spark of electricity in a storm']
      ]],
      ['The Five Senses', 'How your body finds out about the world.', 'Your senses send messages to your brain. Your brain uses them to understand what is around you.', [
        ['Sight', 'what your eyes give you'], ['Hearing', 'what your ears give you'], ['Smell', 'what your nose gives you'], ['Taste', 'what your tongue gives you'], ['Touch', 'what your skin gives you'], ['Brain', 'the organ that makes sense of messages from the body'], ['Eardrum', 'a thin part inside the ear that shakes when sound hits it'], ['Pupil', 'the dark opening that lets light into the eye']
      ]]
    ],
    m: [
      ['Solar System & Space', 'Planets, orbits, moons and gravity.', 'Our solar system has eight planets that travel around the Sun. Gravity keeps them in their orbits.', [
        ['Mercury', 'the planet closest to the Sun'], ['Venus', 'the hottest planet'], ['Mars', 'called the Red Planet because of its rusty soil'], ['Jupiter', 'the largest planet'], ['Gravity', 'the force that keeps planets in orbit'], ['The Sun', 'the star at the center of our solar system'], ['Saturn', 'the planet with the brightest and widest rings'], ['Asteroid', 'a rocky object that orbits the Sun and is smaller than a planet']
      ]],
      ['Cells & Biology', 'The parts inside plant and animal cells.', 'Cells are the smallest units of life. Tiny parts called organelles each do a job to keep the cell alive.', [
        ['Nucleus', 'holds the DNA and controls the cell'], ['Mitochondria', 'release energy from food'], ['Chloroplast', 'where photosynthesis happens in plant cells'], ['Cell membrane', 'controls what enters and leaves the cell'], ['Cell wall', 'a stiff outer layer that supports plant cells'], ['Ribosome', 'builds proteins'], ['Vacuole', 'stores water and other materials in a cell'], ['Cytoplasm', 'the jelly-like material that fills the cell']
      ]],
      ['Forces & Motion', 'Speed, friction and Newton’s laws.', 'A force is a push or a pull. Forces can start, stop or change the motion of an object.', [
        ['Newton', 'the unit used to measure force'], ['Friction', 'a force that slows surfaces rubbing together'], ['Inertia', 'the tendency of an object to resist a change in its motion'], ['Speed', 'distance divided by time'], ['Acceleration', 'how quickly velocity changes'], ['Mass', 'the amount of matter in an object'], ['Velocity', 'speed in a certain direction'], ['Net force', 'all the forces on an object added together']
      ], [['A car travels 120 miles in 2 hours. What is its average speed?', ['60 mph', '40 mph', '240 mph', '118 mph'], '60 mph', 'Speed = distance ÷ time = 120 ÷ 2 = 60 mph.']]],
      ['Rocks & Earth', 'Rock types, plates and Earth’s layers.', 'Earth is made of layers, and its surface slowly changes. Rocks form in three main ways.', [
        ['Igneous rock', 'forms when melted rock cools'], ['Sedimentary rock', 'forms from layers of pressed sediment'], ['Metamorphic rock', 'forms when heat and pressure change existing rock'], ['Crust', 'Earth’s thin outer layer'], ['Mantle', 'the thick layer between the crust and the core'], ['Tectonic plates', 'huge moving pieces of Earth’s outer shell'], ['Magma', 'melted rock below the surface'], ['Fossil', 'the preserved remains or traces of something that lived long ago']
      ]],
      ['Food Webs & Ecosystems', 'How living things depend on each other.', 'Energy moves through an ecosystem when one living thing eats another. Almost all of that energy starts with the Sun.', [
        ['Producer', 'makes its own food, like a plant'], ['Consumer', 'gets energy by eating other living things'], ['Decomposer', 'breaks down dead things and returns nutrients to the soil'], ['Predator', 'hunts other animals for food'], ['Prey', 'an animal that is hunted for food'], ['Habitat', 'the place where a living thing makes its home'], ['Herbivore', 'an animal that eats only plants'], ['Food chain', 'one path that shows who eats whom']
      ]]
    ],
    h: [
      ['Atoms & Elements', 'Protons, electrons and the periodic table.', 'All matter is made of atoms. The number of protons decides which element an atom is.', [
        ['Proton', 'a particle with a positive charge'], ['Neutron', 'a particle in the nucleus with no charge'], ['Electron', 'a particle with a negative charge'], ['Atomic number', 'the number of protons in an atom'], ['Isotopes', 'atoms of one element with different numbers of neutrons'], ['Ion', 'an atom or group of atoms with an overall charge'], ['Molecule', 'two or more atoms bonded together'], ['Periodic table', 'a chart that arranges all the known elements']
      ]],
      ['Genetics & DNA', 'Genes, traits and inheritance.', 'DNA stores the instructions for living things. Parents pass genes to their children.', [
        ['DNA', 'the molecule that stores genetic instructions'], ['Gene', 'a section of DNA that affects a trait'], ['Allele', 'one version of a gene'], ['Genotype', 'the set of alleles an organism has'], ['Phenotype', 'the traits you can observe'], ['Mutation', 'a change in the DNA sequence'], ['Chromosome', 'a long coiled package of DNA'], ['Dominant', 'an allele that shows even if only one copy is present']
      ]],
      ['Chemical Reactions', 'Bonds, acids, bases and balancing.', 'In a chemical reaction, atoms are rearranged to make new substances. No atoms are created or destroyed.', [
        ['Reactants', 'the substances you start with'], ['Products', 'the substances that are made'], ['Catalyst', 'speeds up a reaction without being used up'], ['Acid', 'has a pH below 7 at room temperature'], ['Base', 'has a pH above 7 at room temperature'], ['Covalent bond', 'atoms sharing electrons'], ['Ionic bond', 'holds together ions with opposite charges'], ['Exothermic', 'a reaction that gives off heat']
      ]],
      ['Energy & Waves', 'Energy types, light, sound and circuits.', 'Energy can change form, but the total amount stays the same. Waves carry energy from place to place.', [
        ['Kinetic energy', 'the energy of motion'], ['Potential energy', 'energy stored because of position or arrangement'], ['Frequency', 'how many waves pass a point each second'], ['Wavelength', 'the distance from one wave crest to the next'], ['Current', 'the flow of electric charge'], ['Resistance', 'opposition to the flow of electric charge'], ['Amplitude', 'the height of a wave from its resting position'], ['Voltage', 'the push that moves charge around a circuit']
      ]],
      ['The Human Body', 'Systems that work together to keep you alive.', 'Your body is made of systems. Each one has a main job, and they all depend on each other.', [
        ['Circulatory system', 'moves blood around the body'], ['Respiratory system', 'brings in oxygen and removes carbon dioxide'], ['Digestive system', 'breaks food down into nutrients'], ['Nervous system', 'carries signals between the brain and the body'], ['Skeletal system', 'supports the body and protects organs'], ['Immune system', 'defends the body against germs'], ['Muscular system', 'moves the body by pulling on bones'], ['Endocrine system', 'uses hormones to send messages']
      ]]
    ]
  },
  english: {
    icon: '📖', name: 'English', color: '#c2417a', dark: '#9c2f60',
    tagline: 'Build your grammar, vocabulary, reading and writing.',
    e: [
      ['Parts of Speech', 'Nouns, verbs, adjectives and more.', 'Every word in a sentence has a job. In “The quick fox jumps,” “fox” is a noun, “quick” is an adjective and “jumps” is a verb.', [
        ['Noun', 'names a person, place, thing or idea'], ['Verb', 'shows an action or a state of being'], ['Adjective', 'describes a noun'], ['Adverb', 'often tells how, when or where something happens'], ['Pronoun', 'takes the place of a noun'], ['Conjunction', 'joins words or groups of words'], ['Preposition', 'often shows place or time, like under or after'], ['Interjection', 'a short burst of feeling, like wow']
      ], [['Which word is the verb in “The quick fox jumps”?', ['quick', 'fox', 'jumps', 'The'], 'jumps', '“Jumps” is the action.']]],
      ['Punctuation & Sentences', 'Periods, commas, question marks and more.', 'Punctuation marks are like traffic signs for readers. They show when to pause, stop or change your voice.', [
        ['Period', 'ends a statement'], ['Question mark', 'ends a question'], ['Exclamation point', 'shows strong feeling'], ['Comma', 'separates items in a list'], ['Apostrophe', 'shows ownership or missing letters'], ['Quotation marks', 'go around the exact words someone says'], ['Colon', 'often comes before a list'], ['Capital letter', 'starts the first word of every sentence']
      ], [['What is the correct contraction of “do not”?', ['don’t', 'do’nt', 'dont’', 'd’ont'], 'don’t', 'The apostrophe takes the place of the missing “o.”']]],
      ['Synonyms & Antonyms', 'Words that match and words that are opposites.', 'Synonyms have nearly the same meaning, like big and large. Antonyms are opposites, like hot and cold.', [
        ['Brave', 'a synonym for courageous'], ['Plentiful', 'a synonym for abundant'], ['Modern', 'an antonym for ancient'], ['Tiny', 'an antonym for huge'], ['Quick', 'a synonym for fast'], ['Quiet', 'an antonym for loud'], ['Joyful', 'a synonym for happy'], ['Strong', 'an antonym for weak']
      ]],
      ['Story Parts', 'Characters, setting, plot and more.', 'Most stories share the same building blocks. Spotting them helps you understand what you read.', [
        ['Characters', 'the people or animals in a story'], ['Setting', 'where and when a story happens'], ['Plot', 'the events of a story in order'], ['Problem', 'the trouble the main character faces'], ['Solution', 'how the trouble is fixed'], ['Narrator', 'the one telling the story'], ['Conflict', 'the struggle between characters or forces'], ['Dialogue', 'the words that characters say to each other']
      ]],
      ['Spelling Helpers', 'Patterns that make words easier to spell.', 'English words follow patterns. When you know the patterns, you can read and spell many new words.', [
        ['Vowels', 'the letters a, e, i, o and u'], ['Consonants', 'all the letters that are not a, e, i, o or u'], ['Syllable', 'a beat in a word'], ['Compound word', 'two small words joined into one, like sunflower'], ['Contraction', 'a short form with an apostrophe, like can’t'], ['Rhyme', 'when words end with the same sound, like cat and hat'], ['Silent letter', 'is written but not heard, like the k in knee'], ['Plural', 'a word form that means more than one']
      ]]
    ],
    m: [
      ['Figurative Language', 'Similes, metaphors and other word pictures.', 'Writers use figurative language to say more than the plain meaning of the words.', [
        ['Simile', '“as brave as a lion”'], ['Metaphor', '“the classroom was a zoo”'], ['Personification', '“the wind whispered”'], ['Hyperbole', '“I’ve told you a million times”'], ['Onomatopoeia', '“buzz” and “crash”'], ['Alliteration', '“Peter Piper picked”'], ['Idiom', '“it’s raining cats and dogs”'], ['Oxymoron', '“jumbo shrimp”']
      ]],
      ['Roots & Prefixes', 'Word parts that unlock meaning.', 'Many English words are built from smaller parts. Knowing the parts helps you work out new words.', [
        ['re-', 'again'], ['pre-', 'before'], ['sub-', 'under'], ['bio', 'life'], ['graph', 'write'], ['tele', 'far away'], ['anti-', 'against'], ['micro', 'very small']
      ]],
      ['Sentence Types', 'Simple, compound, complex and mistakes to avoid.', 'Mixing sentence types makes your writing smoother. An independent clause can stand alone as a sentence.', [
        ['Simple sentence', 'has just one independent clause'], ['Compound sentence', 'joins two independent clauses'], ['Complex sentence', 'has an independent clause and a dependent clause'], ['Fragment', 'is missing something it needs to be a complete sentence'], ['Run-on', 'joins complete sentences without correct punctuation'], ['Dependent clause', 'has a subject and verb but cannot stand alone'], ['Subject', 'tells who or what the sentence is about'], ['Predicate', 'tells what someone or something does or is']
      ]],
      ['Reading Closely', 'Main idea, inference and point of view.', 'Good readers look for the big idea and use clues to work out what the author does not say directly.', [
        ['Main idea', 'what a text is mostly about'], ['Supporting detail', 'a fact or example that backs up the big idea'], ['Inference', 'a conclusion based on clues and what you know'], ['Theme', 'the message or lesson of a story'], ['First person', 'a narrator who uses “I”'], ['Summary', 'a short retelling of the most important points'], ['Third person', 'a narrator who uses “he,” “she” or “they”'], ['Context clues', 'nearby words that help you work out a new word']
      ]],
      ['Easily Confused Words', 'Words that sound alike but mean different things.', 'Some words sound the same or almost the same. Look at the meaning of the sentence to choose the right one.', [
        ['Their', 'belongs to them'], ['There', 'in that place'], ['They’re', 'short for “they are”'], ['Its', 'belongs to it'], ['It’s', 'short for “it is”'], ['Affect', 'usually a verb that means to change something'], ['Your', 'belongs to you'], ['You’re', 'short for “you are”']
      ]]
    ],
    h: [
      ['Rhetoric & Persuasion', 'Ethos, pathos, logos and arguments.', 'Persuasive writers choose different ways to win over an audience. Naming them helps you judge an argument.', [
        ['Ethos', 'persuades with credibility and trust'], ['Pathos', 'persuades with emotion'], ['Logos', 'persuades with logic and evidence'], ['Claim', 'the main point an argument tries to prove'], ['Counterargument', 'a point made by the other side'], ['Rebuttal', 'an answer to the other side’s point'], ['Audience', 'the people a message is meant for'], ['Rhetorical question', 'is asked to make a point, not to get an answer']
      ]],
      ['Literary Devices', 'Irony, symbolism, foreshadowing and more.', 'Authors use literary devices to add deeper meaning, tension and surprise.', [
        ['Foreshadowing', 'hints about what will happen later'], ['Symbolism', 'an object that stands for a bigger idea'], ['Dramatic irony', 'the audience knows something a character does not'], ['Flashback', 'a scene from an earlier time'], ['Allusion', 'a brief reference to a well-known person, place or work'], ['Foil', 'a character who contrasts with another character'], ['Tone', 'the author’s attitude toward the subject'], ['Protagonist', 'the main character of a story']
      ]],
      ['Essay Writing', 'Thesis, evidence, transitions and conclusions.', 'A strong essay makes one clear point and supports it with evidence and explanation.', [
        ['Thesis statement', 'the sentence that gives an essay’s main argument'], ['Topic sentence', 'introduces the main idea of one paragraph'], ['Evidence', 'facts, quotes or examples that support a point'], ['Transition', 'a word or phrase that links ideas'], ['Citation', 'tells readers where information came from'], ['Conclusion', 'wraps up the essay'], ['Hook', 'an opening that grabs the reader’s attention'], ['Revision', 'improving the ideas and order of a draft']
      ]],
      ['Poetry', 'Stanzas, meter, rhyme and forms.', 'Poets use sound, rhythm and line breaks to create meaning.', [
        ['Stanza', 'a group of lines in a poem'], ['Sonnet', 'a 14-line poem'], ['Haiku', 'a short Japanese form often written in 5-7-5 syllables'], ['Free verse', 'poetry without a regular rhyme or rhythm'], ['Couplet', 'two lines in a row that go together and often rhyme'], ['Enjambment', 'a sentence running past the end of a line'], ['Meter', 'the pattern of stressed and unstressed syllables'], ['Refrain', 'a line or group of lines that repeats']
      ]],
      ['Research & Sources', 'Finding facts you can trust.', 'Good research uses sources you can check. Writers give credit and look at who made each source and why.', [
        ['Primary source', 'made by someone who was there, like a diary'], ['Secondary source', 'explains or studies events using other sources'], ['Citation', 'tells readers where information came from'], ['Plagiarism', 'using someone’s words or ideas without giving credit'], ['Paraphrase', 'putting an idea into your own words'], ['Bias', 'leaning toward one side instead of being fair'], ['Peer review', 'other experts check a study before it is published'], ['Bibliography', 'a list of the sources used']
      ]]
    ]
  },
  history: {
    icon: '🌍', name: 'History', color: '#a8611c', dark: '#834a13',
    tagline: 'Travel through time, from the first cities to the modern world.',
    e: [
      ['Learning About the Past', 'Timelines, artifacts and sources.', 'Historians are like detectives. They use clues from the past to work out what happened.', [
        ['Artifact', 'an object made by people long ago'], ['Timeline', 'shows events in the order they happened'], ['Historian', 'a person who studies the past'], ['Primary source', 'something made by a person who was there'], ['Century', '100 years'], ['Decade', '10 years'], ['Ancestor', 'a family member who lived long before you'], ['Museum', 'a place where old objects are kept and shown']
      ]],
      ['Famous Americans', 'People who changed the United States.', 'Many people have helped shape the United States through courage, ideas and hard work.', [
        ['George Washington', 'the first U.S. president'], ['Abraham Lincoln', 'president during the Civil War'], ['Harriet Tubman', 'led enslaved people to freedom on the Underground Railroad'], ['Martin Luther King Jr.', 'gave the “I Have a Dream” speech'], ['Rosa Parks', 'refused to give up her bus seat in Montgomery'], ['Susan B. Anthony', 'worked for women’s right to vote'], ['Benjamin Franklin', 'a founder who also studied electricity'], ['Sacagawea', 'helped the Lewis and Clark expedition']
      ]],
      ['Symbols & Holidays', 'The flag, landmarks and special days.', 'Symbols and holidays help people remember important ideas and events.', [
        ['Independence Day', 'is celebrated on July 4'], ['Statue of Liberty', 'was a gift from France'], ['Bald eagle', 'the national bird of the United States'], ['Memorial Day', 'honors those who died serving in the military'], ['Veterans Day', 'honors everyone who served in the military'], ['Juneteenth', 'celebrates the end of slavery in the United States'], ['Thanksgiving', 'is celebrated on the fourth Thursday of November'], ['Liberty Bell', 'a famous cracked bell in Philadelphia']
      ], [['What do the 50 stars on the U.S. flag stand for?', ['The 50 states', 'The 50 presidents', 'The 50 largest cities', 'The first 50 years'], 'The 50 states', 'There is one star for each state.']]],
      ['Inventions', 'Ideas that changed daily life.', 'Inventions solve problems. One new idea can change how people live all over the world.', [
        ['Printing press', 'made it much faster to copy books'], ['Telephone', 'let people talk over long distances'], ['Airplane', 'first flown with power by the Wright brothers in 1903'], ['Wheel', 'made it easier to roll heavy loads'], ['Compass', 'helped sailors find direction'], ['Steam engine', 'powered early trains and factories'], ['Light bulb', 'made it easy to light rooms with electricity'], ['Vaccine', 'helps the body learn to fight a disease']
      ]],
      ['Long Ago and Today', 'How daily life has changed.', 'People long ago did many of the same things we do, but with different tools.', [
        ['Candle', 'gave light before electric lamps'], ['Horse and buggy', 'carried people before cars'], ['Washboard', 'was used to scrub clothes by hand'], ['Quill pen', 'a feather used for writing with ink'], ['Telegraph', 'sent messages over wires using dots and dashes'], ['One-room schoolhouse', 'where children of many ages learned together'], ['Icebox', 'kept food cold before electric refrigerators'], ['Butter churn', 'turned cream into butter by hand']
      ]]
    ],
    m: [
      ['Ancient Civilizations', 'Egypt, Mesopotamia, Greece, Rome and China.', 'The first great civilizations often grew near rivers, where the soil was good for farming.', [
        ['Mesopotamia', 'grew between the Tigris and Euphrates rivers'], ['Egypt', 'grew along the Nile River'], ['Athens', 'known as the birthplace of democracy'], ['Sparta', 'a Greek city-state famous for its army'], ['Rome', 'built a huge empire around the Mediterranean Sea'], ['China', 'built the Great Wall'], ['Pharaoh', 'a ruler of ancient Egypt'], ['Cuneiform', 'wedge-shaped writing pressed into clay']
      ]],
      ['The Middle Ages', 'Knights, castles, trade and plague.', 'The Middle Ages in Europe lasted roughly from the years 500 to 1500.', [
        ['Feudalism', 'a system of land exchanged for loyalty and service'], ['Knight', 'a trained warrior on horseback'], ['Serf', 'a farm worker tied to a lord’s land'], ['Magna Carta', 'a 1215 document that limited the English king’s power'], ['Black Death', 'a plague that killed millions in the 1300s'], ['Silk Road', 'trade routes linking Asia with Europe'], ['Castle', 'a strong home built to protect a lord'], ['Crusades', 'religious wars fought partly over control of Jerusalem']
      ]],
      ['U.S. History & Constitution', 'Independence, rights and branches of government.', 'The United States declared independence in 1776. The Constitution later set up its government.', [
        ['Declaration of Independence', 'announced the break from Britain in 1776'], ['Constitution', 'the highest law of the United States'], ['Bill of Rights', 'the first ten amendments'], ['Legislative branch', 'makes the laws'], ['Executive branch', 'carries out the laws'], ['Judicial branch', 'interprets the laws'], ['Amendment', 'a change to the Constitution'], ['Checks and balances', 'let each branch limit the power of the others']
      ]],
      ['The Civil War Era', 'Slavery, the war and Reconstruction.', 'The Civil War was fought from 1861 to 1865. Slavery was its central cause.', [
        ['Union', 'the Northern side'], ['Confederacy', 'the Southern states that left the country'], ['Emancipation Proclamation', 'declared enslaved people in rebelling areas free in 1863'], ['13th Amendment', 'ended slavery in the United States, except as punishment for a crime'], ['Gettysburg', 'a major 1863 battle in Pennsylvania'], ['Reconstruction', 'the period of rebuilding after the war'], ['Abolitionist', 'a person who worked to end slavery'], ['Fort Sumter', 'where the first shots of the war were fired']
      ]],
      ['Explorers & Trade', 'Journeys that connected the world.', 'People traveled long distances to trade and to find new routes. These journeys spread goods and ideas, and also brought disease and conquest.', [
        ['Silk Road', 'trade routes linking China with lands to the west'], ['Marco Polo', 'a traveler from Venice who wrote about China'], ['Zheng He', 'a Chinese admiral who led huge fleets in the 1400s'], ['Ferdinand Magellan', 'led the voyage that first went around the world, but died on the way'], ['Vasco da Gama', 'sailed from Portugal around Africa to India'], ['Columbian Exchange', 'the movement of plants, animals, people and diseases between the Americas and the rest of the world'], ['Christopher Columbus', 'sailed west from Spain in 1492'], ['Caravan', 'a group of traders traveling together']
      ]]
    ],
    h: [
      ['Revolutions', 'American, French, Haitian and Industrial.', 'From the late 1700s, revolutions changed who held power and how people worked.', [
        ['French Revolution', 'began in 1789 and overthrew King Louis XVI'], ['Haitian Revolution', 'ended with an independent nation led by formerly enslaved people'], ['American Revolution', 'won thirteen colonies their independence from Britain'], ['Industrial Revolution', 'moved much work from homes to factories'], ['Enlightenment', 'a movement that stressed reason and individual rights'], ['Simón Bolívar', 'led independence movements in South America'], ['Bastille', 'a Paris prison stormed in 1789'], ['Spinning jenny', 'a machine that spun many threads at once']
      ]],
      ['World War I', 'Causes, trenches and the peace treaty.', 'World War I lasted from 1914 to 1918 and pulled in countries from around the world.', [
        ['Franz Ferdinand', 'the archduke whose assassination sparked the war'], ['Alliances', 'agreements that pulled many countries into the war'], ['Trench warfare', 'soldiers fighting from long ditches'], ['Central Powers', 'the side that included Germany and Austria-Hungary'], ['Treaty of Versailles', 'the 1919 agreement that punished Germany'], ['League of Nations', 'an organization created to keep peace after the war'], ['Armistice', 'the agreement that stopped the fighting in November 1918'], ['Zimmermann Telegram', 'a secret German message to Mexico']
      ]],
      ['World War II', 'Dictators, the Holocaust and the Allied victory.', 'World War II lasted from 1939 to 1945. It was the deadliest war in history.', [
        ['Holocaust', 'the Nazi murder of six million Jews, along with millions of other victims'], ['Pearl Harbor', 'the attack that brought the United States into the war'], ['D-Day', 'the Allied landing in Normandy on June 6, 1944'], ['Axis', 'the side that included Germany, Italy and Japan'], ['Allies', 'the side that included Britain, the Soviet Union and the United States'], ['United Nations', 'formed in 1945 to help keep world peace'], ['Blitz', 'the German bombing of British cities'], ['Manhattan Project', 'the secret program that built the first atomic bombs']
      ]],
      ['The Cold War & After', 'Superpowers, civil rights and a changing world.', 'After 1945 the United States and the Soviet Union competed for influence without fighting each other directly in a full war.', [
        ['Berlin Wall', 'divided a German city from 1961 to 1989'], ['Cuban Missile Crisis', 'a 13-day nuclear standoff in 1962'], ['NATO', 'a military alliance formed in 1949'], ['Space Race', 'the contest that led to the 1969 Moon landing'], ['Apartheid', 'South Africa’s system of racial segregation'], ['Civil Rights Act of 1964', 'banned many forms of discrimination in the United States'], ['Iron Curtain', 'the division between Eastern and Western Europe'], ['Containment', 'the U.S. policy of stopping the spread of communism']
      ]],
      ['Civil Rights Movements', 'People who worked for equal rights.', 'In many countries, people have used marches, court cases and protests to win equal treatment under the law.', [
        ['Rosa Parks', 'refused to give up her bus seat in Montgomery in 1955'], ['Brown v. Board of Education', 'the 1954 ruling that ended legal school segregation'], ['Martin Luther King Jr.', 'gave the “I Have a Dream” speech in 1963'], ['Nelson Mandela', 'fought apartheid and became president of South Africa'], ['Suffrage', 'the right to vote'], ['Civil disobedience', 'peacefully refusing to follow a law seen as unfair'], ['Boycott', 'refusing to buy or use something as a protest'], ['Mahatma Gandhi', 'led peaceful protests against British rule in India']
      ]]
    ]
  },
  coding: {
    icon: '💻', name: 'Coding', color: '#2563c9', dark: '#1b4a99',
    tagline: 'Learn to think like a programmer and build for the web.',
    e: [
      ['Coding Basics', 'Algorithms, bugs, loops and more.', 'Computers follow instructions exactly. Coding means writing those instructions clearly and in the right order.', [
        ['Algorithm', 'a list of steps to solve a problem'], ['Bug', 'a mistake in a program'], ['Loop', 'repeats instructions'], ['Sequence', 'the order in which steps happen'], ['Event', 'something that makes code run, like a click'], ['Debugging', 'finding and fixing mistakes'], ['Input', 'information that goes into a program'], ['Output', 'what a program gives back']
      ]],
      ['Computer Parts', 'Hardware, software, input and output.', 'A computer is made of parts that work together. You can touch hardware, but you cannot touch software.', [
        ['Keyboard', 'used to type letters into a computer'], ['Monitor', 'shows pictures and text on a screen'], ['Processor', 'carries out a computer’s instructions'], ['Storage', 'keeps files even when the power is off'], ['Software', 'the programs that run on a computer'], ['Speaker', 'plays sound'], ['Mouse', 'moves the pointer on the screen'], ['Microphone', 'picks up sound for the computer']
      ]],
      ['Staying Safe Online', 'Passwords, privacy and kindness.', 'The internet is useful and fun, but it is important to protect yourself and be kind to others.', [
        ['Strong password', 'long, hard to guess and never shared with friends'], ['Personal information', 'your address, phone number or school'], ['Phishing', 'a fake message that tries to trick you into giving away secrets'], ['Cyberbullying', 'being mean to someone online'], ['Trusted adult', 'someone to tell if something online feels wrong'], ['Update', 'a new version that can fix security problems'], ['Username', 'the name you use to log in'], ['Digital footprint', 'the trail of information you leave online']
      ]],
      ['Making Choices in Code', 'If, else, true and false.', 'Programs can make choices. They check whether something is true, then decide what to do next.', [
        ['If', 'runs code only when a condition is true'], ['Else', 'runs code when the condition is not true'], ['Condition', 'a question the computer checks'], ['Boolean', 'a value that is either true or false'], ['And', 'needs both parts to be true'], ['Or', 'needs at least one part to be true'], ['Not', 'flips true to false and false to true'], ['Equal to', 'checks whether two values are the same']
      ]],
      ['Finding and Fixing Bugs', 'What to do when code does not work.', 'Every coder makes mistakes. Good coders look carefully, change one thing at a time, and test again.', [
        ['Bug', 'a mistake in a program'], ['Debugging', 'finding and fixing mistakes in code'], ['Test', 'running code to see if it does what you want'], ['Error message', 'words from the computer that tell you what went wrong'], ['Comment', 'a note in code that the computer skips'], ['Event', 'something that starts code, like a click'], ['Syntax error', 'happens when code breaks the grammar rules of its language'], ['Print statement', 'shows a value so you can see what the code is doing']
      ]]
    ],
    m: [
      ['JavaScript Basics', 'Variables, functions and arrays.', 'JavaScript makes web pages interactive. Try reading this: let score = 10; score = score + 5; Now score is 15.', [
        ['const', 'declares a variable that cannot be reassigned'], ['let', 'declares a variable that can be reassigned'], ['Function', 'a reusable block of code'], ['Array', 'an ordered list of values'], ['String', 'a piece of text'], ['Comment', 'a note for people that the computer ignores'], ['Parameter', 'a name for a value that a function receives'], ['return', 'sends a value back from a function']
      ], [['What does [10, 20, 30].length give you?', ['3', '2', '30', '60'], '3', 'There are 3 items in the array.'], ['In JavaScript, what is the first index of an array?', ['0', '1', '-1', '10'], '0', 'JavaScript counts array positions from 0.']]],
      ['HTML & CSS Web Design', 'Tags, selectors and layout.', 'HTML gives a page its structure. CSS controls how it looks.', [
        ['<a>', 'makes a link'], ['<img>', 'shows a picture'], ['<h1>', 'the main heading'], ['<p>', 'a paragraph'], ['<ul>', 'a bulleted list'], ['<button>', 'something to click that performs an action'], ['<li>', 'one item in a list'], ['<input>', 'a box where someone can type']
      ], [['Which CSS property changes the color of text?', ['color', 'font-color', 'text-style', 'paint'], 'color', 'The color property sets the text color.'], ['Which CSS makes items line up easily in a row or column?', ['display: flex', 'display: none', 'float: up', 'align: row'], 'display: flex', 'Flexbox arranges items in a row or column.']]],
      ['Python Basics', 'print, input, lists and loops.', 'Python is popular because it is easy to read. It uses indentation to group lines of code.', [
        ['print()', 'shows output on the screen'], ['input()', 'asks the user to type something'], ['len()', 'tells how many items are in something'], ['def', 'starts a function'], ['int()', 'turns text like "5" into a whole number'], ['#', 'starts a comment'], ['range()', 'makes a series of numbers, often for a loop'], ['append()', 'adds an item to the end of a list']
      ], [['In Python, what is 7 % 3?', ['1', '2', '2.33', '21'], '1', '% gives the remainder. 7 ÷ 3 is 2 with 1 left over.']]],
      ['How the Internet Works', 'Browsers, servers and addresses.', 'When you open a website, your browser asks another computer for the page and then shows it to you.', [
        ['Browser', 'the app you use to view websites'], ['Server', 'a computer that sends websites to others'], ['URL', 'the address of a web page'], ['HTTPS', 'a secure way to send web pages'], ['Packet', 'a small piece of data sent over a network'], ['DNS', 'turns website names into IP addresses'], ['Router', 'sends data toward the right network'], ['Cookie', 'a small piece of data a website saves in your browser']
      ]],
      ['How Computers Store Data', 'Bits, bytes and binary.', 'Computers store everything as ones and zeros. Letters, pictures and sounds are all turned into numbers.', [
        ['Bit', 'a single 0 or 1'], ['Byte', 'a group of 8 ones and zeros'], ['Binary', 'a number system that uses only 0 and 1'], ['Kilobyte', 'about one thousand bytes'], ['Compression', 'making a file smaller'], ['ASCII', 'a code that gives a number to each English letter'], ['Megabyte', 'about one million bytes'], ['Resolution', 'how many pixels make up an image']
      ]]
    ],
    h: [
      ['Data Structures', 'Stacks, queues, maps and trees.', 'Choosing the right way to organize data can make a program simpler and faster.', [
        ['Stack', 'last in, first out'], ['Queue', 'first in, first out'], ['Hash map', 'looks up values by key'], ['Linked list', 'items that each point to the next one'], ['Tree', 'a hierarchy of parent and child nodes'], ['Set', 'a collection with no duplicates'], ['Graph', 'nodes connected by edges in any pattern'], ['Heap', 'a tree often used to find the smallest or largest item fast']
      ]],
      ['Algorithms & Big O', 'Searching, sorting and speed.', 'Big O notation describes how the work grows as the input gets larger.', [
        ['O(1)', 'takes about the same time for any input size'], ['O(n)', 'grows in step with the input size'], ['O(n²)', 'typical of comparing every pair of items'], ['O(log n)', 'the speed of binary search'], ['Recursion', 'a function calling itself'], ['Base case', 'the condition that stops a function from calling itself forever'], ['Merge sort', 'splits a list in half, sorts the halves and joins them'], ['Linear search', 'checks each item one at a time']
      ]],
      ['Objects & Classes', 'Object-oriented programming.', 'Object-oriented code groups data together with the actions that use it.', [
        ['Class', 'a blueprint for creating objects'], ['Object', 'one instance made from a blueprint'], ['Method', 'a function that belongs to an object'], ['Inheritance', 'one class reusing features of another'], ['Encapsulation', 'keeping internal details hidden'], ['Constructor', 'sets up a new object when it is created'], ['Polymorphism', 'different classes responding to the same method in their own way'], ['Property', 'a value stored in an object']
      ]],
      ['Databases & Git', 'SQL queries and version control.', 'Databases store information in an organized way. Git keeps track of changes to your code.', [
        ['SELECT', 'reads rows from a table'], ['INSERT', 'adds a new row'], ['Primary key', 'uniquely identifies each row'], ['Commit', 'a saved snapshot of your code'], ['Branch', 'a separate line of work in a project'], ['Merge', 'combines two lines of work'], ['WHERE', 'filters which rows you get'], ['Foreign key', 'points to a row in another table']
      ]],
      ['Cybersecurity', 'Keeping computers and data safe.', 'Security means protecting data from people who should not see or change it. Good habits stop many attacks.', [
        ['Encryption', 'scrambling data so only someone with the key can read it'], ['Firewall', 'blocks network traffic that breaks the rules'], ['Two-factor authentication', 'asks for a second proof after your password'], ['Phishing', 'a fake message that tries to trick you into giving information'], ['Malware', 'software made to cause harm'], ['Hashing', 'turning data into a fixed-length value that is hard to reverse'], ['Backup', 'an extra copy of data kept in case something goes wrong'], ['Ransomware', 'locks files and demands money']
      ]]
    ]
  },
  geography: {
    icon: '🗺', name: 'Geography', color: '#0b7f9e', dark: '#08617a',
    tagline: 'Discover continents, countries, landforms and how people live.',
    e: [
      ['Continents & Oceans', 'The biggest pieces of land and water.', 'Earth is often divided into 7 continents and 5 oceans. Most of its surface is covered by water.', [
        ['Asia', 'the largest continent'], ['Africa', 'the continent with the most countries'], ['Antarctica', 'the coldest continent'], ['Pacific Ocean', 'the largest ocean'], ['Arctic Ocean', 'the smallest ocean'], ['Australia', 'the smallest continent'], ['Europe', 'the continent where France, Spain and Italy are found'], ['South America', 'the continent that holds most of the Amazon rainforest']
      ]],
      ['Map Skills', 'Keys, scales, compasses and globes.', 'Maps are drawings of places seen from above. Special tools on a map help you read it.', [
        ['Map key', 'explains what the symbols mean'], ['Compass rose', 'shows north, south, east and west'], ['Scale', 'compares distance on the map with real distance'], ['Globe', 'a model of Earth shaped like a ball'], ['Equator', 'the imaginary line around the middle of Earth'], ['Atlas', 'a book of maps'], ['North Pole', 'the point at the very top of a globe'], ['Symbol', 'a small picture that stands for something real']
      ]],
      ['Landforms', 'Mountains, islands, valleys and more.', 'Landforms are natural shapes on Earth’s surface. Water, wind and moving land create them.', [
        ['Mountain', 'very high land that rises above everything around it'], ['Island', 'land with water all around it'], ['Valley', 'low land between hills or mountains'], ['Peninsula', 'land with water on most sides, joined to a larger piece of land'], ['Desert', 'a very dry place'], ['Volcano', 'an opening where melted rock can come out'], ['Plain', 'a large area of flat land'], ['Plateau', 'high land with a flat top']
      ]],
      ['Communities', 'Cities, suburbs, farms and neighbors.', 'People live in many kinds of places. Each kind of community has its own way of life.', [
        ['Urban', 'a busy city area'], ['Suburban', 'neighborhoods near a city'], ['Rural', 'countryside with lots of open space'], ['Goods', 'things people make or grow to sell'], ['Services', 'jobs people do to help others'], ['Transportation', 'ways to move people and things'], ['Citizen', 'a member of a community or country'], ['Mayor', 'the leader of a city']
      ]],
      ['Places Around the World', 'Famous places and where they are.', 'People visit famous places to learn about nature and history. Each place belongs to a country with its own story.', [
        ['Eiffel Tower', 'a tall iron tower in Paris, France'], ['Great Wall', 'a very long stone and brick barrier in China'], ['Statue of Liberty', 'stands in New York Harbor holding a torch'], ['Pyramids of Giza', 'huge stone tombs in Egypt'], ['Taj Mahal', 'a white marble tomb in India'], ['Big Ben', 'the nickname of a famous clock bell in London'], ['Colosseum', 'an ancient arena in Rome, Italy'], ['Machu Picchu', 'an Inca city high in the mountains of Peru']
      ]]
    ],
    m: [
      ['World Capitals', 'Match countries with their capitals.', 'A capital is the city where a country’s government is usually based. It is not always the biggest city.', [
        ['Canberra', 'the capital of Australia'], ['Ottawa', 'the capital of Canada'], ['Tokyo', 'the capital of Japan'], ['Cairo', 'the capital of Egypt'], ['Brasília', 'the capital of Brazil'], ['New Delhi', 'the capital of India'], ['Paris', 'the capital of France'], ['Nairobi', 'the capital of Kenya']
      ]],
      ['Rivers & Mountains', 'The world’s great natural features.', 'Rivers bring water and trade. Mountains shape climate and form natural borders.', [
        ['Amazon River', 'flows through the largest rainforest'], ['Nile River', 'flows north through Egypt'], ['Mississippi River', 'flows south to the Gulf coast of the United States'], ['Himalayas', 'include Mount Everest'], ['Andes', 'run along western South America'], ['Alps', 'a mountain range in central Europe'], ['Rocky Mountains', 'stretch through western Canada and the western United States'], ['Danube River', 'flows through ten countries in Europe']
      ]],
      ['Climate & Biomes', 'Rainforests, tundra, grasslands and more.', 'Weather changes daily, but climate is the usual pattern over many years. Climate shapes which plants and animals live in a place.', [
        ['Tropical rainforest', 'hot and very wet all year'], ['Tundra', 'very cold, treeless land with frozen soil below'], ['Savanna', 'warm grassland with scattered trees'], ['Taiga', 'cold forest with many evergreen trees'], ['Hot desert', 'gets very little rain and has scorching days'], ['Deciduous forest', 'has trees that lose their leaves each fall'], ['Wetland', 'land that is covered or soaked by water for much of the year'], ['Coral reef', 'a warm, shallow ocean home for many sea animals']
      ]],
      ['Latitude & Longitude', 'Finding any place on Earth.', 'Two sets of imaginary lines make a grid that can describe any location on Earth.', [
        ['Latitude', 'measures distance north or south'], ['Longitude', 'measures distance east or west'], ['Prime Meridian', 'the 0° line that passes through Greenwich, England'], ['Tropic of Cancer', 'the line about 23.5° north'], ['Tropic of Capricorn', 'the line about 23.5° south'], ['Hemisphere', 'half of Earth'], ['Coordinates', 'two numbers that give an exact location'], ['Time zone', 'a region that uses the same clock time']
      ]],
      ['Earth’s Changing Surface', 'Slow and sudden changes to the land.', 'Water, wind, ice and movement deep inside Earth are always changing the land. Some changes take minutes, and some take millions of years.', [
        ['Erosion', 'moving bits of rock and soil from one place to another'], ['Weathering', 'breaking rock into smaller pieces'], ['Earthquake', 'shaking caused by sudden movement underground'], ['Glacier', 'a huge, slow-moving body of ice'], ['Canyon', 'a deep valley with steep sides, often cut by a river'], ['Tsunami', 'giant sea waves often caused by movement of the sea floor'], ['Delta', 'land built up where a river drops soil at its mouth'], ['Landslide', 'rock and soil suddenly sliding downhill']
      ]]
    ],
    h: [
      ['Population & Migration', 'Why people move and how populations change.', 'Population changes through births, deaths and migration.', [
        ['Push factor', 'a reason to leave a place'], ['Pull factor', 'a reason to move to a place'], ['Population density', 'the number of people per unit of area'], ['Urbanization', 'the growing share of people living in cities'], ['Refugee', 'a person forced to flee their country by danger'], ['Birth rate', 'the number of births per 1,000 people each year'], ['Death rate', 'the number of deaths per 1,000 people each year'], ['Life expectancy', 'the average number of years a person is expected to live']
      ]],
      ['Economic Geography', 'Trade, resources and development.', 'Where resources, workers and markets are found helps explain how countries earn money.', [
        ['GDP', 'the total value of goods and services a country produces'], ['Import', 'a good brought in from another country'], ['Export', 'a good sold to another country'], ['Tariff', 'a tax on goods from other countries'], ['Primary sector', 'farming, fishing and mining'], ['Tertiary sector', 'services such as teaching and banking'], ['Secondary sector', 'making goods in factories and building things'], ['Outsourcing', 'paying an outside company to do some of the work']
      ]],
      ['Political Geography', 'Borders, states and world organizations.', 'Political geography looks at how people divide and govern land.', [
        ['Sovereignty', 'a state’s power to govern itself'], ['Nation', 'a group of people with a shared identity'], ['Enclave', 'a territory completely surrounded by another state'], ['Landlocked', 'having no coast on the sea'], ['Federal system', 'power shared between national and regional governments'], ['European Union', 'a group of European countries that cooperate closely'], ['Capital city', 'where a country’s government is usually based'], ['Treaty', 'a formal agreement between countries']
      ]],
      ['People & the Environment', 'Climate change, resources and sustainability.', 'People depend on the environment, change it and adapt to it.', [
        ['Greenhouse gas', 'traps heat in the atmosphere'], ['Deforestation', 'clearing large areas of trees'], ['Renewable energy', 'power from sources like sunlight and wind'], ['Fossil fuels', 'coal, oil and natural gas'], ['Desertification', 'fertile land becoming dry and unproductive'], ['Sustainability', 'meeting today’s needs without harming future generations'], ['Biodiversity', 'the variety of living things in an area'], ['Conservation', 'protecting natural resources and using them wisely']
      ]],
      ['Maps & Data', 'The tools geographers use.', 'Geographers use data from satellites and surveys to answer questions about places. Every flat map changes the shape or size of something.', [
        ['GIS', 'computer software that layers and studies map data'], ['GPS', 'uses satellites to find your exact location'], ['Map projection', 'a way to show the round Earth on a flat surface'], ['Topographic map', 'uses contour lines to show height'], ['Choropleth map', 'uses shading to show data for each area'], ['Remote sensing', 'gathering data about Earth from planes or satellites'], ['Census', 'an official count of a population'], ['Contour line', 'joins points that have the same height']
      ]]
    ]
  },
  art: {
    icon: '🎨', name: 'Art & Music', color: '#7c3fc4', dark: '#5f2d9b',
    tagline: 'Explore color, rhythm, instruments, artists and composers.',
    e: [
      ['Color Theory & Music', 'Mixing colors, beats and high and low sounds.', 'Artists mix colors and musicians mix sounds. With paint, red, yellow and blue are the primary colors you learn first.', [
        ['Green', 'blue and yellow paint mixed'], ['Orange', 'red and yellow paint mixed'], ['Purple', 'red and blue paint mixed'], ['Beat', 'the steady pulse of music'], ['Pitch', 'how high or low a sound is'], ['Tempo', 'how fast or slow music is'], ['Pink', 'red and white paint mixed'], ['Volume', 'how loud or soft a sound is']
      ]],
      ['Instrument Families', 'Strings, woodwinds, brass and percussion.', 'Instruments are grouped into families by how they make sound.', [
        ['Violin', 'a string instrument played with a bow'], ['Flute', 'a woodwind instrument held sideways'], ['Trumpet', 'a small brass instrument with valves'], ['Drum', 'a percussion instrument you hit'], ['Trombone', 'a brass instrument with a slide'], ['Clarinet', 'a woodwind instrument with a single reed'], ['Tuba', 'the largest and lowest common brass instrument'], ['Xylophone', 'a percussion instrument with wooden bars']
      ]],
      ['Elements of Art', 'Line, shape, texture and more.', 'Every artwork is built from simple elements. Look for them the next time you see a picture.', [
        ['Line', 'a mark that goes from one point to another'], ['Shape', 'a flat, closed area'], ['Form', 'has height, width and depth'], ['Texture', 'how something feels or looks like it would feel'], ['Value', 'how light or dark a color is'], ['Space', 'the area around, between and inside things'], ['Color', 'what we call red, blue or green'], ['Outline', 'a line around the edge of a shape']
      ]],
      ['Kinds of Art', 'Portraits, landscapes, sculpture and more.', 'Artists can make art about anything, using many different materials.', [
        ['Portrait', 'a picture of a person'], ['Landscape', 'a picture of outdoor scenery'], ['Still life', 'a picture of objects that do not move'], ['Sculpture', 'art you can walk around'], ['Collage', 'art made by gluing pieces together'], ['Mural', 'a large picture on a wall'], ['Mosaic', 'a picture made from many small tiles'], ['Self-portrait', 'a picture an artist makes of themselves']
      ]],
      ['Rhythm & Beat', 'Keep time and feel the music.', 'Music has a steady pulse, like a heartbeat. You can clap it, tap it or dance to it.', [
        ['Beat', 'the steady pulse you can clap to'], ['Rhythm', 'a pattern of long and short sounds'], ['Tempo', 'how fast or slow music goes'], ['Melody', 'the tune you can sing or hum'], ['Rest', 'a moment of silence in music'], ['Choir', 'a group of people who sing together'], ['Conductor', 'leads an orchestra or band'], ['Harmony', 'different notes sounding good together']
      ]]
    ],
    m: [
      ['Reading Music', 'Notes, clefs, rests and time signatures.', 'Written music tells players which notes to play and how long to hold them. These counts are for 4/4 time.', [
        ['Whole note', 'lasts four beats in 4/4 time'], ['Half note', 'lasts two beats in 4/4 time'], ['Quarter note', 'lasts one beat in 4/4 time'], ['Rest', 'a silence in music'], ['Treble clef', 'the symbol often used for higher notes'], ['Staff', 'the five lines music is written on'], ['Bass clef', 'the symbol often used for lower notes'], ['Sharp', 'raises a note by a half step']
      ]],
      ['Famous Artists', 'Painters and their best-known works.', 'Some artworks are known all over the world. Here are the artists who made them.', [
        ['Leonardo da Vinci', 'painted the Mona Lisa'], ['Vincent van Gogh', 'painted The Starry Night'], ['Frida Kahlo', 'a Mexican painter known for self-portraits'], ['Claude Monet', 'painted many pictures of water lilies'], ['Michelangelo', 'painted the Sistine Chapel ceiling'], ['Katsushika Hokusai', 'made The Great Wave off Kanagawa'], ['Pablo Picasso', 'painted Guernica'], ['Georgia O’Keeffe', 'an American painter known for large flowers']
      ]],
      ['Design Principles', 'Balance, contrast, emphasis and more.', 'Design principles are ways to arrange the parts of an artwork so it works as a whole.', [
        ['Balance', 'visual weight spread through an artwork'], ['Contrast', 'a strong difference, such as light next to dark'], ['Emphasis', 'makes one part stand out'], ['Pattern', 'a repeated design'], ['Proportion', 'how the sizes of parts compare'], ['Unity', 'all parts feeling like they belong together'], ['Movement', 'leads the viewer’s eye through an artwork'], ['Variety', 'using different elements to keep things interesting']
      ]],
      ['Musical Expression', 'Loud, soft, smooth and short.', 'Composers use many Italian words to tell musicians how to play.', [
        ['Forte', 'loud'], ['Piano', 'soft'], ['Crescendo', 'gradually getting louder'], ['Allegro', 'fast and lively'], ['Legato', 'smooth and connected'], ['Staccato', 'short and separated'], ['Adagio', 'slow'], ['Diminuendo', 'gradually getting quieter']
      ]],
      ['Drawing & Perspective', 'Make flat drawings look deep.', 'Artists use simple tricks to make a flat page look like a real space. Things that are far away look smaller.', [
        ['Horizon line', 'where the sky seems to meet the ground'], ['Vanishing point', 'the spot where lines seem to come together far away'], ['Foreground', 'the part of a picture that looks closest to you'], ['Background', 'the part of a picture that looks farthest away'], ['Overlapping', 'putting one shape in front of another'], ['Shading', 'adding darks and lights to make something look solid'], ['Sketch', 'a quick, light drawing'], ['Middle ground', 'the area between the closest and farthest parts of a picture']
      ]]
    ],
    h: [
      ['Art Movements', 'From the Renaissance to Pop Art.', 'An art movement is a style shared by artists, often at a particular time.', [
        ['Renaissance', 'a rebirth of classical ideas that began in Italy'], ['Impressionism', 'captured light and moments with visible brushstrokes'], ['Cubism', 'showed objects from several viewpoints at once'], ['Surrealism', 'explored dreams and the unconscious'], ['Pop Art', 'used images from ads and popular culture'], ['Baroque', 'a dramatic 1600s style with strong light and shadow'], ['Expressionism', 'bent shapes and colors to show strong feelings'], ['Minimalism', 'used very simple shapes and few colors']
      ]],
      ['Great Composers', 'Bach, Mozart, Beethoven and more.', 'These composers changed music in ways we still hear today.', [
        ['Johann Sebastian Bach', 'a Baroque composer of the Brandenburg Concertos'], ['Wolfgang Amadeus Mozart', 'a child prodigy who wrote The Magic Flute'], ['Ludwig van Beethoven', 'kept composing as he lost his hearing'], ['Frédéric Chopin', 'a Polish composer famous for piano music'], ['Pyotr Tchaikovsky', 'wrote The Nutcracker'], ['Scott Joplin', 'known as the King of Ragtime'], ['Antonio Vivaldi', 'wrote The Four Seasons'], ['Clara Schumann', 'a German pianist and composer who began performing as a child']
      ]],
      ['Harmony & Form', 'Chords, scales and song structure.', 'Harmony is what happens when notes sound together. Form is how a piece is organized.', [
        ['Chord', 'three or more notes played together'], ['Major scale', 'often described as sounding bright'], ['Interval', 'the distance between two pitches'], ['Octave', 'the distance from one C to the next C'], ['Chorus', 'the part of a song that repeats with the same words'], ['Modulation', 'changing key within a piece'], ['Minor scale', 'often described as sounding sad or dark'], ['Bridge', 'a contrasting section, often heard once near the end of a song']
      ]],
      ['Film & Digital Art', 'Shots, editing and pixels.', 'Movies and digital images use their own visual language.', [
        ['Close-up', 'a shot that fills the frame with a face or detail'], ['Storyboard', 'drawings that plan a film shot by shot'], ['Pixel', 'the smallest dot in a digital image'], ['Vector image', 'can be enlarged without getting blurry'], ['Frame rate', 'how many still images are shown each second'], ['Rule of thirds', 'placing the subject along lines that split the frame into three'], ['Panning', 'turning the camera from side to side'], ['Montage', 'a series of short shots edited together']
      ]],
      ['World Art & Architecture', 'Styles of building and making.', 'Art and buildings show what mattered to the people who made them. The same ideas often travel from place to place.', [
        ['Column', 'a tall support used in Greek temples'], ['Flying buttress', 'an outside support for the walls of Gothic cathedrals'], ['Mosaic', 'a picture made from small pieces of stone, glass or tile'], ['Calligraphy', 'the art of beautiful writing'], ['Fresco', 'a painting made on wet plaster'], ['Origami', 'the Japanese art of folding paper'], ['Dome', 'a rounded roof shaped like half a ball'], ['Pagoda', 'a tower with many roofs, found in East Asia']
      ]]
    ]
  }
};
