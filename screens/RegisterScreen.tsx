import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { signUpUser } from '../utils/database'; 

type RootStackParamList = {
    Login: undefined;
    Register: undefined; // <--- Fixed: Added this line
    OtpVerification: { email: string }; 
};

type RegisterScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Register'>;

const RegisterScreen: React.FC = () => {
    const navigation = useNavigation<RegisterScreenNavigationProp>();
    
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!name || !email || !phone || !password) {
            Alert.alert('Error', 'Please fill in all fields.');
            return;
        }

        setLoading(true);
        try {
            // This sends the email with the code via Supabase
            await signUpUser(email, password, name, phone, 'user');
            
            Alert.alert('Success', 'Verification code sent to your email!');
            navigation.navigate('OtpVerification', { email: email });

        } catch (error: any) {
            console.error('Registration error:', error);
            Alert.alert('Error', error.message || 'Registration failed.');
        } finally {
            setLoading(false);
        }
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
                    autoCapitalize="none"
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
                
                <TouchableOpacity 
                    style={[styles.registerButton, loading && { opacity: 0.7 }]} 
                    onPress={handleRegister}
                    disabled={loading}
                >
                    <Text style={styles.registerButtonText}>
                        {loading ? 'Sending Code...' : 'Register'}
                    </Text>
                </TouchableOpacity>

                <View style={styles.loginLinkContainer}>
                    <Text style={styles.loginLinkText}>Already have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                        <Text style={styles.loginLink}>Login</Text>
                    </TouchableOpacity>
                </View>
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
    content: { flex: 1, alignItems: 'center', padding: 20 },
    title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 20 },
    input: { width: '100%', backgroundColor: '#f0f0f0', borderRadius: 8, padding: 15, marginBottom: 15 },
    registerButton: { width: '100%', backgroundColor: '#4CAF50', padding: 15, borderRadius: 30, alignItems: 'center', marginTop: 20 },
    registerButtonText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
    loginLinkContainer: { flexDirection: 'row', marginTop: 20 },
    loginLinkText: { color: '#888' },
    loginLink: { color: '#4CAF50', fontWeight: 'bold' },
});

export default RegisterScreen;