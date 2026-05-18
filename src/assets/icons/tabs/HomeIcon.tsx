import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath } from 'react-native-svg';

import type { IconProps } from '@/assets/icons/types';

const HomeIcon = ({ size = 24, color = '#FFFFFF', ...rest }: IconProps) => {
  return (
    <Svg width={size} height={size} fill="none" {...rest}>
      <G fill={color} clipPath="url(#a)">
        <Path d="M20.797 9.273h-2.73c-5.345 0-9.677 4.372-9.677 9.765v2.757h5.058v-7.417h7.349V9.273ZM8.39 14.378V7.144L2.203 2.205V9.44l6.187 4.939Z" />
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill={color} d="M2 2h19v20H2z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
};

export default HomeIcon;
