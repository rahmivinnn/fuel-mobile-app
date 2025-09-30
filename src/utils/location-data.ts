// Basic country information including currency symbols
export interface CountryInfo {
  name: string;
  code: string;
  currency: string;
  currencySymbol: string;
  cities: string[];
  defaultCoords: [number, number]; // [lng, lat]
}

// Sample of countries and cities
// In production, this would be expanded to include all countries
export const COUNTRIES: CountryInfo[] = [
  {
    name: "Indonesia",
    code: "ID",
    currency: "IDR",
    currencySymbol: "Rp",
    cities: ["Jakarta", "Surabaya", "Bandung", "Medan", "Makassar", "Yogyakarta", "Semarang", "Palembang", "Denpasar", "Balikpapan"],
    defaultCoords: [106.8456, -6.2088] // Jakarta
  },
  {
    name: "United States",
    code: "US",
    currency: "USD",
    currencySymbol: "$",
    cities: ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose"],
    defaultCoords: [-98.5795, 39.8283] // Center of US
  },
  {
    name: "United Kingdom",
    code: "GB",
    currency: "GBP",
    currencySymbol: "£",
    cities: ["London", "Manchester", "Birmingham", "Glasgow", "Liverpool", "Bristol", "Edinburgh", "Newcastle", "Leeds", "Sheffield"],
    defaultCoords: [-0.1278, 51.5074] // London
  },
  {
    name: "Japan",
    code: "JP",
    currency: "JPY",
    currencySymbol: "¥",
    cities: ["Tokyo", "Osaka", "Kyoto", "Yokohama", "Nagoya", "Sapporo", "Fukuoka", "Kobe", "Kawasaki", "Hiroshima"],
    defaultCoords: [139.6503, 35.6762] // Tokyo
  },
  {
    name: "Australia",
    code: "AU",
    currency: "AUD",
    currencySymbol: "$",
    cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast", "Canberra", "Newcastle", "Wollongong", "Hobart"],
    defaultCoords: [133.7751, -25.2744] // Center of Australia
  },
  {
    name: "Brazil",
    code: "BR",
    currency: "BRL",
    currencySymbol: "R$",
    cities: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador", "Fortaleza", "Belo Horizonte", "Manaus", "Curitiba", "Recife", "Porto Alegre"],
    defaultCoords: [-47.9292, -15.7801] // Brasilia
  },
  {
    name: "China",
    code: "CN",
    currency: "CNY",
    currencySymbol: "¥",
    cities: ["Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Chengdu", "Wuhan", "Tianjin", "Xi'an", "Hangzhou", "Nanjing"],
    defaultCoords: [104.1954, 35.8617] // Center of China
  },
  {
    name: "India",
    code: "IN",
    currency: "INR",
    currencySymbol: "₹",
    cities: ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Ahmedabad", "Pune", "Jaipur", "Lucknow"],
    defaultCoords: [78.9629, 20.5937] // Center of India
  },
  {
    name: "South Africa",
    code: "ZA",
    currency: "ZAR",
    currencySymbol: "R",
    cities: ["Johannesburg", "Cape Town", "Durban", "Pretoria", "Port Elizabeth", "Bloemfontein", "Nelspruit", "Kimberley", "Polokwane", "East London"],
    defaultCoords: [22.9375, -30.5595] // Center of South Africa
  },
  {
    name: "Canada",
    code: "CA",
    currency: "CAD",
    currencySymbol: "$",
    cities: ["Toronto", "Montreal", "Vancouver", "Calgary", "Edmonton", "Ottawa", "Winnipeg", "Quebec City", "Hamilton", "Halifax"],
    defaultCoords: [-106.3468, 56.1304] // Center of Canada
  },
  {
    name: "Mexico",
    code: "MX",
    currency: "MXN",
    currencySymbol: "$",
    cities: ["Mexico City", "Guadalajara", "Monterrey", "Puebla", "Tijuana", "León", "Juárez", "Cancún", "Mérida", "Acapulco"],
    defaultCoords: [-102.5528, 23.6345] // Center of Mexico
  },
  {
    name: "Germany",
    code: "DE",
    currency: "EUR",
    currencySymbol: "€",
    cities: ["Berlin", "Munich", "Hamburg", "Cologne", "Frankfurt", "Stuttgart", "Düsseldorf", "Leipzig", "Dortmund", "Essen"],
    defaultCoords: [10.4515, 51.1657] // Center of Germany
  },
  {
    name: "France",
    code: "FR",
    currency: "EUR",
    currencySymbol: "€",
    cities: ["Paris", "Marseille", "Lyon", "Toulouse", "Nice", "Nantes", "Strasbourg", "Montpellier", "Bordeaux", "Lille"],
    defaultCoords: [2.2137, 46.2276] // Center of France
  },
  {
    name: "Italy",
    code: "IT",
    currency: "EUR",
    currencySymbol: "€",
    cities: ["Rome", "Milan", "Naples", "Turin", "Palermo", "Genoa", "Bologna", "Florence", "Bari", "Venice"],
    defaultCoords: [12.5674, 41.8719] // Center of Italy
  },
  {
    name: "Spain",
    code: "ES",
    currency: "EUR",
    currencySymbol: "€",
    cities: ["Madrid", "Barcelona", "Valencia", "Seville", "Zaragoza", "Málaga", "Murcia", "Palma", "Bilbao", "Alicante"],
    defaultCoords: [-3.7492, 40.4637] // Madrid
  },
  {
    name: "Russia",
    code: "RU",
    currency: "RUB",
    currencySymbol: "₽",
    cities: ["Moscow", "Saint Petersburg", "Novosibirsk", "Yekaterinburg", "Kazan", "Nizhny Novgorod", "Samara", "Omsk", "Rostov-on-Don", "Chelyabinsk"],
    defaultCoords: [37.6173, 55.7558] // Moscow
  },
  {
    name: "South Korea",
    code: "KR",
    currency: "KRW",
    currencySymbol: "₩",
    cities: ["Seoul", "Busan", "Incheon", "Daegu", "Daejeon", "Gwangju", "Suwon", "Ulsan", "Changwon", "Seongnam"],
    defaultCoords: [127.7669, 35.9078] // Center of South Korea
  },
  {
    name: "Netherlands",
    code: "NL",
    currency: "EUR",
    currencySymbol: "€",
    cities: ["Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Eindhoven", "Tilburg", "Groningen", "Almere", "Breda", "Nijmegen"],
    defaultCoords: [4.8952, 52.3702] // Amsterdam
  },
  {
    name: "Saudi Arabia",
    code: "SA", 
    currency: "SAR",
    currencySymbol: "﷼",
    cities: ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam", "Taif", "Tabuk", "Buraidah", "Khamis Mushait", "Abha"],
    defaultCoords: [45.0792, 23.8859] // Center of Saudi Arabia
  },
  {
    name: "United Arab Emirates",
    code: "AE",
    currency: "AED",
    currencySymbol: "د.إ",
    cities: ["Dubai", "Abu Dhabi", "Sharjah", "Al Ain", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain", "Dibba Al-Fujairah", "Khor Fakkan"],
    defaultCoords: [54.3773, 24.4539] // Abu Dhabi
  },
  // Adding 10 more countries to make the list more diverse
  {
    name: "Egypt",
    code: "EG",
    currency: "EGP",
    currencySymbol: "£",
    cities: ["Cairo", "Alexandria", "Giza", "Shubra El Kheima", "Port Said", "Suez", "Luxor", "Mansoura", "Tanta", "Aswan"],
    defaultCoords: [30.8025, 26.8206] // Center of Egypt
  },
  {
    name: "Nigeria",
    code: "NG",
    currency: "NGN",
    currencySymbol: "₦",
    cities: ["Lagos", "Kano", "Ibadan", "Kaduna", "Port Harcourt", "Benin City", "Maiduguri", "Zaria", "Aba", "Jos"],
    defaultCoords: [8.6753, 9.0820] // Center of Nigeria
  },
  {
    name: "Argentina",
    code: "AR",
    currency: "ARS",
    currencySymbol: "$",
    cities: ["Buenos Aires", "Córdoba", "Rosario", "Mendoza", "Tucumán", "La Plata", "Mar del Plata", "Salta", "Santa Fe", "San Juan"],
    defaultCoords: [-63.6167, -38.4161] // Center of Argentina
  },
  {
    name: "Thailand",
    code: "TH",
    currency: "THB",
    currencySymbol: "฿",
    cities: ["Bangkok", "Nonthaburi", "Nakhon Ratchasima", "Chiang Mai", "Hat Yai", "Udon Thani", "Pak Kret", "Pattaya", "Songkhla", "Phuket"],
    defaultCoords: [100.5018, 13.7563] // Bangkok
  },
  {
    name: "Turkey",
    code: "TR",
    currency: "TRY",
    currencySymbol: "₺",
    cities: ["Istanbul", "Ankara", "Izmir", "Bursa", "Antalya", "Adana", "Konya", "Gaziantep", "Şanlıurfa", "Mersin"],
    defaultCoords: [35.2433, 38.9637] // Center of Turkey
  }
  // In a real implementation, this would include all 159 countries
  // ...more countries would be added here
];

// Map of city to coordinates for location selection
export const CITY_COORDINATES: Record<string, [number, number]> = {
  // Indonesia
  "Jakarta": [106.8456, -6.2088],
  "Surabaya": [112.7508, -7.2575],
  "Bandung": [107.6191, -6.9175],
  "Medan": [98.6722, 3.5952],
  "Makassar": [119.4320, -5.1477],
  "Yogyakarta": [110.3695, -7.7971],
  "Semarang": [110.4203, -7.0051],
  "Palembang": [104.7754, -2.9761],
  "Denpasar": [115.2126, -8.6705],
  "Balikpapan": [116.8304, -1.2379],
  
  // United States
  "New York": [-74.0060, 40.7128],
  "Los Angeles": [-118.2437, 34.0522],
  "Chicago": [-87.6298, 41.8781],
  "Houston": [-95.3698, 29.7604],
  "Phoenix": [-112.0740, 33.4484],
  "Philadelphia": [-75.1652, 39.9526],
  "San Antonio": [-98.4936, 29.4241],
  "San Diego": [-117.1611, 32.7157],
  "Dallas": [-96.7970, 32.7767],
  "San Jose": [-121.8863, 37.3382],
  
  // United Kingdom
  "London": [-0.1278, 51.5074],
  "Manchester": [-2.2426, 53.4808],
  "Birmingham": [-1.8904, 52.4862],
  "Glasgow": [-4.2518, 55.8642],
  "Liverpool": [-2.9916, 53.4084],
  "Bristol": [-2.5879, 51.4545],
  "Edinburgh": [-3.1883, 55.9533],
  "Newcastle": [-1.6178, 54.9783],
  "Leeds": [-1.5491, 53.8008],
  "Sheffield": [-1.4700, 53.3811],

  // Japan
  "Tokyo": [139.6503, 35.6762],
  "Osaka": [135.5023, 34.6937],
  "Kyoto": [135.7681, 35.0116],
  "Yokohama": [139.6380, 35.4437],
  "Nagoya": [136.9066, 35.1815],
  "Sapporo": [141.3545, 43.0618],
  "Fukuoka": [130.4017, 33.5902],
  "Kobe": [135.1955, 34.6913],
  "Kawasaki": [139.7026, 35.5308],
  "Hiroshima": [132.4553, 34.3853],
  
  // Australia
  "Sydney": [151.2093, -33.8688],
  "Melbourne": [144.9631, -37.8136],
  "Brisbane": [153.0251, -27.4698],
  "Perth": [115.8575, -31.9505],
  "Adelaide": [138.6007, -34.9285],
  "Gold Coast": [153.4000, -28.0167],
  "Canberra": [149.1300, -35.2809],
  "Newcastle, Australia": [151.7795, -32.9283],
  "Wollongong": [150.8932, -34.4278],
  "Hobart": [147.3272, -42.8821],
  
  // Brazil
  "São Paulo": [-46.6333, -23.5505],
  "Rio de Janeiro": [-43.1729, -22.9068],
  "Brasília": [-47.9292, -15.7801],
  "Salvador": [-38.5011, -12.9714],
  "Fortaleza": [-38.5434, -3.7319],
  "Belo Horizonte": [-43.9378, -19.9208],
  "Manaus": [-60.0217, -3.1190],
  "Curitiba": [-49.2715, -25.4290],
  "Recife": [-34.8809, -8.0539],
  "Porto Alegre": [-51.2177, -30.0346],
  
  // China
  "Beijing": [116.4074, 39.9042],
  "Shanghai": [121.4737, 31.2304],
  "Guangzhou": [113.2644, 23.1291],
  "Shenzhen": [114.0579, 22.5431],
  "Chengdu": [104.0665, 30.5723],
  "Wuhan": [114.2694, 30.5726],
  "Tianjin": [117.1907, 39.1422],
  "Xi'an": [108.9402, 34.3416],
  "Hangzhou": [120.1551, 30.2741],
  "Nanjing": [118.7969, 32.0603],
  
  // India
  "Mumbai": [72.8777, 19.0760],
  "Delhi": [77.1025, 28.7041],
  "Bangalore": [77.5946, 12.9716],
  "Hyderabad": [78.4867, 17.3850],
  "Chennai": [80.2707, 13.0827],
  "Kolkata": [88.3639, 22.5726],
  "Ahmedabad": [72.5714, 23.0225],
  "Pune": [73.8567, 18.5204],
  "Jaipur": [75.7873, 26.9124],
  "Lucknow": [80.9462, 26.8467],

  // Adding cities from other countries
  "Toronto": [-79.3832, 43.6532],
  "Montreal": [-73.5673, 45.5017],
  "Mexico City": [-99.1332, 19.4326],
  "Berlin": [13.4050, 52.5200],
  "Paris": [2.3522, 48.8566],
  "Rome": [12.4964, 41.9028],
  "Madrid": [-3.7038, 40.4168],
  "Moscow": [37.6173, 55.7558],
  "Seoul": [126.9780, 37.5665],
  "Amsterdam": [4.9041, 52.3676],
  "Riyadh": [46.6753, 24.7136],
  "Dubai": [55.2708, 25.2048],
  "Cairo": [31.2357, 30.0444],
  "Lagos": [3.3792, 6.5244],
  "Buenos Aires": [-58.3816, -34.6037],
  "Bangkok": [100.5018, 13.7563],
  "Istanbul": [28.9784, 41.0082],
  
  // More cities from additional countries
  "Alexandria": [29.9187, 31.2001],
  "Giza": [31.2089, 30.0131],
  "Kano": [8.5167, 12.0000],
  "Ibadan": [3.9170, 7.3775],
  "Córdoba": [-64.1811, -31.4201],
  "Rosario": [-60.6394, -32.9442],
  "Chiang Mai": [98.9817, 18.7883],
  "Phuket": [98.3923, 7.9519],
  "Ankara": [32.8597, 39.9334],
  "Izmir": [27.1428, 38.4237]
  
  // More cities would be added for all countries
};

// Function to get country info by name
export function getCountryByName(name: string): CountryInfo | undefined {
  return COUNTRIES.find(country => country.name === name);
}

// Get fuel price range for a country (mock data)
export function getFuelPriceRange(countryCode: string): [number, number] {
  const priceRanges: Record<string, [number, number]> = {
    'ID': [10000, 15000],  // Indonesia (IDR)
    'US': [3.5, 5.2],      // USA (USD)
    'GB': [1.4, 1.9],      // UK (GBP)
    'JP': [150, 180],      // Japan (JPY)
    'AU': [1.6, 2.2],      // Australia (AUD)
    'BR': [5.2, 7.1],      // Brazil (BRL)
    'CN': [7.5, 9.2],      // China (CNY)
    'IN': [100, 125],      // India (INR)
    'ZA': [21, 25],        // South Africa (ZAR)
    'CA': [1.5, 1.9],      // Canada (CAD)
    'MX': [22, 25],        // Mexico (MXN)
    'DE': [1.8, 2.2],      // Germany (EUR)
    'FR': [1.85, 2.15],    // France (EUR)
    'IT': [1.75, 2.1],     // Italy (EUR)
    'ES': [1.65, 2.0],     // Spain (EUR)
    'RU': [50, 60],        // Russia (RUB)
    'KR': [1500, 1800],    // South Korea (KRW)
    'NL': [1.9, 2.3],      // Netherlands (EUR)
    'SA': [2.0, 2.5],      // Saudi Arabia (SAR)
    'AE': [2.5, 3.1],      // UAE (AED)
    'EG': [8, 12],         // Egypt (EGP)
    'NG': [180, 220],      // Nigeria (NGN)
    'AR': [130, 180],      // Argentina (ARS)
    'TH': [35, 45],        // Thailand (THB)
    'TR': [30, 35],        // Turkey (TRY)
    // More countries would be added
  };
  
  return priceRanges[countryCode] || [1, 5]; // Default price range
}
