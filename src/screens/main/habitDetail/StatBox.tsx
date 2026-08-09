import React from 'react';
import { View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '../../../constants/colors';
import { CustomText } from '../../../components/customText';
import styles from './styles';

export interface TStatBoxProps {
  iconName: string;
  value: string | number;
  label: string;
  backgroundColor: string;
  color: string;
}

export const StatBox: React.FC<TStatBoxProps> = ({
  iconName,
  value,
  label,
  backgroundColor,
  color,
}) => (
  <View style={[styles.statBox, { backgroundColor }]}>
    <Icon name={iconName} color={color} size={28} />
    <CustomText variant="h1" color={color} style={styles.statVal}>
      {value}
    </CustomText>
    <CustomText variant="bold" color={colors.textSecondary} style={styles.statLbl}>
      {label}
    </CustomText>
  </View>
);
