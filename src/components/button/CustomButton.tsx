import React, { memo } from 'react';
import {
  ActivityIndicator,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import styles, { variantStyles, variantTextColors } from './styles';
import CustomText from '@components/customText';

export interface TCustomButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const CustomButton: React.FC<TCustomButtonProps> = memo(({
  title,
  variant = 'primary',
  loading = false,
  icon,
  iconPosition = 'left',
  disabled,
  style,
  ...props
}) => {
  const containerVariantStyle = variantStyles[variant] || variantStyles.primary;
  const textColor = variantTextColors[variant] || variantTextColors.primary;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled || loading}
      style={[
        styles.button,
        containerVariantStyle,
        (disabled || loading) ? styles.disabled : null,
        style,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={textColor} size="small" />
      ) : (
        <>
          {icon && iconPosition === 'left' && <>{icon}</>}
          <CustomText
            variant="bold"
            color={textColor}
            style={
              icon
                ? iconPosition === 'left'
                  ? styles.textWithIconLeft
                  : styles.textWithIconRight
                : undefined
            }
          >
            {title}
          </CustomText>
          {icon && iconPosition === 'right' && <>{icon}</>}
        </>
      )}
    </TouchableOpacity>
  );
});

export default CustomButton;
