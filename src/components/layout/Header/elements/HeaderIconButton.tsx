import { useTheme } from '@react-navigation/native';
import React from 'react';
import type { ReactNode } from 'react';

import { Box } from '@/components/common/Layout';
import { BorderRadius } from '@/theme/borderRadius';

import { HEADER_ICON_SIZE } from '../constants';

const BUTTON_SIZE = HEADER_ICON_SIZE;

export interface HeaderIconButtonProps {
  icon: ReactNode;
  onPress?: () => void;
  size?: number;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
}

const HeaderIconButton: React.FC<HeaderIconButtonProps> = ({
  icon,
  onPress,
  size = BUTTON_SIZE,
  backgroundColor,
  borderColor,
  borderWidth = 1,
}) => {
  const { colors } = useTheme();

  return (
    <Box
      width={size}
      height={size}
      rounded={BorderRadius.FULL}
      justifyContent="center"
      alignItems="center"
      backgroundColor={backgroundColor || colors.card}
      borderColor={borderColor || colors.cardBorder}
      borderWidth={borderWidth}
      onPress={onPress}
    >
      {icon}
    </Box>
  );
};

export default HeaderIconButton;
