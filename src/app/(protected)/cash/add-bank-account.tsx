import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React, { useRef, useState } from 'react';
import { Keyboard, StyleSheet } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import ArrowDownIcon from '@/assets/icons/ArrowDownIcon';
import QRCodeIcon from '@/assets/icons/QRCodeIcon';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import TextField from '@/components/common/TextField';
import DetailHeader from '@/components/layout/Header/variants/DetailHeader';
import ScreenContainer from '@/components/layout/ScreenContainer';
import BankPicker, {
  type BankPickerRef,
  type BankOption,
} from '@/features/cash/components/BankPicker';
import { Spacing } from '@/theme/spacing';


const AddBankAccountScreen = () => {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const bankPickerRef = useRef<BankPickerRef>(null);
  const [selectedBank, setSelectedBank] = useState<BankOption | null>(null);
  const [accountNumber, setAccountNumber] = useState('');

  const isFormValid = selectedBank && accountNumber.length > 0;

  const handleContinue = () => {
    if (!isFormValid) return;
    console.log('Bank:', selectedBank?.name, 'Account:', accountNumber);
  };

  const handleSelectBank = (bank: BankOption) => {
    setSelectedBank(bank);
  };

  const handleScanQR = () => {
    console.log('Scan QR Code');
  };

  const openBankPicker = () => {
    Keyboard.dismiss();
    bankPickerRef.current?.open();
  };

  return (
    <>
      <ScreenContainer
        withGradient
        scrollable={false}
        floatingBottom={
          <Button
            text={i18n._(msg`Continue`)}
            onPress={handleContinue}
            disabled={!isFormValid}
            variant={'primary'}
            size="default"
          />
        }
        header={
          <DetailHeader title={i18n._(msg`Add bank account`)} showBackButton />
        }
      >
        <KeyboardAwareScrollView
          bottomOffset={100}
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <Box flex={1} px={Spacing.PADDING}>
            <TextField
              label={i18n._(msg`Select bank`)}
              value={selectedBank?.name ?? ''}
              editable={false}
              placeholder={i18n._(msg`Please select bank`)}
              right={<ArrowDownIcon size={20} color={colors.textSecondary} />}
              onPress={openBankPicker}
            />
            <TextField
              label={i18n._(msg`Bank account number`)}
              placeholder={i18n._(msg`Enter your bank account number`)}
              value={accountNumber}
              onChangeText={setAccountNumber}
              keyboardType="number-pad"
              maxLength={20}
            />

            <Button
              text={i18n._(msg`Scan QR Code`)}
              onPress={handleScanQR}
              variant="secondary"
              icon={<QRCodeIcon size={24} />}
            />
          </Box>
        </KeyboardAwareScrollView>
      </ScreenContainer>
      <BankPicker
        ref={bankPickerRef}
        selectedBankId={selectedBank?.id}
        onSelectBank={handleSelectBank}
      />
    </>
  );
};

const styles = StyleSheet.create({
  floatingButton: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
});

export default AddBankAccountScreen;
