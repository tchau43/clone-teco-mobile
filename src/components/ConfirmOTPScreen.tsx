import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React, {
  useState,
  useRef,
  forwardRef,
  useImperativeHandle,
} from 'react';
import { TouchableWithoutFeedback } from 'react-native';

import Button from '@/components/common/Button';
import CountdownButton from '@/components/common/CountdownButton';
import { Box } from '@/components/common/Layout';
import NumberKeyboard, {
  type NumberPadKey,
  type NumberKeyboardRef,
} from '@/components/common/NumberKeyboard';
import { OTPInput, type OTPInputRef } from '@/components/common/OTPInput';
import Text from '@/components/common/Text';
import { Spacing } from '@/theme/spacing';

export type ConfirmOTPRef = {
  clear: () => void;
  getOTP: () => string;
};

export type ConfirmOTPProps = {
  numberOfDigits?: number;
  onConfirm: (otp: string) => Promise<void> | void;
  onResendCode?: () => Promise<void> | void;
  header?: React.ReactNode;
  title?: string;
};

const ConfirmOTPScreen = forwardRef<ConfirmOTPRef, ConfirmOTPProps>(
  function ConfirmOTPScreen({ numberOfDigits = 4, onConfirm, onResendCode, header, title }, ref) {
    const { colors } = useTheme();
    const { i18n } = useLingui();
    const [isLoading, setIsLoading] = useState(false);
    const [otpComplete, setOtpComplete] = useState(false);
    const [otpValue, setOtpValue] = useState<string[]>([]);
    const otpInputRef = useRef<OTPInputRef>(null);
    const keyboardRef = useRef<NumberKeyboardRef>(null);

    useImperativeHandle(
      ref,
      () => ({
        clear: () => {
          otpInputRef.current?.clearOTP();
          setOtpValue([]);
          setOtpComplete(false);
        },
        getOTP: () => otpValue.join(''),
      }),
      [otpValue]
    );

    const handleOTPChange = (otp: string[]) => {
      setOtpValue(otp);
      const isComplete = otp.every(digit => digit !== '');
      setOtpComplete(isComplete);
    };

    const handleOTPComplete = (otp: string) => {};

    const handleFieldPress = () => {
      keyboardRef.current?.show();
    };

    const handleKeyboardClose = () => {
      if (keyboardRef.current?.isVisible()) {
        keyboardRef.current?.hide();
      }
    };

    const handleKeyPress = (key: NumberPadKey) => {
      otpInputRef.current?.handleKeyPress(key);
    };

    const handleContinue = async () => {
      if (otpComplete) {
        setIsLoading(true);
        try {
          await onConfirm(otpValue.join(''));
        } finally {
          setIsLoading(false);
        }
      }
    };

    const handleResendCodeHandler = async () => {
      if (onResendCode) {
        await onResendCode();
      }
    };

    return (
      <>
        {header}
        <Box flex={1}>
          <TouchableWithoutFeedback onPress={handleKeyboardClose}>
            <Box flex={1} px={Spacing.PADDING}>
              <Text fontSize={32} fontWeight="bold" color={colors.text}>
                {title || i18n._(msg`Confirm OTP`)}
              </Text>

              <Box
                justifyContent="center"
                alignItems="center"
                py={Spacing.MARGIN}
              >
                <OTPInput
                  ref={otpInputRef}
                  numberOfDigits={numberOfDigits}
                  onOTPChange={handleOTPChange}
                  onOTPComplete={handleOTPComplete}
                  onFieldPress={handleFieldPress}
                />
              </Box>

              <Box flex={1} />

              <Box mb={Spacing.BASE}>
                <Button
                  text={i18n._(msg`Continue`)}
                  onPress={handleContinue}
                  disabled={!otpComplete}
                  loading={isLoading}
                  variant="primary"
                />
              </Box>

              <CountdownButton onResendPress={handleResendCodeHandler} />
            </Box>
          </TouchableWithoutFeedback>

          <TouchableWithoutFeedback onPress={handleKeyboardClose}>
            <Box px={Spacing.PADDING} pb={Spacing.PADDING}></Box>
          </TouchableWithoutFeedback>

          <NumberKeyboard ref={keyboardRef} onKeyPress={handleKeyPress} />
        </Box>
      </>
    );
  }
);

export default ConfirmOTPScreen;
