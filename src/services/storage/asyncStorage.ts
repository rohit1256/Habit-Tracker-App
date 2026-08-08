import AsyncStorage from '@react-native-async-storage/async-storage';
import { TCompletionLog, THabit } from '../../types/habit';
import { TActiveSession, TUser } from '../../types/user';

const USERS_STORAGE_KEY = '@habit_tracker_users';
const SESSION_STORAGE_KEY = '@habit_tracker_active_session';


//Get list of all registered users
export const getUsersList = async (): Promise<TUser[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(USERS_STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error reading users list from AsyncStorage', error);
    return [];
  }
};


//Save or Update a user record in the users list
export const saveUser = async (user: TUser): Promise<void> => {
  try {
    const users = await getUsersList();
    const existingUserIndex = users.findIndex(u => u.userId === user.userId);

    if (existingUserIndex >= 0) {
      users[existingUserIndex] = user;
    } else {
      users.push(user);
    }

    await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving user to AsyncStorage', error);
    throw error;
  }
};


//Find a user by matching email and password credentials
export const findUserByCredentials = async (
  email: string,
  password: string
): Promise<TUser | null> => {
  const users = await getUsersList();
  const lookupKey = `${email.trim().toLowerCase()}:${password}`;
  const foundUser = users.find(({authCredentials}) => authCredentials.lookupKey === lookupKey);
  return foundUser || null;
};


//Find user by userId
export const findUserById = async (userId: string): Promise<TUser | null> => {
  const users = await getUsersList();
  return users.find(u => u.userId === userId) || null;
};


//Get active session
export const getActiveSession = async (): Promise<TActiveSession | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(SESSION_STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Error reading active session', error);
    return null;
  }
};


//Set active session
export const setActiveSession = async (userId: string | null): Promise<void> => {
  try {
    if (userId === null) { // logout
      await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
    } else {
      const session: TActiveSession = {
        activeUserId: userId,
        loggedInAt: new Date().toISOString(),
      };
      await AsyncStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    }
  } catch (error) {
    console.error('Error setting active session', error);
    throw error;
  }
};


//Update habits for a specific user
export const updateActiveUserHabits = async (
  userId: string,
  habits: THabit[]
): Promise<void> => {
  const user = await findUserById(userId);
  if (user) {
    user.habits = habits;
    await saveUser(user);
  }
};


//Update completion logs for a specific user
export const updateActiveUserLogs = async (
  userId: string,
  completionLogs: TCompletionLog[]
): Promise<void> => {
  const user = await findUserById(userId);
  if (user) {
    user.completionLogs = completionLogs;
    await saveUser(user);
  }
};
