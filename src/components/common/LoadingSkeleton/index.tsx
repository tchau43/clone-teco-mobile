import { useTheme } from '@react-navigation/native';
import { MotiView } from 'moti';
import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export interface LoadingSkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  width = '100%',
  height = 20,
  borderRadius = 4,
  style,
}) => {
  const { colors } = useTheme();

  return (
    <MotiView
      from={{ opacity: 0.3 }}
      animate={{ opacity: 0.9 }}
      transition={{
        type: 'timing',
        duration: 800,
        loop: true,
        repeatReverse: true,
      }}
      style={[
        {
          width: width as number,
          height,
          borderRadius,
          backgroundColor: colors.border,
        },
        style,
      ]}
    />
  );
};

export default LoadingSkeleton;
