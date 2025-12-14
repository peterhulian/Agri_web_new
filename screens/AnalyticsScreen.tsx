import React from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    TouchableOpacity, 
    ScrollView, 
    SafeAreaView,
    StatusBar
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

// Reuse the types from your dashboard for consistency
type AnalyticsRouteParams = {
    stats: {
        revenue: number;
        fulfillmentRate: number;
        topProducts: { name: string; sold: number; earnings: number }[];
    };
    user: {
        name: string;
        role?: string; // Optional if not in your user object
    };
};

const AnalyticsScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    // Get the data passed from SellerDashboard
    const { stats, user } = route.params as AnalyticsRouteParams;

    // Get top product safely
    const topProduct = stats.topProducts.length > 0 ? stats.topProducts[0] : { name: 'No Sales Yet', sold: 0 };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#2E7D32" />
            
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                     {/* You can use an Icon here if you have vector-icons installed */}
                    <Text style={styles.backIcon}>{'<'}</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Reports-Analytics</Text>
                <View style={styles.headerIconPlaceholder} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                
                {/* Profile Section */}
                <View style={styles.profileContainer}>
                    <View style={styles.avatarWrapper}>
                        <View style={styles.avatar} />
                    </View>
                    <Text style={styles.userName}>{user.name}</Text>
                    <Text style={styles.userRole}>{user.role}</Text> 
                </View>

                <Text style={styles.sectionTitle}>Reports & Analytics</Text>

                {/* Card 1: Fulfillment Rate */}
                <View style={styles.card}>
                    <Text style={styles.cardLabel}>Order Fulfillment Rate</Text>
                    <View style={styles.cardInner}>
                        <Text style={styles.percentageText}>{stats.fulfillmentRate}%</Text>
                        <Text style={styles.subText}>Successfully fulfilled orders</Text>
                    </View>
                </View>

                {/* Card 2: Total Revenue */}
                <View style={styles.card}>
                    <Text style={styles.cardLabel}>Total Revenue</Text>
                    <View style={styles.cardInner}>
                        <Text style={styles.revenueText}>
                            ${stats.revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </Text>
                        <Text style={styles.subText}>Total sales this month</Text>
                    </View>
                </View>

                {/* Card 3: Top Selling Product */}
                <View style={styles.card}>
                    <Text style={styles.cardLabel}>Top Selling Product</Text>
                    <View style={styles.cardInner}>
                        <View style={styles.productRow}>
                            <Text style={styles.productText}>{topProduct.name}</Text>
                            <Text style={{fontSize: 20, marginLeft: 8}}>🥕</Text>
                        </View>
                        <Text style={styles.subText}>Based on quantity sold ({topProduct.sold})</Text>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: {
        backgroundColor: '#2E7D32',
        padding: 20,
        paddingTop: 40,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    backIcon: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
    headerIconPlaceholder: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#fff' }, // User icon placeholder
    
    content: { paddingBottom: 40 },
    
    profileContainer: { alignItems: 'center', marginVertical: 25 },
    avatarWrapper: { marginBottom: 10 },
    avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#DDF7E3' }, // Light green circle
    userName: { fontSize: 18, fontWeight: 'bold', color: '#1B5E20' },
    userRole: { fontSize: 14, color: '#4CAF50', marginTop: 2 },
    
    sectionTitle: { marginLeft: 20, marginBottom: 15, fontSize: 16, fontWeight: '600', color: '#333' },
    
    card: {
        backgroundColor: '#fff',
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 12,
        padding: 15,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cardLabel: { fontSize: 14, fontWeight: '600', color: '#1B5E20', marginBottom: 10 },
    cardInner: {
        backgroundColor: '#E8F5E9', // The light green background inside cards
        borderRadius: 8,
        paddingVertical: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    percentageText: { fontSize: 28, fontWeight: 'bold', color: '#2E7D32' },
    revenueText: { fontSize: 28, fontWeight: 'bold', color: '#2E7D32' },
    productText: { fontSize: 22, fontWeight: 'bold', color: '#2E7D32' },
    productRow: { flexDirection: 'row', alignItems: 'center' },
    subText: { fontSize: 12, color: '#555', marginTop: 5 },
});

export default AnalyticsScreen;