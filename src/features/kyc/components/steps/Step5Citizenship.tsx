import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import React, { useState, useEffect, useMemo } from 'react';
import { StyleSheet, FlatList } from 'react-native';

import countriesData from '@/assets/json/countries.json';
import Button from '@/components/common/Button';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import TextField from '@/components/common/TextField';
import { brandColors } from '@/theme/colors';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

import { useKYCStore } from '../../store';
import type { ValidationError, Country } from '../../types';
import { validateCitizenship } from '../../utils/validation';



interface Step5CitizenshipProps {
  onContinue: () => void;
  onBack: () => void;
  onSubmit?: () => void;
}

export const Step5Citizenship: React.FC<Step5CitizenshipProps> = ({
  onContinue,
  onBack,
  onSubmit,
}) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const { kycData, setCitizenshipInfo } = useKYCStore();

  const [searchText, setSearchText] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(
    kycData.citizenshipInfo.countryName || ''
  );
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isValid, setIsValid] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  // Transform countries data to our format
  const countries = useMemo(() => {
    const countryList: Country[] = [];
    Object.entries(countriesData as any).forEach(([code, data]) => {
      countryList.push({
        name: (data as any).name,
        code: code,
        flag: (data as any).emoji || '🏳️',
      });
    });
    return countryList.sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  // Filter countries based on search
  const filteredCountries = useMemo(() => {
    if (!searchText) {
      // Show popular countries first
      const popularCountries = [
        'United States',
        'United Kingdom',
        'Vietnam',
        'Singapore',
        'Japan',
        'China',
        'Australia',
        'Canada',
        'Germany',
        'France',
      ];
      const popular = countries.filter(c => popularCountries.includes(c.name));
      const rest = countries.filter(c => !popularCountries.includes(c.name));
      return [...popular, ...rest];
    }
    return countries.filter(country =>
      country.name.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [searchText, countries]);

  // Validate form whenever selection changes
  useEffect(() => {
    const validation = validateCitizenship(i18n, selectedCountry);
    setErrors(validation.errors);
    setIsValid(validation.isValid);

    // Update store with valid data
    if (validation.isValid && selectedCountry) {
      const country = countries.find(c => c.name === selectedCountry);
      if (country) {
        setCitizenshipInfo({
          country: selectedCountry,
          countryCode: country.code,
          countryName: selectedCountry,
        });
      }
    }
  }, [selectedCountry, countries, setCitizenshipInfo]);

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country.name);
    setShowDropdown(false);
    setSearchText(country.name);
  };

  const handleSearchChange = (text: string) => {
    setSearchText(text);
    setShowDropdown(true);
    if (!text) {
      setSelectedCountry('');
    }
  };

  const handleTextFieldFocus = () => {
    setShowDropdown(true);
  };

  const getFieldError = (): string | undefined => {
    const error = errors.find(e => e.field === 'country');
    return error?.message;
  };

  const renderCountryItem = ({ item }: { item: Country }) => (
    <Box
      p={Spacing.PADDING}
      borderBottomWidth={1}
      borderColor={colors.border}
      onPress={() => handleCountrySelect(item)}
      style={styles.countryItem}
    >
      <Box flexDirection="row" alignItems="center">
        <Box mr={Spacing.MARGIN}>
          <Text fontSize={FontSize.EXTRA_LARGE}>{item.flag}</Text>
        </Box>
        <Box flex={1}>
          <Text fontSize={FontSize.LARGE} color={colors.text}>
            {item.name}
          </Text>
        </Box>
        {selectedCountry === item.name && (
          <Text color={brandColors.darkGreen} fontSize={FontSize.LARGE}>
            ✓
          </Text>
        )}
      </Box>
    </Box>
  );

  const isSubmit = onSubmit ? true : false;

  return (
    <Box style={styles.container}>
      {/* Header with Progress Indicator */}
      <Box px={Spacing.PADDING}>
        <Box flexDirection="row" alignItems="center" mb={16}>
          <Box width={40} height={40} mr={16}>
            {/* Logo placeholder - using a simple green circle for now */}
            <Box
              width={40}
              height={40}
              borderRadius={20}
              backgroundColor={brandColors.darkGreen}
              alignItems="center"
              justifyContent="center"
            >
              <Text color={brandColors.white} fontWeight="bold" fontSize={18}>
                T
              </Text>
            </Box>
          </Box>

          <Box flex={1}>
            <Box mb={4}>
              <Text fontSize={FontSize.SMALL} color="#666666">
                <Trans>TELL US ABOUT YOURSELF</Trans>
              </Text>
            </Box>
            <Text fontSize={FontSize.TITLE_LARGE} color={colors.text}>
              <Trans>Where are you a citizen?</Trans>
            </Text>
          </Box>
        </Box>

        {/* Progress Bar */}
        <Box flexDirection="row" alignItems="center" mb={32}>
          {[1, 2, 3, 4, 5].map(step => (
            <Box
              key={step}
              width={32}
              height={4}
              borderRadius={4}
              backgroundColor={
                step <= 5 ? brandColors.darkGreen : `${brandColors.darkGreen}26`
              }
              mr={step < 5 ? 8 : 0}
            />
          ))}
        </Box>
      </Box>

      {/* Form Fields */}
      <Box px={Spacing.PADDING} flex={1}>
        <TextField
          label={i18n._(msg`Citizen`)}
          value={searchText || selectedCountry}
          onChangeText={handleSearchChange}
          onFocus={handleTextFieldFocus}
          placeholder={i18n._(msg`Select your country`)}
          error={getFieldError()}
          autoCapitalize="words"
        />

        {/* Country Dropdown */}
        {showDropdown && (
          <Box
            maxHeight={300}
            borderRadius={Spacing.RADIUS}
            backgroundColor={colors.card}
            mt={4}
            style={{
              shadowColor: '#000',
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <FlatList
              data={filteredCountries}
              renderItem={renderCountryItem}
              keyExtractor={item => item.code}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            />
          </Box>
        )}

        {/* Selected Country Display */}
        {selectedCountry && (
          <Box mt={Spacing.MARGIN}>
            <Text fontSize={FontSize.SMALL} color={colors.textSecondary}>
              <Trans>Selected country:</Trans>
            </Text>
            <Box
              flexDirection="row"
              alignItems="center"
              mt={Spacing.MARGIN / 2}
              p={Spacing.PADDING}
              borderRadius={Spacing.RADIUS}
              backgroundColor={`${brandColors.green}20`}
            >
              <Box mr={Spacing.MARGIN}>
                <Text fontSize={FontSize.EXTRA_LARGE}>
                  {countries.find(c => c.name === selectedCountry)?.flag}
                </Text>
              </Box>
              <Text
                fontSize={FontSize.LARGE}
                color={brandColors.darkGreen}
                fontWeight="medium"
              >
                {selectedCountry}
              </Text>
            </Box>
          </Box>
        )}

        {/* Privacy Notice */}
        <Box mt={Spacing.MARGIN * 2}>
          <Text fontSize={FontSize.SMALL} color={colors.textSecondary}>
            <Trans>
              Select your country of citizenship. This information is required
              for regulatory compliance and tax reporting purposes.
            </Trans>
          </Text>
        </Box>
      </Box>

      {/* Navigation Buttons */}
      <Box
        px={Spacing.PADDING}
        pb={Spacing.PADDING}
        pt={Spacing.PADDING}
        backgroundColor={colors.card}
      >
        <Button
          text={isSubmit ? i18n._(msg`Submit`) : i18n._(msg`Continue`)}
          variant="primary"
          onPress={isSubmit ? onSubmit : onContinue}
          disabled={!isValid}
        />
      </Box>
    </Box>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FFF0',
  },
  countryItem: {
    backgroundColor: 'transparent',
  },
});

export default Step5Citizenship;
