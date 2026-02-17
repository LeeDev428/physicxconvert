const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  topic: {
    type: String,
    required: true,
    enum: ['LENGTH', 'MASS', 'TIME', 'TEMPERATURE', 'SPEED']
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['EASY', 'MEDIUM', 'HARD']
  },
  value: {
    type: Number,
    required: true
  },
  fromUnit: {
    type: String,
    required: true
  },
  toUnit: {
    type: String,
    required: true
  },
  correctAnswer: {
    type: Number,
    required: true
  },
  hint: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Question', questionSchema);
