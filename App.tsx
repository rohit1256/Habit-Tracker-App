import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { AuthProvider } from './src/contexts/AuthContext';
import { HabitProvider } from './src/contexts/HabitContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import toastConfig from './src/components/toast';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <AuthProvider>
        <HabitProvider>
          <AppNavigator />
          <Toast config={toastConfig} />
        </HabitProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

export default App;
