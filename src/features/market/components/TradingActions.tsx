import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native';

import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import { Spacing } from '@/theme/spacing';

interface TradingActionsProps {
  onSellPress?: () => void;
  onBuyPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

const TradingActions: React.FC<TradingActionsProps> = ({
  onSellPress,
  onBuyPress,
  style,
}) => {
  const { i18n } = useLingui();
  return (
    <Box
      flexDirection="row"
      gap={Spacing.BASE}
      style={[styles.container, style]}
    >
      <Box flex={1}>
        <Button
          text={i18n._(msg`Sell`)}
          variant="secondary"
          rounded
          onPress={onSellPress}
          size="default"
        />
      </Box>
      <Box flex={1}>
        <Button
          text={i18n._(msg`Buy`)}
          variant="primary"
          rounded
          onPress={onBuyPress}
          size="default"
        />
      </Box>
    </Box>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.PADDING,
    paddingVertical: Spacing.BASE,
  },
});

export default TradingActions;
