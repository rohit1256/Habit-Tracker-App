import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TMainStackParamList } from '../types/navigation';
import { Routes } from '../constants/routes';
import { HabitListScreen } from '../screens/HabitListScreen';
import { CreateEditHabitScreen } from '../screens/CreateEditHabitScreen';
import { HabitDetailScreen } from '../screens/HabitDetailScreen';

const Stack = createNativeStackNavigator<TMainStackParamList>();

export const MainNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName={Routes.HABIT_LIST}
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name={Routes.HABIT_LIST} component={HabitListScreen} />
      <Stack.Screen name={Routes.ADD_EDIT_HABIT} component={CreateEditHabitScreen} />
      <Stack.Screen name={Routes.HABIT_DETAILS} component={HabitDetailScreen} />
    </Stack.Navigator>
  );
};
