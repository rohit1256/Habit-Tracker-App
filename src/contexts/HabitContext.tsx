import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { TCompletionLog, THabit } from '../types/habit';
import { useAuth } from './AuthContext';
import {
  updateActiveUserHabits,
  updateActiveUserLogs,
} from '../services/storage/asyncStorage';
import { generateUUID } from '../utility/uuid';
import { formatDateToYYYYMMDD } from '../utility/dateUtils';

export interface THabitContextType {
  habits: THabit[];
  completionLogs: TCompletionLog[];
  createHabit: (habitData: Omit<THabit, 'id' | 'createdAt'>) => Promise<void>;
  updateHabit: (habit: THabit) => Promise<void>;
  deleteHabit: (habitId: string) => Promise<void>;
  toggleMarkAsDone: (habitId: string, dateStr?: string) => Promise<void>;
  getHabitById: (habitId: string) => THabit | undefined;
  isCompletedOnDate: (habitId: string, dateStr?: string) => boolean;
  getCompletedCountOnDate: (habitId: string, dateStr?: string) => number;
}

const HabitContext = createContext<THabitContextType | undefined>(undefined);

export const HabitProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, refreshUser } = useAuth();
  const [habits, setHabits] = useState<THabit[]>([]);
  const [completionLogs, setCompletionLogs] = useState<TCompletionLog[]>([]);

  // Sync state when active user changes
  useEffect(() => {
    if (user) {
      setHabits(user.habits || []);
      setCompletionLogs(user.completionLogs || []);
    } else {
      setHabits([]);
      setCompletionLogs([]);
    }
  }, [user]);

  const createHabit = async (habitData: Omit<THabit, 'id' | 'createdAt'>) => {
    if (!user) return;

    const newHabit: THabit = {
      ...habitData,
      id: generateUUID(),
      createdAt: new Date().toISOString(),
    };

    const updatedHabits = [...habits, newHabit];
    setHabits(updatedHabits);
    await updateActiveUserHabits(user.userId, updatedHabits);
    await refreshUser();
  };

  const updateHabit = async (updatedHabit: THabit) => {
    if (!user) return;

    const updatedHabits = habits.map(h => (h.id === updatedHabit.id ? updatedHabit : h));
    setHabits(updatedHabits);
    await updateActiveUserHabits(user.userId, updatedHabits);
    await refreshUser();
  };

  const deleteHabit = async (habitId: string) => {
    if (!user) return;

    const updatedHabits = habits.filter(h => h.id !== habitId);
    const updatedLogs = completionLogs.filter(l => l.habitId !== habitId);

    setHabits(updatedHabits);
    setCompletionLogs(updatedLogs);

    await updateActiveUserHabits(user.userId, updatedHabits);
    await updateActiveUserLogs(user.userId, updatedLogs);
    await refreshUser();
  };

  const isCompletedOnDate = useCallback(
    (habitId: string, dateStr: string = formatDateToYYYYMMDD()): boolean => {
      const habit = habits.find(h => h.id === habitId);
      if (!habit) return false;

      const target = habit.timesPerDay || 1;
      const log = completionLogs.find(l => l.habitId === habitId && l.date === dateStr);
      return !!log && log.count >= target;
    },
    [habits, completionLogs]
  );

  const getCompletedCountOnDate = useCallback(
    (habitId: string, dateStr: string = formatDateToYYYYMMDD()): number => {
      const log = completionLogs.find(l => l.habitId === habitId && l.date === dateStr);
      return log ? log.count : 0;
    },
    [completionLogs]
  );

  const toggleMarkAsDone = async (
    habitId: string,
    dateStr: string = formatDateToYYYYMMDD()
  ) => {
    if (!user) return;

    const habit = habits.find(h => h.id === habitId);
    if (!habit) return;

    const todayStr = formatDateToYYYYMMDD();

    // can also un-mark it for the current day (past days cannot be modified)
    if (dateStr < todayStr) {
      return;
    }

    const existingLogIndex = completionLogs.findIndex(
      l => l.habitId === habitId && l.date === dateStr
    );

    let updatedLogs = [...completionLogs];
    const targetCount = habit.timesPerDay || 1;

    if (existingLogIndex >= 0) {
      const currentLog = completionLogs[existingLogIndex];
      if (currentLog.count >= targetCount) {
        // Toggle OFF (un-mark for current day)
        updatedLogs = completionLogs.filter((_, idx) => idx !== existingLogIndex);
      } else {
        // Increment completion count
        updatedLogs[existingLogIndex] = {
          ...currentLog,
          count: currentLog.count + 1,
          updatedAt: new Date().toISOString(),
        };
      }
    } else {
      // First completion for this date
      updatedLogs.push({
        id: generateUUID(),
        habitId,
        date: dateStr,
        count: 1,
        updatedAt: new Date().toISOString(),
      });
    }

    setCompletionLogs(updatedLogs);
    await updateActiveUserLogs(user.userId, updatedLogs);
    await refreshUser();
  };

  const getHabitById = useCallback(
    (habitId: string): THabit | undefined => {
      return habits.find(h => h.id === habitId);
    },
    [habits]
  );

  return (
    <HabitContext.Provider
      value={{
        habits,
        completionLogs,
        createHabit,
        updateHabit,
        deleteHabit,
        toggleMarkAsDone,
        getHabitById,
        isCompletedOnDate,
        getCompletedCountOnDate,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
};

export const useHabits = (): THabitContextType => {
  const context = useContext(HabitContext);
  if (!context) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
};
