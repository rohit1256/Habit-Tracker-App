import React from 'react';
import { View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '../../../constants/colors';
import { CustomText } from '../../../components/customText';
import { TDayStatus, THabitStatistics } from '../../../types/habit';
import styles from './styles';

export interface TDayStatusItemProps {
  dayItem: THabitStatistics['last7Days'][0];
}

export const DayStatusItem: React.FC<TDayStatusItemProps> = ({ dayItem }) => {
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
    <View style={styles.dayCol}>
      <CustomText variant="caption" color={colors.textSecondary} style={styles.dayName}>
        {dayItem.dayName}
      </CustomText>
      <View style={styles.dayIconWrapper}>{icon}</View>
      <CustomText variant="caption" color={statusColor} style={styles.statusLabel}>
        {statusText}
      </CustomText>
    </View>
  );
};
