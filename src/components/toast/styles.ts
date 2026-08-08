import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
import { borderRadius, spacing } from '../../constants/spacing';

export default StyleSheet.create({
  toastCard: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  iconWrapper: {
    marginRight: spacing.sm,
  },
  textContainer: {
    flex: 1,
  },
  messageText: {
    fontSize: 14,
  },
  closeBtn: {
    marginLeft: spacing.sm,
    padding: spacing.xs,
  },
});
