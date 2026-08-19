import {
    View,
    Text,
    StyleSheet,
    Alert,
    TouchableOpacity,
    ScrollView,
}
    from "react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { CameraView, useCameraPermissions } from 'expo-camera';


const HomeScreen = () => {
    const [isFlashlightOn, setIsFlashlightOn] = useState(false);
    const [permission, requestPermission] = useCameraPermissions();

    const toggleFlashlight = async () => {
        if (!permission?.granted) {
            const result = await requestPermission();
            if (!result.granted) {
                Alert.alert('Error', 'Don\'t have permission to use flashlight');
                return;
            }
        }

        setIsFlashlightOn(prev => !prev);
    };

    return (
        <SafeAreaView>
            <ScrollView>
                <View style={styles.mainContainer}>     
                    <CameraView
                        style={{ width: 0, height: 0 }}
                        facing="back"
                        enableTorch={isFlashlightOn}
                    />
                    
                    <View style={styles.containerBase}>
                        <Text style={styles.headerText}>FlashLight</Text>
                        
                        <View style={styles.torchContainer}>
                            <Text style={styles.torchStatus}>
                                Status: {isFlashlightOn ? 'ON' : 'OFF'}
                            </Text>
                            
                            <TouchableOpacity
                                style={[
                                    styles.torchButton,
                                    isFlashlightOn ? styles.torchButtonOn : styles.torchButtonOff
                                ]}
                                onPress={toggleFlashlight}
                            >
                                <Text style={styles.torchButtonText}>
                                    {isFlashlightOn ? 'Turn off Flashlight' : 'Turn on Flashlight'}
                                </Text>
                            </TouchableOpacity>
                            
                            {!permission?.granted && (
                                <TouchableOpacity
                                    style={styles.permissionButton}
                                    onPress={requestPermission}
                                >
                                    <Text style={styles.permissionButtonText}>
                                        Grant camera permission
                                    </Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    mainContainer: {
        padding: 5
    },
    containerBase: {
        backgroundColor: "#fff",
        padding: 5,
        margin: 5,
        borderRadius: 8,
    },
    headerText: {
        textAlign: 'center',
        marginVertical: 10,
        fontSize: 20,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        color: '#424242'
    },
    torchContainer: {
        padding: 15,
        alignItems: 'center',
        gap: 15,
    },
    torchStatus: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    torchButton: {
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 25,
        minWidth: 200,
        alignItems: 'center'
    },
    torchButtonOn: {
        backgroundColor: '#ff4444',
    },
    torchButtonOff: {
        backgroundColor: '#4CAF50',
    },
    torchButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    permissionButton: {
        backgroundColor: '#007AFF',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
        marginTop: 10,
        width: '100%',
        alignItems: 'center',
    },
    permissionButtonText: {
        color: 'white',
        fontSize: 14,
        fontWeight: '600',
    }
})

export default HomeScreen;