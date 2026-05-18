import { useTheme } from '@react-navigation/native';
import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';

interface AssetIconProps extends SvgProps {
  color?: string;
}

const AssetIcon = ({ color, ...props }: AssetIconProps) => {
  const { colors: themeColors } = useTheme();
  const iconColor = color || themeColors.border;

  return (
    <Svg width={24} height={24} fill="none" {...props}>
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6.75v1.5M12 15.75v1.5"
      />
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"
      />
      <Path
        stroke={iconColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9.75 15.75h3.375a1.875 1.875 0 1 0 0-3.75h-2.25a1.875 1.875 0 1 1 0-3.75h3.375"
      />
    </Svg>
  );
};

export default AssetIcon;
