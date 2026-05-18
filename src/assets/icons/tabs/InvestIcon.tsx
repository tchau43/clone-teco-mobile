import { useTheme } from '@react-navigation/native';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '@/assets/icons/types';

const InvestIcon = ({ size = 24, color, ...rest }: IconProps) => {
  const { colors: themeColors } = useTheme();
  const iconColor = color || themeColors.primaryDark;

  return (
    <Svg width={size} height={size} fill="none" {...rest}>
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6.75v1.5M12 15.75v1.5M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"
      />
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.75 15.75h3.375a1.875 1.875 0 1 0 0-3.75h-2.25a1.875 1.875 0 1 1 0-3.75h3.375"
      />
    </Svg>
  );
};

export default InvestIcon;
