import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';

const categories = [
    { id: '1', name: 'Vegetables', icon: '🥦' },
    { id: '2', name: 'Fruits', icon: '🍇' },
    { id: '3', name: 'Dairy', icon: '🧀' },
    { id: '4', name: 'Pantry', icon: '🥫' },
    { id: '5', name: 'Bakery', icon: '🥖' },
];

const BuyerDashboardScreen = () => {
    const navigation = useNavigation();
    
    // We assume the user param is passed through
    const renderItem = ({ item }: { item: { name: string; icon: string } }) => (
        <TouchableOpacity style={styles.card}>
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={styles.name}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backText}>{'<'}</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Category</Text>
                <View style={{width: 20}} />
            </View>
            <Text style={styles.title}>Select a Product Category</Text>
            <FlatList 
                data={categories}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                numColumns={3}
                contentContainerStyle={styles.list}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, backgroundColor: '#4CAF50' },
    backText: { fontSize: 24, color: '#fff', fontWeight: 'bold' },
    headerTitle: { fontSize: 20, color: '#fff', fontWeight: 'bold' },
    title: { fontSize: 18, fontWeight: 'bold', margin: 20, color: '#333' },
    list: { paddingHorizontal: 10 },
    card: { flex: 1, margin: 5, backgroundColor: '#fff', padding: 20, alignItems: 'center', borderRadius: 10, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 3 },
    icon: { fontSize: 30, marginBottom: 10 },
    name: { fontSize: 14, color: '#333' }
});

export default BuyerDashboardScreen;