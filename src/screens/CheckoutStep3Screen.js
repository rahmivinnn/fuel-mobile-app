import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { globalStyles, colors } from '../styles/globalStyles';

const CheckoutStep3Screen = ({ navigation }) => {
  const [selectedTime, setSelectedTime] = useState('12:45 AM');

  const timeSlots = [
    '12:00 AM', '12:15 AM', '12:30 AM', '12:45 AM',
    '01:00 AM', '01:15 AM', '01:30 AM', '01:45 AM',
    '02:00 AM', '02:15 AM', '02:30 AM', '02:45 AM',
    '03:00 AM', '03:15 AM', '03:30 AM', '03:45 AM',
    '04:00 AM', '04:15 AM', '04:30 AM', '04:45 AM',
    '05:00 AM', '05:15 AM', '05:30 AM', '05:45 AM',
    '06:00 AM', '06:15 AM', '06:30 AM', '06:45 AM',
    '07:00 AM', '07:15 AM', '07:30 AM', '07:45 AM',
    '08:00 AM', '08:15 AM', '08:30 AM', '08:45 AM',
    '09:00 AM', '09:15 AM', '09:30 AM', '09:45 AM',
    '10:00 AM', '10:15 AM', '10:30 AM', '10:45 AM',
    '11:00 AM', '11:15 AM', '11:30 AM', '11:45 AM',
    '12:00 PM', '12:15 PM', '12:30 PM', '12:45 PM',
    '01:00 PM', '01:15 PM', '01:30 PM', '01:45 PM',
    '02:00 PM', '02:15 PM', '02:30 PM', '02:45 PM',
    '03:00 PM', '03:15 PM', '03:30 PM', '03:45 PM',
    '04:00 PM', '04:15 PM', '04:30 PM', '04:45 PM',
    '05:00 PM', '05:15 PM', '05:30 PM', '05:45 PM',
    '06:00 PM', '06:15 PM', '06:30 PM', '06:45 PM',
    '07:00 PM', '07:15 PM', '07:30 PM', '07:45 PM',
    '08:00 PM', '08:15 PM', '08:30 PM', '08:45 PM',
    '09:00 PM', '09:15 PM', '09:30 PM', '09:45 PM',
    '10:00 PM', '10:15 PM', '10:30 PM', '10:45 PM',
    '11:00 PM', '11:15 PM', '11:30 PM', '11:45 PM',
  ];

  const handleSaveAndContinue = () => {
    navigation.navigate('OrderSummary');
  };

  const renderTimeSlot = (time) => {
    const isSelected = selectedTime === time;
    return (
      <TouchableOpacity
        key={time}
        style={[
          styles.timeSlot,
          isSelected && styles.timeSlotSelected
        ]}
        onPress={() => setSelectedTime(time)}
      >
        <Text style={[
          styles.timeSlotText,
          isSelected && styles.timeSlotTextSelected
        ]}>
          {time}
        </Text>
      </TouchableOpacity>
    );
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
        <Text style={styles.sectionTitle}>Select Time</Text>

        {/* Time Picker */}
        <View style={styles.timePickerContainer}>
          <Text style={styles.timePickerTitle}>Available Time Slots</Text>
          <View style={styles.timeGrid}>
            {timeSlots.map(renderTimeSlot)}
          </View>
        </View>

        <TouchableOpacity style={globalStyles.button} onPress={handleSaveAndContinue}>
          <Text style={globalStyles.buttonText}>Save & Continue</Text>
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
  timePickerContainer: {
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
  timePickerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 20,
    textAlign: 'center',
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  timeSlot: {
    width: '23%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  timeSlotSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timeSlotText: {
    fontSize: 14,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  timeSlotTextSelected: {
    color: colors.white,
    fontWeight: '600',
  },
});

export default CheckoutStep3Screen;