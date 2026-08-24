import { View, Text, StyleSheet, TextInput, Button, FlatList, Modal, TouchableOpacity, Switch, Alert } from "react-native";
import { dbManager, Product } from "@/lib/db";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";

const DatabaseScreen = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [showDeleted, setShowDeleted] = useState(false);
    
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        const setup = async () => {
            await dbManager.init();
            await loadProducts();
        }
        setup();
    }, [showDeleted]);

    const loadProducts = async () => {
        const list = await dbManager.getAllProducts(showDeleted);
        setProducts(list);
    }

    const openAddModal = () => {
        setEditingProduct(null);
        setTitle('');
        setPrice('');
        setDescription('');
        setModalVisible(true);
    }

    const openEditModal = (product: Product) => {
        setEditingProduct(product);
        setTitle(product.title);
        setPrice(product.price.toString());
        setDescription(product.description || '');
        setModalVisible(true);
    }

    const handleSubmit = async () => {
        if (!title.trim() || !price.trim()) {
            Alert.alert('Error', 'Title and price are required fields');
            return;
        }

        const priceNumber = parseFloat(price);
        if (isNaN(priceNumber) || priceNumber <= 0) {
            Alert.alert('Error', 'Please enter a valid price');
            return;
        }

        try {
            if (editingProduct) {
                await dbManager.updateProduct(
                    editingProduct.id,
                    title.trim(),
                    priceNumber,
                    description.trim() || undefined
                );
            } else {
                await dbManager.addProduct(
                    title.trim(),
                    priceNumber,
                    description.trim() || undefined
                );
            }
            
            setModalVisible(false);
            await loadProducts();
            setTitle('');
            setPrice('');
            setDescription('');
        } catch (error) {
            console.error('Error saving product:', error);
            Alert.alert('Error', 'Failed to save product');
        }
    }

    const handleSoftDelete = async (id: string) => {
        try {
            await dbManager.softDeleteProduct(id);
            await loadProducts();
        } catch (error) {
            console.error('Error soft deleting product:', error);
            Alert.alert('Error', 'Failed to delete product');
        }
    }

    const handleHardDelete = async (id: string) => {
        Alert.alert(
            'Confirm Deletion',
            'Are you sure you want to delete this product?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await dbManager.hardDeleteProduct(id);
                            await loadProducts();
                        } catch (error) {
                            console.error('Error hard deleting product:', error);
                            Alert.alert('Error', 'Failed to permanently delete product');
                        }
                    }
                }
            ]
        );
    }

    const handleRestore = async (id: string) => {
        try {
            await dbManager.restoreProduct(id);
            await loadProducts();
        } catch (error) {
            console.error('Error restoring product:', error);
            Alert.alert('Error', 'Failed to restore product');
        }
    }

    const renderProductActions = (item: Product) => {
        const isDeleted = item.deleted_at !== null && item.deleted_at !== undefined;

        return (
            <View style={styles.actionsContainer}>
                {isDeleted ? (
                    <TouchableOpacity
                        style={[styles.actionButton, styles.restoreButton]}
                        onPress={() => handleRestore(item.id)}
                    >
                        <Text style={styles.actionButtonText}>Restore</Text>
                    </TouchableOpacity>
                ) : (
                    <>
                        <TouchableOpacity
                            style={[styles.actionButton, styles.editButton]}
                            onPress={() => openEditModal(item)}
                        >
                            <Text style={styles.actionButtonText}>Edit</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.actionButton, styles.softDeleteButton]}
                            onPress={() => handleSoftDelete(item.id)}
                        >
                            <Text style={styles.actionButtonText}>Soft Delete</Text>
                        </TouchableOpacity>
                    </>
                )}
                <TouchableOpacity
                    style={[styles.actionButton, styles.hardDeleteButton]}
                    onPress={() => handleHardDelete(item.id)}
                >
                    <Text style={styles.actionButtonText}>
                        {isDeleted ? 'Permanent Delete' : 'Hard Delete'}
                    </Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <Container style={{ padding: 20 }}>
            <View style={styles.headerContainer}>
                <Button title="Add Product" onPress={openAddModal} />
                <View style={styles.switchContainer}>
                    <Text style={styles.switchLabel}>Show Deleted</Text>
                    <Switch
                        value={showDeleted}
                        onValueChange={setShowDeleted}
                        trackColor={{ false: '#767577', true: '#940e30' }}
                    />
                </View>
            </View>

            <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    const isDeleted = item.deleted_at !== null && item.deleted_at !== undefined;
                    return (
                        <View style={[
                            styles.listItem,
                            isDeleted ? styles.deletedListItem : null
                        ]}>
                            <View style={styles.listItemContent}>
                                <Text style={styles.listItemId}>ID: {item.id}</Text>
                                <Text style={styles.listItemText}>{item.title}</Text>
                                {item.description ? (
                                    <Text style={styles.listItemDescription}>{item.description}</Text>
                                ) : null}
                                <Text style={styles.listItemPrice}>{item.price} UAH</Text>
                                <Text style={styles.listItemDate}>
                                    Created: {new Date(item.created_at).toLocaleDateString()}
                                </Text>
                                {isDeleted ? (
                                    <Text style={styles.deletedText}>
                                        Deleted: {new Date(item.deleted_at!).toLocaleDateString()}
                                    </Text>
                                ) : null}
                            </View>
                            {renderProductActions(item)}
                        </View>
                    );
                }}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>
                        No products found
                    </Text>
                }
            />

            <Modal
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalTitle}>
                            {editingProduct ? 'Edit Product' : 'Add New Product'}
                        </Text>

                        <View style={styles.formGroup}>
                            <Text style={styles.label}>Title *</Text>
                            <TextInput
                                style={styles.input}
                                value={title}
                                onChangeText={setTitle}
                                placeholder="Enter product title"
                            />
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.label}>Price *</Text>
                            <TextInput
                                style={styles.input}
                                value={price}
                                onChangeText={setPrice}
                                placeholder="Enter price"
                                keyboardType="numeric"
                            />
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.label}>Description</Text>
                            <TextInput
                                style={[styles.input, styles.textArea]}
                                value={description}
                                onChangeText={setDescription}
                                placeholder="Enter description (optional)"
                                multiline
                                numberOfLines={3}
                            />
                        </View>

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.cancelButton]}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={styles.buttonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.saveButton]}
                                onPress={handleSubmit}
                            >
                                <Text style={styles.buttonText}>
                                    {editingProduct ? 'Update' : 'Save'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </Container>
    )
}

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    switchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    switchLabel: {
        marginRight: 8,
        fontSize: 14,
    },
    listItem: {
        padding: 12,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#940e30',
        marginVertical: 6,
        backgroundColor: '#fff',
    },
    deletedListItem: {
        borderLeftColor: '#999',
        opacity: 0.6,
        backgroundColor: '#f5f5f5',
    },
    listItemContent: {
        marginBottom: 8,
    },
    listItemId: {
        fontSize: 10,
        color: '#666',
        marginBottom: 2,
    },
    listItemText: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    listItemDescription: {
        fontSize: 13,
        color: '#666',
        marginBottom: 2,
    },
    listItemPrice: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#238a23',
        marginBottom: 2,
    },
    listItemDate: {
        fontSize: 11,
        color: '#999',
    },
    deletedText: {
        fontSize: 11,
        color: '#ff4444',
        fontWeight: 'bold',
        marginTop: 2,
    },
    actionsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 4,
    },
    actionButton: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 4,
        marginRight: 6,
        marginBottom: 4,
    },
    actionButtonText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '600',
    },
    editButton: {
        backgroundColor: '#4CAF50',
    },
    softDeleteButton: {
        backgroundColor: '#FF9800',
    },
    hardDeleteButton: {
        backgroundColor: '#f44336',
    },
    restoreButton: {
        backgroundColor: '#2196F3',
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        color: '#999',
        fontSize: 16,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalView: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        width: '90%',
        maxWidth: 400,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center',
        color: '#940e30',
    },
    formGroup: {
        marginBottom: 12,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 4,
        color: '#333',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 6,
        padding: 10,
        fontSize: 16,
        backgroundColor: '#f9f9f9',
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
    },
    modalButton: {
        flex: 1,
        padding: 10,
        borderRadius: 6,
        marginHorizontal: 4,
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: '#666',
    },
    saveButton: {
        backgroundColor: '#940e30',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default DatabaseScreen;