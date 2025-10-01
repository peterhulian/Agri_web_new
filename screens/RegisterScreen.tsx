// screens/RegisterScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { insertCustomer, checkEmailExists, getCustomers } from '../utils/database'; // Import the new functions

// Define the navigation prop type for this screen
type RootStackParamList = {
    Landing: undefined;
    Welcome: undefined;
    Register: undefined;
    Login: undefined;
    Forgot: undefined;
};
type RegisterScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Register'>;

const RegisterScreen: React.FC = () => {
    const navigation = useNavigation<RegisterScreenNavigationProp>();
    
    // State variables to store input values
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        // This function will run every time the screen is displayed
        const logAllCustomers = async () => {
            const customers = await getCustomers();
            console.log("Registered customers:", customers);
        };
        logAllCustomers();
    }, []); // Empty dependency array means this runs only once when the screen mounts

    const handleRegister = async () => {
        if (!name || !email || !phone || !password) {
            Alert.alert('Error', 'Please fill in all fields.');
            return;
        }

        try {
            // Check if the email already exists in the database
            const emailExists = await checkEmailExists(email);
            if (emailExists) {
                Alert.alert('Error', 'This email is already registered.');
                return;
            }

            // Define the default role
            const role = 'user';

            // Insert the new user into the database
            await insertCustomer(name, email, phone, password, role);

            Alert.alert('Success', 'Registration successful!');
            navigation.navigate('Login');

        } catch (error) {
            console.error('Registration error:', error);
            Alert.alert('Error', 'An unexpected error occurred. Please try again.');
        }
    };

    const handleLoginLink = () => {
        navigation.navigate('Login');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>Register</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.title}>Create an Account</Text>
                <TextInput 
                    style={styles.input} 
                    placeholder="Full Name" 
                    placeholderTextColor="#999" 
                    value={name}
                    onChangeText={setName} 
                />
                <TextInput 
                    style={styles.input} 
                    placeholder="Email" 
                    placeholderTextColor="#999" 
                    keyboardType="email-address" 
                    value={email}
                    onChangeText={setEmail}
                />
                <TextInput 
                    style={styles.input} 
                    placeholder="Phone" 
                    placeholderTextColor="#999" 
                    keyboardType="phone-pad" 
                    value={phone}
                    onChangeText={setPhone}
                />
                <TextInput 
                    style={styles.input} 
                    placeholder="Password" 
                    placeholderTextColor="#999" 
                    secureTextEntry 
                    value={password}
                    onChangeText={setPassword}
                />
                
                <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
                    <Text style={styles.registerButtonText}>Register</Text>
                </TouchableOpacity>

                <View style={styles.loginLinkContainer}>
                    <Text style={styles.loginLinkText}>Already have an account? </Text>
                    <TouchableOpacity onPress={handleLoginLink}>
                        <Text style={styles.loginLink}>Login</Text>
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
    registerButton: {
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
    registerButtonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    loginLinkContainer: {
        flexDirection: 'row',
        marginTop: 20,
    },
    loginLinkText: {
        color: '#888',
    },
    loginLink: {
        color: '#4CAF50',
        fontWeight: 'bold',
    },
});

export default RegisterScreen;