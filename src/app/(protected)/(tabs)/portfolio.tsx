import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React, { useMemo } from 'react';

import ChartLineUpIcon from '@/assets/icons/ChartLineUpIcon';
import MoneyIcon from '@/assets/icons/MoneyIcon';
import PortfolioFilledIcon from '@/assets/icons/tabs/PortfolioFilledIcon';
import { Box } from '@/components/common/Layout';
import { Header } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { PortfolioOverview } from '@/features/portfolio';
import { AssetType } from '@/features/portfolio/types/asset';

export default function PortfolioScreen() {
  const { colors } = useTheme();
  const { i18n } = useLingui();

  const portfolioAssets = useMemo(
    () => [
      {
        type: AssetType.STOCKS,
        name: i18n._(msg`Stocks`),
        value: 240000,
        formattedValue: '$240,000.60',
        change: '+4.03%',
        changeType: 'positive' as const,
        color: colors.primary,
        icon: <ChartLineUpIcon size={14} color={colors.palette.white} />,
      },
      {
        type: AssetType.ETFS,
        name: i18n._(msg`ETFs`),
        value: 220000,
        formattedValue: '$220,000.00',
        change: '+4.50%',
        changeType: 'positive' as const,
        color: colors.accent,
        icon: <PortfolioFilledIcon size={14} color={colors.primaryDark} />,
      },
      {
        type: AssetType.CASH,
        name: i18n._(msg`Cash`),
        value: 40000,
        formattedValue: '$40,000.60',
        color: colors.primaryDark,
        icon: <MoneyIcon size={14} color={colors.palette.white} />,
      },
    ],
    [colors, i18n]
  );

  return (
    <ScreenContainer withGradient header={<Header />}>
      <Box flex={1}>
        <PortfolioOverview assets={portfolioAssets} />
      </Box>
    </ScreenContainer>
  );
}
