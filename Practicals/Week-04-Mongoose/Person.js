const mongoose = require('mongoose');

const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  age: { type: Number, min: 0, max: 130, validate: Number.isInteger, required: true },
  gender: { type: String, enum: ['Female', 'Male', 'Other'], required: true },
  salary: { type: Number, min: 0, required: true },
  city: { type: String, trim: true },
  labRun: String
});

module.exports = mongoose.model('Person', PersonSchema, 'personCollection');
