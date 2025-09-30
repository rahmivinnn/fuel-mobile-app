# FuelFlow - Flutter Mobile App

A comprehensive fuel delivery mobile application built with Flutter. Order fuel and have it delivered to your location with real-time tracking and convenience store integration.

## 🌍 **Multi-Country Features**

### **Automatic Location Detection**
- **GPS-based country detection** using device location
- **Automatic fallback** to Indonesia if location fails
- **Manual country selection** available in settings

### **Localized Content for 20+ Countries**
- **Indonesia** (ID) - Pertalite, Pertamax, Dexlite, Toyota, Honda, etc.
- **Malaysia** (MY) - RON 95, RON 97, Perodua, Proton, etc.
- **Thailand** (TH) - Gasohol 91, Gasohol 95, Toyota, Honda, etc.
- **Singapore** (SG) - RON 92, RON 95, BMW, Mercedes-Benz, etc.
- **Philippines** (PH) - Unleaded, Premium, Toyota, Honda, etc.
- **Vietnam** (VN) - Xăng A92, Xăng A95, Toyota, Honda, etc.
- **India** (IN) - Petrol, Diesel, Maruti Suzuki, Hyundai, etc.
- **China** (CN) - 汽油92, 汽油95, BYD, Geely, etc.
- **Japan** (JP) - レギュラー, ハイオク, Toyota, Honda, etc.
- **South Korea** (KR) - 휘발유, 고급휘발유, Hyundai, KIA, etc.
- **Australia** (AU) - Unleaded 91, Unleaded 95, Toyota, Holden, etc.
- **United States** (US) - Regular, Premium, Ford, Chevrolet, etc.
- **United Kingdom** (GB) - Unleaded, Super Unleaded, Ford, Vauxhall, etc.
- **Germany** (DE) - Super, Super Plus, Volkswagen, BMW, etc.
- **France** (FR) - Essence, Super, Renault, Peugeot, etc.
- **Brazil** (BR) - Gasolina Comum, Etanol, Volkswagen, Fiat, etc.
- **Mexico** (MX) - Magna, Premium, Nissan, General Motors, etc.
- **Canada** (CA) - Regular, Mid-Grade, Ford, Chevrolet, etc.
- **UAE** (AE) - Special 95, Super 98, Toyota, Nissan, etc.
- **Saudi Arabia** (SA) - 91 Octane, 95 Octane, Toyota, Nissan, etc.
- **South Africa** (ZA) - 93 Unleaded, 95 Unleaded, Toyota, Volkswagen, etc.
- **Nigeria** (NG) - Premium Motor Spirit, Toyota, Honda, etc.
- **Italy** (IT) - Benzina, Diesel, Fiat, Alfa Romeo, etc.
- **Spain** (ES) - Gasolina 95, Gasolina 98, SEAT, Volkswagen, etc.
- **Argentina** (AR) - Nafta Super, Nafta Premium, Toyota, Volkswagen, etc.
- **Chile** (CL) - Gasolina 93, Gasolina 97, Toyota, Hyundai, etc.
- **Bangladesh** (BD) - Octane 80, Octane 92, Toyota, Honda, etc.
- **Pakistan** (PK) - Petrol 87, Petrol 92, Toyota, Honda, etc.

### **Dynamic Content Adaptation**

#### **Fuel Types**
- Automatically shows local fuel types (e.g., Pertalite in Indonesia, RON 95 in Malaysia)
- Localized fuel names in native languages
- Country-specific fuel grades and specifications

#### **Vehicle Brands & Models**
- Popular local vehicle brands (e.g., Perodua in Malaysia, Maruti Suzuki in India)
- Country-specific vehicle models and variants
- Local market preferences and availability

#### **Snacks & Groceries**
- Local snacks and food items (e.g., Keripik Singkong in Indonesia, Keropok in Malaysia)
- Native language names for food items
- Regional preferences and popular items

#### **Fuel Stations**
- Local fuel station chains (e.g., Pertamina in Indonesia, Petronas in Malaysia)
- Regional fuel station brands and networks
- Country-specific station names and branding

#### **Currency & Pricing**
- Automatic currency conversion and formatting
- Local currency symbols and formatting
- Realistic pricing based on local market rates

#### **Language Support**
- Basic localization for common terms
- Native language support for key interface elements
- Country-specific text and labels

## 🚀 **How It Works**

### **1. Automatic Detection**
```javascript
// App automatically detects user location
const location = await LocationService.getCurrentLocation();
// Returns: { countryCode: 'ID', countryName: 'Indonesia', ... }
```

### **2. Dynamic Content Loading**
```javascript
// All content adapts to detected country
const fuelTypes = getFuelTypes(); // ['Pertalite', 'Pertamax', 'Dexlite']
const vehicleBrands = getVehicleBrands(); // ['Toyota', 'Honda', 'Suzuki', ...]
const snacks = getSnacks(); // ['Keripik Singkong', 'Keripik Kentang', ...]
```

### **3. Currency Formatting**
```javascript
// Prices automatically formatted for local currency
const price = formatCurrency(100); // "Rp150,000" in Indonesia, "$100.00" in US
```

## 📱 **Screens with Localized Content**

### **Registration Screen**
- Vehicle brands and models specific to country
- Fuel types available in local market
- Localized form labels and placeholders

### **Home Screen**
- Local fuel station names and brands
- Currency-formatted prices
- Localized search placeholders

### **Station Detail Screen**
- Local fuel types and pricing
- Country-specific snacks and groceries
- Local fuel station information

### **Checkout Screens**
- Local vehicle brands and models
- Country-specific fuel types
- Localized form labels and options

### **Payment Screens**
- Local currency formatting
- Country-specific payment methods
- Localized payment terms

## 🛠 **Technical Implementation**

### **Country Context System**
```javascript
// Global country context provides localized data
const { currentCountry, getFuelTypes, getVehicleBrands, formatCurrency } = useCountry();
```

### **Location Service**
```javascript
// Automatic location detection with fallback
const LocationService = {
  getCurrentLocation(),
  getCountryFromCoordinates(lat, lng)
};
```

### **Price Converter**
```javascript
// Currency conversion and formatting
const PriceConverter = {
  convertPrice(amount, fromCurrency, toCurrency),
  formatPriceForCountry(amount, countryCode),
  getLocalizedFuelPrice(fuelType, countryCode)
};
```

## 🌐 **Supported Countries**

The app currently supports **20+ countries** with plans to expand to **100+ countries**:

- **Asia-Pacific**: Indonesia, Malaysia, Thailand, Singapore, Philippines, Vietnam, India, China, Japan, South Korea, Australia, Bangladesh, Pakistan
- **Americas**: United States, Canada, Brazil, Mexico, Argentina, Chile
- **Europe**: United Kingdom, Germany, France, Italy, Spain
- **Middle East**: UAE, Saudi Arabia
- **Africa**: South Africa, Nigeria

## 🎯 **Key Benefits**

1. **Automatic Localization**: No manual setup required
2. **Realistic Content**: All data reflects local market conditions
3. **Currency Support**: Automatic currency conversion and formatting
4. **Language Adaptation**: Basic localization for key terms
5. **Scalable Architecture**: Easy to add new countries
6. **Fallback System**: Graceful handling of location failures

## 📦 **Installation**

```bash
npm install
npm start
```

## 🔧 **Adding New Countries**

To add support for a new country:

1. Add country data to `src/data/countryData.js`
2. Include fuel types, vehicle brands, snacks, and fuel stations
3. Add currency and language information
4. Test with the new country code

## 🚀 **Future Enhancements**

- **Live Exchange Rates**: Real-time currency conversion
- **Advanced Localization**: Full language support with i18n
- **Regional Preferences**: More granular location-based customization
- **Dynamic Pricing**: Real-time fuel price updates
- **Local Payment Methods**: Country-specific payment options

The app provides a **seamless, localized experience** for users in any supported country, automatically adapting all content to match local market conditions and preferences.