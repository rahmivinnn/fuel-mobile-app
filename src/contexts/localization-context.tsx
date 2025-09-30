import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useCountry } from './country-context';
import { useToast } from '@/hooks/use-toast';

// Define types for localization data
interface LocalizedContent {
  productCategories: {
    [key: string]: string;
  };
  promotions: {
    title: string;
    description: string;
    image?: string;
  }[];
  language: string;
  dateFormat: string;
  currencyFormat: {
    code: string;
    symbol: string;
    position: 'before' | 'after';
    decimalSeparator: string;
    thousandsSeparator: string;
    decimalPlaces: number;
  };
}

// Default localization data
const defaultLocalization: LocalizedContent = {
  productCategories: {
    fuel: 'Fuel',
    grocery: 'Grocery',
    both: 'Both'
  },
  promotions: [],
  language: 'en',
  dateFormat: 'MM/DD/YYYY',
  currencyFormat: {
    code: 'USD',
    symbol: '$',
    position: 'before',
    decimalSeparator: '.',
    thousandsSeparator: ',',
    decimalPlaces: 2
  }
};

// Country-specific localization data
const countryLocalization: { [countryCode: string]: LocalizedContent } = {
  'ID': {
    productCategories: {
      fuel: 'Bensin',
      grocery: 'Belanja',
      both: 'Keduanya'
    },
    promotions: [
      {
        title: 'Diskon Pertamax',
        description: 'Dapatkan diskon 10% untuk pembelian Pertamax',
        image: '/promo-id-1.jpg'
      },
      {
        title: 'Promo Belanja',
        description: 'Beli makanan ringan dan minuman dengan harga spesial',
        image: '/promo-id-2.jpg'
      }
    ],
    language: 'id',
    dateFormat: 'DD/MM/YYYY',
    currencyFormat: {
      code: 'IDR',
      symbol: 'Rp',
      position: 'before',
      decimalSeparator: ',',
      thousandsSeparator: '.',
      decimalPlaces: 0
    }
  },
  'US': {
    productCategories: {
      fuel: 'Gasoline',
      grocery: 'Groceries',
      both: 'Both'
    },
    promotions: [
      {
        title: 'Premium Fuel Discount',
        description: 'Get 5% off on Premium fuel purchases',
        image: '/promo-us-1.jpg'
      },
      {
        title: 'Grocery Deal',
        description: 'Buy snacks and beverages at special prices',
        image: '/promo-us-2.jpg'
      }
    ],
    language: 'en',
    dateFormat: 'MM/DD/YYYY',
    currencyFormat: {
      code: 'USD',
      symbol: '$',
      position: 'before',
      decimalSeparator: '.',
      thousandsSeparator: ',',
      decimalPlaces: 2
    }
  },
  'GB': {
    productCategories: {
      fuel: 'Petrol',
      grocery: 'Shop',
      both: 'Both'
    },
    promotions: [
      {
        title: 'Premium Petrol Offer',
        description: 'Save £0.05 per litre on Premium Unleaded',
        image: '/promo-gb-1.jpg'
      }
    ],
    language: 'en-GB',
    dateFormat: 'DD/MM/YYYY',
    currencyFormat: {
      code: 'GBP',
      symbol: '£',
      position: 'before',
      decimalSeparator: '.',
      thousandsSeparator: ',',
      decimalPlaces: 2
    }
  },
  'DE': {
    productCategories: {
      fuel: 'Kraftstoff',
      grocery: 'Lebensmittel',
      both: 'Beide'
    },
    promotions: [
      {
        title: 'Diesel Angebot',
        description: 'Sparen Sie 0,05 € pro Liter Diesel',
        image: '/promo-de-1.jpg'
      }
    ],
    language: 'de',
    dateFormat: 'DD.MM.YYYY',
    currencyFormat: {
      code: 'EUR',
      symbol: '€',
      position: 'after',
      decimalSeparator: ',',
      thousandsSeparator: '.',
      decimalPlaces: 2
    }
  },
  'JP': {
    productCategories: {
      fuel: '燃料',
      grocery: '食料品',
      both: '両方'
    },
    promotions: [
      {
        title: 'プレミアム燃料割引',
        description: 'プレミアム燃料が5%オフ',
        image: '/promo-jp-1.jpg'
      }
    ],
    language: 'ja',
    dateFormat: 'YYYY/MM/DD',
    currencyFormat: {
      code: 'JPY',
      symbol: '¥',
      position: 'before',
      decimalSeparator: '.',
      thousandsSeparator: ',',
      decimalPlaces: 0
    }
  }
};

// Define context type
interface LocalizationContextType {
  localization: LocalizedContent;
  formatCurrency: (amount: number) => string;
  formatDate: (date: Date | string) => string;
  translate: (key: string, category?: string) => string;
  getPromotions: () => LocalizedContent['promotions'];
}

// Create context
const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

// Provider component
export const LocalizationProvider = ({ children }: { children: ReactNode }) => {
  const { selectedCountry } = useCountry();
  const [localization, setLocalization] = useState<LocalizedContent>(defaultLocalization);
  const { toast } = useToast();

  // Update localization when country changes
  useEffect(() => {
    if (!selectedCountry) return;

    const countryCode = selectedCountry.code;
    const newLocalization = countryLocalization[countryCode] || defaultLocalization;
    
    // Update currency format based on country
    if (!newLocalization.currencyFormat.code) {
      newLocalization.currencyFormat.code = selectedCountry.currency;
      newLocalization.currencyFormat.symbol = getCurrencySymbol(selectedCountry.currency);
    }
    
    setLocalization(newLocalization);
    
    // Set HTML lang attribute for accessibility
    document.documentElement.lang = newLocalization.language;
    
  }, [selectedCountry]);

  // Helper function to get currency symbol
  const getCurrencySymbol = (code: string): string => {
    const symbols: {[key: string]: string} = {
      'USD': '$',
      'EUR': '€',
      'GBP': '£',
      'JPY': '¥',
      'IDR': 'Rp',
      'AUD': 'A$',
      'SGD': 'S$'
    };
    return symbols[code] || code;
  };

  // Format currency based on country settings
  const formatCurrency = (amount: number): string => {
    const { code, symbol, position, decimalSeparator, thousandsSeparator, decimalPlaces } = localization.currencyFormat;
    
    try {
      // Use Intl.NumberFormat for proper formatting
      const formatter = new Intl.NumberFormat(localization.language, {
        style: 'decimal',
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces
      });
      
      const formattedAmount = formatter.format(amount);
      
      return position === 'before' 
        ? `${symbol}${formattedAmount}`
        : `${formattedAmount}${symbol}`;
    } catch (error) {
      console.error('Error formatting currency:', error);
      return `${symbol}${amount}`;
    }
  };

  // Format date based on country settings
  const formatDate = (date: Date | string): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    
    try {
      return new Intl.DateTimeFormat(localization.language).format(dateObj);
    } catch (error) {
      console.error('Error formatting date:', error);
      return dateObj.toLocaleDateString();
    }
  };

  // Translate a key
  const translate = (key: string, category: string = 'productCategories'): string => {
    try {
      // @ts-ignore
      return localization[category][key] || key;
    } catch (error) {
      return key;
    }
  };

  // Get promotions for current country
  const getPromotions = (): LocalizedContent['promotions'] => {
    return localization.promotions || [];
  };

  const value = {
    localization,
    formatCurrency,
    formatDate,
    translate,
    getPromotions
  };

  return (
    <LocalizationContext.Provider value={value}>
      {children}
    </LocalizationContext.Provider>
  );
};

// Hook to use localization
export const useLocalization = (): LocalizationContextType => {
  const context = useContext(LocalizationContext);
  if (context === undefined) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
};
