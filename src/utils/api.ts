
import { CITY_COORDINATES } from "./location-data";

// OpenCage API for geocoding
const OPENCAGE_API_KEY = "a1234567890123456789012345678901"; // Replace with your actual API key

// Open Exchange Rates API for currency conversion
const EXCHANGE_API_KEY = "b1234567890123456789012345678901"; // Replace with your actual API key

// Cache for exchange rates to reduce API calls
let exchangeRatesCache: { [key: string]: number } = {};
let lastExchangeRateFetch: number = 0;
const CACHE_DURATION = 3600000; // 1 hour in milliseconds

// Interface for location data
export interface LocationData {
  country: string;
  city: string;
  coordinates: [number, number];
  currency: string;
  currencySymbol: string;
  exchangeRate: number; // Against USD
}

// Fetch coordinates for a city
export async function fetchCityCoordinates(city: string, country: string): Promise<[number, number]> {
  // First check if we have the coordinates in our local data
  if (CITY_COORDINATES[city]) {
    return CITY_COORDINATES[city];
  }
  
  try {
    // If not in local data, use OpenCage API
    const response = await fetch(
      `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(
        `${city}, ${country}`
      )}&key=${OPENCAGE_API_KEY}&limit=1`
    );
    
    const data = await response.json();
    
    if (data.results && data.results.length > 0) {
      const { lat, lng } = data.results[0].geometry;
      return [lng, lat];
    } else {
      throw new Error("Location not found");
    }
  } catch (error) {
    console.error("Error fetching coordinates:", error);
    // Return default coordinates if API call fails
    return [0, 0];
  }
}

// Fetch currency information for a country
export async function fetchCurrencyInfo(countryName: string): Promise<{ code: string; symbol: string }> {
  try {
    // Using Rest Countries API to get currency information
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}`
    );
    
    const data = await response.json();
    
    if (data && data.length > 0) {
      const currencies = data[0].currencies;
      const currencyCode = Object.keys(currencies)[0];
      const symbol = currencies[currencyCode].symbol;
      
      return { 
        code: currencyCode,
        symbol: symbol || getCurrencySymbol(currencyCode)
      };
    } else {
      throw new Error("Country currency info not found");
    }
  } catch (error) {
    console.error("Error fetching currency info:", error);
    // Return default USD if API call fails
    return { code: "USD", symbol: "$" };
  }
}

// Fetch exchange rates
export async function fetchExchangeRate(currencyCode: string): Promise<number> {
  // Check if we have a recent cache
  const now = Date.now();
  if (
    exchangeRatesCache[currencyCode] &&
    now - lastExchangeRateFetch < CACHE_DURATION
  ) {
    return exchangeRatesCache[currencyCode];
  }
  
  try {
    // Using ExchangeRate-API
    const response = await fetch(
      `https://v6.exchangerate-api.com/v6/${EXCHANGE_API_KEY}/latest/USD`
    );
    
    const data = await response.json();
    
    if (data.result === "success") {
      // Update cache
      exchangeRatesCache = data.conversion_rates;
      lastExchangeRateFetch = now;
      
      return data.conversion_rates[currencyCode] || 1;
    } else {
      throw new Error("Failed to fetch exchange rates");
    }
  } catch (error) {
    console.error("Error fetching exchange rates:", error);
    return 1; // Return 1 (1:1 with USD) if API call fails
  }
}

// Fetch nearby fuel stations
export async function fetchNearbyStations(
  coordinates: [number, number],
  radius: number = 5000
): Promise<any[]> {
  try {
    // This would typically be a call to a real API like Google Places or a custom backend
    // For demo purposes, we'll use our existing mock generator with enhanced data
    
    // In a real implementation, you would use:
    // const response = await fetch(
    //   `https://api.fuelfriendly.com/stations?lat=${coordinates[1]}&lng=${coordinates[0]}&radius=${radius}`
    // );
    // const data = await response.json();
    // return data.stations;
    
    // For now we'll rely on our existing station generator
    // but in the future, this would be replaced with actual API calls
    
    // Wait a bit to simulate network request
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return [];
  } catch (error) {
    console.error("Error fetching nearby stations:", error);
    return [];
  }
}

// Fetch fuel prices for a country
export async function fetchFuelPrices(countryCode: string): Promise<any> {
  try {
    // This would typically be a call to a fuel price API
    // For demo purposes, we'll use a simplified approach with mock data
    
    // In a real implementation:
    // const response = await fetch(
    //   `https://api.fuelfriendly.com/fuel-prices?country=${countryCode}`
    // );
    // const data = await response.json();
    // return data.prices;
    
    // For now we'll return mock data based on country
    const mockPrices: {[key: string]: any} = {
      ID: {
        // Prices in IDR
        pertalite: 10000,
        pertamax: 13500,
        solar: 6800,
        premium: 9000
      },
      US: {
        // Prices in USD
        regular: 3.5,
        midgrade: 3.8,
        premium: 4.1,
        diesel: 3.9
      },
      GB: {
        // Prices in GBP
        unleaded: 1.45,
        diesel: 1.50,
        premium: 1.55
      },
      // Add more countries as needed
    };
    
    // Wait a bit to simulate network request
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return mockPrices[countryCode] || mockPrices.US;
  } catch (error) {
    console.error("Error fetching fuel prices:", error);
    return {};
  }
}

// Helper function to get currency symbol from code if API doesn't provide it
function getCurrencySymbol(code: string): string {
  const symbols: {[key: string]: string} = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    JPY: "¥",
    CNY: "¥",
    KRW: "₩",
    INR: "₹",
    RUB: "₽",
    IDR: "Rp",
    AUD: "A$",
    CAD: "C$",
    // Add more as needed
  };
  
  return symbols[code] || code;
}
