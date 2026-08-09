import React from 'react';
import { View } from 'react-native';
import { colors } from '../../constants/colors';
import { CustomText } from '../customText';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';

export interface TEmptyStateProps {
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<TEmptyStateProps> = ({
  title = 'No Data Found',
  subtitle = 'Tap below to create your first entry!',
  icon,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        {icon || <Icon name="calendar-outline" color={colors.textMuted} size={48} />}
      </View>

      <CustomText variant="h3" color={colors.text} style={styles.title}>
        {title}
      </CustomText>

      <CustomText
        variant="body"
        color={colors.textSecondary}
        style={styles.subtitle}
      >
        {subtitle}
      </CustomText>
    </View>
  );
};

export default EmptyState;
