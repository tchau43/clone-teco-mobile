import { useTheme } from '@react-navigation/native';
import React, { FC } from 'react';
import { Image, useWindowDimensions } from 'react-native';

import ArrowDownIcon from '@/assets/icons/ArrowDownIcon';
import ArrowUpIcon from '@/assets/icons/ArrowUpIcon';
import MarketHigh from '@/assets/icons/MarketHigh';
import MarketStatusLow from '@/assets/icons/MarketLow';
import MarketStatusMedium from '@/assets/icons/MarketMedium';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { useAssetProfile } from '@/features/market/hooks/useAssetProfile';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

import type { MostActiveItem, SymbolPriceData } from '../types/market';
type MarketHighlightItemProps = {
  data: MostActiveItem;
  priceData?: SymbolPriceData;
  onPress?: (symbol: string) => void;
  fullWidth?: boolean;
};

const MarketHighlightItem: FC<MarketHighlightItemProps> = React.memo(({
  data,
  priceData,
  onPress,
  fullWidth = false,
}) => {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const { data: profile } = useAssetProfile(data.symbol);

  const changePercent = priceData?.changePercent ?? 0;
  const price = priceData?.price ?? 0;

  const getMarketStatus = () => {
    const absChangePercent = Math.abs(changePercent);
    if (absChangePercent >= 5) return 'high';
    if (absChangePercent >= 2) return 'medium';
    return 'low';
  };

  const isPositive = changePercent >= 0;
  const marketStatus = getMarketStatus();
  const colorText = isPositive ? colors.priceChangeUp : colors.priceChangeDown;

  const renderTopRightIcon = () => {
    const iconSize = 24;
    const iconColor = isPositive ? '#00C37D' : '#FB4E4C';

    switch (marketStatus) {
      case 'high':
        return <MarketHigh size={iconSize} color={iconColor} />;
      case 'medium':
        return <MarketStatusMedium size={iconSize} color={iconColor} />;
      default:
        return <MarketStatusLow size={iconSize} color={iconColor} />;
    }
  };

  const handlePress = () => {
    onPress?.(data.symbol);
  };

  return (
    <Box
      backgroundColor={colors.card}
      rounded={BorderRadius.XLARGE}
      padding={Spacing.RADIUS}
      width={fullWidth ? '100%' : width / 2.5}
      marginRight={fullWidth ? 0 : Spacing.BASE}
      gap={Spacing.GAP}
      onPress={handlePress}
    >
      <Box
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
      >
        <Box
          flexDirection="row"
          alignItems="center"
          gap={Spacing.BASE}
          flex={1}
          flexShrink={1}
        >
          <Box
            width={IMAGE_SIZE}
            height={IMAGE_SIZE}
            rounded={IMAGE_SIZE / 2}
            backgroundColor={colors.border}
            alignItems="center"
            justifyContent="center"
            overflow="hidden"
          >
            {profile?.logo ? (
              <Image
                source={{ uri: profile.logo }}
                style={{ width: IMAGE_SIZE, height: IMAGE_SIZE }}
                resizeMode="cover"
              />
            ) : (
              <Text fontSize={FontSize.SMALL} fontWeight="bold" color={colors.text}>
                {data.symbol.slice(0, 2)}
              </Text>
            )}
          </Box>
          <Box flexShrink={1}>
            <Text
              fontSize={FontSize.MEDIUM}
              fontWeight="semibold"
              color={colors.text}
              numberOfLines={1}
            >
              {data.symbol}
            </Text>
          </Box>
        </Box>
        <Box marginLeft={Spacing.MARGIN} flexShrink={0}>
          {renderTopRightIcon()}
        </Box>
      </Box>
      <Box mt={Spacing.PADDING} gap={Spacing.BASE / 2}>
        <Text fontSize={FontSize.EXTRA_LARGE} fontWeight={'medium'}>
          ${price.toFixed(2)}
        </Text>
        <Box flexDirection={'row'} alignItems={'center'} gap={Spacing.BASE / 2}>
          {isPositive ? (
            <ArrowUpIcon width={16} height={16} color={colorText} />
          ) : (
            <ArrowDownIcon width={16} height={16} color={colorText} />
          )}
          <Text color={colorText} fontSize={13} fontWeight={'medium'}>
            {isPositive ? '+' : '-'}
            {Math.abs(changePercent)}%
          </Text>
        </Box>
      </Box>
    </Box>
  );
});
MarketHighlightItem.displayName = 'MarketHighlightItem';

const IMAGE_SIZE = 28;

export default MarketHighlightItem;
