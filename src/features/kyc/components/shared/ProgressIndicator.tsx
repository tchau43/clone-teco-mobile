import { useTheme } from '@react-navigation/native';
import React, { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

import { Box } from '@/components/common/Layout';
import { Spacing } from '@/theme/spacing';

import type { KYCStep } from '../../types';

interface ProgressIndicatorProps {
  currentStep: KYCStep | number;
  totalSteps?: number;
  numberOfBars?: number;
  activeBarIndex?: number;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentStep,
  totalSteps = 7,
  numberOfBars = 3,
  activeBarIndex = 0,
}) => {
  const { colors } = useTheme();
  
  const progressValues = React.useMemo(() => {
    return Array.from({ length: numberOfBars }, (_, i) => {
      if (i < activeBarIndex) {
        return 100;
      }
      if (i === activeBarIndex) {
        return (currentStep / totalSteps) * 100;
      }
      return 0;
    });
  }, [numberOfBars, activeBarIndex, currentStep, totalSteps]);

  const bar0Anim = useSharedValue(progressValues[0] || 0);
  const bar1Anim = useSharedValue(progressValues[1] || 0);
  const bar2Anim = useSharedValue(progressValues[2] || 0);

  useEffect(() => {
    if (progressValues[0] !== undefined) {
      bar0Anim.value = withTiming(progressValues[0], { duration: 300 });
    }
    if (progressValues[1] !== undefined) {
      bar1Anim.value = withTiming(progressValues[1], { duration: 300 });
    }
    if (progressValues[2] !== undefined) {
      bar2Anim.value = withTiming(progressValues[2], { duration: 300 });
    }
  }, [progressValues, bar0Anim, bar1Anim, bar2Anim]);

  const bar0Style = useAnimatedStyle(() => ({
    width: `${bar0Anim.value}%`,
  }));
  const bar1Style = useAnimatedStyle(() => ({
    width: `${bar1Anim.value}%`,
  }));
  const bar2Style = useAnimatedStyle(() => ({
    width: `${bar2Anim.value}%`,
  }));

  const animatedStyles = [bar0Style, bar1Style, bar2Style];

  const inactiveBarColor = colors.primaryDark ? `${colors.primaryDark}26` : colors.border || '#E5E5E5';
  const activeBarColor = colors.primaryDark || '#227856';

  return (
    <Box flexDirection="row" alignItems="center" gap={Spacing.GAP} flex={1}>
      {Array.from({ length: numberOfBars }, (_, i) => {
        const isActive = i === activeBarIndex;
        return (
          <Box
            key={i}
            flex={isActive ? 3 : 1}
            height={4}
            borderRadius={4}
            backgroundColor={inactiveBarColor}
            style={{ position: 'relative' }}
          >
            <Animated.View
              style={[
                {
                  height: 4,
                  borderRadius: 4,
                  backgroundColor: activeBarColor,
                  position: 'absolute',
                  left: 0,
                  top: 0,
                },
                animatedStyles[i],
              ]}
            />
          </Box>
        );
      })}
    </Box>
  );
};

export default ProgressIndicator;

