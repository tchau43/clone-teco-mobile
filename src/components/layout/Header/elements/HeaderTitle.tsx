import React from 'react';

import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';

export interface HeaderTitleProps {
  title: string;
  fontSize?: number;
  fontWeight?: 'thin' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
}

const HeaderTitle: React.FC<HeaderTitleProps> = ({
  title,
  fontSize = FontSize.EXTRA_EXTRA_LARGE,
  fontWeight = 'medium',
}) => {
  return (
    <Text fontSize={fontSize} fontWeight={fontWeight}>
      {title}
    </Text>
  );
};

export default HeaderTitle;
