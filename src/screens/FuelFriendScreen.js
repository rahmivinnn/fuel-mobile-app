import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  FlatList,
} from 'react-native';
import { globalStyles, colors } from '../styles/globalStyles';

const FuelFriendScreen = ({ navigation, route }) => {
  const { friend } = route.params || { 
    friend: { 
      name: 'Mark Hennesy', 
      rating: 4.5, 
      avatar: '👨‍💼' 
    } 
  };

  const reviews = [
    {
      id: 1,
      name: 'John Doe',
      rating: 5,
      comment: 'Excellent service! Very professional and on time.',
      date: '2 days ago',
    },
    {
      id: 2,
      name: 'Jane Smith',
      rating: 4,
      comment: 'Good driver, friendly and efficient.',
      date: '1 week ago',
    },
    {
      id: 3,
      name: 'Mike Johnson',
      rating: 5,
      comment: 'Highly recommended! Will use again.',
      date: '2 weeks ago',
    },
  ];

  const handleSelectFuelFriend = () => {
    navigation.navigate('CheckoutStep1');
  };

  const renderReview = ({ item }) => (
    <View style={styles.reviewItem}>
      <View style={styles.reviewHeader}>
        <View style={styles.reviewerInfo}>
          <Text style={styles.reviewerName}>{item.name}</Text>
          <View style={styles.reviewRating}>
            {[...Array(5)].map((_, index) => (
              <Text 
                key={index} 
                style={[
                  styles.star, 
                  index < item.rating ? styles.starFilled : styles.starEmpty
                ]}
              >
                ⭐
              </Text>
            ))}
          </View>
        </View>
        <Text style={styles.reviewDate}>{item.date}</Text>
      </View>
      <Text style={styles.reviewComment}>{item.comment}</Text>
    </View>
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
        <Text style={globalStyles.headerTitle}>Fuel Friend</Text>
      </View>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>{friend.avatar}</Text>
        </View>
        <Text style={styles.friendName}>{friend.name}</Text>
        <View style={styles.ratingContainer}>
          <Text style={styles.star}>⭐</Text>
          <Text style={styles.rating}>{friend.rating}</Text>
        </View>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.aboutText}>
          Experienced fuel delivery professional with over 3 years of service. 
          Committed to providing safe, reliable, and timely fuel delivery to your location. 
          Available 24/7 for your convenience.
        </Text>
      </View>

      {/* Rating and Reviews */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Rating and Reviews</Text>
        <View style={styles.overallRating}>
          <Text style={styles.overallRatingNumber}>{friend.rating}</Text>
          <View style={styles.overallRatingStars}>
            {[...Array(5)].map((_, index) => (
              <Text 
                key={index} 
                style={[
                  styles.star, 
                  index < Math.floor(friend.rating) ? styles.starFilled : styles.starEmpty
                ]}
              >
                ⭐
              </Text>
            ))}
          </View>
        </View>
        
        <FlatList
          data={reviews}
          renderItem={renderReview}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
        />
      </View>

      {/* Select Button */}
      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.selectButton} onPress={handleSelectFuelFriend}>
          <Text style={styles.selectButtonText}>Select Fuel Friend</Text>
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
  profileSection: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: colors.white,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 12,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  avatarText: {
    fontSize: 50,
  },
  friendName: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    fontSize: 20,
    marginRight: 5,
  },
  rating: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 15,
  },
  aboutText: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  overallRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  overallRatingNumber: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.textPrimary,
    marginRight: 15,
  },
  overallRatingStars: {
    flexDirection: 'row',
  },
  starFilled: {
    color: '#FFD700',
  },
  starEmpty: {
    color: colors.lightGrey,
  },
  reviewItem: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  reviewerInfo: {
    flex: 1,
  },
  reviewerName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 5,
  },
  reviewRating: {
    flexDirection: 'row',
  },
  reviewDate: {
    fontSize: 12,
    color: colors.textLight,
  },
  reviewComment: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  actionContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  selectButton: {
    backgroundColor: colors.primary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  selectButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default FuelFriendScreen;