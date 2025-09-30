// Price conversion utilities for different countries
export class PriceConverter {
  static convertPrice(amount, fromCurrency, toCurrency) {
    // Mock exchange rates - in real app, use live API
    const exchangeRates = {
      'USD': 1.0,
      'IDR': 15000,
      'MYR': 4.2,
      'THB': 35,
      'SGD': 1.35,
      'PHP': 55,
      'VND': 24000,
      'INR': 83,
      'CNY': 7.2,
      'JPY': 150,
      'KRW': 1300,
      'AUD': 1.5,
      'GBP': 0.8,
      'EUR': 0.92,
      'BRL': 5.0,
      'MXN': 17,
      'CAD': 1.35,
      'AED': 3.67,
      'SAR': 3.75,
      'ZAR': 18,
      'NGN': 800,
      'ARS': 800,
      'CLP': 900,
      'BDT': 110,
      'PKR': 280
    };

    const fromRate = exchangeRates[fromCurrency] || 1;
    const toRate = exchangeRates[toCurrency] || 1;
    
    return (amount * fromRate) / toRate;
  }

  static formatPriceForCountry(amount, countryCode) {
    const countryData = {
      'ID': { currency: 'IDR', symbol: 'Rp' },
      'MY': { currency: 'MYR', symbol: 'RM' },
      'TH': { currency: 'THB', symbol: '฿' },
      'SG': { currency: 'SGD', symbol: 'S$' },
      'PH': { currency: 'PHP', symbol: '₱' },
      'VN': { currency: 'VND', symbol: '₫' },
      'IN': { currency: 'INR', symbol: '₹' },
      'CN': { currency: 'CNY', symbol: '¥' },
      'JP': { currency: 'JPY', symbol: '¥' },
      'KR': { currency: 'KRW', symbol: '₩' },
      'AU': { currency: 'AUD', symbol: 'A$' },
      'US': { currency: 'USD', symbol: '$' },
      'GB': { currency: 'GBP', symbol: '£' },
      'DE': { currency: 'EUR', symbol: '€' },
      'FR': { currency: 'EUR', symbol: '€' },
      'BR': { currency: 'BRL', symbol: 'R$' },
      'MX': { currency: 'MXN', symbol: '$' },
      'CA': { currency: 'CAD', symbol: 'C$' },
      'AE': { currency: 'AED', symbol: 'د.إ' },
      'SA': { currency: 'SAR', symbol: 'ر.س' },
      'ZA': { currency: 'ZAR', symbol: 'R' },
      'NG': { currency: 'NGN', symbol: '₦' },
      'IT': { currency: 'EUR', symbol: '€' },
      'ES': { currency: 'EUR', symbol: '€' },
      'AR': { currency: 'ARS', symbol: '$' },
      'CL': { currency: 'CLP', symbol: '$' },
      'BD': { currency: 'BDT', symbol: '৳' },
      'PK': { currency: 'PKR', symbol: '₨' }
    };

    const country = countryData[countryCode] || { currency: 'USD', symbol: '$' };
    
    // Convert from USD to local currency
    const localAmount = this.convertPrice(amount, 'USD', country.currency);
    
    // Format based on currency
    if (['IDR', 'VND', 'KRW', 'JPY'].includes(country.currency)) {
      return `${country.symbol}${Math.round(localAmount).toLocaleString()}`;
    } else {
      return `${country.symbol}${localAmount.toFixed(2)}`;
    }
  }

  static getLocalizedFuelPrice(fuelType, countryCode) {
    // Base prices in USD per liter
    const basePrices = {
      'Regular': 0.8,
      'Premium': 0.9,
      'Diesel': 0.7,
      'Pertalite': 0.6,
      'Pertamax': 0.8,
      'RON 95': 0.7,
      'RON 97': 0.8,
      'Gasohol 91': 0.6,
      'Gasohol 95': 0.7,
      'Unleaded': 0.8,
      'Super': 0.9,
      'Benzina': 0.8,
      'Gasolina': 0.8,
      'Nafta': 0.7
    };

    const basePrice = basePrices[fuelType] || 0.8;
    return this.formatPriceForCountry(basePrice, countryCode);
  }

  static getLocalizedSnackPrice(snackType, countryCode) {
    // Base prices in USD
    const basePrices = {
      'Chips': 2.0,
      'Biscuits': 3.0,
      'Chocolate': 4.0,
      'Candy': 1.5,
      'Soft Drinks': 2.5,
      'Water': 1.0,
      'Coffee': 3.5,
      'Tea': 2.0,
      'Milk': 2.5
    };

    const basePrice = basePrices[snackType] || 2.0;
    return this.formatPriceForCountry(basePrice, countryCode);
  }
}