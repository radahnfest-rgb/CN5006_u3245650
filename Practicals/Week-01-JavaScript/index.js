const student = require('../student.json');
const prompt = require('prompt-sync')({ sigint: true });

function classifyNumber(value) {
  if (value > 0) return 'positive';
  if (value < 0) return 'negative';
  return 'zero';
}

function run(args = process.argv.slice(2)) {
  console.log(`${student.name} | ${student.id}`);
  console.log('This is my first program');
  console.log('Welcome John, your monthly salary is 500000');
  console.log('The sum of 5 and 3 is: ' + (5 + 3));
  const name = args[0] ?? prompt('Enter your name: ');
  const input = args[1] ?? prompt('Enter a number: ');
  if (input.trim() === '' || !Number.isFinite(Number(input))) throw new Error('Enter a valid number.');
  console.log(`Hello, ${name}. The number is ${classifyNumber(Number(input))}.`);
}

if (require.main === module) {
  try { run(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { classifyNumber };
