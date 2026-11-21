import { useState } from 'react';
import {
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { FLIP } from '../../constants';

const FLIP_PROGRESS_START = 0;
const FLIP_PROGRESS_END = 1;

export const useStudyCard = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const progress = useSharedValue(FLIP_PROGRESS_START);
  const reduceMotion = useReducedMotion();

  const frontStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: FLIP.PERSPECTIVE },
      {
        rotateY: `${interpolate(
          progress.value,
          [FLIP_PROGRESS_START, FLIP_PROGRESS_END],
          [0, FLIP.HALF_TURN_DEG],
        )}deg`,
      },
    ],
  }));

  const backStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: FLIP.PERSPECTIVE },
      {
        rotateY: `${interpolate(
          progress.value,
          [FLIP_PROGRESS_START, FLIP_PROGRESS_END],
          [FLIP.HALF_TURN_DEG, FLIP.FULL_TURN_DEG],
        )}deg`,
      },
    ],
  }));

  const handleFlip = () => {
    if (isFlipped) return;

    setIsFlipped(true);
    progress.value = withTiming(FLIP_PROGRESS_END, {
      duration: reduceMotion ? 0 : FLIP.DURATION_MS,
      easing: Easing.inOut(Easing.cubic),
    });
  };

  return { isFlipped, frontStyle, backStyle, handleFlip };
};
