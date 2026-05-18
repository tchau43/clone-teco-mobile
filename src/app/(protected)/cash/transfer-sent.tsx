import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet } from 'react-native';

import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';


const IMAGE_SIZE = 230;

const TransferSentScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { i18n } = useLingui();

  const handleContinue = () => {
    router.replace('/(protected)/(tabs)');
  };

  return (
    <ScreenContainer
      withGradient
      scrollable={false}
      backgroundColor="transparent"
      floatingBottom={
        <Box mb={Spacing.BASE}>
          <Button text={i18n._(msg`Continue`)} onPress={handleContinue} />
        </Box>
      }
    >
      <Box
        flex={1}
        justifyContent="center"
        alignItems="center"
        gap={Spacing.MARGIN}
      >
        <Image
          source={require('@/assets/images/transfer-sent.png')}
          style={styles.image}
        />
        <Box alignItems="center" gap={Spacing.BASE}>
          <Text
            fontSize={FontSize.TITLE_LARGE}
            fontWeight="medium"
            color={colors.text}
          >
            <Trans>Transfer Sent!</Trans>
          </Text>
          <Text fontSize={FontSize.SMALL} color={colors.textTertiary}>
            <Trans>Your money is on its way.</Trans>
          </Text>
        </Box>
      </Box>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
  },
});

export default TransferSentScreen;
