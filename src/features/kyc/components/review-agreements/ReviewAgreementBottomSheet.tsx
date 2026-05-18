import { BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { useTheme } from '@react-navigation/native';
import React, { useCallback, useMemo } from 'react';
import { StyleSheet, Pressable, type TextStyle } from 'react-native';
import Markdown from 'react-native-markdown-display';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import CloseIcon from '@/assets/icons/CloseIcon';
import Button from '@/components/common/Button';
import Checkbox from '@/components/common/Checkbox';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { Spacing } from '@/theme/spacing';

export interface ReviewAgreementBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheetModal | null>;
  sectionTitle?: string;
  title: string;
  content: string | React.ReactNode;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  onConfirm?: () => void;
  confirmButtonText?: string;
  showCheckbox?: boolean;
}

export const ReviewAgreementBottomSheet: React.FC<
  ReviewAgreementBottomSheetProps
> = ({
  bottomSheetRef,
  sectionTitle,
  title,
  content,
  checked = false,
  onCheckedChange,
  onConfirm,
  confirmButtonText = 'Agree & Continue',
  showCheckbox = false,
}) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const handleCloseBottomSheet = useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, [bottomSheetRef]);

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
    handleCloseBottomSheet();
  };

  const snapPoints = React.useMemo(() => ['100%'], []);

  const markdownStyles = useMemo(
    () =>
      ({
        body: {
          fontSize: 16,
          color: colors.text,
          lineHeight: 24,
        },
        paragraph: {
          marginBottom: Spacing.BASE,
        },
        heading2: {
          fontSize: 18,
          fontWeight: 'bold',
          color: colors.text,
          marginTop: Spacing.PADDING,
          marginBottom: Spacing.BASE,
        },
        listItem: {
          marginBottom: Spacing.BASE,
          paddingLeft: Spacing.BASE * 2,
          marginLeft: Spacing.BASE,
        },
        bullet_list: {
          marginLeft: Spacing.BASE,
          marginBottom: Spacing.BASE,
          paddingLeft: Spacing.BASE,
        },
        ordered_list: {
          marginLeft: Spacing.BASE,
          marginBottom: Spacing.BASE,
          paddingLeft: Spacing.BASE,
        },
        bullet_list_icon: {
          marginLeft: -Spacing.BASE * 2,
          marginRight: Spacing.BASE,
        },
        text: {
          color: colors.text,
        },
        strong: {
          fontWeight: '600' as TextStyle['fontWeight'],
          color: colors.primaryDark || colors.text,
        },
      }) as const,
    [colors]
  );

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      enablePanDownToClose
      enableDismissOnClose
      topInset={insets.top}
      backgroundStyle={{ backgroundColor: colors.card }}
      handleIndicatorStyle={{ display: 'none' }}
      backdropComponent={({ style }) => (
        <Pressable
          style={[style, styles.backdrop]}
          onPress={handleCloseBottomSheet}
        />
      )}
    >
      <Box
        px={Spacing.PADDING}
        pt={Spacing.PADDING}
        pb={Spacing.BASE}
        flexDirection="row"
        alignItems="flex-start"
        justifyContent="space-between"
      >
        <Box flex={1}>
          {sectionTitle && (
            <Text
              fontSize={12}
              color="#282E2D"
              style={{ marginBottom: 4, textTransform: 'uppercase' }}
            >
              {sectionTitle}
            </Text>
          )}
          <Text
            fontSize={32}
            fontWeight="medium"
            color={colors.text}
            style={{ lineHeight: 40 }}
          >
            {title}
          </Text>
        </Box>
        <Box
          width={48}
          height={48}
          borderRadius={24}
          backgroundColor={colors.border}
          alignItems="center"
          justifyContent="center"
          onPress={handleCloseBottomSheet}
        >
          <CloseIcon size={20} color="#000000" />
        </Box>
      </Box>

      <BottomSheetScrollView
        contentContainerStyle={[
          styles.bottomSheetContent,
          { paddingBottom: insets.bottom + Spacing.PADDING },
        ]}
        showsVerticalScrollIndicator={true}
      >
        <Box px={Spacing.PADDING}>
          {typeof content === 'string' ? (
            <Markdown style={markdownStyles}>{content}</Markdown>
          ) : (
            <Box mb={Spacing.PADDING}>{content}</Box>
          )}

          {showCheckbox && onCheckedChange && (
            <Box mb={Spacing.PADDING}>
              <Checkbox checked={checked} onPress={onCheckedChange}>
                <Text fontSize={16} color={colors.text}>
                  I have read and agree to the terms above
                </Text>
              </Checkbox>
            </Box>
          )}
        </Box>
      </BottomSheetScrollView>

      <Box px={Spacing.PADDING} py={Spacing.PADDING} pt={Spacing.BASE}>
        <Button
          text={confirmButtonText}
          variant="primary"
          onPress={handleConfirm}
          disabled={showCheckbox && !checked}
        />
      </Box>
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  bottomSheetContent: {
    flexGrow: 1,
  },
});

export default ReviewAgreementBottomSheet;
