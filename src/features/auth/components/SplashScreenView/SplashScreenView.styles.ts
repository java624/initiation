import { makeStyles } from '@/theme/makeStyles';
import { fontFamilies } from '@/theme/tokens/typography';
import { INTRO_ANIMATION } from '../../constants';

export const useStyles = makeStyles(({ colors, spacing }) => ({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  pressable: {
    flex: 1,
  },
  glow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '58%',
  },
  orb: {
    position: 'absolute',
    borderRadius: 9999,
    backgroundColor: colors.accentGlow,
  },
  orbPrimary: {
    width: INTRO_ANIMATION.ORB_PRIMARY_SIZE,
    height: INTRO_ANIMATION.ORB_PRIMARY_SIZE,
    top: spacing.xxxl,
    left: -spacing.xl,
  },
  orbSecondary: {
    width: INTRO_ANIMATION.ORB_SECONDARY_SIZE,
    height: INTRO_ANIMATION.ORB_SECONDARY_SIZE,
    bottom: spacing.xxxl,
    right: -spacing.md,
    backgroundColor: colors.accentSubtle,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  markStage: {
    width: INTRO_ANIMATION.RING_SIZE,
    height: INTRO_ANIMATION.RING_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  ring: {
    position: 'absolute',
    width: INTRO_ANIMATION.RING_SIZE,
    height: INTRO_ANIMATION.RING_SIZE,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: colors.accentBorder,
  },
  glowBlob: {
    position: 'absolute',
    width: INTRO_ANIMATION.GLOW_SIZE,
    height: INTRO_ANIMATION.GLOW_SIZE,
    borderRadius: 9999,
    backgroundColor: colors.accentGlow,
  },
  mark: {
    width: INTRO_ANIMATION.MARK_SIZE,
    height: INTRO_ANIMATION.MARK_SIZE,
    borderRadius: 9999,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.accentBorder,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 8,
  },
  logo: {
    width: INTRO_ANIMATION.LOGO_WIDTH,
    height: INTRO_ANIMATION.LOGO_HEIGHT,
  },
  copy: {
    alignItems: 'center',
    gap: spacing.xxs,
  },
  brandName: {
    fontFamily: fontFamilies.extrabold,
    textAlign: 'center',
  },
  tagline: {
    textAlign: 'center',
  },
  progressTrack: {
    marginTop: spacing.lg,
    width: INTRO_ANIMATION.PROGRESS_WIDTH,
    height: INTRO_ANIMATION.PROGRESS_HEIGHT,
    borderRadius: 9999,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  progressFill: {
    height: INTRO_ANIMATION.PROGRESS_HEIGHT,
    width: INTRO_ANIMATION.PROGRESS_WIDTH,
    borderRadius: 9999,
    backgroundColor: colors.accent,
    transformOrigin: 'left center',
  },
}));
