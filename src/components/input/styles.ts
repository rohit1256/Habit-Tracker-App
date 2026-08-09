import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
import { fontFamily, fontSize } from '../../constants/fonts';
import { borderRadius, spacing } from '../../constants/spacing';

export default StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  label: {
    marginBottom: 3,
    marginLeft: 2,
    color: colors.textSecondary,
    fontSize: 13,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    minHeight: 50,
  },
  inputFocused: {
    borderColor: colors.primary,
  },
  inputError: {
    borderColor: colors.danger,
  },
  leftIconContainer: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontFamily: fontFamily.RalewayMedium,
    fontSize: fontSize.fourteen,
    color: colors.text,
    paddingVertical: spacing.xs,
  },
  iconContainer: {
    paddingLeft: spacing.xs,
  },
  errorText: {
    marginTop: 5,
    marginLeft: 2,
    fontSize: 12,
  },
});
