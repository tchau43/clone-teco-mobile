import Image from '@d11/react-native-fast-image';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import Box from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';




type CoinCardProps = {
  symbol: string;
  percentage: number;
  image: string;
  onPress?: () => void;
};

const IMAGE_SIZE = 24;

const CoinCard: React.FC<CoinCardProps> = ({
  symbol,
  percentage,
  image,
  onPress,
}) => {
  const { colors } = useTheme();
  const isPositive = percentage >= 0;
  const formattedPercentage = `${isPositive ? '+' : ''}${percentage.toFixed(2)}%`;

  return (
    <Pressable onPress={onPress}>
      <Box
        backgroundColor={colors.card}
        rounded={BorderRadius.XLARGE}
        padding={Spacing.BASE}
        alignItems="center"
        justifyContent="center"
        gap={3}
      >
        <Box
          padding={8}
          rounded={BorderRadius.FULL}
          alignItems="center"
          justifyContent="center"
          backgroundColor={colors.backgroundIconCard}
        >
          <Image source={{ uri: image }} style={styles.image} />
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight="medium"
          color={colors.text}
        >
          {symbol}
        </Text>
        <Text
          fontSize={FontSize.EXTRA_SMALL}
          fontWeight="medium"
          color={isPositive ? colors.priceChangeUp : colors.priceChangeDown}
        >
          {formattedPercentage}
        </Text>
      </Box>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: BorderRadius.FULL,
  },
});

export default CoinCard;
