import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import LogoIcon from '@/assets/icons/LogoIcon';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';



import SplashBackground from './SplashBackground';


interface AnimatedSplashScreenProps {
  onAnimationComplete?: () => void;
  duration?: number;
  showAuthOptions?: boolean;
  isLoading?: boolean;
}

const AnimatedSplashScreen: React.FC<AnimatedSplashScreenProps> = ({
  onAnimationComplete,
  duration = 10000,
  showAuthOptions = false,
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const welcomeOpacity = useSharedValue(0);
  const buttonsOpacity = useSharedValue(0);

  const handleAnimationComplete = useCallback(async () => {
    try {
      await SplashScreen.hideAsync();

      if (!showAuthOptions) {
        onAnimationComplete?.();
      }
    } catch (error) {
      console.error('Error hiding splash screen:', error);
      onAnimationComplete?.();
    }
  }, [onAnimationComplete, showAuthOptions]);

  const handleLogin = () => {
    router.replace('/(auth)/sign-in');
  };

  const handleSignUp = () => {
    router.replace('/choose-language');
  };

  useEffect(() => {
    SplashScreen.preventAutoHideAsync();

    const timer = setTimeout(() => {
      setIsAnimating(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const welcomeAnimatedStyle = useAnimatedStyle(() => ({
    opacity: welcomeOpacity.value,
    transform: [
      {
        translateY: welcomeOpacity.value === 0 ? 20 : 0,
      },
    ],
  }));

  const buttonsAnimatedStyle = useAnimatedStyle(() => ({
    opacity: buttonsOpacity.value,
    transform: [
      {
        translateY: buttonsOpacity.value === 0 ? 30 : 0,
      },
    ],
  }));

  useEffect(() => {
    if (isAnimating) {
      opacity.value = withTiming(1, {
        duration: 1500,
        easing: Easing.out(Easing.quad),
      });

      scale.value = withTiming(1, {
        duration: 1500,
        easing: Easing.out(Easing.quad),
      });

      if (showAuthOptions) {
        setTimeout(() => {
          welcomeOpacity.value = withTiming(1, {
            duration: 1200,
            easing: Easing.out(Easing.quad),
          });
        }, 2300);

        setTimeout(() => {
          buttonsOpacity.value = withTiming(1, {
            duration: 1200,
            easing: Easing.out(Easing.quad),
          });
        }, 2900);
      }

      const completionTimer = setTimeout(() => {
        if (!showAuthOptions) {
          runOnJS(handleAnimationComplete)();
        }
      }, duration);

      return () => clearTimeout(completionTimer);
    }
  }, [
    isAnimating,
    duration,
    handleAnimationComplete,
    opacity,
    scale,
    welcomeOpacity,
    buttonsOpacity,
    showAuthOptions,
  ]);

  return (
    <View style={styles.container}>
      <SplashBackground />

      <View style={[styles.content, { paddingTop: insets.top }]}>
        <View
          style={[
            styles.logoContainer,
            showAuthOptions && styles.logoContainerWithAuth,
          ]}
        >
          {showAuthOptions && (
            <Animated.View
              style={[styles.welcomeContainer, welcomeAnimatedStyle]}
            >
              <Text
                fontSize={FontSize.TITLE_LARGE * 2}
                fontWeight="bold"
                color={colors.textInverse}
                align="center"
              >
                <Trans>WELCOME TO THE</Trans>
              </Text>
            </Animated.View>
          )}
          <Animated.View style={[styles.logoWrapper, logoAnimatedStyle]}>
            <LogoIcon size={showAuthOptions ? 88 : 64} color="#EDFF80" />
            <Text
              fontSize={64}
              fontWeight="bold"
              align="center"
              color="#EDFF80"
            >
              teko
            </Text>
          </Animated.View>
        </View>

        {showAuthOptions && (
          <Animated.View
            style={[
              styles.buttonsContainer,
              { marginBottom: insets.bottom + Spacing.BASE },
              buttonsAnimatedStyle,
            ]}
          >
            <Box marginBottom={Spacing.BASE}>
              <Button
                text={i18n._(msg`Log in`)}
                variant="secondary"
                onPress={handleLogin}
                size="default"
              />
            </Box>
            <Button
              text={i18n._(msg`Sign Up`)}
              variant="primary"
              onPress={handleSignUp}
              size="default"
            />
          </Animated.View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  content: {
    flex: 1,
  },
  welcomeContainer: {
    alignItems: 'center',
  },
  logoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.MARGIN,
  },
  logoContainerWithAuth: {
    paddingBottom: Spacing.MARGIN,
  },
  logoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonsContainer: {
    marginTop: 'auto',
    paddingHorizontal: Spacing.PADDING,
    gap: Spacing.BASE,
  },
});

export default AnimatedSplashScreen;
