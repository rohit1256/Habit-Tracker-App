import { StyleSheet } from 'react-native';
import { colors } from '../../../constants/colors';
import { spacing, borderRadius } from '../../../constants/spacing';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  notFoundContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  backLink: {
    marginTop: spacing.md,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerActionBtn: {
    padding: spacing.xs,
    marginLeft: spacing.sm,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  infoCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    borderWidth: 0.7,
    borderColor: colors.border,
  },
  habitName: {
    fontSize: 22,
    marginBottom: spacing.xs,
  },
  descText: {
    marginBottom: spacing.md,
  },
  metaRow: {
    marginTop: spacing.xs,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  metaLabel: {
    marginLeft: 6,
    fontSize: 13,
  },
  targetText: {
    marginTop: spacing.xs,
  },
  sectionTitle: {
    marginBottom: spacing.md,
    fontSize: 17,
  },
  statsGrid: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  statBox: {
    flex: 1,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  statVal: {
    fontSize: 28,
    marginVertical: spacing.xs,
  },
  statLbl: {
    fontSize: 12,
    textAlign: 'center',
  },
  statFullBox: {
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  rateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  rateVal: {
    fontSize: 32,
    marginLeft: spacing.xs,
  },
  rateLbl: {
    fontSize: 13,
  },
  stripCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    borderWidth: 0.7,
    borderColor: colors.border,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayCol: {
    alignItems: 'center',
  },
  dayName: {
    fontSize: 11,
    marginBottom: 4,
  },
  dayIconWrapper: {
    marginVertical: 4,
  },
  statusLabel: {
    fontSize: 10,
  },
});
