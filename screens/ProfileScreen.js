import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, Image } from 'react-native';
import { FIREBASE_DB, FIREBASE_AUTH } from '../firebaseConfig';
import { doc, getDoc, updateDoc, onSnapshot } from 'firebase/firestore';

const ProfileScreen = ({ navigation }) => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    salary: '',
    job: '',
  });

  const user = FIREBASE_AUTH.currentUser;

  useEffect(() => {
    const docRef = doc(FIREBASE_DB, 'profiles', user.uid);

    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const profileData = docSnap.data();
        if (!profileData.balance && profileData.salary) {
          profileData.balance = profileData.salary;
          updateDoc(docRef, { balance: profileData.salary });
        }
        setProfile(profileData);
      }
    });

    return () => unsubscribe();
  }, [user]);

  return (
    <View style={styles.container}>
      <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </Pressable>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Your Profile</Text>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>Name: {profile.name}</Text>
        <Text style={styles.infoText}>Email: {profile.email}</Text>
        <Text style={styles.infoText}>Your Salary: {profile.salary}$</Text>
        <Text style={styles.infoText}>Your Job: {profile.job}</Text>
      </View>
      <Pressable style={styles.button} onPress={() => navigation.navigate('Wallet')}>
        <Text style={styles.buttonText}>Go to your wallet</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={() => navigation.navigate('EditProfile')}>
        <Text style={styles.buttonText}>Edit Profile</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={() => FIREBASE_AUTH.signOut().then(() => navigation.navigate('SignIn'))}>
        <Text style={styles.buttonText}>Log Out</Text>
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

export default ProfileScreen;
