import React, { useState } from 'react';
// 1. Keep the standard components here (remove SafeAreaView)
import { View, Text, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';

// 2. Import SafeAreaView from the new library
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { checkCredentials } from '../utils/database';

// Add a new type for the Customer object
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
    Landing: undefined;
    Welcome: undefined;
    Register: undefined;
    Login: undefined;
    Forgot: undefined;
    OtpVerification: { user: Customer };
    AdminDashboard: { user: Customer }; // Added these so we can navigate directly
    UserDashboard: { user: Customer };
    RiderDashboard: { user: Customer };
};
type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

const LoginScreen: React.FC = () => {
    const navigation = useNavigation<LoginScreenNavigationProp>();
    
    // State variables for input fields
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        // Basic validation
        if (!email || !password) {
            Alert.alert('Error', 'Please enter your email and password.');
            return;
        }

        try {
            const user = await checkCredentials(email, password);

            if (user) {
                Alert.alert('Success', 'Login successful!');
                
                // 👇 FIX: Navigate DIRECTLY to the dashboard based on role
                // (We skipped the 'OtpVerification' screen here)
                if (user.role === 'admin') {
                    navigation.replace('AdminDashboard', { user });
                } else if (user.role === 'rider') {
                    navigation.replace('RiderDashboard', { user });
                } else {
                    navigation.replace('UserDashboard', { user });
                }

            } else {
                Alert.alert('Login Failed', 'Incorrect email or password.');
            }
        } catch (error) {
            console.error('Login error:', error);
            Alert.alert('Error', 'An unexpected error occurred. Please try again.');
        }
    };

    const handleRegisterLink = () => {
        navigation.navigate('Register');
    };

    const handleForgotPassword = () => {
        navigation.navigate('Forgot');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>Login</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.title}>Login to your Account</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Email or Phone"
                    placeholderTextColor="#999"
                    value={email}
                    onChangeText={setEmail}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#999"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                    <Text style={styles.loginButtonText}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleForgotPassword}>
                    <Text style={styles.forgotPassword}>Forgot Password?</Text>
                </TouchableOpacity>

                <View style={styles.registerLinkContainer}>
                    <Text style={styles.registerLinkText}>Don't have an account? </Text>
                    <TouchableOpacity onPress={handleRegisterLink}>
                        <Text style={styles.registerLink}>Register</Text>
                    </TouchableOpacity>
                </View>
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
        marginBottom: 20,
    },
    input: {
        width: '100%',
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: 12,
        marginBottom: 15,
    },
    loginButton: {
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
    loginButtonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    forgotPassword: {
        color: '#4CAF50',
        marginTop: 15,
        marginBottom: 20,
    },
    registerLinkContainer: {
        flexDirection: 'row',
        marginTop: 20,
    },
    registerLinkText: {
        color: '#888',
    },
    registerLink: {
        color: '#4CAF50',
        fontWeight: 'bold',
    },
});

export default LoginScreen;