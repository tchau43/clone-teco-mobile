import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { LinearGradient } from 'expo-linear-gradient';
import React, { FC } from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';

import CloseIcon from '@/assets/icons/CloseIcon';
import LightningIcon from '@/assets/icons/LightningIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

type ReferralCardProps = {
  onPress?: () => void;
  onClose?: () => void;
  style?: StyleProp<ViewStyle>;
};

const ReferralCard: FC<ReferralCardProps> = ({ onPress, onClose, style }) => {
  const { i18n } = useLingui();

  const handleClose = () => {
    onClose?.();
  };

  const handlePress = () => {
    onPress?.();
  };

  return (
    <Box onPress={handlePress}>
      <LinearGradient
        colors={['#EDFF80', '#36D86C']}
        start={{ x: 0.35, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={[styles.container, style]}
      >
        <Box w={'70%'} gap={Spacing.BASE}>
          <Text fontSize={FontSize.LARGE} fontWeight="medium">
            {i18n._(msg`Investing is better together.`)}
          </Text>
          <Text fontSize={FontSize.MEDIUM} fontWeight="normal">
            {i18n._(
              msg`Invite friends & get $10 for each successful referral.`
            )}
          </Text>
        </Box>

        <Box flexDirection="row" gap={Spacing.BASE}>
          <LightningIcon />
          <Box>
            <CloseIcon size={20} onPress={handleClose} />
          </Box>
        </Box>
      </LinearGradient>
    </Box>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: Spacing.RADIUS * 2,
    paddingHorizontal: Spacing.PADDING,
    paddingTop: Spacing.PADDING,
    paddingBottom: Spacing.BASE,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
});

export default ReferralCard;
