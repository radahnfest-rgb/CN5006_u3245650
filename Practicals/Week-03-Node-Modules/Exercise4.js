const os = require('node:os');
const util = require('node:util');
const student = require('../student.json');

console.log(`${student.name} | ${student.id}`);
console.log('Temporary directory:', os.tmpdir());
console.log('Hostname:', os.hostname());
console.log('Platform and release:', os.platform(), os.release());
console.log('Uptime in hours:', (os.uptime() / 3600).toFixed(2));
console.log('User info:', util.inspect(os.userInfo()));
console.log('Total memory in GB:', (os.totalmem() / 1e9).toFixed(2));
console.log('Free memory in GB:', (os.freemem() / 1e9).toFixed(2));
console.log('CPUs:', util.inspect(os.cpus()));
console.log('Network interfaces:', util.inspect(os.networkInterfaces()));
