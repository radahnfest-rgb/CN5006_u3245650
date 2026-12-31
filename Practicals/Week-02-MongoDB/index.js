const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { MongoClient } = require('mongodb');
const { parse } = require('csv-parse/sync');
const pipelines = require('./pipelines');
const student = require('../student.json');

async function main() {
  const source = readFileSync(join(__dirname, 'people.csv'));
  const rows = parse(source, { bom: true, columns: true, skip_empty_lines: true }).map(row => ({
    ...row,
    age: Number(row.age),
    salary: Number(row.salary)
  }));
  const client = new MongoClient(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017', { serverSelectionTimeoutMS: 5000 });
  try {
    console.log(`${student.name} | ${student.id}`);
    const people = client.db('PeopleDB').collection('people');
    const imported = await people.bulkWrite(rows.map((row, index) => ({
      updateOne: { filter: { _id: 'course-csv-' + (index + 1) }, update: { $set: row }, upsert: true }
    })));
    console.log('CSV rows processed:', rows.length, '| inserted:', imported.upsertedCount);
    const entry = { _id: 'week2-u3245650-crud', firstName: 'Alex', lastName: 'Reed', gender: 'Female', age: 25,
      email: 'alex.reed@example.com', education: 'Bachelor', salary: 3900, maritalstatus: 'Single' };
    await people.updateOne({ _id: entry._id }, { $setOnInsert: entry }, { upsert: true });
    console.log('Inserted:', await people.findOne({ _id: entry._id }));
    await people.updateOne({ _id: entry._id }, { $set: { salary: 4100 } });
    console.log('Updated:', await people.findOne({ _id: entry._id }));
    console.log('Deleted:', (await people.deleteOne({ _id: entry._id })).deletedCount);
    for (const [name, pipeline] of Object.entries(pipelines)) {
      console.log(name);
      console.table(await people.aggregate(pipeline).toArray());
    }
  } finally {
    await client.close();
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });

