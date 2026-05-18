import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import { IconProps } from './types';

const HeartOutlineIcon = ({
  size = 16,
  color = '#FB4E4C',
  ...rest
}: IconProps) => (
  <Svg width={size} height={size} fill="none" {...rest}>
    <Path
      fill={color}
      d="M11.002 2a3.741 3.741 0 0 0-3 1.497 3.751 3.751 0 0 0-6.75 2.253c0 4.491 6.24 8.037 6.506 8.186a.5.5 0 0 0 .488 0 19.832 19.832 0 0 0 3.215-2.346c2.184-1.965 3.291-3.93 3.291-5.84A3.755 3.755 0 0 0 11.002 2Z"
    />
  </Svg>
);
export default HeartOutlineIcon;
