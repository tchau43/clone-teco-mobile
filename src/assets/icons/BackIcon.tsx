import { useTheme } from '@react-navigation/native';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from './types';

const BackIcon = ({ size = 20, color, ...rest }: IconProps) => {
  const { colors: themeColors } = useTheme();
  const iconColor = color || themeColors.text;

  return (
    <Svg width={size} height={size} fill="none" {...rest}>
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12.5 16.25 6.25 10l6.25-6.25"
      />
    </Svg>
  );
};

export default BackIcon;
