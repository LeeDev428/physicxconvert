import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { useGame } from '../context/GameContext';
import { COLORS } from '../constants';
import SettingsMenu from '../components/SettingsMenu';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { totalPoints } = useGame();
  const [showSettings, setShowSettings] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* Background decorations */}
      <View style={styles.backgroundDecoration}>
        {/* Atom decoration - top left */}
        <View style={styles.atomContainer}>
          <View style={styles.atomCenter} />
          <View style={[styles.atomOrbit, styles.orbit1]} />
          <View style={[styles.atomOrbit, styles.orbit2]} />
          <View style={[styles.atomOrbit, styles.orbit3]} />
          <View style={[styles.electron, styles.electron1]} />
          <View style={[styles.electron, styles.electron2]} />
        </View>

        {/* Light bulb decoration - top right */}
        <View style={styles.lightbulbContainer}>
          <View style={styles.lightbulb}>
            <View style={styles.bulbGlass} />
            <View style={styles.bulbBase} />
            <View style={styles.bulbFilament} />
          </View>
          {/* Rays */}
          <View style={[styles.ray, styles.ray1]} />
          <View style={[styles.ray, styles.ray2]} />
          <View style={[styles.ray, styles.ray3]} />
        </View>

        {/* Scattered decorations */}
        <View style={[styles.decoration, styles.deco1]} />
        <View style={[styles.decoration, styles.deco2]} />
        <View style={[styles.decoration, styles.deco3]} />
      </View>

      {/* Main content */}
      <View style={styles.content}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <View style={styles.logoBanner}>
            <Text style={styles.logoTextPhysic}>PHYSIC</Text>
            <Text style={styles.logoTextX}>X</Text>
            <Text style={styles.logoTextConvert}>CONVERT</Text>
          </View>
        </View>

        {/* Total Points */}
        <View style={styles.pointsContainer}>
          <Text style={styles.pointsText}>TOTAL POINTS: {totalPoints}</Text>
        </View>

        {/* Play Button */}
        <TouchableOpacity
          style={styles.playButton}
          onPress={() => navigation.navigate('TopicSelection')}
          activeOpacity={0.8}
        >
          <Text style={styles.playButtonText}>PLAY</Text>
        </TouchableOpacity>

        {/* Newton's Cradle */}
        <View style={styles.cradleContainer}>
          <View style={styles.cradleBase}>
            <View style={styles.cradleTop} />
            <View style={styles.ballsContainer}>
              <View style={styles.ballWrapper}>
                <View style={styles.string} />
                <View style={[styles.ball, styles.ballOrange]} />
              </View>
              <View style={styles.ballWrapper}>
                <View style={styles.string} />
                <View style={[styles.ball, styles.ballYellow]} />
              </View>
              <View style={styles.ballWrapper}>
                <View style={styles.string} />
                <View style={[styles.ball, styles.ballGreen]} />
              </View>
              <View style={styles.ballWrapper}>
                <View style={styles.string} />
                <View style={[styles.ball, styles.ballTeal]} />
              </View>
              <View style={styles.ballWrapper}>
                <View style={styles.string} />
                <View style={[styles.ball, styles.ballPink]} />
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Settings Button */}
      <TouchableOpacity
        style={styles.settingsButton}
        onPress={() => setShowSettings(true)}
      >
        <Text style={styles.settingsIcon}>☰</Text>
      </TouchableOpacity>

      {/* Settings Menu */}
      <SettingsMenu
        visible={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  backgroundDecoration: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  // Atom styles
  atomContainer: {
    position: 'absolute',
    top: 40,
    left: 20,
    width: 100,
    height: 100,
  },
  atomCenter: {
    position: 'absolute',
    top: 43,
    left: 43,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FF6B6B',
  },
  atomOrbit: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: 50,
  },
  orbit1: {
    top: 20,
    left: 10,
    width: 80,
    height: 60,
  },
  orbit2: {
    top: 10,
    left: 20,
    width: 60,
    height: 80,
    transform: [{ rotate: '60deg' }],
  },
  orbit3: {
    top: 10,
    left: 20,
    width: 60,
    height: 80,
    transform: [{ rotate: '-60deg' }],
  },
  electron: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFD93D',
  },
  electron1: {
    top: 15,
    left: 45,
  },
  electron2: {
    top: 70,
    left: 80,
  },
  // Lightbulb styles
  lightbulbContainer: {
    position: 'absolute',
    top: 30,
    right: 20,
    width: 80,
    height: 100,
  },
  lightbulb: {
    alignItems: 'center',
  },
  bulbGlass: {
    width: 50,
    height: 60,
    backgroundColor: '#FFD93D',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  bulbBase: {
    width: 30,
    height: 15,
    backgroundColor: '#5D5D5D',
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
  },
  bulbFilament: {
    position: 'absolute',
    top: 20,
    width: 20,
    height: 30,
    borderWidth: 2,
    borderColor: '#FF9F43',
    borderRadius: 10,
  },
  ray: {
    position: 'absolute',
    backgroundColor: '#333',
    height: 2,
    width: 15,
  },
  ray1: {
    top: 10,
    right: -5,
    transform: [{ rotate: '-30deg' }],
  },
  ray2: {
    top: 30,
    right: -10,
    transform: [{ rotate: '0deg' }],
  },
  ray3: {
    top: 50,
    right: -5,
    transform: [{ rotate: '30deg' }],
  },
  // Scattered decorations
  decoration: {
    position: 'absolute',
    backgroundColor: COLORS.grayLight,
  },
  deco1: {
    top: 100,
    right: 40,
    width: 3,
    height: 15,
    transform: [{ rotate: '45deg' }],
  },
  deco2: {
    top: 150,
    left: 100,
    width: 3,
    height: 15,
    transform: [{ rotate: '-45deg' }],
  },
  deco3: {
    top: 120,
    right: 100,
    width: 3,
    height: 15,
    transform: [{ rotate: '30deg' }],
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 120,
  },
  // Logo styles
  logoContainer: {
    marginBottom: 20,
  },
  logoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 30,
    transform: [{ rotate: '-3deg' }],
  },
  logoTextPhysic: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4CAF50',
    letterSpacing: 2,
  },
  logoTextX: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFD93D',
    letterSpacing: 2,
  },
  logoTextConvert: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF9F43',
    letterSpacing: 2,
  },
  // Points container
  pointsContainer: {
    backgroundColor: 'rgba(74, 144, 217, 0.8)',
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 40,
  },
  pointsText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  // Play button
  playButton: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 80,
    paddingVertical: 20,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    marginBottom: 30,
  },
  playButtonText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.primary,
    letterSpacing: 3,
  },
  // Newton's Cradle
  cradleContainer: {
    marginTop: 20,
  },
  cradleBase: {
    alignItems: 'center',
  },
  cradleTop: {
    width: 180,
    height: 8,
    backgroundColor: '#5D5D5D',
    borderRadius: 4,
  },
  ballsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: -4,
  },
  ballWrapper: {
    alignItems: 'center',
    marginHorizontal: 2,
  },
  string: {
    width: 2,
    height: 60,
    backgroundColor: '#333',
  },
  ball: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginTop: -2,
  },
  ballOrange: {
    backgroundColor: '#FF6B6B',
  },
  ballYellow: {
    backgroundColor: '#FF9F43',
  },
  ballGreen: {
    backgroundColor: '#FFD93D',
  },
  ballTeal: {
    backgroundColor: '#4CAF50',
  },
  ballPink: {
    backgroundColor: '#FF6B9D',
  },
  // Settings button
  settingsButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  settingsIcon: {
    fontSize: 24,
    color: COLORS.primary,
  },
});

export default HomeScreen;
