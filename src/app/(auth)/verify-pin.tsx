import { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { usePin } from '@/context/PinContext';
import { useAuth } from '@/context/AuthContext';
import { router } from 'expo-router';

const VerifyPinScreen = () => {
    const [pin, setPin] = useState('');
    const { verifyPin, hasPin } = usePin();
    const { logout } = useAuth();

    useEffect(() => {
        if (!hasPin) {
            router.replace('/(auth)/set-pin');
        }
    }, [hasPin]);

    const handleVerifyPin = () => {
        if (pin.length !== 4) {
            Alert.alert('Error', 'PIN-CODE must contain 4 digits');
            return;
        }

        if (verifyPin(pin)) {
            router.replace('/(tabs)');
        } else {
            setPin('');
            Alert.alert('Error', 'Incorrect PIN-CODE. Please try again.');
        }
    };

    const handleLogout = async () => {
        await logout();
        router.replace('/(auth)/login');
    };

    if (!hasPin) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#6e0e36" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Enter PIN-CODE</Text>

            <TextInput
                placeholder="PIN-CODE"
                value={pin}
                onChangeText={setPin}
                style={styles.input}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry
                autoFocus
            />
            
            <TouchableOpacity style={styles.button} onPress={handleVerifyPin}>
                <Text style={styles.buttonText}>Entry</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
                style={styles.linkButton} 
                onPress={handleLogout}
            >
                <Text style={styles.linkText}>Exit from account</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        borderRadius: 8,
        marginBottom: 20,
        fontSize: 20,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#6e0e36',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    linkButton: {
        marginTop: 20,
        alignItems: 'center',
    },
    linkText: {
        color: '#6e0e36',
        fontSize: 14,
    },
});

export default VerifyPinScreen;