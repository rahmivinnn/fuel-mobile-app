import * as Location from 'expo-location';

export class LocationService {
  static async getCurrentLocation() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        throw new Error('Location permission not granted');
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      
      // Get country from coordinates
      const country = await this.getCountryFromCoordinates(latitude, longitude);
      
      return {
        latitude,
        longitude,
        country,
        countryCode: country.code,
        countryName: country.name
      };
    } catch (error) {
      console.error('Error getting location:', error);
      // Fallback to Indonesia if location fails
      return {
        latitude: -6.2088,
        longitude: 106.8456,
        country: { code: 'ID', name: 'Indonesia' },
        countryCode: 'ID',
        countryName: 'Indonesia'
      };
    }
  }

  static async getCountryFromCoordinates(lat, lng) {
    try {
      // Using a reverse geocoding service
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`
      );
      const data = await response.json();
      
      return {
        code: data.countryCode,
        name: data.countryName
      };
    } catch (error) {
      console.error('Error getting country:', error);
      return { code: 'ID', name: 'Indonesia' };
    }
  }
}