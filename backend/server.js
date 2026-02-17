const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

// Routes
const questionsRoutes = require('./routes/questions');
const scoresRoutes = require('./routes/scores');
const triviaRoutes = require('./routes/trivia');

app.use('/api/questions', questionsRoutes);
app.use('/api/scores', scoresRoutes);
app.use('/api/trivia', triviaRoutes);

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'PhysicXconvert API is running!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
