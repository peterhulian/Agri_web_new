import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { verifyEmailOtp, resendOtp } from '../utils/database'; 

// Define Customer Type
type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string;
    password: string;
    role: string;
};

// Update Params to accept EITHER email (from Register) OR user (from Login)
type RootStackParamList = {
    OtpVerification: { email?: string; user?: Customer }; 
    Login: undefined;
    AdminDashboard: { user: Customer };
    UserDashboard: { user: Customer };
    RiderDashboard: { user: Customer };
};

type OtpRouteProp = RouteProp<RootStackParamList, 'OtpVerification'>;

const OtpVerificationScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<OtpRouteProp>();
    
    // Get params. 'email' comes from Register, 'user' comes from Login.
    const { email, user } = route.params; 
    
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);

    // Display email if available, otherwise show user's email
    const displayEmail = email || user?.email || 'your email';

    const handleVerifyOtp = async () => {
        setLoading(true);

        try {
            // ====================================================
            // SCENARIO 1: REGISTRATION VERIFICATION
            // (We have an 'email' but no full 'user' object yet)
            // ====================================================
            if (email) {
                if (!otp || otp.length < 8) {
                    Alert.alert('Error', 'Please enter the code sent to your email.');
                    setLoading(false);
                    return;
                }

                // Verify with Supabase
                await verifyEmailOtp(email, otp);
                
                Alert.alert('Success', 'Email verified! Please login.');
                navigation.navigate('Login');
            } 
            
            // ====================================================
            // SCENARIO 2: LOGIN REDIRECTION
            // (We have a 'user' object from the Login Screen)
            // ====================================================
            else if (user) {
                // Since we don't have a 2FA system set up for login yet,
                // we assume if they got here, they can proceed.
                // You can add a specific Login OTP check here later if needed.
                
                if (user.role === 'admin') {
                    navigation.replace('AdminDashboard', { user });
                } else if (user.role === 'rider') {
                    navigation.replace('RiderDashboard', { user });
                } else {
                    // Default to User Dashboard
                    navigation.replace('UserDashboard', { user });
                }
            }

        } catch (error: any) {
            console.error('Verification error:', error);
            Alert.alert('Error', 'Invalid code or authentication failed.');
        } finally {
            setLoading(false);
        }
    };

    const handleResendOtp = async () => {
        // Only works for registration flow currently
        const targetEmail = email || user?.email;
        if (!targetEmail) return;

        try {
            await resendOtp(targetEmail);
            Alert.alert('Sent', 'A new code has been sent to ' + targetEmail);
        } catch (error: any) {
            Alert.alert('Error', 'Could not resend code: ' + error.message);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>Verification</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.title}>
                    {user ? 'Security Check' : 'Enter Code'}
                </Text>
                <Text style={styles.subtitle}>
                    {user 
                        ? 'Click below to proceed to your dashboard.' 
                        : `We sent a code to ${displayEmail}`
                    }
                </Text>
                
                {/* Only show Input if it's Registration (email exists) */}
                {email && (
                    <TextInput
                        style={styles.input}
                        placeholder="123456"
                        placeholderTextColor="#999"
                        keyboardType="numeric"
                        maxLength={8}
                        value={otp}
                        onChangeText={setOtp}
                    />
                )}
                
                <TouchableOpacity 
                    style={[styles.verifyButton, loading && { opacity: 0.7 }]} 
                    onPress={handleVerifyOtp}
                    disabled={loading}
                >
                    <Text style={styles.verifyButtonText}>
                        {loading ? 'Processing...' : (user ? 'Proceed to Dashboard' : 'Verify Email')}
                    </Text>
                </TouchableOpacity>
                
                {email && (
                    <TouchableOpacity onPress={handleResendOtp}>
                        <Text style={styles.resendLink}>Resend Code</Text>
                    </TouchableOpacity>
                )}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: { flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: '#4CAF50' },
    headerText: { fontSize: 20, fontWeight: 'bold', color: '#fff', flex: 1, textAlign: 'center', marginRight: 20 },
    backButton: { position: 'absolute', left: 20, zIndex: 1 },
    backButtonText: { fontSize: 24, color: '#fff' },
    content: { flex: 1, alignItems: 'center', padding: 20, paddingTop: 50 },
    title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 10 },
    subtitle: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 30 },
    input: { width: '80%', backgroundColor: '#f0f0f0', borderRadius: 8, padding: 15, marginBottom: 20, fontSize: 24, textAlign: 'center', letterSpacing: 5 },
    verifyButton: { width: '100%', backgroundColor: '#4CAF50', padding: 15, borderRadius: 30, alignItems: 'center' },
    verifyButtonText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
    resendLink: { color: '#4CAF50', marginTop: 20, fontWeight: 'bold' },
});

export default OtpVerificationScreen;