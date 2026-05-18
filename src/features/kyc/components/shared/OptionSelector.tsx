import type { MessageDescriptor } from '@lingui/core';
import { useLingui } from '@lingui/react';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { TouchableOpacity } from 'react-native';

import Check from '@/assets/icons/Check';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';



export type Option = {
  value: string;
  label: string | MessageDescriptor;
};

type OptionSelectorProps = {
  options: Option[];
  selectedValue: string;
  onSelect: (value: string) => void;
  helperText?: React.ReactNode;
};

export const OptionSelector: React.FC<OptionSelectorProps> = ({
  options,
  selectedValue,
  onSelect,
  helperText = <Trans>Select only one</Trans>,
}) => {
  const { colors } = useTheme();
  const i18n = useLingui();

  return (
    <Box>
      {helperText && (
        <Text
          fontSize={13}
          color={colors.textSecondary}
          style={{ marginBottom: 12 }}
        >
          {helperText}
        </Text>
      )}
      <Box gap={12}>
        {options.map(option => (
          <TouchableOpacity
            key={option.value}
            onPress={() => onSelect(option.value)}
            activeOpacity={0.7}
          >
            <Box
              p={16}
              borderRadius={999}
              borderWidth={1}
              borderColor={
                selectedValue === option.value ? colors.accent : colors.border
              }
              backgroundColor={
                selectedValue === option.value ? colors.accent : 'transparent'
              }
            >
              <Box flexDirection="row" alignItems="center">
                <Box
                  width={20}
                  height={20}
                  borderRadius={10}
                  backgroundColor={
                    selectedValue === option.value
                      ? colors.primaryDark
                      : 'transparent'
                  }
                  borderWidth={1}
                  borderColor={
                    selectedValue === option.value
                      ? colors.primaryDark
                      : colors.textSecondary
                  }
                  alignItems="center"
                  justifyContent="center"
                  mr={12}
                >
                  {selectedValue === option.value && (
                    <Check size={12} color={colors.textOnPrimary} />
                  )}
                </Box>
                <Text
                  fontSize={16}
                  color={colors.text}
                  style={{
                    fontWeight: selectedValue === option.value ? '600' : '400',
                  }}
                >
                  {typeof option.label === 'string'
                    ? option.label
                    : i18n._(option.label)}
                </Text>
              </Box>
            </Box>
          </TouchableOpacity>
        ))}
      </Box>
    </Box>
  );
};
