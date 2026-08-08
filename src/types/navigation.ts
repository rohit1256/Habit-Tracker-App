import { THabit } from './habit';

export type TAuthStackParamList = {
  RegistrationScreen: undefined;
  LoginScreen: undefined;
};

export type TMainStackParamList = {
  HabitListScreen: undefined;
  AddEditHabitScreen: { habit?: THabit };
  HabitDetailsScreen: { habitId: string };
};

export type TRootStackParamList = TAuthStackParamList & TMainStackParamList;
