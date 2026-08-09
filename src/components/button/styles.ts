import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
import { borderRadius, spacing } from '../../constants/spacing';

export const variantStyles = StyleSheet.create({
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.secondary,
  },
  outline: {
    backgroundColor: colors.transparent,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  danger: {
    backgroundColor: colors.danger,
  },
});

export const variantTextColors: Record<string, string> = {
  primary: colors.white,
  secondary: colors.white,
  outline: colors.primary,
  danger: colors.white,
};

export default StyleSheet.create({
  gradientButtonWrapper: {
    borderRadius: borderRadius.sm,
    overflow: 'hidden',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  gradientContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    height: 50,
    borderRadius: borderRadius.sm,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.sm,
    height: 50,
  },
  disabled: {
    opacity: 0.5,
  },
  textWithIconLeft: {
    marginLeft: spacing.sm,
  },
  textWithIconRight: {
    marginRight: spacing.sm,
  },
});
