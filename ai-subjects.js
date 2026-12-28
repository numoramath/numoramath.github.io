// Numora AI knows the lessons from Science, English, History, Coding, Geography and Art & Music:
// it can explain their words and give quizzes on them. Uses numora-subjects-data.js.
(() => {
  const DATA = window.NUMORA_SUBJECT_DATA;
  if (typeof answer !== 'function' || !DATA) return;
  const LENGTH = 5, LETTERS = 'ABCD';
  const cap = text => text.charAt(0).toUpperCase() + text.slice(1);
  const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const lessons = Object.entries(DATA).flatMap(([id, s]) => ['e', 'm', 'h'].flatMap(level => s[level].map(([title, , read, facts]) => ({ id, subject: s.name, level, title, read, facts }))));

  // ---------- words and lessons ----------
  // "the Mammals" and "mammal" are the same word here.
  const plain = text => text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/^\s*(?:the|a|an|some)\s+/, '').trim().split(/\s+/).map(w => (w.length > 3 ? w.replace(/ies$/, 'y').replace(/([^s])s$/, '$1') : w)).join(' ');
  const words = new Map(), titles = new Map();
  lessons.forEach(lesson => {
    if (!titles.has(plain(lesson.title))) titles.set(plain(lesson.title), lesson);
    lesson.facts.forEach(([term, clue]) => { const key = plain(term); words.set(key, [...(words.get(key) || []), { term, clue, lesson }]); });
  });
  // Words that also mean something in math. This is a math app, so that meaning comes first.
  const MATH = Object.fromEntries(Object.entries({
    Volume: 'how much space is inside a solid shape', Range: 'the biggest number in a set of data minus the smallest', Graph: 'a picture that shows data, or how two amounts are related',
    Coordinates: 'a pair of numbers, like (3, 2), that gives a point’s place on a grid', Property: 'a rule that is always true, like 3 + 5 = 5 + 3', Scale: 'how sizes in a drawing or model compare with the real sizes',
    Amplitude: 'the height of a wave graph from its middle line to its top', 'Equal to': 'having the same value, shown by the = sign', Parameter: 'a number, like m or b in y = mx + b, that changes what a graph looks like',
    Value: 'how much a number or digit is worth', Function: 'a rule that gives exactly one output for each input', Input: 'the number you put into a function', Output: 'the number a function gives back',
    Set: 'a group of different things, often numbers', Base: 'the number being multiplied in a power, or the bottom side of a shape', Line: 'a straight path that goes on forever both ways', Shape: 'a form such as a circle, square or triangle',
    Pattern: 'something that repeats or changes by a rule', Symbol: 'a mark with a meaning, such as +, = or <', Sequence: 'a list of numbers in a certain order', Variable: 'a letter that stands for a number', Interval: 'all the numbers between two numbers', Proportion: 'an equation that says two ratios are equal'
  }).map(([term, clue]) => [plain(term), { term, clue }]));
  const ASK = /^(?:please |can you |could you |hey |ok |numora )*(?:what(?:['’]s| is| are| was| were)(?: meant by)?|who (?:is|are|was|were)|define|explain|tell me about|teach me about|what does|what do|meaning of|describe|i (?:don['’]?t|do not) (?:get|understand))\s+(.+?)(?:\s+(?:mean|do|stand for|in (?:science|english|history|coding|geography|art|music)))?[?.!\s]*$/i;
  function explain(question) {
    const about = String(question || '').trim().match(ASK)?.[1];
    if (!about) return null;
    const key = plain(about), found = words.get(key), lesson = titles.get(key);
    if (lesson && !found) return `**${lesson.title}** (${lesson.subject})\n\n${lesson.read}\n\n${lesson.facts.map(([t, c], i) => `${i + 1}. **${t}**: ${c}`).join('\n')}\n\nWant to practice? Say **quiz me on ${quizName(lesson.id)}**.`;
    if (!found) return null;
    // The same word can mean different things in two subjects, so show each one.
    const seen = found.filter((f, i) => found.findIndex(g => g.clue === f.clue) === i).slice(0, 3), { lesson: home } = seen[0];
    const others = home.facts.filter(f => f[0] !== seen[0].term).slice(0, 3);
    const math = Object.hasOwn(MATH, key) ? `**${MATH[key].term}** (Math): ${MATH[key].clue}.\n\n` : '';
    return `${math}${seen.map(f => `**${f.term}** (${f.lesson.subject}): ${f.clue}.`).join('\n\n')}\n\nFrom the same lesson, **${home.title}**:\n\n${others.map(([t, c], i) => `${i + 1}. **${t}**: ${c}`).join('\n')}`;
  }

  // ---------- the questions from the lessons ----------
  // Only the words that matter, in order, so "What is melting?" and "what's the melting" are the same,
  // but "a gas turning into a liquid" and "a liquid turning into a gas" are not.
  const SMALL = new Set('a an the of to is are was were does do did it its that this please one'.split(' '));
  const core = text => String(text).toLowerCase().replace(/[’'“”"]/g, '').replace(/[^\p{L}\p{N}.%°$/:[\]-]+/gu, ' ').replace(/[.:](?=\s|$)/g, ' ').split(/\s+/).filter(w => w && !SMALL.has(w)).map(w => (w.length > 3 ? w.replace(/ies$/, 'y').replace(/([^s])s$/, '$1') : w)).join(' ');
  const asked = new Map(), clues = new Map();
  Object.values(DATA).forEach(s => ['e', 'm', 'h'].forEach(level => s[level].forEach(([title, , , , extra = []]) => extra.forEach(([q, choices, right, why]) => asked.set(core(q), { right: typeof right === 'number' ? choices[right] : right, why, title, subject: s.name })))));
  lessons.forEach(lesson => lesson.facts.forEach(([term, clue]) => { const key = core(clue); clues.set(key, [...(clues.get(key) || []), { term, clue, lesson }]); }));
  const BEFORE_CLUE = /^(?:which one matches this clue\s*[?:]?|(?:what|which)(?:['’]s| is)? (?:the )?(?:\w+ )?(?:word|term|name)(?: that)? (?:means?|for)|what do (?:you|we|people) call|what(?:['’]s| is) it called when|what (?:is|are) called)\s*:?\s*/i;
  const fromClue = text => {
    const found = clues.get(core(text));
    return found ? found.filter((f, i) => found.findIndex(g => g.term === f.term) === i).slice(0, 3).map(f => `Answer: **${f.term}**\n\n**${f.term}** (${f.lesson.subject}): ${f.clue}.\n\nIt is from the lesson **${f.lesson.title}**.`).join('\n\n') : null;
  };
  // A pasted question can have its choices under it, like "A) Ice".
  function lessonQuestion(question) {
    const text = String(question || '').split(/\n+\s*(?:\(?[A-D][).:])\s/)[0].trim();
    if (!text || text.length > 400) return null;
    const known = asked.get(core(text));
    if (known) return `Answer: **${known.right}**${known.why ? `\n\n**Why?** ${known.why}` : ''}\n\nIt is from the lesson **${known.title}** (${known.subject}).`;
    const word = text.match(/^which clue best matches\s+[“"']?(.+?)[”"']?\s*\??$/i)?.[1];
    if (word) return explain(`what is ${word}`);
    return BEFORE_CLUE.test(text) ? fromClue(text.replace(BEFORE_CLUE, '')) : null;
  }
  // When nothing else knows the answer: just a word ("Amendment") or just a clue.
  // The 100 math words and 30 formulas (math-glossary.js).
  const G = window.numoraGlossary, mathWords = new Map(Object.entries(G?.topics || {}).flatMap(([name, list]) => list.map(w => [plain(w.term), { ...w, name }])));
  mathWords.set('standard deviation', mathWords.get('std dev'));
  const formulaOf = new Map((G?.formulas || []).map(f => [plain(f[0]).replace(/ (?:formula|theorem)$/, ''), f]));
  function mathWord(question) {
    const text = String(question || '').trim(), about = text.match(ASK)?.[1] || text;
    const formula = about.match(/^(?:the )?(?:formula|equation|rule) (?:for|of) (.+)$/i)?.[1] || about.match(/^(?:the )?(.+?) (?:formula|theorem)$/i)?.[1];
    if (formula) {
      const key = plain(formula).replace(/^(area|volume|surface area) (?:of )?(?:the |a |an )?(.+)$/, '$2 $1'), row = formulaOf.get(key);
      if (row) return `**${row[0]}**: ${row[1]}`;
    }
    const word = mathWords.get(plain(about));
    return word ? `**${word.term}** (Math): ${word.clue}.\n\nPractice words like this in the **Word quiz**: open **Math vocabulary** in the side menu.` : null;
  }
  const lastTry = question => explain(question) || mathWord(question) || fromClue(question) || (String(question).trim().split(/\s+/).length <= 5 ? explain(`what is ${question}`) : null);

  // ---------- quizzes: everything needed is in Numora's last message ----------
  const NAMES = { science: /\bscience\b/, english: /\benglish\b/, history: /\bhistory\b/, coding: /\b(coding|code|programming)\b/, geography: /\bgeography\b/, art: /\b(art|music)\b/ };
  const quizName = id => (id === 'art' ? 'art' : id);
  function usualLevel() {
    const grade = localStorage.getItem('numoraGrade') || 'Pre-K';
    return /^Grade (6|7|8)$/.test(grade) ? 'm' : /^(Grade (9|10|11|12)|College)$/.test(grade) ? 'h' : 'e';
  }
  function card(q, n, right, old = '') {
    const pool = lessons.filter(l => l.id === q.id && l.level === q.level);
    let lesson, fact;
    do { lesson = shuffle(pool)[0]; fact = shuffle(lesson.facts)[0]; } while (fact[1] === old);
    const choices = shuffle([fact[0], ...shuffle(lesson.facts.filter(f => f[0] !== fact[0])).slice(0, 3).map(f => f[0])]);
    return show(q, n, right, fact[1], choices);
  }
  const LEVEL = { e: 'Elementary', m: 'Middle school', h: 'High school' };
  const show = (q, n, right, clue, choices) => `**${LEVEL[q.level]} ${quizName(q.id)} quiz · Question ${n} of ${LENGTH} · ${right} right**\n\nWhich one matches this clue?\n${cap(clue)}\n\n${choices.map((c, i) => `${LETTERS[i]}) ${c}`).join('\n')}`;
  function current(history) {
    const last = [...(history || [])].reverse().find(m => m.role === 'assistant' && !m.thinking);
    const m = last?.text.match(/\*\*(Elementary|Middle school|High school) (\w+) quiz · Question (\d+) of \d+ · (\d+) right\*\*\n\nWhich one matches this clue\?\n(.+)\n\n((?:[A-D]\) .+\n?)+)/);
    if (!m || !DATA[m[2]]) return null;
    const q = { id: m[2], level: Object.keys(LEVEL).find(k => LEVEL[k] === m[1]), n: Number(m[3]), right: Number(m[4]), choices: m[6].trim().split('\n').map(line => line.slice(3).trim()) };
    q.fact = lessons.filter(l => l.id === q.id && l.level === q.level).flatMap(l => l.facts).find(f => cap(f[1]) === m[5].trim() && q.choices.includes(f[0]));
    return q.fact ? q : null;
  }
  function begin(question) {
    const text = question.toLowerCase().trim();
    if (!/^(?:please |can you |could you |hey |ok |numora )*(?:(?:quiz|test) me\b|(?:(?:give|start|make) (?:me )?(?:an? )?)?(?:\w+ ){0,3}quiz\b)/.test(text) || /^(?:what|how|why|where)\b/.test(text)) return '';
    const id = Object.keys(NAMES).find(name => NAMES[name].test(text));
    if (!id) return '';
    const level = /\b(hard|harder|tricky|high school)\b/.test(text) ? 'h' : /\bmiddle school\b/.test(text) ? 'm' : /\b(easy|easier|simple|elementary)\b/.test(text) ? 'e' : usualLevel();
    return `Let’s go! Type A, B, C or D. Say **stop** to end the quiz.\n\n${card({ id, level }, 1, 0)}`;
  }
  // The exact words first, so names that are nearly the same don't get mixed up.
  const pick = (choices, said) => choices.find(c => c.toLowerCase() === said.toLowerCase()) || (plain(said) && choices.find(c => plain(c) === plain(said)));
  function quizReply(question, history) {
    const started = begin(String(question || ''));
    if (started) return started;
    const q = current(history);
    if (!q) return null;
    const said = String(question).trim();
    if (/^(stop|quit|end|exit|no more|i['’]?m done|done)\b/i.test(said)) return `Quiz stopped. You got **${q.right} of ${q.n - 1}** right. Say **quiz me on ${quizName(q.id)}** to play again!`;
    const skip = /^(skip|next|pass|i don['’]?t know|idk|dunno)\b/i.test(said), letter = said.match(/^(?:is it |i think (?:it['’]?s )?|it['’]?s |answer:? )?([a-d])[).!?\s]*$/i)?.[1];
    const picked = letter ? q.choices[LETTERS.indexOf(letter.toUpperCase())] : pick(q.choices, said.replace(/^(?:is it|i think(?: it['’]?s)?|it['’]?s)\s+/i, ''));
    if (!skip && !picked) {
      // A short reply was probably meant as an answer; a longer one is a new question.
      return said.split(/\s+/).length <= 2 && !/\d|\?$/.test(said) ? `Please type A, B, C or D.\n\n${show(q, q.n, q.right, q.fact[1], q.choices)}` : null;
    }
    const ok = picked === q.fact[0], score = q.right + (ok ? 1 : 0), line = `${ok ? '✓ Right!' : skip ? 'No problem.' : 'Not quite.'} **${q.fact[0]}**: ${q.fact[1]}.`;
    if (q.n < LENGTH) return `${line}\n\n${card(q, q.n + 1, score, q.fact[1])}`;
    return `${line}\n\n**Quiz finished: ${score} of ${LENGTH} right.** ${score === LENGTH ? '🏆 Perfect score!' : score >= 3 ? '🎉 Nice work!' : '💪 Good try! Practice makes it easier.'}\n\nSay **quiz me on ${quizName(q.id)}** for another one.`;
  }

  const normalAnswer = answer;
  answer = (question, history) => {
    const quiz = quizReply(question, history);
    if (quiz) return quiz;
    const known = lessonQuestion(question);
    if (known) return known;
    // "What does erosion mean?" is about the word, not about the average.
    if (/^what (?:does|do) .+ mean\b/i.test(String(question || '').trim())) { const word = explain(question) || mathWord(question); if (word) return word; }
    const usual = normalAnswer(question, history);
    return /^I’m not sure about/.test(usual) ? lastTry(question) || usual : usual;
  };
  const enhanced = window.numoraEnhancedAnswer;
  if (enhanced) window.numoraEnhancedAnswer = (question, history) => lessonQuestion(question) || enhanced(question, history);
  const askGemini = window.askGeminiNumora;
  if (askGemini) window.askGeminiNumora = (question, chat, image) => (!image && quizReply(question, chat?.messages?.slice(0, -2)) ? null : askGemini(question, chat, image));
  window.numoraSubjectsAI = { explain, quizReply, words, lessons };
})();
