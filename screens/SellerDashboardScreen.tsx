import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const SellerDashboardScreen = () => {
    const navigation = useNavigation();

    const handleAddProduct = () => {
        Alert.alert("Action", "Navigate to Add Product Screen");
    };

    const handleMyListings = () => {
        Alert.alert("Action", "Navigate to My Listings Screen");
    };

    const handleIncomingOrders = () => {
        Alert.alert("Action", "Navigate to Incoming Orders Screen");
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>{'<'}</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Seller Dashboard</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.welcomeText}>Welcome, Seller!</Text>
                <Text style={styles.subtitle}>Manage your products and view orders here.</Text>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.card} onPress={handleAddProduct}>
                        <Text style={styles.cardTitle}>Add Product</Text>
                        <Image 
                            source={{ uri: 'https://via.placeholder.com/60/D2B48C/ffffff?text=Box' }} 
                            style={styles.icon}
                        />
                        <Text style={styles.cardDescription}>Add a new item to your shop.</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.card} onPress={handleMyListings}>
                        <Text style={styles.cardTitle}>My Listings</Text>
                        <Image 
                            source={{ uri: 'https://via.placeholder.com/60/ADD8E6/ffffff?text=List' }}
                            style={styles.icon}
                        />
                        <Text style={styles.cardDescription}>View and edit your products.</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.card} onPress={handleIncomingOrders}>
                        <Text style={styles.cardTitle}>Incoming Orders</Text>
                        <Image 
                            source={{ uri: 'https://via.placeholder.com/60/90EE90/ffffff?text=Cart' }}
                            style={styles.icon}
                        />
                        <Text style={styles.cardDescription}>Track and fulfill your orders.</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        backgroundColor: '#4CAF50',
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    backButton: {
        padding: 5,
    },
    backButtonText: {
        fontSize: 28,
        color: '#fff',
        fontWeight: 'bold',
    },
    headerTitle: {
        fontSize: 20,
        color: '#fff',
        fontWeight: 'bold',
    },
    content: {
        padding: 20,
    },
    welcomeText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 25,
    },
    buttonContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    card: {
        backgroundColor: '#fff',
        width: '48%',
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 15,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2E7D32',
        marginBottom: 15,
        textAlign: 'center',
    },
    icon: {
        width: 60,
        height: 60,
        marginBottom: 15,
        resizeMode: 'contain',
    },
    cardDescription: {
        fontSize: 12,
        color: '#888',
        textAlign: 'center',
    },
});

export default SellerDashboardScreen;