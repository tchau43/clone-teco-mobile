import { useTheme } from '@react-navigation/native';
import React, { useState, useCallback, useImperativeHandle } from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';

import { Box } from '@/components/common/Layout';
import type { NumberPadKey } from '@/components/common/NumberKeyboard';
import Text from '@/components/common/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';

export type OTPInputRef = {
  getOTPValue: () => string;
  clearOTP: () => void;
  handleKeyPress: (key: NumberPadKey) => void;
};
interface OTPInputProps {
  numberOfDigits?: number;
  onOTPChange?: (otp: string[]) => void;
  onOTPComplete?: (otp: string) => void;
  onFieldPress?: (index: number) => void;
  ref?: React.RefObject<OTPInputRef>;
  inputStyle?: StyleProp<ViewStyle>;
}

export const OTPInput = React.forwardRef<OTPInputRef, OTPInputProps>(
  (
    {
      numberOfDigits = 4,
      onOTPChange,
      onOTPComplete,
      onFieldPress,
      inputStyle,
    },
    ref
  ) => {
    const { colors } = useTheme();
    const [otp, setOtp] = useState<string[]>(Array(numberOfDigits).fill(''));
    const [activeField, setActiveField] = useState(0);

    const handleKeyPress = useCallback(
      (key: NumberPadKey) => {
        if (activeField < 0) return;

        if (key === 'backspace') {
          if (otp[activeField] !== '') {
            const newOtp = [...otp];
            newOtp[activeField] = '';
            setOtp(newOtp);
            onOTPChange?.(newOtp);
          } else if (activeField > 0) {
            const newOtp = [...otp];
            newOtp[activeField - 1] = '';
            setOtp(newOtp);
            onOTPChange?.(newOtp);
            setActiveField(activeField - 1);
          }
          return;
        }

        if (key >= '0' && key <= '9') {
          const newOtp = [...otp];
          newOtp[activeField] = key;
          setOtp(newOtp);
          onOTPChange?.(newOtp);

          if (activeField < numberOfDigits - 1) {
            setActiveField(activeField + 1);
          }

          if (newOtp.every(digit => digit !== '')) {
            onOTPComplete?.(newOtp.join(''));
          }
        }
      },
      [otp, activeField, numberOfDigits, onOTPChange, onOTPComplete]
    );

    const handleFieldPressLocal = useCallback(
      (index: number) => {
        onFieldPress?.(index);
        const firstEmptyField = otp.findIndex(digit => digit === '');
        const targetField = firstEmptyField !== -1 ? firstEmptyField : index;
        setActiveField(targetField);
      },
      [otp, onFieldPress]
    );

    const getOTPValue = useCallback(() => {
      return otp.join('');
    }, [otp]);

    const clearOTP = useCallback(() => {
      const newOtp = Array(numberOfDigits).fill('');
      setOtp(newOtp);
      onOTPChange?.(newOtp);
      setActiveField(0);
    }, [numberOfDigits, onOTPChange]);

    useImperativeHandle(ref, () => ({
      getOTPValue,
      clearOTP,
      handleKeyPress,
    }));

    return (
      <Box flexDirection="row" gap={12}>
        {otp.map((digit, index) => (
          <Box
            key={index}
            style={[
              styles.otpField,
              inputStyle,
              {
                backgroundColor: colors.background,
                borderColor:
                  activeField === index && activeField >= 0
                    ? colors.primaryDark
                    : colors.border,
                borderWidth: 1,
              },
            ]}
            onPress={() => handleFieldPressLocal(index)}
          >
            <Text
              fontSize={FontSize.LARGE}
              fontWeight="medium"
              color={digit ? colors.text : colors.placeholder}
            >
              {digit || 'X'}
            </Text>
          </Box>
        ))}
      </Box>
    );
  }
);

OTPInput.displayName = 'OTPInput';

const styles = StyleSheet.create({
  otpField: {
    flex: 1,
    height: 60,
    borderRadius: BorderRadius.FULL,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default OTPInput;
