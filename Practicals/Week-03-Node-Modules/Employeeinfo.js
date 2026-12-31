const student = require('../student.json');

exports.getName = () => student.name;
exports.Location = () => 'University of East London';
exports.dob = '2000-01-15';
exports.Studentgrade = (marks) => {
  if (!Number.isFinite(marks) || marks < 0 || marks > 100) throw new RangeError('Enter a mark from 0 to 100.');
  if (marks >= 70) return 'A grade';
  if (marks >= 50) return 'B grade';
  if (marks >= 40) return 'C grade';
  return 'Fail';
};

