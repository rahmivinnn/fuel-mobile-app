import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

class Country {
  final String code;
  final String name;
  final String flag;
  final String currency;

  Country({
    required this.code,
    required this.name,
    required this.flag,
    required this.currency,
  });
}

class CountryProvider extends ChangeNotifier {
  Country _selectedCountry = Country(
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    currency: 'USD',
  );

  final List<Country> _countries = [
    Country(code: 'US', name: 'United States', flag: '🇺🇸', currency: 'USD'),
    Country(code: 'ID', name: 'Indonesia', flag: '🇮🇩', currency: 'IDR'),
    Country(code: 'MY', name: 'Malaysia', flag: '🇲🇾', currency: 'MYR'),
    Country(code: 'SG', name: 'Singapore', flag: '🇸🇬', currency: 'SGD'),
  ];

  Country get selectedCountry => _selectedCountry;
  List<Country> get countries => _countries;

  CountryProvider() {
    _loadCountry();
  }

  void setCountry(Country country) {
    _selectedCountry = country;
    _saveCountry();
    notifyListeners();
  }

  void _loadCountry() async {
    final prefs = await SharedPreferences.getInstance();
    final countryCode = prefs.getString('selectedCountry') ?? 'US';
    final country = _countries.firstWhere(
      (c) => c.code == countryCode,
      orElse: () => _countries.first,
    );
    _selectedCountry = country;
    notifyListeners();
  }

  void _saveCountry() async {
    final prefs = await SharedPreferences.getInstance();
    prefs.setString('selectedCountry', _selectedCountry.code);
  }

  String formatCurrency(double amount) {
    switch (_selectedCountry.code) {
      case 'US':
        return '\$${amount.toStringAsFixed(2)}';
      case 'ID':
        return 'Rp ${amount.toStringAsFixed(0)}';
      case 'MY':
        return 'RM ${amount.toStringAsFixed(2)}';
      case 'SG':
        return 'S\$${amount.toStringAsFixed(2)}';
      default:
        return '\$${amount.toStringAsFixed(2)}';
    }
  }
}