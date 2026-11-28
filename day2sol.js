// Day 2: check passwords using the two rules from the puzzle.
// String.match: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match
const fs = require('node:fs');
const path = require('node:path');

// read each password policy as one line
const lines = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8')
  .trim().split(/\r?\n/).filter(Boolean);

let countValid = 0;
let positionValid = 0;

for (const line of lines) {
  // separate the password limits, required letter, and password from this line
  const [, lowText, highText, letter, password] =
    line.match(/^(\d+)-(\d+) ([a-z]): ([a-z]+)$/) || [];

  // skip the line if it does not match the expected format
  if (!password) continue;

  // convert the limits from text to numbers
  const low = Number(lowText);
  const high = Number(highText);

  // count how many times the required letter appears
  const occurrences = [...password]
    .filter((character) => character === letter).length;

  // part 1 checks whether the letter count is between the two limits
  if (occurrences >= low && occurrences <= high) countValid += 1;

  // part 2 uses one-based positions and requires exactly one position to match
  if ((password[low - 1] === letter) !== (password[high - 1] === letter)) {
    positionValid += 1;
  }
}

// print the number of valid passwords for each rule
console.log('Part 1:', countValid);
console.log('Part 2:', positionValid);