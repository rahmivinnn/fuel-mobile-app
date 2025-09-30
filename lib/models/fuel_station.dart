import 'package:google_maps_flutter/google_maps_flutter.dart';

class FuelStation {
  final String id;
  final String name;
  final double price;
  final LatLng location;
  final String distance;
  final double rating;
  final int reviews;
  final String imageUrl;

  FuelStation({
    required this.id,
    required this.name,
    required this.price,
    required this.location,
    required this.distance,
    required this.rating,
    required this.reviews,
    required this.imageUrl,
  });

  factory FuelStation.fromJson(Map<String, dynamic> json) {
    return FuelStation(
      id: json['id'],
      name: json['name'],
      price: json['price'].toDouble(),
      location: LatLng(
        json['location']['lat'].toDouble(),
        json['location']['lng'].toDouble(),
      ),
      distance: json['distance'],
      rating: json['rating'].toDouble(),
      reviews: json['reviews'],
      imageUrl: json['imageUrl'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'price': price,
      'location': {
        'lat': location.latitude,
        'lng': location.longitude,
      },
      'distance': distance,
      'rating': rating,
      'reviews': reviews,
      'imageUrl': imageUrl,
    };
  }
}