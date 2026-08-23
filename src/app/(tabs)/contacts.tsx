import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert } from "react-native";
import { Contact, ContactField, ContactsSortOrder } from "expo-contacts";
import * as Contacts from "expo-contacts";
import { useEffect, useState } from "react";

interface ContactType {
    id: string;
    name: string;
    phone: string;
    email: string;
}

const ContactScreen = () => {
    const [contacts, setContacts] = useState<ContactType[]>([]);
    const [contactPermisionStatus, setContactPermisionStatus] = useState<Contacts.PermissionStatus>();
    const [newContact, setNewContact] = useState<ContactType>({
        id: '',
        name: '',
        phone: '',
        email: ''
    });

    useEffect(() => {
        const askPermission = async () => {
            const { status } = await Contacts.requestPermissionsAsync();
            setContactPermisionStatus(status);
            if (status === 'granted') {
                loadContacts();
            }
        }
        askPermission();
    }, []);

    const loadContacts = async () => {
        try {
            const { status } = await Contacts.requestPermissionsAsync();
            if (status === 'granted') {
                const contactDetails = await Contact.getAllDetails(
                    [ContactField.FULL_NAME, ContactField.PHONES, ContactField.EMAILS],
                    { 
                        limit: 20, 
                        offset: 0, 
                        sortOrder: ContactsSortOrder.GivenName 
                    }
                );

                if (contactDetails && contactDetails.length > 0) {
                    const formattedContacts = contactDetails.map(contact => ({
                        id: contact.id || Math.random().toString(),
                        name: contact.fullName || 'No name',
                        phone: contact.phones?.[0]?.number || 'No phone',
                        email: contact.emails?.[0]?.address || 'No email'
                    }));
                    setContacts(formattedContacts);
                }
            }
        } catch (error) {}
    };

    const addContact = async () => {
        if (!newContact.name.trim()) {
            Alert.alert('Error', 'Please enter contact name');
            return;
        }

        try {
            const createContact: Contacts.CreateContactRecord = {
                givenName: newContact.name.split(' ')[0] || newContact.name,
                familyName: newContact.name.split(' ').slice(1).join(' ') || '',
                phones: newContact.phone ? [{ label: 'mobile', number: newContact.phone }] : [],
            };

            if (newContact.email) {
                createContact.emails = [{ label: 'home', address: newContact.email }];
            }
            
            const result = await Contact.presentCreateForm(createContact);
            
            if (result) {
                const newId = Math.random().toString();
                setContacts(prev => [...prev, { ...newContact, id: newId }]);
                setNewContact({ id: '', name: '', phone: '', email: '' });
                Alert.alert('Success', 'Contact added successfully');
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to add contact');
        }
    };

    const deleteContactById = async (contactId: string, contactName: string) => {
        Alert.alert(
            'Delete Contact',
            `Are you sure you want to delete "${contactName}"?`,
            [
                { 
                    text: 'Cancel', 
                    style: 'cancel',
                },
                { 
                    text: 'Delete', 
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            const contact = new Contact(contactId);
                            await contact.delete();
                            await loadContacts();
                            Alert.alert('Success', 'Contact deleted successfully');
                        } catch (error) {
                            Alert.alert('Error', 'Cannot delete contact');
                        }
                    }
                }
            ]
        );
    };

    const ContactCard = ({ contact }: { contact: ContactType }) => (
        <View style={styles.card}>
            <View style={styles.cardContent}>
                <Text style={styles.cardName}>{contact.name}</Text>
                <Text style={styles.cardDetail}>Phone: {contact.phone}</Text>
                <Text style={styles.cardDetail}>Email: {contact.email}</Text>
            </View>
            <TouchableOpacity 
                style={styles.deleteButton} 
                onPress={() => deleteContactById(contact.id, contact.name)}
            >
                <Text style={styles.deleteButtonText}>✕</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.mainContainer}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Contacts</Text>
            </View>

            <View style={styles.formContainer}>
                <Text style={styles.formTitle}>Add New Contact</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Name *"
                    value={newContact.name}
                    onChangeText={(text) => setNewContact(prev => ({ ...prev, name: text }))}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Phone"
                    value={newContact.phone}
                    onChangeText={(text) => setNewContact(prev => ({ ...prev, phone: text }))}
                    keyboardType="phone-pad"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    value={newContact.email}
                    onChangeText={(text) => setNewContact(prev => ({ ...prev, email: text }))}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
                <TouchableOpacity style={styles.addButton} onPress={addContact}>
                    <Text style={styles.addButtonText}>Add Contact</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.contactList}>
                {contacts.length === 0 ? (
                    <Text style={styles.emptyText}>No contacts</Text>
                ) : (
                    contacts.map(contact => (
                        <ContactCard key={contact.id} contact={contact} />
                    ))
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        padding: 15,
        backgroundColor: '#8b1b41',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
    },
    formContainer: {
        backgroundColor: 'white',
        padding: 15,
        margin: 10,
        borderRadius: 10,
    },
    formTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
        fontSize: 16,
        backgroundColor: '#f9f9f9',
    },
    addButton: {
        padding: 12,
        alignItems: 'center',
        backgroundColor: '#8b1b41',
        borderRadius: 8,
        marginTop: 5,
    },
    addButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: 'white',
    },
    contactList: {
        flex: 1,
        padding: 10,
    },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 15,
        marginBottom: 10,
        borderRadius: 10,
    },
    cardContent: {
        flex: 1,
    },
    cardName: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    cardDetail: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
    deleteButton: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#ff4444',
        justifyContent: 'center',
        alignItems: 'center',
    },
    deleteButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    emptyText: {
        textAlign: 'center',
        fontSize: 16,
        color: '#666',
        marginTop: 50,
    },
});


export default ContactScreen;