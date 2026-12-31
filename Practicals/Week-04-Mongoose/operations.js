const Person = require('./Person');

function insertOne(data) {
  return new Person(data).save();
}

function insertMany(records) {
  return Person.insertMany(records);
}

function findAll(filter = {}) {
  return Person.find(filter).sort({ salary: 1, name: 1 }).lean();
}

function findFemalesOver30(filter = {}) {
  return findAll({ ...filter, gender: 'Female', age: { $gte: 30 } });
}

function countDocuments(filter = {}) {
  return Person.countDocuments(filter);
}

function deleteManyPersons(filter) {
  return Person.deleteMany(filter);
}

function updateManyPersons(filter, changes) {
  return Person.updateMany(filter, { $set: changes }, { runValidators: true });
}

function findByCity(city) {
  return findAll({ city });
}

module.exports = { insertOne, insertMany, findAll, findFemalesOver30, countDocuments, deleteManyPersons, updateManyPersons, findByCity };
