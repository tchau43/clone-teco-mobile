import { useTheme } from '@react-navigation/native';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '@/assets/icons/types';

const PortfolioIcon = ({
  size = 24,
  color,
  ...rest
}: IconProps) => {
  const { colors: themeColors } = useTheme();
  const iconColor = color || themeColors.primaryDark;

  return (
    <Svg width={size} height={size} fill="none" viewBox="0 0 24 24" {...rest}>
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m3 16.5 9 5.25 9-5.25"
      />
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m3 12 9 5.25L21 12"
      />
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m3 7.5 9 5.25 9-5.25-9-5.25L3 7.5Z"
      />
    </Svg>
  );
};
export default PortfolioIcon;
