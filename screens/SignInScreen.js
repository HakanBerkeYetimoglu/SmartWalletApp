import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { FIREBASE_AUTH } from '../firebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';

const SignInScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(FIREBASE_AUTH, email, password);
      const user = userCredential.user;
      if (user) {
        alert('Sign in successful!');
        navigation.navigate('Wallet', { email: user.email });
      }
    } catch (error) {
      console.log(`Error code: ${error.code}`);
      handleSignInError(error);
    }
  };

  const handleSignInError = (error) => {
    switch (error.code) {
      case 'auth/wrong-password':
        alert('Incorrect password. Please try again.');
        break;
      case 'auth/user-not-found':
        alert('No user found with this email. Please sign up.');
        break;
      case 'auth/invalid-email':
        alert('Invalid email format. Please check and try again.');
        break;
      case 'auth/network-request-failed':
        alert('Network error. Please try again later.');
        break;
      default:
        alert(`Error signing in: ${error.message}`);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Welcome to SMART BUDGET</Text>
      <Text style={styles.subtitle}>
        Your money has never been this controlled, has it? Immerse yourself in us and let us control your spending
      </Text>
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
      <TouchableOpacity style={styles.button} onPress={handleSignIn}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('PasswordRecovery')}>
        <Text style={styles.buttonText}>Forget Password</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.googleButton} onPress={() => alert('Sign in with Google')}>
        <Image source={require('../assets/google.png')} style={styles.googleLogo} />
        <Text style={styles.googleButtonText}>Sign in with Google</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
        <Text style={styles.link}>
          <Text style={styles.linkTextBlack}>Don't have an account? </Text>
          <Text style={styles.linkTextGreen}>Sign Up</Text>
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

export default SignInScreen;
