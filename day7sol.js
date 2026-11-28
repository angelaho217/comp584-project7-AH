// Day 7: find which bag colors can contain shiny gold and count bags inside it.
// Map: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
const fs = require('node:fs');
const path = require('node:path');

// read each bag rule as a separate line
const lines = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8')
  .trim().split(/\r?\n/).filter(Boolean);

// contents stores the colors and numbers of bags each color contains
const contents = new Map();

// parents stores which outer bag colors can contain each inner color
const parents = new Map();

for (const line of lines) {
  // separate the outer bag color from the list of bags inside it
  const [, outer, innerText] = line.match(/^(.+?) bags contain (.+)\.$/) || [];

  if (!outer) continue;

  const children = [];

  // some rules say that a color contains no other bags
  if (innerText !== 'no other bags') {
    for (const item of innerText.split(', ')) {
      // separate each inner bag's quantity and color
      const [, amount, color] = item.match(/^(\d+) (.+?) bags?$/) || [];

      if (!color) continue;

      children.push([color, Number(amount)]);

      // record that this outer color can contain the inner color
      if (!parents.has(color)) parents.set(color, new Set());
      parents.get(color).add(outer);
    }
  }

  contents.set(outer, children);
}

// start with colors that directly contain shiny gold
const canContain = new Set();
const pending = [...(parents.get('shiny gold') || [])];

// follow their parent rules to find every color that can eventually contain it
while (pending.length) {
  const color = pending.pop();

  if (!canContain.has(color)) {
    canContain.add(color);
    pending.push(...(parents.get(color) || []));
  }
}

// count the bags inside a color, including bags inside its child bags
function countInside(color) {
  return (contents.get(color) || []).reduce(
    (sum, [child, amount]) => sum + amount * (1 + countInside(child)),
    0
  );
}

// print both answers
console.log('Part 1:', canContain.size);
console.log('Part 2:', countInside('shiny gold'));