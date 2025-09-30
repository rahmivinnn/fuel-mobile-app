import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { globalStyles, colors } from '../styles/globalStyles';
import { useCountry } from '../context/CountryContext';

const OrderSummaryScreen = ({ navigation }) => {
  const { formatCurrency, getLocalizedText } = useCountry();
  
  const orderDetails = {
    fuelType: 'Premium',
    quantity: '50 Liters',
    deliveryDate: 'February 15, 2024',
    deliveryTime: '12:45 AM',
    vehicleBrand: 'Toyota',
    vehicleModel: 'Innova',
    vehicleNo: 'B 1234 ABC',
    fuelStation: 'Petro Tennessee',
    numberPlate: 'B 1234 ABC',
  };

  const paymentDetails = {
    subtotal: 132.50,
    deliveryFee: 5.00,
    total: 137.50,
  };

  const handleConfirmPayment = () => {
    navigation.navigate('PaymentCreditCard');
  };

  return (
    <ScrollView style={globalStyles.container}>
      {/* Progress Indicator */}
      <View style={globalStyles.progressIndicator}>
        <View style={[globalStyles.progressStep, globalStyles.progressStepActive]}>
          <Text style={globalStyles.progressStepText}>1</Text>
        </View>
        <View style={[globalStyles.progressLine, globalStyles.progressLineActive]} />
        <View style={[globalStyles.progressStep, globalStyles.progressStepActive]}>
          <Text style={globalStyles.progressStepText}>2</Text>
        </View>
        <View style={[globalStyles.progressLine, globalStyles.progressLineActive]} />
        <View style={[globalStyles.progressStep, globalStyles.progressStepActive]}>
          <Text style={globalStyles.progressStepText}>3</Text>
        </View>
      </View>

      <View style={styles.formContainer}>
        {/* Fuel Order Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fuel order details</Text>
          <View style={styles.detailsContainer}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Fuel Type:</Text>
              <Text style={styles.detailValue}>{orderDetails.fuelType}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Quantity:</Text>
              <Text style={styles.detailValue}>{orderDetails.quantity}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Delivery Date:</Text>
              <Text style={styles.detailValue}>{orderDetails.deliveryDate}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Delivery Time:</Text>
              <Text style={styles.detailValue}>{orderDetails.deliveryTime}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Vehicle Brand:</Text>
              <Text style={styles.detailValue}>{orderDetails.vehicleBrand}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Vehicle Model:</Text>
              <Text style={styles.detailValue}>{orderDetails.vehicleModel}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Vehicle No:</Text>
              <Text style={styles.detailValue}>{orderDetails.vehicleNo}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Fuel Station:</Text>
              <Text style={styles.detailValue}>{orderDetails.fuelStation}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Number Plate:</Text>
              <Text style={styles.detailValue}>{orderDetails.numberPlate}</Text>
            </View>
          </View>
        </View>

        {/* Payment Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Details</Text>
          <View style={styles.paymentContainer}>
            <View style={styles.paymentRow}>
              <Text style={styles.paymentLabel}>Subtotal:</Text>
              <Text style={styles.paymentValue}>{formatCurrency(paymentDetails.subtotal)}</Text>
            </View>
            <View style={styles.paymentRow}>
              <Text style={styles.paymentLabel}>{getLocalizedText('delivery_fee')}:</Text>
              <Text style={styles.paymentValue}>{formatCurrency(paymentDetails.deliveryFee)}</Text>
            </View>
            <View style={styles.paymentDivider} />
            <View style={styles.paymentRow}>
              <Text style={styles.totalLabel}>{getLocalizedText('total_amount')}:</Text>
              <Text style={styles.totalValue}>{formatCurrency(paymentDetails.total)}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={globalStyles.button} onPress={handleConfirmPayment}>
          <Text style={globalStyles.buttonText}>Confirm Payment & Address</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 15,
  },
  detailsContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  detailLabel: {
    fontSize: 16,
    color: colors.textSecondary,
    flex: 1,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'right',
  },
  paymentContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  paymentLabel: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  paymentValue: {
    fontSize: 16,
    color: colors.textPrimary,
  },
  paymentDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
});

export default OrderSummaryScreen;