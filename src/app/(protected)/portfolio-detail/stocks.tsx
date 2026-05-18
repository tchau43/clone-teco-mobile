import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Timeframe } from '@/components/chart/TimeframeSelector';
import { WealthChart } from '@/components/chart/WealthChart';
import WealthValue from '@/components/chart/WealthChart/WealthValue';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import { DetailHeader } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import PortfolioVerticalList from '@/features/home/components/PortfolioVerticalList';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';




const TIMEFRAME_OPTIONS: Timeframe[] = ['1D', '1W', '1M', 'YTD', '1Y', 'ALL'];

export default function StocksDetailScreen() {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const router = useRouter();
  const params = useLocalSearchParams();
  const insets = useSafeAreaInsets();

  const assetType = (params.type as string) || 'stocks';
  const title =
    assetType === 'stocks' ? i18n._(msg`Stocks`) : i18n._(msg`ETFs`);

  const wealthValue = assetType === 'stocks' ? 250000.63 : 220000.0;
  const changeValue = assetType === 'stocks' ? 10000.63 : 9900.0;
  const changePercent = assetType === 'stocks' ? 4.05 : 4.5;

  const handleBackPress = () => {
    router.back();
  };

  const handleMarketPress = (marketId: string) => {
    router.navigate(`/(protected)/markets/${marketId}`);
  };

  const handleInvest = () => {};

  return (
    <Box flex={1}>
      <ScreenContainer
        withGradient
        header={<DetailHeader title={title} onBackPress={handleBackPress} />}
        floatingBottom={
          <Button
            text={i18n._(msg`Invest`)}
            variant="primary"
            onPress={handleInvest}
          />
        }
      >
        <Box px={20} mt={Spacing.MARGIN}>
          <WealthValue
            value={wealthValue}
            changeValue={changeValue}
            changePercent={changePercent}
            layout="vertical"
            valueFontSize={FontSize.TITLE_LARGE}
            changeFontSize={FontSize.MEDIUM}
          />
        </Box>

        <WealthChart timeframeOptions={TIMEFRAME_OPTIONS} />

        <PortfolioVerticalList
          title={i18n._(msg`YOUR ${title.toUpperCase()} PORTFOLIO`)}
          style={styles.portfolioContainer}
          showSeeAll={true}
          onItemPress={handleMarketPress}
        />
      </ScreenContainer>
    </Box>
  );
}

const styles = StyleSheet.create({
  portfolioContainer: {
    marginTop: Spacing.PADDING,
    paddingHorizontal: Spacing.PADDING,
  },
});
