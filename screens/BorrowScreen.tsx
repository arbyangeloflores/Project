import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { doc, setDoc, updateDoc, increment } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage, auth } from '../services/firebase';
import { Transaction, Book } from '../types';
import * as ImagePicker from 'expo-image-picker';

interface Props {
  navigation: any;
  route: any;
}

const BorrowScreen: React.FC<Props> = ({ navigation, route }) => {
  const { book }: { book: Book } = route.params;
  const [proofUrl, setProofUrl] = useState<string>('');

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      const response = await fetch(uri);
      const blob = await response.blob();
      const storageRef = ref(storage, `proofs/${Date.now()}.jpg`);
      await uploadBytes(storageRef, blob);
      const url = await getDownloadURL(storageRef);
      setProofUrl(url);
    }
  };

  const handleBorrow = async () => {
    if (!auth.currentUser) return;
    const transaction: Transaction = {
      id: Date.now().toString(),
      userId: auth.currentUser.uid,
      bookId: book.id,
      type: 'borrow',
      status: 'pending',
      proofOfPaymentUrl: proofUrl,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    try {
      await setDoc(doc(db, 'transactions', transaction.id), transaction);
      await updateDoc(doc(db, 'books', book.id), {
        availableCopies: increment(-1),
      });
      Alert.alert('Success', 'Borrow request submitted');
      navigation.goBack();
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Borrow {book.title}</Text>
      <TouchableOpacity style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Upload Proof of Payment</Text>
      </TouchableOpacity>
      {proofUrl && <Text>Proof uploaded</Text>}
      <TouchableOpacity style={styles.button} onPress={handleBorrow}>
        <Text style={styles.buttonText}>Submit Borrow Request</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  button: { backgroundColor: '#007bff', padding: 15, borderRadius: 5, alignItems: 'center', marginBottom: 10 },
  buttonText: { color: '#fff', fontSize: 16 },
});

export default BorrowScreen;