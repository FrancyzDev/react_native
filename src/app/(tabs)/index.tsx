import {
    View,
    Text,
    StyleSheet,
    Alert,
    ToastAndroid,
    TouchableOpacity,
    FlatList,
    TextInput
} from "react-native";

import { useState } from "react";

interface Task {
    id: string,
    title: string
}

const HomeScreen = () => {

    const [tasks, setTasks] = useState<Task[]>([]);
    const [text, setText] = useState('');

    const addTask = () => {
        if (text.trim() === '') {
            Alert.alert('Ошибка', 'Текст задачи не может быть пустым!');
            return;
        }

        const newTask: Task = {
            id: Date.now().toString(),
            title: text.trim()
        };

        setTasks([...tasks, newTask]);
        
        setText('');
        
        ToastAndroid.showWithGravity(
            'Task successfully added',
            ToastAndroid.SHORT,
            ToastAndroid.BOTTOM
        );
    };

    const deleteTask = (id: string) => {
        Alert.alert(
            'Task deletion',
            'Are you sure to delete this task?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel'
                },
                {
                    text: 'Delete',
                    onPress: () => {
                        setTasks(tasks.filter(task => task.id !== id));
                        ToastAndroid.showWithGravity(
                            'Task deleted',
                            ToastAndroid.SHORT,
                            ToastAndroid.BOTTOM
                        );
                    },
                    style: 'destructive'
                }
            ]
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Task list</Text>
            
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Enter the task title"
                    onChangeText={setText}
                    value={text}
                    placeholderTextColor="#999"
                    onSubmitEditing={addTask}
                />
                <TouchableOpacity style={styles.addButton} onPress={addTask}>
                    <Text style={styles.addButtonText}>Add</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.listContainer}>
                <FlatList
                    data={tasks}
                    keyExtractor={task => task.id}
                    renderItem={({ item }) => (
                        <View style={styles.listItem}>
                            <Text style={styles.listItemText}>{item.title}</Text>
                            <TouchableOpacity
                                style={styles.deleteButton}
                                onPress={() => deleteTask(item.id)}
                            >
                                <Text style={styles.deleteButtonText}>✕</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>Task list is empty</Text>
                            <Text style={styles.emptySubText}>Add your first task</Text>
                        </View>
                    }
                />
            </View>

            {/* Статистика */}
            {tasks.length > 0 && (
                <View style={styles.statsContainer}>
                    <Text style={styles.statsText}>All tasks: {tasks.length}</Text>
                </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#722b48',
    },
    inputContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        gap: 10,
    },
    input: {
        flex: 1,
        height: 50,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 15,
        fontSize: 16,
        backgroundColor: '#fff',
    },
    addButton: {
        backgroundColor: '#722b48',
        paddingHorizontal: 20,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    listContainer: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 10,
    },
    listItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: "#f9f9f9",
        padding: 16,
        borderRadius: 10,
        borderLeftWidth: 5,
        borderLeftColor: "#722b48",
        marginVertical: 6,
    },
    listItemText: {
        fontSize: 16,
        flex: 1,
        marginRight: 10,
    },
    deleteButton: {
        backgroundColor: '#dc3545',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    deleteButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    emptyContainer: {
        padding: 40,
        alignItems: 'center',
    },
    emptyText: {
        textAlign: 'center',
        color: '#8e8e93',
        fontSize: 18,
        fontWeight: '600',
    },
    emptySubText: {
        textAlign: 'center',
        color: '#8e8e93',
        fontSize: 14,
        marginTop: 8,
    },
    statsContainer: {
        backgroundColor: "#fff",
        padding: 12,
        borderRadius: 12,
        marginTop: 10,
        alignItems: 'center',
    },
    statsText: {
        fontSize: 14,
        color: '#722b48',
        fontWeight: '600',
    },
});

export default HomeScreen;