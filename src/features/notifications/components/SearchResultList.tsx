import { useTheme } from '@react-navigation/native';
import React, { useCallback } from 'react';
import { FlatList, StyleSheet, Keyboard, ActivityIndicator } from 'react-native';

import { Box } from '@/components/common/Layout';

import { EmptySearchResults } from './EmptySearchResults';
import { NotificationItem } from './NotificationItem';
import { NotificationListSkeleton } from './NotificationListSkeleton';
import type { Notification } from '../types';

interface SearchResultListProps {
  results: Notification[];
  query: string;
  isLoading?: boolean;
  isFetchingNextPage?: boolean;
  hasNextPage?: boolean;
  onEndReached?: () => void;
  onItemPress?: (notification: Notification) => void;
}

export const SearchResultList: React.FC<SearchResultListProps> = ({
  results,
  query,
  isLoading,
  isFetchingNextPage,
  hasNextPage,
  onEndReached,
  onItemPress,
}) => {
  const { colors } = useTheme();

  const handlePress = useCallback(
    (notification: Notification) => {
      onItemPress?.(notification);
    },
    [onItemPress]
  );

  const renderItem = useCallback(
    ({ item }: { item: Notification }) => (
      <NotificationItem notification={item} onPress={handlePress} />
    ),
    [handlePress]
  );

  const keyExtractor = useCallback((item: Notification) => item.id, []);

  const renderEmpty = () => {
    if (query.length === 0) return null;
    if (isLoading) return null;
    return <EmptySearchResults query={query} />;
  };

  const renderFooter = () => {
    if (!isFetchingNextPage) return null;
    return (
      <Box py={16} alignItems="center">
        <ActivityIndicator size="small" color={colors.primary} />
      </Box>
    );
  };

  if (isLoading && results.length === 0) {
    return <NotificationListSkeleton count={5} />;
  }

  return (
    <FlatList
      data={results}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      contentContainerStyle={styles.contentContainer}
      ListEmptyComponent={renderEmpty}
      ListFooterComponent={renderFooter}
      onScrollBeginDrag={Keyboard.dismiss}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      onEndReached={hasNextPage ? onEndReached : undefined}
      onEndReachedThreshold={0.3}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingTop: 8,
    paddingBottom: 16,
    flexGrow: 1,
  },
});
