import * as React from 'react';
import { FC } from 'react';
import Svg, { Ellipse } from 'react-native-svg';

import type { IconProps } from './types';

const GlobeSimpleIcon: FC<IconProps> = ({
  size = 24,
  color = '#11332D',
  ...props
}) => (
  <Svg width={size} height={size} fill="none" viewBox="0 0 24 24" {...props}>
    <Ellipse cx={12.5} cy={4.5} fill={color} rx={1.5} ry={3.5} />
    <Ellipse
      cx={20.5}
      cy={12.5}
      fill={color}
      rx={1.5}
      ry={3.5}
      transform="rotate(90 20.5 12.5)"
    />
    <Ellipse
      cx={4.5}
      cy={12.5}
      fill={color}
      rx={1.5}
      ry={3.5}
      transform="rotate(90 4.5 12.5)"
    />
    <Ellipse cx={12.5} cy={19.5} fill={color} rx={1.5} ry={3.5} />
  </Svg>
);

export default GlobeSimpleIcon;
