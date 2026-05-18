import React from 'react';
import type { ReactNode } from 'react';

import { Box } from '@/components/common/Layout';
import { Spacing } from '@/theme/spacing';

export interface BaseHeaderProps {
  left?: ReactNode;
  center?: ReactNode;
  right?: ReactNode;
  backgroundColor?: string;
  paddingX?: number;
  paddingTop?: number;
  marginBottom?: number;
}

const BaseHeader: React.FC<BaseHeaderProps> = ({
  left,
  center,
  right,
  backgroundColor,
  paddingX = Spacing.PADDING,
  paddingTop = Spacing.RADIUS,
  marginBottom,
}) => {
  return (
    <Box
      paddingX={paddingX}
      paddingTop={paddingTop}
      marginBottom={marginBottom}
      flexDirection="row"
      justifyContent="space-between"
      alignItems="center"
      backgroundColor={backgroundColor}
    >
      <Box flex={1} flexDirection="row" alignItems="center">
        {left}
      </Box>
      {center && (
        <Box
          flex={2}
          flexDirection="row"
          justifyContent="center"
          alignItems="center"
        >
          {center}
        </Box>
      )}
      <Box
        flex={1}
        flexDirection="row"
        alignItems="center"
        justifyContent="flex-end"
      >
        {right}
      </Box>
    </Box>
  );
};

export default BaseHeader;
