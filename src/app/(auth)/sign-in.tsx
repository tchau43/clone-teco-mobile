import { zodResolver } from '@hookform/resolvers/zod';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, TouchableOpacity, Image } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import LogoIcon from '@/assets/icons/LogoIcon';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import TextField from '@/components/common/TextField';
import { useToast } from '@/components/common/Toast';
import BaseHeader from '@/components/layout/Header/BaseHeader';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { useLogin } from '@/features/auth/hooks';
import {
  type LoginInput,
  createLoginSchema,
} from '@/features/auth/schemas/validation';
import APIManager from '@/managers/APIManager';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';
import { ApiErrorType } from '@/types/api';

const SignInScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const { showToast } = useToast();
  const loginMutation = useLogin();

  const loginSchema = useMemo(() => createLoginSchema(i18n), [i18n]);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const getLoginErrorMessage = (error: unknown): string => {
    if (!APIManager.isAppError(error)) {
      return i18n._(msg`Login failed. Please try again.`);
    }

    if (APIManager.isApiError(error)) {
      const errorMessages: Record<string, string> = {
        EMAIL_NOT_FOUND: i18n._(
          msg`No account found with this email. Please sign up first.`
        ),
        INCORRECT_PASSWORD: i18n._(
          msg`Incorrect email or password. Please try again.`
        ),
        WRONG_AUTH_PROVIDER: i18n._(
          msg`This account uses a different sign-in method.`
        ),
        ACCOUNT_DISABLED: i18n._(
          msg`This account has been disabled. Please contact support.`
        ),
        TOO_MANY_ATTEMPTS: i18n._(
          msg`Too many failed attempts. Please try again later.`
        ),
        ACCOUNT_NOT_VERIFIED: i18n._(
          msg`Your account is not verified. Please verify your email.`
        ),
      };

      return (
        errorMessages[error.code] ??
        i18n._(msg`Login failed. Please try again.`)
      );
    }

    if (error.type === 'NETWORK') {
      return i18n._(msg`Network error. Please check your connection.`);
    }

    return i18n._(msg`An unexpected error occurred. Please try again.`);
  };

  const handleLogin = async (data: LoginInput) => {
    try {
      await loginMutation.mutateAsync(data);

      showToast({
        type: 'success',
        title: i18n._(msg`Welcome back!`),
        message: i18n._(msg`Successfully logged in to your account.`),
      });
    } catch (error) {
      if (
        APIManager.isAppError(error) &&
        APIManager.isApiError(error) &&
        error.code === ApiErrorType.ACCOUNT_NOT_VERIFIED
      ) {
        router.push({
          pathname: '/(auth)/confirm-otp',
          params: {
            email: data.email,
            fromLogin: 'true',
          },
        });
        return;
      }

      showToast({
        type: 'error',
        title: i18n._(msg`Login Failed`),
        message: getLoginErrorMessage(error),
      });
    }
  };

  const handleFaceId = () => {};

  return (
    <ScreenContainer
      withGradient
      scrollable={false}
      header={
        <BaseHeader
          left={
            <Box flexDirection="row" alignItems="center">
              <LogoIcon size={48} color={colors.primaryDark} />
              <Text fontSize={32} fontWeight="bold" color={colors.primaryDark}>
                teko
              </Text>
            </Box>
          }
          marginBottom={Spacing.PADDING}
        />
      }
    >
      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}
        bottomOffset={100}
        keyboardShouldPersistTaps="handled"
      >
        <Box flex={1} paddingX={Spacing.PADDING}>
          <Box marginBottom={Spacing.BASE}>
            <Text fontSize={32} fontWeight="bold" color={colors.text}>
              <Trans>Log in to your account</Trans>
            </Text>
          </Box>
          <Box marginBottom={Spacing.BASE}>
            <Text
              fontSize={FontSize.SMALL}
              color={colors.textDarkest}
              style={{ textTransform: 'uppercase' }}
            >
              <Trans>Welcome back! Please enter your details.</Trans>
            </Text>
          </Box>

          <Box mt={Spacing.BASE}>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <TextField
                  label={i18n._(msg`Enter Phone number or Email`)}
                  value={value}
                  onChangeText={onChange}
                  placeholder={i18n._(msg`Enter phone number or email`)}
                  error={errors.email?.message}
                  autoCapitalize="none"
                  autoComplete="email"
                  keyboardType="email-address"
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, value } }) => (
                <TextField
                  label={i18n._(msg`Password`)}
                  value={value}
                  onChangeText={onChange}
                  placeholder={i18n._(msg`Enter your password`)}
                  error={errors.password?.message}
                  secureTextEntry
                />
              )}
            />
          </Box>
        </Box>
        <Box paddingX={Spacing.PADDING} paddingBottom={Spacing.MARGIN}>
          <Box flex={1} justifyContent="center" alignItems="center" mb={32}>
            <TouchableOpacity
              style={[
                styles.faceIdButton,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
              onPress={handleFaceId}
            >
              <Image
                source={require('@/assets/icons/image.png')}
                style={{ width: 32, height: 32 }}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <Box mt={Spacing.BASE}>
              <Text
                fontSize={FontSize.SMALL}
                fontWeight="normal"
                color={colors.textSecondary}
              >
                <Trans>FACE ID</Trans>
              </Text>
            </Box>
          </Box>
          <Button
            text={i18n._(msg`Log in`)}
            variant="primary"
            onPress={handleSubmit(handleLogin)}
            loading={loginMutation.isPending}
            disabled={!isValid || isSubmitting}
          />
        </Box>
      </KeyboardAwareScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  faceIdButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.PADDING,
    paddingVertical: Spacing.PADDING,
    borderRadius: BorderRadius.LARGE,
    borderWidth: 1,
  },
});

export default SignInScreen;
