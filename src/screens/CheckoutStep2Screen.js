import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { globalStyles, colors } from '../styles/globalStyles';

const CheckoutStep2Screen = ({ navigation }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const handleSaveAndContinue = () => {
    navigation.navigate('CheckoutStep3');
  };

  const renderCalendar = () => {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<View key={`empty-${i}`} style={styles.calendarDay} />);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isSelected = selectedDate === day.toString();
      const isToday = day === currentDate.getDate();
      
      days.push(
        <TouchableOpacity
          key={day}
          style={[
            styles.calendarDay,
            isSelected && styles.calendarDaySelected,
            isToday && styles.calendarDayToday
          ]}
          onPress={() => setSelectedDate(day.toString())}
        >
          <Text style={[
            styles.calendarDayText,
            isSelected && styles.calendarDayTextSelected,
            isToday && styles.calendarDayTextToday
          ]}>
            {day}
          </Text>
        </TouchableOpacity>
      );
    }

    return days;
  };

  const renderDropdown = (title, selectedValue, onSelect) => (
    <View style={styles.dropdownContainer}>
      <Text style={globalStyles.label}>{title}</Text>
      <TouchableOpacity style={styles.dropdown} onPress={() => {}}>
        <Text style={[styles.dropdownText, !selectedValue && styles.placeholder]}>
          {selectedValue || `Select ${title}`}
        </Text>
        <Text style={styles.dropdownArrow}>▼</Text>
      </TouchableOpacity>
    </View>
  );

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
        <View style={globalStyles.progressLine} />
        <View style={globalStyles.progressStep}>
          <Text style={globalStyles.progressStepTextInactive}>3</Text>
        </View>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.sectionTitle}>Select Date & Time</Text>

        {/* Calendar */}
        <View style={styles.calendarContainer}>
          <Text style={styles.calendarTitle}>February 2024</Text>
          <View style={styles.calendarHeader}>
            <Text style={styles.calendarHeaderText}>Sun</Text>
            <Text style={styles.calendarHeaderText}>Mon</Text>
            <Text style={styles.calendarHeaderText}>Tue</Text>
            <Text style={styles.calendarHeaderText}>Wed</Text>
            <Text style={styles.calendarHeaderText}>Thu</Text>
            <Text style={styles.calendarHeaderText}>Fri</Text>
            <Text style={styles.calendarHeaderText}>Sat</Text>
          </View>
          <View style={styles.calendarGrid}>
            {renderCalendar()}
          </View>
        </View>

        {renderDropdown('Select Date', selectedDate, setSelectedDate)}
        {renderDropdown('Select Time', selectedTime, setSelectedTime)}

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
  calendarContainer: {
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
  calendarTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 20,
  },
  calendarHeader: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  calendarHeaderText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarDay: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
  },
  calendarDaySelected: {
    backgroundColor: colors.primary,
    borderRadius: 20,
  },
  calendarDayToday: {
    backgroundColor: colors.backgroundLight,
    borderRadius: 20,
  },
  calendarDayText: {
    fontSize: 16,
    color: colors.textPrimary,
  },
  calendarDayTextSelected: {
    color: colors.white,
    fontWeight: '600',
  },
  calendarDayTextToday: {
    color: colors.primary,
    fontWeight: '600',
  },
  dropdownContainer: {
    marginVertical: 5,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: colors.white,
  },
  dropdownText: {
    fontSize: 16,
    color: colors.textPrimary,
  },
  placeholder: {
    color: colors.textLight,
  },
  dropdownArrow: {
    color: colors.textSecondary,
    fontSize: 12,
  },
});

export default CheckoutStep2Screen;