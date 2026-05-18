import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { StyleSheet } from 'react-native';

import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import TextField from '@/components/common/TextField';
import { brandColors } from '@/theme/colors';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

import { useKYCStore } from '../../store';
import type { ValidationError } from '../../types';
import { validateAddress } from '../../utils/validation';

interface Step4AddressProps {
  onContinue: () => void;
  onBack: () => void;
}

export const Step4Address: React.FC<Step4AddressProps> = ({
  onContinue,
  onBack,
}) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const { kycData, setAddressInfo } = useKYCStore();

  const [streetAddress, setStreetAddress] = useState(
    kycData.addressInfo.streetAddress
  );
  const [unit, setUnit] = useState(kycData.addressInfo.unit || '');
  const [city, setCity] = useState(kycData.addressInfo.city);
  const [state, setState] = useState(kycData.addressInfo.state);
  const [postalCode, setPostalCode] = useState(kycData.addressInfo.postalCode);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isValid, setIsValid] = useState(false);

  // Validate form whenever inputs change
  useEffect(() => {
    const validation = validateAddress(
      i18n,
      streetAddress,
      city,
      state,
      postalCode,
      unit
    );
    setErrors(validation.errors);
    setIsValid(validation.isValid);

    // Update store with valid data
    if (validation.isValid) {
      setAddressInfo({
        streetAddress: streetAddress.trim(),
        unit: unit.trim(),
        city: city.trim(),
        state: state.trim(),
        postalCode: postalCode.trim(),
        country: kycData.addressInfo.country || 'Vietnam', // Default country
      });
    }
  }, [
    streetAddress,
    unit,
    city,
    state,
    postalCode,
    setAddressInfo,
    kycData.addressInfo.country,
  ]);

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
              <Trans>What is your residential address?</Trans>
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
                step <= 4 ? brandColors.darkGreen : `${brandColors.darkGreen}26`
              }
              mr={step < 5 ? 8 : 0}
            />
          ))}
        </Box>
      </Box>

      {/* Form Fields */}
      <Box px={Spacing.PADDING} flex={1}>
        <TextField
          label={i18n._(msg`Residential address`)}
          value={streetAddress}
          onChangeText={setStreetAddress}
          placeholder={i18n._(msg`Europa-Allee 41`)}
          error={getFieldError('streetAddress')}
          autoCapitalize="words"
          autoComplete="street-address"
          textContentType="streetAddressLine1"
        />

        <TextField
          label={i18n._(msg`Unit / apartment (optional)`)}
          value={unit}
          onChangeText={setUnit}
          placeholder={i18n._(msg`Unit / Apartment`)}
          error={getFieldError('unit')}
          autoCapitalize="words"
          isOptional
        />

        <Box flexDirection="row" style={styles.rowContainer}>
          <Box flex={2} mr={Spacing.MARGIN / 2}>
            <TextField
              label={i18n._(msg`City`)}
              value={city}
              onChangeText={setCity}
              placeholder={i18n._(msg`City`)}
              error={getFieldError('city')}
              autoCapitalize="words"
              autoComplete="off"
              textContentType="addressCity"
            />
          </Box>

          <Box flex={1} ml={Spacing.MARGIN / 2}>
            <TextField
              label={i18n._(msg`Postal code`)}
              value={postalCode}
              onChangeText={setPostalCode}
              placeholder="60327"
              error={getFieldError('postalCode')}
              autoComplete="postal-code"
              textContentType="postalCode"
            />
          </Box>
        </Box>

        <TextField
          label={i18n._(msg`State / Province`)}
          value={state}
          onChangeText={setState}
          placeholder={i18n._(msg`State / Province`)}
          error={getFieldError('state')}
          autoCapitalize="words"
          autoComplete="off"
          textContentType="addressState"
        />

        {/* Privacy Notice */}
        <Box mt={Spacing.MARGIN * 2}>
          <Text fontSize={FontSize.SMALL} color={colors.textSecondary}>
            <Trans>
              This helps us verify your identity and comply with regulatory
              requirements. Your address information will be kept secure and
              used only for account verification purposes.
            </Trans>
          </Text>
        </Box>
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
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
});

export default Step4Address;
