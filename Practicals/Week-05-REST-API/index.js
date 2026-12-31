const { readFile } = require('node:fs/promises');
const { join } = require('node:path');
const { createApp, finishApp, badRequest, listen } = require('../common/http');
const { connectDatabase } = require('../common/database');
const people = require('./Week4lab');

const app = createApp();
const personFields = ['name', 'age', 'gender', 'salary', 'city'];

function fields(input, allowed) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw badRequest('Provide a JSON object.');
  return Object.fromEntries(allowed.filter(key => Object.hasOwn(input, key)).map(key => [key, input[key]]));
}

function condition(input) {
  const filter = fields(input, [...personFields, 'minimumAge']);
  if (!Object.keys(filter).length) throw badRequest('Specify at least one valid filter field.');
  if (Object.values(filter).some(value => !['string', 'number'].includes(typeof value) || String(value).trim() === '')) {
    throw badRequest('Filter values must be nonempty strings or numbers.');
  }
  if (Object.hasOwn(filter, 'minimumAge')) {
    const minimum = Number(filter.minimumAge);
    if (!Number.isInteger(minimum) || minimum < 0 || minimum > 130 || Object.hasOwn(filter, 'age')) {
      throw badRequest('Provide a valid minimumAge without an exact age.');
    }
    delete filter.minimumAge;
    filter.age = { $gte: minimum };
  }
  return filter;
}

function details(req, status = 200) {
  return { status: status < 400, statusCode: status, requestedAt: new Date().toISOString(), requestUrl: req.originalUrl, requestMethod: req.method };
}

function students() {
  return readFile(join(__dirname, 'Students.json'), 'utf8').then(JSON.parse);
}

app.get('/', (req, res) => res.send('Hello World! Express REST API'));
app.get('/about', (req, res) => res.send('CN5006 student records and employee REST API'));
app.get('/users/:userId/books/:bookId', (req, res) => res.json(req.params));
app.get('/GetStudents', async (req, res) => res.json({ ...details(req), studentData: await students() }));
app.get('/GetStudent/:id', async (req, res) => {
  const student = (await students())['Student' + req.params.id];
  if (!student) return res.status(404).json({ ...details(req, 404), message: 'Student Not Found' });
  res.json({ ...details(req), studentData: student });
});
app.get('/studentinfo', (req, res) => res.sendFile('StudentInfo.html', { root: __dirname }));
app.post('/submit-data', (req, res) => {
  const { firstName, lastName, email, myAge, gender, Qual } = req.body;
  res.json({ message: 'Form Details', data: {
    name: [firstName, lastName].filter(Boolean).join(' '),
    email, age: myAge, gender, qualifications: [Qual ?? []].flat()
  } });
});
app.get('/Showform', (req, res) => res.sendFile('Personform.html', { root: __dirname }));
app.post('/insertOne', async (req, res) => {
  const data = await people.insertOne(fields(req.body, personFields));
  res.status(201).json({ message: 'Person inserted successfully', data });
});
app.get('/persons', async (req, res) => res.json(await people.findAll()));
app.post('/insertMany', async (req, res) => {
  if (!Array.isArray(req.body) || req.body.length === 0) throw badRequest('Provide a nonempty array of employees.');
  const records = await people.insertMany(req.body.map(person => fields(person, personFields)));
  res.status(201).json({ insertedCount: records.length, records });
});
app.get('/findFemalesOver30', async (req, res) => res.json(await people.findFemalesOver30()));
app.get('/countDocuments', async (req, res) => res.json({ count: await people.countDocuments() }));
app.put('/updateManyPersons', async (req, res) => {
  const update = fields(req.body?.update, personFields);
  if (!Object.keys(update).length) throw badRequest('Provide at least one field to update.');
  const result = await people.updateManyPersons(condition(req.body?.filter), update);
  res.json({ matchedCount: result.matchedCount, modifiedCount: result.modifiedCount });
});
app.delete('/deleteManyPersons', async (req, res) => {
  const result = await people.deleteManyPersons(condition(req.body?.filter));
  res.json({ deletedCount: result.deletedCount });
});

finishApp(app);
if (require.main === module) {
  connectDatabase('Week5').then(() => listen(app, Number(process.env.PORT || 5000)))
    .catch(error => { console.error(error.message); process.exitCode = 1; });
}
module.exports = app;
