import { useTheme } from '@react-navigation/native';
import React from 'react';
import { useWindowDimensions } from 'react-native';

import { Box } from '@/components/common/Layout';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';
import { BorderRadius } from '@/theme/borderRadius';
import { Spacing } from '@/theme/spacing';

const MarketHighlightItemSkeleton: React.FC = () => {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const itemWidth = width / 2.5;

  return (
    <Box
      width={itemWidth}
      backgroundColor={colors.card}
      rounded={BorderRadius.XLARGE}
      padding={Spacing.RADIUS}
      gap={Spacing.GAP}
      marginRight={Spacing.BASE}
    >
      {/* header row */}
      <Box flexDirection="row" alignItems="center" justifyContent="space-between">
        <Box flexDirection="row" alignItems="center" gap={Spacing.BASE}>
          <LoadingSkeleton width={28} height={28} borderRadius={BorderRadius.FULL} />
          <LoadingSkeleton width={50} height={14} borderRadius={BorderRadius.SMALL} />
        </Box>
        <LoadingSkeleton width={24} height={24} borderRadius={BorderRadius.SMALL} />
      </Box>
      {/* price row */}
      <Box gap={6} marginTop={Spacing.PADDING}>
        <LoadingSkeleton width={80} height={20} borderRadius={BorderRadius.SMALL} />
        <LoadingSkeleton width={56} height={14} borderRadius={BorderRadius.SMALL} />
      </Box>
    </Box>
  );
};

const MarketHighlightHorizontalSkeleton: React.FC = () => {
  return (
    <Box
      flexDirection="row"
      paddingX={Spacing.PADDING}
      gap={Spacing.BASE}
    >
      {Array.from({ length: 4 }).map((_, i) => (
        <MarketHighlightItemSkeleton key={i} />
      ))}
    </Box>
  );
};

export default MarketHighlightHorizontalSkeleton;
