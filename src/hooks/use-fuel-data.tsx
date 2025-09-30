
import { useState, useEffect } from 'react';
import { fetchFuelPrices } from "@/utils/api";

export interface FuelType {
  id: string;
  name: string;
  price: number;
  available: boolean;
}

interface CountryFuelConfig {
  [key: string]: {
    countryCode: string;
    defaultFuels: FuelType[];
  };
}

// Define agents for different countries
export interface Agent {
  id: string;
  name: string;
  rating: number;
  distance: string;
  image: string;
  available: boolean;
  eta?: string;
}

const getDefaultAgents = (countryCode: string): Agent[] => {
  const agentsByCountry: Record<string, Agent[]> = {
    "ID": [
      { id: "a1", name: "Budi Santoso", rating: 4.8, distance: "0.8 km", image: "https://i.pravatar.cc/150?img=1", available: true, eta: "10" },
      { id: "a2", name: "Dewi Lestari", rating: 4.9, distance: "1.2 km", image: "https://i.pravatar.cc/150?img=5", available: true, eta: "15" },
      { id: "a3", name: "Agus Priyanto", rating: 4.7, distance: "1.5 km", image: "https://i.pravatar.cc/150?img=3", available: false },
      { id: "a4", name: "Siti Rahayu", rating: 4.8, distance: "1.8 km", image: "https://i.pravatar.cc/150?img=10", available: true, eta: "20" }
    ],
    "US": [
      { id: "a1", name: "John Smith", rating: 4.7, distance: "0.5 miles", image: "https://i.pravatar.cc/150?img=12", available: true, eta: "8" },
      { id: "a2", name: "Sarah Johnson", rating: 4.9, distance: "0.8 miles", image: "https://i.pravatar.cc/150?img=25", available: true, eta: "12" },
      { id: "a3", name: "Mike Wilson", rating: 4.6, distance: "1.2 miles", image: "https://i.pravatar.cc/150?img=13", available: true, eta: "15" },
      { id: "a4", name: "Emily Davis", rating: 4.8, distance: "1.5 miles", image: "https://i.pravatar.cc/150?img=20", available: false }
    ],
    "GB": [
      { id: "a1", name: "James Williams", rating: 4.8, distance: "0.6 miles", image: "https://i.pravatar.cc/150?img=33", available: true, eta: "10" },
      { id: "a2", name: "Emma Thompson", rating: 4.7, distance: "0.9 miles", image: "https://i.pravatar.cc/150?img=35", available: true, eta: "14" },
      { id: "a3", name: "Oliver Brown", rating: 4.9, distance: "1.1 miles", image: "https://i.pravatar.cc/150?img=53", available: false },
      { id: "a4", name: "Sophie Taylor", rating: 4.8, distance: "1.3 miles", image: "https://i.pravatar.cc/150?img=45", available: true, eta: "18" }
    ],
    "FR": [
      { id: "a1", name: "Lucas Dubois", rating: 4.7, distance: "0.7 km", image: "https://i.pravatar.cc/150?img=61", available: true, eta: "9" },
      { id: "a2", name: "Camille Laurent", rating: 4.8, distance: "1.1 km", image: "https://i.pravatar.cc/150?img=55", available: true, eta: "13" },
      { id: "a3", name: "Hugo Martin", rating: 4.9, distance: "1.3 km", image: "https://i.pravatar.cc/150?img=63", available: true, eta: "17" },
      { id: "a4", name: "Emma Bernard", rating: 4.7, distance: "1.6 km", image: "https://i.pravatar.cc/150?img=57", available: false }
    ],
    "AU": [
      { id: "a1", name: "Jack Wilson", rating: 4.8, distance: "0.9 km", image: "https://i.pravatar.cc/150?img=67", available: true, eta: "11" },
      { id: "a2", name: "Olivia Harris", rating: 4.9, distance: "1.2 km", image: "https://i.pravatar.cc/150?img=75", available: false },
      { id: "a3", name: "William Taylor", rating: 4.7, distance: "1.5 km", image: "https://i.pravatar.cc/150?img=59", available: true, eta: "17" },
      { id: "a4", name: "Charlotte Brown", rating: 4.8, distance: "1.8 km", image: "https://i.pravatar.cc/150?img=79", available: true, eta: "21" }
    ],
    "SG": [
      { id: "a1", name: "Wei Liang", rating: 4.9, distance: "0.6 km", image: "https://i.pravatar.cc/150?img=81", available: true, eta: "9" },
      { id: "a2", name: "Mei Ling", rating: 4.8, distance: "0.9 km", image: "https://i.pravatar.cc/150?img=89", available: true, eta: "13" },
      { id: "a3", name: "Jason Tan", rating: 4.7, distance: "1.2 km", image: "https://i.pravatar.cc/150?img=83", available: true, eta: "16" },
      { id: "a4", name: "Sophia Chen", rating: 4.9, distance: "1.5 km", image: "https://i.pravatar.cc/150?img=86", available: false }
    ],
    "JP": [
      { id: "a1", name: "Takashi Yamamoto", rating: 4.8, distance: "0.7 km", image: "https://i.pravatar.cc/150?img=71", available: true, eta: "10" },
      { id: "a2", name: "Yuki Tanaka", rating: 4.9, distance: "1.0 km", image: "https://i.pravatar.cc/150?img=91", available: true, eta: "14" },
      { id: "a3", name: "Hiroshi Suzuki", rating: 4.7, distance: "1.3 km", image: "https://i.pravatar.cc/150?img=73", available: false },
      { id: "a4", name: "Akiko Sato", rating: 4.8, distance: "1.6 km", image: "https://i.pravatar.cc/150?img=93", available: true, eta: "18" }
    ],
    "AE": [
      { id: "a1", name: "Ahmed Al-Farsi", rating: 4.9, distance: "0.8 km", image: "https://i.pravatar.cc/150?img=41", available: true, eta: "11" },
      { id: "a2", name: "Fatima Hassan", rating: 4.8, distance: "1.1 km", image: "https://i.pravatar.cc/150?img=38", available: false },
      { id: "a3", name: "Mohammed Al-Mansoori", rating: 4.7, distance: "1.4 km", image: "https://i.pravatar.cc/150?img=43", available: true, eta: "17" },
      { id: "a4", name: "Layla Al-Hashimi", rating: 4.9, distance: "1.7 km", image: "https://i.pravatar.cc/150?img=37", available: true, eta: "20" }
    ]
  };
  
  // Default agents
  const defaultAgents = [
    { id: "a1", name: "Alex Johnson", rating: 4.8, distance: "0.8 km", image: "https://i.pravatar.cc/150?img=11", available: true, eta: "10" },
    { id: "a2", name: "Sam Wilson", rating: 4.7, distance: "1.2 km", image: "https://i.pravatar.cc/150?img=15", available: true, eta: "15" },
    { id: "a3", name: "Jamie Smith", rating: 4.9, distance: "1.5 km", image: "https://i.pravatar.cc/150?img=18", available: false },
    { id: "a4", name: "Casey Brown", rating: 4.8, distance: "1.8 km", image: "https://i.pravatar.cc/150?img=21", available: true, eta: "20" }
  ];
  
  return agentsByCountry[countryCode] || defaultAgents;
};

// Define fuel configurations for different countries
const countryFuelConfig: CountryFuelConfig = {
  "IDR": {
    countryCode: "ID",
    defaultFuels: [
      { id: "pertalite", name: "Pertalite", price: 10000, available: true },
      { id: "pertamax", name: "Pertamax", price: 13000, available: true },
      { id: "solar", name: "Solar", price: 11000, available: true }
    ]
  },
  "USD": {
    countryCode: "US",
    defaultFuels: [
      { id: "regular", name: "Regular", price: 3.5, available: true },
      { id: "plus", name: "Plus", price: 3.8, available: true },
      { id: "premium", name: "Premium", price: 4.2, available: true },
      { id: "diesel", name: "Diesel", price: 3.7, available: true }
    ]
  },
  "GBP": {
    countryCode: "GB",
    defaultFuels: [
      { id: "unleaded", name: "Unleaded", price: 1.45, available: true },
      { id: "super_unleaded", name: "Super Unleaded", price: 1.55, available: true },
      { id: "diesel", name: "Diesel", price: 1.5, available: true },
      { id: "premium_diesel", name: "Premium Diesel", price: 1.6, available: true }
    ]
  },
  "EUR": {
    countryCode: "FR",
    defaultFuels: [
      { id: "sp95", name: "SP95", price: 1.85, available: true },
      { id: "sp98", name: "SP98", price: 1.95, available: true },
      { id: "e10", name: "E10", price: 1.8, available: true },
      { id: "diesel", name: "Diesel", price: 1.75, available: true },
      { id: "e85", name: "E85", price: 1.2, available: true }
    ]
  },
  "AUD": {
    countryCode: "AU",
    defaultFuels: [
      { id: "unleaded91", name: "Unleaded 91", price: 1.65, available: true },
      { id: "unleaded95", name: "Unleaded 95", price: 1.8, available: true },
      { id: "unleaded98", name: "Unleaded 98", price: 1.95, available: true },
      { id: "diesel", name: "Diesel", price: 1.7, available: true }
    ]
  },
  "SGD": {
    countryCode: "SG",
    defaultFuels: [
      { id: "92_octane", name: "92 Octane", price: 2.45, available: true },
      { id: "95_octane", name: "95 Octane", price: 2.5, available: true },
      { id: "98_octane", name: "98 Octane", price: 2.95, available: true },
      { id: "diesel", name: "Diesel", price: 2.3, available: true }
    ]
  },
  "JPY": {
    countryCode: "JP",
    defaultFuels: [
      { id: "regular", name: "Regular", price: 150, available: true },
      { id: "high_octane", name: "High Octane", price: 170, available: true },
      { id: "diesel", name: "Diesel", price: 130, available: true }
    ]
  },
  "AED": {
    countryCode: "AE",
    defaultFuels: [
      { id: "special_91", name: "Special 91", price: 3.03, available: true },
      { id: "super_95", name: "Super 95", price: 3.15, available: true },
      { id: "super_98", name: "Super 98", price: 3.40, available: true },
      { id: "diesel", name: "Diesel", price: 3.24, available: true }
    ]
  }
};

// Default fallback
const fallbackFuels = [
  { id: "regular", name: "Regular", price: 2.0, available: true },
  { id: "premium", name: "Premium", price: 2.5, available: true },
  { id: "diesel", name: "Diesel", price: 1.9, available: true }
];

export function useFuelData(currencyCode: string = "IDR") {
  const [fuelTypes, setFuelTypes] = useState<FuelType[]>([]);
  const [selectedFuelType, setSelectedFuelType] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  
  // Get country code from currency code
  const getCountryCode = () => {
    return countryFuelConfig[currencyCode]?.countryCode || "US";
  };

  useEffect(() => {
    const getFuelPrices = async () => {
      setIsLoading(true);
      
      try {
        // Get country configuration or use fallback
        const config = countryFuelConfig[currencyCode] || {
          countryCode: "US",
          defaultFuels: fallbackFuels
        };
        
        const countryCode = config.countryCode;
        
        // Try to fetch prices from API
        const prices = await fetchFuelPrices(countryCode);
        
        // Convert the prices object to an array of fuel types
        const fuelTypesArray = Object.entries(prices).map(([key, value]) => ({
          id: key,
          name: key.charAt(0).toUpperCase() + key.slice(1).replace('_', ' '), // Format name nicely
          price: value as number,
          available: Math.random() > 0.1 // Randomly make some fuels unavailable
        }));
        
        setFuelTypes(fuelTypesArray);
        
        // Find first available fuel type
        const firstAvailableFuel = fuelTypesArray.find(fuel => fuel.available !== false);
        if (firstAvailableFuel) {
          setSelectedFuelType(firstAvailableFuel.id);
        } else if (fuelTypesArray.length > 0) {
          setSelectedFuelType(fuelTypesArray[0].id);
        }
        
        // Load agents for the country
        const countryAgents = getDefaultAgents(countryCode);
        setAgents(countryAgents);
        
        // Set first available agent as selected
        const firstAvailableAgent = countryAgents.find(agent => agent.available);
        if (firstAvailableAgent) {
          setSelectedAgentId(firstAvailableAgent.id);
        }
        
      } catch (error) {
        console.error("Error fetching fuel prices:", error);
        
        // Use default fuel types for the selected currency if API call fails
        const defaultFuels = countryFuelConfig[currencyCode]?.defaultFuels || fallbackFuels;
        
        setFuelTypes(defaultFuels);
        setSelectedFuelType(defaultFuels[0].id);
        
        // Load default agents for the country
        const countryCode = countryFuelConfig[currencyCode]?.countryCode || "US";
        const countryAgents = getDefaultAgents(countryCode);
        setAgents(countryAgents);
        
        // Set first available agent as selected
        const firstAvailableAgent = countryAgents.find(agent => agent.available);
        if (firstAvailableAgent) {
          setSelectedAgentId(firstAvailableAgent.id);
        }
      } finally {
        setIsLoading(false);
      }
    };
    
    getFuelPrices();
  }, [currencyCode]);

  return { 
    fuelTypes, 
    selectedFuelType, 
    setSelectedFuelType, 
    isLoading,
    agents,
    selectedAgentId,
    setSelectedAgentId,
    getCountryCode 
  };
}
