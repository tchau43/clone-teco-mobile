import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import { IconProps } from './types';

const CheckCircleIcon = ({
  size = 10,
  color = '#36D86C',
  ...props
}: IconProps) => (
  <Svg width={size} height={size} fill="none" {...props}>
    <Path
      fill={color}
      d="M4.875 0a4.875 4.875 0 1 0 0 9.75 4.875 4.875 0 0 0 0-9.75Zm2.322 4.021-2.75 2.625a.376.376 0 0 1-.519 0L2.553 5.334a.375.375 0 0 1 .519-.543l1.115 1.065L6.678 3.48a.375.375 0 0 1 .519.542Z"
    />
  </Svg>
);

export default CheckCircleIcon;
