import React from 'react';
import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { colors } from '../../constants/colors';
import styles from './styles';
import CustomText from '@components/customText';

export interface TChipProps extends TouchableOpacityProps {
  label: string;
  selected?: boolean;
}

export const Chip: React.FC<TChipProps> = ({
  label,
  selected = false,
  style,
  ...props
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        styles.chip,
        selected ? styles.selectedChip : styles.unselectedChip,
        style,
      ]}
      {...props}
    >
      <CustomText
        variant="bold"
        color={selected ? colors.white : colors.textSecondary}
        style={styles.label}
        numberOfLines={1}
      >
        {label}
      </CustomText>
    </TouchableOpacity>
  );
};

export default Chip;
