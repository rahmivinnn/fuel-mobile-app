import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { globalStyles, colors } from '../styles/globalStyles';

const PaymentDebitCardScreen = ({ navigation }) => {
  const [paymentMethod, setPaymentMethod] = useState('debit');
  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardHolderName: '',
    expiryDate: '',
    cvvCode: '',
  });
  const [saveCard, setSaveCard] = useState(false);

  const handleInputChange = (field, value) => {
    setCardData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePayNow = () => {
    // Handle payment logic
    console.log('Payment processed');
  };

  const formatCardNumber = (text) => {
    // Remove all non-digits
    const cleaned = text.replace(/\D/g, '');
    // Add spaces every 4 digits
    const formatted = cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formatted;
  };

  const formatExpiryDate = (text) => {
    // Remove all non-digits
    const cleaned = text.replace(/\D/g, '');
    // Add slash after 2 digits
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
    }
    return cleaned;
  };

  return (
    <ScrollView style={globalStyles.container}>
      {/* Progress Indicator */}
      <View style={globalStyles.progressIndicator}>
        <View style={[globalStyles.progressStep, globalStyles.progressStepActive]}>
          <Text style={globalStyles.progressStepText}>1</Text>
        </View>
        <View style={[globalStyles.progressLine, globalStyles.progressLineActive]} />
        <View style={[globalStyles.progressStep, globalStyles.progressStepActive]}>
          <Text style={globalStyles.progressStepText}>2</Text>
        </View>
        <View style={[globalStyles.progressLine, globalStyles.progressLineActive]} />
        <View style={[globalStyles.progressStep, globalStyles.progressStepActive]}>
          <Text style={globalStyles.progressStepText}>3</Text>
        </View>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.sectionTitle}>Select Payment Method</Text>

        {/* Payment Method Selection */}
        <View style={styles.paymentMethodContainer}>
          <TouchableOpacity 
            style={[
              styles.paymentMethodOption,
              paymentMethod === 'credit' && styles.paymentMethodSelected
            ]}
            onPress={() => {
              setPaymentMethod('credit');
              navigation.navigate('PaymentCreditCard');
            }}
          >
            <View style={styles.paymentMethodContent}>
              <Text style={styles.paymentMethodIcon}>💳</Text>
              <Text style={[
                styles.paymentMethodText,
                paymentMethod === 'credit' && styles.paymentMethodTextSelected
              ]}>
                Credit Card
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[
              styles.paymentMethodOption,
              paymentMethod === 'debit' && styles.paymentMethodSelected
            ]}
            onPress={() => setPaymentMethod('debit')}
          >
            <View style={styles.paymentMethodContent}>
              <Text style={styles.paymentMethodIcon}>💳</Text>
              <Text style={[
                styles.paymentMethodText,
                paymentMethod === 'debit' && styles.paymentMethodTextSelected
              ]}>
                Debit Card
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Debit Card Form */}
        <View style={styles.cardFormContainer}>
          <Text style={styles.cardFormTitle}>Debit Card Information</Text>
          
          {/* Debit Card Image */}
          <View style={styles.cardImageContainer}>
            <Text style={styles.cardImageText}>💳</Text>
            <Text style={styles.cardImageLabel}>Debit Card</Text>
          </View>
          
          <Text style={globalStyles.label}>Card Number</Text>
          <TextInput
            style={globalStyles.input}
            value={cardData.cardNumber}
            onChangeText={(value) => handleInputChange('cardNumber', formatCardNumber(value))}
            placeholder="1234 5678 9012 3456"
            keyboardType="numeric"
            maxLength={19}
          />

          <Text style={globalStyles.label}>Card Holder Name</Text>
          <TextInput
            style={globalStyles.input}
            value={cardData.cardHolderName}
            onChangeText={(value) => handleInputChange('cardHolderName', value)}
            placeholder="Enter card holder name"
            autoCapitalize="words"
          />

          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <Text style={globalStyles.label}>Expiry Date</Text>
              <TextInput
                style={globalStyles.input}
                value={cardData.expiryDate}
                onChangeText={(value) => handleInputChange('expiryDate', formatExpiryDate(value))}
                placeholder="MM/YY"
                keyboardType="numeric"
                maxLength={5}
              />
            </View>
            <View style={styles.halfWidth}>
              <Text style={globalStyles.label}>CVV Code</Text>
              <TextInput
                style={globalStyles.input}
                value={cardData.cvvCode}
                onChangeText={(value) => handleInputChange('cvvCode', value)}
                placeholder="123"
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry
              />
            </View>
          </View>

          <TouchableOpacity 
            style={styles.checkboxContainer}
            onPress={() => setSaveCard(!saveCard)}
          >
            <View style={[styles.checkbox, saveCard && styles.checkboxChecked]}>
              {saveCard && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.checkboxText}>Save card information</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={globalStyles.button} onPress={handlePayNow}>
          <Text style={globalStyles.buttonText}>Pay Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 20,
    marginTop: 10,
  },
  paymentMethodContainer: {
    marginBottom: 30,
  },
  paymentMethodOption: {
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    backgroundColor: colors.white,
  },
  paymentMethodSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.backgroundLight,
  },
  paymentMethodContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentMethodIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  paymentMethodText: {
    fontSize: 16,
    color: colors.textPrimary,
  },
  paymentMethodTextSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
  cardFormContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardFormTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 20,
  },
  cardImageContainer: {
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 20,
    backgroundColor: colors.backgroundLight,
    borderRadius: 8,
  },
  cardImageText: {
    fontSize: 40,
    marginBottom: 10,
  },
  cardImageLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkmark: {
    color: colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  checkboxText: {
    fontSize: 16,
    color: colors.textPrimary,
  },
});

export default PaymentDebitCardScreen;