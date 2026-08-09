import React, { useState, useMemo } from 'react';
import { View, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { ScreenWrapper, CustomBusinessHeader } from '../../../components/screenWrapper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TRootStackParamList } from '../../../types/navigation';
import { THabitFilter, TFrequency } from '../../../types/habit';
import { useHabits } from '../../../contexts/HabitContext';
import { showSuccessToast, showInfoToast } from '../../../utility/toastHelpers';
import { calculateCurrentStreak, isHabitScheduledOnDate } from '../../../utility/streak';
import { formatDateToYYYYMMDD, getWeekDayFromDate } from '../../../utility/dateUtils';
import { colors } from '../../../constants/colors';
import { Chip } from '../../../components/chip/Chip';
import { HabitCard } from '../../../components/habitCard/HabitCard';
import { EmptyState } from '../../../components/emptyState/EmptyState';
import { ConfirmationPopup } from '../../../components/popup/ConfirmationPopup';
import { Routes } from '../../../constants/routes';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';

type TProps = NativeStackScreenProps<TRootStackParamList, Routes.HABIT_LIST>;

export const HabitListScreen: React.FC<TProps> = ({ navigation }) => {
  const {
    habits,
    completionLogs,
    toggleMarkAsDone,
    deleteHabit,
    isCompletedOnDate,
    getCompletedCountOnDate,
  } = useHabits();

  const [activeFilter, setActiveFilter] = useState<THabitFilter>(THabitFilter.TODAY);
  const [deletingHabitId, setDeletingHabitId] = useState<string | null>(null);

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

  return (
    <ScreenWrapper customHeader={<CustomBusinessHeader />}>
      {/* Action Bar: Filter Chips */}
      <View style={styles.actionBar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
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
        </ScrollView>
      </View>

      {/* Habit List */}
      <FlatList
        data={filteredHabits}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const streak = calculateCurrentStreak(item, completionLogs, todayStr);
          const isDone = isCompletedOnDate(item.id, todayStr);
          const count = getCompletedCountOnDate(item.id, todayStr);

          return (
            <HabitCard
              habit={item}
              currentStreak={streak}
              completedCount={count}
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

      {/* Button for Add Habit */}
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.fab}
        onPress={() => navigation.navigate(Routes.ADD_EDIT_HABIT, {})}
      >
        <Icon name="add" color={colors.white} size={28} />
      </TouchableOpacity>

      {/* Confirmation Popup for Habit Deletion */}
      <ConfirmationPopup
        visible={!!deletingHabitId}
        title="Remove Habit"
        message="Are you sure, you want to remove this habit?"
        onYes={confirmDelete}
        onNo={() => setDeletingHabitId(null)}
      />
    </ScreenWrapper>
  );
};

export default HabitListScreen;
