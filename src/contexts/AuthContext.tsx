import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { TUser } from '../types/user';
import {
  findUserByCredentials,
  findUserById,
  getActiveSession,
  getUsersList,
  saveUser,
  setActiveSession,
} from '../services/storage/asyncStorage';
import { generateUUID } from '../utility/uuid';

export interface TAuthContextType {
  user: TUser | null;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  register: (values: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<TAuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<TUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initial session boot check
  useEffect(() => {
    const checkSession = async () => {
      try {
        const session = await getActiveSession();
        if (session && session.activeUserId) {
          const activeUser = await findUserById(session.activeUserId);
          if (activeUser) {
            setUser(activeUser);
          } else {
            await setActiveSession(null);
          }
        }
      } catch (err) {
        console.error('Error during initial session check', err);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();
  }, []);

  const refreshUser = useCallback(async () => {
    if (user) {
      const updated = await findUserById(user.userId);
      if (updated) {
        setUser(updated);
      }
    }
  }, [user]);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const foundUser = await findUserByCredentials(email, password);
      if (!foundUser) {
        return { success: false, error: 'Invalid email address or password' };
      }

      setUser(foundUser);
      await setActiveSession(foundUser.userId);
      return { success: true };
    } catch (err) {
      return { success: false, error: 'Login error occurred' };
    }
  };

  const register = async (values: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }): Promise<{ success: boolean; error?: string }> => {
    try {
      const users = await getUsersList();
      const normalizedEmail = values.email.trim().toLowerCase();

      // Check if email already exists
      const isUserExists = users.some(u => u.email.toLowerCase() === normalizedEmail);
      if (isUserExists) {
        return { success: false, error: 'Email address is already registered' };
      }

      const userId = `user_${generateUUID().substring(0, 8)}_${normalizedEmail.replace(/[^a-z0-9]/g, '_')}`;
      const lookupKey = `${normalizedEmail}:${values.password}`;

      const newUser: TUser = {
        userId,
        name: values.name.trim(),
        email: normalizedEmail,
        phone: values.phone.trim(),
        authCredentials: { lookupKey },
        createdAt: new Date().toISOString(),
        habits: [],
        completionLogs: [],
      };

      await saveUser(newUser);
      await setActiveSession(userId);
      setUser(newUser);

      return { success: true };
    } catch (err) {
      return { success: false, error: 'Registration error occurred' };
    }
  };

  const logout = async () => {
    await setActiveSession(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): TAuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
