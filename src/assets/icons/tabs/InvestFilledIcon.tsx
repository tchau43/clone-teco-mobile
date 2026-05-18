import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import { IconProps } from '../types';

const InvestFilledIcon = ({
  size = 24,
  color = '#FFFFFF',
  ...rest
}: IconProps) => (
  <Svg width={size} height={size} fill="none" {...rest}>
    <Path
      fill={color}
      d="M12 2.25A9.75 9.75 0 1 0 21.75 12 9.761 9.761 0 0 0 12 2.25Zm1.125 14.25h-.375v.75a.75.75 0 1 1-1.5 0v-.75h-1.5a.75.75 0 1 1 0-1.5h3.375a1.125 1.125 0 1 0 0-2.25h-2.25a2.625 2.625 0 0 1 0-5.25h.375v-.75a.75.75 0 1 1 1.5 0v.75h1.5a.75.75 0 1 1 0 1.5h-3.375a1.125 1.125 0 0 0 0 2.25h2.25a2.625 2.625 0 0 1 0 5.25Z"
    />
  </Svg>
);

export default InvestFilledIcon;
