import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { Platform, KeyboardAvoidingView } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import DetailHeader from '@/components/layout/Header/variants/DetailHeader';
import ScreenContainer from '@/components/layout/ScreenContainer';
import {
  SearchBar,
  SearchResultList,
  useNotificationSearch,
  type Notification,
} from '@/features/notifications';

const SEARCH_BAR_FADE_IN_DURATION = 250;
const SEARCH_BAR_FADE_IN_DELAY = 50;
const SEARCH_BAR_FADE_OUT_DURATION = 200;
const RESULTS_FADE_IN_DURATION = 300;
const RESULTS_FADE_IN_DELAY = 150;
const RESULTS_FADE_OUT_DURATION = 150;

export default function NotificationSearchScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const {
    query,
    setQuery,
    results,
    debouncedQuery,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useNotificationSearch();

  const handleItemPress = (_notification: Notification) => {
    router.back();
  };

  return (
    <ScreenContainer
      scrollable={false}
      withGradient={true}
      backgroundColor={colors.background}
    >
      <DetailHeader title={i18n._(msg`Search`)} showBackButton={true} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <Animated.View
          entering={FadeIn.duration(SEARCH_BAR_FADE_IN_DURATION).delay(
            SEARCH_BAR_FADE_IN_DELAY
          )}
          exiting={FadeOut.duration(SEARCH_BAR_FADE_OUT_DURATION)}
        >
          <SearchBar value={query} onChangeText={setQuery} showCancel={false} />
        </Animated.View>

        <Animated.View
          style={{ flex: 1 }}
          entering={FadeIn.duration(RESULTS_FADE_IN_DURATION).delay(
            RESULTS_FADE_IN_DELAY
          )}
          exiting={FadeOut.duration(RESULTS_FADE_OUT_DURATION)}
        >
          <SearchResultList
            results={results}
            query={debouncedQuery}
            isLoading={isLoading}
            isFetchingNextPage={isFetchingNextPage}
            hasNextPage={hasNextPage}
            onEndReached={fetchNextPage}
            onItemPress={handleItemPress}
          />
        </Animated.View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}
