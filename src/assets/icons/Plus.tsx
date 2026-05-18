import { useTheme } from '@react-navigation/native';
import * as React from 'react';
import type { FC } from 'react';
import Svg, { Ellipse } from 'react-native-svg';

import type { IconProps } from './types';


const Plus: FC<IconProps> = ({ size = 20, color, ...props }) => {
  const { colors: themeColors } = useTheme();
  const iconColor = color || themeColors.text;

  return (
    <Svg width={size} height={size} fill="none" {...props}>
      <Ellipse cx={10} cy={10} fill={iconColor} rx={1} ry={7} />
      <Ellipse
        cx={10}
        cy={10}
        fill={iconColor}
        rx={1}
        ry={7}
        transform="rotate(90 10 10)"
      />
    </Svg>
  );
};

export default Plus;
