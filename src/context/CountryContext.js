import React, { createContext, useContext, useState, useEffect } from 'react';
import { countryData, defaultCountryData } from '../data/countryData';
import { LocationService } from '../services/locationService';

const CountryContext = createContext();

export const useCountry = () => {
  const context = useContext(CountryContext);
  if (!context) {
    throw new Error('useCountry must be used within a CountryProvider');
  }
  return context;
};

export const CountryProvider = ({ children }) => {
  const [currentCountry, setCurrentCountry] = useState(defaultCountryData);
  const [countryCode, setCountryCode] = useState('ID');
  const [isLoading, setIsLoading] = useState(true);
  const [location, setLocation] = useState(null);

  useEffect(() => {
    initializeLocation();
  }, []);

  const initializeLocation = async () => {
    try {
      setIsLoading(true);
      const locationData = await LocationService.getCurrentLocation();
      setLocation(locationData);
      
      const countryCode = locationData.countryCode;
      const countryInfo = countryData[countryCode] || defaultCountryData;
      
      setCountryCode(countryCode);
      setCurrentCountry(countryInfo);
    } catch (error) {
      console.error('Error initializing location:', error);
      setCurrentCountry(defaultCountryData);
      setCountryCode('ID');
    } finally {
      setIsLoading(false);
    }
  };

  const changeCountry = (newCountryCode) => {
    const countryInfo = countryData[newCountryCode] || defaultCountryData;
    setCountryCode(newCountryCode);
    setCurrentCountry(countryInfo);
  };

  const getFuelTypes = () => {
    return currentCountry.fuelTypes || defaultCountryData.fuelTypes;
  };

  const getVehicleBrands = () => {
    return currentCountry.vehicleBrands || defaultCountryData.vehicleBrands;
  };

  const getVehicleModels = (brand) => {
    const models = currentCountry.vehicleModels?.[brand] || [];
    return models;
  };

  const getSnacks = () => {
    return currentCountry.snacks || defaultCountryData.snacks;
  };

  const getFuelStations = () => {
    return currentCountry.fuelStations || defaultCountryData.fuelStations;
  };

  const getCommonNames = () => {
    return currentCountry.commonNames || defaultCountryData.commonNames;
  };

  const formatPrice = (price) => {
    const symbol = currentCountry.currencySymbol || defaultCountryData.currencySymbol;
    return `${symbol}${price.toFixed(2)}`;
  };

  const formatCurrency = (amount) => {
    const symbol = currentCountry.currencySymbol || defaultCountryData.currencySymbol;
    const currency = currentCountry.currency || defaultCountryData.currency;
    
    // Simple formatting - in real app, use proper currency formatting
    if (currency === 'IDR' || currency === 'VND' || currency === 'KRW') {
      return `${symbol}${amount.toLocaleString()}`;
    }
    return `${symbol}${amount.toFixed(2)}`;
  };

  const getLocalizedText = (key) => {
    // Simple localization - in real app, use proper i18n library
    const translations = {
      'fuel_type': currentCountry.language === 'id' ? 'Jenis Bahan Bakar' : 'Fuel Type',
      'vehicle_brand': currentCountry.language === 'id' ? 'Merek Kendaraan' : 'Vehicle Brand',
      'vehicle_model': currentCountry.language === 'id' ? 'Model Kendaraan' : 'Vehicle Model',
      'snacks': currentCountry.language === 'id' ? 'Camilan' : 'Snacks',
      'fuel_station': currentCountry.language === 'id' ? 'SPBU' : 'Fuel Station',
      'delivery_fee': currentCountry.language === 'id' ? 'Biaya Pengiriman' : 'Delivery Fee',
      'total_amount': currentCountry.language === 'id' ? 'Total Harga' : 'Total Amount',
    };
    
    return translations[key] || key;
  };

  const value = {
    currentCountry,
    countryCode,
    isLoading,
    location,
    changeCountry,
    getFuelTypes,
    getVehicleBrands,
    getVehicleModels,
    getSnacks,
    getFuelStations,
    getCommonNames,
    formatPrice,
    formatCurrency,
    getLocalizedText,
    availableCountries: Object.keys(countryData).map(code => ({
      code,
      name: countryData[code].name
    }))
  };

  return (
    <CountryContext.Provider value={value}>
      {children}
    </CountryContext.Provider>
  );
};