// screens/OtpVerificationScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';

// Add a new type for the Customer object to get user role
type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string;
    password: string;
    role: string;
};

// Define the navigation prop type for this screen
type RootStackParamList = {
    Login: undefined;
    OtpVerification: { user: Customer };
    AdminDashboard: { user: Customer };
    UserDashboard: { user: Customer };
    RiderDashboard: { user: Customer }; // Add this line
};

type OtpVerificationScreenRouteProp = RouteProp<RootStackParamList, 'OtpVerification'>;
type OtpVerificationScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const OtpVerificationScreen: React.FC = () => {
    const navigation = useNavigation<OtpVerificationScreenNavigationProp>();
    const route = useRoute<OtpVerificationScreenRouteProp>();
    
    // Check if user is passed in params, if not, create a mock user for testing
    // You should replace this with a real user object from your login screen
    const user = route.params?.user || {
        id: 0,
        name: 'Guest User',
        email: 'guest@example.com',
        phone: '09123456789',
        password: 'password',
        role: 'rider', // Change this role to 'admin' or 'user' to test other dashboards
    };

    const [otp, setOtp] = useState('');

    const handleVerifyOtp = () => {
        // Direct navigation to the dashboard based on the user's role.
        // OTP validation has been temporarily removed for development purposes.
        
        // Conditional navigation based on user's role
        if (user.role === 'admin') {
            Alert.alert('Success', 'Navigating to Admin Dashboard.');
            navigation.replace('AdminDashboard', { user: user });
        } else if (user.role === 'user') {
            Alert.alert('Success', 'Navigating to User Dashboard.');
            navigation.replace('UserDashboard', { user: user });
        } else if (user.role === 'rider') {
            Alert.alert('Success', 'Navigating to Rider Dashboard.');
            navigation.replace('RiderDashboard', { user: user });
        } else {
            Alert.alert('Error', 'Invalid user role.');
        }
    };

    const handleResendOtp = () => {
        console.log('Resend OTP pressed!');
        Alert.alert('Resend OTP', 'A new OTP has been sent to your email/phone.');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>OTP Verification</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.title}>Verify Your Identity</Text>
                <Text style={styles.subtitle}>
                    An OTP has been sent to your email/phone.
                </Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter OTP"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    maxLength={6}
                    value={otp}
                    onChangeText={setOtp}
                />
                <TouchableOpacity style={styles.verifyButton} onPress={handleVerifyOtp}>
                    <Text style={styles.verifyButtonText}>Verify OTP</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleResendOtp}>
                    <Text style={styles.resendLink}>Resend OTP</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#4CAF50',
    },
    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        flex: 1,
        textAlign: 'center',
        marginRight: 20,
    },
    backButton: {
        position: 'absolute',
        left: 20,
        top: 20,
        zIndex: 1,
    },
    backButtonText: {
        fontSize: 24,
        color: '#fff',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 16,
        color: '#888',
        textAlign: 'center',
        marginBottom: 20,
    },
    input: {
        width: '100%',
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: 12,
        marginBottom: 15,
        textAlign: 'center',
        fontSize: 18,
    },
    verifyButton: {
        width: '100%',
        backgroundColor: '#4CAF50',
        paddingVertical: 15,
        borderRadius: 30,
        alignItems: 'center',
        marginTop: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    verifyButtonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    resendLink: {
        color: '#4CAF50',
        marginTop: 20,
        fontWeight: 'bold',
    },
});

export default OtpVerificationScreen;