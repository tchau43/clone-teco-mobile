import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';

import GlobeSimpleIcon from '@/assets/icons/GlobeSimpleIcon';
import type { Timeframe } from '@/components/chart/TimeframeSelector';
import { WealthChart } from '@/components/chart/WealthChart';
import WealthValue from '@/components/chart/WealthChart/WealthValue';
import FloatingActionButton from '@/components/common/FloatingActionButton';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import Header from '@/components/layout/Header/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import HomeScreenSkeleton from '@/features/home/components/HomeScreenSkeleton';
import MarketHighlightHorizontalList from '@/features/home/components/MarketHighlightHorizontalList';
import PortfolioVerticalList from '@/features/home/components/PortfolioVerticalList';
import ReferralCard from '@/features/home/components/ReferralCard';
import { useOnboardingStatus } from '@/features/kyc/hooks';
import { useKYCStore } from '@/features/kyc/store';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

const TIMEFRAME_OPTIONS: Timeframe[] = ['1D', '1W', '1M', 'YTD', '1Y', 'ALL'];

export default function HomeScreen() {
  const router = useRouter();

  const { isLoading } = useOnboardingStatus();
  const isOnboardingComplete = useKYCStore(state =>
    state.isOnboardingComplete()
  );

  const isPortfolioEmpty = false;

  const handleInvestPress = () => {
    router.push('/(protected)/(tabs)/invest');
  };

  const handleFabPress = () => {
    router.push('/(protected)/cash/payment-method');
  };

  return (
    <Box flex={1}>
      <ScreenContainer
        withGradient
        header={<Header />}
        scrollViewProps={{
          contentContainerStyle: { flexGrow: 1 },
        }}
        style={{ width: '100%', height: '100%' }}
      >
        {isLoading ? (
          <HomeScreenSkeleton />
        ) : (
          <RegularHomeContent />
        )}
      </ScreenContainer>

      <Box position="absolute" bottom={100} right={Spacing.BASE}>
        <FloatingActionButton
          width={56}
          height={48}
          icon={<GlobeSimpleIcon size={24} />}
          onPress={handleFabPress}
        />
      </Box>
    </Box>
  );
}

function RegularHomeContent() {
  const router = useRouter();
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const wealthValue = 1000000.43;
  const changeValue = 3.0;
  const changePercent = 0.74;

  const handleSeeAllPress = () => {
    router.push('/(protected)/markets/my-portfolio');
  };

  const handleMarketPress = (marketId: string) => {
    router.navigate(`/(protected)/markets/${marketId}`);
  };

  return (
    <Box>
      <Box px={20} mt={Spacing.MARGIN}>
        <Text
          fontFamily="HelveticaNeue"
          fontWeight="light"
          fontSize={FontSize.SMALL}
          color={colors.textSecondary}
        >
          {i18n._(msg`YOUR WEALTH JOURNEY`)}
        </Text>
        <WealthValue
          value={wealthValue}
          changeValue={changeValue}
          changePercent={changePercent}
        />
      </Box>

      <WealthChart timeframeOptions={TIMEFRAME_OPTIONS} />

      <ReferralCard style={styles.referralCard} />

      <PortfolioVerticalList
        style={styles.portfolioContainer}
        showSeeAll={true}
        onItemPress={handleMarketPress}
        onSeeAll={handleSeeAllPress}
      />

      <MarketHighlightHorizontalList />
    </Box>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
  },
  portfolioContainer: {
    marginTop: Spacing.PADDING,
    paddingHorizontal: Spacing.PADDING,
  },
  referralCard: {
    marginTop: Spacing.PADDING,
    marginHorizontal: Spacing.PADDING,
  },
});
