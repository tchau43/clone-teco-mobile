import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import { IconProps } from '../types';

const PortfolioFilledIcon = ({
  size = 24,
  color = '#FFFFFF',
  ...rest
}: IconProps) => (
  <Svg width={size} height={size} fill="none" viewBox="0 0 24 24" {...rest}>
    <Path
      fill={color}
      d="M20.622 15.852 12 20.882l-8.622-5.03a.75.75 0 1 0-.756 1.296l9 5.25a.75.75 0 0 0 .756 0l9-5.25a.75.75 0 1 0-.756-1.296Z"
    />
    <Path
      fill={color}
      d="M20.622 11.352 12 16.382l-8.622-5.03a.75.75 0 1 0-.756 1.296l9 5.25a.75.75 0 0 0 .756 0l9-5.25a.75.75 0 1 0-.756-1.296Z"
    />
    <Path
      fill={color}
      d="m2.622 8.148 9 5.25a.75.75 0 0 0 .756 0l9-5.25a.75.75 0 0 0 0-1.296l-9-5.25a.75.75 0 0 0-.756 0l-9 5.25a.75.75 0 0 0 0 1.296Z"
    />
  </Svg>
);

export default PortfolioFilledIcon;
