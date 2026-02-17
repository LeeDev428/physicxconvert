const express = require('express');
const router = express.Router();
const Score = require('../models/Score');

// Get user score (since offline, we use a single default user)
router.get('/', async (req, res) => {
  try {
    let score = await Score.findOne();
    if (!score) {
      score = await Score.create({});
    }
    res.json(score);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update score
router.put('/update', async (req, res) => {
  try {
    const { points, topic, correct } = req.body;
    
    let score = await Score.findOne();
    if (!score) {
      score = await Score.create({});
    }

    score.totalPoints += points;
    score.gamesPlayed += 1;
    
    if (correct) {
      score.correctAnswers += 1;
    } else {
      score.wrongAnswers += 1;
    }

    if (topic && score.topicScores[topic] !== undefined) {
      score.topicScores[topic] += points;
    }

    await score.save();
    res.json(score);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Reset score
router.delete('/reset', async (req, res) => {
  try {
    await Score.deleteMany({});
    const newScore = await Score.create({});
    res.json(newScore);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
