import React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from './types';

const MoneyIcon: React.FC<IconProps> = ({
  size = 14,
  color = '#FFFFFF',
  ...props
}) => (
  <Svg width={size} height={size} fill="none" viewBox="0 0 14 14" {...props}>
    <Path
      fill={color}
      d="M12.688 3.063H1.312a.876.876 0 0 0-.875.874v6.126a.876.876 0 0 0 .875.874h11.376a.876.876 0 0 0 .874-.874V3.936a.876.876 0 0 0-.874-.874Zm-8.589 7-2.787-2.39V6.327L4.1 3.938h5.802l2.787 2.388v1.348L9.9 10.061H4.099ZM9.187 7a2.187 2.187 0 1 1-4.374 0 2.187 2.187 0 0 1 4.375 0Z"
    />
  </Svg>
);

export default MoneyIcon;
