const student = require('../student.json');
const studentInfo = require('./StudentInfo');
const Person = require('./Person');

function EmployeeInfo(name, salary) {
  console.log(`Welcome ${name}. Your monthly salary is ${salary}.`);
}
const EmpSkills = (skill, id, labGroup) => console.log(`Student ID: ${id}\nSkill: ${skill}\nLab group: ${labGroup}`);

console.log(`${student.name} | ${student.id}`);
console.log('This is my first program');
console.log('Program run on: ' + new Date().toLocaleString('en-GB'));
EmployeeInfo('John', 50000);
EmployeeInfo('Mary', 46000);
EmpSkills('Java', student.id, process.argv[2] || 'group not provided');
console.log('Student:', studentInfo.getName());
console.log('University:', studentInfo.Location());
console.log('Example date of birth:', studentInfo.dob);
console.log('Grade for 65:', studentInfo.Studentgrade(65));
console.log('Person module:', new Person('Jim', 24, 'jim@example.com').getPersonInfo());

