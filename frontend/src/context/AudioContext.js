import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AudioContext = createContext();

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};

export const AudioProvider = ({ children }) => {
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState(true);

  useEffect(() => {
    loadAudioSettings();
  }, []);

  const loadAudioSettings = async () => {
    try {
      const savedMusic = await AsyncStorage.getItem('musicEnabled');
      const savedSfx = await AsyncStorage.getItem('sfxEnabled');
      
      if (savedMusic !== null) {
        setMusicEnabled(JSON.parse(savedMusic));
      }
      if (savedSfx !== null) {
        setSfxEnabled(JSON.parse(savedSfx));
      }
    } catch (error) {
      console.error('Error loading audio settings:', error);
    }
  };

  const toggleMusic = async () => {
    const newValue = !musicEnabled;
    setMusicEnabled(newValue);
    try {
      await AsyncStorage.setItem('musicEnabled', JSON.stringify(newValue));
    } catch (error) {
      console.error('Error saving music setting:', error);
    }
  };

  const toggleSfx = async () => {
    const newValue = !sfxEnabled;
    setSfxEnabled(newValue);
    try {
      await AsyncStorage.setItem('sfxEnabled', JSON.stringify(newValue));
    } catch (error) {
      console.error('Error saving sfx setting:', error);
    }
  };

  // Placeholder functions for playing sounds (can be implemented with expo-av later)
  const playCorrectSound = () => {
    if (sfxEnabled) {
      // Play correct answer sound
      console.log('Playing correct sound');
    }
  };

  const playWrongSound = () => {
    if (sfxEnabled) {
      // Play wrong answer sound
      console.log('Playing wrong sound');
    }
  };

  const playButtonSound = () => {
    if (sfxEnabled) {
      // Play button click sound
      console.log('Playing button sound');
    }
  };

  const value = {
    musicEnabled,
    sfxEnabled,
    toggleMusic,
    toggleSfx,
    playCorrectSound,
    playWrongSound,
    playButtonSound,
  };

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
};

export default AudioContext;
