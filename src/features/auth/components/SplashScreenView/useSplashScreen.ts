import { useCallback, useEffect, useRef } from 'react';
import { AccessibilityInfo } from 'react-native';
import {
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { motion } from '@/theme/tokens/motion';
import { INTRO_ANIMATION } from '../../constants';
import { SplashScreenViewProps } from './SplashScreenView.types';

const introEasing = Easing.bezier(
  motion.bezier.easeInOut[0],
  motion.bezier.easeInOut[1],
  motion.bezier.easeInOut[2],
  motion.bezier.easeInOut[3],
);

export const useSplashScreen = ({
  canFinish,
  shorten = false,
  onFinished,
}: SplashScreenViewProps) => {
  const startedAtRef = useRef(0);
  const didFinishRef = useRef(false);
  const canFinishRef = useRef(false);
  const shortenRef = useRef(false);
  const reduceMotionRef = useRef(false);

  const contentOpacity = useSharedValue(1);
  const orbPrimaryY = useSharedValue(0);
  const orbSecondaryY = useSharedValue(0);
  const orbOpacity = useSharedValue(0);
  const ringScale = useSharedValue(0.72);
  const ringOpacity = useSharedValue(0);
  const glowScale = useSharedValue(0.8);
  const glowOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.82);
  const logoOpacity = useSharedValue(0);
  const wordmarkOpacity = useSharedValue(0);
  const wordmarkY = useSharedValue<number>(INTRO_ANIMATION.TEXT_TRAVEL);
  const taglineOpacity = useSharedValue(0);
  const taglineY = useSharedValue<number>(INTRO_ANIMATION.TEXT_TRAVEL);
  const progress = useSharedValue(0);

  const notifyFinished = useCallback(() => {
    onFinished();
  }, [onFinished]);

  const complete = useCallback(() => {
    if (didFinishRef.current) {
      return;
    }
    didFinishRef.current = true;
    contentOpacity.value = withTiming(
      0,
      { duration: INTRO_ANIMATION.FADE_OUT_MS, easing: introEasing },
      (finished) => {
        if (finished) {
          runOnJS(notifyFinished)();
        }
      },
    );
  }, [contentOpacity, notifyFinished]);

  const tryComplete = useCallback(() => {
    if (didFinishRef.current || !canFinishRef.current) {
      return;
    }

    const elapsed = Date.now() - startedAtRef.current;
    const minDuration = reduceMotionRef.current
      ? INTRO_ANIMATION.REDUCE_MOTION_DURATION_MS
      : shortenRef.current
        ? INTRO_ANIMATION.AUTHENTICATED_MIN_DURATION_MS
        : INTRO_ANIMATION.GUEST_MIN_DURATION_MS;

    if (elapsed >= minDuration) {
      complete();
    }
  }, [complete]);

  const handleSkip = useCallback(() => {
    if (Date.now() - startedAtRef.current < INTRO_ANIMATION.SKIP_AFTER_MS) {
      return;
    }
    if (!canFinishRef.current) {
      return;
    }
    complete();
  }, [complete]);

  useEffect(() => {
    canFinishRef.current = canFinish;
    shortenRef.current = shorten;
    tryComplete();
  }, [canFinish, shorten, tryComplete]);

  useEffect(() => {
    startedAtRef.current = Date.now();
    let cancelled = false;
    let hapticTimer: ReturnType<typeof setTimeout> | undefined;
    let pollTimer: ReturnType<typeof setInterval> | undefined;
    let maxTimer: ReturnType<typeof setTimeout> | undefined;

    const startMotion = (reduceMotion: boolean) => {
      if (cancelled) {
        return;
      }

      reduceMotionRef.current = reduceMotion;

      if (reduceMotion) {
        orbOpacity.value = 1;
        ringOpacity.value = 1;
        ringScale.value = 1;
        glowOpacity.value = 1;
        glowScale.value = 1;
        logoOpacity.value = 1;
        logoScale.value = 1;
        wordmarkOpacity.value = 1;
        wordmarkY.value = 0;
        taglineOpacity.value = 1;
        taglineY.value = 0;
        progress.value = 1;
        return;
      }

      orbOpacity.value = withTiming(1, {
        duration: motion.duration.slow,
        easing: introEasing,
      });
      orbPrimaryY.value = withRepeat(
        withSequence(
          withTiming(-INTRO_ANIMATION.ORB_TRAVEL, {
            duration: INTRO_ANIMATION.ORB_DURATION_MS,
            easing: introEasing,
          }),
          withTiming(INTRO_ANIMATION.ORB_TRAVEL, {
            duration: INTRO_ANIMATION.ORB_DURATION_MS,
            easing: introEasing,
          }),
        ),
        -1,
        true,
      );
      orbSecondaryY.value = withRepeat(
        withSequence(
          withTiming(INTRO_ANIMATION.ORB_TRAVEL, {
            duration: INTRO_ANIMATION.ORB_DURATION_MS,
            easing: introEasing,
          }),
          withTiming(-INTRO_ANIMATION.ORB_TRAVEL, {
            duration: INTRO_ANIMATION.ORB_DURATION_MS,
            easing: introEasing,
          }),
        ),
        -1,
        true,
      );

      ringOpacity.value = withDelay(
        INTRO_ANIMATION.RING_DELAY_MS,
        withTiming(1, { duration: INTRO_ANIMATION.RING_DURATION_MS, easing: introEasing }),
      );
      ringScale.value = withDelay(
        INTRO_ANIMATION.RING_DELAY_MS,
        withTiming(1, { duration: INTRO_ANIMATION.RING_DURATION_MS, easing: introEasing }),
      );

      glowOpacity.value = withDelay(
        INTRO_ANIMATION.LOGO_DELAY_MS,
        withTiming(1, { duration: motion.duration.slow, easing: introEasing }),
      );
      glowScale.value = withDelay(
        INTRO_ANIMATION.LOGO_DELAY_MS,
        withRepeat(
          withSequence(
            withTiming(INTRO_ANIMATION.PULSE_SCALE, {
              duration: INTRO_ANIMATION.PULSE_DURATION_MS,
              easing: introEasing,
            }),
            withTiming(1, {
              duration: INTRO_ANIMATION.PULSE_DURATION_MS,
              easing: introEasing,
            }),
          ),
          -1,
          true,
        ),
      );

      logoOpacity.value = withDelay(
        INTRO_ANIMATION.LOGO_DELAY_MS,
        withTiming(1, { duration: motion.duration.slow, easing: introEasing }),
      );
      logoScale.value = withDelay(
        INTRO_ANIMATION.LOGO_DELAY_MS,
        withSpring(1, {
          damping: INTRO_ANIMATION.LOGO_SPRING_DAMPING,
          stiffness: INTRO_ANIMATION.LOGO_SPRING_STIFFNESS,
        }),
      );

      wordmarkOpacity.value = withDelay(
        INTRO_ANIMATION.WORDMARK_DELAY_MS,
        withTiming(1, { duration: INTRO_ANIMATION.WORDMARK_DURATION_MS, easing: introEasing }),
      );
      wordmarkY.value = withDelay(
        INTRO_ANIMATION.WORDMARK_DELAY_MS,
        withTiming(0, { duration: INTRO_ANIMATION.WORDMARK_DURATION_MS, easing: introEasing }),
      );

      taglineOpacity.value = withDelay(
        INTRO_ANIMATION.TAGLINE_DELAY_MS,
        withTiming(1, { duration: INTRO_ANIMATION.TAGLINE_DURATION_MS, easing: introEasing }),
      );
      taglineY.value = withDelay(
        INTRO_ANIMATION.TAGLINE_DELAY_MS,
        withTiming(0, { duration: INTRO_ANIMATION.TAGLINE_DURATION_MS, easing: introEasing }),
      );

      progress.value = withTiming(1, {
        duration: INTRO_ANIMATION.PROGRESS_DURATION_MS,
        easing: introEasing,
      });

      hapticTimer = setTimeout(() => {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }, INTRO_ANIMATION.LOGO_DELAY_MS);
    };

    void AccessibilityInfo.isReduceMotionEnabled().then(startMotion);

    pollTimer = setInterval(tryComplete, motion.duration.fast);
    maxTimer = setTimeout(tryComplete, INTRO_ANIMATION.MAX_WAIT_MS);

    return () => {
      cancelled = true;
      if (hapticTimer) {
        clearTimeout(hapticTimer);
      }
      if (pollTimer) {
        clearInterval(pollTimer);
      }
      if (maxTimer) {
        clearTimeout(maxTimer);
      }
    };
  }, [
    complete,
    glowOpacity,
    glowScale,
    logoOpacity,
    logoScale,
    orbOpacity,
    orbPrimaryY,
    orbSecondaryY,
    progress,
    ringOpacity,
    ringScale,
    taglineOpacity,
    taglineY,
    tryComplete,
    wordmarkOpacity,
    wordmarkY,
  ]);

  const contentStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const orbPrimaryStyle = useAnimatedStyle(() => ({
    opacity: orbOpacity.value,
    transform: [{ translateY: orbPrimaryY.value }],
  }));

  const orbSecondaryStyle = useAnimatedStyle(() => ({
    opacity: orbOpacity.value,
    transform: [{ translateY: orbSecondaryY.value }],
  }));

  const ringStyle = useAnimatedStyle(() => ({
    opacity: ringOpacity.value,
    transform: [{ scale: ringScale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
    transform: [{ scale: glowScale.value }],
  }));

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const wordmarkStyle = useAnimatedStyle(() => ({
    opacity: wordmarkOpacity.value,
    transform: [{ translateY: wordmarkY.value }],
  }));

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
    transform: [{ translateY: taglineY.value }],
  }));

  const progressStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: interpolate(progress.value, [0, 1], [0.04, 1]) }],
  }));

  return {
    handleSkip,
    contentStyle,
    orbPrimaryStyle,
    orbSecondaryStyle,
    ringStyle,
    glowStyle,
    logoStyle,
    wordmarkStyle,
    taglineStyle,
    progressStyle,
  };
};
