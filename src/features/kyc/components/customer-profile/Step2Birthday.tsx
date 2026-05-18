import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React, {
  useState,
  useMemo,
  useEffect,
  useCallback,
  useRef,
} from 'react';
import { useFormContext } from 'react-hook-form';
import { StyleSheet, Pressable } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import type { CustomerProfileFormData } from '@/features/kyc/schemas';
import { Spacing } from '@/theme/spacing';


import { BirthdayDatePickerModal } from './BirthdayDatePickerModal';

export const Step2Birthday: React.FC = () => {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<CustomerProfileFormData>();

  const day = watch('day') || '';
  const month = watch('month') || '';
  const year = watch('year') || '';

  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');

  // Initialize selectedDate from form values
  useEffect(() => {
    if (day && month && year) {
      setSelectedDate(
        `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
      );
    }
  }, [day, month, year]);

  // Default date: today (ISO format: YYYY-MM-DD)
  const defaultDate = useMemo(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  }, []);

  const handleOpenBottomSheet = useCallback(() => {
    bottomSheetRef.current?.present();
  }, []);

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
  };

  const handleConfirm = () => {
    if (selectedDate) {
      const dateParts = selectedDate.split('-');
      if (dateParts.length === 3) {
        const [yearStr, monthStr, dayStr] = dateParts;
        setValue('day', dayStr, { shouldValidate: true });
        setValue('month', monthStr, { shouldValidate: true });
        setValue('year', yearStr, { shouldValidate: true });
      }
    }
    bottomSheetRef.current?.dismiss();
  };

  return (
    <Box>
      <Box flexDirection={'row'} alignItems="center" ml={Spacing.MARGIN} mb={6}>
        <Text color={colors.text} style={{ fontSize: 13 }}>
          {i18n._(msg`Date of birthday`)}
        </Text>
        <Text
          color={colors.error}
          style={{
            transform: [{ translateY: 2 }],
            fontSize: 20,
          }}
        >
          {'*'}
        </Text>
      </Box>
      <Pressable onPress={handleOpenBottomSheet}>
        <Box
          borderWidth={1}
          borderColor={colors.inputBorder}
          borderRadius={9999}
          py={Spacing.PADDING}
          px={Spacing.MARGIN}
          minHeight={36}
          mb={12}
        >
          <Box
            flexDirection="row"
            alignItems="center"
            justifyContent="space-between"
            w="100%"
          >
            <Box flex={1} alignItems="flex-start" justifyContent="center">
              <Text
                fontSize={14}
                color={day ? colors.inputText : colors.inputPlaceholder}
              >
                {day ? day.padStart(2, '0') : i18n._(msg`DD`)}
              </Text>
            </Box>
            <Text
              fontSize={14}
              color={colors.textSecondary}
              style={{ marginHorizontal: Spacing.BASE }}
            >
              /
            </Text>
            <Box flex={1} alignItems="flex-start" justifyContent="center">
              <Text
                fontSize={14}
                color={month ? colors.inputText : colors.inputPlaceholder}
              >
                {month ? month.padStart(2, '0') : i18n._(msg`MM`)}
              </Text>
            </Box>
            <Text
              fontSize={14}
              color={colors.textSecondary}
              style={{ marginHorizontal: Spacing.BASE }}
            >
              /
            </Text>
            <Box flex={1} alignItems="flex-start" justifyContent="center">
              <Text
                fontSize={14}
                color={year ? colors.inputText : colors.inputPlaceholder}
              >
                {year || i18n._(msg`YYYY`)}
              </Text>
            </Box>
          </Box>
        </Box>
      </Pressable>
      {(errors.day?.message ||
        errors.month?.message ||
        errors.year?.message) && (
        <Text color={colors.error} style={styles.errorText}>
          {errors.day?.message || errors.month?.message || errors.year?.message}
        </Text>
      )}

      <BirthdayDatePickerModal
        bottomSheetRef={bottomSheetRef}
        selectedDate={selectedDate}
        defaultDate={defaultDate}
        onDateChange={handleDateChange}
        onConfirm={handleConfirm}
      />
    </Box>
  );
};

const styles = StyleSheet.create({
  label: {
    marginBottom: 6,
  },
  errorText: {
    textTransform: 'uppercase',
  },
});
