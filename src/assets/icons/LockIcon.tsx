import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import { IconProps } from './types';

const LockIcon = ({ size = 24, color = '#929292', ...rest }: IconProps) => (
  <Svg width={size} height={size} fill="none" {...rest}>
    <Path
      fill={color}
      d="M9.75 3.75H8.062V2.437a2.063 2.063 0 0 0-4.124 0V3.75H2.25a.75.75 0 0 0-.75.75v5.25a.75.75 0 0 0 .75.75h7.5a.75.75 0 0 0 .75-.75V4.5a.75.75 0 0 0-.75-.75ZM6 7.688a.562.562 0 1 1 0-1.125.562.562 0 0 1 0 1.125ZM7.313 3.75H4.688V2.437a1.313 1.313 0 1 1 2.625 0V3.75Z"
    />
  </Svg>
);

export default LockIcon;
