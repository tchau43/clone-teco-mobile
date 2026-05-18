import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { FlatList, TouchableOpacity } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import MarketHighlightHorizontalSkeleton from '@/features/home/components/MarketHighlightHorizontalSkeleton';
import MarketHighlightItem from '@/features/home/components/MarketHighlightItem';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';


import { useMarketMostActives } from '../hooks/useMarketMostActives';
import { usePriceSnapshots } from '../hooks/usePriceSnapshots';
import type { MostActiveItem } from '../types/market';


type MarketHighlightSectionProps = {
  onSeeAll?: () => void;
};

const MarketHighlightHorizontalList: React.FC<MarketHighlightSectionProps> = ({
  onSeeAll,
}) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const router = useRouter();
  const { data: mostActives, isLoading } = useMarketMostActives({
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

  const renderItem = ({ item }: { item: MostActiveItem }) => {
    return (
      <MarketHighlightItem
        data={item}
        priceData={prices[item.symbol]}
        onPress={handlePress}
      />
    );
  };

  return (
    <Box mt={Spacing.PADDING}>
      <Box
        px={20}
        flexDirection="row"
        justifyContent="space-between"
        alignItems="center"
        mb={16}
      >
        <Text
          fontFamily="HelveticaNeue"
          fontWeight="light"
          fontSize={FontSize.SMALL}
          color={colors.textSecondary}
        >
          {i18n._(msg`MARKET HIGHLIGHTS`)}
        </Text>
        <TouchableOpacity onPress={onSeeAll}>
          <Box flexDirection="row" alignItems="center">
            <Box mr={4}>
              <Text
                fontFamily="HelveticaNeue"
                fontWeight="medium"
                fontSize={FontSize.SMALL}
                color={colors.seeAll}
              >
                {i18n._(msg`SEE ALL`)}
              </Text>
            </Box>
          </Box>
        </TouchableOpacity>
      </Box>
      {isLoading ? (
        <MarketHighlightHorizontalSkeleton />
      ) : (
        <FlatList
          data={mostActives ?? []}
          showsHorizontalScrollIndicator={false}
          horizontal
          keyExtractor={item => item.symbol}
          contentContainerStyle={{
            paddingHorizontal: Spacing.PADDING,
          }}
          renderItem={renderItem}
        />
      )}
    </Box>
  );
};

export default MarketHighlightHorizontalList;
