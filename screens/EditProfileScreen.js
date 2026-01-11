import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Image } from 'react-native';
import { FIREBASE_DB, FIREBASE_AUTH } from '../firebaseConfig';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

const EditProfileScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [salary, setSalary] = useState('');
  const [job, setJob] = useState('');

  const user = FIREBASE_AUTH.currentUser;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const docRef = doc(FIREBASE_DB, 'profiles', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const profileData = docSnap.data();
          setName(profileData.name);
          setEmail(profileData.email);
          setSalary(profileData.salary.toString());
          setJob(profileData.job);
        }
      } catch (error) {
        console.error('Error fetching profile: ', error);
      }
    };

    fetchProfile();
  }, [user]);

  const handleEditProfile = async () => {
    try {
      const docRef = doc(FIREBASE_DB, 'profiles', user.uid);
      await updateDoc(docRef, {
        name,
        email,
        salary: parseFloat(salary),
        job,
        balance: parseFloat(salary),
        spendings: {
          Bills: 0,
          Education: 0,
          Entertainment: 0,
          'Food And Grocery': 0,
          'Online Shopping': 0,
        },
      });
      alert('Profile updated successfully!');
      navigation.goBack();
    } catch (error) {
      console.error('Error updating profile: ', error);
      alert('Error updating profile: ', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </Pressable>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Edit Profile</Text>
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Name:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Email:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
        />
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Your Salary:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your salary"
          keyboardType="numeric"
          value={salary}
          onChangeText={setSalary}
        />
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Your Job:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your job"
          value={job}
          onChangeText={setJob}
        />
      </View>
      <Pressable style={styles.button} onPress={handleEditProfile}>
        <Text style={styles.buttonText}>Edit Your Profile</Text>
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
  inputContainer: {
    width: '80%',
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#4CAF50',
    padding: 12,
    borderRadius: 25,
    backgroundColor: '#E8F5E9',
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

export default EditProfileScreen;
