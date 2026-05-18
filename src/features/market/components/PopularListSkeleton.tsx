import { useTheme } from '@react-navigation/native';
import React from 'react';
import { useWindowDimensions } from 'react-native';

import { Box } from '@/components/common/Layout';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';
import { BorderRadius } from '@/theme/borderRadius';
import { Spacing } from '@/theme/spacing';

const MarketHighlightSkeleton: React.FC<{ width: number }> = ({ width }) => {
  const { colors } = useTheme();

  return (
    <Box
      width={width}
      backgroundColor={colors.card}
      rounded={BorderRadius.XLARGE}
      padding={Spacing.RADIUS}
      gap={Spacing.GAP}
    >
      <Box
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
      >
        <Box flexDirection="row" alignItems="center" gap={Spacing.BASE}>
          <LoadingSkeleton
            width={28}
            height={28}
            borderRadius={BorderRadius.FULL}
          />
          <LoadingSkeleton
            width={50}
            height={14}
            borderRadius={BorderRadius.SMALL}
          />
        </Box>
        <LoadingSkeleton
          width={24}
          height={24}
          borderRadius={BorderRadius.SMALL}
        />
      </Box>
      <Box gap={6} marginTop={Spacing.PADDING}>
        <LoadingSkeleton
          width={80}
          height={20}
          borderRadius={BorderRadius.SMALL}
        />
        <LoadingSkeleton
          width={56}
          height={14}
          borderRadius={BorderRadius.SMALL}
        />
      </Box>
    </Box>
  );
};

const PopularListSkeleton: React.FC = () => {
  const { width } = useWindowDimensions();
  const numColumns = 2;
  const itemWidth =
    (width - Spacing.PADDING * 2 - Spacing.BASE * (numColumns - 1)) /
    numColumns;

  const rows = [
    [0, 1],
    [2, 3],
    [4, 5],
  ];

  return (
    <Box
      paddingX={Spacing.PADDING}
      gap={Spacing.BASE}
      paddingTop={Spacing.BASE}
    >
      {rows.map((row, rowIdx) => (
        <Box key={rowIdx} flexDirection="row" gap={Spacing.BASE}>
          {row.map(i => (
            <MarketHighlightSkeleton key={i} width={itemWidth} />
          ))}
        </Box>
      ))}
    </Box>
  );
};

export default PopularListSkeleton;
