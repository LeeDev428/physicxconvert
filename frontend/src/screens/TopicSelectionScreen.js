import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useGame } from '../context/GameContext';
import { COLORS, TOPICS, DIFFICULTIES } from '../constants';

const TopicSelectionScreen = ({ navigation }) => {
  const { setCurrentTopic, setCurrentDifficulty, currentDifficulty } = useGame();
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState('EASY');

  const topicIcons = {
    LENGTH: '📏',
    MASS: '⚖️',
    TIME: '⏱️',
    TEMPERATURE: '🌡️',
    SPEED: '🏎️',
  };

  const handleContinue = () => {
    if (selectedTopic) {
      setCurrentTopic(selectedTopic);
      setCurrentDifficulty(selectedDifficulty);
      navigation.navigate('Game');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Background decorations */}
      <View style={styles.backgroundDecor}>
        <View style={[styles.decor, styles.decor1]} />
        <View style={[styles.decor, styles.decor2]} />
        <View style={[styles.decor, styles.decor3]} />
        <View style={[styles.decor, styles.decor4]} />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select a Topic</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Topic List */}
        <View style={styles.topicList}>
          {TOPICS.map((topic) => (
            <TouchableOpacity
              key={topic.id}
              style={[
                styles.topicItem,
                selectedTopic === topic.id && styles.topicItemSelected,
              ]}
              onPress={() => setSelectedTopic(topic.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.topicIcon}>{topicIcons[topic.id]}</Text>
              <Text style={[
                styles.topicName,
                selectedTopic === topic.id && styles.topicNameSelected,
              ]}>
                {topic.name}
              </Text>
              {selectedTopic === topic.id && (
                <View style={styles.checkmark}>
                  <Text style={styles.checkmarkText}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Difficulty Selection */}
        <View style={styles.difficultySection}>
          <Text style={styles.difficultyTitle}>Select Difficulty</Text>
          <View style={styles.difficultyButtons}>
            {DIFFICULTIES.map((diff) => (
              <TouchableOpacity
                key={diff.id}
                style={[
                  styles.difficultyButton,
                  selectedDifficulty === diff.id && styles.difficultyButtonSelected,
                  selectedDifficulty === diff.id && { backgroundColor: diff.color },
                ]}
                onPress={() => setSelectedDifficulty(diff.id)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.difficultyText,
                  selectedDifficulty === diff.id && styles.difficultyTextSelected,
                ]}>
                  {diff.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedTopic && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selectedTopic}
          activeOpacity={0.8}
        >
          <Text style={[
            styles.continueText,
            !selectedTopic && styles.continueTextDisabled,
          ]}>
            CONTINUE
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  backgroundDecor: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  decor: {
    position: 'absolute',
    backgroundColor: 'rgba(74, 144, 217, 0.1)',
    borderRadius: 50,
  },
  decor1: {
    top: -50,
    right: -30,
    width: 150,
    height: 150,
  },
  decor2: {
    top: 100,
    left: -40,
    width: 100,
    height: 100,
  },
  decor3: {
    bottom: 100,
    right: -20,
    width: 80,
    height: 80,
  },
  decor4: {
    bottom: -30,
    left: 50,
    width: 120,
    height: 120,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: {
    fontSize: 28,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.success,
    marginLeft: 10,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  topicList: {
    marginTop: 10,
  },
  topicItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  topicItemSelected: {
    borderColor: COLORS.primary,
    backgroundColor: '#F0F8FF',
  },
  topicIcon: {
    fontSize: 28,
    marginRight: 15,
  },
  topicName: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.black,
    flex: 1,
  },
  topicNameSelected: {
    color: COLORS.primary,
  },
  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  difficultySection: {
    marginTop: 30,
    alignItems: 'center',
  },
  difficultyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 15,
  },
  difficultyButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  difficultyButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    marginHorizontal: 5,
    borderWidth: 2,
    borderColor: COLORS.grayLight,
  },
  difficultyButtonSelected: {
    borderColor: 'transparent',
  },
  difficultyText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.gray,
  },
  difficultyTextSelected: {
    color: COLORS.white,
  },
  continueButton: {
    backgroundColor: COLORS.successLight,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 30,
    marginHorizontal: 20,
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  continueButtonDisabled: {
    backgroundColor: COLORS.grayLight,
    shadowOpacity: 0,
    elevation: 0,
  },
  continueText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
    letterSpacing: 2,
  },
  continueTextDisabled: {
    color: COLORS.gray,
  },
});

export default TopicSelectionScreen;
