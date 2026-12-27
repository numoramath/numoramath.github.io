// The example lesson: a cartoon teacher says how to do the lesson's idea out loud, then works
// through an example with a picture. The voice and speed come from Settings (numora-voice.js).
(() => {
  const content = document.querySelector('#app-content');
  if (!content) return;
  const synth = window.speechSynthesis, canTalk = synth && typeof SpeechSynthesisUtterance !== 'undefined';
  const say = (en, es) => (localStorage.getItem('numoraLanguage') === 'es' ? es : en);
  const esc = text => String(text ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // How to do each kind of lesson. The first line that fits the lesson's name is used, so the exact ones come first.
  const HOW = [
    ['^rational numbers', 'On a number line, numbers get bigger as you go right.', 'So with two negative numbers, the one closer to zero is greater.', 'Picture both on the line and see which one is farther right.'],
    ['negative numbers on', 'Negative numbers are on the left side of zero.', 'To see how far apart two numbers are, count from the first one to zero.', 'Then count from zero to the second one, and add the two counts.'],
    ['^real numbers', 'A square root asks which number times itself makes this one.', 'Try small numbers first, like 2 times 2, then 3 times 3.', 'Stop when you reach the number under the root sign.'],
    ['compound inequal', 'Here x has to fit between two numbers.', 'Write down the whole numbers that fit.', 'With a plain less-than sign, the end numbers don’t count.'],
    ['triangle congruence', 'Congruent triangles match exactly, so their matching angles are equal.', 'The three angles in a triangle always add up to 180 degrees.', 'Take away the angles you know from 180 to find the last one.'],
    ['trigonometric functions', 'Sine goes up and down like a wave, from negative 1 to 1.', 'A number in front of it stretches the wave.', 'So the greatest value is that number times 1.'],
    ['law of sines', 'In any triangle, a side divided by the sine of the angle across from it always gives the same number.', 'Fill in the side and the angles that you know.', 'Then solve for the side that is missing.'],
    ['transformations of functions|function transformations', 'The vertex is the turning point of the curve.', 'The number in the brackets moves it left or right, and its sign flips, so x minus 3 means 3.', 'The number at the end moves it up or down.'],
    ['integration by', 'This way swaps the messy part for one letter, called u.', 'Look at what u is equal to.', 'Put the x-value into it and work it out.'],
    ['series convergence', 'A series can go on forever and still add up to one number.', 'That works when each term is multiplied by the same small number, less than 1.', 'Take 1 minus that number, and divide the first term by it.'],
    ['confidence', 'A confidence interval is a range where the real answer probably is.', 'The margin of error is how far the range goes each way from the mean.', 'Add it to get the upper end, or subtract it to get the lower end.'],
    ['percent change', 'Percent change compares the change with where you started.', 'Subtract to find how much it changed.', 'Divide that by the starting number, then multiply by 100.'],
    ['scale factor', 'The scale factor tells how many times bigger the copy is.', 'Match the new side with the old side.', 'Divide the new side by the old side.'],
    ['slope-intercept|graph a line', 'A line can be written as y equals m x plus b.', 'The number next to x is the slope, which tells how steep the line is.', 'The number at the end is where the line crosses the y-axis.'],
    ['complete the square', 'We want a number that turns this into something squared.', 'Take the number in front of x and cut it in half.', 'Then square that half.'],
    ['eigen', 'An eigenvalue tells how much a matrix stretches things.', 'When the only numbers are on the diagonal, those numbers are the eigenvalues.', 'Look at them and pick the one the question asks for.'],
    ['counting to|counting objects|count to 5', 'Counting means saying one number for each thing.', 'Touch each thing one time and say the next number.', 'The last number you say is how many there are.'],
    ['count to|before and after', 'Numbers always go in the same order.', 'The number after is one more. The number before is one less.', 'Say the numbers out loud until you reach the one you need.'],
    ['inside and outside', 'Some things are inside and the rest are outside.', 'Start with all of them and take away the ones inside.', 'What’s left is outside.'],
    ['left and right|shapes and positions', 'On a number line, right means bigger and left means smaller.', 'Put your finger on the start number.', 'Hop one space for each step, and look where you land.'],
    ['sort by size', 'To put numbers in order, look for the smallest one first.', 'Then look for the next smallest.', 'Keep going until you reach the biggest one.'],
    ['sort', 'Sorting means putting things that are alike together.', 'Choose what to look at, like the color or the kind.', 'Then count only the group you need.'],
    ['quadratic patterns', 'In a quadratic, x is multiplied by itself.', 'So we work backward by taking a square root.', 'Check it by squaring your answer.'],
    ['bivariate|scatter', 'A scatter plot shows how two things change together.', 'Look for the line that the dots follow.', 'Put the x-value into the line’s rule to predict y.'],
    ['skip-count|count by', 'Skip-counting means adding the same number every time.', 'Find how much the numbers go up by.', 'Add that much one more time to get the next number.'],
    ['missing number', 'Numbers in a row follow a rule.', 'Look at two neighbors to see how much they change.', 'Use that change to fill the empty spot, then check both sides.'],
    ['pattern', 'A pattern follows a rule.', 'Look at two neighbors and ask what changed.', 'Check the rule on the next pair, then use it one more time.'],
    ['make groups', 'Look at how many you have and how many you need.', 'Count up from what you have until you reach what you need.', 'The number of steps you counted is the answer.'],
    ['compare decimals', 'Compare decimals one place at a time, starting on the left.', 'Give both numbers the same number of places by adding a zero at the end.', 'The first bigger digit tells you which number is greater.'],
    ['compare fractions', 'The bottom number says how many equal parts there are.', 'When the bottoms match, the bigger top number is the bigger fraction.', 'When they don’t match, change both to the same bottom first.'],
    ['compare functions', 'A function is a rule that turns x into y.', 'The number next to x tells how fast y grows.', 'The bigger that number is, the faster the function grows.'],
    ['more or less|more and fewer|big and small|compare', 'To compare, line the two groups up side by side.', 'The group with some left over has more.', 'To find how many more, subtract the smaller number from the bigger one.'],
    ['number bond|compose', 'A whole can be split into two parts.', 'The two parts add up to the whole.', 'If one part is missing, take the part you know away from the whole.'],
    ['fractions of shapes|fractions on shapes|shapes and fractions', 'A fraction names equal parts of a whole.', 'Count all the equal parts. That is the bottom number.', 'Count the shaded parts. That is the top number.'],
    ['fractions of a set', 'A fraction of a group means sharing it into equal parts.', 'Divide the group by the bottom number.', 'Then multiply by the top number.'],
    ['like denominators|subtract fractions', 'When the bottom numbers match, the parts are the same size.', 'Add or subtract only the top numbers.', 'Keep the bottom number the same.'],
    ['unlike fractions', 'You can only add parts that are the same size.', 'Find a bottom number that both fractions can share.', 'Change both fractions to it, then add the top numbers.'],
    ['divide fractions', 'To divide by a fraction, flip it and multiply.', 'Keep the first fraction the way it is.', 'Turn the second one upside down, then multiply top by top and bottom by bottom.'],
    ['multiply fractions|operations with fractions', 'To multiply fractions, you don’t need the same bottom number.', 'Multiply the top numbers together.', 'Multiply the bottom numbers together.'],
    ['mixed number', 'A mixed number is a whole number and a fraction together.', 'Turn the fraction into a decimal by dividing the top by the bottom.', 'Then add the whole number.'],
    ['convert fractions', 'The line in a fraction means divide.', 'Divide the top number by the bottom number.', 'The answer is the decimal.'],
    ['equivalent fractions|fractions on a number line', 'Equal fractions look different but are the same size.', 'Multiply the top and the bottom by the same number.', 'Find what the bottom was multiplied by, then do the same to the top.'],
    ['two-way|frequency tables', 'A two-way table sorts people or things by two questions at once.', 'Find the row and the column that you need.', 'Add the boxes that fit the question.'],
    ['line plots with', 'A line plot puts a mark above a number for each thing measured.', 'Count the marks above the number you need.', 'Then add or multiply to answer the question.'],
    ['line plot|picture graph|bar graph|data and charts', 'A graph turns numbers into a picture.', 'Read the label, then read its number.', 'Add to find how many in all, or subtract to compare.'],
    ['hypothesis', 'A hypothesis test asks if a result could easily happen by luck.', 'Subtract the claimed mean from the sample mean.', 'Divide by the standard error. A big answer means it probably wasn’t luck.'],
    ['confidence|inference|sampl', 'A sample is a small group that stands for a bigger one.', 'Find the average or the share in the sample.', 'Use it to make a good guess about the whole group.'],
    ['normal distribution', 'In a normal distribution, most values are close to the mean.', 'The standard deviation is the size of one step away from the mean.', 'Multiply it by the number of steps, then add that to the mean to go above it.'],
    ['regression', 'A regression line is the straight line that fits the dots best.', 'Its rule looks like y equals slope times x plus a starting number.', 'Put in the x-value to predict y.'],
    ['statistic|data analysis|data displays|data and graphs', 'The mean is a fair share, and the median is the middle.', 'For the mean, add all the values and divide by how many there are.', 'For the median, put them in order and find the middle one.'],
    ['conditional probability|bayes', 'Conditional probability asks how likely something is once you know a clue.', 'Keep only the outcomes that fit the clue.', 'Divide the ones you want by all the ones you kept.'],
    ['expected value', 'The expected value is what you get on average.', 'Multiply each result by its chance.', 'Then add those numbers together.'],
    ['probability', 'Probability tells how likely something is, from 0 to 1.', 'Count the outcomes you want.', 'Divide by the number of all the outcomes.'],
    ['permutation|counting principles|discrete', 'Counting problems ask how many ways something can happen.', 'Work out how many choices there are at each step.', 'Multiply the choices together.'],
    ['measurement units|convert units', 'The same length can be written in different units.', 'Find how many small units fit in one big unit.', 'Multiply to go to smaller units, or divide to go to bigger ones.'],
    ['length|measure', 'To measure, start at zero and count the equal units.', 'If something doesn’t start at zero, subtract the start from the end.', 'To compare two lengths, subtract the shorter one from the longer one.'],
    ['time to the hour|time to the half', 'The short hand shows the hour and the long hand shows the minutes.', 'One hour moves the short hand to the next number.', 'Half an hour is 30 minutes, which is half way around the clock.'],
    ['time', 'An hour has 60 minutes.', 'Count by 5 for each big number the long hand passes.', 'If you go past the hour, count up to the hour first and then add the rest.'],
    ['money|coins', 'Every coin is worth a number of cents. A quarter is 25 and a dime is 10.', 'Count the biggest coins first.', 'Add up what you have, or subtract what you spend.'],
    ['equal groups|repeated addition|arrays', 'Equal groups all have the same number in them.', 'Count how many groups there are, and how many are in each one.', 'Add the same number again and again, or just multiply.'],
    ['^(?!perimeter).*word problem|stories', 'First, read the story and find what it asks for.', 'Circle the numbers. Words like altogether mean add, and words like left mean take away.', 'Do one step at a time, then check that your answer makes sense.'],
    ['integer op|rational numbers|real numbers|negative', 'Numbers can be positive or negative, on both sides of zero.', 'Adding a negative moves left, and taking away a negative moves right.', 'When you multiply or divide, two signs that match give a positive.'],
    ['add & subtract decimals|add and subtract decimals|decimals to hund|decimal operations', 'Line up the decimal points first.', 'Fill any empty places with zeros.', 'Add or subtract just like whole numbers, and bring the point straight down.'],
    ['multiply decimals', 'Multiply first and forget about the decimal points.', 'Count how many digits come after the points in both numbers.', 'Put that many digits after the point in your answer.'],
    ['divide decimals', 'Divide the same way you divide whole numbers.', 'Put the decimal point in the answer right above the one in the problem.', 'Check it by multiplying back.'],
    ['place value with decimals', 'Places after the point are tenths, then hundredths, then thousandths.', 'Find the digit you need and name its place.', 'Its value is the digit divided by 10, or by 100, or by 1,000.'],
    ['place value|tens and ones|hundreds tens', 'A digit is worth more when it moves to the left.', 'The places are ones, then tens, then hundreds.', 'Multiply the digit by its place to get its value.'],
    ['odd and even', 'Even numbers make pairs with nothing left over.', 'Odd numbers always have one left over.', 'Even numbers end in 0, 2, 4, 6 or 8.'],
    ['\\bround', 'Rounding finds the closest easy number.', 'Look at the digit just to the right of the place you’re rounding to.', 'If it’s 5 or more, go up. If it’s less than 5, stay down.'],
    ['add and subtract within', 'Look at the sign first. Plus means put together and minus means take away.', 'Work on the ones, then the tens.', 'Trade a ten for ten ones if you need more ones.'],
    ['number line', 'A number line puts numbers in order.', 'Start at the first number.', 'Hop to the right to add, or to the left to take away.'],
    ['polynomial operations|polynomials', 'A polynomial is a group of terms added together.', 'Only put together terms with the same letter and the same power.', 'If you know x, put it in and work out each term.'],
    ['add within|addition within|multi-digit addition|addition', 'Adding means putting groups together.', 'Start at the bigger number and count on.', 'With big numbers, add the ones first, then the tens, and carry when you reach ten.'],
    ['subtract', 'Subtracting means taking away.', 'Start with the bigger number and take the other one from it.', 'If there aren’t enough ones, trade a ten for ten ones.'],
    ['multiply by 10', 'Multiplying by 10 makes a number ten times bigger.', 'Every digit moves one place to the left.', 'So a zero goes in the ones place.'],
    ['multi-digit multiplication|multiply by two', 'Break the big number into tens and ones.', 'Multiply each part by itself.', 'Then add the parts together.'],
    ['multiplication', 'Multiplying means making equal groups.', 'The first number says how many groups, and the second says how many are in each.', 'Think of rows of dots, or use a fact you know and count on.'],
    ['long division|one-digit', 'Work from left to right, one digit at a time.', 'Divide, multiply, subtract, and bring down the next digit.', 'Do it again until there are no more digits.'],
    ['remainder', 'Sometimes a number can’t be shared equally.', 'Make as many full groups as you can.', 'What’s left over is the remainder.'],
    ['division', 'Dividing means sharing into equal groups.', 'Ask what number times the divider makes the big number.', 'Check it by multiplying back.'],
    ['area model|unit squares', 'Area is how many squares fit inside a shape.', 'Count the squares in one row, and count the rows.', 'Multiply those two numbers.'],
    ['area and perimeter', 'Area is the space inside. Perimeter is the distance around the edge.', 'For the area of a rectangle, multiply length by width.', 'For the perimeter, add up all the sides.'],
    ['perimeter', 'Perimeter is the distance all the way around a shape.', 'Find the length of every side.', 'Add all the sides together.'],
    ['area of triangle', 'A triangle fills half of the rectangle around it.', 'Multiply the base by the height.', 'Then divide by 2.'],
    ['surface area', 'Surface area is how much paper you need to cover a box.', 'Find the area of every face.', 'Add them all together. A cube has 6 faces that are the same.'],
    ['cylinder', 'A cylinder is like a stack of circles.', 'Find the area of the circle: pi times the radius squared.', 'Multiply that by the height.'],
    ['cones', 'A cone holds one third of the cylinder around it.', 'Find the area of the circle: pi times the radius squared. Multiply it by the height.', 'Then divide by 3.'],
    ['volume', 'Volume is how many little cubes fit inside a box.', 'Find the length, the width and the height.', 'Multiply all three together.'],
    ['^(?!unit).*circle', 'The radius goes from the center of a circle to its edge.', 'The distance around is 2 times pi times the radius.', 'The area is pi times the radius squared.'],
    ['symmetry', 'A line of symmetry cuts a shape into two halves that match.', 'Pretend you fold the shape on that line.', 'Count every fold where both sides fit exactly.'],
    ['classify triangle', 'You can name a triangle by its angles or by its sides.', 'All angles under 90 degrees means acute. One of exactly 90 means right. One over 90 means obtuse.', 'Then look at how many sides are the same length.'],
    ['quadrilateral', 'A quadrilateral is a shape with 4 sides.', 'Look for right angles, equal sides and parallel sides.', 'Then choose the name that fits all the clues.'],
    ['classify shapes|shapes|shape attributes', 'We name shapes by their sides and corners.', 'Touch each side once as you count it.', 'A triangle has 3, a square has 4, a pentagon has 5 and a hexagon has 6.'],
    ['\\bangle', 'Angles on a straight line add up to 180 degrees.', 'Write down the angle you know.', 'Take it away from 180 to find the other one.'],
    ['coordinate', 'A point has two numbers, like an address.', 'The first number, x, says how far to go across.', 'The second number, y, says how far to go up.'],
    ['factor quadratic', 'Factoring means writing something as two things multiplied.', 'Find two numbers that multiply to the last number and add to the middle one.', 'Put them in brackets with x, then multiply to check.'],
    ['greatest common', 'A factor is a number that divides evenly.', 'List the factors of both numbers.', 'The biggest one on both lists is the greatest common factor.'],
    ['least common', 'A multiple is what you get when you skip-count by a number.', 'List the multiples of both numbers.', 'The first one on both lists is the least common multiple.'],
    ['factors and multiples', 'A factor divides a number evenly. A multiple is what you get when you skip-count.', 'Count up by the number until you pass the one in the question.', 'The first one you reach is the answer.'],
    ['order of operations', 'There’s an order for doing math, so everybody gets the same answer.', 'Do the brackets first, then the powers.', 'Next multiply and divide, and last add and subtract, from left to right.'],
    ['percent', 'Percent means out of 100.', 'Write the percent as a fraction or a decimal, so 25 percent is one fourth.', 'Then multiply it by the whole amount.'],
    ['scale', 'A scale says how many times bigger or smaller the copy is.', 'Match the side you know with the same side on the other shape.', 'Multiply by the scale to go bigger, or divide to go smaller.'],
    ['\\bratios?\\b|\\brate|proportion', 'A ratio compares two amounts.', 'Find how much there is for just one.', 'Then multiply to get the amount you need.'],
    ['compound inequal|inequal', 'An inequality says one side is bigger than the other.', 'Solve it the same way as an equation.', 'If you multiply or divide by a negative number, turn the sign around.'],
    ['systems', 'Here two equations share the same x and the same y.', 'Add the equations, or put one inside the other, so only one letter is left.', 'Solve for that letter, then check it in both equations.'],
    ['matri|linear algebra', 'A matrix is numbers in rows and columns.', 'Match a row with a column, one number at a time.', 'Multiply the pairs, then add them up.'],
    ['linear programming', 'We want the best answer that still follows all the rules.', 'Draw the rules to see which points are allowed.', 'Check the corners, because the best answer is at one of them.'],
    ['two-step equation', 'An equation is like a balance. Do the same thing to both sides.', 'First undo the adding or the subtracting.', 'Then undo the multiplying or the dividing.'],
    ['exponential equation|logarithm', 'A logarithm asks which power you need.', 'Write the number as a power of the base.', 'The power is your answer.'],
    ['quadratic equation|complete the square', 'A quadratic has x multiplied by itself.', 'Get the squared part alone on one side.', 'Take the square root of both sides, and remember there can be two answers.'],
    ['parametric', 'Parametric equations use one number, called t, to give both x and y.', 'Put the value of t into each rule.', 'Together the two answers give the point.'],
    ['slope|graph a line', 'Slope tells how steep a line is.', 'Find how much y goes up, and how much x goes across.', 'Divide the up by the across. The line starts where it crosses the y-axis.'],
    ['evaluate|^(?!rational).*expression', 'In an expression, a letter stands for a number.', 'If you know the number, put it in place of the letter.', 'If you’re solving for the letter, undo each step on both sides.'],
    ['^(?!differential).*equation', 'An equation is like a balance. Do the same thing to both sides.', 'Undo what is happening to the letter, one step at a time.', 'Put your answer back in to check it.'],
    ['pythagorean', 'In a right triangle, the two short sides tell you the long one.', 'Square both short sides and add them.', 'Take the square root to get the longest side.'],
    ['law of sines|sine cosine|trigonometry', 'In a right triangle, sine, cosine and tangent compare two sides.', 'Sine is opposite over hypotenuse. Cosine is adjacent over hypotenuse.', 'Tangent is opposite over adjacent. Pick the one that has the sides you know.'],
    ['unit circle|trigonometric', 'On a circle with radius 1, every angle points to a spot.', 'The across part of the spot is the cosine.', 'The up part is the sine.'],
    ['transformation|translation', 'A transformation moves or changes a shape or a graph.', 'A slide adds to the numbers, a flip changes a sign, and a turn swaps x and y.', 'Move one point at a time.'],
    ['congruence|similarity', 'Congruent shapes are the same size and shape. Similar shapes are the same shape only.', 'Match up the sides that go together.', 'For similar shapes, multiply each side by the same number.'],
    ['scientific notation', 'Scientific notation writes big numbers in a short way.', 'The power of 10 says how many places to move the decimal point.', 'A positive power moves it right, and a negative one moves it left.'],
    ['rational exponent', 'A fraction in the power means a root.', 'The bottom number says which root to take.', 'The top number is the normal power.'],
    ['exponential growth|compound interest', 'Here the amount is multiplied by the same number again and again.', 'Turn the growth into a multiplier, so 5 percent more is 1.05.', 'Raise it to the number of times, then multiply by the start.'],
    ['exponent', 'An exponent says how many times to use a number in multiplying.', 'So 2 to the power of 3 is 2 times 2 times 2.', 'Multiply step by step.'],
    ['radical', 'A square root asks which number times itself makes this one.', 'Look for a square number hiding inside.', 'Take its root and put it outside.'],
    ['rational expression', 'A rational expression is a fraction with letters in it.', 'Factor the top and the bottom.', 'Cross out what is the same on both.'],
    ['series convergence|geometric seq', 'In a geometric sequence, you multiply by the same number each time.', 'Divide one term by the one before it to find that number.', 'Multiply again to keep going.'],
    ['arithmetic seq|sequence', 'A sequence is a list of numbers with a rule.', 'Find what changes between two neighbors.', 'Use the same change to get the next one.'],
    ['proof', 'A proof shows that something is always true.', 'Start with what you know for sure.', 'Go one small step at a time, and give a reason for each one.'],
    ['complex', 'A complex number has a real part and an i part.', 'Add the real parts together, and the i parts together.', 'Remember that i times i is negative 1.'],
    ['conic', 'Conic sections are curves like circles, ellipses and parabolas.', 'Look at the number under x squared and the number under y squared.', 'Their square roots tell you how far the curve reaches.'],
    ['limit', 'A limit asks what number a function gets close to.', 'Try putting the number in first.', 'If that works, you have the limit. If not, simplify and try again.'],
    ['vector', 'A vector has a size and a direction.', 'Work with the across parts and the up parts separately.', 'For the length, square both, add them, and take the square root.'],
    ['polynomial zeros', 'A zero is an x-value that makes the answer 0.', 'Set the whole thing equal to 0.', 'Solve it, then put x back in to check.'],
    ['financial', 'Money problems often use percents.', 'Turn the percent into a decimal.', 'Multiply it by the amount of money.'],
    ['chain rule', 'The chain rule is for a function inside another function.', 'Take the derivative of the outside and leave the inside alone.', 'Then multiply by the derivative of the inside.'],
    ['differential equation', 'A differential equation tells you how fast something changes.', 'Find a function whose change fits the rule.', 'Use the starting value to finish it.'],
    ['integra|area under', 'An integral adds up tiny pieces to find the area under a curve.', 'Raise the power by one and divide by the new power.', 'Put in the end number, put in the start number, and subtract.'],
    ['optimization', 'Optimization means finding the biggest or the smallest value.', 'The best spot is where the graph is flat at the top or the bottom.', 'Find the x that makes the slope zero.'],
    ['derivative|calculus', 'A derivative tells how fast something is changing.', 'Bring the power down in front, and make the power one smaller.', 'Then put in the x-value.'],
    ['model', 'A model is a rule that stands for something real.', 'Find which number goes in for the letter.', 'Put it in and work it out.'],
    ['function', 'A function is a machine. A number goes in and one number comes out.', 'Put the number in place of x.', 'If you know what came out, undo each step to find x.']
  ].map(([words, ...lines]) => [new RegExp(words), lines, words]);
  const isEs = () => localStorage.getItem('numoraLanguage') === 'es';
  // The Spanish words are in lesson-teacher-es.js, under the same lesson names.
  function howTo(lesson) {
    const row = HOW.find(([words]) => words.test(lesson.toLowerCase())) || [null, ['First, find what the question is asking for.', 'Next, write down the numbers you know.', 'Then do one step at a time, and check your answer.'], ''];
    return (isEs() && window.numoraTeacherEs?.lines[row[2]]) || row[1];
  }

  // Math signs as words for the voice.
  const spoken = text => String(text)
    .replace(/\p{Extended_Pictographic}|\uFE0F/gu, '').replace(/[“”]/g, '')
    .replace(/\$(\d[\d,.]*\d|\d)/g, '$1 dollars').replace(/(\d)¢/g, '$1 cents').replace(/°/g, ' degrees').replace(/(\d)%/g, '$1 percent')
    .replace(/(\d)\s*\/\s*(\d)/g, '$1 over $2').replace(/f′/g, 'f prime').replace(/→/g, ' goes to ').replace(/∫/g, ' the integral of ')
    .replace(/×|·/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/≈/g, ' is about ')
    .replace(/≤/g, ' is at most ').replace(/≥/g, ' is at least ').replace(/ < /g, ' is less than ').replace(/ > /g, ' is greater than ')
    .replace(/\+/g, ' plus ').replace(/([\d)a-z²])\s*−\s*(?=[\d(a-z])/g, '$1 minus ').replace(/−/g, ' negative ').replace(/(\d)\s+-\s+(?=\d)/g, '$1 minus ').replace(/(^|[\s(,])-(?=\d)/g, '$1negative ')
    .replace(/²/g, ' squared').replace(/³/g, ' cubed').replace(/\^/g, ' to the power of ').replace(/√/g, ' the square root of ').replace(/π/g, ' pi ')
    .replace(/(,|:)\s*\?/g, '$1 what?').replace(/\s+/g, ' ').trim();

  // The same for Spanish.
  const spokenEs = text => String(text)
    .replace(/\p{Extended_Pictographic}|\uFE0F/gu, '').replace(/[“”«»]/g, '')
    .replace(/\$(\d[\d,.]*\d|\d)/g, '$1 dólares').replace(/(\d)¢/g, '$1 centavos').replace(/°/g, ' grados').replace(/(\d)%/g, '$1 por ciento')
    .replace(/(\d)\s*\/\s*(\d)/g, '$1 sobre $2').replace(/f′/g, 'f prima').replace(/→/g, ' va a ').replace(/∫/g, ' la integral de ')
    .replace(/×|·/g, ' por ').replace(/÷/g, ' entre ').replace(/=/g, ' es igual a ').replace(/≈/g, ' es más o menos ')
    .replace(/≤/g, ' es como mucho ').replace(/≥/g, ' es por lo menos ').replace(/ < /g, ' es menor que ').replace(/ > /g, ' es mayor que ')
    .replace(/\+/g, ' más ').replace(/−/g, ' menos ').replace(/(^|[\s(,])-(?=\d)/g, '$1menos ').replace(/(\d)\s+-\s+(?=\d)/g, '$1 menos ')
    .replace(/²/g, ' al cuadrado').replace(/³/g, ' al cubo').replace(/\^/g, ' elevado a ').replace(/√/g, ' la raíz cuadrada de ').replace(/π/g, ' pi ')
    .replace(/(,|:)\s*\?/g, '$1 ¿qué número?').replace(/\s+/g, ' ').trim();
  /* The questions are written in English. In Spanish mode a line is only used when all of it is
     in Spanish (or is just math). The rest stays in English and is read by an English voice. */
  function inSpanish(line) {
    const lesson = window.numoraLessonSpanish?.(line);
    if (lesson) return lesson;
    const changed = window.numoraTranslate?.(line) || line;
    const words = changed.toLowerCase().replace(/\b(sin|cos|tan|log|lim|cm|dx|dy)\b/g, '').match(/[a-záéíóúñü]{2,}/g) || [];
    if (changed === line) return words.length ? null : line;
    return /\b(the|is|are|of|what|how|many|and|you|to|in|with|for|from|by|has|have|there|then|when|if|it|its|on|at|each|both|give|write|find|does|do|so|your|that|this|which|one|two|add|side|sides|number|point|angle|value|line)\b/.test(words.join(' ')) ? null : changed;
  }

  const TEACHER = `<svg class="teacher" viewBox="0 0 130 160" aria-hidden="true"><path class="t-hair" d="M28 62C22 18 94 8 100 58l3 30H26z"/><path class="t-shirt" d="M14 160c0-34 20-46 50-46s50 12 50 46z"/><path class="t-skin" d="M53 98h22v20c-4 8-18 8-22 0z"/><circle class="t-skin" cx="64" cy="66" r="33"/><path class="t-hair" d="M30 62c4-26 26-34 42-28 14 4 24 12 26 28-16-2-28-8-34-18-6 10-18 17-34 18z"/><g class="t-eyes"><circle cx="52" cy="68" r="4"/><circle cx="77" cy="68" r="4"/></g><g class="t-glasses"><circle cx="52" cy="68" r="10"/><circle cx="77" cy="68" r="10"/><path d="M62 67h5"/></g><circle class="t-cheek" cx="42" cy="82" r="5"/><circle class="t-cheek" cx="87" cy="82" r="5"/><path class="t-smile" d="M56 86q8 8 17 0"/><ellipse class="t-mouth" cx="64.500" cy="87" rx="7" ry="5.500"/><g class="t-arm"><path d="M100 138L118 112"/><circle class="t-skin" cx="119" cy="110" r="7"/></g></svg>`;

  let show = null; // the example being taught: { video, steps, at, playing, turn }

  // The worked example is the same kind of question as the one on the page, with other numbers.
  function pickExample(lesson, grade) {
    const now = typeof currentQuestion === 'object' && currentQuestion ? String(currentQuestion.prompt || '') : '';
    return window.questionLikeThis?.(now) || window.gradeLessonQuestion?.(grade, lesson, Number(window.currentLessonQuestionCount || 0) + 11) || null;
  }
  function makeSteps() {
    const lesson = String(window.currentActiveLesson || '').trim(), grade = localStorage.getItem('numoraGrade') || 'Pre-K';
    const example = pickExample(lesson, grade), how = howTo(lesson), steps = [], es = isEs() && window.numoraTeacherEs;
    const nameEs = es && window.numoraTranslate?.(lesson) || lesson;
    const drawing = es ? es.drawing(window.numoraLessonArt?.(lesson).svg || '') : window.numoraLessonArt?.(lesson).svg || '', heading = `<h3>${esc((es ? nameEs : lesson) || say('How to do it', 'Cómo se hace'))}</h3>${drawing}`;
    if (es) steps.push({ text: `¡Hola, soy la señorita Numi! ${lesson && nameEs !== lesson ? `Vamos a aprender esto: ${nameEs}.` : 'Vamos a ver cómo se hace este tipo de pregunta.'}`, board: heading });
    else steps.push({ text: !lesson ? 'Hi, I’m Miss Numi! Let’s see how to do this kind of question.' : `Hi, I’m Miss Numi! Let’s learn about ${lesson.toLowerCase().replace(/\b(2d|3d)\b/g, d => d.toUpperCase()).replace('pythagorean', 'Pythagorean').replace('bayesian', 'Bayesian')}.`, board: heading });
    how.forEach((text, i) => steps.push({ text, board: `${heading}<ol>${how.slice(0, i + 1).map(line => `<li>${esc(line)}</li>`).join('')}</ol>` }));
    if (!example) return steps;
    const asked = es ? inSpanish(example.prompt) : '';
    const art = window.numoraPictureFor?.(example.prompt), top = `<h3>${esc(asked || example.prompt)}</h3>${art ? `<div class="lmh teach-art" role="img" aria-label="${esc(art.label)}">${art.art}</div>` : drawing}`;
    if (es) {
      steps.push({ text: asked ? `Mira este ejemplo. ${asked}` : 'Mira este ejemplo. La pregunta está en inglés, así que la leo en inglés.', board: top });
      if (!asked) steps.push({ text: example.prompt, board: top, lang: 'en' });
    } else steps.push({ text: `Here’s an example. ${example.prompt}`, board: top });
    if (art) steps.push({ text: `${say('Look at the picture.', 'Mira el dibujo.')} ${art.text}`, board: top });
    const plain = document.createElement('textarea'), lines = [];
    String(example.explanation || '').split(/<br\s*\/?>/i).forEach(part => {
      plain.innerHTML = part.replace(/<[^>]*>/g, '');
      lines.push(...plain.value.split(/(?<=[^.\s][.!?])\s+(?=[A-Z0-9(√])/).map(line => line.trim()).filter(Boolean));
    });
    const work = count => `${top}<div class="teach-work">${lines.slice(0, count).map(line => `<p>${esc(es && inSpanish(line) || line)}</p>`).join('')}</div>`;
    lines.forEach((text, i) => {
      const line = es ? inSpanish(text) : text;
      steps.push({ text: line || text, board: work(i + 1), lang: line ? '' : 'en' });
    });
    steps.push({ text: say(`So the answer is ${example.answer}. Now you try one!`, `Entonces la respuesta es ${example.answer}. ¡Ahora te toca a ti!`), board: `${work(lines.length)}<p class="teach-answer">${esc(example.answer)}</p>` });
    return steps;
  }

  const quiet = () => !canTalk || localStorage.getItem('numoraMasterMute') === 'true' || localStorage.getItem('numoraTeacherVoice') === 'false';
  function hush() {
    if (!show) return;
    show.turn++;
    clearTimeout(show.timer);
    if (show.talking) synth.cancel();
    show.talking = false;
    show.video.classList.remove('talking');
  }
  function draw() {
    const { video, steps, at, playing } = show, step = steps[at];
    video.querySelector('.teach-says').textContent = step.text;
    video.querySelector('.teach-board').innerHTML = step.board;
    video.querySelector('.teach-count').textContent = say(`Step ${at + 1} of ${steps.length}`, `Paso ${at + 1} de ${steps.length}`);
    video.querySelector('.teach-bar i').style.width = `${(at + 1) / steps.length * 100}%`;
    video.querySelector('[data-teach="back"]').disabled = at === 0;
    video.querySelector('[data-teach="next"]').disabled = at === steps.length - 1;
    const over = !playing && at === steps.length - 1 && show.done;
    video.querySelector('[data-teach="play"]').textContent = playing ? say('❚❚ Pause', '❚❚ Pausa') : over ? say('↻ Watch again', '↻ Ver otra vez') : say('▶ Play', '▶ Seguir');
    video.querySelector('[data-teach="voice"]').textContent = quiet() ? say('🔇 Voice off', '🔇 Sin voz') : say('🔊 Voice on', '🔊 Con voz');
    const button = video.querySelector('.video-play');
    button.textContent = playing ? '❚❚' : '▶';
    button.setAttribute('aria-label', playing ? say('Pause the teacher', 'Pausar') : say('Play the example lesson', 'Ver el ejemplo'));
    button.setAttribute('aria-pressed', String(playing));
  }
  function finishStep() {
    if (show.at < show.steps.length - 1) { show.at++; teach(); }
    else { hush(); show.playing = false; show.done = true; draw(); }
  }
  // Shows a step and says it. Without a voice, the words stay long enough to read.
  function teach() {
    hush();
    draw();
    if (!show.playing) return;
    const step = show.steps[show.at], spanish = isEs() && window.numoraTeacherEs && step.lang !== 'en';
    const turn = show.turn, mine = () => show && show.turn === turn, text = (spanish ? spokenEs : spoken)(step.text);
    const reading = Math.max(2500, text.split(' ').length * 420);
    const next = () => { if (mine()) finishStep(); };
    if (quiet()) { show.timer = setTimeout(next, reading); return; }
    const line = new SpeechSynthesisUtterance(text);
    let started = false;
    line.lang = spanish ? 'es-US' : 'en-US';
    // Pick a voice that really speaks Spanish, so it doesn't sound like English.
    if (spanish) { const voices = synth.getVoices().filter(v => /^es/i.test(v.lang)); line.voice = voices.find(v => /US|MX|419/i.test(v.lang)) || voices[0] || null; if (line.voice) line.lang = line.voice.lang; }
    line.onstart = () => { started = true; if (mine()) show.video.classList.add('talking'); };
    line.onend = () => { if (mine()) { show.talking = false; show.video.classList.remove('talking'); show.timer = setTimeout(next, 450); } };
    // Something else started talking, like Read question, so the teacher waits. A broken voice falls back to reading.
    line.onerror = event => { if (!mine()) return; show.talking = false; show.video.classList.remove('talking'); if (/interrupted|canceled/.test(event.error)) pause(); else show.timer = setTimeout(next, reading); };
    if (synth.speaking || synth.pending) synth.cancel();
    show.talking = true;
    synth.speak(line);
    // Some devices have no voices, and then nothing ever starts.
    show.timer = setTimeout(() => {
      if (!mine()) return;
      if (!started) next(); else show.timer = setTimeout(next, reading * 3 + 8000);
    }, Math.max(3500, reading));
  }
  function pause() { hush(); show.playing = false; draw(); }
  function start(video) {
    const steps = makeSteps();
    let box = video.querySelector('.teach');
    if (!box) {
      box = document.createElement('div');
      box.className = 'teach';
      box.innerHTML = `<div class="teach-stage">${TEACHER}<p class="teach-says" aria-live="polite"></p></div><div class="teach-board"></div><div class="teach-bar" aria-hidden="true"><i></i></div><div class="teach-row"><span class="teach-count"></span><button type="button" data-teach="back">◀ ${say('Back', 'Atrás')}</button><button type="button" data-teach="play"></button><button type="button" data-teach="next">${say('Next', 'Siguiente')} ▶</button><button type="button" data-teach="voice"></button><button type="button" data-teach="close">✕ ${say('Close', 'Cerrar')}</button></div>`;
      if (isEs()) box.dataset.keepWords = '';
      video.append(box);
    }
    show = { video, steps, at: 0, playing: true, turn: 0, done: false };
    video.classList.add('playing', 'teaching');
    teach();
  }
  function close() {
    pause();
    show.video.classList.remove('playing', 'teaching');
    show.video.querySelector('.teach').remove();
    show.video.querySelector('.video-play').focus({ preventScroll: true });
    show = null;
  }
  function playPause() {
    if (show.playing) { pause(); return; }
    if (show.done) { show.at = 0; show.done = false; }
    show.playing = true;
    teach();
  }

  window.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null, button = target?.closest('[data-teach]'), video = target?.closest('.lesson-video');
    if (!video || (!button && !target.closest('.video-play'))) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!button) { if (show?.video === video) playPause(); else start(video); return; }
    if (!show) return;
    const act = button.dataset.teach;
    if (act === 'play') playPause();
    else if (act === 'close') close();
    else if (act === 'voice') { localStorage.setItem('numoraTeacherVoice', String(localStorage.getItem('numoraTeacherVoice') === 'false')); teach(); }
    else { show.at = Math.min(show.steps.length - 1, Math.max(0, show.at + (act === 'next' ? 1 : -1))); show.done = false; teach(); }
  }, true);

  // The teacher is in the little picture too, and stops when the learner leaves or gets a new question.
  function dress() {
    if (show && !show.video.isConnected) { hush(); show = null; }
    const art = content.querySelector('.lesson-video .video-art');
    if (!art || art.querySelector('.teacher')) return;
    art.insertAdjacentHTML('afterbegin', TEACHER);
    const line = art.parentElement.querySelector('.video-copy small'), title = art.parentElement.querySelector('.video-copy strong');
    if (title && !window.currentActiveLesson) title.textContent = say('Watch: how to do it', 'Mira cómo se hace');
    if (line) line.textContent = say('Miss Numi shows you how, with a picture and her voice.', 'Miss Numi te enseña cómo, con un dibujo y su voz.');
    art.querySelector('.video-play').setAttribute('aria-label', say('Play the example lesson', 'Ver el ejemplo'));
  }
  new MutationObserver(dress).observe(content, { childList: true, subtree: true });
  window.addEventListener('pagehide', () => hush());
  dress();
  window.numoraTeacher = { howTo, spoken, matched: lesson => HOW.some(([words]) => words.test(lesson.toLowerCase())), makeSteps, spokenEs, rows: HOW.map(row => row[2]) };
})();
