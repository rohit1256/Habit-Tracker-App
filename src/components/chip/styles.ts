import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
import { borderRadius, spacing } from '../../constants/spacing';

export default StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.md + 6,
    borderRadius: borderRadius.round,
    marginRight: spacing.sm,
    marginBottom: spacing.xs,
    borderWidth: 1,
    minHeight: 34,
  },
  selectedChip: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  unselectedChip: {
    backgroundColor: colors.card,
    borderColor: colors.border,
  },
  label: {
    fontSize: 13,
    textAlign: 'center',
  },
});
