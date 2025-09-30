
import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  // Base URL for backend API
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Add auth token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Country and Exchange Rate APIs
export const getCountries = async () => {
  try {
    const response = await api.get('/fuel/countries');
    return response.data;
  } catch (error) {
    console.error('Error fetching countries:', error);
    // Fallback data
    return [
      { code: 'US', name: 'United States', currency: 'USD', flag: '🇺🇸' },
      { code: 'ID', name: 'Indonesia', currency: 'IDR', flag: '🇮🇩' },
      { code: 'GB', name: 'United Kingdom', currency: 'GBP', flag: '🇬🇧' },
      { code: 'JP', name: 'Japan', currency: 'JPY', flag: '🇯🇵' },
      { code: 'DE', name: 'Germany', currency: 'EUR', flag: '🇩🇪' },
      { code: 'AU', name: 'Australia', currency: 'AUD', flag: '🇦🇺' },
      { code: 'SG', name: 'Singapore', currency: 'SGD', flag: '🇸🇬' },
    ];
  }
};

export const getExchangeRate = async (toCurrency: string) => {
  try {
    const response = await api.get(`/fuel/exchange?to=${toCurrency}`);
    return response.data.rate;
  } catch (error) {
    console.error('Error fetching exchange rate:', error);

    // Fallback data based on common rates
    const fallbackRates: {[key: string]: number} = {
      'USD': 1,
      'IDR': 15600,
      'GBP': 0.78,
      'JPY': 150.5,
      'EUR': 0.92,
      'AUD': 1.51,
      'SGD': 1.35
    };

    return fallbackRates[toCurrency] || 1;
  }
};

// Fuel APIs
export const getFuelTypes = async (countryCode: string) => {
  try {
    const response = await api.get(`/fuel/types?country=${countryCode}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching fuel types:', error);

    // Fallback data based on country
    const fallbackFuels: {[key: string]: any[]} = {
      'US': [
        { id: 'regular', name: 'Regular Unleaded', price: 3.5, available: true },
        { id: 'plus', name: 'Plus', price: 3.8, available: true },
        { id: 'premium', name: 'Premium', price: 4.2, available: true },
        { id: 'diesel', name: 'Diesel', price: 3.7, available: true }
      ],
      'ID': [
        { id: 'pertalite', name: 'Pertalite', price: 10000, available: true },
        { id: 'pertamax', name: 'Pertamax', price: 13500, available: true },
        { id: 'solar', name: 'Solar', price: 6800, available: true },
        { id: 'premium', name: 'Premium', price: 9000, available: true }
      ],
      'GB': [
        { id: 'unleaded', name: 'Unleaded', price: 1.45, available: true },
        { id: 'premium_unleaded', name: 'Premium Unleaded', price: 1.55, available: true },
        { id: 'diesel', name: 'Diesel', price: 1.5, available: true }
      ],
      'DE': [
        { id: 'e10', name: 'Diesel E10', price: 1.75, available: true },
        { id: 'e5', name: 'Super E5', price: 1.85, available: true },
        { id: 'diesel', name: 'Diesel', price: 1.65, available: true }
      ]
    };

    return fallbackFuels[countryCode] || fallbackFuels['US'];
  }
};

// Order API
export const createOrder = async (orderData: {
  fuelType: string,
  quantity: number,
  totalAmount: number,
  currency: string,
  deliveryAddress?: string
}) => {
  try {
    const response = await api.post('/orders', orderData);
    return response.data;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
};

// User Profile and Balance APIs
export const getUserProfile = async (retryCount = 0) => {
  try {
    // Try to get the real API data
    const response = await api.get('/auth/profile');

    // If successful, save to localStorage as backup
    const profileData = response.data;
    localStorage.setItem('user-profile', JSON.stringify(profileData));

    return profileData;
  } catch (error) {
    console.error('Error fetching user profile:', error);

    // Retry logic (max 2 retries)
    if (retryCount < 2) {
      console.log(`API request failed, retrying (${retryCount + 1}/2)...`);
      await new Promise(resolve => setTimeout(resolve, 500)); // Wait before retry
      return getUserProfile(retryCount + 1);
    }

    // Get email from localStorage if available
    const email = localStorage.getItem('user-email') || "user@example.com";
    const name = email.split('@')[0].split('.').map(part =>
      part.charAt(0).toUpperCase() + part.slice(1)).join(' ');

    // Return sample profile with current dates
    const sampleProfile = {
      id: '123456',
      name: name,
      email: email,
      phone: '+62123456789',
      balance: 500000,
      currency: 'IDR',
      transactions: [
        {
          id: 'tx1',
          type: 'topup',
          amount: 200000,
          date: new Date(Date.now() - 86400000 * 7).toISOString().split('T')[0], // 7 days ago
          status: 'completed',
          description: 'Top up via Bank Transfer'
        },
        {
          id: 'tx2',
          type: 'order',
          amount: -120000,
          date: new Date(Date.now() - 86400000 * 5).toISOString().split('T')[0], // 5 days ago
          status: 'completed',
          description: 'Fuel purchase - Pertamax 10L'
        },
        {
          id: 'tx3',
          type: 'topup',
          amount: 100000,
          date: new Date(Date.now() - 86400000 * 1).toISOString().split('T')[0], // 1 day ago
          status: 'completed',
          description: 'Top up via Credit Card'
        }
      ]
    };

    // Save sample profile to localStorage
    localStorage.setItem('user-profile', JSON.stringify(sampleProfile));

    // Return the sample profile instead of throwing an error
    return sampleProfile;
  }
};

export const topUpBalance = async (amount: number, currency: string) => {
  try {
    const response = await api.post('/auth/topup', { amount, currency });
    return response.data;
  } catch (error) {
    console.error('Error topping up balance:', error);
    throw error;
  }
};

// Authentication APIs
export const login = async (email: string, password: string) => {
  try {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

export const register = async (email: string, password: string, name: string, phone?: string) => {
  try {
    const response = await api.post('/auth/register', { email, password, name, phone });
    return response.data;
  } catch (error) {
    console.error('Error registering:', error);
    throw error;
  }
};

export default api;
