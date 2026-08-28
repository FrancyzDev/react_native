import { View, Text, ActivityIndicator } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context";
import { Redirect, Slot, useRouter, useSegments } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { PinProvider, usePin } from "@/context/PinContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useEffect } from "react";

const InitialLayout = ()=>{
    const { token, isLoading } = useAuth();
        const { hasPin } = usePin();
    const segments = useSegments();
    const router = useRouter();
    
    useEffect(()=>{
        if (isLoading) return;

        const inAuthGroup = segments[0] === "(auth)";
        if(!token && !inAuthGroup){
            router.replace("/(auth)/login");
        } else if(token && inAuthGroup){
            if (hasPin) {
                router.replace("/(auth)/verify-pin");
            } else {
                router.replace("/(auth)/set-pin");
            }
        }
    }, [token, isLoading, segments]);
        if (isLoading) {
            return (
                <View style={{
                    flex:1,
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <ActivityIndicator size={"large"} color="#6e0e36" />
                </View>
            )
        }
       return <Slot/>;
}


const RootLayout = () => {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <AuthProvider>
                    <PinProvider>
                        <InitialLayout />
                    </PinProvider>
                </AuthProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    )
}

export default RootLayout;