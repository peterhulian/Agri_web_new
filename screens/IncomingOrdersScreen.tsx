import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import { getSellerIncomingOrders } from '../utils/database'; // Import the function we just made

const IncomingOrdersScreen = () => {
    const navigation = useNavigation();
    const route = useRoute<any>();
    const { user } = route.params; // Seller User Data

    const [orders, setOrders] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    const loadOrders = async () => {
        setRefreshing(true);
        if (user?.id) {
            const data = await getSellerIncomingOrders(user.id);
            // @ts-ignore
            setOrders(data || []);
        }
        setRefreshing(false);
    };

    useFocusEffect(
        useCallback(() => {
            loadOrders();
        }, [])
    );

    const renderOrder = ({ item }: { item: any }) => (
        <View style={styles.card}>
            <View style={styles.headerRow}>
                <Text style={styles.orderId}>Order #{item.id}</Text>
                <Text style={styles.date}>{new Date(item.created_at).toLocaleDateString()}</Text>
            </View>
            
            <View style={styles.row}>
                <Text style={styles.label}>Product:</Text>
                <Text style={styles.value}>{item.product?.product_name} (x{item.quantity})</Text>
            </View>

            <View style={styles.row}>
                <Text style={styles.label}>Buyer:</Text>
                <Text style={styles.value}>{item.customer?.name}</Text>
            </View>

            <View style={styles.row}>
                <Text style={styles.label}>Address:</Text>
                <Text style={styles.value}>{item.customer?.address || "No address provided"}</Text>
            </View>
            
             <View style={styles.row}>
                <Text style={styles.label}>Contact:</Text>
                <Text style={styles.value}>{item.customer?.phone}</Text>
            </View>

            <View style={styles.divider} />

            <Text style={styles.status}>Status: Waiting for Rider</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backText}>{'<'}</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Incoming Orders</Text>
                <View style={{width: 20}} />
            </View>

            <FlatList
                data={orders}
                renderItem={renderOrder}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.list}
                refreshing={refreshing}
                onRefresh={loadOrders}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>No pending orders right now.</Text>
                }
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    header: { backgroundColor: '#4CAF50', padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    backText: { fontSize: 24, color: '#fff', fontWeight: 'bold' },
    headerTitle: { fontSize: 20, color: '#fff', fontWeight: 'bold' },
    list: { padding: 20 },
    card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, elevation: 3 },
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#eee', paddingBottom: 5 },
    orderId: { fontWeight: 'bold', fontSize: 16, color: '#333' },
    date: { color: '#888', fontSize: 12 },
    row: { flexDirection: 'row', marginBottom: 5 },
    label: { fontWeight: 'bold', width: 70, color: '#555' },
    value: { flex: 1, color: '#333' },
    divider: { height: 1, backgroundColor: '#eee', marginVertical: 10 },
    status: { color: '#FF9800', fontWeight: 'bold', textAlign: 'center' },
    emptyText: { textAlign: 'center', marginTop: 30, color: '#888' }
});

export default IncomingOrdersScreen;