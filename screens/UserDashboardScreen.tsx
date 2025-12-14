import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// Define the Customer type
type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string;
    password: string;
    role: string;
};

// Define Navigation Params
type RootStackParamList = {
    UserDashboard: { user: Customer };
    BuyerDashboard: { user: Customer };   // 👈 Renamed from SelectCategory
    SellerDashboard: { user: Customer };  
};

type UserDashboardScreenRouteProp = RouteProp<RootStackParamList, 'UserDashboard'>;
type UserDashboardScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'UserDashboard'>;

const UserDashboardScreen: React.FC = () => {
    const navigation = useNavigation<UserDashboardScreenNavigationProp>();
    const route = useRoute<UserDashboardScreenRouteProp>();
    const { user } = route.params;

    // Navigate to Buyer Dashboard (Categories)
    const handleBuy = () => {
        navigation.navigate('BuyerDashboard', { user }); // 👈 Updated navigation name
    };

    // Navigate to Seller Dashboard
    const handleSell = () => {
        navigation.navigate('SellerDashboard', { user });
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backButton}>{'<'}</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Select Category</Text>
                <View style={{width: 24}} /> 
            </View>

            {/* Main Content */}
            <View style={styles.content}>
                <Text style={styles.mainTitle}>Are you Buying or Selling</Text>
                <Text style={styles.subTitle}>This helps us customize your experience.</Text>

                <View style={styles.selectionContainer}>
                    {/* Buy Option */}
                    <TouchableOpacity style={styles.optionWrapper} onPress={handleBuy}>
                        <View style={styles.circleButton}>
                            <View style={styles.placeholderIcon} /> 
                        </View>
                        <Text style={styles.optionLabel}>Buy</Text>
                    </TouchableOpacity>

                    {/* Sell Option */}
                    <TouchableOpacity style={styles.optionWrapper} onPress={handleSell}>
                        <View style={styles.circleButton}>
                             <View style={styles.placeholderIcon} />
                        </View>
                        <Text style={styles.optionLabel}>Sell</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    
    header: {
        backgroundColor: '#4CAF50',
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    backButton: {
        fontSize: 28,
        color: '#fff',
        fontWeight: 'bold',
    },
    headerTitle: {
        fontSize: 20,
        color: '#fff',
        fontWeight: 'bold',
    },

    content: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 50,
        paddingHorizontal: 20,
    },
    mainTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1B5E20', 
        marginBottom: 10,
    },
    subTitle: {
        fontSize: 14,
        color: '#9E9E9E',
        textAlign: 'center',
        marginBottom: 50,
    },

    selectionContainer: {
        flexDirection: 'row',
        gap: 40, 
    },
    optionWrapper: {
        alignItems: 'center',
    },
    circleButton: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#E8F5E9', 
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
        elevation: 2, 
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    placeholderIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#C8E6C9', 
    },
    optionLabel: {
        fontSize: 16,
        color: '#4CAF50',
        fontWeight: '500',
    }
});

export default UserDashboardScreen;