import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

class UserProfile {
  final String name;
  final String email;
  final String phone;
  final String avatar;
  final double balance;

  UserProfile({
    required this.name,
    required this.email,
    required this.phone,
    required this.avatar,
    required this.balance,
  });

  UserProfile copyWith({
    String? name,
    String? email,
    String? phone,
    String? avatar,
    double? balance,
  }) {
    return UserProfile(
      name: name ?? this.name,
      email: email ?? this.email,
      phone: phone ?? this.phone,
      avatar: avatar ?? this.avatar,
      balance: balance ?? this.balance,
    );
  }
}

class ProfileProvider extends ChangeNotifier {
  UserProfile? _profile;
  bool _isLoggedIn = false;

  UserProfile? get profile => _profile;
  bool get isLoggedIn => _isLoggedIn;

  ProfileProvider() {
    _loadProfile();
  }

  void login(String email, String password) {
    // Mock login - in real app, this would call an API
    _profile = UserProfile(
      name: 'John Doe',
      email: email,
      phone: '+1 234 567 8900',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      balance: 150.00,
    );
    _isLoggedIn = true;
    _saveProfile();
    notifyListeners();
  }

  void signup(String name, String email, String password) {
    // Mock signup - in real app, this would call an API
    _profile = UserProfile(
      name: name,
      email: email,
      phone: '',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      balance: 0.0,
    );
    _isLoggedIn = true;
    _saveProfile();
    notifyListeners();
  }

  void logout() {
    _profile = null;
    _isLoggedIn = false;
    _clearProfile();
    notifyListeners();
  }

  void updateProfile(UserProfile updatedProfile) {
    _profile = updatedProfile;
    _saveProfile();
    notifyListeners();
  }

  void updateBalance(double newBalance) {
    if (_profile != null) {
      _profile = _profile!.copyWith(balance: newBalance);
      _saveProfile();
      notifyListeners();
    }
  }

  void _loadProfile() async {
    final prefs = await SharedPreferences.getInstance();
    final isLoggedIn = prefs.getBool('isLoggedIn') ?? false;
    
    if (isLoggedIn) {
      final name = prefs.getString('userName') ?? '';
      final email = prefs.getString('userEmail') ?? '';
      final phone = prefs.getString('userPhone') ?? '';
      final avatar = prefs.getString('userAvatar') ?? '';
      final balance = prefs.getDouble('userBalance') ?? 0.0;
      
      _profile = UserProfile(
        name: name,
        email: email,
        phone: phone,
        avatar: avatar,
        balance: balance,
      );
      _isLoggedIn = true;
    }
    notifyListeners();
  }

  void _saveProfile() async {
    final prefs = await SharedPreferences.getInstance();
    if (_profile != null) {
      prefs.setBool('isLoggedIn', true);
      prefs.setString('userName', _profile!.name);
      prefs.setString('userEmail', _profile!.email);
      prefs.setString('userPhone', _profile!.phone);
      prefs.setString('userAvatar', _profile!.avatar);
      prefs.setDouble('userBalance', _profile!.balance);
    }
  }

  void _clearProfile() async {
    final prefs = await SharedPreferences.getInstance();
    prefs.remove('isLoggedIn');
    prefs.remove('userName');
    prefs.remove('userEmail');
    prefs.remove('userPhone');
    prefs.remove('userAvatar');
    prefs.remove('userBalance');
  }
}