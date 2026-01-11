import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';

const IntroductionScreen2 = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>SMART BUDGET Features</Text>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>- Track spending by category</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>- Set and monitor budgets</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>- Receive spending alerts</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>- View detailed expense reports</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>- Get insights with spending analytics</Text>
      </View>
      <Pressable style={styles.button} onPress={() => navigation.navigate('SignIn')}>
        <Text style={styles.buttonText}>Get Started</Text>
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
  logo: {
    width: 120,
    height: 120,
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
  },
  infoContainer: {
    width: '80%',
    backgroundColor: '#4CAF50',
    padding: 12,
    marginBottom: 16,
    borderRadius: 25,
  },
  infoText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  button: {
    width: '80%',
    backgroundColor: '#000',
    padding: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default IntroductionScreen2;
