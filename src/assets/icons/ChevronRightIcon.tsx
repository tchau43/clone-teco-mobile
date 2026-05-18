import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import { IconProps } from './types';

const ChevronRightIcon = ({
  size = 14,
  color = '#11332D',
  ...props
}: IconProps) => (
  <Svg width={size} height={size} fill="none" viewBox="0 0 14 14" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M5.25 2.625 9.625 7 5.25 11.375"
    />
  </Svg>
);

export default ChevronRightIcon;
