import { useTheme } from '@react-navigation/native';
import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import Box from '@/components/common/Layout';
import Text from '@/components/common/Text';

interface WealthValueProps {
  value: number;
  changeValue?: number;
  changePercent?: number;
  showChange?: boolean;
  showOnlyPercent?: boolean;
  layout?: 'horizontal' | 'vertical';
  valueFontSize?: number;
  changeFontSize?: number;
  style?: StyleProp<ViewStyle>;
}

const WealthValue: React.FC<WealthValueProps> = ({
  value,
  changeValue,
  changePercent,
  showChange = true,
  showOnlyPercent = false,
  layout = 'horizontal',
  valueFontSize = 28,
  changeFontSize = 14,
  style,
}) => {
  const { colors } = useTheme();
  const isPositive = (changeValue ?? 0) >= 0;
  const hasChange = changeValue !== undefined && changePercent !== undefined;

  return (
    <Box
      style={style}
      flexDirection={layout === 'horizontal' ? 'row' : 'column'}
      alignItems={layout === 'horizontal' ? 'baseline' : 'flex-start'}
      gap={layout === 'horizontal' ? 8 : 4}
    >
      <Text
        fontFamily="HelveticaNeue"
        fontWeight="medium"
        fontSize={valueFontSize}
      >
        $
        {value.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </Text>
      {showChange && hasChange && !showOnlyPercent && (
        <Text
          fontFamily="HelveticaNeue"
          fontWeight="normal"
          fontSize={changeFontSize}
          color={isPositive ? colors.priceChangeUp : colors.priceChangeDown}
        >
          {isPositive ? '+' : ''}${Math.abs(changeValue).toFixed(2)} (
          {isPositive ? '+' : ''}
          {changePercent.toFixed(2)}%)
        </Text>
      )}
      {showChange && hasChange && showOnlyPercent && (
        <Text
          fontFamily="HelveticaNeue"
          fontWeight="normal"
          fontSize={changeFontSize}
          color={isPositive ? colors.priceChangeUp : colors.priceChangeDown}
        >
          {isPositive ? '+' : ''}
          {changePercent.toFixed(2)}%
        </Text>
      )}
    </Box>
  );
};

export default WealthValue;
