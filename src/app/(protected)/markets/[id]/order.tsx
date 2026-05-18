import Image from '@d11/react-native-fast-image';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState, useRef } from 'react';
import {
  Pressable,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';

import PortfolioIcon from '@/assets/icons/tabs/PortfolioIcon';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import NumberKeyboard, {
  type NumberPadKey,
  type NumberKeyboardRef,
} from '@/components/common/NumberKeyboard';
import Text from '@/components/common/Text';
import { DetailHeader, HeaderTitle } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import {
  MarketOrderBottomSheet,
  type MarketOrderBottomSheetRef,
} from '@/features/market';
import { InvestmentType } from '@/features/market/types/investment';
import { FontSize } from '@/theme/fonts';

const ASSET_IMAGE_SIZE = 40;

type MarketOderSearchParams = {
  id: string;
  name: string;
  imageUrl: string;
  action: 'buy' | 'sell';
};

const MarketOderScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const params = useLocalSearchParams<MarketOderSearchParams>();
  const { id, name = 'SOL', action = 'buy' } = params;
  const [amount, setAmount] = useState('0');
  const [selectedInvestmentType, setSelectedInvestmentType] =
    useState<InvestmentType>(InvestmentType.AMOUNT);
  const keyboardRef = useRef<NumberKeyboardRef>(null);
  const bottomSheetRef = useRef<MarketOrderBottomSheetRef>(null);

  const balance = 258.89;

  const handleNumberPress = (key: NumberPadKey) => {
    if (key === 'backspace') {
      if (amount.length === 1) {
        setAmount('0');
      } else {
        setAmount(amount.slice(0, -1));
      }
      return;
    }

    if (key === '.') {
      if (amount.includes('.')) return;
      if (amount === '0') {
        setAmount('0.');
        return;
      }
    }

    if (amount === '0' && key !== '.') {
      setAmount(key);
    } else {
      setAmount(amount + key);
    }
  };

  const handleReview = () => {
    handleCloseKeyboard();

    router.push({
      pathname: '/markets/[id]/review',
      params: {
        id,
        name,
        amount: displayAmount,
        action,
        selectedInvestmentType,
      },
    });
  };

  const handleAmountPress = () => {
    if (keyboardRef.current?.isVisible()) {
      keyboardRef.current?.hide();
    } else {
      keyboardRef.current?.show();
    }
  };

  const handleCloseKeyboard = () => {
    if (keyboardRef.current?.isVisible()) {
      keyboardRef.current?.hide();
    }
  };

  const handleInvestmentTypeChange = (type: InvestmentType) => {
    setSelectedInvestmentType(type);
  };

  const handlePortfolioIconPress = () => {
    bottomSheetRef.current?.present();
    keyboardRef.current?.hide();
  };

  const formatAmount = (value: string) => {
    if (!value || value === '0') return value;

    const [integerPart, decimalPart] = value.split('.');
    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    return decimalPart !== undefined
      ? `${formattedInteger}.${decimalPart}`
      : formattedInteger;
  };

  const displayAmount = formatAmount(amount);
  const isZeroAmount = amount === '0';
  const amountColor = isZeroAmount ? colors.textSecondary : colors.text;

  const actionTitle = action === 'buy' ? i18n._(msg`Buy`) : i18n._(msg`Sell`);

  return (
    <ScreenContainer
      withGradient
      scrollable={false}
      header={
        <DetailHeader
          centerContent={<HeaderTitle title={`${actionTitle} ${name}`} />}
          rightContent={
            <Image
              source={{
                uri: 'https://s2.coinmarketcap.com/static/img/coins/200x200/5426.png',
              }}
              style={{
                width: ASSET_IMAGE_SIZE,
                height: ASSET_IMAGE_SIZE,
                borderRadius: ASSET_IMAGE_SIZE / 2,
              }}
              resizeMode="cover"
            />
          }
        />
      }
    >
      <Box flex={1}>
        <TouchableWithoutFeedback onPress={handleCloseKeyboard}>
          <Box flex={1} p={24}>
            <Box alignItems="center" mt={32} mb={24}>
              <Text
                fontSize={FontSize.SMALL}
                color={colors.textSecondary}
                align="center"
              >
                <Trans>How much do you want to Invest?</Trans>
              </Text>
            </Box>

            <Pressable onPress={handleAmountPress}>
              <Box
                alignItems="center"
                mb={8}
                flexDirection="row"
                justifyContent="center"
              >
                <Text fontSize={48} fontWeight="medium" color={colors.text}>
                  $
                </Text>
                <Text fontSize={48} fontWeight="medium" color={amountColor}>
                  {displayAmount}
                </Text>
              </Box>
            </Pressable>

            <Box alignItems="center" mb={40}>
              <Text
                fontSize={FontSize.LARGE}
                fontWeight="medium"
                color={colors.textSecondary}
              >
                <Trans>Balance: ${balance.toFixed(2)}</Trans>
              </Text>
            </Box>
          </Box>
        </TouchableWithoutFeedback>

        <TouchableWithoutFeedback onPress={handleCloseKeyboard}>
          <Box p={24} pt={0}>
            <Box flexDirection="row" alignItems="center" gap={12}>
              <TouchableOpacity
                onPress={handlePortfolioIconPress}
                style={[
                  styles.stackButton,
                  { backgroundColor: colors.surface },
                ]}
              >
                <PortfolioIcon size={20} color={colors.primaryDark} />
              </TouchableOpacity>

              <Box flex={1}>
                <Button
                  text={i18n._(msg`Review`)}
                  variant="primary"
                  size="default"
                  rounded
                  disabled={amount === '0'}
                  onPress={handleReview}
                  textStyle={{ fontSize: 18 }}
                />
              </Box>
            </Box>
          </Box>
        </TouchableWithoutFeedback>

        <NumberKeyboard ref={keyboardRef} onKeyPress={handleNumberPress} />
      </Box>

      <MarketOrderBottomSheet
        ref={bottomSheetRef}
        selectedInvestmentType={selectedInvestmentType}
        onInvestmentTypeChange={handleInvestmentTypeChange}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  stackButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default MarketOderScreen;
