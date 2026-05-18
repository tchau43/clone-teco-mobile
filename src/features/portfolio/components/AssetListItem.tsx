import { useTheme } from '@react-navigation/native';
import React from 'react';

import ArrowDownIcon from '@/assets/icons/ArrowDownIcon';
import ArrowUpIcon from '@/assets/icons/ArrowUpIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

interface AssetListItemProps {
  name: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  color: string;
  showPercentage?: boolean;
  icon?: React.ReactNode;
  onPress?: () => void;
}

export const AssetListItem: React.FC<AssetListItemProps> = ({
  name,
  value,
  change,
  changeType = 'neutral',
  color,
  showPercentage = false,
  icon,
  onPress,
}) => {
  const { colors } = useTheme();

  const isPositive = changeType === 'positive';
  const colorText = isPositive ? colors.priceChangeUp : colors.priceChangeDown;

  return (
    <Box
      bgColor={colors.card}
      padding={Spacing.RADIUS}
      rounded={Spacing.PADDING}
      minHeight={105}
      onPress={onPress}
    >
      <Box flexDirection="row" alignItems="center" mb={Spacing.BASE}>
        <Box
          w={32}
          h={32}
          rounded={16}
          bgColor={color}
          alignItems="center"
          justifyContent="center"
          mr={8}
        >
          {icon}
        </Box>
        <Text
          color={colors.text}
          fontSize={FontSize.MEDIUM}
          fontWeight="medium"
        >
          {name}
        </Text>
      </Box>

      <Box>
        <Box mb={4}>
          <Text
            color={colors.text}
            fontSize={FontSize.LARGE}
            fontWeight="medium"
          >
            {value}
          </Text>
        </Box>

        {showPercentage && change && (
          <Box flexDirection="row" alignItems="center">
            {isPositive ? (
              <ArrowUpIcon width={14} height={14} color={colorText} />
            ) : (
              <ArrowDownIcon width={14} height={14} color={colorText} />
            )}
            <Box ml={4}>
              <Text
                color={colorText}
                fontSize={FontSize.BASE}
                fontWeight="normal"
              >
                {change}
              </Text>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default AssetListItem;
