// Quizzes inside the chat: "quiz me on fractions", then type each answer.
// Everything a quiz needs is written in Numora's last message, so each chat keeps its own quiz.
(() => {
  if (typeof answer !== 'function') return;
  const LENGTH = 5;
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = list => list[rand(0, list.length - 1)];
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const size = (level, easy, normal, hard) => (level === 'easy' ? easy : level === 'hard' ? hard : normal);

  const MAKERS = {
    addition: l => { const m = size(l, 10, 50, 500); return `${rand(1, m)} + ${rand(1, m)}`; },
    subtraction: l => { const m = size(l, 10, 50, 500), a = rand(2, m); return `${a} − ${rand(1, a)}`; },
    multiplication: (l, table) => { const m = size(l, 5, 10, 20); return `${table || rand(2, m)} × ${rand(2, size(l, 5, 12, 20))}`; },
    division: (l, table) => { const b = table || rand(2, size(l, 5, 10, 15)); return `${b * rand(2, size(l, 5, 10, 15))} ÷ ${b}`; },
    fraction: l => {
      const a = rand(2, size(l, 4, 6, 9)), b = l === 'easy' ? a : rand(2, size(l, 4, 6, 9));
      return `${rand(1, a - 1)}/${a} + ${rand(1, b - 1)}/${b}`;
    },
    percent: l => { const p = pick(size(l, [10, 50], [10, 20, 25, 50], [5, 15, 30, 75])); return `${p}% of ${rand(1, size(l, 5, 10, 20)) * 20}`; }
  };
  const NAMES = [['multiplication', /multipl|times|tables?/], ['division', /divi[ds]/], ['subtraction', /subtract|minus|take ?away/], ['addition', /add|plus|sums?/], ['fraction', /fraction/], ['percent', /percent|%/]];

  // Works out a question this file wrote, as a top and bottom number.
  function workOut(text) {
    let m = text.match(/^(\d+)\/(\d+) \+ (\d+)\/(\d+)$/);
    if (m) { const [a, b, c, d] = m.slice(1).map(Number), top = a * d + c * b, g = gcd(top, b * d); return [top / g, b * d / g]; }
    m = text.match(/^(\d+)% of (\d+)$/);
    if (m) { const g = gcd(m[1] * m[2], 100); return [m[1] * m[2] / g, 100 / g]; }
    m = text.match(/^(\d+) ([+−×÷]) (\d+)$/);
    if (!m) return null;
    const a = Number(m[1]), b = Number(m[3]);
    return [{ '+': a + b, '−': a - b, '×': a * b, '÷': a / b }[m[2]], 1];
  }
  const show = ([top, bottom]) => (bottom === 1 ? String(top) : `${top}/${bottom}`);
  // Reads 12, 1.5, 3/4, 1 3/4, "it's 12" or "x = 12".
  function readAnswer(text) {
    const t = text.toLowerCase().replace(/[−–]/g, '-').replace(/,(?=\d{3}\b)/g, '').replace(/^(?:is it|i think(?: it(?:['’]s| is))?|it(?:['’]s| is)|the answer is|answer[: ]|x\s*=|=)\s*/, '').replace(/[.!?%\s]+$/, '').trim();
    let m = t.match(/^(-?\d+) (\d+)\/(\d+)$/);
    if (m && Number(m[3])) return Number(m[1]) + Number(m[2]) / Number(m[3]);
    m = t.match(/^(-?\d+)\/(\d+)$/);
    if (m && Number(m[2])) return Number(m[1]) / Number(m[2]);
    return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? Number(t) : null;
  }

  function newQuestion(kind, level, table, old = '') {
    let text;
    do { const k = kind === 'mixed' ? pick(['addition', 'subtraction', 'multiplication', 'division']) : kind; text = MAKERS[k](level, table); } while (text === old);
    return text;
  }
  const label = (kind, level, table) => `${level === 'normal' ? '' : `${level} `}${kind}${table ? ` (${table} times table)` : ''} quiz`;
  const ask = (q, n, right) => `**${q.title[0].toUpperCase()}${q.title.slice(1)} · Question ${n} of ${LENGTH} · ${right} right**\n\nWhat is ${newQuestion(q.kind, q.level, q.table, q.text)}?`;
  function current(history) {
    const last = [...(history || [])].reverse().find(m => m.role === 'assistant' && !m.thinking);
    const m = last?.text.match(/\*\*((easy |hard )?(\w+)(?: \((\d+) times table\))? quiz) · Question (\d+) of \d+ · (\d+) right\*\*\s+What is ([^?]+)\?/i);
    if (!m) return null;
    return { title: m[1].toLowerCase(), level: (m[2] || 'normal').trim().toLowerCase(), kind: m[3].toLowerCase(), table: Number(m[4]) || 0, n: Number(m[5]), right: Number(m[6]), text: m[7] };
  }
  function begin(question) {
    const q = question.toLowerCase().trim();
    if (!/^(?:please |can you |could you |hey |ok |numora )*(?:(?:quiz|test) me\b|(?:(?:give|start|make) (?:me )?(?:an? )?)?(?:\w+ ){0,3}quiz\b)/.test(q)) return '';
    const kind = NAMES.find(([, words]) => words.test(q))?.[0] || 'mixed';
    // A quiz on something else, like history, goes to the normal answers.
    if (kind === 'mixed' && !/^(?:please |can you |could you |hey |ok |numora )*(?:(?:quiz|test) me|(?:(?:give|start|make) (?:me )?(?:an? )?)?(?:(?:easy|hard|math|quick|short) ){0,2}quiz)(?: (?:on|with|in))?(?: (?:some|an?))?(?: (?:easy|hard|mixed))?(?: (?:math|maths|numbers|questions|anything|please|now|again))*[.!?]*$/.test(q)) return '';
    const level = /\b(hard|harder|tricky)\b/.test(q) ? 'hard' : /\b(easy|easier|simple)\b/.test(q) ? 'easy' : 'normal';
    const table = /multiplication|division/.test(kind) ? Number(q.match(/\b([2-9]|1[0-2])(?:s|['’]s)?\s*(?:times?|tables?)/)?.[1]) || 0 : 0;
    return `Let’s go! Type each answer. Say **stop** to end the quiz.\n\n${ask({ kind, level, table, title: label(kind, level, table) }, 1, 0)}`;
  }
  function quizReply(question, history) {
    const started = begin(String(question || ''));
    if (started) return started;
    const q = current(history);
    if (!q || !MAKERS[q.kind] && q.kind !== 'mixed') return null;
    const said = String(question).trim();
    if (/^(stop|quit|end|exit|no more|i'?m done|done)\b[^\d]*$/i.test(said)) return `Quiz stopped. You got **${q.right} of ${q.n - 1}** right. Say **quiz me** any time to play again!`;
    const right = workOut(q.text), skip = /^(skip|next|pass|i don['’]?t know|idk|dunno)\b/i.test(said), value = readAnswer(said);
    if (!right || (!skip && value === null)) return null;
    const ok = !skip && Math.abs(value - right[0] / right[1]) < 1e-9, score = q.right + (ok ? 1 : 0);
    const line = ok ? `✓ Right! ${q.text} = **${show(right)}**.` : `${skip ? 'No problem.' : 'Not quite.'} ${q.text} = **${show(right)}**.`;
    if (q.n < LENGTH) return `${line}\n\n${ask(q, q.n + 1, score)}`;
    const cheer = score === LENGTH ? '🏆 Perfect score!' : score >= 3 ? '🎉 Nice work!' : '💪 Good try! Practice makes it easier.';
    return `${line}\n\n**Quiz finished: ${score} of ${LENGTH} right.** ${cheer}\n\nSay **quiz me** for another one, or try **hard ${q.kind === 'mixed' ? 'math' : q.kind} quiz**.`;
  }

  const normalAnswer = answer;
  answer = (question, history) => quizReply(question, history) || normalAnswer(question, history);
  // Quizzes don't need Gemini, so they never use any of its allowance.
  const askGemini = window.askGeminiNumora;
  if (askGemini) window.askGeminiNumora = (question, chat, image) => (!image && quizReply(question, chat?.messages?.slice(0, -2)) ? null : askGemini(question, chat, image));
  window.numoraQuiz = { quizReply, workOut, readAnswer };
})();
