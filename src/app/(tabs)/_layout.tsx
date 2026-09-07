import { Text, View } from "react-native";
import { Drawer, DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from "expo-router/drawer";
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Ionicons from '@expo/vector-icons/Ionicons';
// import "../../global.css";

const DrawerContent = (props: DrawerContentComponentProps) => {
    return (

        <View style={{ flex: 1, marginTop: 60, marginBottom: 60, padding: 5 }}>
            <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
                <DrawerItemList{...props} />
            </DrawerContentScrollView>
            <Text>React Native Lessons</Text>
            <Text>2026</Text>
            <Text></Text>
        </View>
    )
}

const TabLayout = () => {
    return (
        <Drawer
            drawerContent={(props) => <DrawerContent {...props} />}
            screenOptions={{
                swipeEnabled: true,
                swipeEdgeWidth: 100,
                headerShown: true,
                drawerStyle: {
                    backgroundColor: '#fff',
                    width: '70%',
                    // borderWidth: 0,
                    borderColor: "#1f1f1f",
                    borderRadius: 0,
                    borderTopRightRadius: 0,
                    borderBottomRightRadius: 0,
                    padding: 0,
                    margin: 0
                },
                drawerActiveTintColor: '#4b182d',
                drawerActiveBackgroundColor: '#f19ec2',
                drawerItemStyle: {
                    borderRadius: 0,
                    margin: 0
                }
            }}
        >
            <Drawer.Screen
                name="index"
                options={{
                    drawerLabel: 'Notify',
                    drawerIcon: ({ color, size }) => <Ionicons name="notifications" size={size} color={color} />
                }}
            />
        </Drawer>

        // <Tabs screenOptions={{
        //     tabBarActiveTintColor: '#91345b',
        //     headerStyle: {
        //         backgroundColor: '#f3f3f3'
        //     }
        // }}>
        //     <Tabs.Screen name="index"
        //         options={{
        //             title: 'Home',
        //             tabBarIcon: ({ color }) => <Entypo name="home" size={24} color={color} />
        //         }}
        //     />
        //     <Tabs.Screen name="lists"
        //         options={{
        //             title: 'Lists',
        //             tabBarIcon: ({ color }) => <FontAwesome name="list" size={24} color={color} />
        //         }}
        //     />
        //     <Tabs.Screen name="media"
        //         options={{
        //             title: 'Media',
        //             tabBarIcon: ({ color }) => <MaterialCommunityIcons name="multimedia" size={24} color={color} />
        //         }}
        //     />
        //     <Tabs.Screen name="animation"
        //         options={{
        //             title: 'Animation',
        //             tabBarIcon: ({ color }) => <MaterialCommunityIcons name="animation" size={24} color={color} />
        //         }}
        //     />
        // </Tabs>
    )
}


export default TabLayout;