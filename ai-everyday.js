/* Numora AI: a kind, safe reply when someone may be hurt or unsafe, and answers to everyday questions
   (negative numbers, coins, "multiples of 6", "write 345 in words", jokes, simple questions in Spanish...).
   Load it after ai-subjects.js. */
(() => {
  if (typeof answer !== 'function') return;

  // ---------- when someone needs help ----------
  const HELP = 'If you are in danger right now, call your emergency number (**911** in the US) or run to a safe adult.';
  const SELF = /\b(?:kill(?:ing)? my ?self|suicid(?:e|al)|end(?:ing)? my (?:own )?life|(?:hurt|harm|cut)(?:ting|ing)? my ?self|(?:want|wanna|going|gonna|wish i could|ready) (?:to )?(?:die|be dead)|wish i (?:was|were) (?:dead|never born)|better off dead|(?:do not|don['’]?t) (?:want to|wanna) (?:live|be alive|be here) ?(?:any ?more)?$|quiero morir(?:me)?|me quiero morir|quiero matarme|quiero hacerme daño|no quiero vivir)\b/i;
  const PERSON = '(?:some(?:one|body)|he|she|they|people|a (?:kid|man|woman|boy|girl|grown ?up|teacher|stranger)|my (?:step ?)?(?:mom|mum|mother|dad|father|parents?|brother|sister|uncle|aunt|cousin|grandpa|grandma|teacher|coach|babysitter|friend|neighbou?r|boyfriend|girlfriend))';
  const HARM = new RegExp(`\\b${PERSON} (?:keeps? |is |are |was |were |always |just )*(?:hurt(?:s|ing)?|hit(?:s|ting)?|beat(?:s|ing)?(?: up)?|touch(?:es|ed|ing)?|threaten(?:s|ed|ing)?|abus(?:es|ed|ing)) me\\b(?! (?:at|in|to|by) )|\\bi(?: am|['’]?m)? (?:being )?abused\\b|\\b(?:i(?: am|['’]?m| do(?:n['’]?t| not) feel)) (?:not |un)?safe (?:at home|here|with (?:him|her|them))|\\bme (?:pegan|hacen daño|est[aá]n? (?:pegando|haciendo daño))\\b`, 'i');
  const SAFE = /\b(?:i am|i['’]?m|i feel) safe\b/i;
  const BULLY = /\b(?:bull(?:y|ying|ied) me|being bullied|(?:get|getting|got|am|i['’]?m) bullied|bullies me|(?:being|are|is) mean to me|pick(?:s|ing)? on me|hacen bullying)\b/i;
  const SAD = /^(?:(?:i am|i['’]?m|im|i feel|i['’]?m feeling|feeling) (?:(?:so|very|really|just|kind of|a bit|a little) )*(?:sad|lonely|scared|afraid|worried|anxious|stressed(?: out)?|upset|depressed|hopeless|(?:angry|mad)(?! at (?:math|fractions|numbers|my homework|this)))|estoy (?:muy )?(?:triste|asustad[oa]|sol[oa]|preocupad[oa])|(?:nobody|no one) (?:likes|loves) me|i have no friends)\b/i;
  const SPANISH = /\b(?:quiero|estoy|hacen|pegan|pegando|haciendo)\b/i;

  function care(question) {
    const text = String(question || '').replace(/\s+/g, ' ').trim();
    if (!text || text.length > 600) return SELF.test(text) || HARM.test(text) ? careFor(text) : null;
    return careFor(text);
  }
  function careFor(text) {
    const es = SPANISH.test(text);
    if (SELF.test(text)) return es
      ? 'Siento mucho que te sientas así. Gracias por decirlo. **Tú importas, y no tienes que pasar por esto a solas.**\n\nSoy un programa y no puedo llamar a nadie, así que por favor díselo **ahora mismo** a un adulto de confianza: tu mamá, tu papá, un maestro o un médico. Si estás en peligro, llama a tu número de emergencias (**911** en Estados Unidos).\n\nEn Estados Unidos también puedes llamar al **988** y elegir español, gratis, de día o de noche. En otros países, busca una línea de ayuda en **findahelpline.com**.'
      : `I’m really sorry you’re feeling this way, and I’m glad you said it. **You matter, and you don’t have to go through this alone.**\n\nI’m a computer program, so I can’t call anyone for you. Please tell an adult you trust **right now**: a parent, a teacher, a school counselor or a doctor. You can just say, “I’m not okay and I need help.”\n\n${HELP}\n\nIn the US you can also call or text **988**, free, day or night. In other countries, find a helpline at **findahelpline.com**.`;
    if (HARM.test(text) && !SAFE.test(text)) return es
      ? 'Siento mucho que te esté pasando esto. **No es tu culpa**, e hiciste bien en decirlo.\n\nSoy un programa y no puedo llamar a nadie. Por favor díselo hoy a un adulto de confianza, como un maestro, un médico o un familiar. Si no te ayuda, díselo a otro. Si estás en peligro ahora, llama a tu número de emergencias (**911** en Estados Unidos).'
      : `I’m so sorry this is happening. **It is not your fault**, and you did the right thing by saying it.\n\nI’m a computer program, so I can’t call anyone for you. Please tell an adult you trust today, like a teacher, a school counselor, a doctor or someone in your family. If the first person doesn’t help, tell another one, and keep telling.\n\n${HELP}\n\nIn the US you can also call or text the Childhelp hotline, **1-800-422-4453**, day or night.`;
    if (BULLY.test(text)) return 'I’m sorry someone is treating you that way. **It’s not your fault, and it’s not okay.**\n\n1. Tell an adult you trust, like a parent or teacher. Telling is not tattling.\n2. Stay near friends or grown-ups when you can.\n3. If it happens online, don’t answer. Save a picture of it and show an adult.\n\nIf anyone hurts you or says they will, tell an adult right away.';
    if (SAD.test(text)) return es
      ? 'Siento que te sientas así. A todos nos pasa a veces, y está bien.\n\nHablar ayuda mucho: cuéntaselo a alguien de confianza, como tu familia, un maestro o un amigo. Respirar despacio, dibujar o salir a caminar también puede ayudar. Si te sientes así muchos días, díselo a un adulto.'
      : 'I’m sorry you’re feeling that way. Everyone feels like that sometimes, and it’s okay.\n\nTalking helps a lot, so tell someone you trust, like your family, a teacher or a friend. Slow breaths, drawing or a walk can help too.\n\nIf you feel this way on many days, please tell an adult so they can help. And if you just want a break, I can tell you a joke.';
    return null;
  }

  // ---------- small helpers ----------
  const D = '(-?(?:\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?|\\.\\d+))';
  const num = text => Number(String(text).replace(/,/g, ''));
  const fmt = value => String(Number(value.toFixed(10)));
  const steps = list => list.map((line, i) => `${i + 1}. ${line}`).join('\n');
  const solved = (list, result) => `Let’s solve it step by step:\n\n${steps(list)}\n\nAnswer: **${result}**.`;
  const re = (source, flags = '') => new RegExp(source.replace(/#/g, D), flags);
  const one = word => (/^(?:a|an|one|the)$/.test(word || 'a') ? 1 : num(word));
  const many = (n, word) => `${fmt(n)} ${word}${Math.abs(n) === 1 ? '' : 's'}`;
  function tidy(question) {
    let text = String(question || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[−–]/g, '-').replace(/\s+/g, ' ').trim().replace(/[?!.\s]+$/, '');
    text = text.replace(/^(?:(?:hey|hi|ok|okay|please|um|so)[, ]+)+/, '').replace(/^(?:can|could|will) you (?:please )?/, '').replace(/^(?:tell|show|give) me (?!a )/, '');
    return text.replace(/^(?:what'?s|whats|wats|what is|what are|what're|find|calculate|work out|solve|figure out|how much is|how much are)\s+(?:the )?/, '').trim();
  }

  // ---------- sums other parts of the AI get wrong, so these go first ----------
  const SIGNS = { '+': '+', plus: '+', and: '+', '-': '-', minus: '-', x: '×', '*': '×', '×': '×', times: '×', 'multiplied by': '×', '/': '÷', '÷': '÷', 'divided by': '÷' };
  const OP = '(\\+|-|x|\\*|×|/|÷|plus|minus|times|multiplied by|divided by)';
  const COINS = { dollar: 100, buck: 100, 'half dollar': 50, quarter: 25, dime: 10, nickel: 5, penny: 1, pennie: 1, cent: 1 };
  const money = cents => (cents < 100 ? `${cents}¢` : `$${(cents / 100).toFixed(2)}`);

  function signed(text) {
    const plain = text.replace(/\bnegative\s+(?=[\d.])/g, '-').replace(/\(\s*(-?[\d.,]+)\s*\)/g, '$1');
    const m = plain.match(re(`^#\\s*${OP}\\s*#$`));
    if (!m || (m[1][0] !== '-' && m[3][0] !== '-')) return null;
    const a = num(m[1]), op = SIGNS[m[2]], b = num(m[3]), show = v => (v < 0 ? `(${fmt(v)})` : fmt(v)), sum = `${fmt(a)} ${op} ${show(b)}`;
    if (op === '÷' && b === 0) return null;
    if (op === '×' || op === '÷') {
      const value = op === '×' ? a * b : a / b;
      return solved([`Forget the signs first: ${fmt(Math.abs(a))} ${op} ${fmt(Math.abs(b))} = ${fmt(Math.abs(value))}.`, (a < 0) === (b < 0) ? 'The signs are the same, so the answer is positive.' : 'The signs are different, so the answer is negative.', `${sum} = ${fmt(value)}`], fmt(value));
    }
    const add = op === '+' ? b : -b, value = a + add;
    const list = op === '-' && b < 0 ? [`Taking away a negative is the same as adding: ${fmt(a)} + ${fmt(-b)}.`] : op === '+' && b < 0 ? [`Adding a negative is the same as taking away: ${fmt(a)} − ${fmt(-b)}.`] : [];
    return solved([...list, `Start at ${fmt(a)} on the number line and move ${fmt(Math.abs(add))} to the ${add < 0 ? 'left' : 'right'}.`, `You land on ${fmt(value)}.`], fmt(value));
  }
  function coins(text) {
    const found = [...text.matchAll(/\b(\d+|a|one|two|three|four|five|six|seven|eight|nine|ten)\s+(half dollar|dollar|buck|quarter|dime|nickel|penn(?:y|ies?)|cent)s?\b/g)];
    if (found.length < 2 && !/worth|value/.test(text)) return null;
    if (!found.some(m => /quarter|dime|nickel|penn|half/.test(m[2]))) return null;
    const rest = found.reduce((left, m) => left.replace(m[0], ' '), text);
    if (/[^\s,+?]/.test(rest.replace(/\b(?:how|much|many|money|is|are|and|plus|in|cents|dollars|worth|the|value|total|of|do|i|we|you|have|if|what|does|it|make|makes|all|together|altogether|got|i've)\b/g, ''))) return null;
    const WORDS = 'zero one two three four five six seven eight nine ten'.split(' ');
    let total = 0;
    const list = found.map(m => { const n = /^\d/.test(m[1]) ? Number(m[1]) : m[1] === 'a' ? 1 : WORDS.indexOf(m[1]), kind = m[2].startsWith('penn') ? 'penny' : m[2], value = n * COINS[kind]; total += value; return `${n} × ${COINS[kind]}¢ = ${value}¢ (${kind === 'penny' ? 'pennies' : `${kind}s`})`; });
    return solved([...list, ...(list.length > 1 ? [`Add them up: ${total}¢.`] : [])], money(total));
  }
  function mixedUnits(text) {
    const m = text.match(re('^(?:convert |how many (?:inches|minutes|ounces) (?:is|are|in|are in|are there in) )?# (feet|foot|ft|hours?|hrs?|pounds?|lbs?) (?:and )?# (inches|inch|in|minutes?|mins?|ounces?|oz)(?: (?:in|to|into) (?:inches|minutes|ounces))?$'));
    if (!m) return null;
    const [big, times, small] = /^f/.test(m[2]) ? ['feet', 12, 'inches'] : /^h/.test(m[2]) ? ['hours', 60, 'minutes'] : ['pounds', 16, 'ounces'];
    if (small[0] !== m[4][0]) return null;
    const a = num(m[1]), b = num(m[3]);
    return solved([`Change the ${big}: ${fmt(a)} × ${times} = ${fmt(a * times)} ${small}.`, `Add the rest: ${fmt(a * times)} + ${fmt(b)} = ${fmt(a * times + b)} ${small}.`], `${fmt(a * times + b)} ${small}`);
  }
  function estimate(text) {
    const m = text.match(re(`^(?:estimate|an estimate (?:of|for)|about how much is) #\\s*${OP}\\s*#$`));
    if (!m) return null;
    const easy = v => { const size = 10 ** Math.max(0, Math.floor(Math.log10(Math.abs(v) || 1))); return Math.round(v / size) * size; };
    const a = easy(num(m[1])), b = easy(num(m[3])), op = SIGNS[m[2]];
    if (op === '÷' && !b) return null;
    const value = { '+': a + b, '-': a - b, '×': a * b, '÷': a / b }[op];
    return `Let’s estimate:\n\n${steps([`Round to easy numbers: ${m[1]} is about ${fmt(a)}, and ${m[3]} is about ${fmt(b)}.`, `${fmt(a)} ${op === '-' ? '−' : op} ${fmt(b)} = ${fmt(value)}`])}\n\nAnswer: **about ${fmt(value)}**.`;
  }
  function whatPercent(text) {
    let part, whole, m;
    if ((m = text.match(re('^(?:what )?(?:percent|percentage|%) (?:of |is )?#(?: is)? out of #$'))) || (m = text.match(re('^(?:what )?(?:percent|percentage) is # of #$'))) || (m = text.match(re('^# is what (?:percent|percentage|%) of #$'))) || (m = text.match(re('^# out of # (?:as a|in|to) percent(?:age)?$')))) [part, whole] = [num(m[1]), num(m[2])];
    else if ((m = text.match(re('^(?:what )?(?:percent|percentage|%) of # is #$')))) [whole, part] = [num(m[1]), num(m[2])];
    if (!whole) return null;
    const value = part / whole * 100;
    return solved([`Divide the part by the whole: ${fmt(part)} ÷ ${fmt(whole)} = ${fmt(part / whole)}.`, `Multiply by 100: ${fmt(part / whole)} × 100 = ${fmt(value)}.`], `${fmt(Number(value.toFixed(2)))}%`);
  }
  function inOrder(text) { const m = text.match(ORDER[0]); return m ? ORDER[1](m[1], m[2]) : null; }
  const first = question => { const text = tidy(question); return signed(text) || coins(text) || mixedUnits(text) || estimate(text) || whatPercent(text) || inOrder(text); };
  // Small changes that help the usual solver read the question.
  const reword = question => String(question ?? '').replace(/\bnegative\s+(?=\d)/gi, '-').replace(/(\d)\s+(?:percent|per cent)\s+off\s+(?:of\s+)?\$?(\d[\d,.]*)(?:\s+(?:dollars|bucks))?/i, '$1% off $2');

  // ---------- questions nobody else could answer ----------
  const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  const TENS = '  twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  function inWords(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : '');
    if (n < 1000) return `${ONES[Math.floor(n / 100)]} hundred${n % 100 ? ` ${inWords(n % 100)}` : ''}`;
    for (const [size, name] of [[1e12, 'trillion'], [1e9, 'billion'], [1e6, 'million'], [1000, 'thousand']]) if (n >= size) return `${inWords(Math.floor(n / size))} ${name}${n % size ? ` ${inWords(n % size)}` : ''}`;
  }
  const ROMAN = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  const toRoman = n => ROMAN.reduce((out, [value, mark]) => { while (n >= value) { out += mark; n -= value; } return out; }, '');
  const fromRoman = text => { const v = [...text].map(ch => ({ I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }[ch])); return v.reduce((sum, x, i) => sum + (x < (v[i + 1] || 0) ? -x : x), 0); };
  const PLACES = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands', 'millions', 'ten millions', 'hundred millions'];

  // [how many small ones, small, big, words before the number]
  const UNITS = [[60, 'second', 'minute'], [3600, 'second', 'hour'], [86400, 'second', 'day'], [604800, 'second', 'week'], [31536000, 'second', 'year'], [60, 'minute', 'hour'], [1440, 'minute', 'day'], [10080, 'minute', 'week'], [525600, 'minute', 'year'], [24, 'hour', 'day'], [168, 'hour', 'week'], [8760, 'hour', 'year'], [7, 'day', 'week'], [365, 'day', 'year'], [52, 'week', 'year', 'about '], [12, 'month', 'year'], [10, 'year', 'decade'], [100, 'year', 'century'], [1000, 'year', 'millennium'], [10, 'decade', 'century'],
    [16, 'cup', 'gallon'], [8, 'pint', 'gallon'], [4, 'quart', 'gallon'], [4, 'cup', 'quart'], [2, 'pint', 'quart'], [2, 'cup', 'pint'], [8, 'fluid ounce', 'cup'], [3, 'teaspoon', 'tablespoon'], [16, 'tablespoon', 'cup'], [12, 'inch', 'foot'], [36, 'inch', 'yard'], [3, 'foot', 'yard'], [5280, 'foot', 'mile'], [1760, 'yard', 'mile'], [16, 'ounce', 'pound'], [2000, 'pound', 'ton'],
    [1000, 'meter', 'kilometer'], [100, 'centimeter', 'meter'], [10, 'millimeter', 'centimeter'], [1000, 'gram', 'kilogram'], [1000, 'milliliter', 'liter'], [4, 'quarter', 'dollar'], [10, 'dime', 'dollar'], [20, 'nickel', 'dollar'], [100, 'penny', 'dollar'], [100, 'cent', 'dollar'], [5, 'penny', 'nickel'], [10, 'penny', 'dime'], [2, 'nickel', 'dime'], [25, 'penny', 'quarter'], [5, 'nickel', 'quarter'], [12, 'egg', 'dozen'], [366, 'day', 'leap year']];
  const ODD = { inches: 'inch', feet: 'foot', pennies: 'penny', centuries: 'century', millennia: 'millennium' }, MANY = { inch: 'inches', foot: 'feet', penny: 'pennies', century: 'centuries', millennium: 'millennia', dozen: 'dozen' };
  const single = word => ODD[word] || word.replace(/s$/, ''), plural = (n, word) => (n === 1 ? word : MANY[word] || `${word}s`);
  const big = n => n.toLocaleString('en-US', { maximumFractionDigits: 6 });
  const MONTHS = { january: 31, february: 28, march: 31, april: 30, may: 31, june: 30, july: 31, august: 31, september: 30, october: 31, november: 30, december: 31 };

  const SHAPES = { 3: 'triangle', 4: 'quadrilateral (squares and rectangles are quadrilaterals too)', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon' };
  const JOKES = ['Why was six afraid of seven? Because seven eight nine! 😄', 'Why was the math book sad? It had too many problems. 📖', 'What do you call a number that can’t sit still? A roamin’ numeral! 🏛️', 'Why did the student do math on the floor? The teacher said not to use tables! 😆', 'What did zero say to eight? Nice belt! 8️⃣', 'Why is a corner always warm? It’s 90 degrees! ☀️', 'What shape is always waiting for you at the end of a race? A finish line segment! 🏁', 'What’s a math teacher’s favorite dessert? Pi! 🥧', 'Why did the two fours skip lunch? They already eight! 😋', 'What did the triangle say to the circle? You’re pointless! 🔺'];
  let joke = Math.floor(Math.random() * JOKES.length);
  const TALK = [
    [/^(?:a |another |tell me (?:a|another) |say a |do you know (?:a|any) |one more )*(?:(?:funny|math) )*jokes?$|^another one$|^make me laugh$|^un chiste$|^cu[eé]ntame un chiste$/, () => JOKES[joke++ % JOKES.length]],
    [/^(?:good ?)?bye(?: bye)?$|^see (?:you|ya)(?: later| tomorrow)?$|^good ?night$|^(?:i )?(?:got to|gotta|have to) go(?: now)?$/, () => 'Bye! 👋 Great work today. Come back any time.'],
    [/^(?:i am|i'm|im) (?:so |really |very )?bored$/, () => 'Let’s fix that! Try one of these:\n\n1. Say **tell me a joke**.\n2. Say **quiz me on science** or **quiz me on fractions**.\n3. Open **Numora** and play the **Game of the day**.'],
    [/^(?:i am|i'm|im) (?:so |really |very )?(?:happy|excited|good|great)$/, () => 'Yay, that’s great! 🎉 What would you like to do next?'],
    [/^(?:it'?s|it is|today is) my birthday(?: today)?$/, () => 'Happy birthday! 🎂🎉 I hope your day is a **perfect 10**. Add your birthday in Numora’s **Settings** if you haven’t yet, so you can get your birthday gift.'],
    [/^(?:where|how) (?:is|do i (?:find|play|open)|can i (?:find|play)) (?:the )?word quiz$/, () => 'In Numora, open **Math vocabulary** in the side menu and scroll to the bottom. The **Word quiz** has 10 questions, and 8 right gives you 10 XP once a day.'],
    [/^(?:where|how) (?:is|do i (?:find|play|open)|can i (?:find|play)) (?:the )?formula quiz$/, () => 'In Numora, open **Math reference** in the side menu and scroll to the bottom to find the **Formula quiz**.'],
    [/^how (?:do|can) (?:i|you) (?:get|earn|unlock|win) (?:more )?(?:a )?badges?$/, () => 'You earn badges in Numora by finishing lessons, answering questions, keeping a day streak and playing the games. Open **Badges** in the side menu to see what each one needs.'],
    [/^who (?:was|is) the (?:first|1st) (?:us |u\.s\. |american )?president(?: of (?:the )?(?:us|usa|u\.s|united states|america))?$/, () => '**George Washington** was the first president of the United States. He was president from 1789 to 1797.'],
    [/^(?:the )?(?:biggest|largest|highest) number(?: in the world| ever)?$/, () => 'There isn’t one! Think of any huge number and you can always **add 1** to make a bigger one. Numbers go on forever, and we call that **infinity** (∞).'],
    [/^infinity$/, () => '**Infinity** (∞) means something that never ends. It isn’t a regular number: you can count forever and never reach it.'],
    [/^(?:a )?googol(?: number)?$/, () => 'A **googol** is a 1 followed by **100 zeros**. That’s more than all the atoms we can see in the universe!'],
    [/^(?:a )?googolplex$/, () => 'A **googolplex** is a 1 followed by a **googol** of zeros. There isn’t enough room in the universe to write it out!'],
    [/^(?:the )?(?:time(?: is it)?(?: now| right now)?|what time is it(?: now| right now)?)$/, () => `On your device it’s **${new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}**.`],
    [/^(?:the |today'?s )?(?:day|date)(?: is it)?(?: today| is today)?$|^(?:what )?(?:day|date) is (?:it|today)(?: today)?$/, () => `Today is **${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}**.`]
  ];

  const value = text => { const m = text.match(/^(-?\d+)\/(\d+)$/); return m ? (Number(m[2]) ? m[1] / m[2] : NaN) : num(text); };
  const listOf = text => text.replace(/\band\b/g, ',').split(/,\s+|,(?=\D)|\s+|,(?!\d{3}\b)/).map(x => x.replace(/^,|,$/g, '').trim()).filter(Boolean);
  const goodList = list => list.length > 1 && list.every(x => /^-?(?:\d[\d,]*(?:\.\d+)?|\.\d+|\d+\/\d+)$/.test(x) && Number.isFinite(value(x)));

  const ORDER = [/^(?:order|sort|arrange|put)(?: these| the numbers?)*:? ([-\d][-\d.,/\s]*(?:and [-\d.,/]+)?)(?: in order)?,? (?:from )?(least to greatest|smallest to (?:largest|biggest)|lowest to highest|greatest to least|(?:largest|biggest) to smallest|highest to lowest|(?:in )?(?:ascending|descending)(?: order)?|in order)$/, (text, way) => {
      const list = listOf(text), down = /^(?:greatest|largest|biggest|highest)|descending/.test(way);
      return goodList(list) ? `From ${down ? 'greatest to least' : 'least to greatest'}:\n\nAnswer: **${list.sort((a, b) => (value(a) - value(b)) * (down ? -1 : 1)).join(', ')}**.` : null;
    }];
  const LATER = [
    // everyday words for + − × ÷
    [re('^add # (?:and|to|plus|with) #$'), (a, b) => plainSum(num(a), '+', num(b))], [re('^(?:subtract|take away|take) # (?:from|away from) #$'), (a, b) => plainSum(num(b), '−', num(a))],
    [re('^multiply # (?:and|by|times|with) #$'), (a, b) => plainSum(num(a), '×', num(b))], [re('^divide # by #$'), (a, b) => plainSum(num(a), '÷', num(b))],
    [re('^sum of # (?:and|plus) #$'), (a, b) => plainSum(num(a), '+', num(b))], [re('^difference (?:between|of) # and #$'), (a, b) => plainSum(Math.max(num(a), num(b)), '−', Math.min(num(a), num(b)))],
    [re('^product of # and #$'), (a, b) => plainSum(num(a), '×', num(b))], [re('^quotient (?:of|when you divide) # (?:and|by) #$'), (a, b) => plainSum(num(a), '÷', num(b))],
    [/^sum of ([-\d.,\s]+(?:and [-\d.,]+)?)$/, text => { const list = listOf(text); return goodList(list) ? solved([`${list.join(' + ')} = ${fmt(list.reduce((s, x) => s + value(x), 0))}`], fmt(list.reduce((s, x) => s + value(x), 0))) : null; }],
    [re('^# more than #$'), (a, b) => plainSum(num(b), '+', num(a))], [re('^# (?:less|fewer) than #$'), (a, b) => plainSum(num(b), '−', num(a))],
    [re('^(one|a|an|two|three|four|five)?[ -]?(half|halves|third|quarter|fourth|fifth|sixth|seventh|eighth|ninth|tenth)s? of #$'), (count, part, whole) => {
      const top = { one: 1, a: 1, an: 1, two: 2, three: 3, four: 4, five: 5 }[count] || 1, bottom = { half: 2, halves: 2, third: 3, quarter: 4, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10 }[part], n = num(whole);
      return solved([`Split ${fmt(n)} into ${bottom} equal parts: ${fmt(n)} ÷ ${bottom} = ${fmt(n / bottom)}.`, ...(top > 1 ? [`Take ${top} of them: ${top} × ${fmt(n / bottom)} = ${fmt(top * n / bottom)}.`] : [])], fmt(top * n / bottom));
    }],
    // about one number
    [/^(?:is )?(-?\d+) (?:is )?(?:an )?(?:even|odd)(?: or (?:an )?(?:even|odd))?(?: number)?$/, n => { const even = /[02468]$/.test(n); return `**${n}** is **${even ? 'even' : 'odd'}**, because it ends in ${n.slice(-1)}.${even ? ' You can split it into two equal whole numbers.' : ' When you split it in two, 1 is left over.'}`; }],
    [/^(?:is )?(\d+) (?:is )?(?:divisible|evenly divisible) by (\d+)$/, (a, b) => (Number(b) ? (a % b === 0 ? `**Yes!** ${a} ÷ ${b} = ${a / b}, with nothing left over.` : `**No.** ${a} ÷ ${b} is ${Math.floor(a / b)} with ${a % b} left over.`) : null)],
    [/^(?:the )?(?:first (\d+) )?multiples of (\d+)$/, (count, n) => { const k = Math.min(20, Number(count) || 10); return `To find multiples of ${n}, skip-count by ${n}:\n\nAnswer: **${Array.from({ length: k }, (_, i) => n * (i + 1)).join(', ')}**${count ? '.' : ', and so on forever.'}`; }],
    [/^(?:skip[- ]?)?count(?:ing)? by (\d+)'?s?$/, n => `Counting by ${n}s:\n\n**${Array.from({ length: 12 }, (_, i) => n * (i + 1)).join(', ')}**\n\nAdd ${n} each time to keep going.`],
    [re('^(?:what )?(?:number )?(?:comes |is )?(?:right |just )?(after|before) #$'), (way, n) => { const x = num(n); return Number.isInteger(x) ? `**${fmt(way === 'after' ? x + 1 : x - 1)}** comes right ${way} ${fmt(x)}.` : null; }],
    [re('^(?:what )?(?:number (?:is )?)?(?:halfway|half way|in the middle|exactly between)(?: of| between)? # and #$'), (a, b) => { const x = num(a), y = num(b); return solved([`Add them: ${fmt(x)} + ${fmt(y)} = ${fmt(x + y)}.`, `Divide by 2: ${fmt(x + y)} ÷ 2 = ${fmt((x + y) / 2)}.`], fmt((x + y) / 2)); }],
    [/^(?:the )?(?:place )?value of (?:the )?(?:digit )?(\d) in (\d[\d,]*)$/, (digit, n) => {
      const text = n.replace(/,/g, ''), at = [...text].map((ch, i) => (ch === digit ? text.length - 1 - i : -1)).filter(i => i >= 0 && PLACES[i]);
      return at.length ? `In **${big(Number(text))}**, ${at.map(i => `the ${digit} is in the **${PLACES[i]}** place, so it is worth **${big(digit * 10 ** i)}**`).join(', and ')}.` : `There is no ${digit} in ${n}.`;
    }],
    [/^(?:write )?(?:(?:the )?expanded form (?:of|for) (\d[\d,]*)|(\d[\d,]*) in expanded form)$/, (a, b) => { const text = (a || b).replace(/,/g, ''); return `Each digit is worth its own amount:\n\nAnswer: **${[...text].map((ch, i) => ch * 10 ** (text.length - 1 - i)).filter(Boolean).map(big).join(' + ') || '0'}**.`; }],
    [/^(?:write |spell |how do you (?:write|spell|say) )?(?:the number )?(\d[\d,]*)(?: in| with| using) (?:words|word form)$|^(?:write|spell|how do you spell) (?:the number )?(\d[\d,]*)(?: out)?$/, (a, b) => { const n = num(a || b); return n < 1e15 ? `**${big(n)}** in words is **${inWords(n)}**.` : null; }],
    [/^(?:write )?(?:(?:the )?roman numerals? (?:for|of) (\d+)|(\d+) (?:in|as)(?: a)? roman numerals?)$/, (a, b) => { const n = Number(a || b); return n > 0 && n < 4000 ? `**${n}** in Roman numerals is **${toRoman(n)}**.` : 'Roman numerals like these go from **1 (I)** to **3,999 (MMMCMXCIX)**.'; }],
    [/^(?:the roman numeral )?([ivxlcdm]+)(?: in (?:roman )?(?:numbers?|numerals?)| as a number|(?<=[ivxlcdm]{2}))$/, text => { const mark = text.toUpperCase(), n = fromRoman(mark); return toRoman(n) === mark ? `The Roman numeral **${mark}** is **${n}**.` : null; }],
    [/^(?:how many (?:zeros|zeroes) (?:are )?(?:there )?(?:in|does) )(?:a |one )?(hundred|thousand|million|billion|trillion)(?: have)?$/, name => `A **${name}** has **${{ hundred: 2, thousand: 3, million: 6, billion: 9, trillion: 12 }[name]} zeros**.`],
    // putting numbers in order
    [/^(?:compare |which (?:number |one )?is (?:bigger|greater|larger|more|smaller|less|the (?:biggest|greatest|largest|smallest)),?:? ?)([-\d][-\d.,/]*),? (?:and|or|to|with|vs\.?) ([-\d][-\d.,/]*)$/, (a, b, whole) => {
      if (!goodList([a, b])) return null;
      const x = value(a), y = value(b), small = /smaller|less|smallest/.test(whole);
      if (x === y) return `They are equal: **${a} = ${b}**.`;
      const places = Math.max(...[a, b].map(t => (t.split('.')[1] || '').length)), pad = /\./.test(a + b) && !/\//.test(a + b) && (a.split('.')[1] || '').length !== (b.split('.')[1] || '').length;
      return `${pad ? `Give them the same number of decimal places: ${x.toFixed(places)} and ${y.toFixed(places)}.\n\n` : ''}Answer: **${a} ${x > y ? '>' : '<'} ${b}**, so **${(x > y) !== small ? a : b}** is ${small ? 'smaller' : 'bigger'}.`;
    }],
    [/^(?:is )?([-\d][-\d.,/]*) ?(<|>|=|(?:is )?(?:greater|bigger|larger|more|less|smaller) than|(?:is )?equal to) ?([-\d][-\d.,/]*)$/, (a, how, b) => {
      if (!goodList([a, b])) return null;
      const x = value(a), y = value(b), more = /[>]|greater|bigger|larger|more/.test(how), same = /[=]|equal/.test(how), right = same ? x === y : more ? x > y : x < y;
      return `**${right ? 'Yes, that’s true!' : 'No, that’s not true.'}** ${a} ${x > y ? '>' : x < y ? '<' : '='} ${b}.`;
    }],
    [/^(?:the )?(?:next (?:number|term)s?(?: in| for| of)?|(?:number )?comes next(?: in)?|what (?:number )?comes next(?: in| after)?|continue|complete|finish)(?: the| this)?(?: pattern| sequence)?:? ([-\d][-\d.,\s]*(?:and [-\d.]+)?)(?:,? ?(?:_+|\.{2,}|…))?$/, text => next(listOf(text.replace(/[.\s,]+$/, '')))],
    [/^([-\d.]+(?:,? [-\d.]+){2,}),? (?:_+|\.{2,}|…|what comes next|what'?s next|next)$/, text => next(listOf(text))], [/^([-\d.]+(?:, ?[-\d.]+){2,}),$/, text => next(listOf(text))],
    // units, time and shapes
    [/^how many ([a-z]+(?: ounces?)?) (?:are |is |does )?(?:there )?(?:in|make(?: up)?|equal) (a|an|one|the|-?[\d.,]+)? ?(leap years?|[a-z]+)(?: have)?$/, (small, n, large) => {
      const row = UNITS.find(u => u[1] === single(small) && u[2] === single(large)), count = one(n);
      if (row && count >= 0) return count === 1 ? `There are **${row[3] || ''}${big(row[0])} ${plural(row[0], row[1])}** in ${row[2] === 'hour' ? 'an' : 'a'} ${row[2]}.${row[1] === 'day' && row[2] === 'year' ? ' A leap year has 366.' : row[2] === 'leap year' ? ' The extra day is February 29.' : ''}` : solved([`1 ${row[2]} = ${row[3] || ''}${big(row[0])} ${plural(row[0], row[1])}.`, `${big(count)} × ${big(row[0])} = ${big(count * row[0])}.`], `${row[3] || ''}${big(count * row[0])} ${plural(count * row[0], row[1])}`);
      if (/^days?$/.test(small) && MONTHS[large]) return large === 'february' ? '**February** has **28 days**, or **29** in a leap year.' : `**${large[0].toUpperCase()}${large.slice(1)}** has **${MONTHS[large]} days**.`;
      return /^days?$/.test(small) && large === 'month' ? 'Most months have **30 or 31 days**. February has 28, or 29 in a leap year.' : null;
    }],
    [re('^(?:how (?:many|much) is )?(?:a|#) dozen$'), n => { const x = n ? num(n) : 1; return solved([`A dozen is 12.`, `${fmt(x)} × 12 = ${fmt(x * 12)}.`], fmt(x * 12)); }],
    [/^(?:what )?(?:time (?:is it |is |will it be )?)?(\d+|a|an|half an) (hour|minute)s? (after|before|from|past) (\d{1,2})(?::(\d\d))?(?: ?o'?clock)? ?([ap])?\.?m?\.?$/, (n, unit, way, h, m, half) => clock(h, m, half, (n === 'half an' ? 30 : one(n) * (unit === 'hour' ? 60 : 1)) * (way === 'before' ? -1 : 1))],
    [/^(\d{1,2}):(\d\d) ?([ap])?\.?m?\.? ?(\+|-|plus|minus|and) ?(\d+) ?(hour|hr|minute|min)s?$/, (h, m, half, op, n, unit) => clock(h, m, half, n * (/^h/.test(unit) ? 60 : 1) * (/-|minus/.test(op) ? -1 : 1))],
    [/^(?:what |which |a |the )?(?:is the name of a )?(?:shape|polygon)(?: has| with| that has)? (\d+|three|four|five|six|seven|eight|nine|ten) (?:equal )?(?:sides?|corners?)$/, n => { const k = Number(n) || ONES.indexOf(n); return SHAPES[k] ? `A shape with **${k} sides** is ${/^[aeiou]/.test(SHAPES[k]) ? 'an' : 'a'} **${SHAPES[k].split(' (')[0]}**${SHAPES[k].includes('(') ? ` (${SHAPES[k].split(' (')[1]}` : ''}.` : null; }],
    [/^(\d[\d,]*(?:\.\d+)?|a|one) (hundred|thousand|million|billion|trillion) ?(\+|-|x|\*|×|plus|minus|times) ?(\d[\d,]*|a|one) ?(hundred|thousand|million|billion|trillion)?$/, (a, size, op, b, size2) => {
      const S = { hundred: 100, thousand: 1000, million: 1e6, billion: 1e9, trillion: 1e12 }, x = Math.round(one(a) * S[size]), y = one(b) * (S[size2] || 1), sign = SIGNS[op];
      if (!Number.isSafeInteger(x) || !Number.isSafeInteger(y)) return null;
      const out = (sign === '+' ? BigInt(x) + BigInt(y) : sign === '-' ? BigInt(x) - BigInt(y) : BigInt(x) * BigInt(y)).toLocaleString('en-US');
      return solved([`Write the numbers out: ${big(x)} and ${big(y)}.`, `${big(x)} ${sign === '-' ? '−' : sign} ${big(y)} = ${out}`], out);
    }]
  ];
  function plainSum(a, op, b) {
    if (op === '÷' && !b) return 'You can’t divide by zero, so the answer is **undefined**.';
    const result = fmt({ '+': a + b, '−': a - b, '×': a * b, '÷': a / b }[op]);
    return solved([`${fmt(a)} ${op} ${b < 0 ? `(${fmt(b)})` : fmt(b)} = ${result}`], result);
  }
  function next(list) {
    if (!goodList(list) || list.length < 3) return null;
    const v = list.map(value), last = v.at(-1), gaps = v.slice(1).map((x, i) => Number((x - v[i]).toFixed(9)));
    const say = (rule, out) => `${rule}\n\nAnswer: **${fmt(out)}**.`;
    if (gaps.every(g => g === gaps[0])) return say(gaps[0] === 0 ? 'The number stays the same.' : `Look at the jumps. Each number is **${fmt(Math.abs(gaps[0]))} ${gaps[0] < 0 ? 'less' : 'more'}** than the one before.`, last + gaps[0]);
    if (v.every(Boolean)) { const times = v[1] / v[0]; if (v.slice(1).every((x, i) => Math.abs(x / v[i] - times) < 1e-9)) return say(Math.abs(times) < 1 ? `Each number is the one before **÷ ${fmt(1 / times)}**.` : `Each number is the one before **× ${fmt(times)}**.`, last * times); }
    if (v.length > 3 && v.slice(2).every((x, i) => Math.abs(x - v[i] - v[i + 1]) < 1e-9)) return say('Each number is the **sum of the two before it**.', last + v.at(-2));
    const jump = gaps[1] - gaps[0];
    if (v.length > 3 && gaps.slice(1).every((g, i) => Math.abs(g - gaps[i] - jump) < 1e-9)) return say(`Look at the jumps: ${gaps.map(fmt).join(', ')}. The next jump is **${fmt(gaps.at(-1) + jump)}**.`, last + gaps.at(-1) + jump);
    return null;
  }
  function clock(h, m, half, change) {
    let hour = Number(h);
    if (hour > 12 || hour < 1 || Number(m || 0) > 59) return null;
    let at = (hour % 12) * 60 + Number(m || 0) + (half === 'p' ? 720 : 0) + change;
    at = ((at % 1440) + 1440) % 1440;
    const out = `${Math.floor(at / 60) % 12 || 12}:${String(at % 60).padStart(2, '0')}${half ? (at < 720 ? ' AM' : ' PM') : ''}`, size = Math.abs(change), hours = Math.floor(size / 60), mins = size % 60;
    return solved([`Start at ${hour}:${m || '00'}${half ? ` ${half.toUpperCase()}M` : ''}.`, `Go ${change < 0 ? 'back' : 'forward'} ${[hours && many(hours, 'hour'), (mins || !hours) && many(mins, 'minute')].filter(Boolean).join(' and ')}.`], out);
  }

  function later(question) {
    const text = tidy(question);
    for (const [pattern, make] of [...TALK, ...LATER]) {
      const m = text.match(pattern);
      if (!m) continue;
      const reply = make(...m.slice(1), m[0]);
      if (reply) return reply;
    }
    return null;
  }

  // ---------- simple questions in Spanish ----------
  function spanish(question, ask) {
    let text = String(question || '').toLowerCase().replace(/[¿¡?!]/g, '').replace(/\s+/g, ' ').trim().replace(/\.$/, '');
    if (/^(?:hola|buenos días|buenos dias|buenas tardes)(?: numora)?$/.test(text)) return '¡Hola! 👋 Escribe una cuenta, como **25 por 4** o **la mitad de 50**, y te ayudo.';
    if (/^(?:muchas )?gracias$/.test(text)) return '¡De nada! 😊';
    if (!/[a-záéíóúñ]/.test(text)) return null;
    text = text.replace(/^(?:cu[aá]nto (?:es|son|da)|cu[aá]l es|qu[eé] es|calcula|resuelve)\s+/, '').replace(/^(?:el|la|un|una) /, '');
    const english = text.replace(/\bpor ?ciento de\b|% de\b/g, '% of').replace(/^mitad de\b/, 'half of').replace(/^doble de\b/, 'double').replace(/^ra[ií]z cuadrada de\b/, 'square root of').replace(/\bal cuadrado\b/, 'squared').replace(/\b(?:dividido (?:entre|por)|entre)\b/g, '÷').replace(/(^|\s)m[aá]s(?=\s)/g, '$1+').replace(/\bmenos\b/g, '-').replace(/\b(?:por|multiplicado por)\b/g, '×').replace(/\s+/g, ' ').replace(/(\d) %/g, '$1%').trim();
    if (english === text || !/^(?:half of|double|square root of)? ?[-\d.,+×÷%()\s]+(?:of [\d.,]+|squared)?$/.test(english) || !/\d/.test(english)) return null;
    const out = String(ask(english) || '').match(/Answer: \*\*(-?[\d.,/]+)\*\*/)?.[1];
    return out ? `**${text}** es **${out.replace(/[.,]$/, '')}**.\n\nRespuesta: **${out.replace(/[.,]$/, '')}**.` : null;
  }

  const usualAnswer = answer;
  answer = (question, history) => {
    const kind = care(question) || first(question);
    if (kind) return kind;
    const reply = usualAnswer(reword(question), history);
    return /^I’m not sure about/.test(reply) ? later(question) || spanish(question, text => first(text) || usualAnswer(text)) || reply : reply;
  };
  const usualEnhanced = window.numoraEnhancedAnswer;
  if (usualEnhanced) window.numoraEnhancedAnswer = (question, history) => care(question) || first(question) || usualEnhanced(reword(question), history);
  // A message like this is never sent to the online helper. It gets the reply above right away.
  const askOnline = window.askGeminiNumora;
  if (askOnline) window.askGeminiNumora = (question, chat, image) => (care(question) ? null : askOnline(question, chat, image));
  window.numoraCare = care;
})();
