import Image from '@d11/react-native-fast-image';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import React, { FC } from 'react';
import {
  FlatList,
  StyleProp,
  StyleSheet,
  useWindowDimensions,
  ViewStyle,
} from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import {
  RELATED_ASSETS_DATA,
  type RelatedAsset,
} from '@/constants/related-assets';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

type SocialProofItemProps = {
  data?: RelatedAsset;
  style?: StyleProp<ViewStyle>;
};

const IMAGE_SIZE = 18;

const RelatedAssets: FC<SocialProofItemProps> = React.memo(({ style }) => {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const itemWidth = (width - Spacing.BASE) / 2.5;
  const renderItem = React.useCallback(
    ({ item }: { item: RelatedAsset }) => {
      const isPositive = item.percentage >= 0;
      const color = isPositive ? colors.priceChangeUp : colors.priceChangeDown;
      return (
        <Box
          backgroundColor={colors.card}
          paddingY={8}
          paddingX={12}
          gap={Spacing.BASE / 2}
          rounded={BorderRadius.FULL}
          width={itemWidth}
          flexDirection={'row'}
          alignItems={'center'}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
          <Box flex={1} justifyContent={'center'}>
            <Text
              fontSize={FontSize.MEDIUM}
              fontWeight={'medium'}
              numberOfLines={1}
            >
              {item.name}
            </Text>
          </Box>

          <Text fontSize={FontSize.BASE} fontWeight={'medium'} color={color}>
            {`${isPositive ? '+' : ''}${item.percentage}%`}
          </Text>
        </Box>
      );
    },
    [colors, itemWidth]
  );

  return (
    <Box gap={Spacing.GAP} style={[style, { marginHorizontal: 0 }]}>
      <Text
        fontSize={FontSize.SMALL}
        color={colors.textSecondary}
        style={styles.title}
      >
        <Trans>HOLDERS OF SOL ALSO OWN</Trans>
      </Text>
      <FlatList
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        data={RELATED_ASSETS_DATA}
        renderItem={renderItem}
        style={styles.list}
        ItemSeparatorComponent={() => <Box width={Spacing.BASE} />}
      />
    </Box>
  );
});
RelatedAssets.displayName = 'RelatedAssets';

const styles = StyleSheet.create({
  title: {
    paddingHorizontal: Spacing.PADDING,
  },
  list: {
    paddingHorizontal: Spacing.PADDING,
  },
  image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: IMAGE_SIZE / 2,
  },
});

export default RelatedAssets;
