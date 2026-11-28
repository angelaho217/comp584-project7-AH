// Day 9: find the first number that breaks the pair-sum rule and its matching range.
// process.argv: https://nodejs.org/api/process.html#processargv
const fs = require('node:fs');
const path = require('node:path');

// read the input numbers and convert them from text into numbers
const numbers = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8')
  .trim().split(/\s+/).filter(Boolean).map(Number);

// use 25 numbers by default; an optional argument lets us use the sample's preamble
const preambleLength = Number(process.argv[2] || 25);

// check whether a number is the sum of two different preamble entries
function isValid(index) {
  const seen = new Set();

  for (let i = index - preambleLength; i < index; i += 1) {
    // check whether the needed partner has already appeared
    const needed = numbers[index] - numbers[i];

    if (seen.has(needed)) return true;

    // save this number so a later number can use it as a partner
    seen.add(numbers[i]);
  }

  return false;
}

// find the first number that does not follow the pair-sum rule
const invalidIndex = numbers.findIndex(
  (_, index) => index >= preambleLength && !isValid(index)
);
const invalid = numbers[invalidIndex];

// find consecutive numbers that add up to the invalid number
let start = 0;
let sum = 0;
let weakness = null;

for (let end = 0; end < invalidIndex; end += 1) {
  sum += numbers[end];

  // remove numbers from the start while the range is too large
  while (sum > invalid && start < end) {
    sum -= numbers[start];
    start += 1;
  }

  if (sum === invalid && end - start >= 1) {
    // the encryption weakness is the smallest plus largest number in the range
    const range = numbers.slice(start, end + 1);
    weakness = Math.min(...range) + Math.max(...range);
    break;
  }
}

// print the invalid number and the encryption weakness
console.log('Part 1:', invalid);
console.log('Part 2:', weakness);