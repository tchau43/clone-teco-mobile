import { useTheme } from '@react-navigation/native';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import { IconProps } from './types';

const HeartIcon = ({ color, size = 16, ...rest }: IconProps) => {
  const { colors: themeColors } = useTheme();
  const iconColor = color || themeColors.textSecondary;

  return (
    <Svg width={size} height={size} fill="none" {...rest}>
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 13.5S1.75 10 1.75 5.75A3.25 3.25 0 0 1 8 4.498h0a3.25 3.25 0 0 1 6.25 1.252C14.25 10 8 13.5 8 13.5Z"
      />
    </Svg>
  );
};

export default HeartIcon;
