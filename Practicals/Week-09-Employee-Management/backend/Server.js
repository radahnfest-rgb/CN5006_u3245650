const cors = require('cors');
const Person = require('../../Week-04-Mongoose/Person');
const { connectDatabase } = require('../../common/database');
const { createApp, finishApp, badRequest, listen } = require('../../common/http');

const app = createApp();
app.use(cors());

app.post('/api/persons', async (req, res) => {
  const { name, age, gender, salary } = req.body ?? {};
  res.status(201).json(await Person.create({ name, age, gender, salary }));
});

app.get('/api/persons', async (req, res) => {
  res.json(await Person.find().sort({ name: 1 }).lean());
});

app.get('/api/persons/count', async (req, res) => {
  res.json({ count: await Person.countDocuments() });
});

app.put('/api/persons/update-salary', async (req, res) => {
  const { gender, salary } = req.body ?? {};
  if (!['Female', 'Male', 'Other'].includes(gender)) throw badRequest('Select a gender.');
  if (salary === '' || salary == null || !['number', 'string'].includes(typeof salary) || !Number.isFinite(Number(salary))) {
    throw badRequest('Enter a valid salary.');
  }
  const result = await Person.updateMany({ gender }, { $set: { salary } }, { runValidators: true });
  res.json({
    message: `Updated ${result.modifiedCount} of ${result.matchedCount} matching employees.`,
    matchedCount: result.matchedCount,
    modifiedCount: result.modifiedCount
  });
});

finishApp(app);
if (require.main === module) {
  connectDatabase('Employee').then(() => listen(app, Number(process.env.PORT || 5001)))
    .catch(error => { console.error(error.message); process.exitCode = 1; });
}
module.exports = app;
