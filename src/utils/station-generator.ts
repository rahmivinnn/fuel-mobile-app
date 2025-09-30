
import { getCountryByName, getFuelPriceRange } from './location-data';

export interface Station {
  id: string;
  name: string;
  distance: string;
  rating: number;
  price: number;
  currency: string;
  currencySymbol: string;
  location: { lat: number; lng: number };
}

// Generate a random number between min and max
const randomBetween = (min: number, max: number) => {
  return min + Math.random() * (max - min);
};

// Generate a fuel station name
const generateStationName = (country: string) => {
  const prefixes = ['Global', 'Fast', 'Quick', 'Super', 'Mega', 'City', 'Metro', 'Power', 'Eco'];
  const suffixes = ['Fuel', 'Gas', 'Energy', 'Petrol', 'Oil'];
  
  // Add some country-specific station names for flavor
  const countrySpecific: Record<string, string[]> = {
    'Indonesia': ['Pertamina', 'Shell Indonesia', 'BP Jakarta', 'Total Energies'],
    'United States': ['Chevron', 'Exxon', 'Shell US', 'BP America', 'Valero'],
    'United Kingdom': ['BP', 'Shell UK', 'Esso', 'Texaco UK'],
    'Japan': ['ENEOS', 'Idemitsu', 'Cosmo Oil', 'Showa Shell'],
    'Australia': ['Caltex', 'BP Australia', 'Shell Australia', 'United'],
    'China': ['Sinopec', 'PetroChina', 'CNOOC', 'China Oil'],
    'India': ['Indian Oil', 'Bharat Petroleum', 'Hindustan Petroleum', 'Reliance'],
    'South Africa': ['Sasol', 'Engen', 'BP Africa', 'Shell Africa'],
  };
  
  // Use country-specific names if available
  if (countrySpecific[country] && Math.random() > 0.6) {
    return countrySpecific[country][Math.floor(Math.random() * countrySpecific[country].length)];
  }
  
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
  return `${prefix} ${suffix}`;
};

// Generate fuel stations based on city coordinates
export const generateStations = (country: string, city: string, coords: [number, number], count = 10): Station[] => {
  const stations: Station[] = [];
  const countryInfo = getCountryByName(country);
  
  if (!countryInfo) return stations;
  
  const [priceMin, priceMax] = getFuelPriceRange(countryInfo.code);
  
  for (let i = 0; i < count; i++) {
    // Generate random coordinates near the city center
    const offsetLng = (Math.random() - 0.5) * 0.05;
    const offsetLat = (Math.random() - 0.5) * 0.05;
    
    const lng = coords[0] + offsetLng;
    const lat = coords[1] + offsetLat;
    
    // Calculate a mock distance in km (very simplified)
    const distanceKm = Math.sqrt(offsetLng * offsetLng + offsetLat * offsetLat) * 111;
    const distance = distanceKm.toFixed(1) + ' km';
    
    // Generate a random price within the country's range
    const price = parseFloat(randomBetween(priceMin, priceMax).toFixed(2));
    
    stations.push({
      id: `${country}-${city}-${i}`,
      name: generateStationName(country),
      distance,
      rating: parseFloat(randomBetween(3.5, 5).toFixed(1)),
      price,
      currency: countryInfo.currency,
      currencySymbol: countryInfo.currencySymbol,
      location: { lng, lat }
    });
  }
  
  // Sort stations by distance
  return stations.sort((a, b) => {
    const distA = parseFloat(a.distance.split(' ')[0]);
    const distB = parseFloat(b.distance.split(' ')[0]);
    return distA - distB;
  });
};
