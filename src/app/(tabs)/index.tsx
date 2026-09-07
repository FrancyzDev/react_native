import { View, Platform, Alert, FlatList, Text, Modal, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Notifications from "expo-notifications";
import { useEffect, useState, useRef } from "react";

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldPlaySound: true,
        shouldShowBanner: true,
        shouldSetBadge: false,
        shouldShowList: true
    }),
})

const NotificationScreen = () => {
    const [chats, setChats] = useState([
        { id: '1', name: 'Alex', messages: [{ id: '1', text: 'welcome test 1'}] },
        { id: '2', name: 'Maria', messages: [{ id: '1', text: 'welcome test 2'}] }
    ]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    
    const chatsRef = useRef(chats);

    useEffect(() => {
        chatsRef.current = chats;
    }, [chats]);

    const sendRandomMessage = () => {
        const chat = chats[Math.floor(Math.random() * chats.length)];
        const texts = ['test1', 'test2', 'test3', 'test4', 'test5'];
        const msg = { id: Date.now().toString(), text: texts[Math.floor(Math.random() * texts.length)]};
        
        setChats(prev => prev.map(c => c.id === chat.id ? { ...c, messages: [...c.messages, msg] } : c));
        
        Notifications.scheduleNotificationAsync({
            content: { title: chat.name, body: msg.text, data: { chatId: chat.id }, sound: 'default' },
            trigger: null
        });
    };

    useEffect(() => {
        (async () => {
            if (Platform.OS === 'android') {
                await Notifications.setNotificationChannelAsync('default', {
                    name: 'Default',
                    importance: Notifications.AndroidImportance.MAX,
                });
            }
            const { status } = await Notifications.getPermissionsAsync();
            if (status !== 'granted') {
                const { status: newStatus } = await Notifications.requestPermissionsAsync();
                if (newStatus !== 'granted') Alert.alert("Error", "Enable notifications in settings");
            }
        })();

        const interval = setInterval(sendRandomMessage, 5000 + Math.random() * 5000);

        const subscription = Notifications.addNotificationResponseReceivedListener(async (response) => {
            const chatId = response.notification.request.content.data?.chatId;
            if (chatId) {
                const chat = chatsRef.current.find(c => c.id === chatId);
                if (chat) {
                    setSelectedChat(chat);
                    setModalVisible(true);
                    await Notifications.dismissAllNotificationsAsync();
                }
            }
        });

        return () => { clearInterval(interval); subscription.remove(); };
    }, []);

    const renderChat = ({ item }) => (
        <TouchableOpacity style={styles.chat} onPress={() => { setSelectedChat(item); setModalVisible(true); }}>
            <View style={styles.avatar}><Text style={styles.avatarText}>{item.name[0]}</Text></View>
            <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text numberOfLines={1} style={styles.lastMsg}>{item.messages[item.messages.length - 1]?.text || 'No messages'}</Text>
            </View>
        </TouchableOpacity>
    );

    const renderMsg = ({ item }) => (
        <View style={styles.otherBubble}>
            <Text style={styles.msgText}>{item.text}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <FlatList 
                data={chats} 
                renderItem={renderChat} 
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContainer}
            />
            
            <Modal visible={modalVisible} animationType="slide" onRequestClose={() => setModalVisible(false)}>
                <SafeAreaView style={styles.modal}>
                    <View style={styles.modalHeader}>
                        <TouchableOpacity onPress={() => setModalVisible(false)}><Text style={styles.back}>←</Text></TouchableOpacity>
                        <Text style={styles.title}>{selectedChat?.name}</Text>
                        <View style={{ width: 40 }} />
                    </View>
                    <FlatList 
                        data={selectedChat?.messages || []} 
                        renderItem={renderMsg} 
                        keyExtractor={item => item.id}
                        contentContainerStyle={styles.messagesContainer}
                    />
                </SafeAreaView>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    listContainer: { paddingTop: 0 },
    chat: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
    avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#007AFF', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
    avatarText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
    info: { flex: 1 },
    name: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 4 },
    lastMsg: { fontSize: 14, color: '#666' },
    modal: { flex: 1, backgroundColor: '#fff' },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#007AFF' },
    back: { color: '#fff', fontSize: 20 },
    title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    messagesContainer: { padding: 16 },
    otherBubble: { alignSelf: 'flex-start', backgroundColor: '#e5e5ea', maxWidth: '80%', padding: 12, borderRadius: 16, marginBottom: 8 },
    msgText: { fontSize: 16, color: '#333' },
});

export default NotificationScreen;