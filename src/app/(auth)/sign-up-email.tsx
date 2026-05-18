import { zodResolver } from '@hookform/resolvers/zod';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import EyeIcon from '@/assets/icons/EyeIcon';
import EyeOffIcon from '@/assets/icons/EyeOffIcon';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import TextField from '@/components/common/TextField';
import { useToast } from '@/components/common/Toast';
import { DetailHeader } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { useRegister } from '@/features/auth/hooks';
import {
  type RegisterInput,
  createRegisterSchema,
} from '@/features/auth/schemas/validation';
import APIManager from '@/managers/APIManager';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

const SignUpEmailScreen = () => {
  const router = useRouter();
  const { i18n } = useLingui();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const registerMutation = useRegister();
  const registerSchema = useMemo(() => createRegisterSchema(i18n), [i18n]);

  const {
    control,
    handleSubmit: handleFormSubmit,
    formState: { errors, isValid },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const getRegisterErrorMessage = (error: unknown): string => {
    if (!APIManager.isAppError(error)) {
      return i18n._(msg`An unexpected error occurred during registration`);
    }

    if (APIManager.isApiError(error)) {
      const errorMessages: Record<string, string> = {
        EMAIL_ALREADY_EXISTS: i18n._(
          msg`An account with this email already exists. Please sign in instead.`
        ),
        PASSWORD_TOO_SHORT: i18n._(
          msg`Password must be at least 6 characters.`
        ),
        PASSWORD_TOO_WEAK: i18n._(
          msg`Password is too weak. Use a mix of letters, numbers and symbols.`
        ),
        INVALID_EMAIL_FORMAT: i18n._(msg`Please enter a valid email address.`),
        TOO_MANY_REGISTRATIONS: i18n._(
          msg`Too many registration attempts. Please try again later.`
        ),
      };

      return (
        errorMessages[error.code] ??
        i18n._(msg`Registration failed. Please try again.`)
      );
    }

    if (error.type === 'NETWORK') {
      return i18n._(msg`Network error. Please check your connection.`);
    }

    return i18n._(msg`An unexpected error occurred. Please try again.`);
  };

  const handleSubmit = async (data: RegisterInput) => {
    try {
      await registerMutation.mutateAsync(data);

      showToast({
        type: 'success',
        title: i18n._(msg`Registration Successful`),
        message: i18n._(msg`Your account has been created successfully.`),
      });
      router.navigate('/(auth)/confirm-otp');
    } catch (error) {
      showToast({
        type: 'error',
        title: i18n._(msg`Registration Failed`),
        message: getRegisterErrorMessage(error),
      });
    }
  };

  const renderRightHeader = () => (
    <Box onPress={() => router.back()}>
      <Text fontSize={FontSize.LARGE} fontWeight="medium" color={colors.text}>
        <Trans>Log in</Trans>
      </Text>
    </Box>
  );

  return (
    <ScreenContainer
      withGradient
      scrollable={false}
      header={<DetailHeader rightContent={renderRightHeader()} />}
    >
      <KeyboardAwareScrollView
        bottomOffset={100}
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <Box flex={1} justifyContent="space-between">
          <Box paddingX={Spacing.PADDING}>
            <Box marginBottom={Spacing.MARGIN}>
              <Text fontSize={32} fontWeight="bold" color={colors.text}>
                <Trans>
                  What is your e-mail address linked to this account? 
                </Trans>
              </Text>
            </Box>
            <TextField
              as={TextField}
              control={control}
              name="email"
              label={i18n._(msg`Email`)}
              placeholder={i18n._(msg`Enter your email`)}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
              error={errors.email?.message}
            />
            <TextField
              as={TextField}
              control={control}
              name="password"
              label={i18n._(msg`Password`)}
              placeholder={i18n._(msg`Enter your password`)}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              textContentType="newPassword"
              error={errors.password?.message}
              right={
                !showPassword ? (
                  <EyeIcon size={20} color={colors.text} />
                ) : (
                  <EyeOffIcon size={20} color={colors.text} />
                )
              }
              onPressIconRight={() => setShowPassword(!showPassword)}
            />

            <TextField
              as={TextField}
              control={control}
              name="confirmPassword"
              label={i18n._(msg`Confirm Password`)}
              placeholder={i18n._(msg`Enter your confirm password`)}
              secureTextEntry={!showConfirmPassword}
              autoCapitalize="none"
              textContentType="newPassword"
              error={errors.confirmPassword?.message}
              right={
                !showConfirmPassword ? (
                  <EyeIcon size={20} color={colors.text} />
                ) : (
                  <EyeOffIcon size={20} color={colors.text} />
                )
              }
              onPressIconRight={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            />
          </Box>

          <Box paddingX={Spacing.PADDING} paddingY={Spacing.MARGIN}>
            <Box marginBottom={Spacing.BASE * 2}>
              <Button
                text={i18n._(msg`Continue`)}
                variant="primary"
                onPress={handleFormSubmit(handleSubmit)}
                loading={registerMutation.isPending}
                disabled={!isValid}
              />
            </Box>

            <Box alignItems="center" paddingX={Spacing.BASE}>
              <Text fontSize={FontSize.BASE} color={colors.text} align="center">
                <Trans>
                  By creating an account, you agree that you have read and
                  accepted our{' '}
                  <Text
                    fontSize={FontSize.BASE}
                    color={colors.primary}
                    fontWeight="medium"
                  >
                    Terms of use.
                  </Text>
                </Trans>
              </Text>
            </Box>
          </Box>
        </Box>
      </KeyboardAwareScrollView>
    </ScreenContainer>
  );
};

export default SignUpEmailScreen;
