// Day 1: find two and three entries that add to 2020, then multiply them.
// fs.readFileSync: https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// Array methods: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
const fs = require('node:fs');
const path = require('node:path');

// read the puzzle input file and convert each line into a number
const numbers = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8')
  .trim().split(/\s+/).filter(Boolean).map(Number);

function findProduct(target, count) {
  // this helper chooses a different number each time until it has enough numbers
  function choose(start, remaining, sum, product) {
    // if no more numbers are needed, return the product only when the sum is right
    if (remaining === 0) return sum === target ? product : null;

    // start at the next unused position so one input number cannot be reused
    for (let i = start; i <= numbers.length - remaining; i += 1) {
      const answer = choose(i + 1, remaining - 1, sum + numbers[i], product * numbers[i]);

      // return as soon as a matching group has been found
      if (answer !== null) return answer;
    }

    // return null when this group of choices does not add up to the target
    return null;
  }

  // begin with zero numbers chosen, a sum of zero, and a product of one
  return choose(0, count, 0, 1);
}

// part 1 looks for two entries; part 2 looks for three entries
console.log('Part 1:', findProduct(2020, 2));
console.log('Part 2:', findProduct(2020, 3));