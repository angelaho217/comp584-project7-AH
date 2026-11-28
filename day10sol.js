// Day 10: count joltage differences and valid adapter arrangements.
// Array.sort: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
const fs = require('node:fs');
const path = require('node:path');

// read the ratings, convert them to numbers, and sort from lowest to highest
const adapters = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8')
  .trim().split(/\s+/).filter(Boolean).map(Number).sort((a, b) => a - b);

// add the charging outlet (0) and the device (3 more than the largest adapter)
const chain = [0, ...adapters, (adapters[adapters.length - 1] || 0) + 3];

let oneJolt = 0;
let threeJolt = 0;

// compare each adapter to the one before it and count the differences
for (let i = 1; i < chain.length; i += 1) {
  const difference = chain[i] - chain[i - 1];

  if (difference === 1) oneJolt += 1;
  if (difference === 3) threeJolt += 1;
}

// ways stores how many arrangements can reach each joltage value
const ways = new Map([[0, 1]]);

for (const joltage of chain.slice(1)) {
  // an adapter can connect to ratings 1, 2, or 3 jolts lower
  ways.set(
    joltage,
    (ways.get(joltage - 1) || 0) +
      (ways.get(joltage - 2) || 0) +
      (ways.get(joltage - 3) || 0)
  );
}

// print the difference product and total arrangements
console.log('Part 1:', oneJolt * threeJolt);
console.log('Part 2:', ways.get(chain[chain.length - 1]));