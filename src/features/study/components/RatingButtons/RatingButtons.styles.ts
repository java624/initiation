import { makeStyles } from '@/theme';

export const useStyles = makeStyles(({ spacing }) => ({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  item: {
    flex: 1,
  },
}));
