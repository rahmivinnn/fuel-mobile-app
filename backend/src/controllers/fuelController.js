import { getDatabase } from '../config/database.js';
import axios from 'axios';

export const getCountries = async (req, res) => {
  try {
    const db = getDatabase();
    const countries = await db.all('SELECT code, name, currency, flag FROM countries ORDER BY name');
    res.json(countries);
  } catch (error) {
    console.error('Get countries error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getFuelTypes = async (req, res) => {
  try {
    const { country } = req.query;
    const db = getDatabase();

    if (!country) {
      return res.status(400).json({ error: 'Country parameter is required' });
    }

    const fuelTypes = await db.all(
      'SELECT fuel_id as id, name, price, available FROM fuel_types WHERE country_code = ? AND available = 1',
      [country]
    );

    res.json(fuelTypes);
  } catch (error) {
    console.error('Get fuel types error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getExchangeRate = async (req, res) => {
  try {
    const { to } = req.query;

    if (!to) {
      return res.status(400).json({ error: 'Currency parameter is required' });
    }

    // Try to get real exchange rate from API
    try {
      const response = await axios.get(`https://api.exchangerate-api.com/v4/latest/USD`);
      const rate = response.data.rates[to];
      
      if (rate) {
        return res.json({ rate });
      }
    } catch (apiError) {
      console.log('Exchange rate API failed, using fallback rates');
    }

    // Fallback rates
    const fallbackRates = {
      'USD': 1,
      'IDR': 15600,
      'GBP': 0.78,
      'JPY': 150.5,
      'EUR': 0.92,
      'AUD': 1.51,
      'SGD': 1.35
    };

    const rate = fallbackRates[to] || 1;
    res.json({ rate });
  } catch (error) {
    console.error('Get exchange rate error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};