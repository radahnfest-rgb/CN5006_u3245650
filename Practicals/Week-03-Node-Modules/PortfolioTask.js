const student = require('../student.json');
const prompt = require('prompt-sync')({ sigint: true });
const [inputName, inputId, inputGroup, inputLanguage] = process.argv.slice(2);
const name = inputName || prompt(`Full name [${student.name}]: `) || student.name;
const id = inputId || prompt(`Student ID [${student.id}]: `) || student.id;
const group = inputGroup || prompt('Lab group number or name: ');
const language = inputLanguage || prompt('Favourite programming language [JavaScript]: ') || 'JavaScript';
const showLanguage = value => console.log('Favourite programming language:', value);
const digits = id.match(/\d{4}$/)?.[0];

if (!digits || !group.trim()) {
  console.error('Enter a lab group and a student ID ending in four digits.');
  process.exitCode = 1;
} else {
  console.log(`Student name: ${name}\nStudent ID: ${id}\nLab group: ${group}`);
  console.log('Current date and time:', new Date().toLocaleString('en-GB'));
  showLanguage(language);
  console.log('Verification number:', [...digits].reduce((sum, digit) => sum + Number(digit), 0));
}
