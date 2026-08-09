import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { colors } from '../../constants/colors';
import { CustomText } from '../customText';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';

export interface TCustomScreenHeaderProps {
  title?: string;
  onLeftPress?: () => void;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightPress?: () => void;
  titleColor?: string;
}

export const CustomScreenHeader: React.FC<TCustomScreenHeaderProps> = ({
  title = '',
  onLeftPress,
  leftIcon,
  rightIcon,
  onRightPress,
  titleColor = colors.text,
}) => {
  return (
    <View style={styles.header}>
      {/* LEFT ACTION */}
      <View style={styles.sideContainerLeft}>
        {onLeftPress && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onLeftPress}
            style={styles.actionBtn}
          >
            {leftIcon || <Icon name="arrow-back" color={colors.text} size={22} />}
          </TouchableOpacity>
        )}
      </View>

      {/* TITLE */}
      <View style={styles.titleContainer}>
        {!!title && (
          <CustomText variant="h3" color={titleColor} style={styles.titleText}>
            {title}
          </CustomText>
        )}
      </View>

      {/* RIGHT ACTION */}
      <View style={styles.sideContainerRight}>
        {rightIcon && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onRightPress}
            disabled={!onRightPress}
            style={styles.actionBtn}
          >
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default CustomScreenHeader;
