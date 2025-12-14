import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context'; // Import this

import LandingScreen from './screens/LandingScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import RegisterScreen from './screens/RegisterScreen';
import LoginScreen from './screens/LoginScreen';
import ForgotScreen from './screens/ForgotScreen';
import OtpVerificationScreen from './screens/OtpVerificationScreen';
import AdminDashboardScreen from './screens/AdminDashboardScreen';
import ManageUsersScreen from './screens/ManageUsersScreen';
import EditUserScreen from './screens/EditUserScreen';
import UserDashboardScreen from './screens/UserDashboardScreen';
import RiderDashboardScreen from './screens/RiderDashboardScreen';
import ManageProductsScreen from './screens/ManageProductsScreen';
import ViewOrdersScreen from './screens/ViewOrdersScreen';
import SellerDashboardScreen from './screens/SellerDashboardScreen';
import BuyerDashboardScreen from './screens/BuyerDashboardScreen';
import IncomingOrdersScreen from './screens/IncomingOrdersScreen';
import AnalyticsScreen from './screens/AnalyticsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <Stack.Navigator
                    initialRouteName="Landing"
                    screenOptions={{ headerShown: false }}
                >
                    <Stack.Screen name="Landing" component={LandingScreen} />
                    <Stack.Screen name="Welcome" component={WelcomeScreen} />
                    <Stack.Screen name="Register" component={RegisterScreen} />
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Forgot" component={ForgotScreen} />
                    <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
                    <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
                    <Stack.Screen name="ManageUsers" component={ManageUsersScreen} />
                    <Stack.Screen name="EditUser" component={EditUserScreen} />
                    <Stack.Screen name="UserDashboard" component={UserDashboardScreen} />
                    <Stack.Screen name="RiderDashboard" component={RiderDashboardScreen} />
                    <Stack.Screen name="ManageProducts" component={ManageProductsScreen} />
                    <Stack.Screen name="ViewOrders" component={ViewOrdersScreen} />
                    <Stack.Screen name="SellerDashboard" component={SellerDashboardScreen} />
                    <Stack.Screen name="BuyerDashboard" component={BuyerDashboardScreen} />
                    <Stack.Screen name="IncomingOrders" component={IncomingOrdersScreen} />
                    <Stack.Screen name="Analytics" component={AnalyticsScreen} />
                </Stack.Navigator>
            </NavigationContainer>
        </SafeAreaProvider>
    );
}