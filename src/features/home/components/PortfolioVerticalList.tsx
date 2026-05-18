import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React, { useCallback, useMemo } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { FlatList, TouchableOpacity, StyleSheet } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import type { CryptoData } from '@/constants';
import { POPULAR_CRYPTO, STOCKS_DATA } from '@/constants';
import PortfolioItem from '@/features/home/components/PortfolioItem';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';



type PortfolioVerticalListProps = {
  onSeeAll?: () => void;
  onItemPress?: (id: string) => void;
  style?: StyleProp<ViewStyle>;
  data?: CryptoData[];
  showSeeAll?: boolean;
  title?: string;
};

const PortfolioVerticalList: React.FC<PortfolioVerticalListProps> = React.memo(
  ({ onSeeAll, onItemPress, style, data, showSeeAll, title }) => {
    const { colors } = useTheme();
    const { i18n } = useLingui();
    const finalTitle = title || i18n._(msg`YOUR GROWING PORTFOLIO`);
    const portfolioItems = useMemo(() => {
      const checkedCrypto = POPULAR_CRYPTO;
      const checkedStocks = STOCKS_DATA.filter(item => item.isChecked);
      return [...checkedCrypto, ...checkedStocks];
    }, []);

    const keyExtractor = useCallback(
      (item: CryptoData) => `${item.symbol}-${item.name}`,
      []
    );

    const renderItem = useCallback(
      ({ item }: { item: CryptoData }) => (
        <PortfolioItem data={item} onPress={onItemPress} />
      ),
      [onItemPress]
    );

    const ItemSeparatorComponent = useCallback(
      () => <Box h={Spacing.PADDING} />,
      []
    );

    return (
      <Box style={style}>
        <Box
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
            {finalTitle}
          </Text>
          {showSeeAll && (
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
          )}
        </Box>
        <Box style={[styles.listItem, { backgroundColor: colors.card }]}>
          <FlatList
            data={portfolioItems}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            ItemSeparatorComponent={ItemSeparatorComponent}
            removeClippedSubviews={true}
            maxToRenderPerBatch={10}
            windowSize={10}
            initialNumToRender={5}
            scrollEnabled={false}
          />
        </Box>
      </Box>
    );
  }
);

PortfolioVerticalList.displayName = 'PortfolioVerticalList';

const styles = StyleSheet.create({
  listItem: {
    padding: Spacing.PADDING,
    borderRadius: BorderRadius.XLARGE,
    overflow: 'hidden',
  },
});

export default PortfolioVerticalList;
