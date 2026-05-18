import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath } from 'react-native-svg';

import { IconProps } from './types';

const LogoIcon = ({ size = 48, color, ...rest }: IconProps) => {
  const primaryFill = color ?? '#3D7658';
  const secondaryFill = color ?? '#6DD578';

  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none" {...rest}>
      <G clipPath="url(#a)">
        <Path
          fill={primaryFill}
          d="M36.03 20.364h-3.68c-7.203 0-13.042 5.829-13.042 13.02v3.676h6.818v-9.89h9.903v-6.806Z"
        />
        <Path
          fill={secondaryFill}
          d="M19.308 27.17v-9.644l-8.337-6.586v9.645l8.337 6.586Z"
        />
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M10.697 10.667h25.606v26.667H10.697z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
};

export default LogoIcon;
