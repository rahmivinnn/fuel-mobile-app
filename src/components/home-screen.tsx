
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '@/contexts/profile-context';
import { useCountry } from '@/contexts/country-context';
import { MapComponent } from '@/components/map-component';
import { Button } from '@/components/ui/button';
import { Star, MapPin, Search, ListCheck } from 'lucide-react';
import { CountrySelector } from '@/components/country-selector';

const DEFAULT_AVATAR = "https://randomuser.me/api/portraits/women/44.jpg";
const STATION_IMAGE = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80";

const CITIES_BY_COUNTRY: Record<string, string[]> = {
  US: ["Memphis", "Los Angeles", "New York"],
  ID: ["Jakarta", "Bandung", "Surabaya"],
  MY: ["Kuala Lumpur", "Penang"],
  SG: ["Singapore"],
};

const CITY_COORDS: Record<string, [number, number]> = {
  Memphis: [-90.051776, 35.153290],
  "Los Angeles": [-118.243683, 34.052235],
  "New York": [-74.0060, 40.7128],
  Jakarta: [106.827153, -6.175110],
  Bandung: [107.6191, -6.9175],
  Surabaya: [112.7508, -7.2575],
  "Kuala Lumpur": [101.6869, 3.1390],
  Penang: [100.3327, 5.4141],
  Singapore: [103.8198, 1.3521],
};

const FUEL_STATIONS_MOCK: Record<string, any[]> = {
  Memphis: [
    {
      id: "station1",
      name: "Pertamina Sunda",
      price: 36.67,
      location: { lat: 35.153290, lng: -90.051776 },
      distance: "2.7 miles",
      rating: 4.6,
      reviews: 24,
      image: STATION_IMAGE,
    },
    {
      id: "station2",
      name: "Shell Memphis",
      price: 38.21,
      location: { lat: 35.150290, lng: -90.053776 },
      distance: "3.2 miles",
      rating: 4.7,
      reviews: 18,
      image: STATION_IMAGE,
    },
    {
      id: "station3",
      name: "Fuel Point No.3",
      price: 35.10,
      location: { lat: 35.156000, lng: -90.046000 },
      distance: "1.8 miles",
      rating: 4.5,
      reviews: 12,
      image: STATION_IMAGE,
    },
  ],
  Jakarta: [
    {
      id: "jak1",
      name: "SPBU Jakarta 1",
      price: 17.57,
      location: { lat: -6.175110, lng: 106.827153 },
      distance: "1.2 km",
      rating: 4.5,
      reviews: 32,
      image: STATION_IMAGE,
    },
    {
      id: "jak2",
      name: "Shell Sudirman",
      price: 18.05,
      location: { lat: -6.1920, lng: 106.8200 },
      distance: "2.5 km",
      rating: 4.3,
      reviews: 10,
      image: STATION_IMAGE,
    },
  ],
  // Tambahkan data untuk kota lain jika diinginkan
};

export function HomeScreen() {
  const navigate = useNavigate();
  const { profile } = useProfile();
  const { selectedCountry, countries } = useCountry();

  // Lokasi default: jika ada country, maka kota pertama dari negara tsb, jika tidak: Memphis
  const initialCountryCode = selectedCountry?.code ?? "US";
  const initialCities = CITIES_BY_COUNTRY[initialCountryCode] || ["Memphis"];
  const [chosenCountryCode, setChosenCountryCode] = useState(initialCountryCode);
  const [city, setCity] = useState(initialCities[0]);
  const [mapCenter, setMapCenter] = useState<[number, number]>(CITY_COORDS[city] ?? [-90.051776, 35.153290]);
  const [fuelStations, setFuelStations] = useState<any[]>(FUEL_STATIONS_MOCK[city] ?? FUEL_STATIONS_MOCK["Memphis"]);

  // Ketika login wajib, redirect jika belum login
  useEffect(() => {
    const token = localStorage.getItem('authToken') || localStorage.getItem('fuel-delivery-token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  // Update city list jika negara berubah
  useEffect(() => {
    const availableCities = CITIES_BY_COUNTRY[chosenCountryCode] || [];
    setCity(availableCities[0] ?? "");
  }, [chosenCountryCode]);

  // Update koordinat map & station list saat kota berubah
  useEffect(() => {
    setMapCenter(CITY_COORDS[city] ?? [-90.051776, 35.153290]);
    setFuelStations(FUEL_STATIONS_MOCK[city] ?? []);
  }, [city]);

  // Callback country selector
  const handleCountryChange = (countryCode: string) => {
    setChosenCountryCode(countryCode);
  };

  const handleStationClick = (stationId: string) => {
    const selectedStation = fuelStations.find(s => s.id === stationId);
    if (selectedStation) {
      navigate('/order', {
        state: {
          station: selectedStation,
          currencyInfo: { code: "USD", symbol: "$", rate: 1 },
          countryCode: chosenCountryCode
        }
      });
    }
  };

  // Profile image: jika ada local storage pakai, else pakai default
  const storedProfileImage = typeof window !== "undefined" ? localStorage.getItem("profile-image") : null;
  const profileImage =
    storedProfileImage ||
    // @ts-expect-error legacy compat: profile.avatar sudah tidak ada di UserProfile, fallback ke name/email
    profile?.avatar ||
    DEFAULT_AVATAR;

  // Ambil list kota
  const availableCities = CITIES_BY_COUNTRY[chosenCountryCode] || [];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col">
      {/* Topbar */}
      <div className="flex justify-between items-center pt-4 px-4 pb-3">
        <div className="flex items-center gap-3">
          <img
            src={profileImage}
            alt="User profile"
            className="w-10 h-10 rounded-full border-2 border-[#00C891] object-cover"
            draggable={false}
          />
          <div className="flex flex-col">
            <span className="text-xs text-gray-300">Welcome back</span>
            <span className="text-white font-semibold text-sm">{profile?.name || "User"}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="relative p-2 rounded-full bg-[#1A1A1A] border border-gray-700 hover:bg-[#2A2A2A] transition-colors">
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}>
              <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0 1 18 14.158V11a6 6 0 1 0-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 1 1-6 0v-1m6 0h-6" />
            </svg>
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#00C891] rounded-full"></div>
          </button>
        </div>
      </div>

      {/* Location Selector */}
      <div className="px-4 mb-3">
        <div className="flex items-center gap-2">
          <CountrySelector onCountryChange={handleCountryChange} />
          <div className="flex-1">
            <select
              value={city}
              onChange={e => setCity(e.target.value)}
              className="w-full rounded-lg bg-[#1A1A1A] border border-gray-700 focus:outline-none focus:border-[#00C891] px-3 py-2 text-sm text-white transition-colors"
            >
              {availableCities.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="px-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              className="w-full rounded-lg bg-[#1A1A1A] border border-gray-700 focus:outline-none focus:border-[#00C891] px-10 py-2.5 text-sm text-white placeholder:text-gray-400 transition-colors"
              placeholder="Search for fuel and groceries…"
              type="text"
            />
          </div>
          <button className="p-2.5 rounded-lg bg-gradient-to-r from-[#00C891] to-[#00FFC3] hover:opacity-90 transition-opacity">
            <ListCheck className="text-black w-4 h-4" />
          </button>
        </div>
      </div>

      {/* MAP */}
      <div className="px-4 mb-4">
        <div className="rounded-xl overflow-hidden border border-gray-800 shadow-lg" style={{ height: 200, background: "#0F0F0F" }}>
          <MapComponent
            stations={fuelStations}
            onStationClick={handleStationClick}
            center={mapCenter}
          />
        </div>
      </div>

      {/* Fuel Stations List */}
      <div className="flex-1 px-4 pb-20">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-white">Nearby Fuel Stations</h2>
          <span className="text-xs text-gray-400">{fuelStations.length} stations</span>
        </div>
        
        <div className="flex flex-col gap-3">
          {fuelStations.length === 0 && (
            <div className="text-center text-gray-400 py-8">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-800 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-gray-600" />
              </div>
              <p className="text-base font-medium">No stations found</p>
              <p className="text-xs">Try searching in a different city</p>
            </div>
          )}
          
          {fuelStations.map((station) => (
            <div
              key={station.id}
              className="bg-[#1A1A1A] rounded-xl p-3 border border-gray-800 hover:border-[#00C891]/30 transition-all duration-300"
            >
              <div className="flex gap-3">
                <img
                  src={station.image}
                  alt={station.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-base text-white">{station.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-xs font-medium text-white">{station.rating}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-1.5 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-[#00C891] rounded-full"></div>
                      <span className="text-xs text-gray-300">Fuel Price</span>
                      <span className="text-xs font-bold text-white">${station.price.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3 text-red-400" />
                      <span className="text-xs text-gray-300">Distance</span>
                      <span className="text-xs font-medium text-white">{station.distance}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-300">Reviews</span>
                      <span className="text-xs text-gray-400">({station.reviews})</span>
                    </div>
                  </div>
                  
                  <Button
                    className="w-full rounded-lg bg-gradient-to-r from-[#00C891] to-[#00FFC3] hover:opacity-90 text-black font-bold py-2 text-sm transition-opacity"
                    onClick={() => handleStationClick(station.id)}
                  >
                    Select Station
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom nav tetap lewat komponen BottomNav */}
    </div>
  );
}
