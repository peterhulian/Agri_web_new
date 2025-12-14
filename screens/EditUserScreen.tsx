// screens/EditUserScreen.tsx
import { useState } from 'react';
// 1. Add 'TextInput' back to this list
import { View, Text, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';

// 2. Keep SafeAreaView here
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { updateCustomer } from '../utils/database';

type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string;
    password: string;
    role: string;
};

type RootStackParamList = {
    EditUser: { customer: Customer };
    ManageUsers: undefined;
};

type EditUserScreenRouteProp = RouteProp<RootStackParamList, 'EditUser'>;

const EditUserScreen: React.FC = () => {
    const navigation = useNavigation();
    const route = useRoute<EditUserScreenRouteProp>();
    const { customer } = route.params;

    const [name, setName] = useState(customer.name);
    const [email, setEmail] = useState(customer.email);
    const [password, setPassword] = useState(customer.password);
    const [role, setRole] = useState(customer.role);

    const handleUpdateUser = async () => {
        if (!name || !email || !password || !role) {
            Alert.alert('Error', 'All fields are required.');
            return;
        }

        try {
            await updateCustomer(customer.id, name, email, password, role);
            Alert.alert('Success', 'User details updated successfully.');
            navigation.goBack();
        } catch (error) {
            console.error('Error updating customer:', error);
            Alert.alert('Error', 'Failed to update user details.');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerText}>Edit User</Text>
            </View>
            <View style={styles.formContainer}>
                <Text style={styles.label}>Name</Text>
                <TextInput
                    style={styles.input}
                    value={name}
                    onChangeText={setName}
                />
                <Text style={styles.label}>Email</Text>
                <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                />
                <Text style={styles.label}>Password</Text>
                <TextInput
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />
                <Text style={styles.label}>Role</Text>
                <TextInput
                    style={styles.input}
                    value={role}
                    onChangeText={setRole}
                />
                <TouchableOpacity style={styles.updateButton} onPress={handleUpdateUser}>
                    <Text style={styles.updateButtonText}>Update User</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    header: { flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: '#4CAF50' },
    backButton: { padding: 5, left: 0 },
    backButtonText: { fontSize: 24, color: '#fff' },
    headerText: { fontSize: 20, fontWeight: 'bold', color: '#fff', flex: 1, textAlign: 'center' },
    formContainer: { padding: 20 },
    label: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 5 },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 10,
        marginBottom: 15,
        fontSize: 16,
    },
    updateButton: {
        backgroundColor: '#4CAF50',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20,
    },
    updateButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});

export default EditUserScreen;