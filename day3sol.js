// Day 3: count trees while moving across a map that repeats horizontally.
// Remainder operator: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
const fs = require('node:fs');
const path = require('node:path');

// read the map one row at a time
const rows = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8')
  .trim().split(/\r?\n/);

// remember the map width so we can wrap around horizontally
const width = rows[0].length;

function countTrees(right, down) {
  // this variable counts the trees seen on this slope
  let trees = 0;

  // start after moving right and down from the top-left
  for (let row = down, column = right; row < rows.length; row += down, column += right) {
    // use the remainder to wrap the column back to the map's left edge
    if (rows[row][column % width] === '#') trees += 1;
  }

  // return the number of trees found on this slope
  return trees;
}

// part 1 uses the slope of 3 right and 1 down
const part1 = countTrees(3, 1);

// part 2 multiplies the tree counts from these five slopes
const slopes = [[1, 1], [3, 1], [5, 1], [7, 1], [1, 2]];
const part2 = slopes.reduce(
  (product, [right, down]) => product * countTrees(right, down),
  1
);

// print both answers
console.log('Part 1:', part1);
console.log('Part 2:', part2);