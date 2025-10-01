// screens/RiderDashboardScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, FlatList } from 'react-native';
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

// Define the Delivery type
type Delivery = {
    id: string;
    orderId: string;
    destination: string;
    status: string;
};

// Define the navigation and route parameters
type RootStackParamList = {
    RiderDashboard: { user: Customer };
    Welcome: undefined;
};

type RiderDashboardScreenRouteProp = RouteProp<RootStackParamList, 'RiderDashboard'>;
type RiderDashboardScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const mockDeliveries: Delivery[] = [
    { id: '1', orderId: '101', destination: '123 Farm Rd, Greenville', status: 'Pending' },
    { id: '2', orderId: '102', destination: '456 Elm St, Metropolis', status: 'Picked Up' },
    { id: '3', orderId: '103', destination: '789 Oak Ave, Smallville', status: 'Delivered' },
    { id: '4', orderId: '104', destination: '101 Pine Ln, Springfield', status: 'Pending' },
];

const RiderDashboardScreen: React.FC = () => {
    const navigation = useNavigation<RiderDashboardScreenNavigationProp>();
    const route = useRoute<RiderDashboardScreenRouteProp>();
    const { user } = route.params;

    // Helper function to get the correct style based on status
    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Pending':
                return styles.statusPending;
            case 'Picked Up':
                return styles.statusPickedUp;
            case 'Delivered':
                return styles.statusDelivered;
            default:
                return {};
        }
    };

    const renderDeliveryItem = ({ item }: { item: Delivery }) => (
        <View style={styles.deliveryItem}>
            <View style={styles.deliveryInfo}>
                <Text style={styles.orderIdText}>Order ID: {item.orderId}</Text>
                <Text style={styles.destinationText}>To: {item.destination}</Text>
            </View>
            <View style={styles.deliveryActions}>
                <Text style={[styles.statusText, getStatusStyle(item.status)]}>{item.status}</Text>
                <TouchableOpacity style={styles.viewDetailsButton}>
                    <Text style={styles.viewDetailsText}>View Details</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>Rider Dashboard</Text>
                <TouchableOpacity style={styles.profileIcon}>
                    <Image source={{ uri: 'https://via.placeholder.com/30' }} style={styles.profilePlaceholder} />
                </TouchableOpacity>
            </View>
            <View style={styles.profileSection}>
                <Image source={{ uri: 'https://via.placeholder.com/80' }} style={styles.profileImage} />
                <Text style={styles.profileName}>{user.name}</Text>
                <Text style={styles.profileRole}>{user.role}</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>Assigned Deliveries</Text>
                <Text style={styles.subtitle}>
                    Choose an action below to manage your assigned deliveries.
                </Text>
                <FlatList
                    data={mockDeliveries}
                    renderItem={renderDeliveryItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContainer}
                />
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
    sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 5 },
    subtitle: { fontSize: 14, color: '#666', marginBottom: 20 },
    listContainer: { paddingBottom: 20 },
    deliveryItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    deliveryInfo: { flex: 1 },
    orderIdText: { fontSize: 16, fontWeight: 'bold', color: '#333' },
    destinationText: { fontSize: 14, color: '#666' },
    deliveryActions: { flexDirection: 'row', alignItems: 'center' },
    statusText: {
        fontSize: 12,
        fontWeight: 'bold',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 5,
        textAlign: 'center',
    },
    // Styles for each status
    statusPending: { color: '#FF9800', backgroundColor: '#FFF3E0' },
    statusPickedUp: { color: '#2196F3', backgroundColor: '#E3F2FD' },
    statusDelivered: { color: '#4CAF50', backgroundColor: '#E8F5E9' },
    viewDetailsButton: {
        backgroundColor: '#4CAF50',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 5,
        marginLeft: 10,
    },
    viewDetailsText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
});

export default RiderDashboardScreen;