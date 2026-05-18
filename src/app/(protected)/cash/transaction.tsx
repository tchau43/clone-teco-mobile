import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState, useRef, useMemo } from 'react';
import {
  Pressable,
  StyleSheet,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';

import AppleIcon from '@/assets/icons/AppleIcon';
import ChevronRightIcon from '@/assets/icons/ChevronRightIcon';
import InfoIcon from '@/assets/icons/InfoIcon';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import NumberKeyboard, {
  type NumberPadKey,
  type NumberKeyboardRef,
} from '@/components/common/NumberKeyboard';
import Text from '@/components/common/Text';
import { DetailHeader, HeaderTitle } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { shadows } from '@/theme';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

type TransactionType = 'topup' | 'withdraw';

type CashTransactionSearchParams = {
  type: TransactionType;
};

const CashTransactionScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const params = useLocalSearchParams<CashTransactionSearchParams>();
  const { type = 'topup' } = params;
  const [amount, setAmount] = useState('0');
  const [selectedBankAccount, setSelectedBankAccount] = useState({
    name: 'Bank A',
    iconColor: '#2563EB',
  });
  const keyboardRef = useRef<NumberKeyboardRef>(null);

  const balance = 1000258.89;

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

  const handleSubmit = () => {
    handleCloseKeyboard();
    router.push({
      pathname: '/(protected)/cash/confirm-otp',
      params: {
        amount,
        type,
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

  const handlePaymentMethodPress = () => {
    if (type === 'withdraw') {
      router.push('/cash/bank-account');
    } else {
      router.push('/cash/payment-method');
    }
  };

  const handleInfoPress = () => {
    // TODO: Show info/help modal
    console.log('Info button pressed');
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

  const config = useMemo(
    () => ({
      topup: {
        title: i18n._(msg`Top-up`),
        prompt: i18n._(msg`How much do you want to deposit?`),
        buttonText: i18n._(msg`Add money`),
      },
      withdraw: {
        title: i18n._(msg`Withdraw`),
        prompt: i18n._(msg`How much do you want to withdraw?`),
        buttonText: i18n._(msg`Withdraw`),
      },
    }),
    [i18n]
  );

  const currentConfig = config[type];

  return (
    <ScreenContainer
      withGradient
      scrollable={false}
      header={
        <DetailHeader
          centerContent={<HeaderTitle title={currentConfig.title} />}
          rightContent={
            <TouchableOpacity
              onPress={handleInfoPress}
              style={[styles.infoButton, { backgroundColor: colors.card }]}
            >
              <InfoIcon size={24} color={colors.text} />
            </TouchableOpacity>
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
                {currentConfig.prompt}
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

            <Box alignItems="center" mb={24}>
              <Text
                fontSize={FontSize.LARGE}
                fontWeight="medium"
                color={colors.textSecondary}
              >
                <Trans>Balance: ${formatAmount(balance.toFixed(2))}</Trans>
              </Text>
            </Box>

            <Box alignItems="center" mb={24}>
              <TouchableOpacity
                onPress={handlePaymentMethodPress}
                style={[
                  styles.paymentMethodButton,
                  { backgroundColor: colors.surface },
                ]}
              >
                {type === 'withdraw' ? (
                  <>
                    <Box
                      width={16}
                      height={16}
                      borderRadius={8}
                      bgColor={selectedBankAccount.iconColor}
                    />
                    <Text
                      fontSize={FontSize.BASE}
                      fontWeight="medium"
                      color={colors.text}
                      style={styles.paymentMethodText}
                    >
                      {selectedBankAccount.name}
                    </Text>
                  </>
                ) : (
                  <>
                    <AppleIcon size={16} color={colors.text} />
                    <Text
                      fontSize={FontSize.BASE}
                      fontWeight="medium"
                      color={colors.text}
                      style={styles.paymentMethodText}
                    >
                      Apple Pay
                    </Text>
                  </>
                )}
                <ChevronRightIcon
                  size={14}
                  color={colors.textSecondary}
                  style={{ transform: [{ rotate: '90deg' }] }}
                />
              </TouchableOpacity>
            </Box>
          </Box>
        </TouchableWithoutFeedback>

        <TouchableWithoutFeedback onPress={handleCloseKeyboard}>
          <Box p={24} pt={0}>
            <Button
              text={currentConfig.buttonText}
              variant="primary"
              size="default"
              rounded
              disabled={amount === '0'}
              onPress={handleSubmit}
              textStyle={{ fontSize: 18 }}
            />
          </Box>
        </TouchableWithoutFeedback>

        <NumberKeyboard ref={keyboardRef} onKeyPress={handleNumberPress} />
      </Box>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  infoButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 24,
  },
  paymentMethodButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.RADIUS,
    paddingVertical: Spacing.RADIUS,
    borderRadius: 999,
    gap: 8,
  },
  paymentMethodText: {
    marginLeft: 4,
    ...shadows.card,
  },
});

export default CashTransactionScreen;
