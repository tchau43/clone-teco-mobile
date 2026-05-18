import { LinearGradient } from 'expo-linear-gradient';
import React, { type FC } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { TouchableOpacity } from 'react-native';

import { Box } from '@/components/common/Layout';

export type FloatingActionButtonProps = {
  icon: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  width?: number;
  height?: number;
};

const FloatingActionButton: FC<FloatingActionButtonProps> = ({
  icon,
  onPress,
  style,
  width = 56,
  height = 56,
}) => {
  const fabStyle: ViewStyle = {
    width,
    height,
    borderRadius: height / 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <LinearGradient
        colors={['#EDFF80', '#5CE08E', '#EDFF80']}
        start={{ x: 0.3, y: 0.1 }}
        end={{ x: 0.85, y: 0.9 }}
        style={[fabStyle, style]}
      >
        <Box w={width} h={height} alignItems="center" justifyContent="center">
          {icon}
        </Box>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default FloatingActionButton;
