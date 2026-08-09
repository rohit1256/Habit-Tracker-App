import React from 'react';
import { View, StatusBar, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CustomScreenHeader } from './CustomScreenHeader';
import styles from './styles';

export interface TScreenWrapperProps {
  title?: string;
  children: React.ReactNode;
  haveDefaultHeader?: boolean;
  customHeader?: React.ReactNode;
  navigation?: any;
  onLeftPress?: () => void;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightPress?: () => void;
  style?: ViewStyle;
}

export const ScreenWrapper: React.FC<TScreenWrapperProps> = ({
  title = '',
  children,
  haveDefaultHeader = false,
  customHeader,
  navigation,
  onLeftPress,
  leftIcon,
  rightIcon,
  onRightPress,
  style,
}) => {
  const insets = useSafeAreaInsets();

  const handleBackPress = onLeftPress || (() => navigation?.goBack());

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      {/* Header Evaluation */}
      {customHeader ? (
        customHeader
      ) : haveDefaultHeader ? (
        <CustomScreenHeader
          title={title}
          onLeftPress={handleBackPress}
          leftIcon={leftIcon}
          rightIcon={rightIcon}
          onRightPress={onRightPress}
        />
      ) : null}

      {/* Screen Content */}
      <View style={[styles.content, style]}>{children}</View>
    </View>
  );
};

export default ScreenWrapper;
