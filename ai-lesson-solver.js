/* Numora AI knows how to work out the questions from Numora's own lessons, with any numbers in them.
   Each line of KINDS is [the question, how to solve it]. In the question:
     #  a number      @  any word      (s)  may be missing      a . or ? can be any sign
   The solver gets the numbers in order and returns [answer, step, step, ...], or null when they don't fit. */
(() => {
  if (typeof answer !== 'function') return;
  const n = value => String(Number(value.toFixed(6))).replace('-', '−');
  const two = value => value.toFixed(2).replace('-', '−');
  const many = (count, word) => `${n(count)} ${word}${count === 1 ? '' : 's'}`;
  const paren = value => (value < 0 ? `(${n(value)})` : n(value));
  const sum = (a, b) => `${n(a)} + ${paren(b)} = ${n(a + b)}`, minus = (a, b) => `${n(a)} − ${paren(b)} = ${n(a - b)}`;
  const times = (a, b) => `${n(a)} × ${paren(b)} = ${n(a * b)}`, over = (a, b) => `${n(a)} ÷ ${paren(b)} = ${n(a / b)}`;
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const SIDES = { triangle: 3, square: 4, rectangle: 4, pentagon: 5, hexagon: 6, heptagon: 7, octagon: 8, nonagon: 9, decagon: 10 };
  const SUPER = { '²': 2, '³': 3 }, SUB = { '₂': 2, '₃': 3, '₅': 5, '₁₀': 10 };
  const clock = minutes => `${Math.floor((minutes / 60 + 11) % 12) + 1}:${String(((minutes % 60) + 60) % 60).padStart(2, '0')}`;
  const rad = degrees => degrees * Math.PI / 180;
  const add = (a, b) => [n(a + b), `Put the amounts together: ${sum(a, b)}.`];
  const take = (a, b) => (a < b ? null : [n(a - b), `Take the second number away from the first: ${minus(a, b)}.`]);
  const apart = (a, b) => [n(Math.abs(a - b)), `Subtract to see how far apart they are: ${minus(Math.max(a, b), Math.min(a, b))}.`];
  // y = mx + b at some x. The sign before b can be + or −.
  const line = (m, sign, b, x) => { const c = sign === '-' ? -b : b; return [n(m * x + c), `Put ${n(x)} in for the letter: ${n(m)} × ${paren(x)} ${c < 0 ? '−' : '+'} ${n(Math.abs(c))}.`, `Multiply first: ${times(m, x)}. Then ${sum(m * x, c)}.`]; };
  const next = (a, b, c) => (b - a === c - b ? [n(c + b - a), `The numbers change by ${n(b - a)} each time.`, sum(c, b - a) + '.']
    : a && b && Math.abs(b / a - c / b) < 1e-9 ? [n(c * b / a), `Each number is ${n(b / a)} times the one before.`, times(c, b / a) + '.'] : null);
  const angle3 = (a, b) => (a + b < 180 ? [n(180 - a - b), 'The angles in a triangle add up to 180°.', `180 − ${n(a)} − ${n(b)} = ${n(180 - a - b)}.`] : null);
  const systems = (total, gap) => [n((total + gap) / 2), 'Add the two equations. The y parts cancel out.', `2x = ${n(total + gap)}, so x = ${n((total + gap) / 2)}.`];
  const trig = name => (a, b) => (b ? [two(a / b), `${{ sin: 'Sine is opposite ÷ hypotenuse', cos: 'Cosine is next to ÷ hypotenuse', tan: 'Tangent is opposite ÷ next to' }[name]}.`, `${n(a)} ÷ ${n(b)} ≈ ${two(a / b)}.`] : null);
  const picture = (count, name) => { const sides = SIDES[name.toLowerCase().replace(/s$/, '')]; return sides ? [n(count * sides), `One ${name.replace(/s$/, '')} has ${sides} sides.`, times(count, sides) + '.'] : null; };
  const fraction = (up, down) => { const g = gcd(up, down); return `${up}/${down}` + (g > 1 ? `, which is the same as ${up / g}/${down / g}` : ''); };

  const KINDS = [
    // The Word problem workshop
    ['charges # (?:plus|and) # (?:per|for each|for every|a|an) @\\..*(?:costs?|is|was|paid|pays) #\\. how (?:many|far)', (start, each, total) => (each && total >= start ? [n((total - start) / each), `Take away the starting cost: ${minus(total, start)}.`, `Divide by the cost of each one: ${over(total - start, each)}.`] : null)],
    ['there (?:are|were) # @(?: @)?\\. # (?:of them )?(?:float|fly|flew|run|ran|roll|fall|fell|go|went|drive|swim|swam|walk|hop|melt|break|broke|pop|leave|left|are|were|get|got)\\w*(?: @)?\\. how many (?:are|were) left', take],
    ['there (?:are|were) # @(?: @)?\\. # (?:more )?(?:@ )?(?:fly in|come|came|join|joined|arrive|arrived|are added|show up)\\w*(?: @)*\\. how many', add],
    ['(?:has|have|are|were) # @ and # @\\. how many (?:people|animals|pets|things|toys|pieces|(?:@ )?(?:in all|in total|altogether))', add],
    ['costs? #(?: each)? and (?:i|you|we|they|he|she|@) (?:have|has) #\\. how many .*buy', (cost, money) => (cost > 0 && money >= 0 ? [n(Math.floor(money / cost)), `See how many times ${n(cost)} fits into ${n(money)}: ${over(money, cost).replace(/ = .*/, '')}.`, `${n(Math.floor(money / cost))} × ${n(cost)} = ${n(Math.floor(money / cost) * cost)}${money % cost ? `, with ${n(money - Math.floor(money / cost) * cost)} left over` : ''}.`] : null)],
    ['uses? # @(?: of @)? for (?:one|1|each) @\\. how many .* for # @', (a, b) => [n(a * b), `Each one needs ${n(a)}, so multiply: ${times(a, b)}.`]],
    ['number (?:plus|increased by) # (?:equals|is) #', (a, b) => [n(b - a), `Write it as x + ${n(a)} = ${n(b)}.`, `Undo the adding: ${minus(b, a)}.`]],
    ['number (?:minus|decreased by) # (?:equals|is) #', (a, b) => [n(a + b), `Write it as x − ${n(a)} = ${n(b)}.`, `Undo the taking away: ${sum(b, a)}.`]],
    ['number (?:times|multiplied by) # (?:equals|is) #', (a, b) => (a ? [n(b / a), `Write it as ${n(a)}x = ${n(b)}.`, `Undo the multiplying: ${over(b, a)}.`] : null)],
    ['number divided by # (?:equals|is) #', (a, b) => (a ? [n(a * b), `Write it as x ÷ ${n(a)} = ${n(b)}.`, `Undo the dividing: ${times(b, a)}.`] : null)],
    ['#% (?:discount|off).* (?:off|on) an? # @\\. how (?:many dollars|much)(?: money)? (?:are|is|do you|did you) save', (p, cost) => [n(cost * p / 100), `Find ${n(p)}% of ${n(cost)}.`, `${n(cost)} × ${n(p)} ÷ 100 = ${n(cost * p / 100)}.`]],
    ['values #, #, #,? and one more value x\\. its mean is #', (a, b, c, mean) => [n(4 * mean - a - b - c), `The 4 numbers must add up to 4 × ${n(mean)} = ${n(4 * mean)}.`, `The ones you know add up to ${n(a + b + c)}.`, minus(4 * mean, a + b + c) + '.']],
    ['f\\(t\\) = t²\\. what is the (?:instantaneous )?rate of change when t = #', a => [n(2 * a), 'The derivative of t² is 2t.', times(2, a) + '.']],
    ['what number is # in binary', a => (/^[01]+$/.test(String(a)) ? [n(parseInt(String(a), 2)), 'From the right, the places are worth 1, 2, 4, 8, and so on.', `Add the places that have a 1: ${[...String(a)].map((d, i, all) => (d === '1' ? 2 ** (all.length - 1 - i) : 0)).filter(Boolean).join(' + ') || 0} = ${parseInt(String(a), 2)}.`] : null)],
    // Counting, comparing and patterns
    ['pictures? has # (@)\\. how many sides', picture],
    ['number comes? (?:right |just )?after #', a => [n(a + 1), `Count forward one: ${sum(a, 1)}.`]],
    ['number comes? (?:right |just )?before #', a => [n(a - 1), `Count back one: ${minus(a, 1)}.`]],
    ['there are # @\\. # (?:is|are) (?:inside|in) .*rest .*how many', take],
    ['(?:at|starts at) # on (?:a|the) number line.* (?:move|hop)s? # .*(?:right|forward)', (a, b) => [n(a + b), `Right means bigger numbers: ${sum(a, b)}.`]],
    ['(?:at|starts at) # on (?:a|the) number line.* (?:move|hop)s? # .*(?:left|back)', (a, b) => [n(a - b), `Left means smaller numbers: ${minus(a, b)}.`]],
    ['starts at # and moves # steps? to the right', (a, b) => [n(a + b), `Right means bigger numbers: ${sum(a, b)}.`]],
    ['total of #\\. one part is #\\. what is the (?:missing|other) part', take],
    ['gives? (?:you|me|him|her|them|@) # more.* how many', null],
    ['shows # @ and # @\\. how many more', apart],
    ['shows? # @ and # @\\. how many', add],
    ['(?:next|count by #s):? #, #, #,? ?(?:\\?|_|$|what)', (step, a, b, c) => (c === undefined ? null : next(a, b, c))],
    ['(?:number is )?missing:? #, #, \\?, #', (a, b, c) => (c - b === 2 * (b - a) ? [n(2 * b - a), `The numbers go up by ${n(b - a)} each time.`, sum(b, b - a) + '.'] : null)],
    ['number goes with # to make #', (a, b) => [n(b - a), `Find what is left: ${minus(b, a)}.`]],
    ['has # @ and # @\\. you put only the .* how many', a => [n(a), `Only those go in, and there are ${n(a)}.`]],
    ['are # (@) blocks? and # (@) blocks?\\. .*in the (@) group', (a, one, b, two, ask) => { const at = { [one]: a, [two]: b }[ask]; return at === undefined ? null : [n(at), `The ${ask} group has every ${ask} block: ${n(at)}.`]; }],
    ['is # @ long(?: and|\\.) (?:another|an? @) is # @ long\\. how (?:many|much)', apart],
    ['which (?:number|decimal) is (greater|bigger|larger|smaller|less):? # or #', (word, a, b) => (a === b ? null : [n(/small|less/.test(word) ? Math.min(a, b) : Math.max(a, b)), 'On a number line, the bigger number is farther to the right.', `${n(Math.max(a, b))} is to the right of ${n(Math.min(a, b))}.`])],
    // Places, time and money
    ['in #, what is the value of the (@) digit', (a, place) => { const at = { ones: 0, tens: 1, hundreds: 2, thousands: 3, tenths: -1, hundredths: -2 }[place.toLowerCase()]; if (at === undefined) return null; const digit = Math.floor(Math.round(a * 100) / 100 / 10 ** at + 1e-9) % 10; return [n(digit * 10 ** at), `The digit in the ${place} place is ${digit}.`, `It is worth ${times(digit, 10 ** at)}.`]; }],
    ['how many tens are in #', a => [n(Math.floor(a / 10)), `${over(a, 10)}, so there are ${many(Math.floor(a / 10), 'whole ten')}.`]],
    ['ones are in the ones place of #', a => [n(a % 10), `The ones digit is the last digit of ${n(a)}.`]],
    ['has # hundreds?, # tens?,? and # ones?', (h, t, o) => [n(h * 100 + t * 10 + o), `${n(h * 100)} + ${n(t * 10)} + ${n(o)} = ${n(h * 100 + t * 10 + o)}.`]],
    ['how many minutes (?:pass |are there )?(?:from|between) #:# (?:to|and) #:#', (h1, m1, h2, m2) => { const from = h1 * 60 + m1; let to = h2 * 60 + m2; if (to < from) to += 720; return [n(to - from), `From ${clock(from)} to ${clock(to)} is ${many(Math.floor((to - from) / 60), 'hour')} and ${many((to - from) % 60, 'minute')}.`, `That makes ${many(to - from, 'minute')}.`]; }],
    ['it is #:#\\. what time .* in # (hour|minute)s?', (h, m, more, unit) => [clock(h * 60 + m + more * (unit === 'hour' ? 60 : 1)), `Count ${many(more, unit)} forward from ${clock(h * 60 + m)}.`]],
    ['# quarters? and # dimes?.* how many cents', (q, d) => [n(q * 25 + d * 10), `Quarters: ${times(q, 25)} cents.`, `Dimes: ${times(d, 10)} cents.`, `Together: ${sum(q * 25, d * 10)} cents.`]],
    ['how many even numbers .* from 1 (?:through|to) #', a => [n(Math.floor(a / 2)), 'Every second number is even, so divide by 2.', `${over(a, 2)}${a % 2 ? ', and only the whole pairs count' : ''}.`]],
    // Word problems
    ['# birds? (?:is|are) in a tree\\. # more', add],
    ['# @ have # @ each\\. then # more', (a, b, c) => [n(a * b + c), `Multiply first: ${times(a, b)}.`, `Then add: ${sum(a * b, c)}.`]],
    ['are # @ with # @ in each\\. # @ (?:is|are) (?:used|taken|gone|eaten|sold|broken)', (a, b, c) => [n(a * b - c), `Multiply first: ${times(a, b)}.`, `Then take away: ${minus(a * b, c)}.`]],
    ['starts at # cm .*ends at # cm', (a, b) => [n(b - a), `Subtract the start from the end: ${minus(b, a)}.`]],
    ['are # @ and # (?:teams|groups|tables|bags|boxes|buses|rows|classes)[,.] how many .*each', (a, b) => (b ? [n(Math.floor(a / b)) + (a % b ? `, with ${n(a % b)} left over` : ''), `Sharing equally means divide: ${n(a)} ÷ ${n(b)}.`] : null)],
    ['has #\\. (?:he|she|they|@) buys? .* for #\\. how many dollars', take],
    ['sells # @ on @, # on @,? and # on', (a, b, c) => [n(a + b + c), `Add them all: ${n(a)} + ${n(b)} + ${n(c)} = ${n(a + b + c)}.`]],
    ['total of # students\\. # of them .* do not', take],
    ['for every # @ @ there are # @ @\\. there are # ', (a, b, c) => [n(c / a * b), `See how many groups there are: ${over(c, a)}.`, `Do the same to the other number: ${times(b, c / a)}.`]],
    ['# notebooks? costs? #\\. how many dollars does 1', (a, b) => [n(b / a), `Divide the cost by how many there are: ${over(b, a)}.`]],
    ['checks # @ and finds # broken\\. .* out of #', (a, b, c) => [n(b * c / a), `${n(c)} is ${over(c, a).split('= ')[1]} times as many as ${n(a)}.`, `${times(b, c / a)}.`]],
    ['sample of # @, # walk .* has # ', (a, b, c) => [n(b * c / a), `${n(c)} is ${over(c, a).split('= ')[1]} times as many as ${n(a)}.`, `${times(b, c / a)}.`]],
    ['are # @ and the number doubles every hour\\. .* after # hours?', (a, h) => [n(a * 2 ** h), `Doubling ${n(h)} times means multiply by 2^${n(h)} = ${n(2 ** h)}.`, times(a, 2 ** h) + '.']],
    // Fractions and decimals
    ['split into # equal parts\\. # parts? (?:is|are) (?:shaded|colored)', (whole, part) => [`${n(part)}/${n(whole)}`, `The bottom number is all the parts: ${n(whole)}.`, `The top number is the shaded parts: ${n(part)}.`]],
    ['#/# = \\?/#', (a, b, c) => [n(a * c / b), `The bottom number went from ${n(b)} to ${n(c)}: ${over(c, b)}.`, `Do the same to the top number: ${times(a, c / b)}.`]],
    ['which fraction is (?:greater|bigger|larger):? #/# or #/#', (a, b, c, d) => (a * d === b * c ? ['They are equal', `${n(a)}/${n(b)} and ${n(c)}/${n(d)} are the same amount.`] : [a / b > c / d ? `${n(a)}/${n(b)}` : `${n(c)}/${n(d)}`, b === d ? 'The bottom numbers match, so the bigger top number wins.' : `Compare ${n(a)} × ${n(d)} = ${n(a * d)} with ${n(c)} × ${n(b)} = ${n(c * b)}.`])],
    ['are # @\\. #/# of them', (all, a, b) => [n(all * a / b), `Split into ${n(b)} equal groups: ${over(all, b)}.`, `Take ${n(a)} of the groups: ${times(all / b, a)}.`]],
    ['shows # pieces .* #/# inch', (count, a, b) => [n(count * a / b), `${n(count)} × ${n(a)}/${n(b)} = ${n(count * a / b)}.`]],
    ['(?:write|convert) # #/# (?:as|to) a decimal', (whole, a, b) => [n(whole + a / b), `The fraction part: ${over(a, b)}.`, `Add the whole number: ${sum(whole, a / b)}.`]],
    ['remainder when # is divided by #', (a, b) => (b ? [n(a % b), `${n(b)} goes into ${n(a)} a total of ${many(Math.floor(a / b), 'time')}, which makes ${n(Math.floor(a / b) * b)}.`, `What is left: ${minus(a, Math.floor(a / b) * b)}.`] : null)],
    ['least positive multiple of # that is greater than #', (a, b) => { const k = Math.floor(b / a) + 1; return [n(a * k), `Count by ${n(a)}s until you pass ${n(b)}.`, times(a, k) + '.']; }],
    ['#/# × #/#\\?.*as a decimal', (a, b, c, d) => [String((a * c / (b * d)).toFixed(3)), `Multiply the tops: ${times(a, c)}.`, `Multiply the bottoms: ${times(b, d)}.`, `Divide: ${n(a * c)} ÷ ${n(b * d)} ≈ ${(a * c / (b * d)).toFixed(3)}.`]],
    // Shapes and measuring
    ['# cm long becomes # cm long .*scale factor', (a, b) => [n(b / a), `Divide the new length by the old one: ${over(b, a)}.`]],
    ['# (?:units|m|cm|feet|squares) long and # (?:units|m|cm|feet|squares) wide\\. .*(?:perimeter|around)', (a, b) => [n(2 * (a + b)), 'Go all the way around: two long sides and two short sides.', `2 × (${n(a)} + ${n(b)}) = ${n(2 * (a + b))}.`]],
    ['# (?:units|m|cm|feet|squares) long and # (?:units|m|cm|feet|squares) wide\\. .*area', (a, b) => [n(a * b), `Area is length times width: ${times(a, b)}.`]],
    ['# cm long, # cm wide,? and # cm tall', (a, b, c) => [n(a * b * c), `Volume is length × width × height: ${n(a)} × ${n(b)} × ${n(c)} = ${n(a * b * c)}.`]],
    ['cube has side length #\\. what is its volume', a => [n(a ** 3), `Volume is side × side × side: ${n(a)} × ${n(a)} × ${n(a)} = ${n(a ** 3)}.`]],
    ['cube has side length #\\. what is its surface area', a => [n(6 * a * a), `One face is ${times(a, a)}.`, `A cube has 6 faces: ${times(6, a * a)}.`]],
    ['triangle has base # and height #', (b, h) => [n(b * h / 2), `Area is half of base times height: ${n(b)} × ${n(h)} ÷ 2 = ${n(b * h / 2)}.`]],
    ['straight angle is 180..? one angle is #', a => [n(180 - a), `The two angles make 180°: ${minus(180, a)}.`]],
    ['symmetry does an? (?:regular |equilateral )?(@)', name => { const sides = { rectangle: 2, ...Object.fromEntries(Object.entries(SIDES).filter(([key]) => key !== 'rectangle')) }[name.toLowerCase()]; return sides ? [n(sides), name.toLowerCase() === 'rectangle' ? 'You can fold it down the middle or across the middle.' : `A ${name} with equal sides has one line of symmetry for each of its ${sides} sides.`] : null; }],
    ['is # feet long\\. how many inches', a => [n(a * 12), `There are 12 inches in 1 foot: ${times(a, 12)}.`]],
    ['how many centimeters are in # meters?', a => [n(a * 100), `There are 100 centimeters in 1 meter: ${times(a, 100)}.`]],
    ['circle has radius #.*3\\.14.*circumference', r => [two(2 * 3.14 * r), `Circumference is 2 × π × r: 2 × 3.14 × ${n(r)} = ${two(2 * 3.14 * r)}.`]],
    ['circle has radius #.*3\\.14.*area', r => [two(3.14 * r * r), `Area is π × r × r: 3.14 × ${n(r)} × ${n(r)} = ${two(3.14 * r * r)}.`]],
    ['cone has radius # and height #', (r, h) => [two(3.14 * r * r * h / 3), 'The volume of a cone is π × r × r × h ÷ 3.', `3.14 × ${n(r)} × ${n(r)} × ${n(h)} ÷ 3 ≈ ${two(3.14 * r * r * h / 3)}.`]],
    ['cylinder has radius # and height #', (r, h) => [two(3.14 * r * r * h), 'The volume of a cylinder is π × r × r × h.', `3.14 × ${n(r)} × ${n(r)} × ${n(h)} = ${two(3.14 * r * r * h)}.`]],
    ['scale factor of #\\. .*smaller figure is #', (k, a) => [n(k * a), `Multiply by the scale factor: ${times(a, k)}.`]],
    ['# cm = # m\\. what real distance does # cm', (a, b, c) => [n(c * b / a), `Every ${n(a)} cm is really ${n(b)} m.`, times(c, b / a) + '.']],
    ['how far apart are # and #', apart],
    ['angle a is #..? and angle b is #.*angle [cf]\\b', angle3],
    ['triangle, two angles measure #..? and #', angle3],
    ['interior angle is #.* other interior angle on the same side', a => [n(180 - a), `These two angles add up to 180°: ${minus(180, a)}.`]],
    // Ratios, percents and chance
    ['proportional to x\\. when x = #, y = #\\. what is y when x = #', (x, y, to) => [n(y / x * to), `Find y for one x: ${over(y, x)}.`, times(y / x, to) + '.']],
    ['through \\(0, 0\\) and \\(#, #\\)\\. what is y when x = #', (x, y, to) => [n(y / x * to), `Find y for one x: ${over(y, x)}.`, times(y / x, to) + '.']],
    ['y = kx, y = # when x = #', (y, x) => [n(y / x), `k is y ÷ x: ${over(y, x)}.`]],
    ['goes (up|down) from # to #\\. .*percent', (way, a, b) => [`${n(Math.abs(b - a) / a * 100)}%`, `Find the change: ${minus(Math.max(a, b), Math.min(a, b))}.`, `Divide by where it started: ${over(Math.abs(b - a), a)}.`, `As a percent that is ${n(Math.abs(b - a) / a * 100)}%.`]],
    ['(?:is|costs?) #(?:\\.| and) (?:it )?(?:is )?#% off\\.? .*(?:price|cost|pay)', (p, off) => [two(p * (1 - off / 100)).replace('.00', ''), `Find ${n(off)}% of ${n(p)}: ${n(p * off / 100)}.`, `Take it off: ${minus(p, p * off / 100)}.`]],
    ['# @ is #% off\\. then #% tax', (p, off, tax) => { const sale = p * (1 - off / 100), end = sale * (1 + tax / 100); return [two(end), `Take off ${n(off)}%: ${n(p)} × ${n(1 - off / 100)} = ${two(sale)}.`, `Add ${n(tax)}% tax: ${two(sale)} × ${n(1 + tax / 100)} = ${two(end)}.`]; }],
    ['# earns #% interest each year, compounded yearly\\. .* after # years?', (p, r, t) => { const end = p * (1 + r / 100) ** t; return [two(end), `Each year multiply by ${n(1 + r / 100)}.`, `After ${many(t, 'year')}: ${n(p)} × ${n(1 + r / 100)}^${n(t)} = ${two(end)}.`]; }],
    ['bag has # red and # blue .* probability of (red|blue)', (r, b, color) => { const want = color === 'red' ? r : b; return [`${two(want / (r + b))} (or ${n(want)}/${n(r + b)})`, `Count everything: ${sum(r, b)}.`, `Divide the ${color} ones by all of them: ${n(want)} ÷ ${n(r + b)} ≈ ${two(want / (r + b))}.`]; }],
    ['# (?:students play a sport\\.|emails and) # of (?:those|them) .*probability', (all, part) => [two(part / all), `Only look at those ${n(all)}. ${n(part)} of them fit.`, `${n(part)} ÷ ${n(all)} = ${two(part / all)}.`]],
    ['pays # or # with equal probability', (a, b) => [n((a + b) / 2), 'Both are just as likely, so find the middle.', `(${n(a)} + ${n(b)}) ÷ 2 = ${n((a + b) / 2)}.`]],
    // Algebra and functions
    ['(smallest|greatest|largest) whole number x that makes #?x ?(\\+|-) ?# ?(<=?|>=?|≤|≥) ?#', null],
    ['how many whole numbers x make # < x < #', (a, b) => (b - a < 1 ? null : [n(b - a - 1), `The first one is ${n(a + 1)} and the last one is ${n(b - 1)}.`, `Count them: ${n(b - 1)} − ${n(a + 1)} + 1 = ${n(b - a - 1)}.`])],
    ['if f\\(x\\) = #?x ?(\\+|-) ?#, what is f\\(#\\)', (m, sign, b, x) => line(m ?? 1, sign, b, x)],
    ['y = #?x ?(\\+|-) ?#\\. what .* when x = #', (m, sign, b, x) => line(m ?? 1, sign, b, x)],
    ['x = #t ?(\\+|-) ?# and .* what is x when t = #', line],
    ['trend y = #x\\. .* when x = #', (m, x) => [n(m * x), `Put ${n(x)} in for x: ${times(m, x)}.`]],
    ['function starts at # when x = 0 and goes up # .* when x = #', (b, m, x) => line(m, '+', b, x)],
    ['y goes up by # each time x goes up by 1\\. when x = #, y = #\\. what is y when x = #', (m, x, y, to) => [n(y + m * (to - x)), `x goes up by ${n(to - x)}, so y goes up by ${times(m, to - x)}.`, sum(y, m * (to - x)) + '.']],
    ['x \\+ y = # and x - y = #\\. what is x', systems],
    ['y = #x and x \\+ y = #\\. what is x', (m, t) => [n(t / (m + 1)), `Put ${n(m)}x in for y: x + ${n(m)}x = ${n(m + 1)}x = ${n(t)}.`, over(t, m + 1) + '.']],
    ['lines y = x \\+ # and y = -x \\+ #', (a, b) => [n((b - a) / 2), 'Where they cross, both y values are the same.', `x + ${n(a)} = −x + ${n(b)}, so 2x = ${n(b - a)} and x = ${n((b - a) / 2)}.`]],
    ['x² \\+ #x \\+ # = \\(x \\+ #\\)\\(x \\+ \\?\\)', (b, c, a) => [n(b - a), `The two numbers add up to ${n(b)}: ${minus(b, a)}.`, `Check that they multiply to ${n(c)}: ${times(a, b - a)}.`]],
    ['√# = \\?√#', (a, b) => { const root = Math.sqrt(a / b); return Number.isInteger(root) ? [n(root), `Divide: ${over(a, b)}.`, `The square root of ${n(a / b)} is ${n(root)}.`] : null; }],
    ['x² \\+ #x \\+ \\? a perfect square', b => [n((b / 2) ** 2), `Take half of ${n(b)}: ${n(b / 2)}.`, `Square it: ${times(b / 2, b / 2)}.`]],
    ['solve #\\^x = #', (b, v) => { const p = Math.round(Math.log(v) / Math.log(b)); return b ** p === v ? [n(p), `Which power of ${n(b)} makes ${n(v)}?`, `${n(b)}^${n(p)} = ${n(v)}, so x = ${n(p)}.`] : null; }],
    ['log([₀-₉]+)\\(#\\^# × #\\^#\\)', (base, a, p, b, q) => (a === b && SUB[base] === a ? [n(p + q), 'Multiplying powers of the same number adds the little numbers.', sum(p, q) + '.'] : null)],
    ['log_?(2|3|5|10|[₀-₉]+) ?\\(#\\)', (base, v) => { const b = SUB[base] || base, p = b && Math.round(Math.log(v) / Math.log(b)); return b && b ** p === v ? [n(p), `Which power of ${b} makes ${n(v)}?`, `${b}^${n(p)} = ${n(v)}, so the log is ${n(p)}.`] : null; }],
    // Points, vectors and graphs
    ['p is \\(#, #\\)\\. what is its (x|y)', (x, y, ask) => [n(ask === 'x' ? x : y), `A point is written (x, y), so the ${ask === 'x' ? 'first' : 'second'} number is ${ask}: ${n(ask === 'x' ? x : y)}.`]],
    ['start at \\(0, 0\\)\\. go # units right and # units up\\. what is the (x|y)', (x, y, ask) => [n(ask === 'x' ? x : y), `You land on (${n(x)}, ${n(y)}).`, `The ${ask}-coordinate is the ${ask === 'x' ? 'first' : 'second'} number: ${n(ask === 'x' ? x : y)}.`]],
    ['graph of y = -?#?x ?(\\+|-) ?# crosses the y-axis', (m, sign, b) => [n(sign === '-' ? -b : b), 'On the y-axis x is 0, so the x part disappears.', `y = ${n(sign === '-' ? -b : b)}.`]],
    ['slope of (?:the line )?y = #x', m => [n(m), `In y = mx + b, the slope is the number next to x: ${n(m)}.`]],
    ['function a is y = #x.*function b is y = #x.*(faster|slower)', (a, b, way) => (a === b ? ['They grow at the same speed', 'The numbers next to x match.'] : [(way === 'faster') === (a > b) ? 'A' : 'B', 'The number next to x tells how fast it grows.', `A has ${n(a)} and B has ${n(b)}.`])],
    ['one angle is #.*its (alternate|corresponding|vertical)', (a, kind) => [n(a), `${kind[0].toUpperCase() + kind.slice(1)} angles are the same size, so it is ${n(a)}° too.`]],
    ['(x|y)-coordinate of the vertex of y = \\(x ?(\\+|-) ?#\\)² ?(\\+|-) ?#', (ask, s1, h, s2, k) => { const x = s1 === '-' ? h : -h, y = s2 === '-' ? -k : k; return [n(ask === 'x' ? x : y), `The vertex is where the bracket is 0, so x = ${n(x)}.`, `There y = ${n(y)}, so the vertex is (${n(x)}, ${n(y)}).`]; }],
    ['\\(x ?(\\+|-) ?#\\)²(?: ?(?:\\+|-) ?\\d+)? has its (?:maximum|minimum) at what x', (sign, h) => { const x = sign === '-' ? h : -h; return [n(x), 'It turns where the bracket is 0.', `x ${sign === '-' ? '−' : '+'} ${n(h)} = 0, so x = ${n(x)}.`]; }],
    ['(larger|smaller) zero of \\(x - #\\)\\(x - #\\)', (ask, a, b) => { const v = ask === 'larger' ? Math.max(a, b) : Math.min(a, b); return [n(v), `It equals 0 when x = ${n(a)} or x = ${n(b)}.`, `The ${ask} one is ${n(v)}.`]; }],
    ['y gets closer to # from both sides as x gets closer to #', a => [n(a), `Both sides go to the same height, so the limit is ${n(a)}.`]],
    ['sample has #, #,? and # .*mean', (a, b, c) => [n((a + b + c) / 3), `Add them: ${n(a)} + ${n(b)} + ${n(c)} = ${n(a + b + c)}.`, `Divide by 3: ${over(a + b + c, 3)}.`]],
    ['smallest to (?:biggest|largest|greatest): #, #,? (?:and )?#\\. which number is (first|last)', (a, b, c, ask) => { const s = [a, b, c].sort((x, y) => x - y); return [n(ask === 'first' ? s[0] : s[2]), `In order: ${s.map(n).join(', ')}.`]; }],
    ['symmetry does an isosceles triangle', () => ['1', 'You can only fold it down the middle, between the two equal sides.']],
    ['rotate point \\(#, #\\) 90..? counterclockwise .*new x', (x, y) => [n(-y), 'A 90° counterclockwise turn moves (x, y) to (−y, x).', `So the new x-coordinate is ${n(-y)}.`]],
    ['reflect \\(#, #\\) over the (x|y)-axis\\. .*new (x|y)-coordinate', (x, y, axis, ask) => { const v = ask === 'x' ? x : y; return [n(axis === ask ? v : -v), `Reflecting over the ${axis}-axis ${axis === 'y' ? 'flips the sign of x and keeps y' : 'flips the sign of y and keeps x'}.`]; }],
    ['move \\(#, #\\) (right|left) #\\. .*new x', (x, y, way, by) => [n(way === 'right' ? x + by : x - by), `Moving ${way} changes x: ${way === 'right' ? sum(x, by) : minus(x, by)}.`]],
    ['p is \\(#, #\\) and point q is \\(#, #\\)\\. how many units apart', (a, b, c, d) => { const far = Math.hypot(a - c, b - d); return [Number.isInteger(far) ? n(far) : two(far), b === d || a === c ? 'One coordinate matches, so subtract the others.' : 'Use the distance formula.', `They are ${Number.isInteger(far) ? n(far) : two(far)} units apart.`]; }],
    ['p is \\(#, #\\)\\. which quadrant', (x, y) => (x && y ? [x > 0 ? (y > 0 ? '1' : '4') : (y > 0 ? '2' : '3'), `x is ${x > 0 ? 'positive' : 'negative'} and y is ${y > 0 ? 'positive' : 'negative'}.`] : null)],
    ['(first|second) number of \\(#, #\\) \\+ \\(#, #\\)', (ask, a, b, c, d) => (ask === 'first' ? [n(a + c), `Add the first numbers: ${sum(a, c)}.`] : [n(b + d), `Add the second numbers: ${sum(b, d)}.`])],
    ['dot product of \\(#, #\\) and \\(#, #\\)', (a, b, c, d) => [n(a * c + b * d), `Multiply the matching numbers: ${times(a, c)} and ${times(b, d)}.`, `Add them: ${sum(a * c, b * d)}.`]],
    ['magnitude of (?:the )?vector \\(#, #\\)', (a, b) => { const v = Math.hypot(a, b); return [Number.isInteger(v) ? n(v) : two(v), `Square both and add: ${n(a * a)} + ${n(b * b)} = ${n(a * a + b * b)}.`, `Take the square root: √${n(a * a + b * b)} ≈ ${two(v)}.`]; }],
    ['radius of the circle .*= #', r2 => [n(Math.sqrt(r2)), `The number on the right is the radius squared: √${n(r2)} = ${n(Math.sqrt(r2))}.`]],
    ['ellipse x²/# \\+ y²/# = 1, .* x-coordinate of a vertex', a => [n(Math.sqrt(a)), `Take the square root of the number under x²: √${n(a)} = ${n(Math.sqrt(a))}.`]],
    ['corner points are \\(0, 0\\), \\(#, 0\\) and \\(0, #\\)', null],
    // Trigonometry
    ['opposite angle a is # and the hypotenuse is #\\. what is sin', trig('sin')],
    ['(?:next to|adjacent to) (?:it|angle a) is # and the hypotenuse is #\\. what is cos', trig('cos')],
    ['opposite angle a is # and the side next to it is #\\. what is tan', trig('tan')],
    ['angle a = #..?, angle b = #..? and side a = #\\. .*side b', (A, B, a) => { const b = a * Math.sin(rad(B)) / Math.sin(rad(A)); return [Math.abs(b - Math.round(b)) < 1e-9 ? n(b) : two(b), `b = a × sin B ÷ sin A.`, `${n(a)} × ${n(Math.sin(rad(B)))} ÷ ${n(Math.sin(rad(A)))} = ${n(b)}.`]; }],
    ['\\b(sin|cos|tan) ?\\(?#(?:°| degrees)\\)?', (name, d) => { if (name === 'tan' && Math.abs(d % 180) === 90) return null; const v = Math[name](rad(d)); return [Math.abs(v * 2 - Math.round(v * 2)) < 1e-9 ? n(Math.round(v * 2) / 2 + 0) : two(v), `${name}(${n(d)}°) ≈ ${n(Number(v.toFixed(4)) + 0)}.`]; }],
    // Numbers in a list, and statistics
    ['data set is #, #, #, #, #\\. what is its (range|median|greatest|biggest)', (a, b, c, d, e, ask) => { const s = [a, b, c, d, e].sort((x, y) => x - y); return ask === 'range' ? [n(s[4] - s[0]), `Biggest take away smallest: ${minus(s[4], s[0])}.`] : ask === 'median' ? [n(s[2]), `In order: ${s.map(n).join(', ')}.`, `The middle number is ${n(s[2])}.`] : [n(s[4]), `The biggest number is ${n(s[4])}.`]; }],
    ['box goes from # to # .*interquartile', (a, b) => [n(b - a), `Subtract the ends of the box: ${minus(b, a)}.`]],
    ['choose a team of 2 from # people', a => [n(a * (a - 1) / 2), 'The order does not matter, so divide by 2.', `${n(a)} × ${n(a - 1)} ÷ 2 = ${n(a * (a - 1) / 2)}.`]],
    ['ways can # runners take 1st and 2nd', a => [n(a * (a - 1)), `${n(a)} runners can be 1st. Then ${n(a - 1)} are left for 2nd.`, times(a, a - 1) + '.']],
    ['sample mean is # and the margin of error is #\\. .*(upper|lower) end', (m, e, end) => [n(end === 'upper' ? m + e : m - e), end === 'upper' ? `Mean plus margin: ${sum(m, e)}.` : `Mean minus margin: ${minus(m, e)}.`]],
    ['mean # and standard deviation #\\. what value is # standard deviations? (above|below)', (m, d, k, way) => [n(way === 'above' ? m + k * d : m - k * d), `${n(k)} standard deviations is ${times(k, d)}.`, `${way === 'above' ? sum(m, k * d) : minus(m, k * d)}.`]],
    ['mean is #, the sample mean is #,? and the standard error is #', (m, s, e) => [n((s - m) / e), 'z is how many standard errors away the sample is.', `(${n(s)} − ${n(m)}) ÷ ${n(e)} = ${n((s - m) / e)}.`]],
    ['how many subsets does a set with # ', a => [n(2 ** a), 'Each thing is either in or out, so there are 2 choices each time.', `2^${n(a)} = ${n(2 ** a)}.`]],
    // Calculus and more
    ['real part of \\(# ?(?:\\+|-) ?#i\\) \\+ \\(# ?(?:\\+|-) ?#i\\)', (a, b, c) => [n(a + c), `Only add the parts without i: ${sum(a, c)}.`]],
    ['lim x→# of \\(#x ?(\\+|-) ?#\\)', (x, m, sign, b) => line(m, sign, b, x)],
    ['if f\\(x\\) = #?x([²³]), what is f.\\(#\\)', (c, power, x) => { const m = c ?? 1, p = SUPER[power], v = m * p * x ** (p - 1); return [n(v), `Power rule: f′(x) = ${n(m * p)}x${p === 3 ? '²' : ''}.`, `Put ${n(x)} in for x: ${n(v)}.`]; }],
    ['if f\\(x\\) = \\(x \\+ #\\)², what is f.\\(#\\)', (a, x) => [n(2 * (x + a)), `Chain rule: f′(x) = 2(x + ${n(a)}).`, `2 × ${n(x + a)} = ${n(2 * (x + a))}.`]],
    ['s\\(t\\) = t² \\+ #t\\. .*velocity when t = #', (c, t) => [n(2 * t + c), `Velocity is the derivative: 2t + ${n(c)}.`, `2 × ${n(t)} + ${n(c)} = ${n(2 * t + c)}.`]],
    ['∫₀² #x dx', a => [n(2 * a), `The integral of ${n(a)}x is ${n(a)}x² ÷ 2.`, `From 0 to 2: ${n(a)} × 4 ÷ 2 = ${n(2 * a)}.`]],
    ['area under y = #x from x = 0 to x = #', (m, b) => [n(m * b * b / 2), `It is a triangle ${n(b)} wide and ${n(m * b)} tall.`, `${n(b)} × ${n(m * b)} ÷ 2 = ${n(m * b * b / 2)}.`]],
    ['dy/dx = # and y\\(0\\) = #\\. what is y\\(#\\)', (k, c, x) => line(k, '+', c, x)],
    ['dv/dt = # .*starts with # .*after # minutes?', (k, c, t) => line(k, '+', c, t)],
    ['let u = x² \\+ #\\. what is u when x = #', (a, x) => [n(x * x + a), `Put ${n(x)} in for x: ${n(x)}² = ${n(x * x)}.`, sum(x * x, a) + '.']],
    ['geometric series starts at # and each term is half', a => [n(2 * a), 'The sum is first term ÷ (1 − ratio).', `${n(a)} ÷ 0.5 = ${n(2 * a)}.`]],
    ['1 \\+ 3 \\+ 5 \\+ (?:…|\\.\\.\\.) \\+ \\(?#\\)?', last => { const c = (last + 1) / 2; return [n(c * c), `There are ${n(c)} odd numbers from 1 to ${n(last)}.`, `They add up to ${times(c, c)}.`]; }],
    ['matrix has # and # on its diagonal and zeros .* larger eigenvalue', (a, b) => [n(Math.max(a, b)), `With zeros everywhere else, the eigenvalues are the diagonal numbers: ${n(a)} and ${n(b)}.`]],
    ['remainder of \\(2k \\+ #\\) × \\(2k \\+ #\\) when divided by 2', (a, b) => [n(a * b % 2), a * b % 2 ? 'Both numbers are odd, and odd × odd is odd.' : 'One of the two numbers is always even, so the product is even.']]
  ];

  // "Is it a rhombus or a rectangle?" from the sides and angles.
  function shape(q) {
    const pick = q.match(/is it an? (\w+)[\w ]*? or an? (\w+)[\w ]*\?/i), names = pick?.slice(1).map(x => x.toLowerCase());
    if (!names) return null;
    const sides = q.match(/sides #?([\d., ]+)/i)?.[1].match(/\d+(?:\.\d+)?/g)?.map(Number) || [], angles = [...q.matchAll(/(\d+)°/g)].map(m => Number(m[1]));
    const right = angles.length ? angles.every(a => a === 90) : /4 right angles|all right angles/i.test(q), none = /no right angles/i.test(q) || (angles.length > 0 && !right);
    const same = sides.length === 4 ? sides.every(x => x === sides[0]) : /(?:all|4) (?:equal sides|sides (?:are )?equal)|sides are all equal/i.test(q) && !/not all equal/i.test(q);
    const one = /(?:only|exactly) (?:one|1) pair|parallel, and left and right sides that are not/i.test(q), known = right || none || same || one || /not all equal/i.test(q);
    if (!known) return null;
    const fits = { square: right && same, rectangle: right, rhombus: same, parallelogram: !one, trapezoid: one }, facts = [one ? 'It has only one pair of parallel sides.' : right ? 'Every angle is a right angle.' : 'The angles are not right angles.', ...(one ? [] : [same ? 'All 4 sides are the same length.' : 'The sides are not all the same length.'])];
    // A square is a rectangle too, so the name that says the most comes first.
    const name = ['square', 'trapezoid', 'rhombus', 'rectangle', 'parallelogram'].find(x => names.includes(x) && fits[x]);
    return name ? [name, ...facts, `So it is a ${name}.`] : null;
  }

  // These need the whole question, not only the numbers.
  function special(q) {
    const corners = /triangle/i.test(q) && /acute|obtuse/i.test(q) && q.match(/angles?\D*?(\d+)\D+(\d+)\D+(\d+)/i);
    if (corners) {
      const big = Math.max(...corners.slice(1).map(Number));
      return [big === 90 ? 'right' : big > 90 ? 'obtuse' : 'acute', `The biggest angle is ${n(big)}°.`, big === 90 ? 'An angle of exactly 90° makes a right triangle.' : big > 90 ? 'More than 90° makes an obtuse triangle.' : 'Every angle is less than 90°, so it is an acute triangle.'];
    }
    const figure = shape(q);
    if (figure) return figure;
    const marks = q.match(/^count (?:them|these|the \w+):? *([^a-z\d]+?) *how many/i)?.[1];
    if (marks) { const things = [...new Intl.Segmenter().segment(marks.replace(/\s/g, ''))].length; return things ? [n(things), 'Point to each one and count.', `There ${things === 1 ? 'is' : 'are'} ${things}.`] : null; }
    const more = q.match(/(?:has|have) (\d+) (\w+)\. .*gives? (?:you|me|him|her|them|\w+) (\d+) more/i);
    if (more) return add(Number(more[1]), Number(more[3]));
    const limit = q.match(/(smallest|greatest|largest) whole number x that makes (\d*)x ?(\+|-) ?(\d+) ?(<|>|≤|≥) ?(\d+)/i);
    if (limit) {
      const [, ask, m, sign, b, way, right] = limit, edge = (Number(right) + (sign === '+' ? -b : +b)) / (Number(m) || 1), small = ask.toLowerCase() === 'smallest';
      if (small !== /[>≥]/.test(way)) return null;
      const x = small ? (way === '≥' ? Math.ceil(edge) : Math.floor(edge) + 1) : (way === '≤' ? Math.floor(edge) : Math.ceil(edge) - 1);
      return x < 0 ? null : [n(x), `Undo the ${sign === '+' ? 'adding' : 'taking away'}${m > 1 ? ', then divide' : ''}: x ${way} ${n(edge)}.`, `The ${ask.toLowerCase()} whole number that works is ${n(x)}.`];
    }
    const best = q.match(/p = (\d+)x \+ (\d+)y\. .*\(0, 0\), \((\d+), 0\) and \(0, (\d+)\)\. .*greatest/i);
    if (best) { const [a, b, w, h] = best.slice(1).map(Number); return [n(Math.max(a * w, b * h)), 'Try each corner point.', `(0, 0) gives 0, (${w}, 0) gives ${n(a * w)} and (0, ${h}) gives ${n(b * h)}.`, 'Pick the greatest one.']; }
    const plot = q.match(/line plot shows .*?: ((?:\d+ ✕+,? ?)+)\. (.+)$/i);
    if (plot) {
      const marked = new Map([...plot[1].matchAll(/(\d+) (✕+)/g)].map(m => [Number(m[1]), m[2].length])), ask = plot[2], [a, b] = (ask.match(/\d+/g) || []).map(Number), at = v => marked.get(v) || 0, all = [...marked];
      const total = list => list.reduce((t, [, c]) => t + c, 0);
      if (/most marks/i.test(ask)) { const top = all.sort((x, y) => y[1] - x[1])[0]; return [n(top[0]), `${n(top[0])} has ${many(top[1], 'mark')}, the most of all.`]; }
      if (/how many more/i.test(ask)) return [n(at(a) - at(b)), `${n(a)} has ${many(at(a), 'mark')} and ${n(b)} has ${n(at(b))}.`, minus(at(a), at(b)) + '.'];
      if (/longer than|shorter than/i.test(ask)) { const count = total(all.filter(([v]) => (/longer/i.test(ask) ? v > a : v < a))); return [n(count), `Add the marks ${/longer/i.test(ask) ? 'after' : 'before'} ${n(a)}: ${n(count)}.`]; }
      if (a !== undefined) return [n(at(a)), `Count the marks next to ${n(a)}: ${n(at(a))}.`];
      return [n(total(all)), `Count every mark: ${all.map(([, c]) => c).join(' + ')} = ${n(total(all))}.`];
    }
    return null;
  }

  const ready = KINDS.filter(([, solve]) => solve).map(([text, solve]) => {
    // Only the brackets that catch something count. '#' catches a number.
    const pattern = text.replace(/\(s\)/g, 's?').replace(/@/g, "[a-z’'-]+").replace(/#s/g, '#\\w?').replace(/#/g, '(-?\\d+(?:\\.\\d+)?)');
    return [new RegExp(`(?:^|[^\\w.])${pattern}|^${pattern}`, 'i'), solve];
  });
  const read = text => (text === undefined ? undefined : /^-?\d+(?:\.\d+)?$/.test(text) ? Number(text) : text);

  function solve(question) {
    const q = String(question).replace(/<[^>]+>/g, '').replace(/[−–]/g, '-').replace(/\$/g, '').replace(/(\d),(?=\d{3}\b)/g, '$1').replace(/\s+/g, ' ').trim();
    if (q.length > 400) return null;
    let found = q.length > 400 ? null : special(q);
    for (const [test, work] of found ? [] : ready) {
      const match = test.exec(q);
      if (!match) continue;
      // The pattern is in there twice, once for the start of the question.
      const all = match.slice(1), half = all.length / 2, parts = (all.slice(0, half).some(x => x !== undefined) ? all.slice(0, half) : all.slice(half)).map(read);
      found = work(...parts);
      if (found && !/NaN|Infinity|undefined/.test(found.join(' '))) break;
      found = null;
    }
    if (!found) return null;
    const [value, ...steps] = found;
    return `Let’s solve it step by step:\n\n${steps.map((step, i) => `${i + 1}. ${step}`).join('\n')}\n\nAnswer: **${value}**`;
  }

  const usualAnswer = answer, usualEnhanced = window.numoraEnhancedAnswer;
  answer = (question, history) => solve(question) || usualAnswer(question, history);
  if (usualEnhanced) window.numoraEnhancedAnswer = (question, history) => solve(question) || usualEnhanced(question, history);
  window.numoraLessonSolver = solve;
})();
