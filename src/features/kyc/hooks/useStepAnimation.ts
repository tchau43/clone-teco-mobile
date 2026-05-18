import { useState } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

export const useStepAnimation = () => {
  const slideAnim = useSharedValue(0);
  const fadeAnim = useSharedValue(1);
  const [animatingStep, setAnimatingStep] = useState(false);

  const titleAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: fadeAnim.value,
      transform: [{ translateX: slideAnim.value }],
    };
  });

  const contentAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: fadeAnim.value,
      transform: [{ translateX: slideAnim.value }],
    };
  });

  const animateStepTransition = (
    direction: 'forward' | 'backward',
    callback: () => void
  ) => {
    setAnimatingStep(true);

    slideAnim.value = direction === 'forward' ? 50 : -50;
    fadeAnim.value = 1;

    slideAnim.value = withTiming(direction === 'forward' ? -50 : 50, {
      duration: 200,
    });

    fadeAnim.value = withTiming(0, {
      duration: 200,
    });

    setTimeout(() => {
      callback();

      slideAnim.value = direction === 'forward' ? 50 : -50;
      slideAnim.value = withTiming(0, {
        duration: 300,
      });

      fadeAnim.value = withTiming(1, {
        duration: 300,
      });

      setTimeout(() => {
        setAnimatingStep(false);
      }, 300);
    }, 200);
  };

  return {
    titleAnimatedStyle,
    contentAnimatedStyle,
    animateStepTransition,
    animatingStep,
  };
};
