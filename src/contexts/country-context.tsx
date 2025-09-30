
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getCountries, getExchangeRate } from '@/services/api';
import { useToast } from '@/hooks/use-toast';

interface Country {
  code: string;
  name: string;
  currency: string;
  flag: string;
}

interface CountryContextValue {
  countries: Country[];
  selectedCountry: Country | null;
  exchangeRate: number;
  loading: boolean;
  error: string | null;
  selectCountry: (countryCode: string) => Promise<void>;
}

const CountryContext = createContext<CountryContextValue | undefined>(undefined);

export const useCountry = (): CountryContextValue => {
  const context = useContext(CountryContext);
  if (!context) {
    throw new Error('useCountry must be used within a CountryProvider');
  }
  return context;
};

interface CountryProviderProps {
  children: ReactNode;
}

export const CountryProvider = ({ children }: CountryProviderProps) => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [exchangeRate, setExchangeRate] = useState<number>(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  // Load countries on mount
  useEffect(() => {
    const loadCountries = async () => {
      try {
        setLoading(true);
        const countriesData = await getCountries();
        
        // Ensure we have an array of countries
        const countriesArray = Array.isArray(countriesData) ? countriesData : [];
        setCountries(countriesArray);
        
        // Try to get stored country preference
        const storedCountryCode = localStorage.getItem('selectedCountry');
        if (storedCountryCode && countriesArray.length > 0) {
          const country = countriesArray.find((c: Country) => c.code === storedCountryCode);
          if (country) {
            setSelectedCountry(country);
            const rate = await getExchangeRate(country.currency);
            setExchangeRate(rate);
          } else if (countriesArray.length > 0) {
            // Set default country if the stored one isn't found
            setSelectedCountry(countriesArray[0]);
          }
        } else if (countriesArray.length > 0) {
          // Set default country if none is stored
          setSelectedCountry(countriesArray[0]);
        }
      } catch (err) {
        console.error('Error loading countries:', err);
        setError('Failed to load countries');
        setCountries([]); // Ensure countries is always an array
        toast({
          title: "Error",
          description: "Failed to load country data. Please refresh the page.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadCountries();
  }, []);

  const selectCountry = async (countryCode: string) => {
    try {
      setLoading(true);
      const country = countries.find(c => c.code === countryCode);
      
      if (!country) {
        throw new Error('Country not found');
      }
      
      // Get latest exchange rate
      const rate = await getExchangeRate(country.currency);
      setExchangeRate(rate);
      
      // Update selected country
      setSelectedCountry(country);
      localStorage.setItem('selectedCountry', country.code);
      
      toast({
        title: "Country Updated",
        description: `Selected country changed to ${country.name}`,
      });
    } catch (err) {
      console.error('Error updating country:', err);
      setError('Failed to update country');
      toast({
        title: "Error",
        description: "Failed to update country selection. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const value = {
    countries,
    selectedCountry,
    exchangeRate,
    loading,
    error,
    selectCountry
  };

  return (
    <CountryContext.Provider value={value}>
      {children}
    </CountryContext.Provider>
  );
};
