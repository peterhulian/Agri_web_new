  // screens/ForgotScreen.tsx
  import { useState } from 'react';
  // 1. Add 'TextInput' back to this list
  import { View, Text, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';

  // 2. Keep SafeAreaView here
  import { SafeAreaView } from 'react-native-safe-area-context';
  import { useNavigation } from '@react-navigation/native';
  import { NativeStackNavigationProp } from '@react-navigation/native-stack';

  // Define the navigation prop type for this screen
  type RootStackParamList = {
    Login: undefined;
    Forgot: undefined;
  };
  type ForgotScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Forgot'>;

  const ForgotScreen: React.FC = () => {
    const navigation = useNavigation<ForgotScreenNavigationProp>();

    const handleSendResetLink = () => {
      // Logic for sending a password reset link
      console.log('Reset link sent!');
    };

    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerText}>Forgot Password</Text>
        </View>
        <View style={styles.content}>
          <Text style={styles.title}>Reset Your Password</Text>
          <Text style={styles.subtitle}>
            Enter the email address associated with your account and we'll send you a password reset link.
          </Text>
          <TextInput style={styles.input} placeholder="Enter your email" placeholderTextColor="#999" keyboardType="email-address" />
          
          <TouchableOpacity style={styles.resetButton} onPress={handleSendResetLink}>
            <Text style={styles.resetButtonText}>Send Reset Link</Text>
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
      fontSize: 14,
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
    },
    resetButton: {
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
    resetButtonText: {
      color: '#fff',
      fontSize: 20,
      fontWeight: 'bold',
    },
  });

  export default ForgotScreen;