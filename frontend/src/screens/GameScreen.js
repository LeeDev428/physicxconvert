import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  Dimensions,
} from 'react-native';
import { useGame } from '../context/GameContext';
import { useAudio } from '../context/AudioContext';
import { COLORS, DIFFICULTIES } from '../constants';

const { width } = Dimensions.get('window');

const GameScreen = ({ navigation }) => {
  const {
    currentTopic,
    currentDifficulty,
    currentQuestion,
    sessionPoints,
    generateQuestion,
    addPoints,
    recordWrongAnswer,
    resetSession,
  } = useGame();
  
  const { playCorrectSound, playWrongSound, playButtonSound } = useAudio();

  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [pointsEarned, setPointsEarned] = useState(0);

  useEffect(() => {
    generateQuestion();
    resetSession();
  }, []);

  const getDifficultyPoints = () => {
    const diff = DIFFICULTIES.find((d) => d.id === currentDifficulty);
    return diff ? diff.points : 50;
  };

  const handleNumberPress = (num) => {
    playButtonSound();
    if (userAnswer.length < 10) {
      setUserAnswer(userAnswer + num);
    }
  };

  const handleDecimalPress = () => {
    playButtonSound();
    if (!userAnswer.includes('.')) {
      setUserAnswer(userAnswer + '.');
    }
  };

  const handleBackspace = () => {
    playButtonSound();
    setUserAnswer(userAnswer.slice(0, -1));
  };

  const handleSubmit = () => {
    if (!userAnswer || !currentQuestion) return;

    const userNum = parseFloat(userAnswer);
    const correctNum = currentQuestion.correctAnswer;
    
    // Allow for small floating point differences (within 1% or 0.01 absolute)
    const tolerance = Math.max(Math.abs(correctNum * 0.01), 0.01);
    const correct = Math.abs(userNum - correctNum) <= tolerance;

    if (correct) {
      playCorrectSound();
      const points = getDifficultyPoints();
      setPointsEarned(points);
      addPoints(points);
      setIsCorrect(true);
    } else {
      playWrongSound();
      recordWrongAnswer();
      setIsCorrect(false);
    }

    setShowResult(true);
  };

  const handleContinue = () => {
    setShowResult(false);
    setUserAnswer('');
    generateQuestion();
  };

  const handleBackToMenu = () => {
    navigation.navigate('Home');
  };

  if (!currentQuestion) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Background decorations */}
      <View style={styles.backgroundDecor}>
        <View style={[styles.decor, styles.decor1]} />
        <View style={[styles.decor, styles.decor2]} />
        <View style={[styles.decor, styles.decor3]} />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBackToMenu}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {currentTopic} - {currentDifficulty}
        </Text>
        <Text style={styles.pointsText}>{sessionPoints} points</Text>
      </View>

      {/* Question Card */}
      <View style={styles.questionCard}>
        <Text style={styles.convertLabel}>CONVERT:</Text>
        <View style={styles.conversionContainer}>
          <Text style={styles.valueText}>{currentQuestion.value}</Text>
          <Text style={styles.unitText}>{currentQuestion.fromUnit}</Text>
          <Text style={styles.arrowText}>—›</Text>
          <Text style={styles.targetUnit}>{currentQuestion.toUnit}</Text>
        </View>
      </View>

      {/* Answer Display */}
      <View style={styles.answerContainer}>
        <View style={styles.answerBox}>
          <Text style={styles.answerText}>
            {userAnswer || '_'}
          </Text>
          <Text style={styles.answerUnit}>{currentQuestion.toUnit}</Text>
        </View>
      </View>

      {/* Number Pad */}
      <View style={styles.numberPad}>
        <View style={styles.padRow}>
          <TouchableOpacity
            style={styles.padButton}
            onPress={() => handleNumberPress('1')}
          >
            <Text style={styles.padButtonText}>1</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.padButton}
            onPress={() => handleNumberPress('2')}
          >
            <Text style={styles.padButtonText}>2</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.padButton}
            onPress={() => handleNumberPress('3')}
          >
            <Text style={styles.padButtonText}>3</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.padRow}>
          <TouchableOpacity
            style={styles.padButton}
            onPress={() => handleNumberPress('4')}
          >
            <Text style={styles.padButtonText}>4</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.padButton}
            onPress={() => handleNumberPress('5')}
          >
            <Text style={styles.padButtonText}>5</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.padButton}
            onPress={() => handleNumberPress('6')}
          >
            <Text style={styles.padButtonText}>6</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.padRow}>
          <TouchableOpacity
            style={styles.padButton}
            onPress={() => handleNumberPress('7')}
          >
            <Text style={styles.padButtonText}>7</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.padButton}
            onPress={() => handleNumberPress('8')}
          >
            <Text style={styles.padButtonText}>8</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.padButton}
            onPress={() => handleNumberPress('9')}
          >
            <Text style={styles.padButtonText}>9</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.padRow}>
          <TouchableOpacity
            style={styles.padButton}
            onPress={handleDecimalPress}
          >
            <Text style={styles.padButtonText}>.</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.padButton}
            onPress={() => handleNumberPress('0')}
          >
            <Text style={styles.padButtonText}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.padButton, styles.backspaceButton]}
            onPress={handleBackspace}
          >
            <Text style={styles.backspaceText}>⌫</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.submitButton, !userAnswer && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={!userAnswer}
        >
          <Text style={styles.submitButtonText}>Submit{'\n'}Answer</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={handleBackToMenu}
        >
          <Text style={styles.menuButtonText}>Back to{'\n'}Menu</Text>
        </TouchableOpacity>
      </View>

      {/* Result Modal */}
      <Modal
        visible={showResult}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={[
            styles.resultCard,
            isCorrect ? styles.resultCorrect : styles.resultWrong,
          ]}>
            <Text style={styles.resultTitle}>
              {isCorrect ? 'CORRECT!' : 'WRONG!'}
            </Text>
            {isCorrect ? (
              <Text style={styles.resultPoints}>+{pointsEarned} pts</Text>
            ) : (
              <Text style={styles.resultAnswer}>
                Answer: {currentQuestion.correctAnswer}
              </Text>
            )}
            <TouchableOpacity
              style={styles.continueButton}
              onPress={handleContinue}
            >
              <Text style={styles.continueButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingText: {
    fontSize: 18,
    color: COLORS.primary,
    textAlign: 'center',
    marginTop: 50,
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
    backgroundColor: 'rgba(74, 144, 217, 0.08)',
    borderRadius: 100,
  },
  decor1: {
    top: -30,
    left: -50,
    width: 150,
    height: 150,
  },
  decor2: {
    top: 50,
    right: -30,
    width: 100,
    height: 100,
  },
  decor3: {
    top: 120,
    left: 30,
    width: 60,
    height: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: {
    fontSize: 24,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.success,
  },
  pointsText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  questionCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: 10,
    paddingVertical: 25,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  convertLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.success,
    marginBottom: 15,
  },
  conversionContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  valueText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  unitText: {
    fontSize: 28,
    fontWeight: '600',
    color: COLORS.primary,
    marginLeft: 8,
  },
  arrowText: {
    fontSize: 32,
    color: COLORS.success,
    marginHorizontal: 15,
  },
  targetUnit: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.success,
  },
  answerContainer: {
    marginHorizontal: 20,
    marginTop: 20,
  },
  answerBox: {
    backgroundColor: COLORS.white,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.grayLight,
  },
  answerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  answerUnit: {
    fontSize: 18,
    color: COLORS.primary,
    marginLeft: 10,
  },
  numberPad: {
    marginTop: 20,
    paddingHorizontal: 30,
  },
  padRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
  },
  padButton: {
    width: (width - 100) / 3,
    height: 55,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  padButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  backspaceButton: {
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  backspaceText: {
    fontSize: 24,
    color: COLORS.primary,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 25,
    paddingHorizontal: 20,
  },
  submitButton: {
    backgroundColor: COLORS.successLight,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 15,
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  submitButtonDisabled: {
    backgroundColor: COLORS.grayLight,
    shadowOpacity: 0,
    elevation: 0,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
  },
  menuButton: {
    backgroundColor: COLORS.white,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  menuButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.black,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultCard: {
    width: width * 0.8,
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  resultCorrect: {
    backgroundColor: COLORS.successLight,
  },
  resultWrong: {
    backgroundColor: COLORS.error,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 10,
  },
  resultPoints: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.white,
    marginBottom: 20,
  },
  resultAnswer: {
    fontSize: 18,
    color: COLORS.white,
    marginBottom: 20,
  },
  continueButton: {
    backgroundColor: COLORS.white,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.black,
  },
});

export default GameScreen;
