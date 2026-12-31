const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  booktitle: { type: String, required: true, trim: true },
  PubYear: { type: Number, required: true, min: 1, max: new Date().getFullYear(), validate: Number.isInteger },
  author: { type: String, required: true, trim: true },
  Topic: { type: String, required: true, trim: true },
  formate: { type: String, required: true, enum: ['Hard Copy', 'Electronic Copy'] }
});

module.exports = mongoose.model('Book', BookSchema, 'BookCollection2');
