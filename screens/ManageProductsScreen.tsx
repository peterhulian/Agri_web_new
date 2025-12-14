import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getProducts, deleteProduct } from '../utils/database';

// Define Types
type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string;
    password: string;
    role: string;
};

type Product = {
    id: number;
    product_name: string;
    unit_price: number;
    description: string;
};

type RootStackParamList = {
    AdminDashboard: { user: Customer };
    ManageProducts: { user: Customer };
};

type ManageProductsNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ManageProducts'>;
type ManageProductsRouteProp = RouteProp<RootStackParamList, 'ManageProducts'>;

const ManageProductsScreen: React.FC = () => {
    const navigation = useNavigation<ManageProductsNavigationProp>();
    const route = useRoute<ManageProductsRouteProp>();
    const { user } = route.params;

    const [products, setProducts] = useState<Product[]>([]);
    const [refreshing, setRefreshing] = useState<boolean>(false);

    // Fetch Products from Supabase
    const fetchProducts = async () => {
        setRefreshing(true);
        try {
            const productList = await getProducts();
            setProducts(productList || []);
        } catch (error) {
            console.error("Error fetching products:", error);
            Alert.alert("Error", "Could not load products.");
        } finally {
            setRefreshing(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchProducts();
        }, [])
    );

    const handleDeleteProduct = (id: number) => {
        Alert.alert(
            "Confirm Delete",
            "Are you sure you want to delete this product?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await deleteProduct(id);
                            fetchProducts(); // Refresh list
                            Alert.alert("Success", "Product deleted.");
                        } catch (error) {
                            Alert.alert("Error", "Failed to delete product.");
                        }
                    },
                },
            ]
        );
    };

    const renderHeader = () => (
        <View style={styles.tableHeader}>
            <Text style={[styles.columnHeader, styles.nameColumn]}>PRODUCT</Text>
            <Text style={[styles.columnHeader, styles.priceColumn]}>PRICE</Text>
            <Text style={[styles.columnHeader, styles.actionsColumn]}>ACTIONS</Text>
        </View>
    );

    const renderItem = ({ item }: { item: Product }) => (
        <View style={styles.tableRow}>
            <Text style={[styles.tableCell, styles.nameCell]}>{item.product_name}</Text>
            <Text style={[styles.tableCell, styles.priceCell]}>${item.unit_price}</Text>
            
            <View style={[styles.tableCell, styles.actionsCell]}>
                <TouchableOpacity onPress={() => Alert.alert("Info", "Edit feature coming soon!")}>
                    <Text style={styles.editAction}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDeleteProduct(item.id)}>
                    <Text style={styles.removeAction}>Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header with Back Button */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>Admin Dashboard-Products</Text>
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
                <Text style={styles.sectionTitle}>Product Management</Text>
                
                {/* Product List */}
                <View style={styles.tableContainer}>
                    {renderHeader()}
                    <FlatList
                        data={products}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={renderItem}
                        ListEmptyComponent={<Text style={styles.emptyText}>No products found.</Text>}
                        refreshing={refreshing}
                        onRefresh={fetchProducts}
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
    columnHeader: { fontWeight: 'bold', color: '#333', textAlign: 'center' },
    
    tableRow: { flexDirection: 'row', paddingVertical: 15, paddingHorizontal: 5, borderBottomWidth: 1, borderBottomColor: '#eee' },
    tableCell: { flex: 1, textAlign: 'center', fontSize: 14 },
    
    // Column Widths
    nameColumn: { flex: 2, textAlign: 'left', paddingLeft: 10 },
    priceColumn: { flex: 1, textAlign: 'center' },
    actionsColumn: { flex: 1.5, textAlign: 'center' },
    
    nameCell: { flex: 2, textAlign: 'left', paddingLeft: 10 },
    priceCell: { flex: 1, textAlign: 'center' },
    actionsCell: { flex: 1.5, flexDirection: 'row', justifyContent: 'space-around' },
    
    editAction: { color: '#4CAF50', fontWeight: 'bold' },
    removeAction: { color: '#E53935', fontWeight: 'bold' },
    emptyText: { textAlign: 'center', marginTop: 20, color: '#888' },
});

export default ManageProductsScreen;