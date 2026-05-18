import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useQueryClient } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Linking } from 'react-native';

import type { Timeframe } from '@/components/chart/TimeframeSelector';
import { WealthChart } from '@/components/chart/WealthChart';
import WealthValue from '@/components/chart/WealthChart/WealthValue';
import { Box } from '@/components/common/Layout';
import { PillTabSelector } from '@/components/common/PillTabSelector';
import { DetailHeader } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { queryKeys } from '@/constants/cache';
import { useAddWatchlistSymbol } from '@/features/favourites/hooks/useAddWatchlistSymbol';
import { useDeleteWatchlistSymbol } from '@/features/favourites/hooks/useDeleteWatchlistSymbol';
import type { WatchlistAsset } from '@/features/favourites/types';
import AboutSection from '@/features/market/components/AboutSection';
import AnalystRatings from '@/features/market/components/AnalystRatings';
import ChatInput from '@/features/market/components/ChatInput';
import type { ChatThreadData } from '@/features/market/components/ChatThreadItem';
import ChatThreadList from '@/features/market/components/ChatThreadList';
import CommunitySentiment from '@/features/market/components/CommunitySentiment';
import Events from '@/features/market/components/Events';
import FriendsInvestedList from '@/features/market/components/FriendsInvestedList';
import KeyStatistics from '@/features/market/components/KeyStatistics';
import type { KeyStatisticsData } from '@/features/market/components/KeyStatistics';
import NewsList from '@/features/market/components/NewsList';
import RelatedAssets from '@/features/market/components/RelatedAssets';
import TradingActions from '@/features/market/components/TradingActions';
import { useAssetBars } from '@/features/market/hooks/useAssetBars';
import { useAssetCommunity } from '@/features/market/hooks/useAssetCommunity';
import { useAssetEarnings } from '@/features/market/hooks/useAssetEarnings';
import { useAssetNews } from '@/features/market/hooks/useAssetNews';
import { useAssetProfile } from '@/features/market/hooks/useAssetProfile';
import { useAssetRecommendations } from '@/features/market/hooks/useAssetRecommendations';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

const TIMEFRAME_TO_PERIOD: Record<Timeframe, string> = {
  '1D': '1D',
  '1W': '1W',
  '1M': '1M',
  'YTD': 'YTD',
  '1Y': '1Y',
  'ALL': 'ALL',
};

const MarketDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const symbol = id.toUpperCase();

  const [activeTab, setActiveTab] = useState('overview');
  const [chartTimeframe, setChartTimeframe] = useState<Timeframe>('1M');
  const router = useRouter();
  const { i18n } = useLingui();
  const queryClient = useQueryClient();
  const { mutate: addSymbol } = useAddWatchlistSymbol();
  const { mutate: removeSymbol } = useDeleteWatchlistSymbol();

  const watchlistAssets = queryClient.getQueryData<WatchlistAsset[]>(
    queryKeys.watchlist.detail()
  );
  const isFavorite = watchlistAssets?.some(a => a.symbol === symbol) ?? false;

  const { data: assetBarData } = useAssetBars(symbol, {
    timeframe: '1D',
    period: TIMEFRAME_TO_PERIOD[chartTimeframe],
  });
  const { data: earningData } = useAssetEarnings(symbol);
  const { data: recommendationData } = useAssetRecommendations(symbol);
  const { data: profileData } = useAssetProfile(symbol);
  const { data: newsData } = useAssetNews(symbol);
  const { data: communityData } = useAssetCommunity(symbol);

  const [chatThreads, setChatThreads] = useState<ChatThreadData[]>([
    {
      id: '1',
      userId: 'user-1',
      userName: 'Ravi Chandran',
      userAvatar: 'https://i.pravatar.cc/150?img=11',
      message:
        'Tech stocks are surging as analysts predict a strong quarter for major players in the...',
      timestamp: '11:23 AM',
      isOnline: true,
    },
    {
      id: '2',
      userId: 'user-2',
      userName: 'Jin Park',
      userAvatar: 'https://i.pravatar.cc/150?img=12',
      message:
        'Tech stocks are surging as analysts predict a strong quarter for major players in the...',
      timestamp: '11:20 AM',
      isOnline: true,
      reactions: ['❤️'],
    },
    {
      id: '3',
      userId: 'user-3',
      userName: 'Arun Kumar',
      userAvatar: 'https://i.pravatar.cc/150?img=13',
      message:
        'Tech stocks are surging as analysts predict a strong quarter for major players in the...',
      timestamp: '11:23 AM',
      isOnline: true,
    },
    {
      id: '4',
      userId: 'user-4',
      userName: 'Lina Nguyen',
      userAvatar: 'https://i.pravatar.cc/150?img=14',
      message:
        'Tech stocks are surging as analysts predict a strong quarter for major players in the...',
      timestamp: '11:23 AM',
      isOnline: false,
    },
  ]);

  const wealthValue = 1000000.43;
  const changeValue = 3.0;
  const changePercent = 0.74;

  const keyStatisticsData: KeyStatisticsData = {
    volume: '$78.17',
    fiftyTwoWeekHigh: '$78.17',
    fiftyTwoWeekLow: '$78.17',
    previousClose: '$78.17',
    open: '$78.17',
    dayRange: '$78.17',
  };

  const handleFavoriteToggle = () => {
    if (isFavorite) {
      removeSymbol(symbol);
    } else {
      addSymbol(symbol);
    }
  };

  const handleNewsPress = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (!supported) return;

      await Linking.openURL(url);
    } catch {}
  };

  const handleSendMessage = (message: string) => {
    const newThread: ChatThreadData = {
      id: Date.now().toString(),
      userId: 'current-user',
      userName: 'You',
      userAvatar: 'https://i.pravatar.cc/150?img=1',
      message,
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      isOnline: true,
    };

    setChatThreads(prev => [newThread, ...prev]);
  };

  const handleThreadPress = (threadId: string) => {};

  const handleSellPress = () => {
    router.navigate({
      pathname: '/(protected)/markets/[id]/order',
      params: { id: symbol, name: profileData?.name ?? symbol, action: 'sell' },
    });
  };

  const handleBuyPress = () => {
    router.navigate({
      pathname: '/(protected)/markets/[id]/order',
      params: { id: symbol, name: profileData?.name ?? symbol, action: 'buy' },
    });
  };

  const renderFloatingBottom = () => {
    if (activeTab === 'chat') {
      return <ChatInput onSend={handleSendMessage} />;
    }
    if (activeTab === 'overview') {
      return (
        <TradingActions
          onSellPress={handleSellPress}
          onBuyPress={handleBuyPress}
        />
      );
    }
    return null;
  };

  return (
    <ScreenContainer
      withGradient
      header={
        <DetailHeader
          title={profileData?.name ?? symbol}
          logoUri={profileData?.logo}
          showFavorite
          isFavorite={isFavorite}
          onFavoritePress={handleFavoriteToggle}
        />
      }
      floatingBottom={renderFloatingBottom()}
    >
      <WealthValue
        value={wealthValue}
        changeValue={changeValue}
        changePercent={changePercent}
        style={{ paddingHorizontal: Spacing.PADDING }}
        layout={'vertical'}
        valueFontSize={FontSize.TITLE_LARGE}
        changeFontSize={FontSize.MEDIUM}
      />

      <Box mr={'auto'} style={styles.section}>
        <PillTabSelector
          selected={activeTab}
          onSelect={setActiveTab}
          tabs={[
            { value: 'overview', label: i18n._(msg`Overview`) },
            { value: 'news', label: i18n._(msg`News`) },
            { value: 'chat', label: i18n._(msg`Chat`) },
          ]}
          fontWeight={'medium'}
          itemWidth={100}
        />
      </Box>

      {activeTab === 'chat' ? (
        <Box flex={1}>
          <ChatThreadList
            threads={chatThreads}
            onThreadPress={handleThreadPress}
            style={{ flex: 1, marginTop: Spacing.MARGIN }}
          />
        </Box>
      ) : (
        <>
          {activeTab === 'overview' && (
            <>
              <WealthChart
                data={assetBarData}
                initialTimeframe={chartTimeframe}
                onTimeframeChange={setChartTimeframe}
              />
              <FriendsInvestedList style={styles.section} />
              <Box
                style={styles.section}
                flexDirection={'row'}
                alignItems={'center'}
                justifyContent={'space-between'}
                gap={Spacing.BASE}
              >
                <CommunitySentiment data={communityData?.stats} />
                <AnalystRatings recommendations={recommendationData ?? []} />
              </Box>
              <RelatedAssets style={styles.section} />
              <KeyStatistics data={keyStatisticsData} style={styles.section} />
              <Events data={earningData ?? []} style={styles.section} />
              <AboutSection profile={profileData} style={styles.section} />
            </>
          )}

          {activeTab === 'news' && (
            <NewsList
              news={newsData ?? []}
              onNewsPress={handleNewsPress}
              style={styles.section}
            />
          )}
        </>
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  section: {
    marginHorizontal: Spacing.PADDING,
    marginTop: Spacing.MARGIN,
  },
});

export default MarketDetailScreen;
