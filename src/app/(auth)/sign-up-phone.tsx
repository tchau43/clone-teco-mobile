import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity } from 'react-native';

import ArrowDownIcon from '@/assets/icons/ArrowDownIcon';
import Button from '@/components/common/Button';
import CountryPicker from '@/components/common/CountryPicker';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { DetailHeader } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { useAuthStore } from '@/features/auth/store/authStore';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

interface CountryCode {
  code: string;
  dialCode: string;
  flag: string;
}

const PhoneNumberSignUpScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const { setTokens, setUser } = useAuthStore();
  const [selectedCountry, setSelectedCountry] = useState<CountryCode>({
    code: 'VN',
    dialCode: '+84',
    flag: '🇻🇳',
  });
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  const handleContinue = async () => {
    // FAKE AUTH: Auto-login with fake data
    const fakeAuthData = {
      token: 'fake-access-token-' + Date.now(),
      refreshToken: 'fake-refresh-token-' + Date.now(),
      user: {
        id: 'fake-user-' + Date.now(),
        email: null,
        provider: 'phone',
        socialId: selectedCountry.dialCode + phoneNumber,
        firstName: 'Phone',
        lastName: 'User',
        role: { id: 'role-1', name: 'user' },
        kycStatus: 'incomplete' as const,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    };

    await setTokens(fakeAuthData.token, fakeAuthData.refreshToken);
    setUser(fakeAuthData.user);
    router.replace('/(protected)/(tabs)');
  };

  const renderRightHeader = () => (
    <Box onPress={() => router.back()}>
      <Text fontSize={FontSize.LARGE} fontWeight="medium" color={colors.text}>
        <Trans>Sign up</Trans>
      </Text>
    </Box>
  );

  return (
    <ScreenContainer
      withGradient
      scrollable={false}
      header={<DetailHeader rightContent={renderRightHeader()} />}
    >
      <Box flex={1} paddingX={Spacing.PADDING}>
        <Box marginBottom={Spacing.MARGIN}>
          <Text fontSize={32} fontWeight="bold" color={colors.text}>
            <Trans>Which phone number do you want to use?</Trans>
          </Text>
        </Box>

        <Box marginBottom={Spacing.BASE * 2}>
          <Box flexDirection="row" gap={Spacing.BASE}>
            <TouchableOpacity
              onPress={() => setShowCountryPicker(true)}
              style={[
                styles.countryCard,
                {
                  backgroundColor: colors.card,
                  borderRadius: BorderRadius.FULL,
                  borderWidth: 1,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text fontSize={24}>{selectedCountry.flag}</Text>
              <Text
                fontSize={FontSize.MEDIUM}
                fontWeight="medium"
                color={colors.text}
              >
                {selectedCountry.dialCode}
              </Text>
              <ArrowDownIcon size={12} color={colors.text} />
            </TouchableOpacity>

            <Box
              flex={1}
              style={[
                styles.phoneCard,
                {
                  backgroundColor: colors.card,
                  borderRadius: BorderRadius.FULL,
                  borderWidth: 1,
                  borderColor: colors.border,
                },
              ]}
            >
              <TextInput
                style={[styles.phoneInput, { color: colors.text }]}
                placeholder="12 345 678"
                placeholderTextColor={colors.text}
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
              />
            </Box>
          </Box>
        </Box>

        <Box marginBottom={Spacing.BASE * 3}>
          <Button
            text={i18n._(msg`Continue`)}
            variant="primary"
            onPress={handleContinue}
            disabled={!phoneNumber.trim()}
          />
        </Box>
      </Box>

      <CountryPicker
        isVisible={showCountryPicker}
        onClose={() => setShowCountryPicker(false)}
        onSelectCountry={country => {
          setSelectedCountry(country);
          setShowCountryPicker(false);
        }}
        selectedCountryCode={selectedCountry.code}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  countryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: Spacing.MARGIN,
    paddingVertical: Spacing.PADDING,
  },
  phoneCard: {
    justifyContent: 'center',
    paddingHorizontal: Spacing.MARGIN,
    paddingVertical: Spacing.PADDING,
  },
  phoneInput: {
    fontSize: FontSize.MEDIUM,
  },
});

export default PhoneNumberSignUpScreen;
