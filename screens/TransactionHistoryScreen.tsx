import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db, auth } from '../services/firebase';
import { Transaction } from '../types';

const TransactionHistoryScreen: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      if (!auth.currentUser) return;
      const q = query(collection(db, 'transactions'), where('userId', '==', auth.currentUser.uid));
      const querySnapshot = await getDocs(q);
      const transData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Transaction));
      setTransactions(transData);
    };
    fetchTransactions();
  }, []);

  const renderTransaction = ({ item }: { item: Transaction }) => (
    <View style={styles.transactionItem}>
      <Text>Book ID: {item.bookId}</Text>
      <Text>Type: {item.type}</Text>
      <Text>Status: {item.status}</Text>
      <Text>Created: {(item.createdAt as any)?.toDate ? (item.createdAt as any).toDate().toLocaleDateString() : new Date(item.createdAt).toLocaleDateString()}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transaction History</Text>
      <FlatList
        data={transactions}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  transactionItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#ccc' },
});

export default TransactionHistoryScreen;