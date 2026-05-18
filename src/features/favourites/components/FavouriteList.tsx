import * as Haptics from 'expo-haptics';
import React, { useCallback, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import DraggableFlatList, {
  RenderItemParams,
  ScaleDecorator,
} from 'react-native-draggable-flatlist';

import { useToast } from '@/components/common/Toast';

import { FavouriteItem } from './FavouriteItem';
import FavouriteListSkeleton from './FavouriteListSkeleton';
import { useWatchlist } from '../hooks/useWatchlist';
import type { FavouriteStock } from '../types';

interface FavouriteListProps {
  isEditMode: boolean;
  pendingItems: FavouriteStock[] | null;
  onPendingItemsChange: (items: FavouriteStock[]) => void;
  onItemPress?: (item: FavouriteStock) => void;
}

export const FavouriteList: React.FC<FavouriteListProps> = ({
  isEditMode,
  pendingItems,
  onPendingItemsChange,
  onItemPress,
}) => {
  const { showToast } = useToast();
  const { items: apiItems, isLoading } = useWatchlist();

  // Khi bắt đầu edit, khởi tạo pendingItems từ dữ liệu API
  useEffect(() => {
    if (isEditMode && pendingItems === null) {
      onPendingItemsChange(apiItems);
    }
  }, [isEditMode, pendingItems, apiItems, onPendingItemsChange]);

  const displayItems =
    isEditMode && pendingItems !== null ? pendingItems : apiItems;

  const handleDragEnd = useCallback(
    ({ data }: { data: FavouriteStock[] }) => {
      onPendingItemsChange(data);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    },
    [onPendingItemsChange]
  );

  const handleDragBegin = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }, []);

  const handleDelete = useCallback(
    (item: FavouriteStock) => {
      const current = pendingItems ?? apiItems;
      onPendingItemsChange(current.filter(i => i.id !== item.id));
      showToast({
        type: 'info',
        title: item.ticker,
        message: 'Removed from favorites',
      });
    },
    [pendingItems, apiItems, onPendingItemsChange, showToast]
  );

  const renderItem = useCallback(
    ({ item, drag, isActive }: RenderItemParams<FavouriteStock>) => (
      <ScaleDecorator activeScale={1.05}>
        <FavouriteItem
          item={item}
          isEditMode={isEditMode}
          dragParams={{ drag, isActive }}
          onPress={onItemPress}
          onDelete={handleDelete}
        />
      </ScaleDecorator>
    ),
    [isEditMode, onItemPress, handleDelete]
  );

  const keyExtractor = useCallback((item: FavouriteStock) => item.id, []);

  if (isLoading) {
    return <FavouriteListSkeleton />;
  }

  return (
    <DraggableFlatList
      data={displayItems}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      onDragEnd={handleDragEnd}
      onDragBegin={handleDragBegin}
      activationDistance={isEditMode ? 0 : 999999}
      containerStyle={styles.container}
      contentContainerStyle={styles.contentContainer}
    />
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { paddingTop: 12, paddingBottom: 100 },
});
