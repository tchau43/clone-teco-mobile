import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, useWindowDimensions } from 'react-native';

import AssetDownIcon from '@/assets/icons/AssetDownIcon';
import AssetUpIcon from '@/assets/icons/AssetUpIcon';
import { Box } from '@/components/common/Layout';
import { PillTabSelector } from '@/components/common/PillTabSelector';
import CoinCard from '@/components/invest/CoinCard';
import CryptoListItem from '@/components/invest/CryptoItem';
import Header from '@/components/layout/Header/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import {
  ETFS_DATA,
  STOCKS_DATA,
  type CoinData,
  type CryptoData,
} from '@/constants/market-data';
import { usePriceSnapshots } from '@/features/home';
import MarketHighlightItem from '@/features/home/components/MarketHighlightItem';
import PortfolioItem from '@/features/home/components/PortfolioItem';
import { useMarketMostActives } from '@/features/home/hooks/useMarketMostActives';
import type {
  MostActiveItem,
  SymbolPriceData,
} from '@/features/home/types/market';
import { useMarketMovers, type MoverItem } from '@/features/market';
import CoinGridSkeleton from '@/features/market/components/CoinGridSkeleton';
import PopularListSkeleton from '@/features/market/components/PopularListSkeleton';
import { BorderRadius } from '@/theme/borderRadius';
import { Spacing } from '@/theme/spacing';

function CoinGrid({ data }: { data: CoinData[] }) {
  const { width } = useWindowDimensions();
  const numColumns = 3;
  const cardWidth =
    (width - Spacing.PADDING * 2 - Spacing.BASE * (numColumns - 1)) /
    numColumns;

  return (
    <FlatList
      data={data}
      numColumns={numColumns}
      scrollEnabled={false}
      keyExtractor={item => item.symbol}
      columnWrapperStyle={styles.columnWrapper}
      renderItem={({ item }) => (
        <Box width={cardWidth}>
          <CoinCard {...item} />
        </Box>
      )}
    />
  );
}

function CryptoList({
  data,
  variant = 'list',
  mostActives,
  prices,
  onPress,
}: {
  data?: CryptoData[];
  variant?: 'list' | 'popular';
  mostActives?: MostActiveItem[];
  prices?: Record<string, SymbolPriceData>;
  onPress?: (symbol: string) => void;
}) {
  const { width } = useWindowDimensions();
  const { colors } = useTheme();
  const numColumns = variant === 'popular' ? 2 : 1;
  const itemWidth =
    (width - Spacing.PADDING * 2 - Spacing.BASE * (numColumns - 1)) /
    numColumns;

  const containerProps =
    variant === 'list'
      ? {
          backgroundColor: colors.card,
          borderRadius: BorderRadius.XLARGE,
          overflow: 'hidden' as const,
          marginHorizontal: Spacing.PADDING,
          marginTop: Spacing.BASE,
        }
      : {};

  if (variant === 'popular') {
    return (
      <FlatList
        data={mostActives ?? []}
        numColumns={2}
        scrollEnabled={false}
        keyExtractor={item => item.symbol}
        contentContainerStyle={[
          styles.listContent,
          { paddingHorizontal: Spacing.PADDING },
        ]}
        columnWrapperStyle={styles.columnWrapper}
        renderItem={({ item }) => (
          <Box width={itemWidth}>
            <MarketHighlightItem
              data={item}
              priceData={prices?.[item.symbol]}
              onPress={onPress}
              fullWidth={true}
            />
          </Box>
        )}
      />
    );
  }

  return (
    <Box {...containerProps}>
      <FlatList
        key={variant}
        data={data ?? []}
        numColumns={numColumns}
        scrollEnabled={false}
        keyExtractor={item => item.symbol}
        contentContainerStyle={[styles.listContent]}
        renderItem={({ item }) => {
          if (variant === 'list') {
            return <PortfolioItem data={item} grouped={true} />;
          }
          return (
            <Box width={itemWidth}>
              <CryptoListItem {...item} variant="market" />
            </Box>
          );
        }}
      />
    </Box>
  );
}

type WinnersLosersTab = 'winners' | 'losers';
type MarketTab = 'popular' | 'etfs' | 'stocks';

const WINNERS_LOSERS_TABS = [
  {
    value: 'winners' as const,
    label: 'Trending up',
    icon: <AssetUpIcon size={16} color="#11332D" />,
  },
  {
    value: 'losers' as const,
    label: 'Trending down',
    icon: <AssetDownIcon size={16} color="#11332D" />,
  },
];

const MARKET_TABS = [
  { value: 'popular' as const, label: 'Popular' },
  { value: 'etfs' as const, label: 'ETFs' },
  { value: 'stocks' as const, label: 'Stocks' },
];

export default function InvestScreen() {
  const router = useRouter();
  const [winnersLosersTab, setWinnersLosersTab] =
    useState<WinnersLosersTab>('winners');
  const [marketTab, setMarketTab] = useState<MarketTab>('popular');

  const { data: moversData, isLoading: isMoversLoading } = useMarketMovers({
    marketType: 'crypto',
    top: 6,
  });

  const { data: mostActives, isLoading: isMostActivesLoading } = useMarketMostActives({
    by: 'trades',
    top: 10,
  });

  const symbols = useMemo(
    () => (mostActives ?? []).map(item => item.symbol),
    [mostActives]
  );
  const { prices } = usePriceSnapshots(symbols);

  const handlePress = (symbol: string) => {
    router.push(`/(protected)/markets/${symbol}`);
  };

  const mapMoverToCoinData = (mover: MoverItem): CoinData => ({
    symbol: mover.symbol,
    percentage: mover.percentChange,
    image: `https://via.placeholder.com/64?text=${mover.symbol}`,
  });

  const renderWinnersLosersContent = () => {
    if (isMoversLoading || !moversData) {
      return <CoinGridSkeleton />;
    }

    const data =
      winnersLosersTab === 'winners'
        ? moversData.gainers.map(mapMoverToCoinData)
        : moversData.losers.map(mapMoverToCoinData);

    return (
      <Box paddingX={Spacing.PADDING} paddingTop={Spacing.BASE}>
        <CoinGrid data={data} />
      </Box>
    );
  };

  const renderMarketContent = () => {
    if (marketTab === 'popular') {
      if (isMostActivesLoading || !mostActives) {
        return <PopularListSkeleton />;
      }

      return (
        <CryptoList
          variant="popular"
          mostActives={mostActives}
          prices={prices}
          onPress={handlePress}
        />
      );
    }

    const dataMap = {
      etfs: ETFS_DATA,
      stocks: STOCKS_DATA,
    };

    return <CryptoList data={dataMap[marketTab]} variant="list" />;
  };

  return (
    <ScreenContainer
      header={<Header />}
      scrollViewProps={{ showsVerticalScrollIndicator: false }}
    >
      <Box paddingTop={24} gap={Spacing.BASE}>
        <Box gap={Spacing.BASE}>
          <PillTabSelector
            selected={winnersLosersTab}
            onSelect={setWinnersLosersTab}
            tabs={WINNERS_LOSERS_TABS}
            widthMode="full"
            containerHeight={44}
          />
          {renderWinnersLosersContent()}
        </Box>
        <Box gap={Spacing.BASE}>
          <PillTabSelector
            selected={marketTab}
            onSelect={setMarketTab}
            tabs={MARKET_TABS}
            widthMode="full"
            containerHeight={44}
          />
          {renderMarketContent()}
        </Box>
      </Box>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  columnWrapper: {
    gap: Spacing.BASE,
    marginBottom: Spacing.BASE,
  },
  listContent: {
    paddingTop: Spacing.BASE,
    paddingBottom: Spacing.BASE,
  },
});
