import { Text, View, Image, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer, DrawerContentComponentProps } from "expo-router/drawer";
import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';

const DrawerContent = (props: DrawerContentComponentProps) => {
    return(
        <View style={{flex: 1, backgroundColor: '#fff'}}>
            <TouchableOpacity 
                style={{
                    backgroundColor: '#5a8fbb',
                    padding: 20,
                    paddingTop: 50,
                    paddingBottom: 25,
                    borderBottomWidth: 0,
                    alignItems: 'flex-start',
                }}
                onPress={() => {}}
            >
                <Image 
                    source={require("../../../assets/images/avatar.jpg")} 
                    style={{
                        width: 65,
                        height: 65,
                        borderRadius: 32.5,
                        marginBottom: 12,
                    }}
                />
                
                <Text style={{
                    fontSize: 18, 
                    fontWeight: 'bold', 
                    color: '#fff',
                    marginBottom: 4,
                }}>
                    Artem Maltsev
                </Text>
                
                <Text style={{
                    fontSize: 14, 
                    color: 'rgba(255,255,255,0.85)',
                }}>
                    @Kpekepww
                </Text>
            </TouchableOpacity>

            <ScrollView style={{flex: 1}}>
                <TouchableOpacity style={styles.menuItem}>
                    <View style={styles.iconContainer}>
                        <Entypo name="users" size={22} color="#9e9ea0" />
                    </View>
                    <Text style={styles.menuText}>New Group</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <View style={styles.iconContainer}>
                        <Feather name="user-plus" size={22} color="#9e9ea0" />
                    </View>
                    <Text style={styles.menuText}>Contacts</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <View style={styles.iconContainer}>
                        <Feather name="phone" size={22} color="#9e9ea0" />
                    </View>
                    <Text style={styles.menuText}>Calls</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <View style={styles.iconContainer}>
                        <Ionicons name="people-outline" size={22} color="#9e9ea0" />
                    </View>
                    <Text style={styles.menuText}>People Nearby</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <View style={styles.iconContainer}>
                        <Feather name="message-circle" size={22} color="#9e9ea0" />
                    </View>
                    <Text style={styles.menuText}>Saved Messages</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <View style={styles.iconContainer}>
                        <Feather name="settings" size={22} color="#9e9ea0" />
                    </View>
                    <Text style={styles.menuText}>Settings</Text>
                </TouchableOpacity>

                <View style={{
                    backgroundColor: '#fff',
                    paddingVertical: 8,
                }} />

                <TouchableOpacity style={styles.menuItem}>
                    <View style={styles.iconContainer}>
                        <Feather name="user-plus" size={22} color="#9e9ea0" />
                    </View>
                    <Text style={styles.menuText}>Invite Friends</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <View style={styles.iconContainer}>
                        <Feather name="info" size={22} color="#9e9ea0" />
                    </View>
                    <Text style={styles.menuText}>Telegram Features</Text>
                </TouchableOpacity>
            </ScrollView>

            <View style={{
                padding: 20, 
                borderTopWidth: 0.5, 
                borderTopColor: '#e0e0e0',
                alignItems: 'flex-start',
            }}>
                <Text style={{color: '#999', fontSize: 12}}>MaltsevGram 2026 Version 1.0.0</Text>
            </View>
        </View>
    )
}

const TabLayout = () => {
    return (
        <SafeAreaProvider>
            <GestureHandlerRootView style={{flex: 1}}>
                <Drawer
                    drawerContent={(props) => <DrawerContent {...props}/>}
                    screenOptions={{
                        swipeEnabled: true,
                        swipeEdgeWidth: 100,
                        headerShown: true,
                        headerStyle: {
                            backgroundColor: '#f3f3f3',
                        },
                        headerTitleStyle: {
                            color: '#4b182d',
                            fontWeight: 'bold',
                        },
                        headerTintColor: '#4b182d',
                        drawerStyle: {
                            backgroundColor: '#fff',
                            width: 320,
                            borderColor: "#e0e0e0",
                            borderRadius: 0,
                            borderTopRightRadius: 0,
                            borderBottomRightRadius: 0,
                            padding: 0,
                            margin: 0
                        },
                        drawerItemStyle: {
                            borderRadius: 0,
                            margin: 0,
                            paddingHorizontal: 0,
                        },
                        drawerLabelStyle: {
                            fontSize: 16,
                            fontWeight: '500',
                        },
                        drawerType: 'front',
                        drawerPosition: 'left',
                        overlayColor: 'rgba(0,0,0,0.4)',
                    }}
                >
                </Drawer>
            </GestureHandlerRootView>
        </SafeAreaProvider>
    )
}

const styles = {
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 20,
        backgroundColor: '#fff',
    },
    iconContainer: {
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    menuText: {
        fontSize: 16,
        color: '#1f1f1f',
        fontWeight: '400',
    },
};

export default TabLayout;