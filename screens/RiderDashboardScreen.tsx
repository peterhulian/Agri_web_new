import React, { useState, useCallback } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    TouchableOpacity, 
    Alert, 
    Image, 
    FlatList 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getActiveOrders } from '../utils/database'; // Import the new function

// Define the Customer type
type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string;
    password: string;
    role: string;
};

// Define the Order type matching your Database Structure
type Order = {
    id: number;
    status: string;
    customer: { name: string; address?: string };
    product: { product_name: string };
};

type RootStackParamList = {
    RiderDashboard: { user: Customer };
    Welcome: undefined;
};

type RiderDashboardScreenRouteProp = RouteProp<RootStackParamList, 'RiderDashboard'>;
type RiderDashboardScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const RiderDashboardScreen: React.FC = () => {
    const navigation = useNavigation<RiderDashboardScreenNavigationProp>();
    const route = useRoute<RiderDashboardScreenRouteProp>();
    const { user } = route.params;

    // State to store real orders
    const [orders, setOrders] = useState<Order[]>([]);
    const [refreshing, setRefreshing] = useState(false);

    // Function to fetch data from Supabase
    const fetchOrders = async () => {
        setRefreshing(true);
        try {
            const data = await getActiveOrders();
            // @ts-ignore
            setOrders(data || []);
        } catch (error) {
            console.error(error);
            Alert.alert("Error", "Could not load orders");
        } finally {
            setRefreshing(false);
        }
    };

    // Auto-refresh when screen loads
    useFocusEffect(
        useCallback(() => {
            fetchOrders();
        }, [])
    );

    // Helper function to get the correct style based on status
    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Pending':
                return styles.statusPending;
            case 'Picked Up':
                return styles.statusPickedUp;
            default:
                return {};
        }
    };

    const renderDeliveryItem = ({ item }: { item: Order }) => {
        // Fallback if address is empty
        const destination = item.customer?.address || item.customer?.name || "Unknown Location";

        return (
            <View style={styles.deliveryItem}>
                <View style={styles.deliveryInfo}>
                    <Text style={styles.orderIdText}>Order ID: {item.id}</Text>
                    {/* Added Product Name so rider knows what they are carrying */}
                    <Text style={{fontSize: 12, color: '#444', marginBottom: 2}}>
                        Item: {item.product?.product_name}
                    </Text>
                    <Text style={styles.destinationText}>To: {destination}</Text>
                </View>
                <View style={styles.deliveryActions}>
                    <Text style={[styles.statusText, getStatusStyle(item.status)]}>
                        {item.status}
                    </Text>
                    <TouchableOpacity style={styles.viewDetailsButton}>
                        <Text style={styles.viewDetailsText}>View Details</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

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
                    data={orders}
                    renderItem={renderDeliveryItem}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.listContainer}
                    refreshing={refreshing}
                    onRefresh={fetchOrders}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>No pending deliveries.</Text>
                    }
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
    profilePlaceholder: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#e0f7e0' },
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
    emptyText: { textAlign: 'center', marginTop: 20, color: '#888' },
});

export default RiderDashboardScreen;