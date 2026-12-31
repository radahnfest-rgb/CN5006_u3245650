const mongoose = require('mongoose');
const { connectDatabase } = require('../common/database');
const operations = require('./operations');
const student = require('../student.json');

async function main() {
  const labRun = 'week4-u3245650';
  const filter = { labRun };
  const city = process.argv[2] || 'London';
  try {
    await connectDatabase('Week4');
    console.log(`${student.name} | ${student.id}`);
    await operations.deleteManyPersons(filter);
    const inserted = await operations.insertOne({ labRun, name: 'NHQ', age: 35, gender: 'Male', salary: 4400, city: 'London' });
    console.log('Inserted one:', inserted.toObject());
    const people = [
      { name: 'SimonNHQ', age: 42, gender: 'Male', salary: 3456, city: 'Birmingham' },
      { name: 'NeeshaNN', age: 53, gender: 'Female', salary: 1000, city: 'Manchester' },
      { name: 'MaryNHQ', age: 27, gender: 'Female', salary: 5402, city: 'London' },
      { name: 'MikeNJQ', age: 40, gender: 'Male', salary: 4519, city: 'Manchester' },
      { name: 'Asha', age: 34, gender: 'Female', salary: 4950, city: 'London' }
    ];
    console.log('Inserted many:', (await operations.insertMany(people.map(person => ({ ...person, labRun })))).length);
    console.log('All people by salary:');
    console.table(await operations.findAll(filter), ['name', 'age', 'gender', 'salary', 'city']);
    console.log('Females aged 30 or above:');
    console.table(await operations.findFemalesOver30(filter), ['name', 'age', 'salary']);
    console.log('Total documents:', await operations.countDocuments(filter));
    console.log('Deleted age 45 or above:', (await operations.deleteManyPersons({ ...filter, age: { $gte: 45 } })).deletedCount);
    console.log('Female salaries updated:', (await operations.updateManyPersons({ ...filter, gender: 'Female' }, { salary: 5555 })).modifiedCount);
    console.log(`People from ${city}:`);
    console.table(await operations.findByCity(city), ['name', 'age', 'salary', 'city']);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
main();
