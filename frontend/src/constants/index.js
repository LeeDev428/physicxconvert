export const COLORS = {
  primary: '#4A90D9',
  primaryDark: '#3A7BC8',
  secondary: '#6C63FF',
  accent: '#FFD93D',
  background: '#E8F4FD',
  backgroundLight: '#F5FAFF',
  white: '#FFFFFF',
  black: '#333333',
  gray: '#7B8B9A',
  grayLight: '#C4D4E0',
  success: '#4CAF50',
  successLight: '#8BC34A',
  error: '#FF6B6B',
  errorDark: '#E74C3C',
  orange: '#FF9F43',
  yellow: '#FFD93D',
  green: '#4CAF50',
  teal: '#00BFA5',
  purple: '#9C27B0',
};

export const TOPICS = [
  { id: 'LENGTH', name: 'LENGTH', icon: '📏', color: '#FFD93D' },
  { id: 'MASS', name: 'MASS', icon: '⚖️', color: '#4A90D9' },
  { id: 'TIME', name: 'TIME', icon: '⏱️', color: '#6C63FF' },
  { id: 'TEMPERATURE', name: 'TEMPERATURE', icon: '🌡️', color: '#FF6B6B' },
  { id: 'SPEED', name: 'SPEED', icon: '🏎️', color: '#00BFA5' },
];

export const DIFFICULTIES = [
  { id: 'EASY', name: 'EASY', points: 50, color: '#4CAF50' },
  { id: 'MEDIUM', name: 'MEDIUM', points: 100, color: '#FF9F43' },
  { id: 'HARD', name: 'HARD', points: 200, color: '#FF6B6B' },
];

export const API_BASE_URL = 'http://10.0.2.2:5000/api'; // For Android emulator
// export const API_BASE_URL = 'http://localhost:5000/api'; // For iOS simulator
