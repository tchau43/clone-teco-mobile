import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import CloseIcon from '@/assets/icons/CloseIcon';
import EditIcon from '@/assets/icons/EditIcon';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import HeaderIconButton from '@/components/layout/Header/elements/HeaderIconButton';
import DetailHeader from '@/components/layout/Header/variants/DetailHeader';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { FavouriteList } from '@/features/favourites';
import type { FavouriteStock } from '@/features/favourites';
import { useUpdateWatchlist } from '@/features/favourites/hooks/useUpdateWatchlist';
import { Spacing } from '@/theme/spacing';

export default function FavouritesScreen() {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const insets = useSafeAreaInsets();
  const [isEditMode, setIsEditMode] = useState(false);
  const [pendingItems, setPendingItems] = useState<FavouriteStock[] | null>(
    null
  );
  const { mutate: saveWatchlist, isPending: isSaving } = useUpdateWatchlist({
    onSuccess: () => {
      setPendingItems(null);
      setIsEditMode(false);
    },
  });
  const hasPendingChanges = isEditMode && pendingItems !== null;

  const handleItemPress = useCallback((_item: FavouriteStock) => {}, []);

  const handleSave = useCallback(() => {
    if (!pendingItems) return;
    saveWatchlist(pendingItems.map(item => item.ticker));
  }, [pendingItems, saveWatchlist]);

  const handleToggleEditMode = useCallback(() => {
    setIsEditMode(prev => {
      if (prev) setPendingItems(null);
      return !prev;
    });
  }, []);

  const handleCancelEdit = useCallback(() => {
    setPendingItems(null);
    setIsEditMode(false);
  }, []);

  const renderHeader = (
    <DetailHeader
      title={i18n._(msg`Favourites`)}
      showBackButton={true}
      rightContent={
        <HeaderIconButton
          icon={
            isEditMode ? (
              <CloseIcon size={20} color={colors.text} />
            ) : (
              <EditIcon size={20} color={colors.text} />
            )
          }
          onPress={isEditMode ? handleCancelEdit : handleToggleEditMode}
        />
      }
    />
  );

  return (
    <ScreenContainer
      scrollable={false}
      withGradient={true}
      header={renderHeader}
      backgroundColor={colors.background}
    >
      <FavouriteList
        isEditMode={isEditMode}
        pendingItems={pendingItems}
        onItemPress={handleItemPress}
        onPendingItemsChange={setPendingItems}
      />
      {hasPendingChanges && (
        <Box
          position="absolute"
          bottom={0}
          left={0}
          right={0}
          px={Spacing.PADDING}
          pt={Spacing.PADDING}
          pb={insets.bottom + Spacing.PADDING}
          backgroundColor="transparent"
        >
          <Button
            text={i18n._(msg`Save changes`)}
            variant="primary"
            onPress={handleSave}
            disabled={isSaving}
          />
        </Box>
      )}
    </ScreenContainer>
  );
}
