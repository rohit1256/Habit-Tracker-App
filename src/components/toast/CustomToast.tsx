import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Toast, { ToastConfigParams } from 'react-native-toast-message';
import { colors } from '../../constants/colors';
import { CustomText } from '../customText';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';

export interface TToastCardProps {
  type: 'success' | 'error' | 'info';
  title?: string;
  message?: string;
  onPress?: () => void;
  rightIcon?: React.ReactNode;
}

export const ToastCard: React.FC<TToastCardProps> = ({
  type,
  title,
  message,
  onPress,
  rightIcon,
}) => {
  let accentColor = colors.primary;
  let icon = <Icon name="information-circle-outline" color={colors.primary} size={24} />;

  if (type === 'success') {
    accentColor = colors.successDark;
    icon = <Icon name="checkmark-circle-outline" color={colors.successDark} size={24} />;
  } else if (type === 'error') {
    accentColor = colors.danger;
    icon = <Icon name="alert-circle-outline" color={colors.danger} size={24} />;
  }

  const handleDismiss = () => {
    if (onPress) {
      onPress();
    } else {
      Toast.hide();
    }
  };

  return (
    <View style={styles.toastCard}>
      <View style={[styles.accentBar, { backgroundColor: accentColor }]} />

      <View style={styles.contentRow}>
        <View style={styles.iconWrapper}>{icon}</View>

        <View style={styles.textContainer}>
          {!!title && (
            <CustomText
              variant="bold"
              color={colors.text}
              style={styles.titleText}
            >
              {title}
            </CustomText>
          )}
          {!!message && (
            <CustomText
              variant="body"
              color={colors.textSecondary}
              style={styles.messageText}
            >
              {message}
            </CustomText>
          )}
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleDismiss}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={styles.closeBtn}
        >
          {rightIcon || <Icon name="close" color={colors.textMuted} size={18} />}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const toastConfig = {
  success: ({ text1, text2, hide, onPress, props }: ToastConfigParams<any>) => (
    <ToastCard
      type="success"
      title={text1}
      message={text2}
      onPress={onPress || hide}
      rightIcon={props?.rightIcon}
    />
  ),
  error: ({ text1, text2, hide, onPress, props }: ToastConfigParams<any>) => (
    <ToastCard
      type="error"
      title={text1}
      message={text2}
      onPress={onPress || hide}
      rightIcon={props?.rightIcon}
    />
  ),
  info: ({ text1, text2, hide, onPress, props }: ToastConfigParams<any>) => (
    <ToastCard
      type="info"
      title={text1}
      message={text2}
      onPress={onPress || hide}
      rightIcon={props?.rightIcon}
    />
  ),
};

export default toastConfig;
