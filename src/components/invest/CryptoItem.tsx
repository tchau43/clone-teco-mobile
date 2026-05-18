import Image from '@d11/react-native-fast-image';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { Pressable, StyleSheet, TouchableOpacity } from 'react-native';

import Divide from '@/assets/icons/Divide';
import MarketHigh from '@/assets/icons/MarketHigh';
import MarketStatusLow from '@/assets/icons/MarketLow';
import MarketStatusMedium from '@/assets/icons/MarketMedium';
import Plus from '@/assets/icons/Plus';
import WealthValue from '@/components/chart/WealthChart/WealthValue';
import Box from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';


const IMAGE_SIZE = 32;

export type CryptoListItemVariant = 'portfolio' | 'market';

interface CryptoListItemProps {
  name: string;
  symbol: string;
  price: number;
  changeValue?: number;
  changePercent?: number;
  image: string;
  chartType: 'up' | 'down';
  isChecked: boolean;
  variant?: CryptoListItemVariant;
  showPlusAlways?: boolean;
  onPress?: () => void;
  onAddPress?: () => void;
  onRemovePress?: () => void;
}

const CryptoListItem: React.FC<CryptoListItemProps> = ({
  name,
  price,
  changeValue,
  changePercent,
  image,
  isChecked,
  variant = 'markets',
  showPlusAlways = false,
  onPress,
  onAddPress,
  onRemovePress,
}) => {
  const { colors } = useTheme();
  const isPortfolio = variant === 'portfolio';
  const isPositive = (changePercent ?? 0) >= 0;

  const getMarketStatus = () => {
    const absChangePercent = Math.abs(changePercent ?? 0);
    if (absChangePercent >= 5) {
      return 'high';
    } else if (absChangePercent >= 2) {
      return 'medium';
    } else {
      return 'low';
    }
  };

  const marketStatus = getMarketStatus();

  const renderTopRightIcon = () => {
    if (isPortfolio) {
      return (
        <Ionicons name="checkmark" size={20} color={colors.priceChangeUp} />
      );
    }

    const iconSize = 24;
    const iconColor = isPositive
      ? colors.priceChangeUp
      : colors.priceChangeDown;

    switch (marketStatus) {
      case 'high':
        return <MarketHigh size={iconSize} color={iconColor} />;
      case 'medium':
        return <MarketStatusMedium size={iconSize} color={iconColor} />;
      case 'low':
        return <MarketStatusLow size={iconSize} color={iconColor} />;
      default:
        return <MarketStatusLow size={iconSize} color={iconColor} />;
    }
  };

  if (isPortfolio) {
    return (
      <Pressable
        onPress={onPress}
        style={[styles.portfolioContainer, { backgroundColor: colors.surface }]}
      >
        <Box
          flexDirection="row"
          alignItems="center"
          justifyContent="space-between"
          mb={Spacing.MARGIN}
        >
          <Box flexDirection="row" alignItems="center" flex={1}>
            <Image source={{ uri: image }} style={styles.image} />
            <Box ml={12}>
              <Text
                fontFamily="HelveticaNeue"
                fontWeight="medium"
                fontSize={14}
                color={colors.text}
              >
                {name}
              </Text>
            </Box>
          </Box>
          <Box w={24} h={24} alignItems="center" justifyContent="center">
            {renderTopRightIcon()}
          </Box>
        </Box>

        <Box
          flexDirection="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <WealthValue
            value={price}
            changeValue={changeValue}
            changePercent={changePercent}
            showChange={true}
            showOnlyPercent={false}
            layout="vertical"
            valueFontSize={FontSize.EXTRA_LARGE}
            changeFontSize={FontSize.MEDIUM}
          />

          <Box flexDirection="row" alignItems="center" gap={Spacing.GAP}>
            <TouchableOpacity
              onPress={e => {
                e.stopPropagation();
                onRemovePress?.();
              }}
              style={[
                styles.actionButton,
                { backgroundColor: colors.background },
              ]}
            >
              <Divide size={20} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={e => {
                e.stopPropagation();
                onAddPress?.();
              }}
              style={[
                styles.actionButton,
                { backgroundColor: colors.background },
              ]}
            >
              <Plus size={20} color={colors.text} />
            </TouchableOpacity>
          </Box>
        </Box>
      </Pressable>
    );
  }

  // variant='market' - Default card layout
  return (
    <Pressable onPress={onPress}>
      <Box
        backgroundColor={colors.card}
        rounded={BorderRadius.XLARGE}
        padding={Spacing.RADIUS}
        gap={Spacing.GAP}
      >
        <Box
          flexDirection="row"
          alignItems="center"
          justifyContent="space-between"
          marginBottom={Spacing.MARGIN}
        >
          <Box
            flexDirection="row"
            alignItems="center"
            gap={Spacing.BASE}
            flex={1}
            flexShrink={1}
          >
            <Image source={{ uri: image }} style={styles.image} />
            <Box flex={1} flexShrink={1}>
              <Text
                fontSize={FontSize.MEDIUM}
                fontWeight="semibold"
                color={colors.text}
                numberOfLines={2}
              >
                {name}
              </Text>
            </Box>
          </Box>
          <Box marginLeft={Spacing.BASE} flexShrink={0}>
            {renderTopRightIcon()}
          </Box>
        </Box>
        <Box
          flexDirection="row"
          alignItems="center"
          justifyContent="space-between"
        >
          {showPlusAlways ? (
            <>
              <WealthValue
                value={price}
                changeValue={changeValue}
                changePercent={changePercent}
                showChange={true}
                showOnlyPercent={false}
                layout="vertical"
                valueFontSize={FontSize.EXTRA_LARGE}
                changeFontSize={FontSize.MEDIUM}
              />
              <TouchableOpacity
                onPress={e => {
                  e.stopPropagation();
                  onAddPress?.();
                }}
                style={[
                  styles.marketAddButton,
                  { backgroundColor: colors.background },
                ]}
              >
                <Plus size={20} color={colors.text} />
              </TouchableOpacity>
            </>
          ) : (
            <>
              <WealthValue
                value={price}
                changeValue={changeValue}
                changePercent={changePercent}
                showOnlyPercent={true}
                layout="vertical"
                valueFontSize={FontSize.EXTRA_LARGE}
                changeFontSize={FontSize.MEDIUM}
              />
            </>
          )}
        </Box>
      </Box>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  portfolioContainer: {
    borderRadius: 24,
    padding: 16,
  },
  image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: BorderRadius.FULL,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  marketAddButton: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CryptoListItem;
