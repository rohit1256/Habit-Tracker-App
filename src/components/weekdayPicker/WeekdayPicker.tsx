import React from 'react';
import { View } from 'react-native';
import { TWeekDays } from '../../types/habit';
import { colors } from '../../constants/colors';
import { CustomText } from '../customText';
import { Chip } from '../chip';
import styles from './styles';

export interface TWeekdayPickerProps {
  selectedWeekdays: TWeekDays[];
  onToggleWeekday: (day: TWeekDays) => void;
  error?: string;
}

const ALL_WEEKDAYS = [
  TWeekDays.MONDAY,
  TWeekDays.TUESDAY,
  TWeekDays.WEDNESDAY,
  TWeekDays.THURSDAY,
  TWeekDays.FRIDAY,
  TWeekDays.SATURDAY,
  TWeekDays.SUNDAY,
];

export const WeekdayPicker: React.FC<TWeekdayPickerProps> = ({
  selectedWeekdays,
  onToggleWeekday,
  error,
}) => {
  return (
    <View style={styles.container}>
      <CustomText variant="bold" style={styles.label}>
        Select Weekdays
      </CustomText>
      <View style={styles.chipsContainer}>
        {ALL_WEEKDAYS.map(day => {
          const isSelected = selectedWeekdays.includes(day);
          return (
            <Chip
              key={day}
              label={day}
              selected={isSelected}
              onPress={() => onToggleWeekday(day)}
            />
          );
        })}
      </View>
      {!!error && (
        <CustomText variant="caption" color={colors.danger} style={styles.errorText}>
          {error}
        </CustomText>
      )}
    </View>
  );
};

export default WeekdayPicker;
