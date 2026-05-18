import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React, {
  useCallback,
  useMemo,
  useRef,
  forwardRef,
  useImperativeHandle,
} from 'react';
import { Pressable, StyleSheet } from 'react-native';

import CloseIcon from '@/assets/icons/CloseIcon';
import CurrencyDollarIcon from '@/assets/icons/CurrencyDollarIcon';
import HashIcon from '@/assets/icons/HashIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { InvestmentType } from '@/features/market/types/investment';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

export type MarketOrderBottomSheetRef = {
  present: () => void;
  dismiss: () => void;
};

type MarketOrderBottomSheetProps = {
  selectedInvestmentType: InvestmentType;
  onInvestmentTypeChange: (type: InvestmentType) => void;
};

// INVESTMENT_TYPES moved inside component for i18n

type InvestmentTypeItem = {
  type: InvestmentType;
  title: string;
  description: string;
  icon: React.ReactNode;
};

export const MarketOrderBottomSheet = forwardRef<
  MarketOrderBottomSheetRef,
  MarketOrderBottomSheetProps
>(function MarketOrderBottomSheet(
  { selectedInvestmentType, onInvestmentTypeChange },
  ref
) {
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const { colors } = useTheme();
  const { i18n } = useLingui();

  const investmentTypes = useMemo(
    () => [
      {
        type: InvestmentType.AMOUNT,
        title: i18n._(msg`Amount`),
        description: i18n._(
          msg`Invest by choosing how much money. Example: Invest $100`
        ),
        icon: <CurrencyDollarIcon />,
      },
      {
        type: InvestmentType.SHARES,
        title: i18n._(msg`Shares`),
        description: i18n._(
          msg`Invest by choosing how many shares. Example: Buy 2 shares`
        ),
        icon: <HashIcon />,
      },
    ],
    [i18n]
  );

  const handlePresent = useCallback(() => {
    bottomSheetRef.current?.present();
  }, []);

  const handleDismiss = useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      present: handlePresent,
      dismiss: handleDismiss,
    }),
    [handlePresent, handleDismiss]
  );

  const renderInvestmentType = useCallback(
    ({ type, title, description, icon }: InvestmentTypeItem) => {
      const isSelected = selectedInvestmentType === type;

      const handlePress = () => {
        onInvestmentTypeChange(type);
        handleDismiss();
      };

      return (
        <Box key={type} onPress={handlePress} flex={1}>
          <Box
            flex={1}
            p={20}
            borderRadius={16}
            bgColor={
              isSelected ? colors.buttonSecondary : colors.surfaceSecondary
            }
            style={styles.cardPressed}
          >
            <Box
              width={48}
              height={48}
              borderRadius={24}
              bgColor={colors.card}
              justifyContent="center"
              alignItems="center"
              mb={16}
            >
              {icon}
            </Box>

            <Box mb={8}>
              <Text
                fontSize={FontSize.MEDIUM}
                fontWeight="medium"
                color={colors.text}
              >
                {title}
              </Text>
            </Box>

            <Text
              fontSize={FontSize.BASE}
              fontWeight="medium"
              color={isSelected ? colors.textTertiary : colors.textSecondary}
            >
              {description}
            </Text>
          </Box>
        </Box>
      );
    },
    [colors, handleDismiss, onInvestmentTypeChange, selectedInvestmentType]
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

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      backdropComponent={renderBackdrop}
      backgroundStyle={{ backgroundColor: colors.background }}
      handleIndicatorStyle={{ backgroundColor: 'transparent' }}
      handleStyle={styles.handle}
    >
      <BottomSheetView style={styles.contentContainer}>
        <Box
          flexDirection="row"
          justifyContent="space-between"
          alignItems="center"
          mb={24}
        >
          <Text
            fontSize={FontSize.EXTRA_EXTRA_LARGE}
            fontWeight="medium"
            color={colors.text}
          >
            {i18n._(msg`How would you like to invest?`)}
          </Text>
          <Pressable onPress={handleDismiss} style={styles.closeButton}>
            <Box
              width={48}
              height={48}
              borderRadius={BorderRadius.FULL}
              bgColor={colors.surfaceSecondary}
              justifyContent="center"
              alignItems="center"
            >
              <CloseIcon width={20} height={20} color={colors.text} />
            </Box>
          </Pressable>
        </Box>

        <Box flexDirection="row" gap={16}>
          {investmentTypes.map(renderInvestmentType)}
        </Box>
      </BottomSheetView>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  handle: {
    paddingTop: 12,
    paddingBottom: 0,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: Spacing.PADDING,
    paddingTop: 8,
    paddingBottom: Spacing.PADDING,
  },
  closeButton: {
    padding: 4,
  },
  cardPressed: {
    opacity: 0.8,
  },
});
