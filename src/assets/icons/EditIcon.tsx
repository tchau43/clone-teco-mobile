import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import { IconProps } from './types';

const EditIcon = ({ size = 20, color = '#2D2D2D', ...rest }: IconProps) => (
  <Svg width={size} height={size} fill="none" viewBox="0 0 20 20" {...rest}>
    <Path
      stroke={color}
      strokeWidth={1.5}
      d="M14.823 9.375 7.448 16.75H3.751a.502.502 0 0 1-.491-.403l-.01-.098V12.76c0-.056.01-.112.028-.165l.006-.02.001-.001a.499.499 0 0 1 .111-.17l7.229-7.228 4.198 4.198Z"
    />
  </Svg>
);

export default EditIcon;
