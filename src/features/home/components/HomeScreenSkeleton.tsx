import { useTheme } from '@react-navigation/native';
import React from 'react';
import { useWindowDimensions } from 'react-native';

import { Box } from '@/components/common/Layout';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';
import { BorderRadius } from '@/theme/borderRadius';
import { Spacing } from '@/theme/spacing';

// Wealth value + change pill
const WealthValueSkeleton: React.FC = () => (
  <Box px={20} mt={Spacing.MARGIN} gap={8}>
    <LoadingSkeleton width={120} height={14} borderRadius={BorderRadius.SMALL} />
    <Box flexDirection="row" alignItems="baseline" gap={8}>
      <LoadingSkeleton width={180} height={32} borderRadius={BorderRadius.SMALL} />
      <LoadingSkeleton width={100} height={16} borderRadius={BorderRadius.SMALL} />
    </Box>
  </Box>
);

// Chart area placeholder
const WealthChartSkeleton: React.FC = () => {
  const { width } = useWindowDimensions();

  return (
    <Box mt={Spacing.PADDING} px={Spacing.PADDING} gap={Spacing.BASE}>
      {/* timeframe tabs */}
      <Box flexDirection="row" gap={Spacing.BASE} justifyContent="flex-end">
        {['1D', '1W', '1M', 'ALL'].map(t => (
          <LoadingSkeleton key={t} width={32} height={24} borderRadius={BorderRadius.MEDIUM} />
        ))}
      </Box>
      {/* chart body */}
      <LoadingSkeleton width={width - Spacing.PADDING * 2} height={180} borderRadius={BorderRadius.LARGE} />
    </Box>
  );
};

// Portfolio list rows
const PortfolioListSkeleton: React.FC = () => {
  const { colors } = useTheme();

  return (
    <Box mx={Spacing.PADDING} mt={Spacing.PADDING} gap={Spacing.BASE}>
      {/* section title */}
      <LoadingSkeleton width={160} height={12} borderRadius={BorderRadius.SMALL} />
      <Box backgroundColor={colors.card} rounded={BorderRadius.XLARGE} overflow="hidden" padding={Spacing.PADDING}>
        {Array.from({ length: 4 }).map((_, i) => (
          <Box key={i} flexDirection="row" alignItems="center" padding={Spacing.BASE} gap={Spacing.BASE}>
            <LoadingSkeleton width={40} height={40} borderRadius={BorderRadius.FULL} />
            <Box flex={1} gap={6} marginLeft={Spacing.BASE}>
              <LoadingSkeleton width={120} height={14} borderRadius={BorderRadius.SMALL} />
              <LoadingSkeleton width={72} height={12} borderRadius={BorderRadius.SMALL} />
            </Box>
            <Box alignItems="flex-end" gap={6}>
              <LoadingSkeleton width={64} height={14} borderRadius={BorderRadius.SMALL} />
              <LoadingSkeleton width={48} height={12} borderRadius={BorderRadius.SMALL} />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

// Market highlight horizontal scroll
const MarketHighlightSkeleton: React.FC = () => {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const itemWidth = width / 2.5;

  return (
    <Box mt={Spacing.PADDING} gap={Spacing.BASE}>
      <LoadingSkeleton width={140} height={12} borderRadius={BorderRadius.SMALL} style={{ marginHorizontal: Spacing.PADDING }} />
      <Box flexDirection="row" paddingX={Spacing.PADDING} gap={Spacing.BASE}>
        {Array.from({ length: 3 }).map((_, i) => (
          <Box key={i} width={itemWidth} backgroundColor={colors.card} rounded={BorderRadius.XLARGE} padding={Spacing.RADIUS} gap={Spacing.GAP}>
            <Box flexDirection="row" alignItems="center" justifyContent="space-between">
              <Box flexDirection="row" alignItems="center" gap={Spacing.BASE}>
                <LoadingSkeleton width={28} height={28} borderRadius={BorderRadius.FULL} />
                <LoadingSkeleton width={50} height={14} borderRadius={BorderRadius.SMALL} />
              </Box>
              <LoadingSkeleton width={24} height={24} borderRadius={BorderRadius.SMALL} />
            </Box>
            <Box gap={6} mt={Spacing.PADDING}>
              <LoadingSkeleton width={80} height={20} borderRadius={BorderRadius.SMALL} />
              <LoadingSkeleton width={56} height={14} borderRadius={BorderRadius.SMALL} />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

const HomeScreenSkeleton: React.FC = () => (
  <Box>
    <WealthValueSkeleton />
    <WealthChartSkeleton />
    <PortfolioListSkeleton />
    <MarketHighlightSkeleton />
  </Box>
);

export default HomeScreenSkeleton;
