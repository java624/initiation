import { makeStyles } from '@/theme/makeStyles';
import { fontFamilies } from '@/theme/tokens/typography';

export const useStyles = makeStyles(({ colors, spacing, radius, typography, shadows }) => ({
  container: {
    paddingHorizontal: spacing.md + 2,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl * 3,
    maxWidth: 540,
    width: '100%',
    alignSelf: 'center',
    gap: spacing.md,
  },
  glow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 280,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  headerTextCol: {
    flex: 1,
    marginRight: spacing.md,
  },
  welcomeText: {
    ...typography.h2,
    fontSize: 21,
    lineHeight: 26,
    fontFamily: fontFamilies.bold,
    color: colors.textPrimary,
  },
  streamSubtitle: {
    ...typography.caption,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
    marginTop: 2,
  },
  headerAvatarRing: {
    width: 46,
    height: 46,
    borderRadius: radius.full,
    padding: 2,
    backgroundColor: colors.accentBorder,
    ...shadows.sm,
  },
  headerAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
    overflow: 'hidden',
    backgroundColor: colors.accentSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerAvatarImage: {
    width: '100%',
    height: '100%',
  },
  headerAvatarInitials: {
    ...typography.body,
    fontSize: 14,
    fontFamily: fontFamilies.bold,
    color: colors.accent,
  },
  loadingContainer: {
    paddingHorizontal: spacing.md + 2,
    paddingTop: spacing.md,
    gap: spacing.md,
    maxWidth: 540,
    width: '100%',
    alignSelf: 'center',
  },
}));
