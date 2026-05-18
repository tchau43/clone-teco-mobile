import { Feather } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { StyleSheet } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';

interface EmptySearchResultsProps {
  query: string;
}

export const EmptySearchResults: React.FC<EmptySearchResultsProps> = ({
  query,
}) => {
  const { colors } = useTheme();
  const truncatedQuery = query.length > 30 ? `${query.slice(0, 30)}...` : query;

  return (
    <Box
      flex={1}
      alignItems="center"
      justifyContent="center"
      p={32}
      accessibilityRole="text"
      accessibilityLabel={`No results found for ${truncatedQuery}`}
    >
      <Box
        w={64}
        h={64}
        borderRadius={32}
        bgColor={colors.card}
        alignItems="center"
        justifyContent="center"
        mb={16}
      >
        <Feather name="search" size={28} color={colors.textTertiary} />
      </Box>
      <Text fontSize={17} color={colors.text} style={styles.title}>
        No results found
      </Text>
      <Text fontSize={14} color={colors.textSecondary} style={styles.subtitle}>
        No notifications match &ldquo;{truncatedQuery}&rdquo;
      </Text>
    </Box>
  );
};

const styles = StyleSheet.create({
  title: {
    fontWeight: '600',
  },
  subtitle: {
    textAlign: 'center',
    marginTop: 8,
  },
});
