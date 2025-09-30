import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { globalStyles, colors } from '../styles/globalStyles';

const EmailVerificationScreen = ({ navigation }) => {
  const handleSendCode = () => {
    navigation.navigate('VerifyCode');
  };

  return (
    <View style={globalStyles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.envelopeIcon}>✉</Text>
        </View>
        
        <Text style={styles.title}>Email Verification</Text>
        
        <Text style={styles.description}>
          Check your email address to validate your account and get a verification code.
        </Text>
        
        <TouchableOpacity style={globalStyles.button} onPress={handleSendCode}>
          <Text style={globalStyles.buttonText}>Send Code</Text>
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
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  envelopeIcon: {
    color: colors.white,
    fontSize: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
});

export default EmailVerificationScreen;