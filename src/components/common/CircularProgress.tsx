import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Svg, Circle } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface CircularProgressProps {
  size?: number;
  strokeWidth?: number;
  progress: number;
  color?: string;
  trackColor?: string;
  duration?: number;
}

const CircularProgress: React.FC<CircularProgressProps> = ({
  size = 160,
  strokeWidth = 16,
  progress,
  color = '#10B981',
  trackColor = '#E5E7EB',
  duration = 1000,
}) => {
  const progressValue = useSharedValue(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  progressValue.value = withTiming(progress, {
    duration,
    easing: Easing.linear,
  });

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - progressValue.value),
  }));

  return (
    <Svg width={size} height={size} style={styles.svg}>
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        strokeWidth={strokeWidth}
        fill="transparent"
        strokeDasharray={circumference}
        strokeDashoffset={0}
        stroke={trackColor}
      />
      <AnimatedCircle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        strokeWidth={strokeWidth}
        fill="transparent"
        strokeDasharray={circumference}
        stroke={color}
        strokeLinecap="round"
        animatedProps={animatedProps}
      />
    </Svg>
  );
};

const styles = StyleSheet.create({
  svg: {
    transform: [{ rotate: '-90deg' }],
  },
});

export default CircularProgress;
