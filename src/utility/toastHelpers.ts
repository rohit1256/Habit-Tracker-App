import Toast, { ToastType } from 'react-native-toast-message';

export function showToast(
  type: ToastType,
  heading: string,
  message?: string,
  onPress?: () => void,
) {
  Toast.show({ type, text1: heading, text2: message, onPress });
}

export function showErrorToast(heading: string, message?: string, onPress?: () => void) {
  showToast('error', heading, message, onPress);
}

export function showSuccessToast(heading: string, message?: string, onPress?: () => void) {
  showToast('success', heading, message, onPress);
}

export function showInfoToast(heading: string, message?: string, onPress?: () => void) {
  showToast('info', heading, message, onPress);
}
