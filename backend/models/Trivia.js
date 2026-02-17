const mongoose = require('mongoose');

const triviaSchema = new mongoose.Schema({
  topic: {
    type: String,
    required: true,
    enum: ['LENGTH', 'MASS', 'TIME', 'TEMPERATURE', 'SPEED', 'GENERAL']
  },
  fact: {
    type: String,
    required: true
  },
  source: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Trivia', triviaSchema);
