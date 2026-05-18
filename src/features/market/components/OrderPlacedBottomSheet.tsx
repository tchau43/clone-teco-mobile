import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, {
  useCallback,
  useRef,
  forwardRef,
  useImperativeHandle,
  useState,
} from 'react';
import { StyleSheet, Image } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';


export type OrderPlacedBottomSheetRef = {
  present: (params: {
    assetName: string;
    amount: string;
    action: 'buy' | 'sell';
  }) => void;
  dismiss: () => void;
};

const PROGRESS_BAR_DURATION = 3000;

export const OrderPlacedBottomSheet = forwardRef<OrderPlacedBottomSheetRef>(
  function OrderPlacedBottomSheet(_, ref) {
    const bottomSheetRef = useRef<BottomSheetModal>(null);
    const { colors } = useTheme();
    const { i18n } = useLingui();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [params, setParams] = useState<{
      assetName: string;
      amount: string;
      action: 'buy' | 'sell';
    } | null>(null);
    const progress = useSharedValue(0);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handlePresent = useCallback(
      (newParams: {
        assetName: string;
        amount: string;
        action: 'buy' | 'sell';
      }) => {
        setParams(newParams);
        bottomSheetRef.current?.present();

        progress.value = 0;
        progress.value = withTiming(1, {
          duration: PROGRESS_BAR_DURATION,
          easing: Easing.linear,
        });

        timeoutRef.current = setTimeout(() => {
          bottomSheetRef.current?.dismiss();
          router.back();
        }, PROGRESS_BAR_DURATION + 300);
      },
      [progress, router]
    );

    const handleDismiss = useCallback(() => {
      bottomSheetRef.current?.dismiss();
      progress.value = 0;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    }, [progress]);

    useImperativeHandle(
      ref,
      () => ({
        present: handlePresent,
        dismiss: handleDismiss,
      }),
      [handlePresent, handleDismiss]
    );

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          opacity={0.5}
        />
      ),
      []
    );

    const actionText =
      params?.action === 'buy' ? i18n._(msg`BOUGHT`) : i18n._(msg`SOLD`);

    const progressStyle = useAnimatedStyle(() => ({
      width: `${progress.value * 100}%`,
    }));

    return (
      <BottomSheetModal
        ref={bottomSheetRef}
        backdropComponent={renderBackdrop}
        backgroundStyle={{ backgroundColor: colors.background }}
        handleIndicatorStyle={[
          styles.indicator,
          { backgroundColor: colors.progressBarBackground },
        ]}
        enablePanDownToClose={false}
        animateOnMount
      >
        <BottomSheetView style={styles.contentContainer}>
          <Box flex={1} alignItems="center" pt={20} pb={8}>
            <Box
              width={80}
              height={80}
              borderRadius={40}
              justifyContent="center"
              alignItems="center"
              mb={24}
            >
              <Image
                source={require('@/assets/images/market/order-placed.png')}
                style={{ width: '33%', aspectRatio: 132 / 120 }}
              />
            </Box>

            <Box mb={12}>
              <Text
                fontSize={FontSize.TITLE_LARGE}
                fontWeight="medium"
                color={colors.text}
              >
                {i18n._(msg`Order placed`)}
              </Text>
            </Box>

            {params && (
              <Text
                fontSize={FontSize.MEDIUM}
                fontWeight="normal"
                color={colors.textTertiary}
                align="center"
              >
                {i18n._({
                  ...msg`SUCCESSFULLY {actionText} {amount} OF {assetName}.`,
                  values: {
                    actionText,
                    amount: params?.amount ?? '',
                    assetName: params?.assetName ?? '',
                  },
                })}
              </Text>
            )}

            {params?.action === 'sell' && (
              <Box mt={8}>
                <Text
                  fontSize={FontSize.BASE}
                  fontWeight="normal"
                  color={colors.textTertiary}
                >
                  {i18n._(msg`NICE AND EASY!`)}
                </Text>
              </Box>
            )}
          </Box>

          <Box alignItems="center" pb={insets.bottom + 16} pt={Spacing.BASE}>
            <Box
              height={4}
              width={120}
              bgColor={colors.progressBarBackground}
              borderRadius={2}
              overflow="hidden"
            >
              <Animated.View
                style={[
                  styles.progressBarFill,
                  progressStyle,
                  { backgroundColor: colors.progressBarFill },
                ]}
              />
            </Box>
          </Box>
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    paddingHorizontal: Spacing.PADDING,
    paddingTop: 8,
    paddingBottom: 0,
  },
  indicator: {
    width: 64,
    height: 5,
  },
  progressBarFill: {
    height: '100%',
  },
});
