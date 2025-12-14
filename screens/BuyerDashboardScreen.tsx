import React, { useState, useEffect } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    TouchableOpacity, 
    FlatList, 
    TextInput,
    Image,
    ScrollView,
    StatusBar,
    ActivityIndicator
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons'; 

// --- IMPORT DATABASE FUNCTION ---
// TODO: Ensure this path points to your actual database.js file
import { getProducts } from '../utils/database'; 

// --- TYPES ---
type Product = {
    id: number;
    product_name: string;
    unit_price: number;
    stock: number;
    image_url?: string;
    category?: string;
    description?: string;
    seller_id?: any;
};

const CATEGORIES = [
    { id: '1', name: 'Veggies', color: '#E8F5E9' }, 
    { id: '2', name: 'Fruits', color: '#FFF3E0' },  
    { id: '3', name: 'Meat', color: '#FFEBEE' },    
    { id: '4', name: 'Dairy', color: '#E3F2FD' },   
];

const BuyerDashboardScreen = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    
    // Safety check for user params
    const user = route.params?.user || { name: 'Guest' };

    // --- STATE ---
    const [products, setProducts] = useState<Product[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    
    // Filter States
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    
    const [loading, setLoading] = useState(true);

    // --- 1. LOAD DATA ---
    const fetchProducts = async () => {
        setLoading(true);
        try {
            const data = await getProducts();
            
            if (data && data.length > 0) {
                setProducts(data);
                // We don't setFilteredProducts here directly anymore, 
                // the useEffect below will handle it based on current filters.
            } else {
                setProducts([]); // Ensure it's empty if DB is empty
            }
        } catch (error) {
            console.error("Failed to fetch products", error);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
        const unsubscribe = navigation.addListener('focus', () => {
            fetchProducts();
        });
        return unsubscribe;
    }, [navigation]);

    // --- 2. FILTERING LOGIC (Runs when products, search, or category changes) ---
    useEffect(() => {
        let result = products;

        // A. Filter by Category
        if (selectedCategory) {
            result = result.filter(p => 
                p.category && p.category.toLowerCase() === selectedCategory.toLowerCase()
            );
        }

        // B. Filter by Search Query
        if (searchQuery) {
            result = result.filter(p => 
                p.product_name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        setFilteredProducts(result);
    }, [products, searchQuery, selectedCategory]);

    // --- HANDLERS ---
    
    // Toggle Category: If clicking the active one, turn it off. Otherwise, turn it on.
    const handleCategoryPress = (categoryName: string) => {
        if (selectedCategory === categoryName) {
            setSelectedCategory(null); // Deselect
        } else {
            setSelectedCategory(categoryName); // Select
        }
    };

    // --- RENDERERS ---
    const renderCategory = (item: { id: string, name: string, color: string }) => {
        const isSelected = selectedCategory === item.name;

        return (
            <TouchableOpacity 
                key={item.id} 
                style={styles.catItem} 
                onPress={() => handleCategoryPress(item.name)}
            >
                {/* Add a border if selected to show active state */}
                <View style={[
                    styles.catCircle, 
                    { backgroundColor: item.color },
                    isSelected && styles.catCircleSelected 
                ]} />
                <Text style={[
                    styles.catText, 
                    isSelected && { fontWeight: 'bold', color: '#2E7D32' }
                ]}>
                    {item.name}
                </Text>
            </TouchableOpacity>
        );
    };

    const renderProductCard = ({ item }: { item: Product }) => {
        const isUrl = item.image_url?.startsWith('http');

        return (
            <TouchableOpacity style={styles.card}>
                {item.category && (
                    <View style={styles.tagContainer}>
                        <Text style={styles.tagText}>{item.category}</Text>
                    </View>
                )}

                <View style={styles.imagePlaceholder}>
                    {isUrl ? (
                        <Image 
                            source={{ uri: item.image_url }} 
                            style={styles.productImage}
                            resizeMode="contain"
                        />
                    ) : (
                        <Text style={{fontSize: 40}}>{item.image_url || '📦'}</Text>
                    )}
                </View>

                <Text style={styles.prodName} numberOfLines={1}>{item.product_name}</Text>
                
                <View style={styles.priceRow}>
                    <Text style={styles.prodPrice}>$ {item.unit_price ? item.unit_price.toFixed(2) : '0.00'}</Text>
                    <TouchableOpacity style={styles.addButton} onPress={() => console.log('Add to cart:', item.id)}>
                        <Ionicons name="add" size={20} color="white" />
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#2E7D32" />
            
            {/* HEADER */}
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={28} color="white" />
                    </TouchableOpacity>
                    
                    <View style={styles.headerTitleContainer}>
                        <Text style={styles.welcomeText}>Hello, {user.name}!</Text>
                        <Text style={styles.subWelcomeText}>What are you buying today?</Text>
                    </View>

                    <TouchableOpacity>
                         <Ionicons name="person-circle" size={35} color="white" />
                    </TouchableOpacity>
                </View>

                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color="#999" style={{marginRight: 10}} />
                    <TextInput 
                        placeholder="Search products..." 
                        placeholderTextColor="#999"
                        style={styles.searchInput}
                        value={searchQuery}
                        onChangeText={setSearchQuery} // Directly update state
                    />
                </View>
            </View>

            {/* MAIN CONTENT */}
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                
                {/* Categories */}
                <Text style={styles.sectionTitle}>Categories</Text>
                <View style={styles.categoriesRow}>
                    {CATEGORIES.map(renderCategory)}
                </View>

                {/* Popular Deals */}
                <View style={{flexDirection: 'row', justifyContent:'space-between', alignItems:'center'}}>
                    <Text style={styles.sectionTitle}>
                        {selectedCategory ? `${selectedCategory} Deals` : 'Popular Deals'}
                    </Text>
                    {/* Reset Filter Button (Optional: only shows if a category is selected) */}
                    {selectedCategory && (
                        <TouchableOpacity onPress={() => setSelectedCategory(null)}>
                            <Text style={{color: '#2E7D32', fontSize: 12}}>Show All</Text>
                        </TouchableOpacity>
                    )}
                </View>
                
                {loading ? (
                    <ActivityIndicator size="large" color="#2E7D32" style={{marginTop: 20}} />
                ) : (
                    <FlatList
                        data={filteredProducts}
                        renderItem={renderProductCard}
                        keyExtractor={(item) => item.id.toString()}
                        numColumns={2}
                        columnWrapperStyle={styles.columnWrapper}
                        scrollEnabled={false} 
                        ListEmptyComponent={
                            <View style={{alignItems: 'center', marginTop: 30}}>
                                <Ionicons name="basket-outline" size={50} color="#ccc" />
                                <Text style={{textAlign:'center', marginTop: 10, color:'#999'}}>
                                    {searchQuery || selectedCategory 
                                        ? "No products match your search/category."
                                        : "No products available yet."}
                                </Text>
                            </View>
                        }
                    />
                )}
            </ScrollView>

            {/* BOTTOM NAV */}
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem}>
                    <Ionicons name="home" size={24} color="#2E7D32" />
                    <Text style={[styles.navText, { color: '#2E7D32' }]}>Home</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.navItem} onPress={() => console.log("Orders")}>
                    <Ionicons name="document-text-outline" size={24} color="#999" />
                    <Text style={styles.navText}>Orders</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={() => console.log("Cart")}>
                    <Ionicons name="basket-outline" size={24} color="#999" />
                    <Text style={styles.navText}>Cart</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={() => console.log("Profile")}>
                    <Ionicons name="person-outline" size={24} color="#999" />
                    <Text style={styles.navText}>Profile</Text>
                </TouchableOpacity>
            </View>

        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f9f9f9' },
    
    // Header Styles
    header: {
        backgroundColor: '#2E7D32',
        paddingTop: 50, 
        paddingHorizontal: 20,
        paddingBottom: 25,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    headerTitleContainer: { flex: 1, marginLeft: 15 },
    welcomeText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
    subWelcomeText: { color: '#E8F5E9', fontSize: 14 },
    
    searchContainer: {
        backgroundColor: 'white',
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        height: 45,
    },
    searchInput: { flex: 1, color: '#333' },

    // Content Styles
    content: { padding: 20, paddingBottom: 80 }, 
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15, marginTop: 5 },
    
    // Categories
    categoriesRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    catItem: { alignItems: 'center' },
    catCircle: { width: 55, height: 55, borderRadius: 27.5, marginBottom: 8 },
    catCircleSelected: { borderWidth: 2, borderColor: '#2E7D32' }, // New style for active category
    catText: { fontSize: 12, color: '#555' },

    // Product Grid
    columnWrapper: { justifyContent: 'space-between' },
    card: {
        backgroundColor: 'white',
        width: '48%',
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
    },
    tagContainer: {
        backgroundColor: '#2E7D32',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
        alignSelf: 'flex-start',
        marginBottom: 10,
    },
    tagText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
    imagePlaceholder: {
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: 10,
        marginBottom: 10,
        overflow: 'hidden' 
    },
    productImage: {
        width: '100%',
        height: '100%',
    },
    prodName: { fontSize: 14, fontWeight: 'bold', color: '#333', marginBottom: 5 },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    prodPrice: { fontSize: 16, fontWeight: 'bold', color: '#2E7D32' },
    addButton: {
        backgroundColor: '#2E7D32',
        width: 30,
        height: 30,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },

    // Bottom Navigation
    bottomNav: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'white',
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: '#eee',
        elevation: 10,
    },
    navItem: { alignItems: 'center' },
    navText: { fontSize: 10, color: '#999', marginTop: 3 },
});

export default BuyerDashboardScreen;