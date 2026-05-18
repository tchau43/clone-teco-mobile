import { useTheme } from '@react-navigation/native';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '@/assets/icons/types';

const AcademyIcon = ({ size = 24, color, ...rest }: IconProps) => {
  const { colors: themeColors } = useTheme();
  const iconColor = color || themeColors.primaryDark;

  return (
    <Svg width={size} height={size} fill="none" {...rest}>
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18"
      />
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 20.759c2.071 0 3.75-3.922 3.75-8.759S14.071 3.242 12 3.242c-2.071 0-3.75 3.921-3.75 8.758S9.929 20.76 12 20.76Z"
      />
    </Svg>
  );
};

export default AcademyIcon;
