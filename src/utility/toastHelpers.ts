import Toast, { ToastType } from 'react-native-toast-message';

export type TToastPosition = 'top' | 'bottom';

export function showToast(
  type: ToastType,
  heading: string,
  message?: string,
  onPress?: () => void,
  position: TToastPosition = 'bottom',
) {
  Toast.show({
    type,
    text1: heading,
    text2: message,
    position,
    onPress,
  });
}

export function showErrorToast(
  heading: string,
  message?: string,
  onPress?: () => void,
  position: TToastPosition = 'bottom',
) {
  showToast('error', heading, message, onPress, position);
}

export function showSuccessToast(
  heading: string,
  message?: string,
  onPress?: () => void,
  position: TToastPosition = 'bottom',
) {
  showToast('success', heading, message, onPress, position);
}

export function showInfoToast(
  heading: string,
  message?: string,
  onPress?: () => void,
  position: TToastPosition = 'bottom',
) {
  showToast('info', heading, message, onPress, position);
}
