import React from 'react';
import { StatusBar } from 'expo-status-bar';
import MainStackNavigator from './navigation/MainStackNavigator';
import { LogBox } from 'react-native';
import './firebaseConfig'; 


LogBox.ignoreLogs(['Warning: ...']);

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <MainStackNavigator />
    </>
  );
}
