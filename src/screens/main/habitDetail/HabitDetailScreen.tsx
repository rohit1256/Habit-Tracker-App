import React, { useMemo, useState } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TRootStackParamList } from '../../../types/navigation';
import { TDayStatus, TFrequency } from '../../../types/habit';
import { useHabits } from '../../../contexts/HabitContext';
import { showInfoToast } from '../../../utility/toastHelpers';
import { calculateHabitStatistics } from '../../../utility/streak';
import { formatDateToYYYYMMDD } from '../../../utility/dateUtils';
import { colors } from '../../../constants/colors';
import { CustomText } from '../../../components/customText/CustomText';
import { ConfirmationPopup } from '../../../components/popup/ConfirmationPopup';
import { EmptyState } from '../../../components/emptyState/EmptyState';
import { ScreenWrapper } from '../../../components/screenWrapper';
import { Routes } from '../../../constants/routes';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';

type TProps = NativeStackScreenProps<TRootStackParamList, Routes.HABIT_DETAILS>;

export const HabitDetailScreen: React.FC<TProps> = ({ navigation, route }) => {
  const { habitId } = route.params;
  const { getHabitById, completionLogs, deleteHabit } = useHabits();

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const habit = getHabitById(habitId);
  const todayStr = formatDateToYYYYMMDD();

  // Compute live statistics using pure streak functions
  const stats = useMemo(() => {
    if (!habit) return null;
    return calculateHabitStatistics(habit, completionLogs, todayStr);
  }, [habit, completionLogs, todayStr]);

  if (!habit || !stats) {
    return (
      <ScreenWrapper
        haveDefaultHeader
        title="Habit Details"
        navigation={navigation}
      >
        <EmptyState
          title="Habit Not Found"
          subtitle="This habit may have been removed or does not exist."
        />
      </ScreenWrapper>
    );
  }

  const handleDelete = async () => {
    setShowDeleteModal(false);
    await deleteHabit(habit.id);
    showInfoToast('Habit removed successfully');
    navigation.navigate(Routes.HABIT_LIST);
  };

  const frequencyText =
    habit.frequency === TFrequency.DAILY
      ? 'Daily'
      : `Weekly (${habit.selectedWeekdays.join(', ')})`;

  const headerRightAction = (
    <View style={styles.headerActions}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => navigation.navigate(Routes.ADD_EDIT_HABIT, { habit })}
        style={styles.headerActionBtn}
      >
        <Icon name="create-outline" color={colors.primary} size={20} />
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => setShowDeleteModal(true)}
        style={styles.headerActionBtn}
      >
        <Icon name="trash-outline" color={colors.danger} size={20} />
      </TouchableOpacity>
    </View>
  );

  return (
    <ScreenWrapper
      haveDefaultHeader
      title="Habit Statistics"
      navigation={navigation}
      rightIcon={headerRightAction}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Habit Information Card */}
        <View style={styles.infoCard}>
          <CustomText variant="h1" color={colors.primary} style={styles.habitName}>
            {habit.name}
          </CustomText>
          {habit.description ? (
            <CustomText variant="body" color={colors.textSecondary} style={styles.descText}>
              {habit.description}
            </CustomText>
          ) : null}

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Icon name="calendar-outline" color={colors.textMuted} size={16} />
              <CustomText variant="caption" color={colors.textSecondary} style={styles.metaLabel}>
                Frequency: <CustomText variant="bold">{frequencyText}</CustomText>
              </CustomText>
            </View>

            <View style={styles.metaItem}>
              <CustomText variant="caption" color={colors.textSecondary} style={styles.metaLabel}>
                Start Date: <CustomText variant="bold">{habit.startDate}</CustomText>
              </CustomText>
            </View>
          </View>

          {habit.timesPerDay > 1 && (
            <CustomText variant="caption" color={colors.primary} style={styles.targetText}>
              Target: {habit.timesPerDay} times/day
            </CustomText>
          )}
        </View>

        {/* Computed Statistics Cards */}
        <CustomText variant="h3" style={styles.sectionTitle}>
          Overview
        </CustomText>

        <View style={styles.statsGrid}>
          {/* Current Streak */}
          <View style={[styles.statBox, { backgroundColor: colors.warningLight }]}>
            <Icon name="flame" color={colors.warning} size={28} />
            <CustomText variant="h1" color={colors.warning} style={styles.statVal}>
              {stats.currentStreak}
            </CustomText>
            <CustomText variant="bold" color={colors.textSecondary} style={styles.statLbl}>
              Current Streak
            </CustomText>
          </View>

          {/* Longest Streak */}
          <View style={[styles.statBox, { backgroundColor: colors.primaryLight }]}>
            <Icon name="trophy-outline" color={colors.primary} size={28} />
            <CustomText variant="h1" color={colors.primary} style={styles.statVal}>
              {stats.longestStreak}
            </CustomText>
            <CustomText variant="bold" color={colors.textSecondary} style={styles.statLbl}>
              Longest Streak
            </CustomText>
          </View>
        </View>

        {/* 30-Day Completion Rate */}
        <View style={[styles.statFullBox, { backgroundColor: colors.secondaryLight }]}>
          <View style={styles.rateHeader}>
            <Icon name="analytics-outline" color={colors.secondary} size={24} />
            <CustomText variant="h1" color={colors.secondary} style={styles.rateVal}>
              {stats.completionRate}%
            </CustomText>
          </View>
          <CustomText variant="bold" color={colors.textSecondary} style={styles.rateLbl}>
            30-Day Completion Rate
          </CustomText>
        </View>

        {/* Last 7 Days Activity Strip */}
        <CustomText variant="h3" style={styles.sectionTitle}>
          Last 7 Days
        </CustomText>

        <View style={styles.stripCard}>
          <View style={styles.daysRow}>
            {stats.last7Days.map((dayItem, idx) => {
              let icon = <Icon name="checkmark-circle-outline" color={colors.secondary} size={24} />;
              let statusText = 'Done';
              let statusColor = colors.secondary;

              if (dayItem.status === TDayStatus.MISSED) {
                icon = <Icon name="close-circle-outline" color={colors.danger} size={24} />;
                statusText = 'Missed';
                statusColor = colors.danger;
              } else if (dayItem.status === TDayStatus.NOT_SCHEDULED) {
                icon = <Icon name="remove-circle-outline" color={colors.textMuted} size={24} />;
                statusText = 'Off';
                statusColor = colors.textMuted;
              }

              return (
                <View key={idx} style={styles.dayCol}>
                  <CustomText variant="caption" color={colors.textSecondary} style={styles.dayName}>
                    {dayItem.dayName}
                  </CustomText>
                  <View style={styles.dayIconWrapper}>{icon}</View>
                  <CustomText variant="caption" color={statusColor} style={styles.statusLabel}>
                    {statusText}
                  </CustomText>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Delete Confirmation Popup */}
      <ConfirmationPopup
        visible={showDeleteModal}
        title="Remove Habit"
        message="Are you sure, you want to remove this habit?"
        onYes={handleDelete}
        onNo={() => setShowDeleteModal(false)}
      />
    </ScreenWrapper>
  );
};

export default HabitDetailScreen;
