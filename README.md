# PhysicXconvert

A fun and educational mobile app for learning physics unit conversions through interactive challenges.

![PhysicXconvert](https://img.shields.io/badge/React%20Native-Expo-blue) ![Node.js](https://img.shields.io/badge/Node.js-Express-green) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)

## Features

- **Conversion Challenges**: Convert units (meters to kilometers, grams to kilograms, etc.) to earn points
- **Topic Modes**: Focus on specific physics topics:
  - Length
  - Mass
  - Time
  - Temperature
  - Speed
- **Difficulty Levels**: Easy, Medium, Hard - increases complexity of conversions
- **SI Trivia**: Fun facts about SI units and their history
- **Hints & Tutorials**: Guidance for new players explaining unit conversions
- **Offline Mode**: Play without internet connection
- **Music & SFX**: Toggle background music and sound effects

## Tech Stack

- **Frontend**: React Native with Expo
- **Backend**: Node.js with Express.js
- **Database**: MongoDB Atlas
- **State Management**: React Context API

## Project Structure

```
physicxconvert/
├── backend/                    # Express.js server
│   ├── models/                 # MongoDB schemas
│   │   ├── Question.js         # Question model
│   │   ├── Score.js            # Score tracking model
│   │   └── Trivia.js           # SI trivia facts model
│   ├── routes/                 # API endpoints
│   │   ├── questions.js        # Question generation & retrieval
│   │   ├── scores.js           # Score management
│   │   └── trivia.js           # Trivia facts
│   ├── .env                    # Environment variables (not tracked)
│   ├── package.json            # Backend dependencies
│   └── server.js               # Express server entry point
│
├── frontend/                   # React Native Expo app
│   ├── assets/                 # Images, fonts, sounds
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   └── SettingsMenu.js # Settings modal with Music/SFX toggles
│   │   ├── constants/          # App constants & configuration
│   │   │   └── index.js        # Colors, topics, difficulties
│   │   ├── context/            # React Context providers
│   │   │   ├── AudioContext.js # Audio state management
│   │   │   └── GameContext.js  # Game state management
│   │   └── screens/            # App screens
│   │       ├── HomeScreen.js   # Landing page with Play button
│   │       ├── TopicSelectionScreen.js # Topic & difficulty selection
│   │       └── GameScreen.js   # Main game with keypad
│   ├── App.js                  # App entry point with navigation
│   ├── app.json                # Expo configuration
│   └── package.json            # Frontend dependencies
│
├── .gitignore                  # Git ignore rules
└── README.md                   # Project documentation
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo Go app on your mobile device
- MongoDB Atlas account (or local MongoDB)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/physicxconvert.git
   cd physicxconvert
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment Variables**
   
   Create a `.env` file in the `backend` folder:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   PORT=5000
   ```

4. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the App

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```

2. **Start the Expo Development Server**
   ```bash
   cd frontend
   npx expo start
   ```

3. **Run on Device**
   - Scan the QR code with Expo Go (Android) or Camera app (iOS)
   - Or press `a` for Android emulator / `i` for iOS simulator

## API Endpoints

### Questions
- `GET /api/questions/:topic/:difficulty` - Get questions by topic and difficulty
- `GET /api/questions/random/:topic/:difficulty` - Get a random question
- `POST /api/questions/seed` - Seed database with questions

### Scores
- `GET /api/scores` - Get current score
- `PUT /api/scores/update` - Update score after answering
- `DELETE /api/scores/reset` - Reset all scores

### Trivia
- `GET /api/trivia/random` - Get a random SI trivia fact
- `GET /api/trivia/:topic` - Get trivia for specific topic
- `POST /api/trivia/seed` - Seed database with trivia facts

## Game Rules

| Difficulty | Points per Correct Answer |
|------------|---------------------------|
| Easy       | +50 points                |
| Medium     | +100 points               |
| Hard       | +200 points               |

## Screenshots

| Home Screen | Topic Selection | Game Screen |
|-------------|-----------------|-------------|
| Landing page with Play button | Choose topic and difficulty | Convert units with keypad |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Physics unit conversion formulas from SI international standards
- Inspired by educational gaming principles
- Built with React Native and Expo for cross-platform compatibility
