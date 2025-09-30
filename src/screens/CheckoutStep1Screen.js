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
import { useCountry } from '../context/CountryContext';

const CheckoutStep1Screen = ({ navigation }) => {
  const { getFuelTypes, getVehicleBrands, getVehicleModels, getLocalizedText } = useCountry();
  
  const [formData, setFormData] = useState({
    fuelType: '',
    quantity: '',
    deliveryDate: '',
    deliveryTime: '',
    vehicleBrand: '',
    vehicleModel: '',
    vehicleNo: '',
    fuelStation: 'Petro Tennessee',
    numberPlate: '',
    orderType: '',
  });

  const [selectedFuelType, setSelectedFuelType] = useState('');
  const [selectedVehicleBrand, setSelectedVehicleBrand] = useState('');
  const [selectedVehicleModel, setSelectedVehicleModel] = useState('');
  const [selectedOrderType, setSelectedOrderType] = useState('');

  const fuelTypes = getFuelTypes();
  const vehicleBrands = getVehicleBrands();
  const orderTypes = ['Standard Delivery', 'Express Delivery', 'Scheduled Delivery'];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSaveAndContinue = () => {
    navigation.navigate('CheckoutStep2');
  };

  const renderDropdown = (title, options, selectedValue, onSelect) => (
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
        <View style={globalStyles.progressLine} />
        <View style={globalStyles.progressStep}>
          <Text style={globalStyles.progressStepTextInactive}>2</Text>
        </View>
        <View style={globalStyles.progressLine} />
        <View style={globalStyles.progressStep}>
          <Text style={globalStyles.progressStepTextInactive}>3</Text>
        </View>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.sectionTitle}>Order Details</Text>

        {renderDropdown(getLocalizedText('fuel_type'), fuelTypes, selectedFuelType, setSelectedFuelType)}

        <Text style={globalStyles.label}>Quantity</Text>
        <TextInput
          style={globalStyles.input}
          value={formData.quantity}
          onChangeText={(value) => handleInputChange('quantity', value)}
          placeholder="Enter quantity in liters"
          keyboardType="numeric"
        />

        {renderDropdown('Delivery Date', [], formData.deliveryDate, (value) => handleInputChange('deliveryDate', value))}
        {renderDropdown('Delivery Time', [], formData.deliveryTime, (value) => handleInputChange('deliveryTime', value))}

        {renderDropdown(getLocalizedText('vehicle_brand'), vehicleBrands, selectedVehicleBrand, setSelectedVehicleBrand)}
        {renderDropdown(getLocalizedText('vehicle_model'), getVehicleModels(selectedVehicleBrand), selectedVehicleModel, setSelectedVehicleModel)}

        <Text style={globalStyles.label}>Vehicle No</Text>
        <TextInput
          style={globalStyles.input}
          value={formData.vehicleNo}
          onChangeText={(value) => handleInputChange('vehicleNo', value)}
          placeholder="Enter vehicle number"
        />

        <Text style={globalStyles.label}>Fuel Station</Text>
        <TextInput
          style={[globalStyles.input, styles.disabledInput]}
          value={formData.fuelStation}
          editable={false}
        />

        <Text style={globalStyles.label}>Number Plate</Text>
        <TextInput
          style={globalStyles.input}
          value={formData.numberPlate}
          onChangeText={(value) => handleInputChange('numberPlate', value)}
          placeholder="Enter number plate"
        />

        {renderDropdown('Select order type', orderTypes, selectedOrderType, setSelectedOrderType)}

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
  disabledInput: {
    backgroundColor: colors.backgroundLight,
    color: colors.textSecondary,
  },
});

export default CheckoutStep1Screen;