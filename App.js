import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { CountryProvider } from './src/context/CountryContext';

// Import screens
import RegistrationScreen from './src/screens/RegistrationScreen';
import EmailVerificationScreen from './src/screens/EmailVerificationScreen';
import VerifyCodeScreen from './src/screens/VerifyCodeScreen';
import EmailVerifiedScreen from './src/screens/EmailVerifiedScreen';
import PasswordResetScreen from './src/screens/PasswordResetScreen';
import HomeScreen from './src/screens/HomeScreen';
import StationDetailScreen from './src/screens/StationDetailScreen';
import FuelFriendScreen from './src/screens/FuelFriendScreen';
import ReviewScreen from './src/screens/ReviewScreen';
import CheckoutStep1Screen from './src/screens/CheckoutStep1Screen';
import CheckoutStep2Screen from './src/screens/CheckoutStep2Screen';
import CheckoutStep3Screen from './src/screens/CheckoutStep3Screen';
import OrderSummaryScreen from './src/screens/OrderSummaryScreen';
import PaymentCreditCardScreen from './src/screens/PaymentCreditCardScreen';
import PaymentDebitCardScreen from './src/screens/PaymentDebitCardScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <CountryProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator 
          initialRouteName="Registration"
          screenOptions={{
            headerShown: false,
          }}
        >
        {/* Registration Flow */}
        <Stack.Screen name="Registration" component={RegistrationScreen} />
        <Stack.Screen name="EmailVerification" component={EmailVerificationScreen} />
        <Stack.Screen name="VerifyCode" component={VerifyCodeScreen} />
        <Stack.Screen name="EmailVerified" component={EmailVerifiedScreen} />
        <Stack.Screen name="PasswordReset" component={PasswordResetScreen} />
        
        {/* Main App Flow */}
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="StationDetail" component={StationDetailScreen} />
        <Stack.Screen name="FuelFriend" component={FuelFriendScreen} />
        <Stack.Screen name="Review" component={ReviewScreen} />
        
        {/* Checkout Flow */}
        <Stack.Screen name="CheckoutStep1" component={CheckoutStep1Screen} />
        <Stack.Screen name="CheckoutStep2" component={CheckoutStep2Screen} />
        <Stack.Screen name="CheckoutStep3" component={CheckoutStep3Screen} />
        <Stack.Screen name="OrderSummary" component={OrderSummaryScreen} />
        
        {/* Payment Flow */}
        <Stack.Screen name="PaymentCreditCard" component={PaymentCreditCardScreen} />
        <Stack.Screen name="PaymentDebitCard" component={PaymentDebitCardScreen} />
        
        {/* Settings */}
        <Stack.Screen name="Settings" component={SettingsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </CountryProvider>
  );
}