import { msg } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import Check from '@/assets/icons/Check';
import countriesData from '@/assets/json/countries.json';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { DetailHeader } from '@/components/layout/Header';
import ScreenContainer from '@/components/layout/ScreenContainer';
import { usePreferencesStore } from '@/features/preferences/store';
import { AppLanguage, APP_LANGUAGES } from '@/locale/languages';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

type CountryCode = keyof typeof countriesData;

interface CountryData {
  name: string;
  emoji: string;
  image: string;
  phone: string[];
}

const ChooseLanguageScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { _ } = useLingui();

  const currentLanguage = usePreferencesStore(state => state.language);
  const setLanguage = usePreferencesStore(state => state.setLanguage);

  const [selectedLanguage, setSelectedLanguage] =
    useState<AppLanguage>(currentLanguage);

  useEffect(() => {
    setLanguage(selectedLanguage);
  }, [selectedLanguage, setLanguage]);

  const handleContinue = () => {
    setLanguage(selectedLanguage);
    router.push('/(auth)/phone-number-login');
  };

  const handleLogin = () => {
    router.push('/(auth)/sign-in');
  };

  const renderLanguageItem = (
    language: any,
    selectedLanguage: AppLanguage,
    setSelectedLanguage: (lang: AppLanguage) => void
  ) => {
    const isSelected = selectedLanguage === language.code2;
    const countryData = countriesData[
      language.countryCode as CountryCode
    ] as CountryData;

    return (
      <TouchableOpacity
        key={language.code2}
        onPress={() => setSelectedLanguage(language.code2 as AppLanguage)}
        style={[
          getStyles(colors).languageOption,
          isSelected
            ? getStyles(colors).selectedOption
            : getStyles(colors).unselectedOption,
        ]}
      >
        <Box flexDirection="row" alignItems="center" gap={12}>
          <Text fontSize={20}>{countryData?.emoji || '🏳️'}</Text>
          <Text
            fontSize={FontSize.MEDIUM}
            fontWeight="medium"
            color={colors.text}
          >
            {language.name}
          </Text>
        </Box>

        {isSelected && (
          <Box
            backgroundColor={colors.primaryDark}
            width={20}
            height={20}
            borderRadius={BorderRadius.FULL}
            alignItems="center"
            justifyContent="center"
          >
            <Check size={16} color={colors.accent} />
          </Box>
        )}
      </TouchableOpacity>
    );
  };

  const renderRightHeader = () => (
    <Box onPress={handleLogin}>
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
      <Box flex={1} paddingX={Spacing.PADDING}>
        <Box marginBottom={Spacing.MARGIN * 2}>
          <Text fontSize={32} fontWeight="bold" color={colors.text}>
            <Trans>Choose your language</Trans>
          </Text>
        </Box>

        <Box gap={Spacing.BASE * 2}>
          {APP_LANGUAGES.map(language =>
            renderLanguageItem(language, selectedLanguage, setSelectedLanguage)
          )}
        </Box>
      </Box>

      <Box paddingX={Spacing.PADDING} paddingBottom={Spacing.MARGIN}>
        <Box marginBottom={Spacing.BASE * 2}>
          <Button
            text={_(msg`Continue`)}
            variant="primary"
            onPress={handleContinue}
          />
        </Box>

        <Box alignItems="center" paddingX={Spacing.BASE}>
          <Text
            fontSize={FontSize.BASE}
            color={colors.textSecondary}
            align="center"
          >
            <Trans>
              By creating an account, you agree that you have read and accepted
              our{' '}
              <Text
                fontSize={FontSize.BASE}
                color={colors.primaryDark}
                fontWeight="medium"
                onPress={() => {}}
              >
                Terms of use.
              </Text>
            </Trans>
          </Text>
        </Box>
      </Box>
    </ScreenContainer>
  );
};

const getStyles = (themeColors: any) =>
  StyleSheet.create({
    languageOption: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: Spacing.MARGIN,
      paddingVertical: Spacing.PADDING,
      borderRadius: 100,
      borderWidth: 1,
    },
    selectedOption: {
      backgroundColor: themeColors.accent,
      borderColor: themeColors.accent,
    },
    unselectedOption: {
      backgroundColor: themeColors.surface,
      borderColor: themeColors.border,
    },
  });

export default ChooseLanguageScreen;
