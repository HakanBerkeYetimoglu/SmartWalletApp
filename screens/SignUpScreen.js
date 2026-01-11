import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { FIREBASE_AUTH, FIREBASE_DB } from '../firebaseConfig';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';

const SignUpScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignUp = async () => {
    if (!validateEmail(email)) {
      alert("Invalid email format!");
      return;
    }
    
    if (password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(FIREBASE_AUTH, email, password);
      const user = userCredential.user;
      await setDoc(doc(FIREBASE_DB, 'profiles', user.uid), {
        name,
        email,
        salary: 0,
        job: ''
      });
      alert('Sign up successful!');
      navigation.navigate('SignIn');
    } catch (error) {
      alert(`Error signing up: ${error.message}`);
    }
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Welcome to SMART BUDGET</Text>
      <Text style={styles.subtitle}>Let's get you started with your wallet</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Your Full Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter Your Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />
      <TouchableOpacity style={styles.button} onPress={handleSignUp}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.googleButton} onPress={() => alert('Sign up with Google')}>
        <Image source={require('../assets/google.png')} style={styles.googleLogo} />
        <Text style={styles.googleButtonText}>Sign up with Google</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
        <Text style={styles.link}>
          <Text style={styles.linkTextBlack}>Already have an account? </Text>
          <Text style={styles.linkTextGreen}>Sign In</Text>
        </Text>
      </TouchableOpacity>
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
  logo: {
    width: 80,
    height: 80,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#4CAF50',
    padding: 12,
    marginBottom: 16,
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
  googleButton: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 16,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleLogo: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  googleButtonText: {
    fontWeight: 'bold',
  },
  link: {
    marginTop: 16,
    flexDirection: 'row',
  },
  linkTextBlack: {
    color: '#000',
  },
  linkTextGreen: {
    color: '#4CAF50',
  },
});

export default SignUpScreen;
