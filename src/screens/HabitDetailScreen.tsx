import React, { useMemo, useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TRootStackParamList } from '../types/navigation';
import { TDayStatus, TFrequency } from '../types/habit';
import { useHabits } from '../contexts/HabitContext';
import { showInfoToast } from '../utility/toastHelpers';
import { calculateHabitStatistics } from '../utility/streak';
import { formatDateToYYYYMMDD } from '../utility/dateUtils';
import { colors } from '../constants/colors';
import { spacing, borderRadius } from '../constants/spacing';
import { CustomText } from '../components/customText/CustomText';
import { ConfirmationPopup } from '../components/popup/ConfirmationPopup';
import { Routes } from '../constants/routes';
import {
  ArrowLeft,
  Flame,
  Trophy,
  Percent,
  Calendar,
  CheckCircle2,
  XCircle,
  MinusCircle,
  Edit3,
  Trash2,
} from 'lucide-react-native';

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
      <View style={styles.notFoundContainer}>
        <CustomText variant="h3" color={colors.textSecondary}>
          Habit not found
        </CustomText>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backLink}
        >
          <CustomText variant="bold" color={colors.primary}>
            Go Back
          </CustomText>
        </TouchableOpacity>
      </View>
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

  return (
    <SafeAreaView style={styles.container}>
      {/* Navigation Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <ArrowLeft color={colors.text} size={22} />
        </TouchableOpacity>
        <CustomText variant="h2" style={styles.headerTitle}>
          Habit Statistics
        </CustomText>

        <View style={styles.headerActions}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate(Routes.ADD_EDIT_HABIT, { habit })}
            style={styles.headerActionBtn}
          >
            <Edit3 color={colors.primary} size={20} />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setShowDeleteModal(true)}
            style={styles.headerActionBtn}
          >
            <Trash2 color={colors.danger} size={20} />
          </TouchableOpacity>
        </View>
      </View>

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
              <Calendar color={colors.textMuted} size={16} />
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
            <Flame color={colors.warning} size={28} />
            <CustomText variant="h1" color={colors.warning} style={styles.statVal}>
              {stats.currentStreak}
            </CustomText>
            <CustomText variant="bold" color={colors.textSecondary} style={styles.statLbl}>
              Current Streak
            </CustomText>
          </View>

          {/* Longest Streak */}
          <View style={[styles.statBox, { backgroundColor: colors.primaryLight }]}>
            <Trophy color={colors.primary} size={28} />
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
            <Percent color={colors.secondary} size={24} />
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
              let icon = <CheckCircle2 color={colors.secondary} size={24} />;
              let statusText = 'Done';
              let statusColor = colors.secondary;

              if (dayItem.status === TDayStatus.MISSED) {
                icon = <XCircle color={colors.danger} size={24} />;
                statusText = 'Missed';
                statusColor = colors.danger;
              } else if (dayItem.status === TDayStatus.NOT_SCHEDULED) {
                icon = <MinusCircle color={colors.textMuted} size={24} />;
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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  notFoundContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  backLink: {
    marginTop: spacing.md,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: {
    padding: spacing.xs,
  },
  headerTitle: {
    fontSize: 18,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerActionBtn: {
    padding: spacing.xs,
    marginLeft: spacing.sm,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  infoCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  habitName: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  descText: {
    marginBottom: spacing.md,
  },
  metaRow: {
    marginTop: spacing.xs,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  metaLabel: {
    marginLeft: 6,
    fontSize: 13,
  },
  targetText: {
    marginTop: spacing.xs,
  },
  sectionTitle: {
    marginBottom: spacing.md,
    fontSize: 18,
  },
  statsGrid: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  statBox: {
    flex: 1,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  statVal: {
    fontSize: 28,
    marginVertical: spacing.xs,
  },
  statLbl: {
    fontSize: 12,
    textAlign: 'center',
  },
  statFullBox: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  rateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  rateVal: {
    fontSize: 32,
    marginLeft: spacing.xs,
  },
  rateLbl: {
    fontSize: 13,
  },
  stripCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayCol: {
    alignItems: 'center',
  },
  dayName: {
    fontSize: 11,
    marginBottom: 4,
  },
  dayIconWrapper: {
    marginVertical: 4,
  },
  statusLabel: {
    fontSize: 10,
  },
});
