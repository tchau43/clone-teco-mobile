import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { FlatList } from 'react-native';

import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import { TitleSubtitleHeader } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { BankAccountCard } from '@/features/cash/components/BankAccountCard';
import type { BankAccount } from '@/features/cash/types/bankAccount';
import { Spacing } from '@/theme/spacing';

const BankAccountScreen = () => {
  const router = useRouter();
  const { i18n } = useLingui();

  const bankAccounts = useMemo<BankAccount[]>(
    () => [
      {
        id: 'bank-a-1234',
        bankName: 'Bank A',
        accountHolderName: 'John Doe',
        accountNumberMasked: 'XXXX 1234',
        accountNumber: '1234567890',
        iconColor: '#2563EB',
        isDefault: true,
        status: 'active',
      },
      {
        id: 'bank-b-1236',
        bankName: 'Bank B',
        accountHolderName: 'John Doe',
        accountNumberMasked: 'XXXX 1236',
        accountNumber: '0987654321',
        iconColor: '#EC4899',
        isDefault: false,
        status: 'active',
      },
    ],
    []
  );

  const handleBankAccountPress = (account: BankAccount) => {
    router.back();
  };

  const handleAddAccount = () => {
    router.push('/(protected)/cash/add-bank-account');
  };

  const renderItem = ({ item }: { item: BankAccount }) => {
    return (
      <Box flex={1} mb={Spacing.GAP} px={Spacing.GAP / 2}>
        <BankAccountCard data={item} onPress={handleBankAccountPress} />
      </Box>
    );
  };

  return (
    <ScreenContainer
      withGradient
      header={
        <TitleSubtitleHeader
          title={i18n._(msg`Bank Account`)}
          subtitle={i18n._(msg`Transfer money to`)}
        />
      }
      floatingBottom={
        <Button
          text={i18n._(msg`Add Account`)}
          variant="primary"
          size="default"
          rounded
          onPress={handleAddAccount}
        />
      }
    >
      <Box flex={1} pt={8} px={Spacing.PADDING - Spacing.GAP / 2}>
        <FlatList
          data={bankAccounts}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          numColumns={2}
          scrollEnabled={false}
          contentContainerStyle={{ flexGrow: 1 }}
        />
      </Box>
    </ScreenContainer>
  );
};

export default BankAccountScreen;
