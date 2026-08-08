import React from 'react';
import {
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors } from '../../constants/colors';
import { CustomText } from '../customText';
import styles from './styles';

export interface TCustomTextInputProps extends TextInputProps {
  label?: string;
  error?: string;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
}

export const CustomTextInput: React.FC<TCustomTextInputProps> = ({
  label,
  error,
  rightIcon,
  onRightIconPress,
  style,
  ...props
}) => {
  return (
    <View style={styles.container}>
      {label && (
        <CustomText variant="bold" style={styles.label}>
          {label}
        </CustomText>
      )}
      <View
        style={[
          styles.inputWrapper,
          error ? styles.inputError : null,
        ]}
      >
        <TextInput
          placeholderTextColor={colors.textMuted}
          style={[styles.input, style]}
          {...props}
        />
        {rightIcon && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onRightIconPress}
            disabled={!onRightIconPress}
            style={styles.iconContainer}
          >
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
      {!!error && (
        <CustomText variant="caption" color={colors.danger} style={styles.errorText}>
          {error}
        </CustomText>
      )}
    </View>
  );
};

export default CustomTextInput;
