import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { DatePicker } from '@quidone/react-native-wheel-picker';
import { useTheme } from '@react-navigation/native';
import React, { useCallback } from 'react';
import { StyleSheet, View, Pressable } from 'react-native';

import Button from '@/components/common/Button';
import { Spacing } from '@/theme/spacing';


type BirthdayDatePickerModalProps = {
  bottomSheetRef: React.RefObject<BottomSheetModal | null>;
  selectedDate: string;
  defaultDate: string;
  onDateChange: (date: string) => void;
  onConfirm: () => void;
};

export const BirthdayDatePickerModal: React.FC<
  BirthdayDatePickerModalProps
> = ({
  bottomSheetRef,
  selectedDate,
  defaultDate,
  onDateChange,
  onConfirm,
}) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();

  const handleDateChange = ({ date }: { date: string }) => {
    onDateChange(date);
  };

  const handleCloseBottomSheet = useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, [bottomSheetRef]);

  const handleConfirm = () => {
    onConfirm();
  };

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      enablePanDownToClose
      enableDismissOnClose
      backgroundStyle={{ backgroundColor: colors.card || '#FFFFFF' }}
      handleIndicatorStyle={{ display: 'none' }}
      backdropComponent={({ style }) => (
        <Pressable
          style={[style, styles.backdrop]}
          onPress={handleCloseBottomSheet}
        />
      )}
    >
      <BottomSheetView style={styles.bottomSheetContent}>
        <View style={styles.pickerContainer}>
          <View style={styles.datePickerWrapper}>
            <DatePicker
              date={selectedDate || defaultDate}
              onDateChanged={handleDateChange}
              itemHeight={50}
              visibleItemCount={5}
            />
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <Button
            text={i18n._(msg`Confirm`)}
            variant="primary"
            onPress={handleConfirm}
          />
        </View>
      </BottomSheetView>
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  bottomSheetContent: {
    flex: 1,
    paddingBottom: Spacing.PADDING * 2,
  },
  pickerContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    paddingHorizontal: 0,
  },
  datePickerWrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.BASE,
  },
  buttonContainer: {
    paddingHorizontal: Spacing.PADDING,
  },
});
