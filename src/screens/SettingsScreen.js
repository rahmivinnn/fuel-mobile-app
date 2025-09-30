import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { globalStyles, colors } from '../styles/globalStyles';
import { useCountry } from '../context/CountryContext';
import CountrySelector from '../components/CountrySelector';

const SettingsScreen = ({ navigation }) => {
  const { currentCountry, countryCode, changeCountry, getLocalizedText } = useCountry();
  const [showCountrySelector, setShowCountrySelector] = useState(false);

  const handleCountryChange = (newCountryCode) => {
    changeCountry(newCountryCode);
    Alert.alert(
      'Country Changed',
      `App settings updated for ${currentCountry.name}`,
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView style={globalStyles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={globalStyles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={globalStyles.headerTitle}>Settings</Text>
      </View>

      <View style={styles.content}>
        {/* Current Location */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Location</Text>
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Country</Text>
              <Text style={styles.settingValue}>{currentCountry.name}</Text>
            </View>
            <TouchableOpacity 
              style={styles.changeButton}
              onPress={() => setShowCountrySelector(true)}
            >
              <Text style={styles.changeButtonText}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* App Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Currency</Text>
            <Text style={styles.infoValue}>{currentCountry.currency} ({currentCountry.currencySymbol})</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Language</Text>
            <Text style={styles.infoValue}>{currentCountry.language.toUpperCase()}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Fuel Types</Text>
            <Text style={styles.infoValue}>{currentCountry.fuelTypes.join(', ')}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Vehicle Brands</Text>
            <Text style={styles.infoValue}>{currentCountry.vehicleBrands.slice(0, 5).join(', ')}...</Text>
          </View>
        </View>

        {/* Local Data Preview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Local Data Preview</Text>
          <View style={styles.previewContainer}>
            <Text style={styles.previewTitle}>Snacks Available:</Text>
            <Text style={styles.previewText}>{currentCountry.snacks.slice(0, 3).join(', ')}...</Text>
          </View>
          <View style={styles.previewContainer}>
            <Text style={styles.previewTitle}>Fuel Stations:</Text>
            <Text style={styles.previewText}>{currentCountry.fuelStations.join(', ')}</Text>
          </View>
        </View>

        {/* Instructions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How it Works</Text>
          <Text style={styles.instructionText}>
            • The app automatically detects your location and adjusts all content accordingly
          </Text>
          <Text style={styles.instructionText}>
            • Fuel types, vehicle brands, snacks, and prices are localized for your country
          </Text>
          <Text style={styles.instructionText}>
            • Currency and language settings are automatically applied
          </Text>
          <Text style={styles.instructionText}>
            • You can manually change your country using the "Change" button above
          </Text>
        </View>
      </View>

      <CountrySelector
        visible={showCountrySelector}
        onClose={() => setShowCountrySelector(false)}
        onSelect={handleCountryChange}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backArrow: {
    fontSize: 24,
    color: colors.textPrimary,
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 15,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 8,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 5,
  },
  settingValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  changeButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 6,
  },
  changeButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  previewContainer: {
    backgroundColor: colors.backgroundLight,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  previewTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 5,
  },
  previewText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  instructionText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 8,
  },
});

export default SettingsScreen;