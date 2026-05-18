import { useTheme } from '@react-navigation/native';
import React from 'react';

import { Box } from '@/components/common/Layout';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';
import { BorderRadius } from '@/theme/borderRadius';
import { Spacing } from '@/theme/spacing';

const LearnCardSkeleton: React.FC = () => {
  const { colors } = useTheme();

  return (
    <Box
      backgroundColor={colors.card}
      rounded={BorderRadius.LARGE}
      overflow="hidden"
      flex={1}
      padding={Spacing.BASE}
      gap={6}
    >
      <LoadingSkeleton
        width="100%"
        height={100}
        borderRadius={BorderRadius.MEDIUM}
      />
      <LoadingSkeleton
        width="80%"
        height={14}
        borderRadius={BorderRadius.SMALL}
      />
      <LoadingSkeleton
        width="60%"
        height={12}
        borderRadius={BorderRadius.SMALL}
      />
      <Box flexDirection="row" alignItems="center" gap={4} marginTop={2}>
        <LoadingSkeleton
          width={16}
          height={16}
          borderRadius={BorderRadius.FULL}
        />
        <LoadingSkeleton
          width={24}
          height={12}
          borderRadius={BorderRadius.SMALL}
        />
      </Box>
    </Box>
  );
};

const LearnSectionSkeleton: React.FC<{ count?: number }> = ({ count = 4 }) => {
  const rows = Array.from({ length: Math.ceil(count / 2) });

  return (
    <Box gap={Spacing.PADDING}>
      {rows.map((_, rowIdx) => (
        <Box key={rowIdx} flexDirection="row" gap={Spacing.PADDING}>
          <LearnCardSkeleton />
          <LearnCardSkeleton />
        </Box>
      ))}
    </Box>
  );
};

export default LearnSectionSkeleton;
