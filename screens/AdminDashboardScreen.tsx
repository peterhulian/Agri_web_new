import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getCustomers, getTotalProducts, getTotalOrders } from '../utils/database';

// Define the type for the user object passed from LoginScreen
type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string;
    password: string;
    role: string;
};

// Define the route prop type to access the parameters
type RootStackParamList = {
    AdminDashboard: { user: Customer };
    ManageUsers: { user: Customer };
    ManageProducts: { user: Customer };
    ViewOrders: { user: Customer };
};

type AdminDashboardScreenRouteProp = RouteProp<RootStackParamList, 'AdminDashboard'>;
type AdminDashboardScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'AdminDashboard'>;

const AdminDashboardScreen: React.FC = () => {
    const route = useRoute<AdminDashboardScreenRouteProp>();
    const navigation = useNavigation<AdminDashboardScreenNavigationProp>();
    const { user } = route.params;

    // State variables
    const [totalCustomers, setTotalCustomers] = useState<number>(0);
    const [totalProducts, setTotalProducts] = useState<number>(0);
    const [totalOrders, setTotalOrders] = useState<number>(0);

    // Fetch data from the database
    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const customers = await getCustomers();
                setTotalCustomers(customers.length);

                const productsCount = await getTotalProducts();
                setTotalProducts(productsCount || 0); 
                
                const ordersCount = await getTotalOrders();
                setTotalOrders(ordersCount || 0);

            } catch (error) {
                console.error("Error fetching dashboard data:", error);
                Alert.alert("Error", "Could not load dashboard data.");
            }
        };

        fetchDashboardData();
    }, []);

    const handleBack = () => {
        navigation.goBack();
    };
    
    // Navigation Handlers
    const handleManageUsers = () => {
        navigation.navigate('ManageUsers', { user: user });
    };

    const handleManageProducts = () => {
        navigation.navigate('ManageProducts', { user: user });
    };

    const handleViewOrders = () => {
        navigation.navigate('ViewOrders', { user: user });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>Admin Dashboard</Text>
            </View>
            <View style={styles.profileSection}>
                <View style={styles.profileImage} />
                <Text style={styles.profileName}>{user.name}</Text>
                <Text style={styles.profileRole}>{user.role}</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.addSectionTitle}>Add New User</Text>
                
                <TouchableOpacity style={styles.card} onPress={handleManageUsers}>
                    <Text style={styles.cardTitle}>Manage Users</Text>
                    <Text style={styles.cardText}>Total Customers: {totalCustomers}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.card} onPress={handleManageProducts}>
                    <Text style={styles.cardTitle}>Manage Products</Text>
                    <Text style={styles.cardText}>Total Products: {totalProducts}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.card} onPress={handleViewOrders}>
                    <Text style={styles.cardTitle}>View Orders</Text>
                    <Text style={styles.cardText}>Total Orders: {totalOrders}</Text>
                </TouchableOpacity>
                
                {/* View Analytics Card Removed */}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#4CAF50',
    },
    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        flex: 1,
        textAlign: 'center',
    },
    backButton: {
        position: 'absolute',
        left: 20,
        padding: 5,
    },
    backButtonText: {
        fontSize: 24,
        color: '#fff',
    },
    profileSection: {
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    profileImage: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#e0f7e0',
        marginBottom: 10,
    },
    profileName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#4CAF50',
    },
    profileRole: {
        fontSize: 14,
        color: '#4CAF50',
        marginBottom: 20,
    },
    content: {
        flex: 1,
        padding: 20,
    },
    addSectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#666',
        marginBottom: 10,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 15,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#4CAF50',
        marginBottom: 5,
    },
    cardText: {
        fontSize: 14,
        color: '#666',
    },
});

export default AdminDashboardScreen;