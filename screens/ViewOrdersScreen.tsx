import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getOrders } from '../utils/database';

// Define Types
type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string;
    password: string;
    role: string;
};

// Type for the Order data coming from the join query
type Order = {
    id: number;
    created_at: string;
    quantity: number;
    customer: { name: string };
    product: { product_name: string };
};

type RootStackParamList = {
    AdminDashboard: { user: Customer };
    ViewOrders: { user: Customer };
};

type ViewOrdersNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ViewOrders'>;
type ViewOrdersRouteProp = RouteProp<RootStackParamList, 'ViewOrders'>;

const ViewOrdersScreen: React.FC = () => {
    const navigation = useNavigation<ViewOrdersNavigationProp>();
    const route = useRoute<ViewOrdersRouteProp>();
    const { user } = route.params;

    const [orders, setOrders] = useState<Order[]>([]);
    const [refreshing, setRefreshing] = useState<boolean>(false);

    // Fetch Orders from Supabase
    const fetchOrders = async () => {
        setRefreshing(true);
        try {
            const orderList = await getOrders();
            // Supabase returns nested objects, TS might need a cast or the query handles it
            setOrders(orderList as unknown as Order[] || []);
        } catch (error) {
            console.error("Error fetching orders:", error);
            Alert.alert("Error", "Could not load orders.");
        } finally {
            setRefreshing(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchOrders();
        }, [])
    );

    // Helper to format date (e.g., "10/25/2025")
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString();
    };

    const renderHeader = () => (
        <View style={styles.tableHeader}>
            <Text style={[styles.columnHeader, styles.idColumn]}>ORDER ID</Text>
            <Text style={[styles.columnHeader, styles.customerColumn]}>CUSTOMER</Text>
            <Text style={[styles.columnHeader, styles.itemsColumn]}>ITEMS</Text>
            <Text style={[styles.columnHeader, styles.dateColumn]}>DATE</Text>
        </View>
    );

    const renderItem = ({ item }: { item: Order }) => (
        <View style={styles.tableRow}>
            <Text style={[styles.tableCell, styles.idColumn]}>{item.id}</Text>
            {/* Handle potential nulls if a customer/product was deleted */}
            <Text style={[styles.tableCell, styles.customerColumn]}>
                {item.customer?.name || 'Unknown'}
            </Text>
            <Text style={[styles.tableCell, styles.itemsColumn]}>
                {item.product?.product_name || 'Unknown'} (x{item.quantity})
            </Text>
            <Text style={[styles.tableCell, styles.dateColumn]}>
                {formatDate(item.created_at)}
            </Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>Admin Dashboard-Orders</Text>
                <TouchableOpacity style={styles.profileIcon}>
                    <View style={styles.profilePlaceholder} />
                </TouchableOpacity>
            </View>

            {/* Profile Section */}
            <View style={styles.profileSection}>
                <View style={styles.profileImage} />
                <Text style={styles.profileName}>{user.name}</Text>
                <Text style={styles.profileRole}>{user.role}</Text>
            </View>

            {/* Content Area */}
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>View Orders</Text>
                
                {/* Orders List */}
                <View style={styles.tableContainer}>
                    {renderHeader()}
                    <FlatList
                        data={orders}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={renderItem}
                        ListEmptyComponent={<Text style={styles.emptyText}>No orders found.</Text>}
                        refreshing={refreshing}
                        onRefresh={fetchOrders}
                        contentContainerStyle={{ paddingBottom: 20 }}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    header: { flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: '#4CAF50', justifyContent: 'space-between' },
    backButton: { padding: 5 },
    backButtonText: { fontSize: 24, color: '#fff' },
    headerText: { fontSize: 18, fontWeight: 'bold', color: '#fff', flex: 1, textAlign: 'center' },
    profileIcon: {},
    profilePlaceholder: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#e0f7e0' },
    
    profileSection: { alignItems: 'center', padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
    profileImage: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#e0f7e0', marginBottom: 10 },
    profileName: { fontSize: 18, fontWeight: 'bold', color: '#4CAF50' },
    profileRole: { fontSize: 14, color: '#4CAF50', marginBottom: 20 },
    
    content: { flex: 1, padding: 20 },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 15 },
    
    tableContainer: {
        flex: 1, 
        borderWidth: 1, 
        borderColor: '#ccc', 
        borderRadius: 5, 
        overflow: 'hidden', 
        backgroundColor: '#fff',
        marginBottom: 20
    },
    tableHeader: { flexDirection: 'row', backgroundColor: '#e0e0e0', paddingVertical: 10, paddingHorizontal: 5 },
    columnHeader: { fontWeight: 'bold', color: '#333', textAlign: 'center', fontSize: 12 },
    
    tableRow: { flexDirection: 'row', paddingVertical: 15, paddingHorizontal: 5, borderBottomWidth: 1, borderBottomColor: '#eee' },
    tableCell: { textAlign: 'center', fontSize: 12, color: '#333' },
    
    // Column Widths Adjusted for "Items" and "Date"
    idColumn: { flex: 0.8, textAlign: 'center' },
    customerColumn: { flex: 1.2, textAlign: 'left', paddingLeft: 5 },
    itemsColumn: { flex: 1.5, textAlign: 'left', paddingLeft: 5 },
    dateColumn: { flex: 1, textAlign: 'center' },
    
    emptyText: { textAlign: 'center', marginTop: 20, color: '#888' },
});

export default ViewOrdersScreen;