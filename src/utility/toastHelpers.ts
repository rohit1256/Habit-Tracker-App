import React from 'react';
import Toast, { ToastType } from 'react-native-toast-message';

export type TToastPosition = 'top' | 'bottom';

export function showToast(
  type: ToastType,
  heading: string,
  message?: string,
  onPress?: () => void,
  position: TToastPosition = 'bottom',
  rightIcon?: React.ReactNode,
) {
  Toast.show({
    type,
    text1: heading,
    text2: message,
    position,
    onPress,
    props: { rightIcon },
  });
}

export function showErrorToast(
  heading: string,
  message?: string,
  onPress?: () => void,
  position: TToastPosition = 'bottom',
  rightIcon?: React.ReactNode,
) {
  showToast('error', heading, message, onPress, position, rightIcon);
}

export function showSuccessToast(
  heading: string,
  message?: string,
  onPress?: () => void,
  position: TToastPosition = 'bottom',
  rightIcon?: React.ReactNode,
) {
  showToast('success', heading, message, onPress, position, rightIcon);
}

export function showInfoToast(
  heading: string,
  message?: string,
  onPress?: () => void,
  position: TToastPosition = 'bottom',
  rightIcon?: React.ReactNode,
) {
  showToast('info', heading, message, onPress, position, rightIcon);
}
