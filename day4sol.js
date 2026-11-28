// Day 4: check passports for required fields and valid field values.
// Regular expressions: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions
const fs = require('node:fs');
const path = require('node:path');

// read the passports; blank lines separate one passport from the next
const raw = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8').trim();

// these fields must be present for part 1
const required = ['byr', 'iyr', 'eyr', 'hgt', 'hcl', 'ecl', 'pid'];

// split the input into passports, then put each passport's fields in an object
const passports = raw
  ? raw.split(/\r?\n\s*\r?\n/).map((block) =>
      Object.fromEntries(block.split(/\s+/).map((field) => field.split(':')))
    )
  : [];

// return true only when all required fields are present
const hasRequired = (passport) =>
  required.every((key) => passport[key] !== undefined);

// check that every field has a value in the range and format required
function valid(passport) {
  // make sure the year has four digits and is in the allowed range
  const year = (key, min, max) =>
    /^\d{4}$/.test(passport[key] || '') &&
    Number(passport[key]) >= min &&
    Number(passport[key]) <= max;

  // check the height and apply the range for centimeters or inches
  const height = (value) => {
    const match = (value || '').match(/^(\d+)(cm|in)$/);

    if (!match) return false;

    const amount = Number(match[1]);

    if (match[2] === 'cm') return amount >= 150 && amount <= 193;
    return amount >= 59 && amount <= 76;
  };

  // every condition below must be true for the passport to be valid
  return year('byr', 1920, 2002) &&
    year('iyr', 2010, 2020) &&
    year('eyr', 2020, 2030) &&
    height(passport.hgt) &&
    /^#[0-9a-f]{6}$/.test(passport.hcl || '') &&
    /^(amb|blu|brn|gry|grn|hzl|oth)$/.test(passport.ecl || '') &&
    /^\d{9}$/.test(passport.pid || '');
}

// count passports with required fields
console.log('Part 1:', passports.filter(hasRequired).length);

// count passports with required fields and valid field values
console.log(
  'Part 2:',
  passports.filter((passport) => hasRequired(passport) && valid(passport)).length
);