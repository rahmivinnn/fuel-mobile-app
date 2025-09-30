import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:google_maps_flutter/google_maps_flutter.dart';
import 'package:geolocator/geolocator.dart';
import 'package:flutter_rating_bar/flutter_rating_bar.dart';
import '../providers/profile_provider.dart';
import '../providers/country_provider.dart';
import '../widgets/bottom_navigation.dart';
import '../widgets/fuel_station_card.dart';
import '../models/fuel_station.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  GoogleMapController? _mapController;
  Position? _currentPosition;
  String _selectedCity = 'Memphis';
  bool _isMapView = true;
  
  final Map<String, List<String>> _citiesByCountry = {
    'US': ['Memphis', 'Los Angeles', 'New York'],
    'ID': ['Jakarta', 'Bandung', 'Surabaya'],
    'MY': ['Kuala Lumpur', 'Penang'],
    'SG': ['Singapore'],
  };

  final Map<String, LatLng> _cityCoords = {
    'Memphis': const LatLng(35.153290, -90.051776),
    'Los Angeles': const LatLng(34.052235, -118.243683),
    'New York': const LatLng(40.7128, -74.0060),
    'Jakarta': const LatLng(-6.175110, 106.827153),
    'Bandung': const LatLng(-6.9175, 107.6191),
    'Surabaya': const LatLng(-7.2575, 112.7508),
    'Kuala Lumpur': const LatLng(3.1390, 101.6869),
    'Penang': const LatLng(5.4141, 100.3327),
    'Singapore': const LatLng(1.3521, 103.8198),
  };

  List<FuelStation> _fuelStations = [];

  @override
  void initState() {
    super.initState();
    _getCurrentLocation();
    _loadFuelStations();
  }

  void _getCurrentLocation() async {
    try {
      LocationPermission permission = await Geolocator.checkPermission();
      if (permission == LocationPermission.denied) {
        permission = await Geolocator.requestPermission();
      }

      if (permission == LocationPermission.whileInUse ||
          permission == LocationPermission.always) {
        Position position = await Geolocator.getCurrentPosition();
        setState(() {
          _currentPosition = position;
        });
      }
    } catch (e) {
      print('Error getting location: $e');
    }
  }

  void _loadFuelStations() {
    // Mock data for fuel stations
    _fuelStations = [
      FuelStation(
        id: 'station1',
        name: 'Pertamina Sunda',
        price: 36.67,
        location: const LatLng(35.153290, -90.051776),
        distance: '2.7 miles',
        rating: 4.6,
        reviews: 24,
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      ),
      FuelStation(
        id: 'station2',
        name: 'Shell Memphis',
        price: 38.21,
        location: const LatLng(35.150290, -90.053776),
        distance: '3.2 miles',
        rating: 4.7,
        reviews: 18,
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      ),
      FuelStation(
        id: 'station3',
        name: 'Fuel Point No.3',
        price: 35.10,
        location: const LatLng(35.156000, -90.046000),
        distance: '1.8 miles',
        rating: 4.5,
        reviews: 12,
        imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      ),
    ];
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Column(
          children: [
            _buildHeader(),
            _buildLocationSelector(),
            _buildViewToggle(),
            Expanded(
              child: _isMapView ? _buildMapView() : _buildListView(),
            ),
          ],
        ),
      ),
      bottomNavigationBar: const BottomNavigation(currentIndex: 0),
    );
  }

  Widget _buildHeader() {
    return Consumer2<ProfileProvider, CountryProvider>(
      builder: (context, profileProvider, countryProvider, child) {
        final profile = profileProvider.profile;
        return Container(
          padding: const EdgeInsets.all(16),
          child: Row(
            children: [
              CircleAvatar(
                radius: 25,
                backgroundImage: profile?.avatar != null
                    ? NetworkImage(profile!.avatar)
                    : null,
                child: profile?.avatar == null
                    ? const Icon(Icons.person)
                    : null,
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Hello, ${profile?.name ?? 'User'}!',
                      style: Theme.of(context).textTheme.headlineSmall,
                    ),
                    Text(
                      'Balance: ${countryProvider.formatCurrency(profile?.balance ?? 0)}',
                      style: Theme.of(context).textTheme.bodyMedium,
                    ),
                  ],
                ),
              ),
              IconButton(
                icon: const Icon(Icons.notifications_outlined),
                onPressed: () {
                  // TODO: Implement notifications
                },
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildLocationSelector() {
    return Consumer<CountryProvider>(
      builder: (context, countryProvider, child) {
        final cities = _citiesByCountry[countryProvider.selectedCountry.code] ?? [];
        
        return Container(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Row(
            children: [
              Text(
                countryProvider.selectedCountry.flag,
                style: const TextStyle(fontSize: 24),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: DropdownButtonFormField<String>(
                  value: cities.contains(_selectedCity) ? _selectedCity : cities.first,
                  decoration: const InputDecoration(
                    labelText: 'Select City',
                    border: OutlineInputBorder(),
                  ),
                  items: cities.map((city) {
                    return DropdownMenuItem(
                      value: city,
                      child: Text(city),
                    );
                  }).toList(),
                  onChanged: (value) {
                    if (value != null) {
                      setState(() {
                        _selectedCity = value;
                      });
                    }
                  },
                ),
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildViewToggle() {
    return Container(
      padding: const EdgeInsets.all(16),
      child: Row(
        children: [
          Expanded(
            child: ElevatedButton.icon(
              onPressed: () {
                setState(() {
                  _isMapView = true;
                });
              },
              icon: const Icon(Icons.map),
              label: const Text('Map View'),
              style: ElevatedButton.styleFrom(
                backgroundColor: _isMapView 
                    ? Theme.of(context).primaryColor 
                    : Colors.grey,
              ),
            ),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: ElevatedButton.icon(
              onPressed: () {
                setState(() {
                  _isMapView = false;
                });
              },
              icon: const Icon(Icons.list),
              label: const Text('List View'),
              style: ElevatedButton.styleFrom(
                backgroundColor: !_isMapView 
                    ? Theme.of(context).primaryColor 
                    : Colors.grey,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildMapView() {
    final cityCoord = _cityCoords[_selectedCity] ?? const LatLng(35.153290, -90.051776);
    
    return GoogleMap(
      initialCameraPosition: CameraPosition(
        target: cityCoord,
        zoom: 12,
      ),
      onMapCreated: (GoogleMapController controller) {
        _mapController = controller;
      },
      markers: _fuelStations.map((station) {
        return Marker(
          markerId: MarkerId(station.id),
          position: station.location,
          infoWindow: InfoWindow(
            title: station.name,
            snippet: '\$${station.price.toStringAsFixed(2)}/gal',
          ),
          onTap: () {
            _showStationDetails(station);
          },
        );
      }).toSet(),
      myLocationEnabled: true,
      myLocationButtonEnabled: true,
    );
  }

  Widget _buildListView() {
    return ListView.builder(
      padding: const EdgeInsets.all(16),
      itemCount: _fuelStations.length,
      itemBuilder: (context, index) {
        final station = _fuelStations[index];
        return FuelStationCard(
          station: station,
          onTap: () => _showStationDetails(station),
        );
      },
    );
  }

  void _showStationDetails(FuelStation station) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (context) {
        return DraggableScrollableSheet(
          initialChildSize: 0.6,
          maxChildSize: 0.9,
          minChildSize: 0.3,
          builder: (context, scrollController) {
            return Container(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Center(
                    child: Container(
                      width: 40,
                      height: 4,
                      decoration: BoxDecoration(
                        color: Colors.grey[300],
                        borderRadius: BorderRadius.circular(2),
                      ),
                    ),
                  ),
                  const SizedBox(height: 20),
                  
                  // Station Image
                  ClipRRect(
                    borderRadius: BorderRadius.circular(12),
                    child: Image.network(
                      station.imageUrl,
                      height: 200,
                      width: double.infinity,
                      fit: BoxFit.cover,
                    ),
                  ),
                  const SizedBox(height: 16),
                  
                  // Station Info
                  Text(
                    station.name,
                    style: Theme.of(context).textTheme.headlineSmall,
                  ),
                  const SizedBox(height: 8),
                  
                  Row(
                    children: [
                      RatingBarIndicator(
                        rating: station.rating,
                        itemBuilder: (context, index) => const Icon(
                          Icons.star,
                          color: Colors.amber,
                        ),
                        itemCount: 5,
                        itemSize: 20.0,
                      ),
                      const SizedBox(width: 8),
                      Text('${station.rating} (${station.reviews} reviews)'),
                    ],
                  ),
                  const SizedBox(height: 16),
                  
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Price per gallon',
                            style: Theme.of(context).textTheme.bodyMedium,
                          ),
                          Text(
                            '\$${station.price.toStringAsFixed(2)}',
                            style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                              color: Theme.of(context).primaryColor,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        ],
                      ),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          Text(
                            'Distance',
                            style: Theme.of(context).textTheme.bodyMedium,
                          ),
                          Text(
                            station.distance,
                            style: Theme.of(context).textTheme.headlineSmall,
                          ),
                        ],
                      ),
                    ],
                  ),
                  const SizedBox(height: 30),
                  
                  // Order Button
                  SizedBox(
                    width: double.infinity,
                    height: 50,
                    child: ElevatedButton(
                      onPressed: () {
                        Navigator.of(context).pop();
                        Navigator.of(context).pushNamed('/order');
                      },
                      child: const Text(
                        'Order Fuel',
                        style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
                      ),
                    ),
                  ),
                ],
              ),
            );
          },
        );
      },
    );
  }
}