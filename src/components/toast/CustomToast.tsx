import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { ToastConfigParams } from 'react-native-toast-message';
import { colors } from '../../constants/colors';
import { CustomText } from '../customText';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react-native';
import styles from './styles';

export interface TToastCardProps {
  type: 'success' | 'error' | 'info';
  title?: string;
  message?: string;
  onPress?: () => void;
}

export const ToastCard: React.FC<TToastCardProps> = ({ type, title, message, onPress }) => {
  let bgColor = colors.card;
  let icon = <Info color={colors.primary} size={20} />;

  if (type === 'success') {
    bgColor = colors.success;
    icon = <CheckCircle2 color={colors.white} size={20} />;
  } else if (type === 'error') {
    bgColor = colors.danger;
    icon = <AlertCircle color={colors.white} size={20} />;
  }

  const isColored = type === 'success' || type === 'error';

  return (
    <View style={[styles.toastCard, { backgroundColor: bgColor }]}>
      <View style={styles.iconWrapper}>{icon}</View>
      <View style={styles.textContainer}>
        {!!title && (
          <CustomText
            variant="bold"
            color={isColored ? colors.white : colors.text}
            style={styles.messageText}
          >
            {title}
          </CustomText>
        )}
        {!!message && (
          <CustomText
            variant="caption"
            color={isColored ? colors.white : colors.textSecondary}
          >
            {message}
          </CustomText>
        )}
      </View>
      {onPress && (
        <TouchableOpacity
          onPress={onPress}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={styles.closeBtn}
        >
          <X color={isColored ? colors.white : colors.textSecondary} size={18} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export const toastConfig = {
  success: ({ text1, text2, hide, onPress }: ToastConfigParams<any>) => (
    <ToastCard type="success" title={text1} message={text2} onPress={onPress || hide} />
  ),
  error: ({ text1, text2, hide, onPress }: ToastConfigParams<any>) => (
    <ToastCard type="error" title={text1} message={text2} onPress={onPress || hide} />
  ),
  info: ({ text1, text2, hide, onPress }: ToastConfigParams<any>) => (
    <ToastCard type="info" title={text1} message={text2} onPress={onPress || hide} />
  ),
};

export default toastConfig;
