import Image from '@d11/react-native-fast-image';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';

import AssetDownIcon from '@/assets/icons/AssetDownIcon';
import AssetUpIcon from '@/assets/icons/AssetUpIcon';
import Button from '@/components/common/Button';
import CashCard from '@/components/common/CashCard';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { DetailHeader } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

interface Transaction {
  id: string;
  type: 'deposit' | 'withdraw' | 'buy' | 'sell';
  title: string;
  subtitle?: string;
  amount: number;
  date: string;
}

export default function CashDetailScreen() {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const router = useRouter();

  const mockTransactions: Transaction[] = React.useMemo(
    () => [
      {
        id: '1',
        type: 'deposit',
        title: i18n._(msg`Apple Pay`),
        subtitle: i18n._(msg`Deposit`),
        amount: 100.0,
        date: '23 December 2025',
      },
      {
        id: '2',
        type: 'sell',
        title: i18n._(msg`Sell AMD`),
        subtitle: i18n._(msg`1,2343423 shares`),
        amount: 400.0,
        date: '21 December 2025',
      },
      {
        id: '3',
        type: 'buy',
        title: i18n._(msg`Buy Meta`),
        subtitle: i18n._(msg`2,2467458 shares`),
        amount: -356.45,
        date: '21 December 2025',
      },
      {
        id: '4',
        type: 'withdraw',
        title: i18n._(msg`Account ***1234`),
        subtitle: i18n._(msg`Withdraw`),
        amount: -800.0,
        date: '18 December 2025',
      },
    ],
    [i18n]
  );

  const handleBackPress = () => {
    router.back();
  };

  const handleWithdraw = () => {
    router.push('/cash/transaction?type=withdraw');
  };

  const handleTopUp = () => {
    router.push('/cash/transaction?type=topup');
  };

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'deposit':
        return <AssetUpIcon size={20} color={colors.text} />;
      case 'withdraw':
        return <AssetDownIcon size={20} color={colors.text} />;
      case 'buy':
      case 'sell':
        return (
          <Image
            source={{
              uri: 'https://upload.wikimedia.org/wikipedia/en/b/b9/Solana_logo.png',
            }}
            style={{ width: 20, height: 20 }}
          />
        );
      default:
        return null;
    }
  };

  const groupedTransactions = mockTransactions.reduce(
    (acc, transaction) => {
      if (!acc[transaction.date]) {
        acc[transaction.date] = [];
      }
      acc[transaction.date].push(transaction);
      return acc;
    },
    {} as Record<string, Transaction[]>
  );

  return (
    <Box flex={1}>
      <ScreenContainer
        withGradient
        header={
          <DetailHeader
            title={i18n._(msg`Cash`)}
            onBackPress={handleBackPress}
          />
        }
        floatingBottom={
          <Box flexDirection="row" gap={Spacing.BASE}>
            <Box flex={1}>
              <Button
                text={i18n._(msg`Withdraw`)}
                variant="secondary"
                onPress={handleWithdraw}
              />
            </Box>
            <Box flex={1}>
              <Button
                text={i18n._(msg`Top-up`)}
                variant="primary"
                onPress={handleTopUp}
              />
            </Box>
          </Box>
        }
      >
        <CashCard />
        <Box px={20} mt={Spacing.MARGIN}>
          <Box mb={Spacing.BASE}>
            <Text
              fontFamily="HelveticaNeue"
              fontWeight="normal"
              fontSize={FontSize.SMALL}
              color={colors.textSecondary}
            >
              {i18n._(msg`TRANSACTIONS`)}
            </Text>
          </Box>

          {Object.entries(groupedTransactions).map(([date, transactions]) => (
            <Box key={date} mb={Spacing.MARGIN}>
              <Box mb={Spacing.BASE}>
                <Text
                  fontSize={FontSize.MEDIUM}
                  color={colors.text}
                  fontWeight="medium"
                >
                  {date}
                </Text>
              </Box>

              <Box
                bgColor={colors.card}
                rounded={BorderRadius.LARGE}
                padding={Spacing.BASE}
              >
                {transactions.map((transaction, index) => (
                  <Box key={transaction.id} px={Spacing.BASE}>
                    <Box
                      flexDirection="row"
                      alignItems="center"
                      justifyContent="space-between"
                      py={Spacing.BASE}
                    >
                      <Box flexDirection="row" alignItems="center" flex={1}>
                        <Box
                          width={40}
                          height={40}
                          rounded={20}
                          bgColor={'#F0F5F8'}
                          alignItems="center"
                          justifyContent="center"
                          mr={Spacing.BASE}
                        >
                          {getTransactionIcon(transaction.type)}
                        </Box>
                        <Box flex={1}>
                          <Text
                            fontSize={FontSize.MEDIUM}
                            color={colors.text}
                            fontWeight="medium"
                          >
                            {transaction.title}
                          </Text>
                          {transaction.subtitle && (
                            <Box mt={2}>
                              <Text
                                fontSize={FontSize.SMALL}
                                color={colors.textSecondary}
                              >
                                {transaction.subtitle}
                              </Text>
                            </Box>
                          )}
                        </Box>
                      </Box>

                      <Text
                        fontSize={FontSize.MEDIUM}
                        color={colors.text}
                        fontWeight="medium"
                      >
                        {transaction.amount >= 0 ? '+' : ''}
                        {transaction.amount.toFixed(2)}
                      </Text>
                    </Box>

                    {index < transactions.length - 1 && (
                      <Box
                        height={1}
                        bgColor={colors.border}
                        style={{ opacity: 0.1 }}
                      />
                    )}
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </ScreenContainer>
    </Box>
  );
}
