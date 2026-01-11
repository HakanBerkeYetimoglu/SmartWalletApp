import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Image, Picker, Alert } from 'react-native';

const AddSpendingScreen = ({ navigation, route }) => {
  const [selectedCategory, setSelectedCategory] = useState('Education');
  const [value, setValue] = useState('');

  const handleAddSpending = () => {
    const amount = parseFloat(value);
    const currentBalance = route.params.balance;

    if (isNaN(amount) || amount <= 0) {
      alert("Invalid Amount", "Please enter a valid amount greater than zero.");
      return;
    }

    if (amount > currentBalance) {
      alert("Insufficient Balance", `Your balance is ${currentBalance}$. You cannot spend more than your available balance.`);
      return;
    }

    const spending = {
      category: selectedCategory,
      amount: amount,
    };

    
    route.params.addSpending(spending);

   
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </Pressable>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Add Spending</Text>
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Select Category:</Text>
        <Picker
          selectedValue={selectedCategory}
          style={styles.picker}
          onValueChange={(itemValue) => setSelectedCategory(itemValue)}
        >
          <Picker.Item label="Bills" value="Bills" />
          <Picker.Item label="Education" value="Education" />
          <Picker.Item label="Entertainment" value="Entertainment" />
          <Picker.Item label="Food And Grocery" value="Food And Grocery" />
          <Picker.Item label="Online Shopping" value="Online Shopping" />
        </Picker>
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Value:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter amount"
          inputMode="numeric"
          value={value}
          onChangeText={(text) => setValue(text)}
        />
      </View>
      <Pressable style={styles.button} onPress={handleAddSpending}>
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
  inputContainer: {
    width: '80%',
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    marginBottom: 8,
  },
  picker: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#4CAF50',
    padding: 12,
    borderRadius: 25,
    backgroundColor: '#E8F5E9',
    textAlign: 'center',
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

export default AddSpendingScreen;
