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
import { validateEmail } from '../../utils/validation';

interface Step3EmailProps {
  onContinue: () => void;
  onBack: () => void;
}

export const Step3Email: React.FC<Step3EmailProps> = ({
  onContinue,
  onBack,
}) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const { kycData, setContactInfo } = useKYCStore();

  const [email, setEmail] = useState(kycData.contactInfo.email);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isValid, setIsValid] = useState(false);

  // Validate form whenever email changes
  useEffect(() => {
    const validation = validateEmail(i18n, email);
    setErrors(validation.errors);
    setIsValid(validation.isValid);

    // Update store with valid data
    if (validation.isValid) {
      setContactInfo({
        email: email.trim().toLowerCase(),
      });
    }
  }, [email, setContactInfo]);

  const handleEmailChange = (text: string) => {
    setEmail(text);
  };

  const getFieldError = (): string | undefined => {
    const error = errors.find(e => e.field === 'email');
    return error?.message;
  };

  // Common email typo suggestions
  const getEmailSuggestion = (): string | null => {
    const lowerEmail = email.toLowerCase();
    const commonDomains = [
      'gmail.com',
      'yahoo.com',
      'hotmail.com',
      'outlook.com',
      'icloud.com',
    ];
    const commonTypos: { [key: string]: string } = {
      'gnail.com': 'gmail.com',
      'gamil.com': 'gmail.com',
      'gmial.com': 'gmail.com',
      'yahooo.com': 'yahoo.com',
      'yaho.com': 'yahoo.com',
      'hotmai.com': 'hotmail.com',
      'hotmial.com': 'hotmail.com',
      'outlok.com': 'outlook.com',
      'outlook.co': 'outlook.com',
    };

    // Check for common typos
    for (const [typo, correct] of Object.entries(commonTypos)) {
      if (lowerEmail.includes(typo)) {
        return lowerEmail.replace(typo, correct);
      }
    }

    // Check if domain is close to common domains
    for (const domain of commonDomains) {
      if (lowerEmail.includes('@')) {
        const [localPart, currentDomain] = lowerEmail.split('@');
        if (currentDomain && !commonDomains.includes(currentDomain)) {
          // Simple Levenshtein distance check
          if (Math.abs(currentDomain.length - domain.length) <= 2) {
            return `${localPart}@${domain}`;
          }
        }
      }
    }

    return null;
  };

  const emailSuggestion = getEmailSuggestion();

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
              <Trans>What is your e-mail?</Trans>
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
                step <= 3 ? brandColors.darkGreen : `${brandColors.darkGreen}26`
              }
              mr={step < 5 ? 8 : 0}
            />
          ))}
        </Box>
      </Box>

      {/* Form Fields */}
      <Box px={Spacing.PADDING} flex={1}>
        <TextField
          label={i18n._(msg`Email`)}
          value={email}
          onChangeText={handleEmailChange}
          placeholder="phong@tekoinvest.com"
          error={getFieldError()}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          textContentType="emailAddress"
        />

        {/* Email Suggestion */}
        {emailSuggestion && !isValid && email.length > 5 && (
          <Box
            mt={Spacing.MARGIN}
            p={Spacing.PADDING}
            borderRadius={Spacing.RADIUS}
            backgroundColor={`${brandColors.yellow}30`}
          >
            <Text fontSize={FontSize.SMALL} color={brandColors.darkGreen}>
              <Trans>Did you mean: {emailSuggestion}?</Trans>
            </Text>
            <Button
              text={i18n._(msg`Use this email`)}
              variant="tertiary"
              onPress={() => setEmail(emailSuggestion)}
              style={styles.suggestionButton}
            />
          </Box>
        )}

        {/* Privacy Notice */}
        <Box mt={Spacing.MARGIN * 2}>
          <Text fontSize={FontSize.SMALL} color={colors.textSecondary}>
            <Trans>
              We&apos;ll use this to send you important updates about your
              account and investment opportunities.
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
  suggestionButton: {
    marginTop: Spacing.MARGIN / 2,
  },
});

export default Step3Email;
