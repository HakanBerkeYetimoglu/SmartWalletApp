import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';

const IntroductionScreen1 = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Welcome to SMART BUDGET</Text>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          Manage your finances effortlessly with SMART BUDGET. Take control of your spending and save more with our intuitive tools.
        </Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          Our app provides a comprehensive solution to track your expenses, set budgets, and achieve your financial goals. Join our community and start making smarter financial decisions today!
        </Text>
      </View>
      <Pressable style={styles.button} onPress={() => navigation.navigate('Introduction2')}>
        <Text style={styles.buttonText}>Next</Text>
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
  button: {
    width: '80%',
    backgroundColor: '#000',
    padding: 16,
    marginTop: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default IntroductionScreen1;
