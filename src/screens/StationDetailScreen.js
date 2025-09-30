import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  FlatList,
} from 'react-native';
import { globalStyles, colors } from '../styles/globalStyles';
import { useCountry } from '../context/CountryContext';

const StationDetailScreen = ({ navigation, route }) => {
  const { getFuelTypes, getSnacks, formatPrice, getLocalizedText } = useCountry();
  const { station } = route.params || { station: { name: 'Petro Tennessee' } };

  const [selectedFuelFriend, setSelectedFuelFriend] = useState(null);

  const fuelPrices = getFuelTypes().map((type, index) => ({
    type,
    price: `${formatPrice(Math.random() * 2 + 2)}/L`,
  }));

  const groceries = getSnacks().map((snack, index) => ({
    name: snack,
    price: formatPrice(Math.random() * 5 + 1),
    id: index + 1,
  }));

  const fuelFriends = [
    {
      id: 1,
      name: 'Matt Hennesy',
      rating: 4.8,
      avatar: '👨‍💼',
      available: true,
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      rating: 4.6,
      avatar: '👩‍💼',
      available: true,
    },
    {
      id: 3,
      name: 'Mike Wilson',
      rating: 4.9,
      avatar: '👨‍🔧',
      available: false,
    },
  ];

  const handleSelectFuelFriend = (friend) => {
    setSelectedFuelFriend(friend);
    navigation.navigate('FuelFriend', { friend });
  };

  const handleOrderFuel = () => {
    navigation.navigate('CheckoutStep1');
  };

  const renderFuelPrice = ({ item }) => (
    <View style={styles.priceItem}>
      <Text style={styles.fuelType}>{item.type}</Text>
      <Text style={styles.fuelPrice}>{item.price}</Text>
    </View>
  );

  const renderGrocery = ({ item }) => (
    <View style={styles.groceryItem}>
      <View style={styles.groceryInfo}>
        <Text style={styles.groceryName}>{item.name}</Text>
        <Text style={styles.groceryPrice}>{item.price}</Text>
      </View>
      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );

  const renderFuelFriend = ({ item }) => (
    <TouchableOpacity 
      style={styles.fuelFriendItem}
      onPress={() => handleSelectFuelFriend(item)}
    >
      <View style={styles.friendAvatar}>
        <Text style={styles.avatarText}>{item.avatar}</Text>
      </View>
      <View style={styles.friendInfo}>
        <Text style={styles.friendName}>{item.name}</Text>
        <View style={styles.ratingContainer}>
          <Text style={styles.star}>⭐</Text>
          <Text style={styles.rating}>{item.rating}</Text>
        </View>
      </View>
      <TouchableOpacity 
        style={[styles.selectButton, !item.available && styles.selectButtonDisabled]}
        onPress={() => handleSelectFuelFriend(item)}
        disabled={!item.available}
      >
        <Text style={[styles.selectButtonText, !item.available && styles.selectButtonTextDisabled]}>
          {item.available ? 'Select' : 'Busy'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={globalStyles.container}>
      {/* Header */}
      <View style={globalStyles.header}>
        <TouchableOpacity 
          style={globalStyles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={globalStyles.headerTitle}>Station Details</Text>
      </View>

      {/* Station Image */}
      <View style={styles.stationImage}>
        <Text style={styles.stationImageText}>⛽</Text>
        <Text style={styles.stationImageLabel}>Petro Tennessee</Text>
      </View>

      {/* Station Name */}
      <View style={styles.stationNameContainer}>
        <Text style={styles.stationName}>{station.name}</Text>
      </View>

      {/* Fuel Prices */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{getLocalizedText('fuel_prices') || "Fuel Prices"}</Text>
        <FlatList
          data={fuelPrices}
          renderItem={renderFuelPrice}
          keyExtractor={(item) => item.type}
          scrollEnabled={false}
        />
      </View>

      {/* Groceries */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{getLocalizedText('groceries') || "Groceries"}</Text>
        <FlatList
          data={groceries}
          renderItem={renderGrocery}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
        />
      </View>

      {/* Select Fuel Friend */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Fuel Friend</Text>
        <FlatList
          data={fuelFriends}
          renderItem={renderFuelFriend}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
        />
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.viewMoreButton}>
          <Text style={styles.viewMoreButtonText}>View More</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.orderButton} onPress={handleOrderFuel}>
          <Text style={styles.orderButtonText}>Order Fuel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  backArrow: {
    fontSize: 24,
    color: colors.textPrimary,
  },
  stationImage: {
    height: 200,
    backgroundColor: colors.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 20,
    borderRadius: 12,
  },
  stationImageText: {
    fontSize: 60,
    marginBottom: 10,
  },
  stationImageLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  stationNameContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  stationName: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  section: {
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 15,
  },
  priceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  fuelType: {
    fontSize: 16,
    color: colors.textPrimary,
  },
  fuelPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  groceryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  groceryInfo: {
    flex: 1,
  },
  groceryName: {
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  groceryPrice: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 6,
  },
  addButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  fuelFriendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  friendAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  avatarText: {
    fontSize: 24,
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    fontSize: 16,
    marginRight: 5,
  },
  rating: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  selectButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 6,
  },
  selectButtonDisabled: {
    backgroundColor: colors.lightGrey,
  },
  selectButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  selectButtonTextDisabled: {
    color: colors.textSecondary,
  },
  actionButtons: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  viewMoreButton: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.primary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  viewMoreButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  orderButton: {
    backgroundColor: colors.primary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  orderButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default StationDetailScreen;