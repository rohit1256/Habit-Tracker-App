import React from 'react';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';
import { colors } from '../../constants/colors';
import styles from './styles';

export type TTextVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'subtitle'
  | 'body'
  | 'caption'
  | 'bold';

export interface TCustomTextProps extends TextProps {
  variant?: TTextVariant;
  color?: string;
  style?: StyleProp<TextStyle>;
  children?: React.ReactNode;
}

export const CustomText: React.FC<TCustomTextProps> = ({
  variant = 'body',
  color = colors.text,
  style,
  children,
  ...props
}) => {
  return (
    <Text
      style={[
        styles[variant] || styles.body,
        { color },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

export default CustomText;
