import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { THabit, TFrequency } from '../../types/habit';
import { colors } from '../../constants/colors';
import { CustomText } from '../customText';
import { Flame, CheckCircle, Circle, Eye, Edit3, Trash2 } from 'lucide-react-native';
import styles from './styles';

export interface THabitCardProps {
  habit: THabit;
  currentStreak: number;
  isCompletedToday: boolean;
  onToggleMarkAsDone: () => void;
  onShow: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const HabitCard: React.FC<THabitCardProps> = ({
  habit,
  currentStreak,
  isCompletedToday,
  onToggleMarkAsDone,
  onShow,
  onEdit,
  onDelete,
}) => {
  const frequencyLabel =
    habit.frequency === TFrequency.DAILY
      ? 'Daily'
      : `Weekly (${habit.selectedWeekdays.join(', ')})`;

  return (
    <View style={styles.cardContainer}>
      <View style={styles.topRow}>
        <View style={styles.infoCol}>
          <CustomText variant="h3" style={styles.habitTitle}>
            {habit.name}
          </CustomText>
          <CustomText variant="caption" color={colors.textSecondary} style={styles.freqText}>
            {frequencyLabel}
          </CustomText>
        </View>

        {/* Streak Badge */}
        <View style={styles.streakBadge}>
          <Flame color={currentStreak > 0 ? colors.warning : colors.textMuted} size={18} />
          <CustomText
            variant="bold"
            color={currentStreak > 0 ? colors.warning : colors.textMuted}
            style={styles.streakText}
          >
            {currentStreak} days streak
          </CustomText>
        </View>
      </View>

      {habit.description ? (
        <CustomText variant="body" color={colors.textSecondary} style={styles.descText}>
          {habit.description}
        </CustomText>
      ) : null}

      {/* Mark as Done Toggle */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onToggleMarkAsDone}
        style={[
          styles.toggleButton,
          isCompletedToday ? styles.completedButton : styles.uncompletedButton,
        ]}
      >
        {isCompletedToday ? (
          <CheckCircle color={colors.white} size={20} />
        ) : (
          <Circle color={colors.primary} size={20} />
        )}
        <CustomText
          variant="bold"
          color={isCompletedToday ? colors.white : colors.primary}
          style={styles.toggleText}
        >
          {isCompletedToday ? 'Done Today' : 'Mark as Done'}
        </CustomText>
      </TouchableOpacity>

      <View style={styles.divider} />

      {/* Action Buttons: Show, Edit, Delete */}
      <View style={styles.actionsRow}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onShow}
          style={styles.actionItem}
        >
          <Eye color={colors.primary} size={16} />
          <CustomText variant="bold" color={colors.primary} style={styles.actionLabel}>
            Show
          </CustomText>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onEdit}
          style={styles.actionItem}
        >
          <Edit3 color={colors.primary} size={16} />
          <CustomText variant="bold" color={colors.primary} style={styles.actionLabel}>
            Edit
          </CustomText>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onDelete}
          style={styles.actionItem}
        >
          <Trash2 color={colors.danger} size={16} />
          <CustomText variant="bold" color={colors.danger} style={styles.actionLabel}>
            Delete
          </CustomText>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HabitCard;
