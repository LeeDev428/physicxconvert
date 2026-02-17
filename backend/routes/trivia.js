const express = require('express');
const router = express.Router();
const Trivia = require('../models/Trivia');

// Get random trivia
router.get('/random', async (req, res) => {
  try {
    const trivia = await Trivia.aggregate([{ $sample: { size: 1 } }]);
    
    if (trivia.length === 0) {
      return res.json(getRandomFact());
    }
    
    res.json(trivia[0]);
  } catch (error) {
    res.status(500).json(getRandomFact());
  }
});

// Get trivia by topic
router.get('/:topic', async (req, res) => {
  try {
    const { topic } = req.params;
    const trivia = await Trivia.aggregate([
      { $match: { topic: topic.toUpperCase() } },
      { $sample: { size: 1 } }
    ]);
    
    if (trivia.length === 0) {
      return res.json(getRandomFact(topic.toUpperCase()));
    }
    
    res.json(trivia[0]);
  } catch (error) {
    res.status(500).json(getRandomFact());
  }
});

// Seed trivia
router.post('/seed', async (req, res) => {
  try {
    const facts = [
      // LENGTH
      { topic: 'LENGTH', fact: 'The meter was originally defined as one ten-millionth of the distance from the equator to the North Pole!' },
      { topic: 'LENGTH', fact: 'Today, the meter is defined by the speed of light: the distance light travels in 1/299,792,458 of a second.' },
      { topic: 'LENGTH', fact: 'A light-year is about 9.46 trillion kilometers - the distance light travels in one year!' },
      { topic: 'LENGTH', fact: 'The kilogram was once defined using a physical platinum-iridium cylinder kept in France.' },
      
      // MASS
      { topic: 'MASS', fact: 'The kilogram is now defined using the Planck constant, a fundamental constant of quantum mechanics.' },
      { topic: 'MASS', fact: 'A neutron star is so dense that a teaspoon of its material would weigh about 6 billion tons!' },
      { topic: 'MASS', fact: 'The original kilogram prototype in Paris has lost about 50 micrograms over 100 years.' },
      
      // TIME
      { topic: 'TIME', fact: 'The second is defined by the vibration of cesium-133 atoms: exactly 9,192,631,770 oscillations!' },
      { topic: 'TIME', fact: 'Atomic clocks are so precise they would lose only 1 second in 300 million years.' },
      { topic: 'TIME', fact: 'A Planck time is the smallest meaningful unit of time: about 5.39 × 10⁻⁴⁴ seconds!' },
      
      // TEMPERATURE
      { topic: 'TEMPERATURE', fact: 'Absolute zero (0 Kelvin) is -273.15°C - the lowest possible temperature!' },
      { topic: 'TEMPERATURE', fact: 'The Kelvin scale is named after Lord Kelvin, a Scottish physicist.' },
      { topic: 'TEMPERATURE', fact: 'The hottest temperature ever recorded in a lab was 5.5 trillion Kelvin!' },
      { topic: 'TEMPERATURE', fact: 'Water freezes at 273.15 K and boils at 373.15 K at standard pressure.' },
      
      // SPEED
      { topic: 'SPEED', fact: 'The speed of light in a vacuum is exactly 299,792,458 meters per second!' },
      { topic: 'SPEED', fact: 'Sound travels at about 343 m/s in air at room temperature - this is Mach 1!' },
      { topic: 'SPEED', fact: 'The fastest human sprinter reached about 12.4 m/s (44.6 km/h)!' },
      
      // GENERAL
      { topic: 'GENERAL', fact: 'SI stands for "Système International d\'Unités" (International System of Units).' },
      { topic: 'GENERAL', fact: 'There are 7 base SI units: meter, kilogram, second, ampere, kelvin, mole, and candela.' },
      { topic: 'GENERAL', fact: 'The SI system was established in 1960 and is used by almost every country.' }
    ];

    await Trivia.deleteMany({});
    await Trivia.insertMany(facts);
    
    res.json({ message: 'Trivia seeded successfully!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Helper function for fallback facts
function getRandomFact(topic = null) {
  const facts = {
    LENGTH: [
      { fact: 'The meter was originally defined as one ten-millionth of the distance from the equator to the North Pole!' },
      { fact: 'Today, the meter is defined by the speed of light!' }
    ],
    MASS: [
      { fact: 'The kilogram is now defined using the Planck constant!' },
      { fact: 'A neutron star teaspoon would weigh 6 billion tons!' }
    ],
    TIME: [
      { fact: 'The second is defined by cesium-133 atom vibrations!' },
      { fact: 'Atomic clocks lose only 1 second in 300 million years!' }
    ],
    TEMPERATURE: [
      { fact: 'Absolute zero (0 K) is the lowest possible temperature!' },
      { fact: 'The Kelvin scale is named after Lord Kelvin!' }
    ],
    SPEED: [
      { fact: 'Light travels at exactly 299,792,458 m/s!' },
      { fact: 'Sound travels at Mach 1 = 343 m/s!' }
    ],
    GENERAL: [
      { fact: 'SI stands for Système International d\'Unités!' },
      { fact: 'There are 7 base SI units!' }
    ]
  };

  const topicFacts = topic && facts[topic] ? facts[topic] : facts.GENERAL;
  const randomFact = topicFacts[Math.floor(Math.random() * topicFacts.length)];
  
  return { topic: topic || 'GENERAL', ...randomFact };
}

module.exports = router;
