import { makeStyles } from '@/theme/makeStyles';

export const useStyles = makeStyles(({ spacing }) => ({
  container: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progress: {
    textAlign: 'center',
  },
}));
