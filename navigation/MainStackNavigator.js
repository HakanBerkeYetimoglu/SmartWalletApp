  import React from 'react';
  import { NavigationContainer } from '@react-navigation/native';
  import { createStackNavigator } from '@react-navigation/stack';
  import IntroductionScreen1 from '../screens/IntroductionScreen1';
  import IntroductionScreen2 from '../screens/IntroductionScreen2';
  import SignUpScreen from '../screens/SignUpScreen';
  import SignInScreen from '../screens/SignInScreen';
  import PasswordRecoveryScreen from '../screens/PasswordRecoveryScreen';
  import WalletScreen from '../screens/WalletScreen';
  import AddSpendingScreen from '../screens/AddSpendingScreen';
  import ProfileScreen from '../screens/ProfileScreen';
  import EditProfileScreen from '../screens/EditProfileScreen';

  const Stack = createStackNavigator();

  const MainStackNavigator = () => {
    return (
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Introduction1">
          <Stack.Screen name="Introduction1" component={IntroductionScreen1} />
          <Stack.Screen name="Introduction2" component={IntroductionScreen2} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
          <Stack.Screen name="SignIn" component={SignInScreen} />
          <Stack.Screen name="PasswordRecovery" component={PasswordRecoveryScreen} />
          <Stack.Screen name="Wallet" component={WalletScreen} />
          <Stack.Screen name="AddSpending" component={AddSpendingScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    );
  };

  export default MainStackNavigator;
