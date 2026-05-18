import { useTheme } from '@react-navigation/native';
import React from 'react';

import { Box } from '@/components/common/Layout';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';
import { BorderRadius } from '@/theme/borderRadius';
import { Spacing } from '@/theme/spacing';

const PortfolioItemSkeleton: React.FC = () => {
  const { colors } = useTheme();

  return (
    <Box
      flexDirection="row"
      alignItems="center"
      padding={Spacing.RADIUS}
      borderBottomColor={colors.border}
      gap={Spacing.BASE}
    >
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
  );
};

const CryptoListSkeleton: React.FC<{ count?: number }> = ({ count = 5 }) => {
  const { colors } = useTheme();

  return (
    <Box
      backgroundColor={colors.card}
      rounded={BorderRadius.XLARGE}
      overflow="hidden"
      mx={Spacing.PADDING}
      marginTop={Spacing.BASE}
    >
      {Array.from({ length: count }).map((_, i) => (
        <PortfolioItemSkeleton key={i} />
      ))}
    </Box>
  );
};

export default CryptoListSkeleton;
