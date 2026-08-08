import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TAuthStackParamList } from '../types/navigation';
import { Routes } from '../constants/routes';
import { RegistrationScreen } from '../screens/RegistrationScreen';
import { LoginScreen } from '../screens/LoginScreen';

const Stack = createNativeStackNavigator<TAuthStackParamList>();

export const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName={Routes.LOGIN}
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name={Routes.LOGIN} component={LoginScreen} />
      <Stack.Screen name={Routes.REGISTRATION} component={RegistrationScreen} />
    </Stack.Navigator>
  );
};
