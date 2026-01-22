import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { db } from './firebase';

export default function HomeScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null); // Track expanded note

  // Fetch notes from Firestore
  const fetchNotes = async () => {
    try {
      const q = query(collection(db, 'notes'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const notesArray = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNotes(notesArray);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Add note
  const addNote = async () => {
    if (!title || !content) return Alert.alert('Error', 'Enter title & content');

    try {
      await addDoc(collection(db, 'notes'), {
        title, content, createdAt: new Date()
      });
      setTitle('');
      setContent('');
      fetchNotes();
      Alert.alert('Success', 'Note added!');
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Check console');
    }
  };

  // Delete note
  const deleteNote = async (id) => {
    try {
      await deleteDoc(doc(db, 'notes', id));
      fetchNotes();
      Alert.alert('Deleted', 'Note removed successfully');
    } catch (error) {
      console.log(error);
    }
  };

  // Filter notes for search
  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Add Note Section */}
      <TextInput
        placeholder="Title"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        placeholder="Content"
        style={[styles.input, { height: 100 }]}
        value={content}
        onChangeText={setContent}
        multiline
      />
      <Button title="Add Note" onPress={addNote} />

      {/* Search */}
      <TextInput
        placeholder="Search notes..."
        style={[styles.input, { marginTop: 20 }]}
        value={search}
        onChangeText={setSearch}
      />

      {/* Notes List */}
      <FlatList
        data={filteredNotes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.note}>
            <Text style={styles.noteTitle}>{item.title}</Text>

            <TouchableOpacity onPress={() => setExpandedId(expandedId === item.id ? null : item.id)}>
              <Text>
                {expandedId === item.id
                  ? item.content
                  : item.content.length > 50
                  ? item.content.substring(0, 50) + '...'
                  : item.content
                }
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => deleteNote(item.id)} style={styles.deleteBtn}>
              <Text style={{ color: 'white' }}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,marginTop:40},
  input:{borderWidth:1,borderColor:'#ccc',padding:10,marginBottom:10,borderRadius:5},
  note:{padding:10,borderWidth:1,borderColor:'#ccc',borderRadius:5,marginBottom:10},
  noteTitle:{fontWeight:'bold',fontSize:16},
  deleteBtn:{backgroundColor:'red',padding:5,marginTop:5,borderRadius:5,alignItems:'center'}
});
