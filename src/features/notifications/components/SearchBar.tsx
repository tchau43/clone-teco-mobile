import { Feather } from '@expo/vector-icons';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useRef, useEffect } from 'react';
import { TextInput, StyleSheet, Pressable, Keyboard } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { Spacing } from '@/theme/spacing';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  showCancel?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder,
  autoFocus = true,
  showCancel = true,
}) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const finalPlaceholder = placeholder || i18n._(msg`Search`);
  const router = useRouter();
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (autoFocus) {
      const timeout = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [autoFocus]);

  const handleClear = () => {
    onChangeText('');
    inputRef.current?.focus();
  };

  const handleCancel = () => {
    Keyboard.dismiss();
    router.back();
  };

  return (
    <Box
      flexDirection="row"
      alignItems="center"
      px={Spacing.PADDING}
      py={Spacing.BASE}
    >
      <Box
        flex={1}
        flexDirection="row"
        alignItems="center"
        bgColor="transparent"
        borderRadius={BorderRadius.FULL}
        borderWidth={1}
        borderColor={colors.primaryDark}
        px={Spacing.GAP}
        h={48}
      >
        <TextInput
          ref={inputRef}
          style={[styles.input, { color: colors.text }]}
          value={value}
          onChangeText={onChangeText}
          placeholder={finalPlaceholder}
          placeholderTextColor={colors.onSecondary}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
          accessibilityLabel={i18n._(msg`Search notifications`)}
          accessibilityHint={i18n._(
            msg`Type to filter notifications by title or content`
          )}
          accessibilityRole="search"
        />
        {value.length > 0 && (
          <Pressable
            onPress={handleClear}
            hitSlop={8}
            accessibilityLabel={i18n._(msg`Clear search`)}
            accessibilityRole="button"
          >
            <Feather name="x-circle" size={18} color={colors.textTertiary} />
          </Pressable>
        )}
      </Box>
      {showCancel && (
        <Pressable
          onPress={handleCancel}
          style={styles.cancelButton}
          accessibilityLabel={i18n._(msg`Cancel search`)}
          accessibilityRole="button"
        >
          <Text color={colors.primary} fontSize={15}>
            {i18n._(msg`Cancel`)}
          </Text>
        </Pressable>
      )}
    </Box>
  );
};

const styles = StyleSheet.create({
  input: {
    flex: 1,
    fontSize: 15,
    marginLeft: 8,
    marginRight: 8,
    paddingVertical: 0,
  },
  cancelButton: {
    marginLeft: 12,
    paddingVertical: 8,
  },
});
