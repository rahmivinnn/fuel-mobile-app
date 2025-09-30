import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { globalStyles, colors } from '../styles/globalStyles';
import { useCountry } from '../context/CountryContext';

const RegistrationScreen = ({ navigation }) => {
  const { getFuelTypes, getVehicleBrands, getVehicleModels, getLocalizedText } = useCountry();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    vehicleBrand: '',
    vehicleModel: '',
    vehicleNo: '',
    fuelType: '',
  });

  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedFuelType, setSelectedFuelType] = useState('');

  const vehicleBrands = getVehicleBrands();
  const fuelTypes = getFuelTypes();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCreateAccount = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    navigation.navigate('EmailVerification');
  };

  const renderDropdown = (title, options, selectedValue, onSelect) => (
    <View style={styles.dropdownContainer}>
      <Text style={globalStyles.label}>{title}</Text>
      <View style={styles.dropdown}>
        <Text style={[styles.dropdownText, !selectedValue && styles.placeholder]}>
          {selectedValue || `Select ${title}`}
        </Text>
        <Text style={styles.dropdownArrow}>▼</Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={globalStyles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Text style={styles.checkIcon}>✓</Text>
        </View>
      </View>

      <View style={styles.formContainer}>
        <Text style={globalStyles.label}>Name</Text>
        <TextInput
          style={globalStyles.input}
          value={formData.name}
          onChangeText={(value) => handleInputChange('name', value)}
          placeholder="Enter your name"
        />

        <Text style={globalStyles.label}>Email Address</Text>
        <TextInput
          style={globalStyles.input}
          value={formData.email}
          onChangeText={(value) => handleInputChange('email', value)}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={globalStyles.label}>Phone No</Text>
        <TextInput
          style={globalStyles.input}
          value={formData.phone}
          onChangeText={(value) => handleInputChange('phone', value)}
          placeholder="Enter your phone number"
          keyboardType="phone-pad"
        />

        <Text style={globalStyles.label}>Password</Text>
        <TextInput
          style={globalStyles.input}
          value={formData.password}
          onChangeText={(value) => handleInputChange('password', value)}
          placeholder="Enter your password"
          secureTextEntry
        />

        <Text style={globalStyles.label}>Confirm Password</Text>
        <TextInput
          style={globalStyles.input}
          value={formData.confirmPassword}
          onChangeText={(value) => handleInputChange('confirmPassword', value)}
          placeholder="Confirm your password"
          secureTextEntry
        />

        {renderDropdown(getLocalizedText('vehicle_brand'), vehicleBrands, selectedBrand, setSelectedBrand)}
        {renderDropdown(getLocalizedText('vehicle_model'), getVehicleModels(selectedBrand), selectedModel, setSelectedModel)}
        
        <Text style={globalStyles.label}>Vehicle No</Text>
        <TextInput
          style={globalStyles.input}
          value={formData.vehicleNo}
          onChangeText={(value) => handleInputChange('vehicleNo', value)}
          placeholder="Enter vehicle number"
        />

        {renderDropdown(getLocalizedText('fuel_type'), fuelTypes, selectedFuelType, setSelectedFuelType)}

        <TouchableOpacity style={globalStyles.button} onPress={handleCreateAccount}>
          <Text style={globalStyles.buttonText}>Create Account</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={globalStyles.link}>Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkIcon: {
    color: colors.white,
    fontSize: 30,
    fontWeight: 'bold',
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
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

export default RegistrationScreen;