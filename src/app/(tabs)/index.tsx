import { useState } from "react";
import { Container } from "@/components/ui/container";
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  SectionList, 
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert
} from "react-native";
import { Dropdown } from 'react-native-element-dropdown';

interface Character {
  id: string;
  name: string;
  class: string;
  power: number;
  image: string;
}

interface SectionData {
  title: string;
  data: Character[];
}

const AVAILABLE_IMAGES = [
  { id: 'warrior', url: 'https://static.vecteezy.com/system/resources/thumbnails/048/948/762/small/spartan-logo-spartan-warrior-holding-sword-transparent-background-png.png' },
  { id: 'mage', url: 'https://images.vexels.com/media/users/3/241441/isolated/preview/25ef06f9b25e412df07c18d364811d8c-floating-wizard-illustration.png' },
  { id: 'healer', url: 'https://png.pngtree.com/png-clipart/20250127/original/pngtree-friendly-forest-healer-png-image_20054238.png' },
];

const CLASSES = [
  { label: 'Warrior', value: 'warrior' },
  { label: 'Mage', value: 'mage' },
  { label: 'Healer', value: 'healer' },
];

const ListScreen = () => {
  const [characters, setCharacters] = useState<Character[]>([
    {
      id: '1',
      name: 'Artem',
      class: 'warrior',
      power: 85,
      image: 'https://static.vecteezy.com/system/resources/thumbnails/048/948/762/small/spartan-logo-spartan-warrior-holding-sword-transparent-background-png.png'
    },
    {
      id: '2',
      name: 'Daniel',
      class: 'mage',
      power: 95,
      image: 'https://images.vexels.com/media/users/3/241441/isolated/preview/25ef06f9b25e412df07c18d364811d8c-floating-wizard-illustration.png'
    },
    {
      id: '3',
      name: 'Vlad',
      class: 'healer',
      power: 78,
      image: 'https://png.pngtree.com/png-clipart/20250127/original/pngtree-friendly-forest-healer-png-image_20054238.png'
    },
  ]);

  const [newCharacter, setNewCharacter] = useState({
    name: '',
    class: '',
    power: '',
    image: ''
  });

  const addCharacter = () => {
    if (!newCharacter.name || !newCharacter.class || !newCharacter.power || !newCharacter.image) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const powerNum = parseInt(newCharacter.power);
    if (isNaN(powerNum) || powerNum < 1 || powerNum > 100) {
      Alert.alert('Error', 'Power must be in range of 1 to 100');
      return;
    }

    const character: Character = {
      id: Date.now().toString(),
      name: newCharacter.name,
      class: newCharacter.class,
      power: powerNum,
      image: newCharacter.image
    };

    setCharacters([...characters, character]);
    setNewCharacter({ name: '', class: '', power: '', image: '' });
  };

  const getSections = (): SectionData[] => {
    const grouped = characters.reduce<Record<string, Character[]>>((acc, char) => {
      const className = CLASSES.find(c => c.value === char.class)?.label || char.class;
      if (!acc[className]) {
        acc[className] = [];
      }
      acc[className].push(char);
      return acc;
    }, {});

    return Object.entries(grouped).map(([title, data]) => ({
      title,
      data
    }));
  };

  const getClassName = (classValue: string) => {
    return CLASSES.find(c => c.value === classValue)?.label || classValue;
  };

  const renderCharacter = ({ item }: { item: Character }) => (
    <View 
      style={styles.characterCard}
    >
      <Image source={{ uri: item.image }} style={styles.characterImage} />
      <View style={styles.characterInfo}>
        <Text style={styles.characterName}>{item.name}</Text>
        <Text style={styles.characterClass}>{getClassName(item.class)}</Text>
        <View style={styles.powerContainer}>
          <Text style={styles.characterPower}>Power: {item.power}</Text>
        </View>
      </View>
    </View>
  );

  const renderSectionHeader = ({ section }: { section: SectionData }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{section.title}</Text>
      <Text style={styles.sectionCount}>{section.data.length} characters</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Container style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Character catalog</Text>
      </Container>

      <Container style={styles.formContainer}>
        <Text style={styles.formTitle}>Add new character</Text>
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={newCharacter.name}
          onChangeText={(text) => setNewCharacter({...newCharacter, name: text})}
        />

        <Dropdown
          style={styles.dropdown}
          placeholderStyle={styles.placeholderText}
          selectedTextStyle={styles.selectedText}
          placeholder="Select class"
          data={CLASSES}
          labelField="label"
          valueField="value"
          value={newCharacter.class}
          onChange={item => setNewCharacter({...newCharacter, class: item.value})}
        />

        <TextInput
          style={styles.input}
          placeholder="Power (1-100)"
          keyboardType="numeric"
          value={newCharacter.power}
          onChangeText={(text) => setNewCharacter({...newCharacter, power: text})}
        />

        <Text style={styles.imagePickerLabel}>Select image:</Text>
        <FlatList
          data={AVAILABLE_IMAGES}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.imagePicker}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.imageOption,
                newCharacter.image === item.url && styles.imageOptionSelected
              ]}
              onPress={() => setNewCharacter({...newCharacter, image: item.url})}
            >
              <Image source={{ uri: item.url }} style={styles.imageOptionImage} />
            </TouchableOpacity>
          )}
          keyExtractor={item => item.id}
        />

        <TouchableOpacity 
          style={styles.addButton}
          onPress={addCharacter}
        >
          <Text style={styles.addButtonText}>Add character</Text>
        </TouchableOpacity>
      </Container>

      <Container>
        <SectionList
          sections={getSections()}
          scrollEnabled={false}
          renderItem={renderCharacter}
          renderSectionHeader={renderSectionHeader}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.sectionList}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No characters</Text>
              <Text style={styles.emptySubtext}>Add your first character</Text>
            </View>
          }
        />
      </Container>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerContainer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#722b48',
    marginTop: 10,
  },
  formContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#722b48',
    marginBottom: 15,
    textAlign: 'center',
  },
  dropdown: {
    height: 50,
    borderWidth: 2,
    borderColor: '#722b48',
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor: 'white',
    marginBottom: 15,
  },
  placeholderText: {
    fontSize: 16,
    color: '#999',
  },
  selectedText: {
    fontSize: 16,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  addButton: {
    backgroundColor: '#722b48',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 5,
  },
  addButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  sectionList: {
    paddingBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#e8d5d8',
    borderRadius: 10,
    marginBottom: 10,
  },
  sectionHeaderText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#722b48',
  },
  sectionCount: {
    fontSize: 14,
    color: '#666',
  },
  characterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  characterImage: {
    width: 60,
    height: 60,
    marginRight: 15,
  },
  characterInfo: {
    flex: 1,
  },
  characterName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  characterClass: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  powerContainer: {
    marginTop: 4,
  },
  characterPower: {
    fontSize: 14,
    color: '#722b48',
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
  imagePickerLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  imagePicker: {
    marginBottom: 15,
  },
  imageOption: {
    width: 60,
    height: 60,
    marginRight: 10,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ddd',
    padding: 5,
    backgroundColor: '#f9f9f9',
  },
  imageOptionSelected: {
    borderColor: '#722b48',
    backgroundColor: '#e8d5d8',
  },
  imageOptionImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
});

export default ListScreen;