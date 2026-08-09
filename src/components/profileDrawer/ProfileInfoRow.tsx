import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '../../constants/colors';
import { CustomText } from '../customText';
import styles from './styles';

export interface TProfileInfoRowProps {
  iconName: string;
  label: string;
  value: string;
  onPress?: () => void;
}

export const ProfileInfoRow: React.FC<TProfileInfoRowProps> = ({
  iconName,
  label,
  value,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={onPress ? 0.7 : 1}
      onPress={onPress}
      disabled={!onPress}
      style={styles.infoRow}
    >
      <View style={styles.iconCircle}>
        <Icon name={iconName} color={colors.primary} size={18} />
      </View>
      <View style={styles.infoTextContainer}>
        <CustomText variant="caption" color={colors.textMuted}>
          {label}
        </CustomText>
        <CustomText variant="body" color={colors.text}>
          {value}
        </CustomText>
      </View>
      <Icon name="chevron-forward-outline" color={colors.textMuted} size={18} />
    </TouchableOpacity>
  );
};

export default ProfileInfoRow;
