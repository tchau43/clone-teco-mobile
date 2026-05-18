import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import isEmpty from 'lodash/isEmpty';
import React, { forwardRef, memo, useEffect, useRef, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { StyleSheet, TextInput } from 'react-native';
import { mask as rnmtMask, unMask as rnmtUnMask } from 'react-native-mask-text';

import Box from '@/components/common/Layout';
import Text, { getFontFamily } from '@/components/common/Text';
import type { TextFieldProps } from '@/components/common/TextField/types';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

const TextField = forwardRef<any, TextFieldProps>(
  (
    {
      label,
      error,
      hint,
      left,
      right,
      onChange,
      inputStyle,
      editable = true,
      disabled = false,
      onFocus: onFocusProp,
      onBlur: onBlurProp,
      onLayout: onLayoutProp,
      isOptional,
      onPressIconRight,
      onPressIconLeft,
      innerInputWrapper,
      inputErrorStyle,
      containerStyle,
      value,
      mask,
      borderBottomColor,
      iconRightStyle,
      labelColor,
      useBottomSheetInput,
      toolTip,
      toolTipStyle,
      onPressToolTip,
      ...props
    },
    ref
  ) => {
    const { colors } = useTheme();
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const [placeholder, setPlaceholder] = useState<string>('');
    const InputComponent = useBottomSheetInput
      ? BottomSheetTextInput
      : TextInput;

    const handleOnChangeText = (text: string) => {
      if (typeof onChange === 'function') {
        onChange(text, mask ? rnmtUnMask(text, mask.type) : undefined);
      }
      if (typeof props.onChangeText === 'function') {
        props.onChangeText(text);
      }
    };

    const onFocus = () => {
      onFocusProp?.();
      setIsFocused(true);
    };

    const onBlur = () => {
      onBlurProp?.();
      setIsFocused(false);
    };

    const onLayout = (e: LayoutChangeEvent) => {
      onLayoutProp?.(e);
    };
    const placeholderTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
      undefined
    );

    const displayedValue =
      mask && value
        ? rnmtMask(value, mask.pattern, mask.type, mask.options)
        : value?.toString();

    useEffect(() => {
      if (!isFocused) {
        const placeholderProp = props.placeholder;
        if (placeholderProp) {
          placeholderTimer.current = setTimeout(
            () => setPlaceholder(placeholderProp),
            50
          );
        }
      } else {
        setPlaceholder('');
      }

      return () => {
        if (placeholderTimer.current) {
          clearTimeout(placeholderTimer.current);
        }
      };
    }, [isFocused, label, props.placeholder]);

    return (
      <Box
        mb={16}
        opacity={disabled ? 0.7 : 1}
        style={[styles.inputContainerStyle, containerStyle]}
      >
        <Box flexDirection={'row'} alignItems="center" ml={Spacing.PADDING}>
          <Box flexDirection={'row'} alignItems="center">
            <Text
              color={
                labelColor
                  ? labelColor
                  : disabled
                    ? colors.borderLight
                    : colors.text
              }
              style={{ fontSize: 13 }}
            >
              {label}
            </Text>
            {!isOptional && (
              <Text
                color={colors.error}
                style={{
                  transform: [{ translateY: 2 }],
                }}
                fontSize={20}
              >
                {'*'}
              </Text>
            )}
            {isOptional && (
              <Text
                color={disabled ? colors.borderLight : colors.text}
                style={{ fontSize: 13 }}
              >
                <Trans>(optional)</Trans>
              </Text>
            )}
          </Box>
          {toolTip && (
            <Box onPress={onPressToolTip} style={toolTipStyle}>
              {React.isValidElement(toolTip)
                ? toolTip
                : React.createElement(toolTip)}
            </Box>
          )}
        </Box>
        <Box
          flexDirection={'row'}
          alignItems={'center'}
          justifyContent={'space-between'}
          w={'100%'}
          mt={isOptional ? 6 : 0}
          mb={12}
          style={[
            styles.containerInput,
            {
              borderColor: error
                ? colors.error
                : isFocused
                  ? colors.inputBorderFocus
                  : colors.inputBorder,
            },
            innerInputWrapper,
          ]}
        >
          {left && (
            <Box onPress={onPressIconLeft}>
              {React.isValidElement(left) ? left : React.createElement(left)}
            </Box>
          )}

          <InputComponent
            {...props}
            ref={ref}
            autoCorrect={false}
            selectionColor={props?.selectionColor}
            placeholderTextColor={
              props?.placeholderTextColor || colors.inputPlaceholder
            }
            value={displayedValue}
            placeholder={placeholder}
            onLayout={onLayout}
            onChangeText={handleOnChangeText}
            onChange={props.onChangeEvent}
            onFocus={onFocus}
            onBlur={onBlur}
            style={[
              styles.inputText,
              { color: disabled ? colors.borderLight : colors.inputText },
              inputStyle,
              inputErrorStyle,
            ]}
            editable={!disabled && editable}
          />

          {right && (
            <Box onPress={onPressIconRight} style={iconRightStyle}>
              {React.isValidElement(right) ? right : React.createElement(right)}
            </Box>
          )}
        </Box>
        {(!isEmpty(hint) || !isEmpty(error)) && (
          <Text color={colors.error} style={styles.error}>
            {error || hint}
          </Text>
        )}
      </Box>
    );
  }
);

TextField.displayName = 'TextField';

export default memo(TextField);

const styles = StyleSheet.create({
  inputContainerStyle: {},
  inputText: {
    flex: 1,
    fontSize: 14,
    fontFamily: getFontFamily(),
    paddingHorizontal: 0, // fix padding in android input
    minHeight: 36,
    padding: 8,
  },
  inputStyleError: {
    fontSize: 16,
    lineHeight: 24,
  },
  containerInput: {
    borderWidth: 1,
    borderRadius: 9999,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  mgBottom: {
    marginBottom: 12,
  },
  error: {
    textTransform: 'uppercase',
    fontSize: FontSize.EXTRA_SMALL,
    marginLeft: Spacing.PADDING,
  },
});

