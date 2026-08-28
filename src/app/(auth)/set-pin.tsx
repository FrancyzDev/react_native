import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { usePin } from '@/context/PinContext';
import { router } from 'expo-router';

const SetPinScreen = () => {
    const [pin, setPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const { setPinCode } = usePin();

    const handleSetPin = async () => {
        if (pin.length !== 4) {
            Alert.alert('Error', 'PIN-CODE must contain 4 digits');
            return;
        }

        if (pin !== confirmPin) {
            Alert.alert('Error', 'PIN-CODE do not match');
            return;
        }

        await setPinCode(pin);
        Alert.alert('Success', 'PIN-CODE set successfully!');
        router.replace('/(tabs)');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Set PIN-CODE</Text>
            <Text style={styles.subtitle}>For security, please set a 4-digit PIN-CODE</Text>
            
            <TextInput
                placeholder="Enter PIN-CODE"
                value={pin}
                onChangeText={setPin}
                style={styles.input}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry
            />
            
            <TextInput
                placeholder="Confirm PIN-CODE"
                value={confirmPin}
                onChangeText={setConfirmPin}
                style={styles.input}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry
            />
            
            <TouchableOpacity style={styles.button} onPress={handleSetPin}>
                <Text style={styles.buttonText}>Set PIN-CODE</Text>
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
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 30,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
        fontSize: 18,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#6e0e36',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default SetPinScreen;