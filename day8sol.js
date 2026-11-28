// Day 8: find the loop, then fix one jmp or nop instruction.
// Set: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
const fs = require('node:fs');
const path = require('node:path');

// read each instruction and separate its operation from its signed number
const program = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8')
  .trim().split(/\r?\n/).filter(Boolean).map((line) => {
    const [op, value] = line.split(' ');
    return { op, value: Number(value) };
  });

// run the instructions and report whether the program finished
function run(code) {
  // pointer tracks the current instruction; accumulator stores the acc total
  let pointer = 0;
  let accumulator = 0;

  // remember which instructions have already run so we can detect a loop
  const visited = new Set();

  // stop if the program reaches its end or tries to repeat an instruction
  while (pointer < code.length && !visited.has(pointer)) {
    visited.add(pointer);
    const instruction = code[pointer];

    if (instruction.op === 'acc') {
      accumulator += instruction.value;
      pointer += 1;
    } else if (instruction.op === 'jmp') {
      pointer += instruction.value;
    } else {
      // nop means move to the next instruction
      pointer += 1;
    }
  }

  // the program terminates when the pointer moves just past the last instruction
  return { accumulator, terminated: pointer === code.length };
}

// run the original program; its accumulator is the answer for part 1
console.log('Part 1:', run(program).accumulator);

let repaired = null;

// try changing each jmp or nop one at a time
for (let i = 0; i < program.length; i += 1) {
  if (program[i].op === 'acc') continue;

  // switch this instruction temporarily, then run the changed program
  const original = program[i].op;
  program[i].op = original === 'jmp' ? 'nop' : 'jmp';
  const attempt = run(program);

  // restore the instruction before trying another change
  program[i].op = original;

  // save the accumulator if this change lets the program finish
  if (attempt.terminated) {
    repaired = attempt.accumulator;
    break;
  }
}

// print the accumulator from the repaired program
console.log('Part 2:', repaired);