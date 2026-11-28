// Day 6: count questions answered yes by anyone and by everyone in each group.
// Set: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
const fs = require('node:fs');
const path = require('node:path');

// read answers; blank lines separate groups of people
const raw = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8').trim();
const groups = raw ? raw.split(/\r?\n\s*\r?\n/) : [];

let anyoneTotal = 0;
let everyoneTotal = 0;

for (const group of groups) {
  // make a list containing each person's answers in this group
  const people = group.split(/\r?\n/).filter(Boolean);

  // a Set keeps each yes answer only once, even when several people chose it
  const anyone = new Set(people.join(''));

  // start with one person's answers and keep only answers each next person gave
  const everyone = people.reduce(
    (common, person) =>
      new Set([...common].filter((answer) => person.includes(answer))),
    new Set(people[0] || '')
  );

  // add this group's counts to the totals
  anyoneTotal += anyone.size;
  everyoneTotal += everyone.size;
}

// print the totals
console.log('Part 1:', anyoneTotal);
console.log('Part 2:', everyoneTotal);