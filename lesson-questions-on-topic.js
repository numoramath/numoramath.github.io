// Questions that match the lesson title. all-grade-question-variation.js picks a
// question by looking for words inside the title, so many lessons used to get an
// unrelated one ("Classify triangles" asked about straight angles, "Compound
// interest" asked a sum). Lessons listed here use their own generator; every other
// lesson still uses the shared one.
(function () {
  const base = window.gradeLessonQuestion;
  if (typeof base !== 'function') return;
  const byLesson = {};
  const on = (titles, make) => titles.split('; ').forEach(title => { byLesson[title.toLowerCase()] = make; });
  const s = count => (count === 1 ? '' : 's');
  const row = i => Math.floor(i / 5);

  /* ---------- Pre-K ---------- */
  const PICTURES = ['🍎', '⭐', '🐟', '🌸', '🚗', '🎈', '🐥', '🍪', '⚽', '🦋'];
  const countPictures = most => i => {
    const n = 1 + (i * 3 + Math.floor(i / 10)) % most;
    return [`Count them: ${PICTURES[i % 10].repeat(n)} How many are there?`, n, `Point to each one as you count. There ${n === 1 ? 'is' : 'are'} ${n}.`];
  };
  on('Count to 5', countPictures(5));
  on('Counting to 10; Counting objects', countPictures(10));
  on('Count to 20', i => { const n = 10 + i % 10; return [`What number comes after ${n}?`, n + 1, `Count forward one: ${n}, then ${n + 1}.`]; });
  on('Numbers before and after', i => { const n = 2 + i % 17; return i % 2 ? [`What number comes just before ${n}?`, n - 1, `Count back one from ${n} to get ${n - 1}.`] : [`What number comes just after ${n}?`, n + 1, `Count forward one from ${n} to get ${n + 1}.`]; });
  on('Make groups of objects', i => { const n = 2 + i % 10, more = 1 + i % 3; return [`A group needs ${n + more} blocks. You have ${n}. How many more blocks do you need?`, more, `Count up from ${n} to ${n + more}: that is ${more} more.`]; });
  on('Inside and outside', i => { const all = 4 + i % 10, inside = 1 + i % 3; return [`There are ${all} ducks. ${inside} ${inside === 1 ? 'is' : 'are'} inside the pond. The rest are outside. How many are outside?`, all - inside, `Take away the ducks inside: ${all} − ${inside} = ${all - inside}.`]; });
  on('Left and right', i => { const start = 4 + i % 10, move = 1 + i % 3; return i % 2 ? [`You are at ${start} on a number line. Move ${move} step${s(move)} to the left. Where are you?`, start - move, `Left means smaller numbers: ${start} − ${move} = ${start - move}.`] : [`You are at ${start} on a number line. Move ${move} step${s(move)} to the right. Where are you?`, start + move, `Right means bigger numbers: ${start} + ${move} = ${start + move}.`]; });
  on('Sorting objects', i => { const a = 2 + i % 5, b = 1 + row(i); return [`A box has ${a} apples and ${b} ball${s(b)}. You put only the apples in a basket. How many things are in the basket?`, a, `Only the apples go in the basket, and there are ${a}.`]; });
  on('Sort by color; Colors and sorting', i => { const a = 2 + i % 5, b = 1 + row(i); return [`There are ${a} red blocks and ${b} blue block${s(b)}. You sort them by color. How many are in the red group?`, a, `The red group has every red block: ${a}.`]; });
  on('Sort by size', i => { const n = 2 + i % 10; return [`Sort from smallest to biggest: ${n + 3}, ${n}, ${n + 1}. Which number is first?`, n, `${n} is the smallest, so it goes first.`]; });

  /* ---------- Kindergarten ---------- */
  on('Count to 100', i => { const n = 9 + (i * 9) % 90; return [`What number comes after ${n}?`, n + 1, `Count forward one: ${n}, then ${n + 1}.`]; });
  on('Addition within 10', i => { const a = 1 + i % 5, b = 1 + row(i); return [`What is ${a} + ${b}?`, a + b, `Start at ${a} and count up ${b}: ${a + b}.`]; });
  on('Addition stories', i => { const a = 1 + i % 5, b = 1 + row(i); return [`You have ${a} toy${s(a)}. A friend gives you ${b} more. How many toys do you have now?`, a + b, `Put them together: ${a} + ${b} = ${a + b}.`]; });
  on('Subtraction within 10', i => { const a = 10 - i % 5, b = 1 + row(i); return [`What is ${a} − ${b}?`, a - b, `Start at ${a} and count back ${b}: ${a - b}.`]; });
  on('Count by 2s', i => { const n = 2 * (1 + i); return [`Count by 2s: ${n}, ${n + 2}, ${n + 4}, ?`, n + 6, `Add 2 each time: ${n + 4} + 2 = ${n + 6}.`]; });
  on('Count by 5s', i => { const n = 5 * (1 + i); return [`Count by 5s: ${n}, ${n + 5}, ${n + 10}, ?`, n + 15, `Add 5 each time: ${n + 10} + 5 = ${n + 15}.`]; });
  on('Compose numbers to 10', i => { const n = i % 10; return [`What number goes with ${n} to make 10?`, 10 - n, `${n} + ${10 - n} = 10.`]; });
  on('More and fewer', i => { const a = 3 + i, d = 1 + i % 4; return [`Sam has ${a + d} shells. Mia has ${a} shells. How many fewer shells does Mia have?`, d, `${a + d} − ${a} = ${d}.`]; });
  on('Measure with blocks', i => { const a = 4 + i, d = 1 + i % 4; return [`A pencil is ${a + d} blocks long. A crayon is ${a} blocks long. How many blocks longer is the pencil?`, d, `${a + d} − ${a} = ${d} block${s(d)}.`]; });
  on('Missing numbers', i => { const n = 1 + i; return [`What number is missing: ${n}, ${n + 1}, ?, ${n + 3}`, n + 2, `Count in order: ${n}, ${n + 1}, ${n + 2}, ${n + 3}.`]; });
  on('Compare lengths; Length measurement', i => { const a = 8 + i, d = 2 + i % 5; return [`A ribbon is ${a} cm long and a string is ${a - d} cm long. How many cm longer is the ribbon?`, d, `Subtract the lengths: ${a} − ${a - d} = ${d} cm.`]; });

  /* ---------- Grade 1 ---------- */
  on('Add within 20; Addition within 20', i => { const a = 5 + i % 10, b = 2 + i % 4; return [`What is ${a} + ${b}?`, a + b, `Start at ${a} and count up ${b}: ${a + b}.`]; });
  on('Subtract within 20; Subtraction within 20', i => { const a = 20 - i % 10, b = 3 + i % 7; return [`What is ${a} − ${b}?`, a - b, `Start at ${a} and count back ${b}: ${a - b}.`]; });
  on('Solve addition stories', i => { const a = 5 + i % 10, b = 2 + i % 4; return [`${a} birds are in a tree. ${b} more birds land. How many birds are there now?`, a + b, `Add the birds: ${a} + ${b} = ${a + b}.`]; });
  on('Tens and ones', i => { const n = 21 + i * 4; return i % 2 ? [`How many ones are in the ones place of ${n}?`, n % 10, `${n} is ${Math.floor(n / 10)} tens and ${n % 10} ones.`] : [`How many tens are in ${n}?`, Math.floor(n / 10), `${n} is ${Math.floor(n / 10)} tens and ${n % 10} ones.`]; });
  on('Time to the hour', i => { const h = 1 + i % 11, more = 1 + i % 3, end = (h + more - 1) % 12 + 1; return [`It is ${h}:00. What time will it be in ${more} hour${s(more)}? Write it like 4:00.`, `${end}:00`, `Count ${more} hour${s(more)} forward from ${h}:00 to ${end}:00.`]; });
  on('Time to the half hour', i => { const h = 1 + i % 11; return i % 2 ? [`It is ${h}:30. What time will it be in 30 minutes? Write it like 4:00.`, `${h + 1}:00`, `30 minutes after ${h}:30 is the next hour, ${h + 1}:00.`] : [`It is ${h}:00. What time will it be in 30 minutes? Write it like 4:30.`, `${h}:30`, `Half an hour after ${h}:00 is ${h}:30.`]; });
  on('Shapes and fractions; Fractions of shapes; Fractions on shapes', i => { const parts = 4 + i % 10, shaded = 1 + i % 3; return [`A shape is split into ${parts} equal parts. ${shaded} part${s(shaded)} ${shaded === 1 ? 'is' : 'are'} shaded. What fraction is shaded? Write it like 1/2.`, `${shaded}/${parts}`, `${shaded} of the ${parts} equal parts ${shaded === 1 ? 'is' : 'are'} shaded, so the fraction is ${shaded}/${parts}.`]; });
  on('Equal groups', i => { const g = 2 + i % 4, n = 2 + i % 5; return [`There are ${g} bags with ${n} marbles in each bag. How many marbles are there?`, g * n, `Add ${n} a total of ${g} times: ${Array(g).fill(n).join(' + ')} = ${g * n}.`]; });
  on('Data and charts', i => { const a = 3 + i, b = 2 + i % 5; return [`A chart shows ${a} cats and ${b} dogs. How many pets are on the chart?`, a + b, `Add both rows: ${a} + ${b} = ${a + b}.`]; });

  /* ---------- Grade 2 ---------- */
  on('Add within 1,000', i => { const a = 215 + i * 23, b = 134 + i * 11; return [`What is ${a} + ${b}?`, a + b, `Add the ones, then the tens, then the hundreds: ${a + b}.`]; });
  on('Subtract within 1,000', i => { const a = 940 - i * 17, b = 215 + i * 13; return [`What is ${a} − ${b}?`, a - b, `Subtract the ones, then the tens, then the hundreds: ${a - b}.`]; });
  on('Hundreds tens and ones', i => { const h = 1 + i % 9, t = 1 + i % 7, o = 1 + (i * 2) % 9; return [`What number has ${h} hundred${s(h)}, ${t} ten${s(t)} and ${o} one${s(o)}?`, h * 100 + t * 10 + o, `${h * 100} + ${t * 10} + ${o} = ${h * 100 + t * 10 + o}.`]; });
  on('Arrays and multiplication', i => { const r = 2 + i % 4, c = 2 + i % 5; return [`An array has ${r} rows with ${c} dots in each row. How many dots are there?`, r * c, `${r} rows of ${c} is ${r} × ${c} = ${r * c}.`]; });
  on('Repeated addition', i => { const n = 2 + i % 10, times = 3 + Math.floor(i / 10); return [`What is ${Array(times).fill(n).join(' + ')}?`, n * times, `${times} groups of ${n} make ${n * times}.`]; });
  on('Measure in centimeters', i => { const a = 1 + i % 6, len = 4 + i; return [`A leaf starts at ${a} cm on a ruler and ends at ${a + len} cm. How many cm long is it?`, len, `Subtract the start from the end: ${a + len} − ${a} = ${len} cm.`]; });
  on('Money word problems', i => { const a = 20 + i * 2, b = 5 + i % 9; return [`Leo has $${a}. He buys a book for $${b}. How many dollars does he have left?`, a - b, `$${a} − $${b} = $${a - b}.`]; });

  /* ---------- Grade 3 ---------- */
  on('Multi-digit addition', i => { const a = 234 + i * 17, b = 128 + i * 9; return [`What is ${a} + ${b}?`, a + b, `Line up the digits and add each place: ${a + b}.`]; });
  on('Multiply by 10', i => { const n = 3 + i; return [`What is ${n} × 10?`, n * 10, `Each digit moves one place to the left: ${n * 10}.`]; });
  on('Divide with remainders', i => { const d = 3 + i % 6, times = 4 + i, rest = 1 + i % (d - 1), n = d * times + rest; return [`What is the remainder when ${n} is divided by ${d}?`, rest, `${d} × ${times} = ${d * times}, and ${n} − ${d * times} = ${rest}.`]; });
  on('Compare fractions', i => { const d = 5 + i, a = 1 + i % 3; return [`Which fraction is greater: ${a}/${d} or ${a + 1}/${d}?`, `${a + 1}/${d}`, `The parts are the same size, and ${a + 1} parts is more than ${a}.`]; });
  on('Fractions of a set', i => { const d = 2 + i % 4, k = 3 + i; return [`There are ${d * k} stickers. 1/${d} of them are gold. How many are gold?`, k, `Divide by ${d}: ${d * k} ÷ ${d} = ${k}.`]; });
  on('Round to the nearest 10', i => { const n = 23 + i * 7, r = Math.round(n / 10) * 10; return [`Round ${n} to the nearest 10.`, r, `The ones digit is ${n % 10}, so round ${n % 10 >= 5 ? 'up' : 'down'} to ${r}.`]; });
  on('Perimeter word problems', i => { const l = 6 + i, w = 3 + i % 4; return [`A garden is ${l} m long and ${w} m wide. How many meters of fence go all the way around it?`, 2 * (l + w), `Add all four sides: ${l} + ${w} + ${l} + ${w} = ${2 * (l + w)}.`]; });
  on('Line plots with fractions', i => { const n = 2 * (1 + i); return [`A line plot shows ${n} pieces of string that are each 1/2 inch long. How many inches long are they altogether?`, n / 2, `Two halves make 1 inch, so ${n} halves make ${n / 2}.`]; });
  on('Multi-step addition stories', i => { const a = 14 + i, b = 9 + i % 6, c = 5 + i % 4; return [`A shop sells ${a} cups on Monday, ${b} on Tuesday and ${c} on Wednesday. How many cups is that?`, a + b + c, `${a} + ${b} = ${a + b}, then ${a + b} + ${c} = ${a + b + c}.`]; });

  /* ---------- Grade 4 ---------- */
  const SYMMETRY = [['a square', 4], ['a rectangle that is not a square', 2], ['an equilateral triangle', 3], ['a regular pentagon', 5], ['a regular hexagon', 6], ['an isosceles triangle with only 2 equal sides', 1], ['a regular octagon', 8], ['a regular heptagon (7 sides)', 7], ['a regular nonagon (9 sides)', 9], ['a regular decagon (10 sides)', 10]];
  on('Symmetry; Lines of symmetry', i => { const [shape, n] = SYMMETRY[i % 10]; return [`How many lines of symmetry does ${shape} have?`, n, `You can fold it in half so both sides match in ${n} way${s(n)}.`]; });
  on('Multiply by two-digit numbers', i => { const a = 23 + i * 3, b = 12 + i; return [`What is ${a} × ${b}?`, a * b, `${a} × ${b - b % 10} = ${a * (b - b % 10)} and ${a} × ${b % 10} = ${a * (b % 10)}. Add them: ${a * b}.`]; });
  on('Compare decimals', i => { const tenths = 3 + i % 6, big = (tenths / 10).toFixed(1), small = ((tenths * 10 - 1 - i % 9) / 100).toFixed(2); return [`Which decimal is greater: ${small} or ${big}?`, big, `${big} is the same as ${big}0, which is more than ${small}.`]; });
  const PRIMES = [5, 7, 11, 13, 17, 19, 23];
  on('Add fractions with like denominators', i => { const d = PRIMES[i % 7], a = 1 + i % 2, b = 1 + Math.floor(i / 7) % 2; return [`What is ${a}/${d} + ${b}/${d}? Write it like 3/5.`, `${a + b}/${d}`, `Keep the denominator and add the tops: ${a} + ${b} = ${a + b}, so ${a + b}/${d}.`]; });
  on('Subtract fractions', i => { const d = PRIMES[i % 7], a = 3 + i % 2, b = 1 + Math.floor(i / 7) % 2; return [`What is ${a}/${d} − ${b}/${d}? Write it like 3/5.`, `${a - b}/${d}`, `Keep the denominator and subtract the tops: ${a} − ${b} = ${a - b}, so ${a - b}/${d}.`]; });
  on('Classify triangles', i => {
    const kind = i % 3, a = kind === 2 ? 50 + i : 30 + i, c = kind === 0 ? 90 : kind === 1 ? 100 + i : 70 - i, type = ['right', 'obtuse', 'acute'][kind];
    return [`A triangle has angles ${a}°, ${180 - a - c}° and ${c}°. Is it acute, right or obtuse?`, type, ['One angle is exactly 90°, so it is right.', `${c}° is more than 90°, so it is obtuse.`, 'Every angle is less than 90°, so it is acute.'][kind]];
  });
  on('Multi-step word problems', i => { const g = 3 + i % 5, n = 6 + i, used = 2 + i % 7; return [`There are ${g} boxes with ${n} pens in each. ${used} pens are used. How many pens are left?`, g * n - used, `${g} × ${n} = ${g * n}, then ${g * n} − ${used} = ${g * n - used}.`]; });

  /* ---------- Grade 5 ---------- */
  on('Decimal operations', i => { const a = 56 + i * 3, b = 14 + i; return [`What is ${(a / 10).toFixed(1)} − ${(b / 10).toFixed(1)}?`, ((a - b) / 10).toFixed(1), 'Line up the decimal points, then subtract.']; });
  on('Order of operations', i => { const a = 3 + i, b = 2 + i % 4, c = 3 + i % 5; return [`What is ${a} + ${b} × ${c}?`, a + b * c, `Multiply first: ${b} × ${c} = ${b * c}. Then ${a} + ${b * c} = ${a + b * c}.`]; });
  on('Order of operations with parentheses', i => { const a = 3 + i, b = 2 + i % 4, c = 3 + i % 5; return [`What is (${a} + ${b}) × ${c}?`, (a + b) * c, `Parentheses first: ${a} + ${b} = ${a + b}. Then ${a + b} × ${c} = ${(a + b) * c}.`]; });
  on('Multiply decimals', i => { const a = 12 + i, b = 2 + i % 6; return [`What is ${(a / 10).toFixed(1)} × ${(b / 10).toFixed(1)}?`, (a * b / 100).toFixed(2), `${a} × ${b} = ${a * b}. Two decimal places in total gives ${(a * b / 100).toFixed(2)}.`]; });
  on('Divide decimals', i => { const n = 11 + i, d = 2 + i % 5; return [`What is ${(n * d / 10).toFixed(1)} ÷ ${d}?`, (n / 10).toFixed(1), `${(n / 10).toFixed(1)} × ${d} = ${(n * d / 10).toFixed(1)}.`]; });
  const COPRIME = [[2, 3], [2, 5], [3, 4], [3, 5], [2, 7], [4, 5], [3, 7], [5, 6], [2, 9], [3, 8]];
  on('Add unlike fractions', i => { const [a, b] = COPRIME[i % 10]; return [`What is 1/${a} + 1/${b}? Write it like 3/5.`, `${a + b}/${a * b}`, `Use ${a * b} as the common denominator: ${b}/${a * b} + ${a}/${a * b} = ${a + b}/${a * b}.`]; });
  const EXACT = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [7, 10], [3, 20], [6, 25]];
  on('Convert fractions and decimals', i => { const [a, b] = EXACT[i % 10]; return [`Write ${a}/${b} as a decimal.`, a / b, `Divide the top by the bottom: ${a} ÷ ${b} = ${a / b}.`]; });
  on('Volume of rectangular prisms', i => { const l = 3 + i, w = 2 + i % 4, h = 2 + i % 3; return [`A box is ${l} cm long, ${w} cm wide and ${h} cm tall. What is its volume in cubic cm?`, l * w * h, `Volume = length × width × height = ${l} × ${w} × ${h} = ${l * w * h}.`]; });

  const QUADRILATERALS = [
    ['4 equal sides and 4 right angles', 'square', 'trapezoid'], ['exactly one pair of parallel sides', 'trapezoid', 'rectangle'],
    ['4 right angles, but its sides are not all equal', 'rectangle', 'square'], ['4 equal sides, but no right angles', 'rhombus', 'square'],
    ['2 pairs of parallel sides, no right angles, and sides that are not all equal', 'parallelogram', 'rhombus'], ['sides 5, 5, 5, 5 and angles 90°, 90°, 90°, 90°', 'square', 'rhombus'],
    ['sides 3, 7, 3, 7 and angles 90°, 90°, 90°, 90°', 'rectangle', 'parallelogram without right angles'], ['sides 6, 6, 6, 6 and angles 60°, 120°, 60°, 120°', 'rhombus', 'rectangle'],
    ['sides 4, 9, 4, 9 and angles 70°, 110°, 70°, 110°', 'parallelogram', 'rectangle'], ['a top and bottom that are parallel, and left and right sides that are not', 'trapezoid', 'parallelogram']
  ];
  on('Classify quadrilaterals', i => { const [clue, name, other] = QUADRILATERALS[i % 10]; return [`A shape has ${clue}. Is it a ${i % 2 ? `${name} or a ${other}` : `${other} or a ${name}`}?`, name, `A four-sided shape like this is a ${name}.`]; });

  /* ---------- Grade 6 ---------- */
  on('Ratios & rates', i => { const a = 2 + i % 3, b = 3 + i % 4, k = 2 + i; return [`For every ${a} red beads there are ${b} blue beads. There are ${a * k} red beads. How many blue beads are there?`, b * k, `${a * k} ÷ ${a} = ${k} groups, and ${k} × ${b} = ${b * k}.`]; });
  on('Area of triangles', i => { const b = 4 + 2 * i, h = 3 + i % 6; return [`A triangle has base ${b} and height ${h}. What is its area?`, b * h / 2, `Area = base × height ÷ 2 = ${b} × ${h} ÷ 2 = ${b * h / 2}.`]; });
  on('Divide fractions', i => { const b = 2 + i % 4, k = 2 + i % 5; return [`What is 1/${b} ÷ 1/${b * k}?`, k, `Flip the second fraction and multiply: 1/${b} × ${b * k} = ${k}.`]; });
  on('Unit rates', i => { const n = 2 + i % 6, each = 3 + i; return [`${n} notebooks cost $${n * each}. How many dollars does 1 notebook cost?`, each, `Divide by ${n}: $${n * each} ÷ ${n} = $${each}.`]; });
  const PAIRS = [[12, 18], [8, 12], [15, 25], [9, 12], [16, 24], [14, 21], [20, 30], [18, 27], [10, 15], [24, 36]];
  const gcf = (a, b) => (b ? gcf(b, a % b) : a);
  on('Greatest common factor', i => { const [a, b] = PAIRS[i % 10], g = gcf(a, b); return [`What is the greatest common factor of ${a} and ${b}?`, g, `${g} is the largest number that divides both ${a} and ${b}.`]; });
  on('Least common multiple', i => { const [a, b] = PAIRS[i % 10], m = a * b / gcf(a, b); return [`What is the least common multiple of ${a} and ${b}?`, m, `${m} is the first number in both the ${a} times table and the ${b} times table.`]; });
  on('Integer operations', i => { const a = 3 + i, b = 5 + i % 7; return i % 2 ? [`What is -${a} × ${b}?`, -a * b, `A negative times a positive is negative: -${a * b}.`] : [`What is -${a} + ${b}?`, b - a, `Start at -${a} and move ${b} to the right: ${b - a}.`]; });
  on('Statistical measures', i => { const m = 10 + i; return [`What is the median of ${m + 7}, ${m - 3}, ${m}, ${m + 2}, ${m - 6}?`, m, `In order: ${m - 6}, ${m - 3}, ${m}, ${m + 2}, ${m + 7}. The middle one is ${m}.`]; });
  on('Convert units in ratios', i => { const n = 3 + i; return i % 2 ? [`1 meter is 100 centimeters. How many centimeters are in ${n} meters?`, n * 100, `${n} × 100 = ${n * 100}.`] : [`1 foot is 12 inches. How many inches are in ${n} feet?`, n * 12, `${n} × 12 = ${n * 12}.`]; });
  on('Evaluate expressions', i => { const m = 2 + i % 5, x = 3 + i, c = 1 + i % 7; return [`What is ${m}x + ${c} when x = ${x}?`, m * x + c, `Put ${x} in for x: ${m} × ${x} + ${c} = ${m * x + c}.`]; });
  on('Solve one-step equations', i => { const x = 4 + i, a = 3 + i % 6; return i % 2 ? [`Solve ${a}x = ${a * x}. What is x?`, x, `Divide both sides by ${a}: x = ${x}.`] : [`Solve x + ${a} = ${x + a}. What is x?`, x, `Subtract ${a} from both sides: x = ${x}.`]; });

  /* ---------- Grade 7 ---------- */
  on('Proportional relationships', i => { const a = 2 + i % 3, k = 3 + i % 5, x = 5 + i; return [`y is proportional to x. When x = ${a}, y = ${a * k}. What is y when x = ${x}?`, k * x, `y ÷ x = ${k}, so y = ${k} × ${x} = ${k * x}.`]; });
  on('Rational numbers', i => { const a = 15 + i; return [`Which number is greater: ${(-(a + 6) / 10).toFixed(1)} or ${(-a / 10).toFixed(1)}?`, (-a / 10).toFixed(1), `${(-a / 10).toFixed(1)} is closer to zero, so it is greater.`]; });
  on('Add rational numbers', i => { const a = 11 + i * 3, b = 4 + i; return [`What is ${(-a / 10).toFixed(1)} + ${(b / 10).toFixed(1)}?`, ((b - a) / 10).toFixed(1), `The signs are different, so subtract the sizes and keep the sign of the bigger one: ${((b - a) / 10).toFixed(1)}.`]; });
  on('Multiply and divide rational numbers', i => { const a = 2 + i; return [`What is -${a} × 1.5?`, (-a * 1.5).toFixed(1), `${a} × 1.5 = ${(a * 1.5).toFixed(1)}, and a negative times a positive is negative.`]; });
  on('Percent change', i => { const from = 20 * (1 + i % 5), p = 5 + 5 * i, to = from + from * p / 100; return [`A price goes up from $${from} to $${to}. What is the percent increase?`, p, `The change is $${to - from}. ${to - from} ÷ ${from} = ${p / 100}, which is ${p}%.`]; });
  on('Proportional graphs', i => { const k = 2 + i, x = 2 + i % 4; return [`A line goes through (0, 0) and (${x}, ${k * x}). What is y when x = 1?`, k, `y ÷ x = ${k * x} ÷ ${x} = ${k}.`]; });
  on('Constant of proportionality', i => { const k = 3 + i, x = 2 + i % 5; return [`In y = kx, y = ${k * x} when x = ${x}. What is k?`, k, `k = y ÷ x = ${k * x} ÷ ${x} = ${k}.`]; });
  on('Scale factor', i => { const side = 3 + i, f = 2 + i % 5; return [`A side that is ${side} cm long becomes ${side * f} cm long in an enlarged copy. What is the scale factor?`, f, `${side * f} ÷ ${side} = ${f}.`]; });
  on('Circle area and circumference', i => { const r = 2 + i; return i % 2 ? [`A circle has radius ${r}. Using π ≈ 3.14, what is its circumference to 2 decimal places?`, (6.28 * r).toFixed(2), `Circumference = 2πr ≈ 2 × 3.14 × ${r} = ${(6.28 * r).toFixed(2)}.`] : [`A circle has radius ${r}. Using π ≈ 3.14, what is its area to 2 decimal places?`, (3.14 * r * r).toFixed(2), `Area = πr² ≈ 3.14 × ${r * r} = ${(3.14 * r * r).toFixed(2)}.`]; });
  on('Random samples', i => { const k = 3 + i % 15; return [`In a random sample of 20 students, ${k} walk to school. The school has 200 students. About how many walk to school?`, k * 10, `200 is 10 times 20, so 10 × ${k} = ${k * 10}.`]; });
  on('Sampling', i => { const k = 1 + i; return [`A factory checks 50 lamps and finds ${k} broken. About how many would be broken out of 500 lamps?`, k * 10, `500 is 10 times 50, so 10 × ${k} = ${k * 10}.`]; });
  on('Multi-step percent problems', i => { const p = 50 + 10 * i; return [`A $${p} jacket is 20% off. Then 10% tax is added. What is the final price in dollars?`, (p * 0.88).toFixed(2), `20% off: $${(p * 0.8).toFixed(2)}. Add 10%: $${(p * 0.8).toFixed(2)} × 1.1 = $${(p * 0.88).toFixed(2)}.`]; });

  /* ---------- Grade 8 ---------- */
  const evaluateFunction = i => { const m = 2 + i % 5, c = 1 + i % 7, x = 2 + i; return [`If f(x) = ${m}x + ${c}, what is f(${x})?`, m * x + c, `Put ${x} in for x: ${m} × ${x} + ${c} = ${m * x + c}.`]; };
  on('Functions; Function notation; Functions & graphs', evaluateFunction);
  const sumAndDifference = i => { const x = 7 + i, y = 2 + i % 4; return [`x + y = ${x + y} and x − y = ${x - y}. What is x?`, x, `Add the equations: 2x = ${2 * x}, so x = ${x}.`]; };
  on('Systems of equations; Matrix systems', sumAndDifference);
  on('Solve systems by substitution', i => { const x = 2 + i, m = 2 + i % 3; return [`y = ${m}x and x + y = ${x * (m + 1)}. What is x?`, x, `Replace y with ${m}x: ${m + 1}x = ${x * (m + 1)}, so x = ${x}.`]; });
  on('Slope from two points', i => { const m = 2 + i % 5, dx = 2 + i % 3, x = 1 + i, y = 3 + i % 4; return [`What is the slope of the line through (${x}, ${y}) and (${x + dx}, ${y + m * dx})?`, m, `Slope = change in y ÷ change in x = ${m * dx} ÷ ${dx} = ${m}.`]; });
  on('Graph a line', i => { const m = 2 + i % 4, c = 1 + i; return [`The graph of y = ${m}x + ${c} crosses the y-axis. What is y there?`, c, `On the y-axis x = 0, so y = ${c}.`]; });
  on('Compare functions', i => { const a = 2 + i, b = i % 2 ? a - 1 : a + 3; return [`Function A is y = ${a}x + 1. Function B is y = ${b}x + 9. Which one grows faster, A or B?`, a > b ? 'A' : 'B', `Compare the slopes: ${a} and ${b}. The bigger slope grows faster.`]; });
  on('Scientific notation', i => { const m = 12 + i * 3, p = 3 + i % 4; return [`Write ${m / 10} × 10^${p} as an ordinary number.`, m * 10 ** (p - 1), `Move the decimal point ${p} places to the right: ${m * 10 ** (p - 1)}.`]; });
  on('Translations and reflections', i => { const x = 1 + i, y = 3 + i % 6, a = 2 + i % 5; return i % 2 ? [`Reflect (${x}, ${y}) over the y-axis. What is the new x-coordinate?`, -x, `Reflecting over the y-axis changes the sign of x: ${-x}.`] : [`Move (${x}, ${y}) right ${a}. What is the new x-coordinate?`, x + a, `Moving right adds to x: ${x} + ${a} = ${x + a}.`]; });
  on('Volume of cylinders', i => { const r = 2 + i % 5, h = 3 + i, v = (3.14 * r * r * h).toFixed(2); return [`A cylinder has radius ${r} and height ${h}. Using π ≈ 3.14, what is its volume to 2 decimal places?`, v, `Volume = πr²h ≈ 3.14 × ${r * r} × ${h} = ${v}.`]; });
  on('Volume and cones', i => { const r = 2 + i % 5, k = 1 + i, v = (3.14 * r * r * k).toFixed(2); return [`A cone has radius ${r} and height ${3 * k}. Using π ≈ 3.14, what is its volume to 2 decimal places?`, v, `Volume = πr²h ÷ 3 ≈ 3.14 × ${r * r} × ${3 * k} ÷ 3 = ${v}.`]; });
  on('Bivariate data patterns', i => { const m = 2 + i % 5, y = 10 + i, d = 2 + i % 3; return [`In a data set, y goes up by ${m} each time x goes up by 1. When x = 4, y = ${y}. What is y when x = ${4 + d}?`, y + m * d, `x goes up ${d}, so y goes up ${m} × ${d} = ${m * d}: ${y + m * d}.`]; });

  /* ---------- Grade 9 ---------- */
  on('Linear functions', i => { const m = 2 + i % 5, c = 3 + i, x = 3 + i % 4; return [`A linear function starts at ${c} when x = 0 and goes up ${m} for each step of x. What is its value when x = ${x}?`, m * x + c, `${c} + ${m} × ${x} = ${m * x + c}.`]; });
  on('Solve systems by graphing', i => { const x = 2 + i, a = 1 + i % 4; return [`The lines y = x + ${a} and y = -x + ${2 * x + a} cross at one point. What is its x-coordinate?`, x, `Set them equal: 2x = ${2 * x}, so x = ${x}.`]; });
  on('Factor quadratic expressions', i => { const a = 2 + i, b = 3 + i % 4; return [`x² + ${a + b}x + ${a * b} = (x + ${a})(x + ?). What number is missing?`, b, `The two numbers add to ${a + b} and multiply to ${a * b}: ${a} and ${b}.`]; });
  on('Simplify radicals', i => { const k = 2 + i, n = [2, 3, 5][i % 3]; return [`√${k * k * n} = ?√${n}. What number goes in front?`, k, `${k * k * n} = ${k * k} × ${n}, and √${k * k} = ${k}.`]; });
  on('Slope-intercept form', i => { const m = 2 + i, c = 1 + i % 8; return [`What is the slope of y = ${m}x + ${c}?`, m, `In y = mx + b, the slope is the number with x: ${m}.`]; });
  on('Exponential growth', i => { const p = 5 + i, t = 2 + i % 4; return [`There are ${p} cells and the number doubles every hour. How many are there after ${t} hours?`, p * 2 ** t, `${p} × 2^${t} = ${p} × ${2 ** t} = ${p * 2 ** t}.`]; });
  on('Triangle congruence', i => { const a = 40 + 2 * i, b = 55 + i; return [`Triangle ABC is congruent to triangle DEF. Angle A is ${a}° and angle B is ${b}°. How many degrees is angle F?`, 180 - a - b, `Angle F matches angle C: 180 − ${a} − ${b} = ${180 - a - b}.`]; });
  on('Compound inequalities', i => { const a = 2 + i, b = a + 4 + i % 5; return [`How many whole numbers x make ${a} < x < ${b} true?`, b - a - 1, `Count from ${a + 1} to ${b - 1}: ${b - a - 1} numbers.`]; });

  on('Two-way frequency tables', i => { const all = 30 + i, yes = 12 + i % 7; return [`In a two-way table, the Grade 9 row has a total of ${all} students. ${yes} of them ride the bus. How many Grade 9 students do not ride the bus?`, all - yes, `Subtract from the row total: ${all} − ${yes} = ${all - yes}.`]; });

  /* ---------- Grade 10 ---------- */
  on('Right triangle trigonometry', i => { const o = 3 + i, h = o + 2 + i % 4, r = (o / h).toFixed(2); return [`In a right triangle, the side opposite angle A is ${o} and the hypotenuse is ${h}. What is sin A to 2 decimal places?`, r, `sin A = opposite ÷ hypotenuse = ${o} ÷ ${h} ≈ ${r}.`]; });
  on('Sine cosine and tangent', i => { const o = 3 + i, a = 4 + i % 3, r = (o / a).toFixed(2); return [`In a right triangle, the side opposite angle A is ${o} and the side next to it is ${a}. What is tan A to 2 decimal places?`, r, `tan A = opposite ÷ adjacent = ${o} ÷ ${a} ≈ ${r}.`]; });
  on('Rational expressions', i => { const a = 2 + i, x = a + 1 + i % 4; return [`What is (x² − ${a * a}) ÷ (x − ${a}) when x = ${x}?`, x + a, `x² − ${a * a} = (x − ${a})(x + ${a}), so it simplifies to x + ${a} = ${x + a}.`]; });
  on('Complete the square', i => { const k = 2 + i; return [`What number makes x² + ${2 * k}x + ? a perfect square?`, k * k, `Half of ${2 * k} is ${k}, and ${k}² = ${k * k}.`]; });
  on('Rational exponents', i => { const k = 3 + i; return i % 2 ? [`What is ${k ** 3}^(1/3)?`, k, `The power 1/3 means cube root: ${k}³ = ${k ** 3}.`] : [`What is ${k * k}^(1/2)?`, k, `The power 1/2 means square root: ${k}² = ${k * k}.`]; });
  on('Law of sines', i => { const a = 4 + i; return [`In a triangle, angle A = 30°, angle B = 90° and side a = ${a}. Use a/sin A = b/sin B. What is side b?`, 2 * a, `${a} ÷ sin 30° = ${a} ÷ 0.5 = ${2 * a}, and sin 90° = 1.`]; });
  on('Proofs with parallel lines', i => { const x = 50 + 3 * i; return i % 2 ? [`Two parallel lines are cut by a transversal. One angle is ${x}°. How many degrees is its alternate interior angle?`, x, 'Alternate interior angles are equal when the lines are parallel.'] : [`Two parallel lines are cut by a transversal. One interior angle is ${x}°. How many degrees is the other interior angle on the same side?`, 180 - x, `Same-side interior angles add to 180°: 180 − ${x} = ${180 - x}.`]; });
  on('Conditional probability; Conditional probability tables', i => { const k = 3 + i % 15; return [`20 students play a sport. ${k} of those 20 also play music. A student who plays a sport is picked. What is the probability they play music, to 2 decimal places?`, (k / 20).toFixed(2), `Look only at the 20 who play a sport: ${k} ÷ 20 = ${(k / 20).toFixed(2)}.`]; });
  on('Geometric sequences', i => { const a = 2 + i, r = 2 + i % 2; return [`What comes next: ${a}, ${a * r}, ${a * r * r}, ?`, a * r ** 3, `Multiply by ${r} each time: ${a * r * r} × ${r} = ${a * r ** 3}.`]; });
  on('Transformations of functions; Function transformations', i => { const h = 1 + i, k = 2 + i % 6; return i % 2 ? [`What is the x-coordinate of the vertex of y = (x − ${h})² + ${k}?`, h, `The graph of y = x² moved right ${h}.`] : [`What is the y-coordinate of the vertex of y = (x − ${h})² + ${k}?`, k, `The graph of y = x² moved up ${k}.`]; });

  /* ---------- Grade 11 ---------- */
  on('Trigonometric functions', i => { const a = 2 + i; return [`What is the greatest value of y = ${a} sin(x)?`, a, `sin(x) is never more than 1, so the greatest value is ${a} × 1 = ${a}.`]; });
  const UNIT_CIRCLE = [['cos 0°', 1], ['sin 90°', 1], ['cos 180°', -1], ['sin 270°', -1], ['sin 30°', 0.5], ['cos 60°', 0.5], ['sin 150°', 0.5], ['cos 120°', -0.5], ['sin 210°', -0.5], ['sin 180°', 0]];
  on('Unit circle values', i => { const [name, v] = UNIT_CIRCLE[i % 10]; return [`On the unit circle, what is ${name}? Use a decimal if you need one.`, v, `Cosine is the x-coordinate and sine is the y-coordinate of the point, so ${name} = ${v}.`]; });
  on('Polynomial zeros', i => { const a = 1 + i, b = a + 2 + i % 3; return [`What is the larger zero of (x − ${a})(x − ${b})?`, b, `It equals 0 when x = ${a} or x = ${b}. The larger is ${b}.`]; });
  on('Conic graph features', i => { const r = 3 + i, h = 1 + i % 5; return [`What is the radius of the circle (x − ${h})² + y² = ${r * r}?`, r, `The right side is the radius squared: √${r * r} = ${r}.`]; });
  on('Limits from graphs', i => { const l = 3 + i, a = 1 + i % 5; return [`On a graph, y gets closer to ${l} from both sides as x gets closer to ${a}. What is the limit as x → ${a}?`, l, `Both sides approach the same height, so the limit is ${l}.`]; });
  on('Permutations and combinations', i => { const n = 4 + i; return i % 2 ? [`How many ways can you choose a team of 2 from ${n} people?`, n * (n - 1) / 2, `Order does not matter: ${n} × ${n - 1} ÷ 2 = ${n * (n - 1) / 2}.`] : [`How many ways can ${n} runners take 1st and 2nd place?`, n * (n - 1), `Order matters: ${n} × ${n - 1} = ${n * (n - 1)}.`]; });
  on('Confidence intervals', i => { const m = 40 + i, e = 2 + i % 5; return [`A sample mean is ${m} and the margin of error is ${e}. What is the upper end of the confidence interval?`, m + e, `Mean + margin = ${m} + ${e} = ${m + e}.`]; });
  on('Logarithm properties', i => { const a = 2 + i, b = 3 + i % 4; return [`What is log₂(2^${a} × 2^${b})?`, a + b, `The log of a product is a sum: ${a} + ${b} = ${a + b}.`]; });
  on('Solve exponential equations', i => { const b = 2 + i % 3, p = 2 + i % 7; return [`Solve ${b}^x = ${b ** p}. What is x?`, p, `${b}^${p} = ${b ** p}, so x = ${p}.`]; });

  /* ---------- Grade 12 ---------- */
  on('Parametric equations', i => { const a = 2 + i % 4, b = 1 + i, t = 3 + i % 5; return [`x = ${a}t + ${b} and y = t². What is x when t = ${t}?`, a * t + b, `Put ${t} in for t: ${a} × ${t} + ${b} = ${a * t + b}.`]; });
  on('Area under a curve', i => { const b = 2 + i; return [`What is the area under y = 2x from x = 0 to x = ${b}?`, b * b, `∫ 2x dx = x². From 0 to ${b} that is ${b}² = ${b * b}.`]; });
  on('Vector operations', i => { const a = 2 + i, b = 3 + i % 5, c = 4 + i % 3; return [`What is the first number of (${a}, ${b}) + (${c}, 6)?`, a + c, `Add the first numbers: ${a} + ${c} = ${a + c}.`]; });
  on('Normal distributions', i => { const m = 50 + i, d = 3 + i % 4; return [`A normal distribution has mean ${m} and standard deviation ${d}. What value is 2 standard deviations above the mean?`, m + 2 * d, `${m} + 2 × ${d} = ${m + 2 * d}.`]; });
  on('Compound interest', i => { const p = 100 + 50 * i, v = (p * 1.21).toFixed(2); return [`$${p} earns 10% interest each year, compounded yearly. How many dollars is it worth after 2 years?`, v, `${p} × 1.1 × 1.1 = ${v}.`]; });
  on('Linear programming', i => { const a = 2 + i % 4, b = 3 + i % 3, w = 5 + i, h = 4 + i % 5, best = Math.max(a * w, b * h); return [`P = ${a}x + ${b}y. The corner points are (0, 0), (${w}, 0) and (0, ${h}). What is the greatest value of P?`, best, `Try each corner: 0, ${a * w} and ${b * h}. The greatest is ${best}.`]; });
  on('Power rule derivatives', i => { const c = 2 + i; return [`If f(x) = ${c}x³, what is f′(2)?`, 12 * c, `f′(x) = ${3 * c}x², so f′(2) = ${3 * c} × 4 = ${12 * c}.`]; });
  on('Derivative applications', i => { const c = 1 + i, t = 2 + i % 5; return [`A car’s position is s(t) = t² + ${c}t. What is its velocity when t = ${t}?`, 2 * t + c, `Velocity is s′(t) = 2t + ${c}, so 2 × ${t} + ${c} = ${2 * t + c}.`]; });

  /* ---------- College ---------- */
  on('Differential equations', i => { const k = 2 + i % 5, c = 1 + i, x = 2 + i % 4; return [`dy/dx = ${k} and y(0) = ${c}. What is y(${x})?`, k * x + c, `Integrate: y = ${k}x + ${c}, so y(${x}) = ${k * x + c}.`]; });
  on('Differential equation models', i => { const k = 3 + i % 5, c = 20 + i, t = 2 + i % 4; return [`A tank fills so that dV/dt = ${k} liters per minute. It starts with ${c} liters. How many liters are in it after ${t} minutes?`, k * t + c, `V = ${k}t + ${c} = ${k} × ${t} + ${c} = ${k * t + c}.`]; });
  on('Chain rule derivatives', i => { const a = 1 + i, x = 2 + i % 4; return [`If f(x) = (x + ${a})², what is f′(${x})?`, 2 * (x + a), `f′(x) = 2(x + ${a}), so f′(${x}) = 2 × ${x + a} = ${2 * (x + a)}.`]; });
  on('Integration by substitution', i => { const a = 1 + i, x = 2 + i % 4; return [`To find ∫ 2x(x² + ${a})³ dx, let u = x² + ${a}. What is u when x = ${x}?`, x * x + a, `u = ${x}² + ${a} = ${x * x + a}.`]; });
  on('Series convergence', i => { const a = 3 + i; return [`An infinite geometric series starts at ${a} and each term is half of the one before. What does it add up to?`, 2 * a, `Sum = first term ÷ (1 − ratio) = ${a} ÷ 0.5 = ${2 * a}.`]; });
  on('Eigenvalues and eigenvectors', i => { const a = 2 + i, b = a + 1 + i % 4; return [`A 2 × 2 matrix has ${a} and ${b} on its diagonal and zeros everywhere else. What is its larger eigenvalue?`, b, `The eigenvalues of a diagonal matrix are its diagonal numbers: ${a} and ${b}.`]; });
  on('Bayesian probability', i => { const k = 3 + i % 15; return [`A filter flags 20 emails and ${k} of them are really spam. If an email is flagged, what is the probability it is spam, to 2 decimal places?`, (k / 20).toFixed(2), `P(spam | flagged) = ${k} ÷ 20 = ${(k / 20).toFixed(2)}.`]; });
  on('Hypothesis testing', i => { const z = (1 + i) / 2; return [`The claimed mean is 50, the sample mean is ${50 + 2 * z} and the standard error is 2. What is the z-score?`, z, `z = (${50 + 2 * z} − 50) ÷ 2 = ${z}.`]; });

  /* ---------- Graphs, grids and clocks ---------- */
  // An X for each pencil, above its length. All the numbers come from i, so the 20 questions stay the same.
  const linePlot = far => i => {
    const from = 3 + i % 6, counts = [2 + i % 3, 5 + row(i), 1 + (i * 2) % 4], [a, b, c] = counts, marks = counts.map((n, k) => `${from + k} ${'✕'.repeat(n)}`).join(', '), plot = `This line plot shows pencil lengths in cm: ${marks}.`;
    const kinds = [
      [`How many pencils are ${from + 1} cm long?`, b, `Count the marks next to ${from + 1}: ${b}.`],
      ['How many pencils are on the line plot?', a + b + c, `Count every mark: ${a} + ${b} + ${c} = ${a + b + c}.`],
      [`How many more pencils are ${from + 1} cm long than ${from} cm long?`, b - a, `Subtract the marks: ${b} − ${a} = ${b - a}.`],
      far ? [`How many pencils are longer than ${from} cm?`, b + c, `Add the marks after ${from}: ${b} + ${c} = ${b + c}.`] : ['Which length has the most marks?', from + 1, `The most marks are next to ${from + 1}.`]
    ];
    const [ask, answer, why] = kinds[i % 4];
    return [`${plot} ${ask}`, answer, why];
  };
  on('Line plots', linePlot(false));
  on('Interpret line plots', linePlot(true));
  const grid = negative => i => {
    const x = (2 + i % 9) * (negative && i % 3 === 1 ? -1 : 1), y = (3 + (i * 2) % 7) * (negative && Math.floor(i / 4) % 2 ? -1 : 1), far = 2 + i % 5;
    const kinds = [
      [`Point P is (${x}, ${y}). What is its x-coordinate?`, x, `In an ordered pair (x, y), the first number is the x-coordinate: ${x}.`],
      [`Point P is (${x}, ${y}). What is its y-coordinate?`, y, `In an ordered pair (x, y), the second number is the y-coordinate: ${y}.`],
      [`Point P is (${x}, ${y}) and point Q is (${x + far}, ${y}). How many units apart are they?`, far, `The y-coordinates match, so subtract the x-coordinates: ${far} units.`],
      negative ? [`Point P is (${x}, ${y}). Which quadrant is it in? Write 1, 2, 3 or 4.`, x > 0 ? (y > 0 ? 1 : 4) : (y > 0 ? 2 : 3), `x is ${x > 0 ? 'positive' : 'negative'} and y is ${y > 0 ? 'positive' : 'negative'}, so it is quadrant ${x > 0 ? (y > 0 ? 1 : 4) : (y > 0 ? 2 : 3)}.`]
        : [`Start at (0, 0). Go ${x} units right and ${y} units up. What is the y-coordinate now?`, y, `Going up changes the y-coordinate, so it is ${y}.`]
    ];
    return kinds[i % 4];
  };
  on('Coordinate plane; Coordinate grid practice', grid(false));
  on('Data displays', i => {
    const a = 3 + i % 8, b = a + 2 + i % 3, c = b + 1 + i % 4, d = c + 2, e = d + 3 + i % 5, data = `The data set is ${a}, ${b}, ${c}, ${d}, ${e}.`;
    if (i % 4 === 3) return [`On a box plot, the box goes from ${b} to ${d} and the whiskers go from ${a} to ${e}. What is the interquartile range?`, d - b, `Subtract the ends of the box: ${d} − ${b} = ${d - b}.`];
    return [[`${data} What is its range?`, e - a, `Range = biggest − smallest: ${e} − ${a} = ${e - a}.`], [`${data} What is its median?`, c, `The median is the middle number: ${c}.`], [`${data} What is its greatest value?`, e, `The greatest value is where the right whisker of a box plot ends: ${e}.`]][i % 4];
  });
  on('Time to the minute', i => {
    const h = 1 + i % 10, from = 3 + (i * 7) % 50, more = 8 + (i * 5) % 37, end = h * 60 + from + more, clock = (hour, minute) => `${hour}:${String(minute).padStart(2, '0')}`;
    return [`How many minutes pass from ${clock(h, from)} to ${clock(Math.floor(end / 60), end % 60)}?`, more, `Count the minutes between the two times: ${more} minutes.`];
  });

  /* ---------- lessons that used to repeat one number in every question ---------- */
  const spread = (i, start, size, step) => start + (i * step) % size;
  const divide = (low, size, step) => i => { const d = spread(i, 2, 8, 3), n = spread(i, low, size, step); return [`What is ${d * n} ÷ ${d}?`, n, `${d} × ${n} = ${d * n}, so ${d * n} ÷ ${d} = ${n}.`]; };
  on('Division basics', divide(2, 11, 4));
  on('Long division; Divide by one-digit numbers', divide(12, 23, 7));

  const PARTS = [[1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [1, 3], [3, 5], [1, 4], [4, 5], [3, 8]];
  const common = (a, b) => (b ? common(b, a % b) : a);
  const lowest = (top, bottom) => { const by = common(top, bottom); return bottom === by ? String(top / by) : `${top / by}/${bottom / by}`; };
  // Two fractions with different denominators, a new pair for each i.
  const pair = i => { const first = PARTS[i % 10]; let at = i * 3 + 1 + row(i) * 2; while (PARTS[at % 10][1] === first[1]) at++; return [...first, ...PARTS[at % 10]]; };
  const like = answer => (answer.includes('/') ? ' Write it like 3/5.' : '');
  const simpler = (top, bottom) => (lowest(top, bottom) === `${top}/${bottom}` ? '' : ` In simplest form, ${top}/${bottom} = ${lowest(top, bottom)}.`);
  const timesParts = i => { const [a, b, c, d] = pair(i), answer = lowest(a * c, b * d); return [`What is ${a}/${b} × ${c}/${d}?${like(answer)}`, answer, `Multiply the tops and multiply the bottoms: ${a} × ${c} = ${a * c} and ${b} × ${d} = ${b * d}.${simpler(a * c, b * d)}`]; };
  const addParts = i => { const [a, b, c, d] = pair(i), bottom = b * d / common(b, d), x = a * bottom / b, y = c * bottom / d, answer = lowest(x + y, bottom); return [`What is ${a}/${b} + ${c}/${d}?${like(answer)}`, answer, `Use ${bottom} as the common denominator: ${x}/${bottom} + ${y}/${bottom} = ${x + y}/${bottom}.${simpler(x + y, bottom)}`]; };
  on('Multiply fractions', timesParts);
  on('Add unlike fractions', addParts);
  on('Operations with fractions', i => (i % 2 ? addParts(i) : timesParts(i)));
  on('Divide fractions', i => { const [a, b, c, d] = pair(i), answer = lowest(a * d, b * c); return [`What is ${a}/${b} ÷ ${c}/${d}?${like(answer)}`, answer, `Flip the second fraction and multiply: ${a}/${b} × ${d}/${c} = ${a * d}/${b * c}.${simpler(a * d, b * c)}`]; });

  on('Expressions', i => { const m = spread(i, 2, 8, 3), x = spread(i, 2, 9, 4), c = spread(i, 1, 10, 7); return [`Evaluate ${m}x + ${c} when x = ${x}`, m * x + c, `Put ${x} in place of x: ${m} × ${x} + ${c} = ${m * x + c}.`]; });
  const twoStep = i => { const m = spread(i, 2, 8, 3), x = spread(i, 2, 11, 4), c = spread(i, 1, 9, 5), minus = i % 2, end = minus ? m * x - c : m * x + c; return [`If ${m}x ${minus ? '−' : '+'} ${c} = ${end}, what is x?`, x, `${minus ? `Add ${c} to` : `Subtract ${c} from`} both sides: ${m}x = ${m * x}. Then divide by ${m}: x = ${x}.`]; };
  on('Expressions and equations; Solve two-step equations; Linear equations', twoStep);
  on('Solve linear equations', i => { if (i % 2 === 0) return twoStep(i); const less = 2 + i % 3, m = less + 2 + i % 5, x = spread(i, 2, 11, 4), c = spread(i, 1, 9, 5), end = (m - less) * x + c; return [`If ${m}x + ${c} = ${less}x + ${end}, what is x?`, x, `Take ${less}x from both sides: ${m - less}x + ${c} = ${end}. Then ${m - less}x = ${end - c}, so x = ${x}.`]; });
  on('Multiply and divide rational numbers', i => {
    const a = 2 + i % 9, b = [1.5, 2.5, 0.5, 3.5][i % 4], show = v => String(Number(v.toFixed(2)));
    if (i % 3 === 0) return [`What is -${a} × ${b}?`, show(-a * b), `${a} × ${b} = ${show(a * b)}, and a negative times a positive is negative.`];
    if (i % 3 === 1) return [`What is -${a} × -${b}?`, show(a * b), `${a} × ${b} = ${show(a * b)}, and a negative times a negative is positive.`];
    const d = 2 + i % 7; return [`What is -${a * d} ÷ ${d}?`, -a, `${a * d} ÷ ${d} = ${a}, and a negative divided by a positive is negative.`];
  });
  on('Transformations', i => {
    const x = spread(i, 2, 9, 4), y = spread(i, 1, 10, 7), move = 2 + i % 5;
    return [[`Rotate point (${x}, ${y}) 90° counterclockwise around the origin. What is the new x-coordinate?`, -y, `A 90° counterclockwise turn changes (x, y) to (−y, x), so the new x-coordinate is −${y}.`],
      [`Reflect (${x}, ${y}) over the x-axis. What is the new y-coordinate?`, -y, `A flip across the x-axis changes the sign of y: −${y}.`],
      [`Reflect (${x}, ${y}) over the y-axis. What is the new x-coordinate?`, -x, `A flip across the y-axis changes the sign of x: −${x}.`],
      [`Move (${x}, ${y}) right ${move}. What is the new x-coordinate?`, x + move, `Moving right adds to x: ${x} + ${move} = ${x + move}.`]][i % 4];
  });
  on('Compare functions', i => { const a = spread(i, 2, 9, 4), b = i % 2 ? Math.max(1, a - 1 - i % 3) : a + 1 + i % 4, c = 1 + i % 6, d = 9 - i % 7; return [`Function A is y = ${a}x + ${c}. Function B is y = ${b}x + ${d}. Which one grows faster, A or B?`, a > b ? 'A' : 'B', `Compare the slopes: ${a} and ${b}. The bigger slope grows faster.`]; });
  on('Polynomials; Polynomial operations', i => { const a = spread(i, 2, 7, 3), b = spread(i, 2, 5, 2), c = spread(i, 1, 9, 4), d = 1 + i % 4, x = 2 + i % 4, total = a * x + c + b * x - d; return [`Evaluate (${a}x + ${c}) + (${b}x − ${d}) when x = ${x}`, total, `Combine like terms: ${a + b}x${c === d ? '' : ` ${c > d ? '+' : '−'} ${Math.abs(c - d)}`}. With x = ${x}, that is ${total}.`]; });
  on('Modeling with functions; Applied modeling; Regression models; Regression lines', i => { const m = spread(i, 2, 8, 3), c = spread(i, 1, 9, 5), x = spread(i, 3, 10, 7); return [`A linear model is y = ${m}x + ${c}. What value does it predict when x = ${x}?`, m * x + c, `Put ${x} in place of x: y = ${m} × ${x} + ${c} = ${m * x + c}.`]; });
  on('Limits', i => { const m = spread(i, 2, 7, 3), c = spread(i, 1, 9, 5), x = spread(i, 1, 8, 3); return [`What is lim x→${x} of (${m}x + ${c})?`, m * x + c, `The line has no breaks, so put ${x} in place of x: ${m} × ${x} + ${c} = ${m * x + c}.`]; });
  on('Conic sections', i => { const a = 4 + i, b = 2 + i % 2, h = 1 + i % 6; return i % 2 ? [`What is the radius of the circle (x − ${h})² + y² = ${a * a}?`, a, `The right side is the radius squared: √${a * a} = ${a}.`] : [`For the ellipse x²/${a * a} + y²/${b * b} = 1, what is the positive x-coordinate of a vertex?`, a, `The x-radius is √${a * a} = ${a}, so the positive x-coordinate is ${a}.`]; });
  on('Optimization', i => { const peak = 2 + i, top = spread(i, 5, 13, 5); return [`The function f(x) = −(x − ${peak})² + ${top} has its maximum at what x-value?`, peak, `The squared part is never less than 0, so f is biggest when x − ${peak} = 0. That is x = ${peak}.`]; });
  on('Vector operations', i => { const a = spread(i, 2, 9, 4), b = spread(i, 1, 8, 3), c = 3 + i % 4, d = 2 + i % 5, second = i % 2; return [`What is the ${second ? 'second' : 'first'} number of (${a}, ${b}) + (${c}, ${d})?`, second ? b + d : a + c, second ? `Add the second numbers: ${b} + ${d} = ${b + d}.` : `Add the first numbers: ${a} + ${c} = ${a + c}.`]; });
  on('Hypothesis testing', i => { const mean = 40 + (i * 15) % 100, error = 2 + i % 3, z = (1 + i % 8) / 2; return [`The claimed mean is ${mean}, the sample mean is ${mean + error * z} and the standard error is ${error}. What is the z-score?`, z, `z = (${mean + error * z} − ${mean}) ÷ ${error} = ${z}.`]; });

  // Lessons that share a title across grades but need a different level.
  const byGrade = {
    'Grade 2|number patterns': i => { const a = 4 + i, d = 2 + i % 4; return [`What comes next: ${a}, ${a + d}, ${a + 2 * d}, ?`, a + 3 * d, `Add ${d} each time: ${a + 2 * d} + ${d} = ${a + 3 * d}.`]; },
    'Grade 6|coordinate plane': grid(true),
    'Grade 7|inequalities': i => { const a = 3 + i % 5, b = 12 + i; return [`What is the smallest whole number x that makes x + ${a} > ${b} true?`, b - a + 1, `x must be more than ${b} − ${a} = ${b - a}, so the smallest is ${b - a + 1}.`]; },
    'Grade 9|inequalities': i => { const m = 2 + i % 4, c = 1 + i % 6, x = 4 + i; return [`What is the greatest whole number x that makes ${m}x + ${c} < ${m * x + c} true?`, x - 1, `Subtract ${c} and divide by ${m}: x < ${x}, so the greatest is ${x - 1}.`]; }
  };

  window.gradeLessonQuestion = function (grade, lessonName, questionNumber) {
    const lesson = String(lessonName || '').trim().toLowerCase();
    const make = byGrade[`${grade}|${lesson}`] || byLesson[lesson];
    if (!make) return base(grade, lessonName, questionNumber);
    const [prompt, answer, explanation] = make(Math.abs(Math.floor(Number(questionNumber) || 0)) % 20);
    return { prompt, answer: String(answer), explanation, a: 0, b: 0 };
  };
})();
