const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

// Get questions by topic and difficulty
router.get('/:topic/:difficulty', async (req, res) => {
  try {
    const { topic, difficulty } = req.params;
    const questions = await Question.find({ 
      topic: topic.toUpperCase(), 
      difficulty: difficulty.toUpperCase() 
    });
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get random question
router.get('/random/:topic/:difficulty', async (req, res) => {
  try {
    const { topic, difficulty } = req.params;
    const questions = await Question.aggregate([
      { $match: { topic: topic.toUpperCase(), difficulty: difficulty.toUpperCase() } },
      { $sample: { size: 1 } }
    ]);
    
    if (questions.length === 0) {
      // Generate a question on the fly if none exist
      const generated = generateQuestion(topic.toUpperCase(), difficulty.toUpperCase());
      return res.json(generated);
    }
    
    res.json(questions[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Generate question helper function
function generateQuestion(topic, difficulty) {
  const conversions = {
    LENGTH: {
      EASY: [
        { from: 'cm', to: 'm', factor: 0.01 },
        { from: 'm', to: 'cm', factor: 100 },
        { from: 'mm', to: 'cm', factor: 0.1 },
        { from: 'cm', to: 'mm', factor: 10 },
        { from: 'km', to: 'm', factor: 1000 },
        { from: 'm', to: 'km', factor: 0.001 }
      ],
      MEDIUM: [
        { from: 'km', to: 'cm', factor: 100000 },
        { from: 'mm', to: 'm', factor: 0.001 },
        { from: 'm', to: 'mm', factor: 1000 },
        { from: 'in', to: 'cm', factor: 2.54 },
        { from: 'ft', to: 'm', factor: 0.3048 }
      ],
      HARD: [
        { from: 'mi', to: 'km', factor: 1.60934 },
        { from: 'yd', to: 'm', factor: 0.9144 },
        { from: 'nm', to: 'm', factor: 1852 },
        { from: 'μm', to: 'mm', factor: 0.001 }
      ]
    },
    MASS: {
      EASY: [
        { from: 'g', to: 'kg', factor: 0.001 },
        { from: 'kg', to: 'g', factor: 1000 },
        { from: 'mg', to: 'g', factor: 0.001 },
        { from: 'g', to: 'mg', factor: 1000 }
      ],
      MEDIUM: [
        { from: 'kg', to: 'mg', factor: 1000000 },
        { from: 't', to: 'kg', factor: 1000 },
        { from: 'lb', to: 'kg', factor: 0.453592 },
        { from: 'oz', to: 'g', factor: 28.3495 }
      ],
      HARD: [
        { from: 'st', to: 'kg', factor: 6.35029 },
        { from: 'kg', to: 'lb', factor: 2.20462 },
        { from: 'μg', to: 'mg', factor: 0.001 }
      ]
    },
    TIME: {
      EASY: [
        { from: 'min', to: 's', factor: 60 },
        { from: 's', to: 'min', factor: 1/60 },
        { from: 'h', to: 'min', factor: 60 },
        { from: 'min', to: 'h', factor: 1/60 }
      ],
      MEDIUM: [
        { from: 'h', to: 's', factor: 3600 },
        { from: 'day', to: 'h', factor: 24 },
        { from: 'week', to: 'day', factor: 7 },
        { from: 'day', to: 'min', factor: 1440 }
      ],
      HARD: [
        { from: 'year', to: 'day', factor: 365 },
        { from: 'ms', to: 's', factor: 0.001 },
        { from: 's', to: 'ms', factor: 1000 },
        { from: 'μs', to: 'ms', factor: 0.001 }
      ]
    },
    TEMPERATURE: {
      EASY: [
        { from: '°C', to: 'K', factor: 'c_to_k' },
        { from: 'K', to: '°C', factor: 'k_to_c' }
      ],
      MEDIUM: [
        { from: '°C', to: '°F', factor: 'c_to_f' },
        { from: '°F', to: '°C', factor: 'f_to_c' }
      ],
      HARD: [
        { from: '°F', to: 'K', factor: 'f_to_k' },
        { from: 'K', to: '°F', factor: 'k_to_f' }
      ]
    },
    SPEED: {
      EASY: [
        { from: 'm/s', to: 'km/h', factor: 3.6 },
        { from: 'km/h', to: 'm/s', factor: 1/3.6 }
      ],
      MEDIUM: [
        { from: 'mph', to: 'km/h', factor: 1.60934 },
        { from: 'km/h', to: 'mph', factor: 0.621371 },
        { from: 'ft/s', to: 'm/s', factor: 0.3048 }
      ],
      HARD: [
        { from: 'knot', to: 'km/h', factor: 1.852 },
        { from: 'm/s', to: 'mph', factor: 2.23694 },
        { from: 'mach', to: 'm/s', factor: 343 }
      ]
    }
  };

  const topicConversions = conversions[topic]?.[difficulty] || conversions.LENGTH.EASY;
  const conversion = topicConversions[Math.floor(Math.random() * topicConversions.length)];
  
  let value, answer;
  
  if (difficulty === 'EASY') {
    value = Math.floor(Math.random() * 10) + 1;
  } else if (difficulty === 'MEDIUM') {
    value = Math.floor(Math.random() * 50) + 1;
  } else {
    value = Math.floor(Math.random() * 100) + 1;
  }

  // Handle temperature conversions specially
  if (topic === 'TEMPERATURE') {
    switch(conversion.factor) {
      case 'c_to_k':
        answer = value + 273.15;
        break;
      case 'k_to_c':
        value = value + 273; // Ensure positive Kelvin
        answer = value - 273.15;
        break;
      case 'c_to_f':
        answer = (value * 9/5) + 32;
        break;
      case 'f_to_c':
        value = value + 32; // Reasonable Fahrenheit
        answer = (value - 32) * 5/9;
        break;
      case 'f_to_k':
        value = value + 32;
        answer = (value - 32) * 5/9 + 273.15;
        break;
      case 'k_to_f':
        value = value + 273;
        answer = (value - 273.15) * 9/5 + 32;
        break;
      default:
        answer = value;
    }
  } else {
    answer = value * conversion.factor;
  }

  // Round to reasonable decimal places
  answer = Math.round(answer * 1000) / 1000;

  return {
    topic,
    difficulty,
    value,
    fromUnit: conversion.from,
    toUnit: conversion.to,
    correctAnswer: answer
  };
}

// Seed questions endpoint
router.post('/seed', async (req, res) => {
  try {
    const topics = ['LENGTH', 'MASS', 'TIME', 'TEMPERATURE', 'SPEED'];
    const difficulties = ['EASY', 'MEDIUM', 'HARD'];
    
    for (const topic of topics) {
      for (const difficulty of difficulties) {
        for (let i = 0; i < 10; i++) {
          const q = generateQuestion(topic, difficulty);
          await Question.create(q);
        }
      }
    }
    
    res.json({ message: 'Questions seeded successfully!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
