import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetTextInput,
} from '@gorhom/bottom-sheet';
import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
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

import countriesData from '@/assets/json/countries.json';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

export interface Country {
  name: string;
  emoji: string;
  phone: string[];
  iso: {
    'alpha-2': string;
    'alpha-3': string;
  };
}

export interface CountryPickerRef {
  open: () => void;
  close: () => void;
  isVisible: boolean;
}

export interface CountryPickerProps {
  isVisible?: boolean;
  onClose?: () => void;
  onSelectCountry: (country: {
    code: string;
    dialCode: string;
    flag: string;
  }) => void;
  selectedCountryCode?: string;
}

const CountryPicker = React.forwardRef<CountryPickerRef, CountryPickerProps>(
  ({ isVisible, onClose, onSelectCountry, selectedCountryCode }, ref) => {
    const { colors } = useTheme();
    const { i18n } = useLingui();
    const insets = useSafeAreaInsets();
    const bottomSheetRef = useRef<BottomSheet>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [isLocalVisible, setIsLocalVisible] = useState(false);

    const countries = useMemo(() => {
      const data = countriesData as Record<string, Country>;
      return Object.entries(data)
        .map(([code, country]) => ({
          code,
          name: country.name,
          flag: country.emoji,
          dialCode: country.phone[0] || '',
        }))
        .filter(country => country.dialCode && country.dialCode !== '+')
        .sort((a, b) => a.name.localeCompare(b.name));
    }, []);

    const filteredCountries = useMemo(() => {
      if (!searchQuery.trim()) return countries;

      const query = searchQuery.toLowerCase();
      return countries.filter(
        country =>
          country.name.toLowerCase().includes(query) ||
          country.dialCode.includes(query) ||
          country.code.toLowerCase().includes(query)
      );
    }, [countries, searchQuery]);

    const snapPoints = useMemo(() => ['75%'], []);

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

    const handleSelectCountry = (country: {
      code: string;
      dialCode: string;
      flag: string;
    }) => {
      onSelectCountry(country);
      setSearchQuery('');
      bottomSheetRef.current?.close();
    };

    const handleSheetChanges = useCallback(
      (index: number) => {
        if (index === -1) {
          setIsLocalVisible(false);
          setSearchQuery('');
          onClose?.();
        }
      },
      [onClose]
    );

    const renderCountryItem = ({
      item,
    }: {
      item: { code: string; name: string; flag: string; dialCode: string };
    }) => {
      const isSelected = selectedCountryCode === item.code;

      return (
        <Pressable
          onPress={() => handleSelectCountry(item)}
          style={[
            styles.countryItem,
            isSelected && styles.selectedCountryItem,
            { backgroundColor: isSelected ? colors.surface : colors.surface },
          ]}
        >
          <Box flexDirection="row" alignItems="center" gap={12} flex={1}>
            <Text fontSize={24}>{item.flag}</Text>
            <Text
              fontSize={FontSize.MEDIUM}
              color={colors.text}
              style={styles.countryName}
            >
              {item.name}
            </Text>
          </Box>
          <Text
            fontSize={FontSize.MEDIUM}
            fontWeight="medium"
            color={isSelected ? colors.primaryDark : colors.textSecondary}
          >
            {item.dialCode}
          </Text>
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
          marginBottom={Spacing.BASE * 2}
          paddingX={Spacing.PADDING}
          backgroundColor={colors.surface}
        >
          <Text fontSize={20} fontWeight="bold" color={colors.text}>
            <Trans>Select Country</Trans>
          </Text>
        </Box>

        <Box
          marginBottom={Spacing.BASE * 2}
          paddingX={Spacing.PADDING}
          backgroundColor={colors.surface}
        >
          <BottomSheetTextInput
            style={[
              styles.searchInput,
              {
                backgroundColor: colors.surface,
                color: colors.inputText,
              },
            ]}
            placeholder={i18n._(msg`Search country...`)}
            placeholderTextColor={colors.inputPlaceholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </Box>

        <BottomSheetFlatList
          data={filteredCountries}
          renderItem={renderCountryItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Box
              paddingX={Spacing.PADDING}
              paddingY={Spacing.MARGIN}
              backgroundColor={colors.surface}
            >
              <Text
                fontSize={FontSize.MEDIUM}
                color={colors.textSecondary}
                align="center"
              >
                <Trans>No countries found</Trans>
              </Text>
            </Box>
          }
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

CountryPicker.displayName = 'CountryPicker';

const getStyles = () =>
  StyleSheet.create({
    bottomSheetBackground: {
      borderTopLeftRadius: BorderRadius.LARGE,
      borderTopRightRadius: BorderRadius.LARGE,
    },
    handleIndicator: {
      width: 40,
      height: 4,
    },
    contentContainer: {
      flex: 1,
    },
    searchInput: {
      borderRadius: BorderRadius.LARGE,
      paddingHorizontal: 16,
      paddingVertical: 12,
      fontSize: FontSize.MEDIUM,
      fontFamily: 'HelveticaNeue-Regular',
    },
    listContent: {
      paddingHorizontal: Spacing.PADDING,
      paddingBottom: Spacing.PADDING,
      flexGrow: 1,
    },
    countryItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 12,
      paddingHorizontal: 12,
      borderRadius: BorderRadius.MEDIUM,
      marginBottom: Spacing.BASE,
    },
    selectedCountryItem: {},
    countryName: {
      flex: 1,
    },
  });

const styles = getStyles();

export default CountryPicker;
