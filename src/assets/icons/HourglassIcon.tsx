import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import { IconProps } from './types';

const HourglassIcon = ({
  size = 24,
  color = '#D88736',
  ...rest
}: IconProps) => (
  <Svg width={size} height={size} fill="none" viewBox="0 0 12 12" {...rest}>
    <Path
      fill={color}
      d="M9.375 3.546V1.875a.75.75 0 0 0-.75-.75h-5.25a.75.75 0 0 0-.75.75v1.688a.753.753 0 0 0 .3.6L5.375 6l-2.45 1.838a.753.753 0 0 0-.3.6v1.687a.751.751 0 0 0 .75.75h5.25a.75.75 0 0 0 .75-.75v-1.67a.754.754 0 0 0-.298-.599L6.622 6l2.455-1.856a.754.754 0 0 0 .298-.598Zm-.75-1.671V3h-5.25V1.875h5.25Zm0 8.25h-5.25V8.437L5.999 6.47l2.626 1.985v1.671Z"
    />
  </Svg>
);

export default HourglassIcon;
