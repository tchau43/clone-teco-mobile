import { useTheme } from '@react-navigation/native';
import React from 'react';

import { Box } from '@/components/common/Layout';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';
import { BorderRadius } from '@/theme/borderRadius';
import { Spacing } from '@/theme/spacing';

const NotificationItemSkeleton: React.FC = () => {
  const { colors } = useTheme();

  return (
    <Box
      backgroundColor={colors.card}
      borderRadius={Spacing.PADDING}
      mx={Spacing.PADDING}
      marginBottom={Spacing.BASE}
      p={Spacing.GAP}
      flexDirection="row"
      alignItems="center"
    >
      <LoadingSkeleton width={40} height={40} borderRadius={BorderRadius.FULL} />
      <Box flex={1} gap={6} marginLeft={Spacing.GAP} marginRight={Spacing.GAP}>
        <LoadingSkeleton width="60%" height={14} borderRadius={BorderRadius.SMALL} />
        <LoadingSkeleton width="85%" height={12} borderRadius={BorderRadius.SMALL} />
      </Box>
      <LoadingSkeleton width={36} height={12} borderRadius={BorderRadius.SMALL} />
    </Box>
  );
};

export const NotificationListSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <Box paddingTop={8}>
    {Array.from({ length: count }).map((_, i) => (
      <NotificationItemSkeleton key={i} />
    ))}
  </Box>
);

export default NotificationListSkeleton;
