import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Book } from '../types';

interface Props {
  navigation: any;
  route: any;
}

const BookDetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const { book }: { book: Book } = route.params;

  const handleBorrow = () => {
    navigation.navigate('Borrow', { book });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.author}>by {book.author}</Text>
      <Text style={styles.description}>{book.description}</Text>
      <Text>ISBN: {book.isbn}</Text>
      <Text>Category: {book.category}</Text>
      <Text>Available: {book.availableCopies}/{book.totalCopies}</Text>
      {book.availableCopies > 0 && (
        <TouchableOpacity style={styles.button} onPress={handleBorrow}>
          <Text style={styles.buttonText}>Borrow Book</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  author: { fontSize: 18, marginBottom: 20 },
  description: { marginBottom: 20 },
  button: { backgroundColor: '#007bff', padding: 15, borderRadius: 5, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontSize: 16 },
});

export default BookDetailScreen;