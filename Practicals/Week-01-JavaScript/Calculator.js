const student = require('../student.json');
const prompt = require('prompt-sync')({ sigint: true });

function calculate(numbers, operator) {
  if (numbers.length < 2 || !numbers.every(Number.isFinite)) throw new Error('Enter at least two valid numbers.');
  switch (operator) {
    case '+': return numbers.reduce((left, right) => left + right);
    case '-': return numbers.reduce((left, right) => left - right);
    case '*': return numbers.reduce((left, right) => left * right);
    case '/':
      if (numbers.slice(1).includes(0)) throw new Error('Cannot divide by zero.');
      return numbers.reduce((left, right) => left / right);
    default: throw new Error('Choose +, -, * or /.');
  }
}

if (require.main === module) {
  console.log(`${student.name} | ${student.id}`);
  try {
    const args = process.argv.slice(2);
    const operator = args.shift() ?? prompt('Operation (+, -, *, /): ');
    const input = args.length ? args : prompt('Numbers separated by spaces: ').trim().split(/\s+/);
    const result = calculate(input.map(value => value.trim() ? Number(value) : NaN), operator);
    console.log(`${input.join(` ${operator} `)} = ${result}`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
module.exports = { calculate };
