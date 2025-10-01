// App.tsx
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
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
import RiderDashboardScreen from './screens/RiderDashboardScreen'; // Import the new screen
import { initDb } from './utils/database';

const Stack = createNativeStackNavigator();

export default function App() {
    useEffect(() => {
        initDb();
    }, []);

    return (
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
            </Stack.Navigator>
        </NavigationContainer>
    );
}