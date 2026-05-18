import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from './types';

const ArrowDownIcon = ({
  size = 16,
  color = '#071513',
  ...rest
}: IconProps) => {
  return (
    <Svg width={size} height={size} fill="none" viewBox="0 0 18 18" {...rest}>
      <Path
        fill={color}
        d="M4.646 8.354l5 5a.5.5 0 0 0 .708 0l5-5A.5.5 0 0 0 15 7.5H5a.5.5 0 0 0-.354.854Z"
      />
    </Svg>
  );
};

export default ArrowDownIcon;
