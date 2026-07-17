import { View, Text, StyleSheet } from "react-native";

const HomeworkScreen = () => {
    return (
        <View style={styles.container}>
            <View style={styles.trafficLight}>
                <View style={[styles.light, styles.redLight]}>
                    <Text style={styles.lightText}>STOP</Text>
                </View>
                <View style={[styles.light, styles.yellowLight]}>
                    <Text style={styles.lightText}>READY</Text>
                </View>
                <View style={[styles.light, styles.greenLight]}>
                    <Text style={styles.lightText}>GO</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    trafficLight: {
        backgroundColor: '#2d2d2d',
        padding: 30,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    light: {
        width: 120,
        height: 120,
        borderRadius: 60,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 8,
    },
    redLight: {
        backgroundColor: '#ff382e',
    },
    yellowLight: {
        backgroundColor: '#ffcf0f',
    },
    greenLight: {
        backgroundColor: '#18e94c',
    },
    lightText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
});

export default HomeworkScreen;