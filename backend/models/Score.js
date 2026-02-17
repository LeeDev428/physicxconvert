const mongoose = require('mongoose');

const scoreSchema = new mongoose.Schema({
  totalPoints: {
    type: Number,
    default: 0
  },
  topicScores: {
    LENGTH: { type: Number, default: 0 },
    MASS: { type: Number, default: 0 },
    TIME: { type: Number, default: 0 },
    TEMPERATURE: { type: Number, default: 0 },
    SPEED: { type: Number, default: 0 }
  },
  gamesPlayed: {
    type: Number,
    default: 0
  },
  correctAnswers: {
    type: Number,
    default: 0
  },
  wrongAnswers: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('Score', scoreSchema);
