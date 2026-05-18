import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { Alert, StyleSheet } from 'react-native';

import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import TextField from '@/components/common/TextField';
import { brandColors } from '@/theme/colors';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

import { useKYCStore } from '../../store';
import type { ValidationError } from '../../types';
import { validateName } from '../../utils/validation';

interface Step1NameProps {
  onContinue: () => void;
  onBack: () => void;
}

export const Step1Name: React.FC<Step1NameProps> = ({ onContinue, onBack }) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const { kycData, setPersonalInfo } = useKYCStore();

  const [lastName, setLastName] = useState(kycData.personalInfo.lastName);
  const [firstName, setFirstName] = useState(kycData.personalInfo.firstName);
  const [middleName, setMiddleName] = useState(
    kycData.personalInfo.middleName || ''
  );
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isValid, setIsValid] = useState(false);

  // Validate form whenever inputs change
  useEffect(() => {
    const validation = validateName(i18n, lastName, firstName, middleName);
    setErrors(validation.errors);
    setIsValid(validation.isValid);

    // Update store with valid data
    if (validation.isValid) {
      setPersonalInfo({
        lastName: lastName.trim(),
        firstName: firstName.trim(),
        middleName: middleName.trim(),
      });
    }
  }, [lastName, firstName, middleName, setPersonalInfo]);

  const handleNFCScan = () => {
    // TODO: Implement NFC scanning functionality
    Alert.alert(
      i18n._(msg`NFC Scanning`),
      i18n._(
        msg`NFC ID card scanning will be implemented in a future update. For now, please enter your details manually.`
      ),
      [{ text: i18n._(msg`OK`), style: 'default' }]
    );
  };

  const getFieldError = (field: string): string | undefined => {
    const error = errors.find(e => e.field === field);
    return error?.message;
  };

  return (
    <Box style={styles.container}>
      {/* Header with Progress Indicator */}
      <Box px={Spacing.PADDING}>
        <Box flexDirection="row" alignItems="center" mb={16}>
          <Box width={40} height={40} mr={16}>
            {/* Logo placeholder - using a simple green circle for now */}
            <Box
              width={40}
              height={40}
              borderRadius={20}
              backgroundColor={brandColors.darkGreen}
              alignItems="center"
              justifyContent="center"
            >
              <Text color={brandColors.white} fontWeight="bold" fontSize={18}>
                T
              </Text>
            </Box>
          </Box>

          <Box flex={1}>
            <Box mb={4}>
              <Text fontSize={FontSize.SMALL} color="#666666">
                <Trans>TELL US ABOUT YOURSELF</Trans>
              </Text>
            </Box>
            <Text fontSize={FontSize.TITLE_LARGE} color={colors.text}>
              <Trans>Create your customer profile</Trans>
            </Text>
          </Box>
        </Box>

        {/* Progress Bar */}
        <Box flexDirection="row" alignItems="center" mb={32}>
          {[1, 2, 3, 4, 5].map(step => (
            <Box
              key={step}
              width={32}
              height={4}
              borderRadius={4}
              backgroundColor={
                step === 1
                  ? brandColors.darkGreen
                  : `${brandColors.darkGreen}26`
              }
              mr={step < 5 ? 8 : 0}
            />
          ))}
        </Box>
      </Box>

      {/* Form Fields */}
      <Box px={Spacing.PADDING} flex={1}>
        <TextField
          label={i18n._(msg`Last name`)}
          value={lastName}
          onChangeText={setLastName}
          placeholder={i18n._(msg`Legal last name`)}
          error={getFieldError('lastName')}
          autoCapitalize="words"
          autoComplete="family-name"
          textContentType="familyName"
        />

        <TextField
          label={i18n._(msg`First name`)}
          value={firstName}
          onChangeText={setFirstName}
          placeholder={i18n._(msg`Legal first name`)}
          error={getFieldError('firstName')}
          autoCapitalize="words"
          autoComplete="given-name"
          textContentType="givenName"
        />

        <TextField
          label={i18n._(msg`Middle name (optional)`)}
          value={middleName}
          onChangeText={setMiddleName}
          placeholder={i18n._(msg`Middle name`)}
          error={getFieldError('middleName')}
          autoCapitalize="words"
          isOptional
        />

        {/* NFC Button */}
        <Button
          text={i18n._(msg`Use your ID card with NFC chip`)}
          variant="secondary"
          onPress={handleNFCScan}
          style={styles.nfcButton}
        />
      </Box>

      {/* Navigation Buttons */}
      <Box
        px={Spacing.PADDING}
        pb={Spacing.PADDING}
        pt={Spacing.PADDING}
        backgroundColor={colors.card}
      >
        <Button
          text={i18n._(msg`Continue`)}
          variant="primary"
          onPress={onContinue}
          disabled={!isValid}
        />
      </Box>
    </Box>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FFF0',
  },
  nfcButton: {
    marginTop: Spacing.MARGIN * 2,
    backgroundColor: brandColors.yellow,
  },
});

export default Step1Name;
