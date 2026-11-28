// Day 5: decode boarding passes to find the highest and missing seat IDs.
// String.replace: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
const fs = require('node:fs');
const path = require('node:path');

// read the boarding pass codes from the input file
const passes = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8')
  .trim().split(/\r?\n/).filter(Boolean);

// F and L mean 0; B and R mean 1, so each pass becomes a binary number
const ids = passes.map((pass) =>
  parseInt(pass.replace(/[FL]/g, '0').replace(/[BR]/g, '1'), 2)
);

// store seat IDs in a Set so we can check quickly if a seat is occupied
const occupied = new Set(ids);

// the largest seat ID is the answer to part 1
const maximum = Math.max(...ids);
let missing = null;

// find an empty seat with occupied seats immediately before and after it
for (let id = 1; id < maximum; id += 1) {
  if (!occupied.has(id) && occupied.has(id - 1) && occupied.has(id + 1)) {
    missing = id;
  }
}

// print the highest and missing seat IDs
console.log('Part 1:', maximum);
console.log('Part 2:', missing);