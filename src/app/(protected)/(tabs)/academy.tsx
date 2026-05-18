import React from 'react';

import { Box } from '@/components/common/Layout';
import Header from '@/components/layout/Header/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import LearnSection, {
  LearnItem,
} from '@/features/academy/components/LearnSection';
import LearnSectionSkeleton from '@/features/academy/components/LearnSectionSkeleton';

export default function AcademyScreen() {
  // TODO: replace with real API hook when available
  const isLoading = false;
  const items: LearnItem[] = [];

  const handleCardPress = (_item: LearnItem) => {};
  const handleLike = (_item: LearnItem) => {};

  return (
    <ScreenContainer header={<Header />}>
      <Box padding={16}>
        {isLoading ? (
          <LearnSectionSkeleton />
        ) : (
          <LearnSection
            items={items}
            onCardPress={handleCardPress}
            onLike={handleLike}
          />
        )}
      </Box>
    </ScreenContainer>
  );
}
