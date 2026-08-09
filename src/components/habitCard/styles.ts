import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
import { borderRadius, spacing } from '../../constants/spacing';

export default StyleSheet.create({
  cardContainer: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 0.7,
    borderColor: colors.border,
    position: 'relative',
    overflow: 'hidden',
  },
  cardContainerDone: {
    borderColor: colors.success,
    backgroundColor: '#FAFDFB',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  infoCol: {
    flex: 1,
    marginRight: spacing.sm,
  },
  habitTitle: {
    fontSize: 17,
    lineHeight: 24,
    marginBottom: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  freqBadge: {
    backgroundColor: colors.background,
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: borderRadius.sm,
  },
  freqBadgeText: {
    fontSize: 11,
  },
  headerPressable: {
    width: '100%',
  },
  rightHeaderGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chevronIcon: {
    marginLeft: spacing.xs,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.streakBg,
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: borderRadius.round,
    borderWidth: 0.7,
    borderColor: colors.streakBorder,
  },
  streakText: {
    fontSize: 12,
    marginLeft: 4,
  },
  descText: {
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
    fontSize: 13,
    lineHeight: 18,
  },
  expandedContent: {
    marginTop: spacing.xs,
  },
  progressSection: {
    marginVertical: spacing.sm,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressTitle: {
    fontSize: 12,
  },
  progressStatsText: {
    fontSize: 12,
  },
  progressTrack: {
    height: 6,
    backgroundColor: colors.background,
    borderRadius: 3,
    overflow: 'hidden',
    width: '100%',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  progressFillDone: {
    backgroundColor: colors.success,
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md - 2,
    borderRadius: borderRadius.sm,
    marginTop: spacing.sm,
    borderWidth: 1,
    minHeight: 42,
  },
  completedButton: {
    backgroundColor: colors.successLight,
    borderColor: colors.success,
  },
  uncompletedButton: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.secondaryLight,
  },
  toggleText: {
    marginLeft: spacing.sm,
    fontSize: 14,
  },
  divider: {
    height: 0.7,
    backgroundColor: colors.border,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: spacing.xs,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
  },
  actionLabel: {
    marginLeft: 6,
    fontSize: 13,
  },
});
