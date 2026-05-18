import Image from '@d11/react-native-fast-image';
import { useTheme } from '@react-navigation/native';
import type { FC } from 'react';
import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native';

import ArrowDownIcon from '@/assets/icons/ArrowDownIcon';
import ArrowUpIcon from '@/assets/icons/ArrowUpIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import type { CryptoData } from '@/constants';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

type ProtfolioItemProps = {
  data?: CryptoData;
  style?: StyleProp<ViewStyle>;
  onPress?: (id: string) => void;
  grouped?: boolean;
};

const IMAGE_SIZE = 40;

const PortfolioItem: FC<ProtfolioItemProps> = React.memo(({ data, onPress, style, grouped = false }) => {
  const { colors } = useTheme();
  const isPositive = (data?.changePercent ?? 0) >= 0;
  const colorText = isPositive ? colors.priceChangeUp : colors.priceChangeDown;
  const handlePress = () => {
    if (!data) return;

    onPress?.(data.symbol);
  };

  return (
    <Box
      style={style}
      onPress={handlePress}
      flexDirection={'row'}
      alignItems={'center'}
      backgroundColor={grouped ? undefined : colors.card}
      gap={Spacing.BASE / 2}
      padding={grouped ? Spacing.RADIUS :Spacing.BASE}
      borderRadius={grouped ? 0 : Spacing.PADDING}
      borderBottomColor={grouped ? colors.border : undefined}
    >
      <Image source={{ uri: data?.image }} style={styles.image} />
      <Box
        ml={Spacing.BASE}
        flexDirection={'column'}
        justifyContent={'center'}
        gap={Spacing.BASE / 2}
        flex={1}
      >
        <Text fontSize={FontSize.MEDIUM} fontWeight={'medium'}>
          {data?.name}
        </Text>
        <Text fontSize={13} fontWeight={'medium'} color={colors.onSecondary}>
          ${data?.price}
        </Text>
      </Box>
      <Box
        flexDirection={'row'}
        alignItems={'center'}
        justifyContent={'center'}
        gap={Spacing.BASE / 2}
      >
        {isPositive ? (
          <ArrowUpIcon width={16} height={16} color={colorText} />
        ) : (
          <ArrowDownIcon width={16} height={16} color={colorText} />
        )}
        <Text color={colorText} fontSize={13} fontWeight={'medium'}>
          {isPositive ? '+' : '-'}{Math.abs(data?.changePercent ?? 0)}%
        </Text>
      </Box>
    </Box>
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.data?.symbol === nextProps.data?.symbol &&
    prevProps.data?.price === nextProps.data?.price &&
    prevProps.data?.changePercent === nextProps.data?.changePercent &&
    prevProps.grouped === nextProps.grouped
  );
});
PortfolioItem.displayName = 'PortfolioItem';

const styles = StyleSheet.create({
  image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: IMAGE_SIZE / 2, 
  },
});

export default PortfolioItem;
