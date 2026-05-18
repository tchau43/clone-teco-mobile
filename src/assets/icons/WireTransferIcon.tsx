import React from 'react';
import Svg, { Rect } from 'react-native-svg';

import { IconProps } from './types';

/**
 * Wire Transfer icon - hamburger menu style
 * Used for bank transfer payment method
 */
const WireTransferIcon: React.FC<IconProps> = ({
  size = 20,
  color = '#FFFFFF',
  ...rest
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <Rect
        x="4"
        y="6"
        width="16"
        height="2.5"
        rx="1.25"
        fill={color}
      />
      <Rect
        x="4"
        y="10.75"
        width="16"
        height="2.5"
        rx="1.25"
        fill={color}
      />
      <Rect
        x="4"
        y="15.5"
        width="16"
        height="2.5"
        rx="1.25"
        fill={color}
      />
    </Svg>
  );
};

export default WireTransferIcon;
