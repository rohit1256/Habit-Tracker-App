import React, { useMemo } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { THabit, TFrequency } from '../../types/habit';
import { colors } from '../../constants/colors';
import { CustomText } from '../customText';
import { CustomButton } from '../button';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';

export interface THabitCardProps {
  habit: THabit;
  currentStreak: number;
  completedCount: number;
  isCompletedToday: boolean;
  onToggleMarkAsDone: () => void;
  onShow: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

interface TActionItemProps {
  iconName: string;
  label: string;
  color: string;
  onPress: () => void;
}

const ActionItem: React.FC<TActionItemProps> = React.memo(({ iconName, label, color, onPress }) => (
  <TouchableOpacity activeOpacity={0.7} onPress={onPress} style={styles.actionItem}>
    <Icon name={iconName} color={color} size={16} />
    <CustomText variant="bold" color={color} style={styles.actionLabel}>
      {label}
    </CustomText>
  </TouchableOpacity>
));

export const HabitCard: React.FC<THabitCardProps> = ({
  habit,
  currentStreak,
  completedCount,
  isCompletedToday,
  onToggleMarkAsDone,
  onShow,
  onEdit,
  onDelete,
}) => {
  const [expanded, setExpanded] = React.useState(false);

  const targetCount = habit.timesPerDay || 1;
  const progressPercent = useMemo(
    () => Math.min(100, Math.round((completedCount / targetCount) * 100)),
    [completedCount, targetCount]
  );

  const frequencyLabel = useMemo(
    () =>
      habit.frequency === TFrequency.DAILY
        ? 'Daily'
        : `Weekly (${habit.selectedWeekdays.join(', ')})`,
    [habit.frequency, habit.selectedWeekdays]
  );

  const isDone = isCompletedToday || completedCount >= targetCount;

  const { buttonIcon, buttonLabel, buttonTextColor } = useMemo(() => {
    if (isDone) {
      return {
        buttonIcon: <Icon name="checkmark-circle-outline" color={colors.successIcon} size={20} />,
        buttonLabel: 'Done Today!',
        buttonTextColor: colors.successDark,
      };
    }
    if (targetCount > 1 && completedCount > 0) {
      return {
        buttonIcon: <Icon name="add" color={colors.primary} size={20} />,
        buttonLabel: `Mark Complete (${completedCount}/${targetCount})`,
        buttonTextColor: colors.primary,
      };
    }
    return {
      buttonIcon: <Icon name="ellipse-outline" color={colors.primary} size={20} />,
      buttonLabel: 'Mark as Done',
      buttonTextColor: colors.primary,
    };
  }, [isDone, targetCount, completedCount]);

  const streakColor = useMemo(
    () => (currentStreak > 0 ? colors.streak : colors.textMuted),
    [currentStreak]
  );

  return (
    <View style={[styles.cardContainer, isDone && styles.cardContainerDone]}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setExpanded(!expanded)}
        style={styles.headerPressable}
      >
        <View style={styles.topRow}>
          <View style={styles.infoCol}>
            <CustomText variant="h3" style={styles.habitTitle}>
              {habit.name}
            </CustomText>

            <View style={styles.badgeRow}>
              <View style={styles.freqBadge}>
                <CustomText variant="caption" color={colors.textSecondary} style={styles.freqBadgeText}>
                  {frequencyLabel}
                </CustomText>
              </View>
            </View>
          </View>

          {/* Streak Badge & Accordion Toggle Icon */}
          <View style={styles.rightHeaderGroup}>
            <View style={styles.streakBadge}>
              <Icon name="flame" color={streakColor} size={16} />
              <CustomText variant="bold" color={streakColor} style={styles.streakText}>
                {currentStreak}d streak
              </CustomText>
            </View>

            <Icon
              name={expanded ? 'chevron-up-outline' : 'chevron-down-outline'}
              color={colors.textMuted}
              size={20}
              style={styles.chevronIcon}
            />
          </View>
        </View>

        {/* Description */}
        {!!habit.description && (
          <CustomText
            variant="body"
            color={colors.textSecondary}
            style={styles.descText}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {habit.description}
          </CustomText>
        )}

        {/* Progress Bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <CustomText variant="caption" color={colors.textMuted} style={styles.progressTitle}>
              Progress
            </CustomText>
            <CustomText variant="bold" color={colors.textSecondary} style={styles.progressStatsText}>
              {completedCount}/{targetCount} done ({progressPercent}%)
            </CustomText>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${progressPercent}%` },
                (isCompletedToday || completedCount >= targetCount) &&
                styles.progressFillDone,
              ]}
            />
          </View>
        </View>
      </TouchableOpacity>

      {/* Expandable Section: Actions & Toggle Button */}
      {expanded && (
        <View style={styles.expandedContent}>
          <CustomButton
            title={buttonLabel}
            onPress={onToggleMarkAsDone}
            icon={buttonIcon}
            iconPosition="left"
            textColor={buttonTextColor}
            style={[
              styles.toggleButton,
              isDone ? styles.completedButton : styles.uncompletedButton,
            ]}
          />

          <View style={styles.divider} />

          <View style={styles.actionsRow}>
            <ActionItem iconName="eye-outline" label="Show" color={colors.primary} onPress={onShow} />
            <ActionItem iconName="create-outline" label="Edit" color={colors.primary} onPress={onEdit} />
            <ActionItem iconName="trash-outline" label="Delete" color={colors.danger} onPress={onDelete} />
          </View>
        </View>
      )}
    </View>
  );
};

export default HabitCard;
