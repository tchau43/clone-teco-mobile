import { useTheme } from '@react-navigation/native';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from './types';

const CloseIcon = ({ size = 20, color, ...rest }: IconProps) => {
  const { colors: themeColors } = useTheme();
  const iconColor = color || themeColors.text;

  return (
    <Svg width={size} height={size} fill="none" viewBox="0 0 24 24" {...rest}>
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M6 18L18 6M6 6l12 12"
      />
    </Svg>
  );
};

export default CloseIcon;

