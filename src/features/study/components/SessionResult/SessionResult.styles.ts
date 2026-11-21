import { makeStyles } from '@/theme/makeStyles';

export const useStyles = makeStyles(({ spacing }) => ({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.xl,
  },
  header: {
    gap: spacing.sm,
  },
  centeredText: {
    textAlign: 'center',
  },
  stats: {
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
}));
