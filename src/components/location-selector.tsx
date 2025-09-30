
import React, { useState, useEffect } from "react";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { MapPin } from "lucide-react";
import { COUNTRIES, CITY_COORDINATES } from "@/utils/location-data";
import { 
  fetchCityCoordinates, 
  fetchCurrencyInfo, 
  fetchExchangeRate
} from "@/utils/api";
import { useToast } from "@/hooks/use-toast";

interface LocationSelectorProps {
  onLocationChange: (country: string, city: string, coords: [number, number], currencyInfo?: {code: string, symbol: string, rate: number}) => void;
}

export function LocationSelector({ onLocationChange }: LocationSelectorProps) {
  const [country, setCountry] = useState<string>("Indonesia");
  const [city, setCity] = useState<string>("Jakarta");
  const [availableCities, setAvailableCities] = useState<string[]>(COUNTRIES[0].cities);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currencyInfo, setCurrencyInfo] = useState<{code: string, symbol: string, rate: number}>({
    code: "IDR",
    symbol: "Rp",
    rate: 15000
  });
  // Track if this is the initial load to prevent flickering
  const [initialized, setInitialized] = useState<boolean>(false);
  
  const { toast } = useToast();
  
  // When country changes, update available cities and select first city
  useEffect(() => {
    const selectedCountry = COUNTRIES.find(c => c.name === country);
    if (selectedCountry) {
      setAvailableCities(selectedCountry.cities);
      setCity(selectedCountry.cities[0]);
    }
  }, [country]);

  // When city or country changes, fetch coordinates and currency info
  useEffect(() => {
    let isMounted = true;
    
    // Skip the API call on the initial mount to prevent flickering
    if (!initialized) {
      setInitialized(true);
      // Use the default values on initial load
      const coords = CITY_COORDINATES["Jakarta"] || [0, 0];
      onLocationChange(country, city, coords, currencyInfo);
      return;
    }
    
    // Avoid short loading states that cause flickering
    let loadingTimer: NodeJS.Timeout;
    
    const updateLocationData = async () => {
      if (!country || !city) return;
      
      // Only show loading if it takes more than 300ms
      loadingTimer = setTimeout(() => {
        if (isMounted) setIsLoading(true);
      }, 300);
      
      try {
        // Get coordinates from static data or API
        const coords = CITY_COORDINATES[city] || 
                      (await fetchCityCoordinates(city, country).catch(() => [0, 0]));
        
        // Get currency info from API or fallback to default
        let currInfo;
        try {
          currInfo = await fetchCurrencyInfo(country);
        } catch (error) {
          console.log("Using default currency info for", country);
          // Default currency info based on country
          const countryData = COUNTRIES.find(c => c.name === country);
          currInfo = {
            code: countryData?.currency || "USD",
            symbol: countryData?.currencySymbol || "$"
          };
        }
        
        // Get exchange rate or use default
        let rate = 1;
        try {
          if (currInfo.code !== "USD") {
            rate = await fetchExchangeRate(currInfo.code);
          }
        } catch (error) {
          console.log("Using default exchange rate for", currInfo.code);
          // Use reasonable default rates for common currencies
          const defaultRates: Record<string, number> = {
            "IDR": 15000,
            "EUR": 0.92,
            "JPY": 110,
            "GBP": 0.78,
            "AUD": 1.45,
            "SGD": 1.35,
            "MYR": 4.65
          };
          rate = defaultRates[currInfo.code] || 1;
        }
        
        if (isMounted) {
          const finalCurrencyInfo = {
            code: currInfo.code,
            symbol: currInfo.symbol,
            rate: rate
          };
          
          setCurrencyInfo(finalCurrencyInfo);
          
          // Notify parent component with all the data
          onLocationChange(country, city, coords, finalCurrencyInfo);
        }
      } catch (error) {
        console.error("Error updating location data:", error);
        // Silent error handling - don't show toast
      } finally {
        if (isMounted) {
          clearTimeout(loadingTimer);
          setIsLoading(false);
        }
      }
    };
    
    // Use a longer debounce to prevent frequent API calls
    const debounceTimeout = setTimeout(updateLocationData, 500);
    
    return () => {
      isMounted = false;
      clearTimeout(loadingTimer);
      clearTimeout(debounceTimeout);
    };
  }, [city, country, onLocationChange]);

  return (
    <div className="flex items-center space-x-2 bg-background/80 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-lg border border-border/50 transition-all duration-300">
      <MapPin className="h-4 w-4 text-primary" />
      
      <div className="flex space-x-2 text-sm">
        <Select 
          value={country} 
          onValueChange={(value) => {
            if (value !== country) {
              setCountry(value);
            }
          }}
          disabled={isLoading}
        >
          <SelectTrigger className="h-8 min-w-[120px] border-none bg-transparent focus:ring-0 px-0">
            <SelectValue placeholder="Select country" />
          </SelectTrigger>
          <SelectContent className="max-h-[300px] overflow-y-auto">
            {COUNTRIES.map(c => (
              <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <span className="text-muted-foreground self-center">/</span>
        
        <Select 
          value={city} 
          onValueChange={(value) => {
            if (value !== city) {
              setCity(value);
            }
          }}
          disabled={isLoading}
        >
          <SelectTrigger className="h-8 min-w-[120px] border-none bg-transparent focus:ring-0 px-0">
            <SelectValue placeholder="Select city" />
          </SelectTrigger>
          <SelectContent className="max-h-[300px] overflow-y-auto">
            {availableCities.map(c => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
