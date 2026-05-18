import { useTheme } from '@react-navigation/native';
import React, { type FC } from 'react';
import Svg, { Rect } from 'react-native-svg';

import type { IconProps } from './types';

const MarketStatusLow: FC<IconProps> = ({
  size = 28,
  color,
  ...props
}) => {
  const { colors: themeColors } = useTheme();
  const iconColor = color || themeColors.success;

  return (
    <Svg width={size} height={size} fill="none" viewBox="0 0 28 28" {...props}>
      <Rect
        width={5}
        height={15}
        x={17.75}
        y={6.5}
        fill={iconColor}
        fillOpacity={0.32}
        rx={1.25}
      />
      <Rect
        width={5}
        height={11.25}
        x={11.5}
        y={10.25}
        fill={iconColor}
        fillOpacity={0.32}
        rx={1.25}
      />
      <Rect width={5} height={7.5} x={5.25} y={14} fill={iconColor} rx={1.25} />
    </Svg>
  );
};

export default MarketStatusLow;
