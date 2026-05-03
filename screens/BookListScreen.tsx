import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../services/firebase';
import { Book } from '../types';

interface Props {
  navigation: any;
}

const BookListScreen: React.FC<Props> = ({ navigation }) => {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    const fetchBooks = async () => {
      const querySnapshot = await getDocs(collection(db, 'books'));
      const booksData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Book));
      setBooks(booksData);
    };
    fetchBooks();
  }, []);

  const renderBook = ({ item }: { item: Book }) => (
    <TouchableOpacity style={styles.bookItem} onPress={() => navigation.navigate('BookDetail', { book: item })}>
      <Text style={styles.bookTitle}>{item.title}</Text>
      <Text>{item.author}</Text>
      <Text>Available: {item.availableCopies}/{item.totalCopies}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Book List</Text>
      <FlatList
        data={books}
        renderItem={renderBook}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  bookItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#ccc' },
  bookTitle: { fontSize: 18, fontWeight: 'bold' },
});

export default BookListScreen;