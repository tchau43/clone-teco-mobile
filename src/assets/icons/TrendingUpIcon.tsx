import React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from './types';

const TrendingUpIcon = ({
  size = 20,
  color = '#FFFFFF',
  ...props
}: IconProps) => (
  <Svg width={size} height={size} fill="none" viewBox="0 0 20 20" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M13.75 6.25h3.75v3.75M17.5 6.25l-5 5-2.5-2.5-5 5"
    />
  </Svg>
);

export default TrendingUpIcon;
