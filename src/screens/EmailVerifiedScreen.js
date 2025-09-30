import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { globalStyles, colors } from '../styles/globalStyles';

const EmailVerifiedScreen = ({ navigation }) => {
  const handleGoToHome = () => {
    navigation.navigate('Home');
  };

  return (
    <View style={globalStyles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.checkIcon}>✓</Text>
        </View>
        
        <Text style={styles.title}>Email verified Successfully</Text>
        
        <TouchableOpacity style={globalStyles.button} onPress={handleGoToHome}>
          <Text style={globalStyles.buttonText}>Go to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  checkIcon: {
    color: colors.white,
    fontSize: 60,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 40,
  },
});

export default EmailVerifiedScreen;