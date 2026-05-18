import { useTheme } from '@react-navigation/native';
import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import SplashBackground from '@/components/splash/SplashBackground';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

type IntroScreenProps = {
  imageSource: any;
  title: string;
  description: string;
  stepIndicator?: React.ReactNode;
  primaryButtonText: string;
  secondaryButtonText?: string;
  onPrimaryPress: () => void;
  onSecondaryPress?: () => void;
};

export const IntroScreen: React.FC<IntroScreenProps> = ({
  imageSource,
  title,
  description,
  stepIndicator,
  primaryButtonText,
  secondaryButtonText,
  onPrimaryPress,
  onSecondaryPress,
}) => {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <Box style={styles.container}>
      <SplashBackground />

      <Box flex={1} justifyContent="space-between">
        <Box alignItems="center" mt={48} pt={32}>
          <Image
            source={imageSource}
            style={styles.image}
            resizeMode="contain"
            width={250}
            height={250}
          />
        </Box>

        <Box
          style={styles.bottomSheet}
          pb={insets.bottom}
          px={Spacing.PADDING}
          pt={32}
          backgroundColor={colors.card}
        >
          <Box>
            {stepIndicator && <Box mb={20}>{stepIndicator}</Box>}

            <Text
              fontSize={FontSize.TITLE_LARGE}
              fontWeight="medium"
              color={colors.text}
              style={{ marginBottom: 16, width: '70%' }}
            >
              {title}
            </Text>

            <Text fontSize={16} color={colors.textSecondary}>
              {description}
            </Text>
          </Box>
          <Box flexDirection="row" gap={16} mt={'auto'}>
            {secondaryButtonText && (
              <Button
                text={secondaryButtonText}
                variant="tertiary"
                onPress={onSecondaryPress || (() => {})}
                style={{ flex: 1 }}
              />
            )}
            <Button
              text={primaryButtonText}
              variant="primary"
              onPress={onPrimaryPress}
              style={{ flex: secondaryButtonText ? 1 : undefined }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: 180,
    height: 140,
    marginTop: 80,
  },
  bottomSheet: {
    borderTopLeftRadius: BorderRadius.LARGE,
    borderTopRightRadius: BorderRadius.LARGE,
    minHeight: 400,
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 5,
  },
});

