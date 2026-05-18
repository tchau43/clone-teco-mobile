import { useTheme } from '@react-navigation/native';
import type { FC } from 'react';
import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

import type { IconProps } from './types';


const ClockIcon: FC<IconProps> = ({ size = 24, color, ...props }) => {
  const { colors: themeColors } = useTheme();
  const iconColor = color || themeColors.text;

  return (
    <Svg width={size} height={size} fill="none" viewBox="0 0 24 24" {...props}>
      <Circle cx="12" cy="12" r="9" stroke={iconColor} strokeWidth="2" />
      <Path
        d="M12 7v5l3 3"
        stroke={iconColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
};

export default ClockIcon;
