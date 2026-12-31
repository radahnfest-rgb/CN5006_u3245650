const mongoose = require('mongoose');

function connectDatabase(database) {
  return mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017', {
    dbName: database,
    serverSelectionTimeoutMS: 5000
  });
}
module.exports = { connectDatabase };
