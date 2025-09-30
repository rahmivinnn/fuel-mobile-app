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

const ReviewScreen = ({ navigation }) => {
  const reviews = [
    {
      id: 1,
      name: 'John Doe',
      rating: 5,
      comment: 'Great service! The fuel delivery was on time and the driver was very professional.',
      date: '2 days ago',
    },
    {
      id: 2,
      name: 'Jane Smith',
      rating: 4,
      comment: 'Good experience overall. Would recommend this station.',
      date: '1 week ago',
    },
    {
      id: 3,
      name: 'Mike Johnson',
      rating: 5,
      comment: 'Excellent fuel quality and fast service. Will definitely use again.',
      date: '2 weeks ago',
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      rating: 4,
      comment: 'Convenient location and friendly staff. Good prices too.',
      date: '3 weeks ago',
    },
  ];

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
        <Text style={globalStyles.headerTitle}>Reviews</Text>
      </View>

      {/* Station Image */}
      <View style={styles.stationImage}>
        <Text style={styles.stationImageText}>⛽</Text>
        <Text style={styles.stationImageLabel}>Petro Tennessee</Text>
      </View>

      {/* Reviews Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Reviews</Text>
        <FlatList
          data={reviews}
          renderItem={renderReview}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
        />
      </View>

      {/* Rating and Reviews Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Rating and Reviews</Text>
        <View style={styles.ratingSummary}>
          <View style={styles.overallRating}>
            <Text style={styles.overallRatingNumber}>5.0</Text>
            <View style={styles.overallRatingStars}>
              {[...Array(5)].map((_, index) => (
                <Text key={index} style={[styles.star, styles.starFilled]}>⭐</Text>
              ))}
            </View>
          </View>
          
          <View style={styles.ratingBreakdown}>
            <View style={styles.ratingRow}>
              <Text style={styles.ratingLabel}>5 stars</Text>
              <View style={styles.ratingBar}>
                <View style={[styles.ratingBarFill, { width: '80%' }]} />
              </View>
              <Text style={styles.ratingCount}>12</Text>
            </View>
            <View style={styles.ratingRow}>
              <Text style={styles.ratingLabel}>4 stars</Text>
              <View style={styles.ratingBar}>
                <View style={[styles.ratingBarFill, { width: '15%' }]} />
              </View>
              <Text style={styles.ratingCount}>3</Text>
            </View>
            <View style={styles.ratingRow}>
              <Text style={styles.ratingLabel}>3 stars</Text>
              <View style={styles.ratingBar}>
                <View style={[styles.ratingBarFill, { width: '5%' }]} />
              </View>
              <Text style={styles.ratingCount}>1</Text>
            </View>
            <View style={styles.ratingRow}>
              <Text style={styles.ratingLabel}>2 stars</Text>
              <View style={styles.ratingBar}>
                <View style={[styles.ratingBarFill, { width: '0%' }]} />
              </View>
              <Text style={styles.ratingCount}>0</Text>
            </View>
            <View style={styles.ratingRow}>
              <Text style={styles.ratingLabel}>1 star</Text>
              <View style={styles.ratingBar}>
                <View style={[styles.ratingBarFill, { width: '0%' }]} />
              </View>
              <Text style={styles.ratingCount}>0</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.aboutSection}>
          <Text style={styles.aboutTitle}>About</Text>
          <Text style={styles.aboutText}>
            Petro Tennessee is a trusted fuel station providing high-quality gasoline and diesel fuel. 
            We pride ourselves on excellent customer service, competitive prices, and convenient locations. 
            Our friendly staff is always ready to assist you with your fuel needs.
          </Text>
        </View>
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
    height: 150,
    backgroundColor: colors.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 20,
    borderRadius: 12,
  },
  stationImageText: {
    fontSize: 50,
    marginBottom: 10,
  },
  stationImageLabel: {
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
  ratingSummary: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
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
  star: {
    fontSize: 20,
    marginRight: 2,
  },
  starFilled: {
    color: '#FFD700',
  },
  starEmpty: {
    color: colors.lightGrey,
  },
  ratingBreakdown: {
    marginBottom: 20,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingLabel: {
    fontSize: 14,
    color: colors.textPrimary,
    width: 60,
  },
  ratingBar: {
    flex: 1,
    height: 8,
    backgroundColor: colors.lightGrey,
    borderRadius: 4,
    marginHorizontal: 10,
  },
  ratingBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  ratingCount: {
    fontSize: 14,
    color: colors.textSecondary,
    width: 30,
    textAlign: 'right',
  },
  aboutSection: {
    backgroundColor: colors.white,
    padding: 20,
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
  aboutTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});

export default ReviewScreen;