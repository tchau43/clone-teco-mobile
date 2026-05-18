import { useTheme } from '@react-navigation/native';
import React from 'react';
import { useWindowDimensions } from 'react-native';

import { Box } from '@/components/common/Layout';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';
import { BorderRadius } from '@/theme/borderRadius';
import { Spacing } from '@/theme/spacing';

const CoinCardSkeleton: React.FC<{ width: number }> = ({ width }) => {
  const { colors } = useTheme();

  return (
    <Box
      width={width}
      backgroundColor={colors.card}
      rounded={BorderRadius.XLARGE}
      padding={Spacing.BASE}
      alignItems="center"
      gap={6}
    >
      <LoadingSkeleton width={40} height={40} borderRadius={BorderRadius.FULL} />
      <LoadingSkeleton width={40} height={12} borderRadius={BorderRadius.SMALL} />
      <LoadingSkeleton width={32} height={10} borderRadius={BorderRadius.SMALL} />
    </Box>
  );
};

const CoinGridSkeleton: React.FC = () => {
  const { width } = useWindowDimensions();
  const numColumns = 3;
  const cardWidth =
    (width - Spacing.PADDING * 2 - Spacing.BASE * (numColumns - 1)) / numColumns;

  const rows = [[0, 1, 2], [3, 4, 5]];

  return (
    <Box paddingX={Spacing.PADDING} paddingTop={Spacing.BASE} gap={Spacing.BASE}>
      {rows.map((row, rowIdx) => (
        <Box key={rowIdx} flexDirection="row" gap={Spacing.BASE}>
          {row.map(i => (
            <CoinCardSkeleton key={i} width={cardWidth} />
          ))}
        </Box>
      ))}
    </Box>
  );
};

export default CoinGridSkeleton;
