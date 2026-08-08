import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TRootStackParamList } from '../types/navigation';
import { THabitFilter, TFrequency } from '../types/habit';
import { useAuth } from '../contexts/AuthContext';
import { useHabits } from '../contexts/HabitContext';
import { showSuccessToast, showInfoToast } from '../utility/toastHelpers';
import { calculateCurrentStreak, isHabitScheduledOnDate } from '../utility/streak';
import { formatDateToYYYYMMDD, getWeekDayFromDate } from '../utility/dateUtils';
import { colors } from '../constants/colors';
import { spacing } from '../constants/spacing';
import { CustomText } from '../components/customText/CustomText';
import { CustomButton } from '../components/button/CustomButton';
import { Chip } from '../components/chip/Chip';
import { HabitCard } from '../components/habitCard/HabitCard';
import { EmptyState } from '../components/emptyState/EmptyState';
import { ConfirmationPopup } from '../components/popup/ConfirmationPopup';
import { Routes } from '../constants/routes';
import { LogOut, User } from 'lucide-react-native';

type TProps = NativeStackScreenProps<TRootStackParamList, Routes.HABIT_LIST>;

export const HabitListScreen: React.FC<TProps> = ({ navigation }) => {
  const { user, logout } = useAuth();
  const { habits, completionLogs, toggleMarkAsDone, deleteHabit, isCompletedOnDate } = useHabits();

  const [activeFilter, setActiveFilter] = useState<THabitFilter>(THabitFilter.TODAY);
  const [deletingHabitId, setDeletingHabitId] = useState<string | null>(null);
  const [showLogoutModal, setShowLogoutModal] = useState<boolean>(false);

  const todayStr = formatDateToYYYYMMDD();
  const todayWeekday = getWeekDayFromDate(new Date());

  // Filtered habits logic
  const filteredHabits = useMemo(() => {
    return habits.filter(habit => {
      if (activeFilter === THabitFilter.TODAY) {
        // Today filter: Show only habits scheduled for current day
        return isHabitScheduledOnDate(habit, todayStr);
      }
      if (activeFilter === THabitFilter.THIS_WEEK) {
        // This Week filter: Show habits scheduled at least once in current week
        if (habit.frequency === TFrequency.DAILY) return true;
        return habit.selectedWeekdays.length > 0;
      }
      // All filter: show every habit
      return true;
    });
  }, [habits, activeFilter, todayStr]);

  const handleToggleDone = async (habitId: string) => {
    const wasCompleted = isCompletedOnDate(habitId, todayStr);
    await toggleMarkAsDone(habitId, todayStr);
    if (!wasCompleted) {
      showSuccessToast('Habit marked as done!');
    }
  };

  const confirmDelete = async () => {
    if (deletingHabitId) {
      await deleteHabit(deletingHabitId);
      setDeletingHabitId(null);
      showInfoToast('Habit removed successfully');
    }
  };

  const handleLogout = async () => {
    setShowLogoutModal(false);
    await logout();
    navigation.reset({
      index: 0,
      routes: [{ name: Routes.LOGIN }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      {/* App Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatarCircle}>
            <User color={colors.primary} size={20} />
          </View>
          <View>
            <CustomText variant="bold" style={styles.userName}>
              {user?.name || 'Habit Tracker'}
            </CustomText>
            <CustomText variant="caption" color={colors.textSecondary}>
              {user?.email || ''}
            </CustomText>
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setShowLogoutModal(true)}
          style={styles.logoutBtn}
        >
          <LogOut color={colors.danger} size={20} />
        </TouchableOpacity>
      </View>

      {/* Action Bar: Create Habit CTA & Filter Chips */}
      <View style={styles.actionBar}>
        <CustomButton
          title="+ Create Habit"
          onPress={() => navigation.navigate(Routes.ADD_EDIT_HABIT, {})}
          style={styles.createBtn}
        />

        {/* Habit Filters: Today (Default), This Week, All */}
        <View style={styles.filterRow}>
          <Chip
            label="Today"
            selected={activeFilter === THabitFilter.TODAY}
            onPress={() => setActiveFilter(THabitFilter.TODAY)}
          />
          <Chip
            label="This Week"
            selected={activeFilter === THabitFilter.THIS_WEEK}
            onPress={() => setActiveFilter(THabitFilter.THIS_WEEK)}
          />
          <Chip
            label="All Habits"
            selected={activeFilter === THabitFilter.ALL}
            onPress={() => setActiveFilter(THabitFilter.ALL)}
          />
        </View>
      </View>

      {/* Habit List */}
      <FlatList
        data={filteredHabits}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const streak = calculateCurrentStreak(item, completionLogs, todayStr);
          const isDone = isCompletedOnDate(item.id, todayStr);

          return (
            <HabitCard
              habit={item}
              currentStreak={streak}
              isCompletedToday={isDone}
              onToggleMarkAsDone={() => handleToggleDone(item.id)}
              onShow={() =>
                navigation.navigate(Routes.HABIT_DETAILS, { habitId: item.id })
              }
              onEdit={() =>
                navigation.navigate(Routes.ADD_EDIT_HABIT, { habit: item })
              }
              onDelete={() => setDeletingHabitId(item.id)}
            />
          );
        }}
        ListEmptyComponent={<EmptyState />}
      />

      {/* Confirmation Popup for Habit Deletion */}
      <ConfirmationPopup
        visible={!!deletingHabitId}
        title="Remove Habit"
        message="Are you sure, you want to remove this habit?"
        onYes={confirmDelete}
        onNo={() => setDeletingHabitId(null)}
      />

      {/* Confirmation Popup for Logout */}
      <ConfirmationPopup
        visible={showLogoutModal}
        title="Logout"
        message="Are you sure you want to logout from your account?"
        onYes={handleLogout}
        onNo={() => setShowLogoutModal(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  userName: {
    fontSize: 15,
  },
  logoutBtn: {
    padding: spacing.xs,
  },
  actionBar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  createBtn: {
    marginBottom: spacing.md,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
});
