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
import { validateBirthday } from '../../utils/validation';

interface Step2BirthdayProps {
  onContinue: () => void;
  onBack: () => void;
}

export const Step2Birthday: React.FC<Step2BirthdayProps> = ({
  onContinue,
  onBack,
}) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const { kycData, setBirthdayInfo } = useKYCStore();

  const [day, setDay] = useState(kycData.birthday.day);
  const [month, setMonth] = useState(kycData.birthday.month);
  const [year, setYear] = useState(kycData.birthday.year);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isValid, setIsValid] = useState(false);

  // Validate form whenever inputs change
  useEffect(() => {
    const validation = validateBirthday(i18n, day, month, year);
    setErrors(validation.errors);
    setIsValid(validation.isValid);

    // Update store with valid data
    if (validation.isValid) {
      const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
      setBirthdayInfo({
        day: day.padStart(2, '0'),
        month: month.padStart(2, '0'),
        year,
        fullDate: date,
      });
    }
  }, [day, month, year, setBirthdayInfo]);

  const handleDayChange = (text: string) => {
    // Only allow numbers, max 2 digits
    const cleaned = text.replace(/\D/g, '').slice(0, 2);
    setDay(cleaned);

    // Auto-focus to month if day is complete
    if (cleaned.length === 2) {
      // You could add ref handling here to focus on month field
    }
  };

  const handleMonthChange = (text: string) => {
    // Only allow numbers, max 2 digits
    const cleaned = text.replace(/\D/g, '').slice(0, 2);
    setMonth(cleaned);

    // Auto-focus to year if month is complete
    if (cleaned.length === 2) {
      // You could add ref handling here to focus on year field
    }
  };

  const handleYearChange = (text: string) => {
    // Only allow numbers, max 4 digits
    const cleaned = text.replace(/\D/g, '').slice(0, 4);
    setYear(cleaned);
  };

  const getFieldError = (field: string): string | undefined => {
    const error = errors.find(e => e.field === field || e.field === 'birthday');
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
              <Trans>Add your birthday</Trans>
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
                step <= 2 ? brandColors.darkGreen : `${brandColors.darkGreen}26`
              }
              mr={step < 5 ? 8 : 0}
            />
          ))}
        </Box>
      </Box>

      {/* Form Fields */}
      <Box px={Spacing.PADDING} flex={1}>
        <TextField
          label={i18n._(msg`Date of birthday`)}
          value={`${day}${day && month ? ' / ' : ''}${month}${month && year ? ' / ' : ''}${year}`}
          placeholder={i18n._(msg`DD / MM / YYYY`)}
          error={getFieldError('birthday')}
          editable={false}
        />

        {/* Date Input Fields */}
        <Box
          flexDirection="row"
          justifyContent="space-between"
          mt={Spacing.MARGIN}
        >
          <Box flex={1} mr={Spacing.MARGIN / 2}>
            <TextField
              label={i18n._(msg`Day`)}
              value={day}
              onChangeText={handleDayChange}
              placeholder={i18n._(msg`DD`)}
              error={getFieldError('day')}
              keyboardType="numeric"
              maxLength={2}
            />
          </Box>

          <Box flex={1} mx={Spacing.MARGIN / 2}>
            <TextField
              label={i18n._(msg`Month`)}
              value={month}
              onChangeText={handleMonthChange}
              placeholder={i18n._(msg`MM`)}
              error={getFieldError('month')}
              keyboardType="numeric"
              maxLength={2}
            />
          </Box>

          <Box flex={1} ml={Spacing.MARGIN / 2}>
            <TextField
              label={i18n._(msg`Year`)}
              value={year}
              onChangeText={handleYearChange}
              placeholder={i18n._(msg`YYYY`)}
              error={getFieldError('year')}
              keyboardType="numeric"
              maxLength={4}
            />
          </Box>
        </Box>

        {/* Age Requirement Notice */}
        <Box
          mt={Spacing.MARGIN * 2}
          p={Spacing.PADDING}
          borderRadius={Spacing.RADIUS}
          backgroundColor={`${brandColors.yellow}30`}
        >
          <Text fontSize={FontSize.SMALL} color={brandColors.darkGreen}>
            <Trans>You must be 18 years or older to use TEKO</Trans>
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
});

export default Step2Birthday;
