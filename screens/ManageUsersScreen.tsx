// screens/ManageUsersScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getCustomers, removeCustomer } from '../utils/database';

type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string;
    password: string;
    role: string;
};

// Add EditUser to the list of screens
type RootStackParamList = {
    AdminDashboard: undefined;
    ManageUsers: undefined;
    EditUser: { customer: Customer };
};

type ManageUsersScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ManageUsers'>;

const ManageUsersScreen: React.FC = () => {
    const navigation = useNavigation<ManageUsersScreenNavigationProp>();
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [refreshing, setRefreshing] = useState<boolean>(false);

    const fetchCustomers = async () => {
        setRefreshing(true);
        try {
            const customerList = await getCustomers();
            setCustomers(customerList);
        } catch (error) {
            console.error("Error fetching customers:", error);
            Alert.alert("Error", "Could not load customer data.");
        } finally {
            setRefreshing(false);
        }
    };

    // Use useFocusEffect to refresh data whenever the screen is focused
    useFocusEffect(
        React.useCallback(() => {
            fetchCustomers();
        }, [])
    );

    const handleRemoveCustomer = async (id: number) => {
        Alert.alert(
            "Confirm Removal",
            "Are you sure you want to remove this customer?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Remove",
                    onPress: async () => {
                        try {
                            await removeCustomer(id);
                            fetchCustomers();
                            Alert.alert("Success", "Customer has been removed.");
                        } catch (error) {
                            console.error("Error removing customer:", error);
                            Alert.alert("Error", "Failed to remove customer.");
                        }
                    },
                },
            ]
        );
    };

    const handleEditCustomer = (customer: Customer) => {
        // Navigate to the new EditUser screen, passing the customer object
        navigation.navigate('EditUser', { customer });
    };

    const renderHeader = () => (
        <View style={styles.tableHeader}>
            <Text style={[styles.columnHeader, styles.nameColumn]}>NAME</Text>
            <Text style={[styles.columnHeader, styles.roleColumn]}>ROLE</Text>
            <Text style={[styles.columnHeader, styles.statusColumn]}>STATUS</Text>
            <Text style={[styles.columnHeader, styles.actionsColumn]}>ACTIONS</Text>
        </View>
    );

    const renderItem = ({ item }: { item: Customer }) => (
        <View style={styles.tableRow}>
            <Text style={[styles.tableCell, styles.nameCell]}>{item.name}</Text>
            <Text style={[styles.tableCell, styles.roleCell]}>{item.role}</Text>
            <View style={[styles.tableCell, styles.statusCell]}>
                <Text style={styles.statusActive}>Active</Text>
            </View>
            <View style={[styles.tableCell, styles.actionsCell]}>
                <TouchableOpacity onPress={() => handleEditCustomer(item)}>
                    <Text style={styles.editAction}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleRemoveCustomer(item.id)}>
                    <Text style={styles.removeAction}>Remove</Text>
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
                <Text style={styles.headerText}>Admin Dashboard-User</Text>
                <TouchableOpacity style={styles.profileIcon}>
                    <View style={styles.profilePlaceholder} />
                </TouchableOpacity>
            </View>
            <View style={styles.profileSection}>
                <View style={styles.profileImage} />
                <Text style={styles.profileName}>Prince Sambaan</Text>
                <Text style={styles.profileRole}>Admin</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>User Management</Text>
                <TouchableOpacity style={styles.addButton}>
                    <Text style={styles.addButtonText}>Add New User</Text>
                </TouchableOpacity>
                <View style={styles.tableContainer}>
                    {renderHeader()}
                    <FlatList
                        data={customers}
                        keyExtractor={item => item.id.toString()}
                        renderItem={renderItem}
                        ListEmptyComponent={<Text style={styles.emptyText}>No customers found.</Text>}
                        onRefresh={fetchCustomers}
                        refreshing={refreshing}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    header: { flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: '#4CAF50', justifyContent: 'space-between' },
    backButton: { padding: 5, left: 0 },
    backButtonText: { fontSize: 24, color: '#fff' },
    headerText: { fontSize: 20, fontWeight: 'bold', color: '#fff', flex: 1, textAlign: 'center' },
    profileIcon: { /* Add styles for the profile icon */ },
    profilePlaceholder: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#e0f7e0' },
    profileSection: { alignItems: 'center', padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
    profileImage: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#e0f7e0', marginBottom: 10 },
    profileName: { fontSize: 18, fontWeight: 'bold', color: '#4CAF50' },
    profileRole: { fontSize: 14, color: '#4CAF50', marginBottom: 20 },
    content: { flex: 1, padding: 20 },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 15 },
    addButton: {
        backgroundColor: '#4CAF50',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
        alignSelf: 'flex-start',
        marginBottom: 20,
    },
    addButtonText: { color: '#fff', fontWeight: 'bold' },
    tableContainer: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        overflow: 'hidden',
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#e0e0e0',
        paddingVertical: 10,
        paddingHorizontal: 5,
    },
    columnHeader: {
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
    },
    tableRow: {
        flexDirection: 'row',
        paddingVertical: 15,
        paddingHorizontal: 5,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        backgroundColor: '#fff',
    },
    tableCell: {
        flex: 1,
        textAlign: 'center',
        fontSize: 12,
    },
    nameColumn: { flex: 2, textAlign: 'left', paddingLeft: 10 },
    roleColumn: { flex: 1, textAlign: 'center' },
    statusColumn: { flex: 1, textAlign: 'center' },
    actionsColumn: { flex: 2, textAlign: 'center' },
    nameCell: { flex: 2, textAlign: 'left', paddingLeft: 10 },
    roleCell: { flex: 1, textAlign: 'center' },
    statusCell: { flex: 1, textAlign: 'center' },
    actionsCell: { flex: 2, flexDirection: 'row', justifyContent: 'space-around' },
    editAction: { color: '#4CAF50', fontWeight: 'bold' },
    removeAction: { color: '#E53935', fontWeight: 'bold' },
    statusActive: {
        backgroundColor: '#e0f7e0',
        color: '#4CAF50',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        overflow: 'hidden',
        fontWeight: 'bold',
    },
    emptyText: { textAlign: 'center', marginTop: 20, color: '#888' },
});

export default ManageUsersScreen;