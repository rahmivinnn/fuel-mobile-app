import 'package:flutter/material.dart';
import 'package:google_maps_flutter/google_maps_flutter.dart';
import '../models/fuel_station.dart';

class MapComponent extends StatefulWidget {
  final List<FuelStation> stations;
  final LatLng? userLocation;
  final Function(FuelStation)? onStationTap;

  const MapComponent({
    super.key,
    required this.stations,
    this.userLocation,
    this.onStationTap,
  });

  @override
  State<MapComponent> createState() => _MapComponentState();
}

class _MapComponentState extends State<MapComponent> {
  GoogleMapController? _controller;
  Set<Marker> _markers = {};

  @override
  void initState() {
    super.initState();
    _createMarkers();
  }

  @override
  void didUpdateWidget(MapComponent oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.stations != widget.stations ||
        oldWidget.userLocation != widget.userLocation) {
      _createMarkers();
    }
  }

  void _createMarkers() {
    final markers = <Marker>{};

    // Add user location marker
    if (widget.userLocation != null) {
      markers.add(
        Marker(
          markerId: const MarkerId('user_location'),
          position: widget.userLocation!,
          icon: BitmapDescriptor.defaultMarkerWithHue(BitmapDescriptor.hueBlue),
          infoWindow: const InfoWindow(
            title: 'Your Location',
          ),
        ),
      );
    }

    // Add fuel station markers
    for (final station in widget.stations) {
      markers.add(
        Marker(
          markerId: MarkerId(station.id),
          position: station.location,
          icon: BitmapDescriptor.defaultMarkerWithHue(BitmapDescriptor.hueRed),
          infoWindow: InfoWindow(
            title: station.name,
            snippet: '\$${station.price.toStringAsFixed(2)}/gal • ${station.distance.toStringAsFixed(1)} km',
          ),
          onTap: () {
            if (widget.onStationTap != null) {
              widget.onStationTap!(station);
            }
          },
        ),
      );
    }

    setState(() {
      _markers = markers;
    });
  }

  @override
  Widget build(BuildContext context) {
    // Default location (if no user location or stations)
    LatLng initialLocation = const LatLng(37.7749, -122.4194); // San Francisco
    
    if (widget.userLocation != null) {
      initialLocation = widget.userLocation!;
    } else if (widget.stations.isNotEmpty) {
      initialLocation = widget.stations.first.location;
    }

    return GoogleMap(
      onMapCreated: (GoogleMapController controller) {
        _controller = controller;
        _fitMarkersInView();
      },
      initialCameraPosition: CameraPosition(
        target: initialLocation,
        zoom: 12.0,
      ),
      markers: _markers,
      myLocationEnabled: true,
      myLocationButtonEnabled: true,
      zoomControlsEnabled: false,
      mapToolbarEnabled: false,
      compassEnabled: true,
      trafficEnabled: false,
      buildingsEnabled: true,
      indoorViewEnabled: true,
      mapType: MapType.normal,
      onTap: (LatLng position) {
        // Handle map tap if needed
      },
    );
  }

  void _fitMarkersInView() {
    if (_controller == null || _markers.isEmpty) return;

    final bounds = _calculateBounds(_markers.map((m) => m.position).toList());
    
    _controller!.animateCamera(
      CameraUpdate.newLatLngBounds(
        bounds,
        100.0, // padding
      ),
    );
  }

  LatLngBounds _calculateBounds(List<LatLng> positions) {
    if (positions.isEmpty) {
      return LatLngBounds(
        southwest: const LatLng(37.7749, -122.4194),
        northeast: const LatLng(37.7749, -122.4194),
      );
    }

    double minLat = positions.first.latitude;
    double maxLat = positions.first.latitude;
    double minLng = positions.first.longitude;
    double maxLng = positions.first.longitude;

    for (final position in positions) {
      minLat = minLat < position.latitude ? minLat : position.latitude;
      maxLat = maxLat > position.latitude ? maxLat : position.latitude;
      minLng = minLng < position.longitude ? minLng : position.longitude;
      maxLng = maxLng > position.longitude ? maxLng : position.longitude;
    }

    return LatLngBounds(
      southwest: LatLng(minLat, minLng),
      northeast: LatLng(maxLat, maxLng),
    );
  }

  void animateToLocation(LatLng location) {
    _controller?.animateCamera(
      CameraUpdate.newLatLngZoom(location, 15.0),
    );
  }

  void animateToStation(FuelStation station) {
    animateToLocation(station.location);
  }
}