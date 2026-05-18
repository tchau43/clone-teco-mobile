import { useTheme } from '@react-navigation/native';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from './types';

const Users: React.FC<IconProps> = ({
  width = 20,
  height = 20,
  color,
  fillOpacity = 0.48,
  ...props
}) => {
  const { colors: themeColors } = useTheme();
  const iconColor = color || themeColors.primary;

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill={iconColor}
      {...props}
    >
      <Path
        fill={iconColor}
        d="M9.469 12.34a4.687 4.687 0 1 0-5.188 0A7.517 7.517 0 0 0 .74 15.062a.625.625 0 0 0 .51.985H12.5a.625.625 0 0 0 .511-.986A7.517 7.517 0 0 0 9.47 12.34Z"
      />
      <Path
        fill={iconColor}
        fillOpacity={fillOpacity}
        d="M19.38 15.061a7.517 7.517 0 0 0-3.542-2.721 4.688 4.688 0 0 0-3.866-8.415.625.625 0 0 0-.332.975 5.924 5.924 0 0 1 .3 6.631.625.625 0 0 0 .16.829c.237.176.465.364.683.563a.625.625 0 0 0 .035.036 8.752 8.752 0 0 1 1.99 2.727.624.624 0 0 0 .567.36h3.494a.625.625 0 0 0 .51-.985Z"
      />
    </Svg>
  );
};

export default Users;
