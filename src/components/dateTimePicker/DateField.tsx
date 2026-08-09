import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { colors } from '../../constants/colors';
import { CustomText } from '../customText';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './style';

export interface TDateFieldProps {
  label?: string;
  value: string;
  onPress: () => void;
  error?: string;
}

export const DateField: React.FC<TDateFieldProps> = ({
  label = 'Start Date',
  value,
  onPress,
  error,
}) => {
  return (
    <View style={styles.container}>
      {label && (
        <CustomText variant="bold" style={styles.label}>
          {label}
        </CustomText>
      )}

      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={[
          styles.fieldWrapper,
          error ? styles.fieldError : null,
        ]}
      >
        <View style={styles.iconContainer}>
          <Icon name="calendar-outline" color={colors.textMuted} size={20} />
        </View>
        <CustomText variant="body" color={colors.text} style={styles.valueText}>
          {value}
        </CustomText>
      </TouchableOpacity>

      {!!error && (
        <CustomText variant="caption" color={colors.danger} style={styles.errorText}>
          {error}
        </CustomText>
      )}
    </View>
  );
};

export default DateField;
