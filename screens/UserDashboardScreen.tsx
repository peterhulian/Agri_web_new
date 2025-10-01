// screens/UserDashboardScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// Define the Customer type to match your data structure
type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string;
    password: string;
    role: string;
};

// Define the navigation and route parameters
type RootStackParamList = {
    UserDashboard: { user: Customer };
    Welcome: undefined;
};

type UserDashboardScreenRouteProp = RouteProp<RootStackParamList, 'UserDashboard'>;
type UserDashboardScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const UserDashboardScreen: React.FC = () => {
    const navigation = useNavigation<UserDashboardScreenNavigationProp>();
    const route = useRoute<UserDashboardScreenRouteProp>();
    const { user } = route.params;

    const handleLogout = () => {
        navigation.replace('Welcome');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>User Dashboard</Text>
                <TouchableOpacity style={styles.profileIcon} onPress={handleLogout}>
                    <Image source={{ uri: 'https://via.placeholder.com/30' }} style={styles.profilePlaceholder} />
                </TouchableOpacity>
            </View>
            <View style={styles.profileSection}>
                <Image source={{ uri: 'https://via.placeholder.com/80' }} style={styles.profileImage} />
                <Text style={styles.profileName}>{user.name}</Text>
                <Text style={styles.profileRole}>{user.role}</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>User Functions</Text>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.functionButton}>
                        <Text style={styles.buttonText}>Order History</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.functionButton}>
                        <Text style={styles.buttonText}>Track Order</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.functionButton}>
                        <Text style={styles.buttonText}>My Profile</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, backgroundColor: '#4CAF50' },
    backButton: { padding: 5 },
    backButtonText: { fontSize: 24, color: '#fff' },
    headerText: { fontSize: 20, fontWeight: 'bold', color: '#fff', flex: 1, textAlign: 'center' },
    profileIcon: { /* Add styles for the profile icon */ },
    profilePlaceholder: { width: 30, height: 30, borderRadius: 15 },
    profileSection: { alignItems: 'center', padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
    profileImage: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#e0f7e0', marginBottom: 10 },
    profileName: { fontSize: 18, fontWeight: 'bold', color: '#4CAF50' },
    profileRole: { fontSize: 14, color: '#4CAF50', marginBottom: 20 },
    content: { flex: 1, padding: 20 },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 15 },
    buttonContainer: {
        // You can add styles here if you want to arrange buttons differently
    },
    functionButton: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    buttonText: { fontSize: 16, fontWeight: 'bold', color: '#333' },
});

export default UserDashboardScreen;