import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, Image, Alert } from 'react-native';
import { FIREBASE_DB, FIREBASE_AUTH } from '../firebaseConfig';
import { doc, getDoc, updateDoc, onSnapshot } from 'firebase/firestore';

const WalletScreen = ({ navigation }) => {
  const [balance, setBalance] = useState(0);
  const [spendings, setSpendings] = useState({
    Bills: 0,
    Education: 0,
    Entertainment: 0,
    'Food And Grocery': 0,
    'Online Shopping': 0,
  });

  const user = FIREBASE_AUTH.currentUser;

  useEffect(() => {
    const docRef = doc(FIREBASE_DB, 'profiles', user.uid);
    
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const profileData = docSnap.data();
        setBalance(profileData.balance || profileData.salary);
        setSpendings(profileData.spendings || {
          Bills: 0,
          Education: 0,
          Entertainment: 0,
          'Food And Grocery': 0,
          'Online Shopping': 0,
        });
      }
    });

    return () => unsubscribe();
  }, [user]);

  const addSpending = async ({ category, amount }) => {
    if (amount > balance) {
      alert(
        `Your balance is ${balance}$. You cannot add this spending as it exceeds your current balance.`,
        [{ text: 'OK' }]
      );
      return;
    }

    const updatedSpendings = {
      ...spendings,
      [category]: spendings[category] + amount,
    };
    const newBalance = balance - amount;

    setSpendings(updatedSpendings);
    setBalance(newBalance);

    try {
      const docRef = doc(FIREBASE_DB, 'profiles', user.uid);
      await updateDoc(docRef, {
        balance: newBalance,
        spendings: updatedSpendings,
      });
    } catch (error) {
      console.error('Error updating profile: ', error);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </Pressable>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Your Wallet</Text>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>Balance: {balance}$</Text>
        <Text style={styles.infoText}>Total Spendings: {Object.values(spendings).reduce((a, b) => a + b, 0)}$</Text>
        <Text style={styles.infoText}>Bills: {spendings.Bills}$</Text>
        <Text style={styles.infoText}>Education: {spendings.Education}$</Text>
        <Text style={styles.infoText}>Entertainment: {spendings.Entertainment}$</Text>
        <Text style={styles.infoText}>Food And Grocery: {spendings['Food And Grocery']}$</Text>
        <Text style={styles.infoText}>Online Shopping: {spendings['Online Shopping']}$</Text>
      </View>
      <Pressable style={styles.button} onPress={() => navigation.navigate('Profile')}>
        <Text style={styles.buttonText}>Go to your profile</Text>
      </Pressable>
      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate('AddSpending', { addSpending })}
      >
        <Text style={styles.buttonText}>Add Spending</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 16,
    backgroundColor: '#000',
    padding: 10,
    borderRadius: 5,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  infoContainer: {
    width: '80%',
    marginBottom: 16,
  },
  infoText: {
    backgroundColor: '#4CAF50',
    color: '#fff',
    padding: 12,
    marginBottom: 8,
    borderRadius: 25,
    textAlign: 'center',
  },
  button: {
    width: '80%',
    backgroundColor: '#000',
    padding: 12,
    marginBottom: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default WalletScreen;
