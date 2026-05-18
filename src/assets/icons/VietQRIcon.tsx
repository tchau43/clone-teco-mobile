import React from 'react';
import Svg, { Path } from 'react-native-svg';

import { IconProps } from './types';

const VietQRIcon: React.FC<IconProps> = ({
  size = 20,
  color = '#FFFFFF',
  ...rest
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <Path d="M12 4L5 18H9L12 11L15 18H19L12 4Z" fill={color} />
    </Svg>
  );
};

export default VietQRIcon;
