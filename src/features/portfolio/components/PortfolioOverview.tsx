import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import PortfolioDonutChart from '@/components/chart/PortfolioDonutChart';
import WealthValue from '@/components/chart/WealthChart/WealthValue';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { AssetListItem } from '@/features/portfolio/components/AssetListItem';
import { AssetType } from '@/features/portfolio/types/asset';
import type { Asset } from '@/features/portfolio/types/asset';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';



type PortfolioAsset = Asset & {
  color: string;
  icon?: React.ReactNode;
};

interface PortfolioOverviewProps {
  assets: PortfolioAsset[];
}

export const PortfolioOverview: React.FC<PortfolioOverviewProps> = ({
  assets,
}) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const router = useRouter();

  const chartData = useMemo(
    () =>
      assets.map(asset => ({
        name: asset.name,
        value: asset.value,
        color: asset.color,
        icon: asset.icon,
      })),
    [assets]
  );

  const handleAssetPress = (assetType: AssetType) => {
    switch (assetType) {
      case AssetType.CASH:
        router.push('/(protected)/portfolio-detail/cash');
        break;
      case AssetType.STOCKS:
        router.push({
          pathname: '/(protected)/portfolio-detail/stocks',
          params: { type: 'stocks' },
        });
        break;
      case AssetType.ETFS:
        router.push({
          pathname: '/(protected)/portfolio-detail/stocks',
          params: { type: 'etfs' },
        });
        break;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Box px={20} mt={Spacing.MARGIN}>
        <Text
          fontFamily="HelveticaNeue"
          fontWeight="light"
          fontSize={FontSize.SMALL}
          color={colors.textSecondary}
        >
          {i18n._(msg`YOUR PORTFOLIO`)}
        </Text>
        <WealthValue
          value={1000000}
          changeValue={20}
          changePercent={2.3}
          layout="vertical"
        />
      </Box>
      <Box alignItems="center" mt={24} mb={32}>
        <PortfolioDonutChart data={chartData} size={280} />
      </Box>

      <Box px={20} mb={32}>
        <Box mb={Spacing.MARGIN}>
          <Text
            fontFamily="HelveticaNeue"
            fontWeight="light"
            fontSize={FontSize.SMALL}
            color={colors.textSecondary}
          >
            {i18n._(msg`YOUR WALLET`)}
          </Text>
        </Box>
        <Box flexDirection="row" flexWrap="wrap" style={{ gap: 12 }}>
          {assets.map((asset, index) => (
            <Box key={`${asset.name}-${index}`} style={{ width: '48%' }}>
              <AssetListItem
                name={asset.name}
                value={asset.formattedValue}
                change={asset.change}
                changeType={asset.changeType}
                color={asset.color}
                showPercentage={!!asset.change}
                icon={asset.icon}
                onPress={() => handleAssetPress(asset.type)}
              />
            </Box>
          ))}
        </Box>
      </Box>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default PortfolioOverview;
