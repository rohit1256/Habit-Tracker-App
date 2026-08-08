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
  let accentColor = '#2563EB'; // Info Blue
  let icon = <Info color="#2563EB" size={24} />;

  if (type === 'success') {
    accentColor = '#15803D'; // Success Green
    icon = <CheckCircle2 color="#15803D" size={24} />;
  } else if (type === 'error') {
    accentColor = '#DC2626'; // Error Red
    icon = <AlertCircle color="#DC2626" size={24} />;
  }

  return (
    <View style={styles.toastCard}>
      {/* Left accent border bar */}
      <View style={[styles.accentBar, { backgroundColor: accentColor }]} />

      <View style={styles.contentRow}>
        {/* Left type icon */}
        <View style={styles.iconWrapper}>{icon}</View>

        {/* Text Area */}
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

        {/* Dismiss / Close Icon */}
        {onPress && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={styles.closeBtn}
          >
            <X color="#9CA3AF" size={18} />
          </TouchableOpacity>
        )}
      </View>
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
