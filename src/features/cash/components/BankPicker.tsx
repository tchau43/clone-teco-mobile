import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetFlatList,
} from '@gorhom/bottom-sheet';
import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import React, {
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

export type BankOption = {
  id: string;
  name: string;
};

const BANK_OPTIONS: BankOption[] = [
  { id: 'vcb', name: 'Vietcombank' },
  { id: 'tcb', name: 'Techcombank' },
  { id: 'mb', name: 'MB Bank' },
  { id: 'bidv', name: 'BIDV' },
  { id: 'vib', name: 'VIB' },
  { id: 'acb', name: 'ACB' },
  { id: 'sacombank', name: 'Sacombank' },
  { id: 'vpbank', name: 'VPBank' },
  { id: 'tc bank', name: 'TCBank' },
  { id: 'cake', name: 'Cake by VPBank' },
  { id: 'oceanking', name: 'OceanBank' },
  { id: 'scb', name: 'SCB' },
  { id: 'eximbank', name: 'Eximbank' },
  { id: 'namabank', name: 'Nam A Bank' },
  { id: 'shb', name: 'SHB' },
  { id: 'mbbank', name: 'MBBank' },
];

export interface BankPickerRef {
  open: () => void;
  close: () => void;
  isVisible: boolean;
}

export interface BankPickerProps {
  isVisible?: boolean;
  onClose?: () => void;
  onSelectBank: (bank: BankOption) => void;
  selectedBankId?: string;
}

const BankPicker = React.forwardRef<BankPickerRef, BankPickerProps>(
  ({ isVisible, onClose, onSelectBank, selectedBankId }, ref) => {
    const { colors } = useTheme();
    const insets = useSafeAreaInsets();
    const bottomSheetRef = useRef<BottomSheet>(null);
    const [isLocalVisible, setIsLocalVisible] = useState(false);

    const snapPoints = useMemo(() => ['70%'], []);

    useImperativeHandle(
      ref,
      () => ({
        open: () => {
          setIsLocalVisible(true);
          bottomSheetRef.current?.snapToIndex(0);
        },
        close: () => {
          setIsLocalVisible(false);
          bottomSheetRef.current?.close();
        },
        get isVisible() {
          return isVisible !== undefined ? isVisible : isLocalVisible;
        },
      }),
      [isVisible, isLocalVisible]
    );

    useEffect(() => {
      const shouldShow = isVisible !== undefined ? isVisible : isLocalVisible;
      if (shouldShow) {
        bottomSheetRef.current?.snapToIndex(0);
      } else {
        bottomSheetRef.current?.close();
      }
    }, [isVisible, isLocalVisible]);

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          opacity={0.5}
        />
      ),
      []
    );

    const handleSelectBank = (bank: BankOption) => {
      onSelectBank(bank);
      bottomSheetRef.current?.close();
    };

    const handleSheetChanges = useCallback(
      (index: number) => {
        if (index === -1) {
          setIsLocalVisible(false);
          onClose?.();
        }
      },
      [onClose]
    );

    const renderBankItem = ({ item }: { item: BankOption }) => {
      const isSelected = selectedBankId === item.id;

      return (
        <Pressable
          onPress={() => handleSelectBank(item)}
          style={({ pressed }) => [
            styles.bankItem,
            {
              backgroundColor: pressed
                ? colors.surfaceSecondary
                : colors.surface,
            },
          ]}
        >
          <Box
            flexDirection="row"
            alignItems="center"
            justifyContent="space-between"
            flex={1}
          >
            <Text
              fontSize={FontSize.MEDIUM}
              color={isSelected ? colors.primary : colors.text}
              fontWeight={isSelected ? 'medium' : 'normal'}
            >
              {item.name}
            </Text>
            {isSelected && (
              <Box
                width={20}
                height={20}
                borderRadius={10}
                bgColor={colors.primary}
                alignItems="center"
                justifyContent="center"
              >
                <Text fontSize={12} color="white">
                  ✓
                </Text>
              </Box>
            )}
          </Box>
        </Pressable>
      );
    };

    return (
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        onChange={handleSheetChanges}
        topInset={insets.top}
        containerStyle={{ zIndex: 9999 }}
        backgroundStyle={[
          styles.bottomSheetBackground,
          { backgroundColor: colors.background },
        ]}
        handleIndicatorStyle={[
          styles.handleIndicator,
          { backgroundColor: colors.tabInactive },
        ]}
      >
        <Box
          mb={Spacing.BASE * 2}
          px={Spacing.PADDING}
          bgColor={colors.surface}
        >
          <Text fontSize={20} fontWeight="bold" color={colors.text}>
            <Trans>Select Bank</Trans>
          </Text>
        </Box>

        <BottomSheetFlatList
          data={BANK_OPTIONS}
          renderItem={renderBankItem}
          contentContainerStyle={styles.listContent}
          enableOverScroll={false}
          scrollEventThrottle={16}
          removeClippedSubviews={true}
          maxToRenderPerBatch={10}
          updateCellsBatchingPeriod={50}
          initialNumToRender={15}
          windowSize={10}
          style={{ flex: 1 }}
        />
      </BottomSheet>
    );
  }
);

BankPicker.displayName = 'BankPicker';

const styles = StyleSheet.create({
  bottomSheetBackground: {
    borderTopLeftRadius: BorderRadius.LARGE,
    borderTopRightRadius: BorderRadius.LARGE,
  },
  handleIndicator: {
    width: 40,
    height: 4,
  },
  listContent: {
    paddingHorizontal: Spacing.PADDING,
    paddingBottom: Spacing.PADDING,
    flexGrow: 1,
  },
  bankItem: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: BorderRadius.MEDIUM,
    marginBottom: Spacing.BASE,
  },
});

export default BankPicker;
