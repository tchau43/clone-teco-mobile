import { useTheme } from '@react-navigation/native';
import React from 'react';

import { Box } from '@/components/common/Layout';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';
import { BorderRadius } from '@/theme/borderRadius';
import { Spacing } from '@/theme/spacing';

const FavouriteItemSkeleton: React.FC = () => {
  const { colors } = useTheme();

  return (
    <Box
      backgroundColor={colors.card}
      rounded={BorderRadius.LARGE}
      mx={Spacing.PADDING}
      marginBottom={Spacing.BASE}
      padding={Spacing.GAP}
      flexDirection="row"
      alignItems="center"
    >
      <LoadingSkeleton
        width={44}
        height={44}
        borderRadius={BorderRadius.MEDIUM}
      />
      <Box flex={1} gap={6} marginLeft={Spacing.GAP}>
        <LoadingSkeleton
          width={60}
          height={16}
          borderRadius={BorderRadius.SMALL}
        />
        <LoadingSkeleton
          width={80}
          height={13}
          borderRadius={BorderRadius.SMALL}
        />
      </Box>
      <Box flexDirection="row" alignItems="center" gap={4}>
        <LoadingSkeleton
          width={16}
          height={16}
          borderRadius={BorderRadius.FULL}
        />
        <LoadingSkeleton
          width={48}
          height={13}
          borderRadius={BorderRadius.SMALL}
        />
      </Box>
    </Box>
  );
};

const FavouriteListSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <Box paddingTop={12}>
    {Array.from({ length: count }).map((_, i) => (
      <FavouriteItemSkeleton key={i} />
    ))}
  </Box>
);

export default FavouriteListSkeleton;
