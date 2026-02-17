import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

export const GameProvider = ({ children }) => {
  const [totalPoints, setTotalPoints] = useState(0);
  const [currentTopic, setCurrentTopic] = useState(null);
  const [currentDifficulty, setCurrentDifficulty] = useState('EASY');
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [sessionPoints, setSessionPoints] = useState(0);
  const [stats, setStats] = useState({
    gamesPlayed: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
  });

  // Load saved data on app start
  useEffect(() => {
    loadSavedData();
  }, []);

  const loadSavedData = async () => {
    try {
      const savedPoints = await AsyncStorage.getItem('totalPoints');
      const savedStats = await AsyncStorage.getItem('stats');
      
      if (savedPoints) {
        setTotalPoints(parseInt(savedPoints, 10));
      }
      if (savedStats) {
        setStats(JSON.parse(savedStats));
      }
    } catch (error) {
      console.error('Error loading saved data:', error);
    }
  };

  const saveData = async (points, newStats) => {
    try {
      await AsyncStorage.setItem('totalPoints', points.toString());
      await AsyncStorage.setItem('stats', JSON.stringify(newStats));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const addPoints = (points) => {
    const newTotal = totalPoints + points;
    const newStats = {
      ...stats,
      gamesPlayed: stats.gamesPlayed + 1,
      correctAnswers: stats.correctAnswers + 1,
    };
    
    setTotalPoints(newTotal);
    setSessionPoints(sessionPoints + points);
    setStats(newStats);
    saveData(newTotal, newStats);
  };

  const recordWrongAnswer = () => {
    const newStats = {
      ...stats,
      gamesPlayed: stats.gamesPlayed + 1,
      wrongAnswers: stats.wrongAnswers + 1,
    };
    setStats(newStats);
    saveData(totalPoints, newStats);
  };

  const resetSession = () => {
    setSessionPoints(0);
  };

  const resetAllData = async () => {
    try {
      await AsyncStorage.removeItem('totalPoints');
      await AsyncStorage.removeItem('stats');
      setTotalPoints(0);
      setSessionPoints(0);
      setStats({
        gamesPlayed: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
      });
    } catch (error) {
      console.error('Error resetting data:', error);
    }
  };

  // Generate a new question based on topic and difficulty
  const generateQuestion = () => {
    const conversions = getConversions(currentTopic, currentDifficulty);
    const conversion = conversions[Math.floor(Math.random() * conversions.length)];
    
    let value;
    if (currentDifficulty === 'EASY') {
      value = Math.floor(Math.random() * 10) + 1;
    } else if (currentDifficulty === 'MEDIUM') {
      value = Math.floor(Math.random() * 50) + 1;
    } else {
      value = Math.floor(Math.random() * 100) + 1;
    }

    let answer;
    
    // Handle temperature conversions specially
    if (currentTopic === 'TEMPERATURE') {
      switch(conversion.type) {
        case 'c_to_k':
          answer = value + 273.15;
          break;
        case 'k_to_c':
          value = value + 273;
          answer = value - 273.15;
          break;
        case 'c_to_f':
          answer = (value * 9/5) + 32;
          break;
        case 'f_to_c':
          value = value + 32;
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
          answer = value * conversion.factor;
      }
    } else {
      answer = value * conversion.factor;
    }

    // Round to reasonable decimal places
    answer = Math.round(answer * 1000) / 1000;

    const question = {
      value,
      fromUnit: conversion.from,
      toUnit: conversion.to,
      correctAnswer: answer,
      topic: currentTopic,
      difficulty: currentDifficulty,
    };

    setCurrentQuestion(question);
    return question;
  };

  const getConversions = (topic, difficulty) => {
    const conversions = {
      LENGTH: {
        EASY: [
          { from: 'cm', to: 'm', factor: 0.01 },
          { from: 'm', to: 'cm', factor: 100 },
          { from: 'mm', to: 'cm', factor: 0.1 },
          { from: 'cm', to: 'mm', factor: 10 },
          { from: 'km', to: 'm', factor: 1000 },
          { from: 'm', to: 'km', factor: 0.001 },
        ],
        MEDIUM: [
          { from: 'km', to: 'cm', factor: 100000 },
          { from: 'mm', to: 'm', factor: 0.001 },
          { from: 'm', to: 'mm', factor: 1000 },
          { from: 'in', to: 'cm', factor: 2.54 },
          { from: 'ft', to: 'm', factor: 0.3048 },
        ],
        HARD: [
          { from: 'mi', to: 'km', factor: 1.60934 },
          { from: 'yd', to: 'm', factor: 0.9144 },
          { from: 'nm', to: 'm', factor: 1852 },
          { from: 'μm', to: 'mm', factor: 0.001 },
        ],
      },
      MASS: {
        EASY: [
          { from: 'g', to: 'kg', factor: 0.001 },
          { from: 'kg', to: 'g', factor: 1000 },
          { from: 'mg', to: 'g', factor: 0.001 },
          { from: 'g', to: 'mg', factor: 1000 },
        ],
        MEDIUM: [
          { from: 'kg', to: 'mg', factor: 1000000 },
          { from: 't', to: 'kg', factor: 1000 },
          { from: 'lb', to: 'kg', factor: 0.453592 },
          { from: 'oz', to: 'g', factor: 28.3495 },
        ],
        HARD: [
          { from: 'st', to: 'kg', factor: 6.35029 },
          { from: 'kg', to: 'lb', factor: 2.20462 },
          { from: 'μg', to: 'mg', factor: 0.001 },
        ],
      },
      TIME: {
        EASY: [
          { from: 'min', to: 's', factor: 60 },
          { from: 's', to: 'min', factor: 1/60 },
          { from: 'h', to: 'min', factor: 60 },
          { from: 'min', to: 'h', factor: 1/60 },
        ],
        MEDIUM: [
          { from: 'h', to: 's', factor: 3600 },
          { from: 'day', to: 'h', factor: 24 },
          { from: 'week', to: 'day', factor: 7 },
          { from: 'day', to: 'min', factor: 1440 },
        ],
        HARD: [
          { from: 'year', to: 'day', factor: 365 },
          { from: 'ms', to: 's', factor: 0.001 },
          { from: 's', to: 'ms', factor: 1000 },
          { from: 'μs', to: 'ms', factor: 0.001 },
        ],
      },
      TEMPERATURE: {
        EASY: [
          { from: '°C', to: 'K', type: 'c_to_k' },
          { from: 'K', to: '°C', type: 'k_to_c' },
        ],
        MEDIUM: [
          { from: '°C', to: '°F', type: 'c_to_f' },
          { from: '°F', to: '°C', type: 'f_to_c' },
        ],
        HARD: [
          { from: '°F', to: 'K', type: 'f_to_k' },
          { from: 'K', to: '°F', type: 'k_to_f' },
        ],
      },
      SPEED: {
        EASY: [
          { from: 'm/s', to: 'km/h', factor: 3.6 },
          { from: 'km/h', to: 'm/s', factor: 1/3.6 },
        ],
        MEDIUM: [
          { from: 'mph', to: 'km/h', factor: 1.60934 },
          { from: 'km/h', to: 'mph', factor: 0.621371 },
          { from: 'ft/s', to: 'm/s', factor: 0.3048 },
        ],
        HARD: [
          { from: 'knot', to: 'km/h', factor: 1.852 },
          { from: 'm/s', to: 'mph', factor: 2.23694 },
          { from: 'mach', to: 'm/s', factor: 343 },
        ],
      },
    };

    return conversions[topic]?.[difficulty] || conversions.LENGTH.EASY;
  };

  const value = {
    totalPoints,
    sessionPoints,
    currentTopic,
    currentDifficulty,
    currentQuestion,
    stats,
    setCurrentTopic,
    setCurrentDifficulty,
    addPoints,
    recordWrongAnswer,
    generateQuestion,
    resetSession,
    resetAllData,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export default GameContext;
