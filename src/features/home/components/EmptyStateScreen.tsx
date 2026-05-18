import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React, { FC } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { Image, StyleSheet } from 'react-native';

import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

type EmptyStateScreenProps = {
  onInvestPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

const EmptyStateScreen: FC<EmptyStateScreenProps> = ({
  onInvestPress,
  style,
}) => {
  const { i18n } = useLingui();
  const { colors } = useTheme();

  return (
    <Box paddingX={Spacing.PADDING * 2} style={[styles.container, style]}>
      <Image
        source={require('@/assets/images/empty-home.png')}
        style={styles.illustration}
        resizeMode="contain"
      />

      <Text
        fontSize={FontSize.TITLE_LARGE}
        fontWeight="medium"
        align="center"
        color={colors.text}
      >
        {i18n._(msg`Nothing here yet.`)}
      </Text>

      <Text
        fontSize={FontSize.SMALL}
        fontWeight="normal"
        align="center"
        color={colors.textSecondary}
        style={styles.subtitle}
      >
        {i18n._(msg`THAT'S OKAY. EVERY PORTFOLIO STARTS SOMEWHERE.`)}
      </Text>

      <Button
        text={i18n._(msg`Let's start investing`)}
        onPress={onInvestPress}
        variant="primary"
        size="default"
        rounded={true}
        style={styles.ctaButton}
      />
    </Box>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  illustration: {
    width: 132,
    height: 120,
    marginBottom: Spacing.MARGIN,
    alignSelf: 'center',
  },
  subtitle: {
    marginTop: Spacing.BASE,
    marginBottom: Spacing.MARGIN * 2,
    paddingHorizontal: Spacing.PADDING,
  },
  ctaButton: {
    width: '85%',
    marginTop: Spacing.BASE,
    alignSelf: 'center',
  },
});

export default EmptyStateScreen;
