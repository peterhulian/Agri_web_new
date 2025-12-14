import React, { useState, useCallback } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    TouchableOpacity, 
    ScrollView, 
    FlatList,
    Alert,
    Modal,
    TextInput,
    KeyboardAvoidingView,
    Platform,
    TouchableWithoutFeedback,
    Keyboard
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import { getSellerStats, getSellerListings, addSellerProduct, updateSellerProduct, deleteProduct } from '../utils/database';

// Define Types
type Product = {
    id: number;
    product_name: string;
    unit_price: number;
    stock: number;
    image_url?: string;
    category?: string;
    description?: string;
};

type StatData = {
    revenue: number;
    fulfillmentRate: number;
    incomingOrders: number;
    topProducts: { name: string; sold: number; earnings: number }[];
};

const CATEGORIES = ['Vegetables', 'Fruits', 'Dairy', 'Pantry', 'Bakery'];

const SellerDashboardScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { user } = route.params;

    // Dashboard State
    const [stats, setStats] = useState<StatData>({
        revenue: 0,
        fulfillmentRate: 0,
        incomingOrders: 0,
        topProducts: []
    });
    const [myListings, setMyListings] = useState<Product[]>([]);
    const [refreshing, setRefreshing] = useState(false);

    // Modal Form State
    const [modalVisible, setModalVisible] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    const [prodName, setProdName] = useState('');
    const [prodEmoji, setProdEmoji] = useState('');
    const [prodPrice, setProdPrice] = useState('');
    const [prodStock, setProdStock] = useState('');
    const [prodCategory, setProdCategory] = useState('');
    const [prodDesc, setProdDesc] = useState('');

    // Fetch Data
    const loadDashboard = async () => {
        setRefreshing(true);
        if (user?.id) {
            try {
                const dashboardStats = await getSellerStats(user.id);
                // @ts-ignore
                setStats(dashboardStats);

                const products = await getSellerListings(user.id);
                // @ts-ignore
                setMyListings(products || []);
            } catch (error) {
                console.error("Error loading dashboard:", error);
            }
        }
        setRefreshing(false);
    };

    useFocusEffect(
        useCallback(() => {
            loadDashboard();
        }, [])
    );

    // --- HANDLERS ---

    const handleOpenAddModal = () => {
        setEditingProduct(null);
        setProdName('');
        setProdEmoji('');
        setProdPrice('');
        setProdStock('');
        setProdCategory('');
        setProdDesc('');
        setModalVisible(true);
    };

    const handleEdit = (item: Product) => {
        setEditingProduct(item);
        setProdName(item.product_name);
        setProdEmoji(item.image_url || '');
        setProdPrice(item.unit_price.toString());
        setProdStock(item.stock.toString());
        setProdCategory(item.category || '');
        setProdDesc(item.description || '');
        setModalVisible(true);
    };

    const handleSubmitProduct = async () => {
        if (!prodName || !prodPrice || !prodStock || !prodCategory) {
            Alert.alert("Error", "Please fill in all required fields.");
            return;
        }

        try {
            if (editingProduct) {
                // --- UPDATE EXISTING PRODUCT ---
                await updateSellerProduct(editingProduct.id, {
                    product_name: prodName,
                    unit_price: parseFloat(prodPrice),
                    description: prodDesc,
                    stock: parseInt(prodStock),
                    image_url: prodEmoji || '📦',
                    category: prodCategory
                });
                Alert.alert("Success", "Product updated successfully!");
            } else {
                // --- ADD NEW PRODUCT ---
                await addSellerProduct(
                    prodName, 
                    prodPrice, 
                    prodDesc, 
                    user.id, 
                    prodStock, 
                    prodEmoji || '📦', 
                    prodCategory
                );
                Alert.alert("Success", "Product added successfully!");
            }
            
            setModalVisible(false);
            loadDashboard();
        } catch (error) {
            Alert.alert("Error", "Operation failed. Please try again.");
            console.error(error);
        }
    };

    const handleDelete = (id: number) => {
        Alert.alert(
            "Confirm Delete",
            "Are you sure you want to remove this listing?",
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Delete", 
                    style: "destructive", 
                    onPress: async () => {
                        await deleteProduct(id);
                        loadDashboard();
                    }
                }
            ]
        );
    };

    // --- RENDERERS ---

    const renderListingItem = ({ item }: { item: Product }) => (
        <View style={styles.listingCard}>
            <View style={styles.listingImagePlaceholder}>
                <Text style={{fontSize: 24}}>{item.image_url || '📦'}</Text>
            </View>
            <View style={styles.listingInfo}>
                <Text style={styles.listingTitle}>{item.product_name}</Text>
                <Text style={styles.listingPrice}>${item.unit_price.toFixed(2)}</Text>
                <Text style={styles.listingStock}>Stock: {item.stock || 0}</Text>
            </View>
            <View style={styles.listingActions}>
                <TouchableOpacity style={styles.iconButtonBlue} onPress={() => handleEdit(item)}>
                    <Text style={styles.iconText}>✎</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconButtonRed} onPress={() => handleDelete(item.id)}>
                    <Text style={styles.iconText}>🗑</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    const renderTopProduct = (item: any, index: number) => (
        <View key={index} style={styles.topProductRow}>
            <Text style={styles.tpName}>{item.name}</Text>
            <Text style={styles.tpSold}>{item.sold}</Text>
            <Text style={styles.tpEarnings}>${item.earnings}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backText}>{'<'}</Text>
                </TouchableOpacity>
                <View>
                    <Text style={styles.headerTitle}>My Store Dashboard</Text>
                    <Text style={styles.headerSubtitle}>{user.name}'s Shop</Text>
                </View>
                <TouchableOpacity>
                     <View style={styles.profilePlaceholderHeader} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Stats */}
                <Text style={styles.sectionHeader}>Overview</Text>
                <View style={styles.statsRow}>
                    
                    {/* UPDATED: Total Revenue Button */}
                    <TouchableOpacity 
                        style={styles.statCard}
                        onPress={() => navigation.navigate('Analytics', { stats: stats, user: user })}
                    >
                        <Text style={styles.statLabel}>Total Revenue</Text>
                        <Text style={styles.statValueGreen}>${stats.revenue.toFixed(2)}</Text>
                    </TouchableOpacity>

                    {/* UPDATED: Fulfillment Rate Button */}
                    <TouchableOpacity 
                        style={styles.statCard}
                        onPress={() => navigation.navigate('Analytics', { stats: stats, user: user })}
                    >
                        <Text style={styles.statLabel}>Fulfillment Rate</Text>
                        <View style={styles.fulfillmentRow}>
                            <View style={styles.circle}>
                                <View style={styles.innerCircle} />
                            </View>
                            <Text style={styles.statValueSmall}>{stats.fulfillmentRate}%</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Incoming Orders */}
                <TouchableOpacity 
                    style={styles.alertCard} 
                    onPress={() => navigation.navigate('IncomingOrders', { user })}
                >
                    <View style={styles.alertIcon} />
                    <View style={styles.alertTextContainer}>
                        <Text style={styles.alertTitle}>Incoming Orders</Text>
                        <Text style={styles.alertSubtitle}>{stats.incomingOrders} Orders to Pack</Text>
                    </View>
                    <Text style={styles.chevron}>{'>'}</Text>
                </TouchableOpacity>

                {/* Top Selling */}
                <View style={styles.sectionCard}>
                    <Text style={styles.cardHeader}>Top Selling Products</Text>
                    <View style={styles.tableHeader}>
                        <Text style={[styles.th, { flex: 2 }]}>PRODUCT</Text>
                        <Text style={[styles.th, { flex: 1, textAlign: 'center' }]}>SOLD</Text>
                        <Text style={[styles.th, { flex: 1, textAlign: 'right' }]}>EARNINGS</Text>
                    </View>
                    {stats.topProducts.length > 0 ? (
                        stats.topProducts.map(renderTopProduct)
                    ) : (
                        <Text style={styles.emptyText}>No sales data yet.</Text>
                    )}
                </View>

                {/* My Listings */}
                <View style={styles.listingsHeaderRow}>
                    <Text style={styles.sectionHeader}>My Listings</Text>
                    <TouchableOpacity style={styles.addNewButton} onPress={handleOpenAddModal}>
                        <Text style={styles.addNewText}>+ Add New</Text>
                    </TouchableOpacity>
                </View>

                <FlatList
                    data={myListings}
                    renderItem={renderListingItem}
                    keyExtractor={(item) => item.id.toString()}
                    scrollEnabled={false}
                    ListEmptyComponent={<Text style={styles.emptyText}>You haven't added any products.</Text>}
                />
            </ScrollView>

            {/* --- ADD / EDIT PRODUCT MODAL --- */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <View style={styles.modalOverlay}>
                        <KeyboardAvoidingView 
                            behavior={Platform.OS === "ios" ? "padding" : "height"}
                            style={styles.modalContainer}
                        >
                            <View style={styles.modalHeader}>
                                <TouchableOpacity onPress={() => setModalVisible(false)}>
                                    <Text style={styles.modalBackText}>{'<'}</Text>
                                </TouchableOpacity>
                                {/* Dynamic Title */}
                                <Text style={styles.modalTitle}>
                                    {editingProduct ? "Edit Product" : "Add New Product"}
                                </Text>
                                <View style={{width: 20}} />
                            </View>

                            <ScrollView style={styles.modalForm}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Product Name"
                                    value={prodName}
                                    onChangeText={setProdName}
                                />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Emoji (e.g., 🍎)"
                                    value={prodEmoji}
                                    onChangeText={setProdEmoji}
                                    maxLength={2} 
                                />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Price (0.00)"
                                    value={prodPrice}
                                    onChangeText={setProdPrice}
                                    keyboardType="numeric"
                                />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Stock Quantity"
                                    value={prodStock}
                                    onChangeText={setProdStock}
                                    keyboardType="number-pad"
                                />
                                
                                <Text style={styles.label}>Select Category:</Text>
                                <View style={styles.categoryContainer}>
                                    {CATEGORIES.map((cat) => (
                                        <TouchableOpacity 
                                            key={cat} 
                                            style={[styles.catChip, prodCategory === cat && styles.catChipActive]}
                                            onPress={() => setProdCategory(cat)}
                                        >
                                            <Text style={[styles.catText, prodCategory === cat && styles.catTextActive]}>
                                                {cat}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>

                                <TextInput
                                    style={[styles.input, styles.textArea]}
                                    placeholder="Description"
                                    value={prodDesc}
                                    onChangeText={setProdDesc}
                                    multiline
                                    numberOfLines={4}
                                />

                                <TouchableOpacity style={styles.submitButton} onPress={handleSubmitProduct}>
                                    {/* Dynamic Button Text */}
                                    <Text style={styles.submitButtonText}>
                                        {editingProduct ? "Save Changes" : "Add Product"}
                                    </Text>
                                </TouchableOpacity>
                                <View style={{height: 40}} /> 
                            </ScrollView>
                        </KeyboardAvoidingView>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa' },
    
    header: { backgroundColor: '#2E7D32', padding: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    backText: { fontSize: 24, color: '#fff', fontWeight: 'bold' },
    headerTitle: { fontSize: 18, color: '#fff', fontWeight: 'bold' },
    headerSubtitle: { fontSize: 12, color: '#e8f5e9' },
    profilePlaceholderHeader: { width: 35, height: 35, borderRadius: 17.5, backgroundColor: '#fff', opacity: 0.3 },

    content: { padding: 20 },
    sectionHeader: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10 },

    statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
    statCard: { backgroundColor: '#fff', borderRadius: 12, padding: 15, width: '48%', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 },
    statLabel: { fontSize: 12, color: '#888', marginBottom: 5 },
    statValueGreen: { fontSize: 24, fontWeight: 'bold', color: '#2E7D32' },
    statValueSmall: { fontSize: 18, fontWeight: 'bold', color: '#333', marginLeft: 10 },
    fulfillmentRow: { flexDirection: 'row', alignItems: 'center' },
    circle: { width: 40, height: 40, borderRadius: 20, borderWidth: 4, borderColor: '#2E7D32', justifyContent: 'center', alignItems: 'center' },
    innerCircle: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#fff' },

    alertCard: { backgroundColor: '#fff', borderRadius: 12, padding: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 20, elevation: 2 },
    alertIcon: { width: 40, height: 40, backgroundColor: '#FFF3E0', borderRadius: 8, marginRight: 15 },
    alertTextContainer: { flex: 1 },
    alertTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
    alertSubtitle: { fontSize: 12, color: '#D32F2F', fontWeight: 'bold' },
    chevron: { fontSize: 18, color: '#ccc' },

    sectionCard: { backgroundColor: '#fff', borderRadius: 12, padding: 15, marginBottom: 20, elevation: 2 },
    cardHeader: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 10 },
    tableHeader: { flexDirection: 'row', marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#eee', paddingBottom: 5 },
    th: { fontSize: 10, color: '#888', fontWeight: 'bold' },
    topProductRow: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f5f5f5' },
    tpName: { flex: 2, fontSize: 14, color: '#333' },
    tpSold: { flex: 1, fontSize: 14, color: '#333', textAlign: 'center' },
    tpEarnings: { flex: 1, fontSize: 14, color: '#2E7D32', textAlign: 'right', fontWeight: 'bold' },

    listingsHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
    addNewButton: { backgroundColor: '#2E7D32', paddingHorizontal: 15, paddingVertical: 6, borderRadius: 20 },
    addNewText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
    
    listingCard: { backgroundColor: '#fff', borderRadius: 12, padding: 10, flexDirection: 'row', alignItems: 'center', marginBottom: 10, elevation: 2 },
    listingImagePlaceholder: { width: 50, height: 50, backgroundColor: '#f0f0f0', borderRadius: 8, marginRight: 15, justifyContent:'center', alignItems:'center' },
    listingInfo: { flex: 1 },
    listingTitle: { fontSize: 14, fontWeight: 'bold', color: '#333' },
    listingPrice: { fontSize: 14, color: '#2E7D32', fontWeight: 'bold' },
    listingStock: { fontSize: 11, color: '#888' },
    listingActions: { flexDirection: 'row', gap: 10 },
    iconButtonBlue: { width: 30, height: 30, backgroundColor: '#E3F2FD', borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
    iconButtonRed: { width: 30, height: 30, backgroundColor: '#FFEBEE', borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
    iconText: { fontSize: 14 },
    emptyText: { textAlign: 'center', color: '#999', marginVertical: 10, fontSize: 12 },

    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center' },
    modalContainer: { margin: 20, backgroundColor: 'white', borderRadius: 20, overflow: 'hidden', maxHeight: '80%' },
    modalHeader: { backgroundColor: '#2E7D32', padding: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    modalTitle: { color: 'white', fontSize: 18, fontWeight: 'bold' },
    modalBackText: { color: 'white', fontSize: 24, fontWeight: 'bold' },
    modalForm: { padding: 20 },
    input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 15, fontSize: 16 },
    textArea: { height: 100, textAlignVertical: 'top' },
    label: { marginBottom: 8, color: '#666', fontWeight: 'bold' },
    categoryContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 15 },
    catChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: '#f0f0f0', borderWidth: 1, borderColor: '#ddd' },
    catChipActive: { backgroundColor: '#2E7D32', borderColor: '#2E7D32' },
    catText: { color: '#666', fontSize: 12 },
    catTextActive: { color: 'white', fontWeight: 'bold' },
    submitButton: { backgroundColor: '#2E7D32', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
    submitButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});

export default SellerDashboardScreen;