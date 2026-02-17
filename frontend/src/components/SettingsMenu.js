import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Switch,
  Dimensions,
} from 'react-native';
import { useAudio } from '../context/AudioContext';
import { COLORS } from '../constants';

const { width, height } = Dimensions.get('window');

const SettingsMenu = ({ visible, onClose }) => {
  const { musicEnabled, sfxEnabled, toggleMusic, toggleSfx } = useAudio();

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={onClose}
        />
        <View style={styles.menuPanel}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={onClose}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <Text style={styles.title}>MENU</Text>
          </View>

          {/* Settings Options */}
          <View style={styles.optionsContainer}>
            {/* Music Toggle */}
            <View style={styles.optionRow}>
              <Text style={styles.optionLabel}>Music</Text>
              <Switch
                value={musicEnabled}
                onValueChange={toggleMusic}
                trackColor={{ false: COLORS.grayLight, true: COLORS.primary }}
                thumbColor={COLORS.white}
                ios_backgroundColor={COLORS.grayLight}
              />
            </View>

            {/* SFX Toggle */}
            <View style={styles.optionRow}>
              <Text style={styles.optionLabel}>SFX</Text>
              <Switch
                value={sfxEnabled}
                onValueChange={toggleSfx}
                trackColor={{ false: COLORS.grayLight, true: COLORS.primary }}
                thumbColor={COLORS.white}
                ios_backgroundColor={COLORS.grayLight}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    width: width * 0.4,
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  menuPanel: {
    width: width * 0.6,
    height: '100%',
    backgroundColor: 'rgba(74, 144, 217, 0.95)',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: {
    fontSize: 28,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    marginLeft: 10,
    letterSpacing: 2,
  },
  optionsContainer: {
    paddingHorizontal: 10,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  optionLabel: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.white,
  },
});

export default SettingsMenu;
