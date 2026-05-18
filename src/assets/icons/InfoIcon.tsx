import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import { IconProps } from './types';

const InfoIcon = ({ size = 20, color = '#071513', ...rest }: IconProps) => (
  <Svg width={size} height={size} fill="none" viewBox="0 0 20 20" {...rest}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M10 17.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z"
    />
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.375 9.375H10v4.375h.625"
    />
    <Path
      fill={color}
      d="M10 7.188a.625.625 0 1 0 0-1.25.625.625 0 0 0 0 1.25Z"
    />
  </Svg>
);
export default InfoIcon;
