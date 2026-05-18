import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from './types';

const ArrowUpIcon = ({ size = 16, color = '#071513', ...rest }: IconProps) => {
  return (
    <Svg width={size} height={size} fill="none" viewBox="0 0 18 18" {...rest}>
      <Path
        fill={color}
        d="m13.354 9.646-5-5a.5.5 0 0 0-.708 0l-5 5A.5.5 0 0 0 3 10.5h10a.5.5 0 0 0 .354-.854Z"
      />
    </Svg>
  );
};

export default ArrowUpIcon;
