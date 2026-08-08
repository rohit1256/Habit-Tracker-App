import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
import { fontFamily, fontSize } from '../../constants/fonts';
import { borderRadius, spacing } from '../../constants/spacing';

export default StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  label: {
    marginBottom: spacing.xs,
    color: colors.text,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
  },
  inputError: {
    borderColor: colors.danger,
    backgroundColor: colors.dangerLight + '22',
  },
  input: {
    flex: 1,
    paddingVertical: spacing.md,
    fontFamily: fontFamily.RalewayRegular,
    fontSize: fontSize.fourteen,
    color: colors.text,
  },
  iconContainer: {
    paddingLeft: spacing.sm,
  },
  errorText: {
    marginTop: spacing.xs,
    marginLeft: spacing.xs,
  },
});
