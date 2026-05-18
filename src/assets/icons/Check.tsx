import { useTheme } from '@react-navigation/native';
import type { FC } from 'react';
import React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from './types';


const Check: FC<IconProps> = ({ size = 16, color, ...props }) => {
  const { colors: themeColors } = useTheme();
  const iconColor = color || themeColors.success;

  return (
    <Svg width={size} height={size} fill="none" viewBox="0 0 16 16" {...props}>
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m13.5 4.5-7 7L3 8"
      />
    </Svg>
  );
};

export default Check;
