const cors = require('cors');
const Book = require('./booksSchema');
const connectDB = require('./MongodbConnect');
const { createApp, finishApp, listen } = require('../../common/http');

const app = createApp();
app.use(cors());

function bookFields({ booktitle, PubYear, author, Topic, formate } = {}) {
  return { booktitle, PubYear, author, Topic, formate };
}

app.get('/', (req, res) => res.send('Online Library API'));
app.get('/about', (req, res) => res.json({ application: 'Online Library', module: 'CN5006' }));
app.get('/allbooks', async (req, res) => res.json(await Book.find().sort({ booktitle: 1 }).lean()));
app.get('/getbook/:id', async (req, res) => {
  const book = await Book.findById(req.params.id).lean();
  if (!book) return res.status(404).json({ error: 'Book not found.' });
  res.json(book);
});
app.post('/addbooks', async (req, res) => {
  res.status(201).json(await Book.create(bookFields(req.body)));
});
app.post('/updatebook/:id', async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ error: 'Book not found.' });
  book.set(bookFields(req.body));
  res.json(await book.save());
});
app.post('/deleteBook/:id', async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ error: 'Book not found.' });
  res.json({ message: 'Book deleted.' });
});

finishApp(app);
if (require.main === module) {
  connectDB().then(() => listen(app, Number(process.env.PORT || 5002)))
    .catch(error => { console.error(error.message); process.exitCode = 1; });
}
module.exports = app;
